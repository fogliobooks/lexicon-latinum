# Pronunciation audio for a static language-learning site (ru / la / fr / de / it, later el / he / ja)

Research date: 2026-12-04. Counts marked "measured" were obtained by querying the live services during this research; prices marked "third-party" could not be confirmed on the vendor's own page (Azure's and Google's pricing pages render prices client-side) and should be re-checked before budgeting.

## 1. Free human native-speaker recordings

### Lingua Libre (best word-level source)
- Project: https://lingualibre.org (wiki pages currently redirect to https://archive.lingualibre.org while the platform is being migrated to Django in 2026; the SPARQL endpoint and Commons uploads are unaffected). Docs: https://meta.wikimedia.org/wiki/Lingua_Libre, download help: https://www.lingualibre.org/wiki/Help:Download_datasets
- Licence: CC BY-SA 4.0 for every recording (attribute the speaker; keep BY-SA on trimmed/re-encoded derivatives).
- Files live on Wikimedia Commons as `LL-Q<WikidataLangQID> (<iso639-3>)-<Speaker>-<word>.wav`, e.g. `LL-Q150 (fra)-LoquaxFR-bonjour.wav`, `LL-Q397 (lat)-Noaius Paticus-Cucumam.wav` (Q150 = French, Q188 = German, Q652 = Italian, Q7737 = Russian, Q397 = Latin).
- Measured size, SPARQL "records" vs Commons category `Category:Lingua Libre pronunciation-<iso>` (Dec 2026):

| Lang | SPARQL records | Commons category files |
|---|---|---|
| fra | 427,682 | 439,861 |
| deu | 19,786 | 26,364 |
| rus | 16,604 | 34,481 |
| ita | 11,665 | 12,640 |
| heb | 3,150 | 3,632 |
| jpn | 919 | 6,371 |
| ell | 276 | n/a (429) |
| lat | 212 | 213 |
| grc | 25 | 27 |

  (English: 101k. The Commons category is the superset; it includes uploads from older tools.) French is superb; German, Russian, Italian are usable for core vocabulary; Latin is negligible (one speaker, a few hundred noun forms).
- Query: SPARQL endpoint `https://lingualibre.org/bigdata/namespace/wdq/sparql` (works anonymously, returns CSV/JSON). Schema: `P2` instance of (`Q2` = record), `P3` recording URL (Commons `Special:FilePath`), `P4` language item, `P5` speaker, `P6` date, `P7` transcription, `P13` ISO 639-3 on language items. Language items: `Q21` fra, `Q24` deu, `Q129` rus, `Q385` ita, `Q384` lat, `Q205` ell, `Q397` heb, `Q389` jpn.
- Commons serves ready-made transcodes next to each WAV (verified HTTP 200): `https://upload.wikimedia.org/wikipedia/commons/transcoded/<a>/<ab>/<File>.wav/<File>.wav.mp3` (and `.ogg`), where `<a>/<ab>` are the MD5 shard dirs from the original upload URL. The Commons API rate-limits hard (HTTP 429 after a few dozen quick calls) so use a descriptive User-Agent, 1–2 req/s, and retries; or use the per-language ZIPs on https://lingualibre.org/datasets/.

### Other Wikimedia audio
- `Category:<Language> pronunciation` on Commons (measured): Russian 20,466 files, French 3,557 (+34 subcats), Hebrew 1,230, German 305 (+15 subcats, the big German Wiktionary `De-*.ogg` set sits in subcats), Greek 244, Italian 13, Japanese 12. Licences vary per file (mostly CC BY-SA 3.0/4.0, some PD); read `extmetadata.LicenseShortName` from `prop=imageinfo`.
- Wiktionary audio is the same Commons pool; per-headword lookup via `https://<lang>.wiktionary.org/api/rest_v1/page/media-list/<word>` (the `wikwork` PyPI package wraps this). Wikidata lexemes link audio via P443.
- Shtooka project (2000s CC BY word collections, ~5,000 Russian words CC BY 3.0 US, French CC BY 2.0): the original hosts are dead (swac-collections.org has no DNS; shtooka.net returns 403). Mirrors: https://fsi-languages.yojik.eu/audiocollections/audiocollections.html and Commons `Category:Audio files from Shtooka Project (German)` (677 files), `(Italian)` (569), `(French)` (81). Largely superseded by Lingua Libre.

### Tatoeba (best sentence-level source)
- Exports: https://tatoeba.org/en/downloads. `https://downloads.tatoeba.org/exports/sentences_with_audio.tar.bz2` (1,241,049 rows, columns: sentence_id, audio_id, username, licence, attribution_url) plus per-language sentence files `https://downloads.tatoeba.org/exports/per_language/<lang>/<lang>_sentences.tsv.bz2` (join on sentence_id). Audio URL (verified 200, audio/mpeg): `https://audio.tatoeba.org/sentences/{lang}/{sentence_id}.mp3`; alternative `https://tatoeba.org/en/audio/download/{audio_id}`.
- Licence is per recording and set by the contributor; an empty licence field means "not reusable outside Tatoeba". Measured from the 2026-11-28 export:

| Lang | sentences with audio | reusable (CC0 / CC BY / CC BY-SA) | NC-only | not reusable |
|---|---|---|---|---|
| deu | 32,937 | 5,334 (BY 4.0) | 11,262 | 16,344 |
| rus | 10,652 | 9,459 (8,827 BY 4.0 + 632 CC0) | 929 | 289 |
| fra | 9,833 | 2,126 (BY-SA 4.0) | 5,755 | 1,953 |
| jpn | 6,332 | 27 | 1,282 | 5,111 |
| ita | 1,591 | 1,591 (all BY 4.0) | 0 | 0 |
| heb | 1,085 | 0 | 19 | 1,066 |
| lat | 1,064 | 0 | 0 | 1,064 |
| ell | 0 | – | – | – |

  Russian and Italian are excellent; German/French usable if you accept BY-NC (fine for a non-commercial hobby site). Latin audio exists but is unlicensed, so it cannot be hosted on your site.

### Mozilla Common Voice (CC0 sentence clips)
- Since Oct 2025 distributed only via Mozilla Data Collective (https://mozilladatacollective.com; HF mirrors are empty). Release metadata JSON: https://github.com/common-voice/cv-dataset/tree/main/datasets/scripted-speech (latest `cv-corpus-27.0-2026-09-11.json`). Measured v27.0 validated hours: de 1,395 h (1.02 M clips), fr 1,108 h (870k), ja 373 h (585k), it 364 h (285k), ru 257 h (204k), el 20 h (29k), he 5.3 h (5.7k), Latin absent. Quality is crowd-sourced (microphone/accent variance, non-native speakers); good as a CC0 sentence bank, not as a canonical pronunciation reference. Downloads are tens of GB per language.

### Forvo
- API plans (https://api.forvo.com/plans-and-pricing/): Non-Profit $2/month, 500 req/day, no commercial use; Commercial Small Business $28.95/month, 10,000 req/day; Corporate on request. Audio is no longer CC-licensed (Forvo replaced CC terms with a restrictive licence at the end of 2019, per https://en.wikipedia.org/wiki/Forvo); the ToS page is behind a Cloudflare challenge. The API is for on-demand playback with attribution, not for caching MP3s into a repo; scraping is unauthorised. Not suitable for a static site that commits audio.

### LibriVox (Latin)
- Public domain (US). Latin content is scattered: Versio Latina Homeri Odyssea Liber VI, Catullus poems in the Multilingual Poetry Collections, "Pro Patria" and an Elegantiae Latinae excerpt in Language Learning Collection Vol. 004, Clementine Vulgate readings. Pronunciation style varies by reader and nothing is word-aligned, so it is only useful as listening material. API: `https://librivox.org/api/feed/audiobooks/?language=Latin&format=json` (site returned 522 errors during this research).

## 2. Neural TTS for pre-generating MP3s (late 2026)

### edge-tts (unofficial Microsoft Edge Read Aloud)
- https://github.com/rany2/edge-tts, GPL-3 code; the service itself is Microsoft's undocumented endpoint. Microsoft rotated the `Sec-MS-GEC` token scheme in Oct 2026; versions < 7.3.1 return 403, 7.4.2 works. Custom SSML (hence IPA phonemes) is blocked server-side. Microsoft Q&A moderators say commercial use without an Azure subscription may breach their terms.
- Measured voice list (7.4.2, 317 voices): only 2 voices each for ru-RU (Dmitry, Svetlana), fr-FR (Yves, Yvette), de-DE (Christoph, Tanja), el-GR (Athina, Nestoras), he-IL (Avri, Hila), ja-JP (Keita, Nanami); 4 for it-IT (Diego, Elsa, Isabella, GiuseppeMultilingual); no Latin. Note that the free endpoint's catalogue now differs from Azure's (several of these names are not in the Azure list), so expect churn. Quality 4/5, cost $0, legality grey: fine for prototyping, not as the published pipeline.

### Azure AI Speech
- Pricing (third-party, official page shows placeholders): Neural ~$15 per 1M characters, Neural HD ~$22–30 per 1M; free tier F0 500k Neural characters/month, no expiry (https://azure.microsoft.com/en-us/pricing/details/speech/).
- Voices (https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts): fr-FR 23 (incl. DragonHD and VivienneMultilingual/RemyMultilingual), de-DE 23 (Seraphina/Florian Multilingual, DragonHD), it-IT 26 (Multilingual + DragonHD), ja-JP 12, ru-RU 3 standard (Svetlana, Dmitry, Dariya) + Lev/Masha `MAI-Voice-2` HD in preview, el-GR 2, he-IL 2. No Latin locale. Full SSML with `<phoneme alphabet="ipa">` and custom lexicons; it-IT is in the supported phone-set list. Quality 5/5 for fr/de/it, 4/5 ru, 3/5 el/he.

### Google Cloud Text-to-Speech
- Pricing (scraped from the pricing page, per 1M chars): Standard and WaveNet $4 (4M free/month), Neural2 and Polyglot $16 (1M free), Chirp 3: HD $30 (1M free), Studio $160 (1M free). Gemini TTS models are token-priced (2.5 Flash TTS $0.50 in / $10 out per 1M tokens).
- Chirp 3: HD (https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd): 30 voices (Aoede, Puck, Kore, Charon …) in ~50 locales including ru-RU, fr-FR, de-DE, it-IT, ja-JP, and el-GR/he-IL (added Dec 2025); IPA/X-SAMPA custom pronunciations; `pace` 0.25–2.0. No Latin. Quality 5/5 for all five languages; the most natural Russian among the clouds.

### Amazon Polly
- Generative $30/1M (free 100k/month for 12 months), Neural $16/1M, Standard $4/1M. Generative voices: fr-FR 5 (Ambre, Céline, Florian, Léa, Rémi), de-DE 4, it-IT 3; Russian has only two Standard (non-neural) voices (Tatyana, Maxim); Japanese neural only; no Greek, Hebrew or Latin (https://docs.aws.amazon.com/polly/latest/dg/available-voices.html). Skip for Russian.

### OpenAI
- `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` were deprecated on 2026-10-01 and shut down 2027-01-06; the named replacement `gpt-realtime-2.1-mini` is Realtime-API only (WebSocket/WebRTC, not `/v1/audio/speech`) (https://developers.openai.com/api/docs/deprecations). Pricing: gpt-4o-mini-tts $12 per 1M audio tokens (~$0.015/min); gpt-realtime-2.1-mini $20 per 1M audio output tokens, $0.60 per 1M text tokens. Language support "generally follows Whisper", which includes Latin, Greek, Hebrew, Japanese, and `instructions` can steer accent/style ("read as Classical Latin, c always /k/, v as /w/"). Quality 4/5 but no phoneme control, occasional mispronunciations, and the batch endpoint disappears in a month; not a safe foundation.

### ElevenLabs
- Eleven v4 / v4 Turbo (Sep 2026) 90+ languages, v3 70+, Multilingual v2 29. Russian, French, German, Italian, Greek, Japanese in all; Hebrew only in v3/v4; Latin in none (https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support). API $0.08 per 1,000 chars for v4/v3/Multilingual v2 ($80/1M), $0.04 for Turbo/Flash; free 10k chars/month (non-commercial, attribution). Quality 5/5 and very expressive, but 5× the price of Azure, and Latin is read with a guessed accent.

### Open-source local models
- Kokoro-82M (Apache 2.0, https://github.com/hexgrad/kokoro): en, es, fr, hi, it, ja, pt-br, zh; no ru/de/el/he. Inline IPA override `[Cicero](/ˈkikeroː/)` makes it the simplest free engine for restored Latin via the Italian or Spanish voice. Quality 4/5 fr/it/ja.
- Piper (MIT, https://github.com/rhasspy/piper/blob/master/VOICES.md): ru denis/dmitri/irina/ruslan (medium), fr siwis/tom/upmc (medium), de thorsten (high), it paola (medium), el rapunzelina (low); no he/ja/la. Phonemises with espeak-ng, which has a Latin phonemiser (`-v la`), so an Italian Piper voice can be driven with Latin phonemes (the LatinLearn project does this). Quality 3/5, fast on CPU.
- Qwen3-TTS (Apache 2.0, Jan 2026): 10 languages incl. zh, en, ja, ko, de, fr, ru, es, it, pt. Quality 4/5, needs a GPU. MOSS-TTS v1.5 (May 2026, Apache-2.0 reported): 31 languages incl. fr/de/it/ja. Chatterbox Multilingual (MIT, 23 languages incl. ru/fr/de/it/el/he/ja) was retired by Resemble in Aug 2026 but the weights remain usable. XTTS v2 (17 languages incl. ru/fr/de/it/ja) and F5-TTS, Fish/OpenAudio S1-mini (13 languages incl. ru/de/fr/it/ja) are non-commercial licences.

### Latin specifically
No commercial or open model ships a Latin voice. Options, in order of fidelity:
1. Italian (or Spanish) neural voice + IPA via SSML. Latin spelling with macrons is near-phonemic, so a 30-rule rule-based G2P (c→k, g→g, v→w, qu→kʷ, ae→ai̯, oe→oi̯, au→au̯, final -m nasalised, vowel length from macrons, penult/antepenult stress) is enough. Works today on Azure `it-IT-DiegoNeural` (phoneme tag) and Google Chirp 3 HD it-IT (custom pronunciations). Stress is the main thing an Italian voice otherwise gets wrong.
2. Kokoro Italian/Spanish voice with inline IPA (free, offline, Apache).
3. Ecclesiastical: plain Latin text into any Italian voice already yields a plausible Italianate reading (c before e/i → /tʃ/, v → /v/, ae → /e/); add IPA only to fix stress.
4. gpt-4o-mini-tts / gpt-realtime-mini with instructions: good accent but no phonetic guarantee; batch endpoint dies 2027-01-06.

## 3. Runtime browser voices (fallback)
- Microsoft Edge exposes online neural voices named `Microsoft <Name> Online (Natural) - <Language> (<Region>)`, e.g. Denise/Henri/VivienneMultilingual (fr-FR), Katja/Conrad/SeraphinaMultilingual (de-DE), Isabella/Giuseppe (it-IT), Svetlana/Dmitry (ru-RU). These are the best browser voices available; other Chromium browsers on Windows 11 only see them if the user installs the voice pack.
- Chrome desktop adds network voices named `Google français`, `Google Deutsch`, `Google italiano`, `Google русский` (`localService=false`; known cut-off after ~14–15 s of speech, so chunk sentences).
- Android Chrome lists Google TTS voices as `Google Deutsch 2 (Natural)` or `Android Speech Recognition and Synthesis from Google ru-ru-x-ruc-network`; `*-network` variants are the better ones.
- Apple: Safari on macOS/iOS exposes only the bundled compact voices (fr: Thomas, Amélie, Audrey; de: Anna, Petra, Helena; it: Alice, Federica; ru: Milena, Katya, Yuri). Siri voices and user-downloaded Enhanced/Premium voices are generally not listed (confirmed again for Safari 26.3.1 in Oct 2026), and the Web Speech API has no `quality` field; names are localised. The curated per-language JSON lists in https://github.com/readium/speech (`json/fr.json`, `de.json`, `it.json`, `ru.json`, each with a `quality` ranking) are the most reliable way to pick a voice by name.
- Detection: wait for `voiceschanged`, then rank `/Online \(Natural\)/` > `/^Google /` (desktop) or `/\(Natural\)|-network/` (Android) > names from the readium list > anything matching `lang`. Avoid names containing `Compact`, `Eloquence`, `Novelty`.

## 4. Slow playback and pronunciation checking
- `audio.playbackRate = 0.7` keeps pitch by default (`preservesPitch` true) in Chrome 86+, Firefox 101+, Safari 17.2+ (older WebKit: `webkitPreservesPitch`). WebKit historically ignored it when the element was routed through an AudioContext, so use a plain `<audio>` element. For guaranteed quality on old devices, pre-render a slow variant at build time: `ffmpeg -i w.wav -af "atempo=0.75,loudnorm" w_slow.mp3` (or rubberband for better transients).
- SpeechRecognition: Chrome/Edge desktop and Android (cloud Google; on-device via `processLocally: true` and `SpeechRecognition.install({langs:['fr-FR']})` from Chrome 139, ~60 MB per language pack, language coverage still expanding); Safari iOS 14.5+ via `webkitSpeechRecognition` for Apple's dictation locales (ru, fr, de, it, el, he, ja all present; no Latin); Firefox Android none, Firefox desktop reportedly enabled in 160 (Nov 2026, unverified). Recognition is a crude pronunciation check (string similarity of transcript vs target); for Latin, run Whisper in-browser (transformers.js) which does have a Latin model, or Azure Pronunciation Assessment for the modern languages. Always treat it as a hint, not a score.

## Comparison table

| Source | Languages (of ru la fr de it, +el he ja) | Quality | Cost | Licence | Fetch |
|---|---|---|---|---|---|
| Lingua Libre | fr 428k, de 20k, ru 17k, it 12k, he 3k, ja 0.9k, el 0.3k, la 0.2k words | 4 (native, single words) | free | CC BY-SA 4.0 | SPARQL + Commons transcode URL |
| Tatoeba | ru 9.5k, it 1.6k, fr 2.1k, de 5.3k reusable sentences; la unlicensed; el none | 4 | free | per clip: CC0 / BY / BY-SA / BY-NC | CSV exports + audio.tatoeba.org |
| Common Voice 27 | de 1.4k h, fr 1.1k h, ja 373 h, it 364 h, ru 257 h, el 20 h, he 5 h; no la | 2–3 (crowd) | free | CC0 | Data Collective bulk download |
| Commons / Wiktionary cats | ru 20k, fr 3.6k, he 1.2k, de (subcats), el 244 | 3–4 | free | mostly CC BY-SA 3.0/4.0 | Commons API categorymembers |
| Forvo API | all incl. la (crowd) | 4 | $2–28.95/mo | proprietary, no caching | REST, playback only |
| edge-tts | ru fr de it el he ja (2–4 voices each), no la | 4 | free | unofficial, breaks | `edge-tts` CLI |
| Azure Speech | all but la; ru HD in preview | 5 (fr de it), 4 ru | ~$15/1M, 0.5M free/mo | commercial ToS | REST + SSML/IPA |
| Google Chirp 3 HD | all but la (el, he added 12/2025) | 5 | $30/1M, 1M free/mo | commercial ToS | REST + IPA custom pron. |
| Amazon Polly gen. | fr de it (ru standard only; no el he la) | 5 fr/de/it, 2 ru | $30/1M | commercial ToS | SDK/CLI |
| OpenAI TTS | all incl. la (Whisper list) | 4 | $12–20/1M tokens | deprecated 2027-01-06 | REST → Realtime |
| ElevenLabs v4 | all but la; he v3+ | 5 | $80/1M | commercial; free tier NC | REST |
| Kokoro | fr it ja (+es for la hack) | 4 | free/local | Apache 2.0 | Python, inline IPA |
| Piper | ru fr de it el (+ la via espeak-ng phonemes) | 3 | free/local | MIT | CLI |
| Qwen3-TTS / MOSS | ru fr de it ja | 4 | GPU | Apache 2.0 | Python |
| Browser voices | depends on OS/browser | 2–4 | free | n/a | Web Speech API |

## Recommended pipeline for a static GitHub Pages site

1. Human recordings first (build step, Python, results committed under `audio/<lang>/`):
   - Words: Lingua Libre via SPARQL exact match on `P7`; prefer speakers with many recordings (or a whitelist you have listened to); download the Commons `.mp3` transcode (or WAV → `ffmpeg loudnorm` → 64 kbps mono MP3); write `audio/credits.json` with speaker, file URL, "CC BY-SA 4.0" and render a credits page.
   - Sentences: Tatoeba join of `sentences_with_audio.csv` with the per-language export, keep CC0 / CC BY 4.0 / CC BY-SA 4.0 (add BY-NC if the site stays non-commercial), fetch `audio.tatoeba.org/sentences/<lang>/<id>.mp3`, attribute the username.
2. Neural TTS fallback for anything missing, also at build time, cached so each string is synthesised once: Azure Neural (fr/de/it/ru; 0.5M free chars/month covers roughly 50k words or 8k sentences per month at zero cost) or Google Chirp 3 HD (best Russian, 1M free/month). For Latin use the same Italian voice with IPA generated by a rule-based G2P (classical) or plain text (ecclesiastical), and mark these files as synthetic in the UI. Keep edge-tts only as a local prototyping engine. Budget for the whole five-language corpus (≈5k words + 2k sentences per language ≈ 4M chars): about $60 on Azure or $90 on Chirp 3 HD, less if spread over the monthly free tiers.
3. Browser `speechSynthesis` last, with the voice-ranking heuristic above and sentence chunking under 14 s; never for Latin unless an Italian voice is present.
4. Playback: one `<audio>` element, `playbackRate` 0.7 for "slow", pre-rendered `_slow.mp3` as an offline fallback.

## API examples

Lingua Libre lookup and MP3 download (Python):

```python
import requests, hashlib, re, urllib.parse
SPARQL = "https://lingualibre.org/bigdata/namespace/wdq/sparql"
LANG = {"fra": "Q21", "deu": "Q24", "rus": "Q129", "ita": "Q385", "lat": "Q384", "ell": "Q205", "heb": "Q397", "jpn": "Q389"}
UA = {"User-Agent": "my-static-site-audio-bot/1.0 (contact: you@example.org)"}

def lingualibre(word, iso):
    q = f'''SELECT ?file ?speakerLabel WHERE {{
      ?r prop:P2 entity:Q2 ; prop:P4 entity:{LANG[iso]} ; prop:P7 "{word}" ;
         prop:P3 ?file ; prop:P5 ?speaker .
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". }} }}'''
    r = requests.get(SPARQL, params={"query": q}, headers={**UA, "Accept": "application/sparql-results+json"}, timeout=60)
    return [(b["file"]["value"], b["speakerLabel"]["value"]) for b in r.json()["results"]["bindings"]]

def commons_mp3(filepath_url):
    name = urllib.parse.unquote(filepath_url.rsplit("/", 1)[1]).replace(" ", "_")
    h = hashlib.md5(name.encode()).hexdigest()
    q = urllib.parse.quote(name)
    return f"https://upload.wikimedia.org/wikipedia/commons/transcoded/{h[0]}/{h[:2]}/{q}/{q}.mp3"

for url, speaker in lingualibre("bonjour", "fra"):
    print(speaker, commons_mp3(url))   # -> .../transcoded/x/xy/LL-Q150_(fra)-LoquaxFR-bonjour.wav/LL-Q150_(fra)-LoquaxFR-bonjour.wav.mp3
```

Tatoeba (shell + Python):

```bash
curl -LO https://downloads.tatoeba.org/exports/sentences_with_audio.tar.bz2 && tar xjf sentences_with_audio.tar.bz2
curl -LO https://downloads.tatoeba.org/exports/per_language/rus/rus_sentences.tsv.bz2
# join: keep rows whose licence is CC0 1.0 / CC BY 4.0 / CC BY-SA 4.0, then
curl -o audio/ru/243.mp3 https://audio.tatoeba.org/sentences/rus/243.mp3   # attribute "Inego", CC BY 4.0
```

Azure TTS with IPA for classical Latin (curl; `SPEECH_KEY` from the portal, region e.g. `westeurope`):

```bash
curl -s -X POST "https://westeurope.tts.speech.microsoft.com/cognitiveservices/v1" \
  -H "Ocp-Apim-Subscription-Key: $SPEECH_KEY" -H "Content-Type: application/ssml+xml" \
  -H "X-Microsoft-OutputFormat: audio-24khz-96kbitrate-mono-mp3" \
  --data '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="it-IT">
  <voice name="it-IT-DiegoNeural"><prosody rate="-10%">
    <phoneme alphabet="ipa" ph="ˈkiːkeroː">Cicero</phoneme>
    <phoneme alphabet="ipa" ph="ˈweːnit">venit</phoneme>
  </prosody></voice></speak>' -o audio/la/cicero_venit.mp3
```

Google Chirp 3 HD (curl, `gcloud auth print-access-token`):

```bash
curl -s -X POST "https://texttospeech.googleapis.com/v1/text:synthesize" \
  -H "Authorization: Bearer $(gcloud auth print-access-token)" -H "Content-Type: application/json" \
  -d '{"input":{"text":"Здравствуйте, как дела?"},
       "voice":{"languageCode":"ru-RU","name":"ru-RU-Chirp3-HD-Aoede"},
       "audioConfig":{"audioEncoding":"MP3","speakingRate":0.95}}' | jq -r .audioContent | base64 -d > audio/ru/hello.mp3
```

edge-tts for prototyping: `edge-tts --voice de-DE-ChristophNeural --text "Guten Morgen" --write-media de/guten_morgen.mp3`

Browser voice choice and slow playback (JS):

```js
function pickVoice(lang) {
  const vs = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang));
  const score = v => /Online \(Natural\)/.test(v.name) ? 4 : /^Google |\(Natural\)|-network/.test(v.name) ? 3
                 : /Compact|Eloquence|Novelty/.test(v.name) ? 0 : 1;
  return vs.sort((a, b) => score(b) - score(a))[0];
}
speechSynthesis.addEventListener("voiceschanged", () => { window.voice = pickVoice("fr"); });
const a = new Audio("audio/fr/bonjour.mp3"); a.preservesPitch = true; a.playbackRate = slow ? 0.7 : 1; a.play();
```
