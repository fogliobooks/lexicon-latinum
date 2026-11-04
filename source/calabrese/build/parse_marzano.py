# Marzano, Dizionario etimologico del dialetto calabrese (1928), Laureana di Borrello: "Headword, v. tr. Gloss : dal lat. xxx. Quotation (Source)".
import re, json, sys
lines = open(sys.argv[1], encoding='utf-8', errors='ignore').read().split('\n')
HEAD = re.compile(r"^([A-ZÀ-Ý][a-zà-ÿ’'\-]{1,30}),\s*(v\.\s*(?:tr|intr|rifl|ir|inlr|ausil)\.|s\.\s*[mf]\.|agg\.|avv\.|prep\.|pron\.|cong\.|inter\.|interj\.|n\.\s*pr\.|num\.)\s*(.*)$")
entries = []; cur = None
for i, raw in enumerate(lines):
    l = raw.strip()
    if not l: continue
    m = HEAD.match(l)
    if m:
        if cur: entries.append(cur)
        cur = {'hw': m.group(1), 'pos': re.sub(r'\s+', '', m.group(2)).replace('ir.', 'tr.').replace('inlr.', 'intr.'), 'body': [m.group(3)], 'line': i}
    elif cur: cur['body'].append(l)
if cur: entries.append(cur)
out = []
for e in entries:
    body = re.sub(r'\s*¬\s*', '', ' '.join(e['body'])); body = re.sub(r'\s+', ' ', body).strip()
    gl = re.split(r'\s[:;]\s|:\s|;\s|\.\s|\sdal\s|\sdallo\s|\sdall’\s|\sdall\'\s|\sdalla\s', body)[0].strip(' .,;:')
    if not gl or len(gl) > 140: continue
    ety = None
    m = re.search(r"\bdal(?:lo|la|l')?\s+(lat|gr|fr|sp|ted|ar|prov|cat|long|got|ebr|turc|ingl)\.\s*([^.;:]{2,50})", body)
    if m: ety = m.group(1) + '. ' + m.group(2).strip()
    # quotation: a block of dialect verse followed by a parenthesised source
    ex = None
    mq = re.search(r"\.\s([^.]{25,220}?)\s\(\s*((?:C\.|Canto|Canz|Conia|Donato|Scervini|Prov|Ammir)[^)]{0,60})\)", body)
    if mq: ex = {'t': mq.group(1).strip(), 'src': mq.group(2).strip()}
    out.append({'hw': e['hw'], 'pos': e['pos'], 'it': gl, 'ety': ety, 'ex': ex, 'line': e['line']})
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('entries', len(out), 'with ety', sum(1 for x in out if x['ety']), 'with ex', sum(1 for x in out if x['ex']))
for x in out[500:510]: print(x)
