"""Stage the root-hosted site for GitHub Pages without changing its source."""
import re
import shutil
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
prefix = '/' + sys.argv[1].strip('/') if len(sys.argv) > 1 and sys.argv[1].strip('/') else ''
if not re.fullmatch(r'(?:/[A-Za-z0-9._-]+)*', prefix):
    raise SystemExit('Invalid Pages base path')
output = root / '_site'
if output.exists():
    shutil.rmtree(output)
shutil.copytree(root / 'dist', output)
for file in output.rglob('*'):
    if file.suffix not in {'.html', '.css', '.js'}:
        continue
    text = file.read_text()
    if file.suffix == '.html':
        # Includes href/src, data-model, posters, srcset and alias redirects.
        text = re.sub(r'([\w:-]+\s*=\s*["\'])/(?!/)', lambda m: m[1] + prefix + '/', text)
        text = re.sub(r'(srcset=["\'])(.*?)(["\'])', lambda m: m[1] + re.sub(r'(,\s*)/(?!/)', lambda n: n[1] + prefix + '/', m[2]) + m[3], text)
        text = re.sub(r'(url=)/(?!/)', lambda m: m[1] + prefix + '/', text)
    elif file.suffix == '.js':
        # Runtime model loads and dynamically selected rocket-component links.
        text = text.replace('/assets/', prefix + '/assets/')
        text = text.replace("teamLink.href='/teams/irec/'", "teamLink.href='" + prefix + "/teams/irec/'")
    text = re.sub(r'(url\(\s*["\']?)/(?!/)', lambda m: m[1] + prefix + '/', text)
    file.write_text(text)
(output / '.nojekyll').touch()
print(f'Staged GitHub Pages at {prefix or "/"} in {output}')
