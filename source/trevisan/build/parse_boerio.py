# Boerio, Dizionario del dialetto veneziano (1829) from Internet Archive OCR. Headwords are printed in capitals at line start.
import re, json, sys
s = open(sys.argv[1], encoding='utf-8', errors='ignore').read()
s = s.replace('\r', '')
lines = s.split('\n')
HEAD = re.compile(r"^([A-ZÀÈÌÒÙÁÉÍÓÚÄËÏÖÜ][A-ZÀÈÌÒÙÁÉÍÓÚÄËÏÖÜ'’]{1,}(?:[ -][A-ZÀÈÌÒÙÁÉÍÓÚ'’]{2,})?)\s*[,.]\s*(.*)$")
POS = re.compile(r"^(s\. ?m\. ?e ?f\.|s\. ?m\.|s\. ?f\.|s\. ?m\. ?pl\.|s\. ?f\. ?pl\.|v\. ?n\.|v\. ?a\.|v\.|add\. ?m\.|add\.|avv\.|prep\.|interj\.|pron\.|agg\.|part\.|cong\.|num\.)\s*(.*)$")
entries = []; cur = None
for ln in lines:
    t = ln.strip()
    if not t: continue
    m = HEAD.match(t)
    if m and len(m.group(1)) >= 3 and not re.search(r'\d', m.group(1)):
        hw = m.group(1).replace('’', "'"); rest = m.group(2)
        pm = POS.match(rest); pos = ''
        if pm: pos = pm.group(1).replace(' ', ''); rest = pm.group(2)
        cur = {'hw': hw, 'pos': pos, 'text': [rest]}
        entries.append(cur)
    elif cur is not None:
        cur['text'].append(t)
def clean(parts):
    t = ' '.join(parts)
    t = re.sub(r'-\s+(?=[a-zàèìòù])', '', t)   # join hyphenated words
    t = re.sub(r'\s+', ' ', t).strip()
    return t
out = []
for e in entries:
    txt = clean(e['text'])
    if len(txt) < 3: continue
    out.append({'hw': e['hw'], 'pos': e['pos'], 'text': txt[:4000]})
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('entries', len(out))
import collections; print(collections.Counter(e['pos'] for e in out).most_common(12))
for e in out[2000:2008]: print(e['hw'], e['pos'], '|', e['text'][:120])
