# Lessico Calabrese

A dictionary, grammar, reader and word-game app for Calabrese, the Venetian of Treviso. Sister project of Lexicon Latinum and built on the same shell.

## Sources
- Vincenzo Bindoni, *Vocabolarietto del dialetto trevigiano* (Treviso, 1884). Public domain; OCR from the Internet Archive, columns re-aligned from the word coordinates (`build/parse_bindoni.py`).
- Giuseppe Boerio, *Dizionario del dialetto veneziano* (Venice, 1829). Public domain; OCR from the Internet Archive (`build/parse_boerio.py`).
- Wiktionary, Venetian entries via the kaikki.org extract (CC BY-SA 4.0): English glosses, genders, plurals, verb classes (`build/parse_wk.py`).
- `content/core-vocab.js`: 430 everyday words written for the app in Treviso spelling, with English and Italian.
- `content/grammar.js`, `content/packs.js`, `content/reader.js`: grammar chapters, paradigm packs with a sentence for every form, and a graded reader (dialogues written for the app; Goldoni's *I rusteghi* from Wikisource; *La biondina in gondoleta*; proverbs).

## Rebuild
```
python3 build/parse_bindoni.py <bindoni_djvu.xml> ../calabrese-src/bindoni.json
python3 build/parse_boerio.py <boerio_djvu.txt> ../calabrese-src/boerio.json
python3 build/parse_wk.py <kaikki Venetan jsonl> ../calabrese-src/wk.json
python3 build/link.py            # merges everything into web/data/
node build/make_games.js         # content/games.js (Verbum answers, Corona puzzles)
node build/assemble.js           # web/app.js from web/app.core.js + the games block
cp content/*.js web/content/ && node build/publish.js   # pages/ and dist/index.html
```
`web/cal-morph.js` is the morphology engine: three conjugations, irregular verbs, clitics, question forms, plurals, and the analyser that maps a form back to its headword.
