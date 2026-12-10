"""Reject active-content regressions in the generated first-party website."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
FRAME_HOSTS = {'www.instagram.com', 'www.linkedin.com', 'calendar.google.com'}


class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.errors = []
        self.policy = ''
        self.redirect = False

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == 'meta':
            equiv = attr.get('http-equiv', '').lower()
            if equiv == 'content-security-policy':
                self.policy = attr.get('content', '')
            if equiv == 'refresh':
                self.redirect = True
        if any(key.lower().startswith('on') for key in attr):
            self.errors.append('Inline event handler')
        if any((value or '').strip().lower().startswith('javascript:') for value in attr.values()):
            self.errors.append('JavaScript URL')
        if tag == 'script':
            src = urlsplit(attr.get('src', ''))
            if not src.path or src.scheme or src.netloc or not src.path.startswith('/'):
                self.errors.append('Inline or external script')
        if tag in {'object', 'embed', 'base'}:
            self.errors.append(f'Unexpected active element: {tag}')
        if tag == 'iframe':
            url = urlsplit(attr.get('src', ''))
            if 'srcdoc' in attr or url.scheme != 'https' or url.hostname not in FRAME_HOSTS:
                self.errors.append('Unreviewed frame origin')
            if 'sandbox' not in attr or any('navigation' in value for value in attr['sandbox'].split()):
                self.errors.append('Missing or unsafe frame sandbox')


def check(html):
    audit = Audit()
    audit.feed(html)
    if not audit.redirect:
        directives = {part.strip().split()[0]: part.strip().split()[1:]
                      for part in audit.policy.split(';') if part.strip()}
        for directive, expected in [('script-src', ["'self'"]), ('object-src', ["'none'"]),
                                    ('base-uri', ["'self'"]), ('form-action', ["'none'"])]:
            if directives.get(directive) != expected:
                audit.errors.append(f'Missing restrictive {directive}')
    return audit.errors


# Keep a valid policy on the fixtures so rejection exercises each unsafe element.
safe = '''<meta http-equiv="Content-Security-Policy" content="script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">'''
assert not check(safe), 'Security check rejected its safe fixture'
for unsafe in ['<script>alert(1)</script>', '<img src="x" onerror="alert(1)">',
               '<a href="javascript:alert(1)">Click</a>',
               '<iframe src="https://example.com/"></iframe>']:
    assert check(safe + unsafe), 'Security check failed its negative fixture'

errors = []
pages = list((ROOT / 'dist').rglob('*.html'))
for path in pages:
    errors.extend(f'{path.relative_to(ROOT)}: {error}' for error in check(path.read_text()))
if errors:
    raise SystemExit('\n'.join(errors))
print(f'Security checks passed for {len(pages)} pages; negative fixtures rejected.')
