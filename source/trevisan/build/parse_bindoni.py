# Bindoni, Vocabolarietto del dialetto trevigiano (1884): two columns per page, Trevisan on the left, Italian on the right, aligned by line.
import xml.etree.ElementTree as ET, json, re, sys
root = ET.parse(sys.argv[1]).getroot()
entries = []
def clean(t):
    t = re.sub(r'\s*¬\s*', '', t)          # hyphenation marks
    t = re.sub(r'\s+', ' ', t).strip()
    return t
for pi, page in enumerate(root.iter('OBJECT')):
    W = int(page.get('width'))
    lines = []
    for line in page.iter('LINE'):
        words = [(wd.text or '', [int(x) for x in wd.get('coords').split(',')]) for wd in line.iter('WORD')]
        words = [w for w in words if w[0].strip()]
        if not words: continue
        x0 = min(c[0] for _, c in words); y = sum(c[1] for _, c in words) / len(words)
        txt = ' '.join(t for t, _ in words)
        lines.append((x0, y, txt))
    if not lines: continue
    mid = W / 2
    left = sorted([l for l in lines if l[0] < mid], key=lambda l: l[1])
    right = sorted([l for l in lines if l[0] >= mid], key=lambda l: l[1])
    if len(left) < 5: continue
    # column base x (mode of the smallest x values)
    lx = sorted(l[0] for l in left)[len(left) // 10] if left else 0
    rx = sorted(l[0] for l in right)[len(right) // 10] if right else mid
    # group left lines into entries: a new entry starts at the column base (indent < 25px)
    groups = []
    for x0, y, txt in left:
        if x0 - lx < 25 or not groups: groups.append({'y0': y, 'y1': y, 'tv': [txt]})
        else: groups[-1]['tv'].append(txt); groups[-1]['y1'] = y
    rgroups = []
    for x0, y, txt in right:
        if x0 - rx < 25 or not rgroups: rgroups.append({'y0': y, 'y1': y, 'it': [txt]})
        else: rgroups[-1]['it'].append(txt); rgroups[-1]['y1'] = y
    # pair by y: each right group belongs to the left group whose start is nearest above-or-equal
    for g in groups: g['it'] = []
    for rg in rgroups:
        best = None; bd = 1e9
        for g in groups:
            d = abs(g['y0'] - rg['y0'])
            if d < bd: bd = d; best = g
        if best is not None and bd < 60: best['it'].extend(rg['it'])
    for g in groups:
        tv = clean(' '.join(g['tv'])); it = clean(' '.join(g['it']))
        if len(tv) < 2 or re.fullmatch(r'[\dA-Z\W]+', tv): continue
        entries.append({'tv': tv, 'it': it, 'p': pi})
json.dump(entries, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('entries', len(entries), 'with italian', sum(1 for e in entries if e['it']))
for e in entries[300:330]: print(repr(e['tv']), '=>', repr(e['it'][:70]))
