# Sermo

A language course app for one serious learner: Russian, Latin, French, German and Italian, from A1
to C1, with natural audio, spaced repetition (FSRS-5), explicit grammar and honest progress. No
points, no streaks, no interruptions. Lives at `sermo/` of this site and works as an installable PWA.

```
sermo/
  index.html, app.js, style.css      the app (vanilla JS, no build step)
  engine/                             srs.js (FSRS-5), check.js (answer comparison), gen.js (exercises),
                                      audio.js (clips + voice fallback), store.js (progress), course.js, md.js
  courses/index.js                    registry; courses/<code>/course.js + a1.js … c1.js  (see SCHEMA.md)
  scripts/cyrillic.js                 script packs (letters, transliteration, keyboard)
  audio/<code>/<key>.mp3 + index.json generated clips with attribution
  listen/<code>.json                  Tatoeba native-speaker sentences for the Listen mode (audio streamed)
  docs/                               research and design notes
source/sermo/build/
  validate.js                         checks every course and writes out/<code>.json
  test_engine.js                      runs the lesson/review/placement generators over a course
  audio.py                            Lingua Libre → Tatoeba → neural TTS → MP3, idempotent
  listen.py                           builds listen/<code>.json from the Tatoeba exports
```

## Run
Serve the repository root with any static server (GitHub Pages does) and open `/sermo/`.
Locally: `python3 -m http.server 8000` then http://localhost:8000/sermo/.

## Add or extend a language
1. Write `sermo/courses/<code>/course.js` and level files following `courses/SCHEMA.md`.
2. Register them in `sermo/courses/index.js`.
3. `node source/sermo/build/validate.js <code>` until it reports no errors, then
   `node source/sermo/build/test_engine.js <code>` (prints `engine ok`).
4. `python3 source/sermo/build/audio.py --only <code>` (needs `ffmpeg`; `pip install edge-tts` for the free
   neural voices, or set `AZURE_SPEECH_KEY`/`GOOGLE_TTS_KEY`/`ELEVENLABS_API_KEY` and pass `--provider`).
   Run again later with `--upgrade-human` to swap synthetic clips for native recordings as they are found.
5. For a new writing system, add `sermo/scripts/<id>.js` and set `script: '<id>'` in the course.

## Progress data
Stored in the browser (`localStorage`, keys `sermo.*`). Settings → Export writes one JSON file with
everything; Import merges and never lowers a card's stability.
