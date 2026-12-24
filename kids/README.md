# Ciao Gigi — Italian for little ones (ages 5–6)

Audio-first, picture-based Italian. Nothing needs to be read: every step is spoken, every answer is a tap.

- `content/it.js` — 20 themed topics, 190 words and 80 little sentences, each with a picture (OpenMoji code).
- `img/` — OpenMoji pictures (CC BY-SA 4.0), fetched by `source/kids/pics.py`.
- `audio/` — Italian clips at normal and slow speed, English helper lines, made by `source/kids/audio.py` (edge-tts).
- Stories: ten little books (Bruno the bear, Dina the deer, Fiorella the fox, Aesop's fables) in `content/it.js` under `stories`; one unlocks every three lessons.
- `voice.js` — speech through Web Audio (decoded clips, no media element), so phones treat it as game sound: no lock-screen player and no now-playing banner. One line plays at a time and every call settles.
- Lesson flow (`app.js`, lesson play): pictures appear, Gigi gives the instruction (in full the first time an activity comes up in a lesson, briefly after that), then the Italian. Pictures are tappable throughout; a wrong tap never blocks the right one.
- Trophies: first lesson, every finished topic, and milestones (see `TROPHIES` in `app.js`).
- `app.js` — lessons (meet, find, count, hear, which picture, say it, memory pairs, bubbles), stickers, grown-ups page.
- Progress lives in `localStorage` under `kids.it`.

Checks: `node source/kids/validate.js`.
