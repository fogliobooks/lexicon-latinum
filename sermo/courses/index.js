/* Registry of Sermo courses. The app reads this before anything else; a course's files are loaded
   only when the learner opens that language. Add a language by adding an entry here. */
var SERMO = (typeof window !== "undefined" ? (window.SERMO = window.SERMO || {}) : (this.SERMO = this.SERMO || {}));
SERMO.registry = [
  { code: 'it', name: 'Italian', nativeName: 'Italiano', emblem: 'It', accent: '#E8897A', accentDeep: '#B5584A', accentSoft: '#FBE6E1', motto: ['Chi va piano va sano e va lontano.', 'Who goes slowly goes safely and goes far.'], script: 'latin',
    files: ['courses/it/course.js', 'courses/it/a1.js', 'courses/it/a1b.js', 'courses/it/a2.js', 'courses/it/a2b.js', 'courses/it/b1.js', 'courses/it/b1b.js', 'courses/it/b2.js', 'courses/it/b2b.js', 'courses/it/c1.js', 'courses/it/c1b.js'] },
  { code: 'fr', name: 'French', nativeName: 'Français', emblem: 'Fr', accent: '#4FA3DC', accentDeep: '#2B7CB2', accentSoft: '#DDEFFA', motto: ['Petit à petit, l’oiseau fait son nid.', 'Little by little, the bird builds its nest.'], script: 'latin',
    files: ['courses/fr/course.js', 'courses/fr/a1.js', 'courses/fr/a1b.js', 'courses/fr/a2.js', 'courses/fr/a2b.js', 'courses/fr/b1.js', 'courses/fr/b1b.js', 'courses/fr/b2.js', 'courses/fr/b2b.js', 'courses/fr/c1.js', 'courses/fr/c1b.js'] },
  { code: 'de', name: 'German', nativeName: 'Deutsch', emblem: 'De', accent: '#D9A441', accentDeep: '#95701E', accentSoft: '#F8ECD2', motto: ['Übung macht den Meister.', 'Practice makes the master.'], script: 'latin',
    files: ['courses/de/course.js', 'courses/de/a1.js', 'courses/de/a1b.js', 'courses/de/a2.js', 'courses/de/a2b.js', 'courses/de/b1.js', 'courses/de/b1b.js', 'courses/de/b2.js', 'courses/de/b2b.js', 'courses/de/c1.js', 'courses/de/c1b.js'] },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', emblem: 'Ru', accent: '#D96A86', accentDeep: '#A6425E', accentSoft: '#F9E1E8', motto: ['Повторе́ние — мать уче́ния.', 'Repetition is the mother of learning.'], script: 'cyrillic',
    files: ['courses/ru/course.js', 'courses/ru/a1.js', 'courses/ru/a1b.js', 'courses/ru/a2.js', 'courses/ru/a2b.js', 'courses/ru/b1.js', 'courses/ru/b1b.js', 'courses/ru/b2.js', 'courses/ru/b2b.js', 'courses/ru/c1.js', 'courses/ru/c1b.js'] },
  { code: 'la', name: 'Latin', nativeName: 'Lingua Latina', emblem: 'La', accent: '#9B7FD1', accentDeep: '#6B52A6', accentSoft: '#ECE6F8', motto: ['Gutta cavat lapidem nōn vī sed saepe cadendō.', 'The drop hollows the stone not by force but by falling often.'], script: 'latin',
    files: ['courses/la/course.js', 'courses/la/a1.js', 'courses/la/a1b.js', 'courses/la/a2.js', 'courses/la/a2b.js', 'courses/la/b1.js', 'courses/la/b1b.js', 'courses/la/b2.js', 'courses/la/b2b.js', 'courses/la/c1.js', 'courses/la/c1b.js', 'courses/la/vocab1.js', 'courses/la/vocab2.js'] },
];
