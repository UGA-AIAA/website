"""Copy the exact public assets of the existing site, validating content hashes."""
import concurrent.futures
import hashlib
import json
from pathlib import Path
import urllib.parse
import urllib.request
import time

ROOT = Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT / 'scripts/assets-manifest.json').read_text())

def transfer(item):
    target = ROOT / item['path']
    if target.exists() and hashlib.sha256(target.read_bytes()).hexdigest() == item['sha256']:
        return
    if not item['path'].startswith('dist/assets/') or '..' in Path(item['path']).parts:
        raise ValueError('Invalid asset path')
    url = manifest['origin'] + '/' + urllib.parse.quote(item['path'].removeprefix('dist/'), safe='/')
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=90) as response:
                data = response.read()
            if len(data) != item['bytes'] or hashlib.sha256(data).hexdigest() != item['sha256']:
                raise ValueError('Asset digest mismatch: ' + item['path'])
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
            return
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(transfer, manifest['files']))
print('Verified', len(manifest['files']), 'website assets.')
