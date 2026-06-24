#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node --check app.js
python3 - <<'PY'
from pathlib import Path
import json, re
required = [Path('index.html'), Path('styles.css'), Path('app.js'), Path('vercel.json')]
for p in required:
    assert p.exists(), f'missing {p}'
json.loads(Path('vercel.json').read_text())
blob = ''.join(p.read_text('utf-8', 'ignore') for p in required)
assert 'jeffwang110.github.io/dashboard' in blob
assert 'julia-xingdong-dalou.web.app' in blob
assert not re.search(r'vcp_[A-Za-z0-9]{20,}|vca_[A-Za-z0-9]{20,}|vcr_[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9_]{20,}', blob)
print('static validation ok')
PY
npx --yes vercel@54.3.0 deploy --prod --yes "$@"
