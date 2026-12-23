"""Fetch every OpenMoji picture the kids content refers to into kids/img/ (CC BY-SA 4.0). Idempotent."""
import re, json, sys, pathlib, urllib.request
root = pathlib.Path(__file__).resolve().parents[2]
codes = set()
for f in (root / 'kids/content').glob('*.js'):
    s = f.read_text()
    codes |= set(re.findall(r"(?:pic|icon|flag): '([0-9A-F-]+)'", s))
    for m in re.findall(r"pics: \[([^\]]*)\]", s): codes |= set(re.findall(r"'([0-9A-F-]+)'", m))
extra = sys.argv[1:]  # additional codes (stickers etc.)
codes |= set(extra)
idx = {e['hexcode'] for e in json.load(open(root / 'source/kids/openmoji.json'))}
missing = sorted(c for c in codes if c not in idx)
if missing: print('NOT IN OPENMOJI:', missing); sys.exit(1)
out = root / 'kids/img'; out.mkdir(exist_ok=True); n = 0
for c in sorted(codes):
    p = out / f'{c}.svg'
    if p.exists(): continue
    urllib.request.urlretrieve(f'https://cdn.jsdelivr.net/npm/openmoji@15.0.0/color/svg/{c}.svg', p); n += 1
print(f'{len(codes)} pictures, {n} fetched')
