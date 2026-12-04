#!/usr/bin/env python3
"""Build sermo/listen/<code>.json: native-speaker sentences from Tatoeba with reusable audio and an
English translation, for the Listen (dictation) mode. Audio is streamed from audio.tatoeba.org at run
time, so nothing large is committed. Licence and contributor are kept for attribution.

usage: python3 source/sermo/build/listen.py <dir with sentences.csv, links.csv, sentences_with_audio.csv> [--max 1500]
Exports: https://downloads.tatoeba.org/exports/ (sentences.tar.bz2, links.tar.bz2, sentences_with_audio.tar.bz2)
"""
import csv, json, re, sys, collections, unicodedata
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
LANGS = {'fr': 'fra', 'de': 'deu', 'ru': 'rus', 'it': 'ita', 'la': 'lat'}
REUSABLE = {'CC0 1.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC BY 2.0 FR', 'CC BY-NC 4.0', 'CC BY-NC-ND 3.0'}
def main():
    src = Path(sys.argv[1]); mx = int(sys.argv[sys.argv.index('--max') + 1]) if '--max' in sys.argv else 1500
    csv.field_size_limit(10 ** 9)
    want = set(LANGS.values()) | {'eng'}
    text = {}; lang = {}
    with open(src / 'sentences.csv', encoding='utf-8') as f:
        for row in csv.reader(f, delimiter='\t', quoting=csv.QUOTE_NONE):
            if len(row) >= 3 and row[1] in want: text[row[0]] = row[2]; lang[row[0]] = row[1]
    audio = {}
    with open(src / 'sentences_with_audio.csv', encoding='utf-8') as f:
        for row in csv.reader(f, delimiter='\t', quoting=csv.QUOTE_NONE):
            if len(row) >= 4 and row[1] in lang and lang[row[1]] != 'eng' and row[3] in REUSABLE and row[1] not in audio: audio[row[1]] = (row[2], row[3])
    en = {}
    with open(src / 'links.csv', encoding='utf-8') as f:
        for row in csv.reader(f, delimiter='\t', quoting=csv.QUOTE_NONE):
            if len(row) >= 2 and row[0] in audio and lang.get(row[1]) == 'eng':
                t = text[row[1]]
                if row[0] not in en or len(t) < len(en[row[0]]): en[row[0]] = t
    out = ROOT / 'sermo' / 'listen'; out.mkdir(exist_ok=True)
    for code, iso in LANGS.items():
        rows = []; seen = set()
        for sid, (user, lic) in audio.items():
            if lang[sid] != iso or sid not in en: continue
            t = text[sid].strip(); k = unicodedata.normalize('NFC', t.lower())
            if k in seen or len(t) < 8 or len(t) > 110 or re.search(r'\d{3,}|http', t): continue
            seen.add(k); rows.append({'id': int(sid), 'l2': t, 'l1': en[sid], 'by': user, 'lic': lic})
        # difficulty: words then characters; keep a spread by taking every nth beyond the short ones
        rows.sort(key=lambda r: (len(r['l2'].split()), len(r['l2'])))
        if len(rows) > mx:
            step = len(rows) / mx; rows = [rows[int(i * step)] for i in range(mx)]
        by = collections.Counter(r['lic'] for r in rows)
        (out / (code + '.json')).write_text(json.dumps({'lang': iso, 'n': len(rows), 'licences': by, 'audio': 'https://audio.tatoeba.org/sentences/' + iso + '/{id}.mp3', 'sentences': rows}, ensure_ascii=False, separators=(',', ':')))
        print(code, len(rows), dict(by), file=sys.stderr)
if __name__ == '__main__': main()
