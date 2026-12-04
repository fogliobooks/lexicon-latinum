# Why Sermo works the way it does

A short map from what learners complain about (see `research-learner-frustrations.md`) to what the
app does about it. Numbers in brackets refer to the ranked frustrations in that report.

| Complaint | Decision in Sermo |
|---|---|
| Gamification rewards engagement, not learning; leagues, XP, boosts (1), hearts/energy (3) | None of it exists. There is no score, no league, no currency, no limit on how much you can practise. |
| Streaks as obligation, guilt notifications (7) | No streak and no notifications. The Progress page shows a 16-week activity map that never resets, and “days active in the last 30”. Missing a day costs nothing. |
| Interstitial screens, animations, ads, forced “continue” taps (4) | Answer → inline feedback → next. Correct answers advance by themselves after a short, adjustable pause (or never, if you prefer Enter). One summary at the end. Animations can be switched off completely. |
| Rigid linear path, no skipping, no testing out (5) | Every unit is open. A placement test, “I know this unit”, and “I know this well” on any card schedule material as known while still bringing it back once to verify. Session length is yours, including endless. |
| Too slow, too easy, repetitive; tap-the-tiles word bank (6) | Typing is the default; the word bank is a setting. New words are met in batches of four or five and move to production within the same lesson. The scheduler (FSRS) stops asking what you know. |
| No explicit grammar; notes removed (2) | Every unit opens with grammar notes and tables; every sentence can link to the note it illustrates (“Why?” in the feedback), and a Grammar page lists all notes in teaching order. |
| Robotic TTS, wrong stress, no slow playback, no native audio (9) | Clips are pre-generated offline: native-speaker recordings where they exist (Lingua Libre, Tatoeba) and studio-grade neural voices otherwise, with the source shown per word. Every clip has a slow button (pitch-preserving). Latin is read with Classical rules and stress computed from macrons; Russian shows stress marks. The Listen mode streams thousands of real native-speaker sentences. |
| Random, repetitive review; no control (10) | FSRS-5 with a visible queue (today, tomorrow, next week), per-word scheduling details, suspend/resume, reset, weak-word practice, and a hardest-words list. |
| Unnatural sentences, translation-only drilling (11) | Sentences are written as things people say; exercises include cloze on the grammar point, dictation, sentence building, reading dialogues, form drills and optional record-and-compare speaking. |
| No real output, speech recognition that interrupts (12) | Speaking practice is record, listen to yourself, listen to the model, self-grade. It never cuts you off and never fails you on a machine's guess. |
| Course rebuilds that wreck progress (13) | Progress is keyed by stable item ids; adding units never touches earlier ones. A backup/import exists and never lowers a card. |
| Vanity metrics (14) | The headline numbers are words known (recall expected after three weeks or more), words learning, and a working CEFR level derived from unit mastery. |
| Plateau at A2/B1 (8) | Each course runs to C1 with explicit intermediate grammar (subjunctives, aspect, cases, participles, indirect speech), long sentences at B2–C1, and the Listen mode for massive native input. |

## Things deliberately left out
- Leaderboards, friends, sharing, notifications, accounts, any server. Everything is local; export is a file.
- Speech scoring. The research is clear that learners distrust it and it interrupts them.
- Decorative animations and sound effects.

## Adding a language
See `../courses/SCHEMA.md`. A course is data; a new script (Greek, Hebrew, kana) is a script pack
with letters, transliteration and keyboard rows, and the engine's script track, on-screen keyboard
and romanised typing pick it up automatically.
