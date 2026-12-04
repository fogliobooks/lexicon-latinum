/* Registry of Sermo courses. The app reads this before anything else; a course's files are loaded
   only when the learner opens that language. Add a language by adding an entry here. */
var SERMO = (typeof window !== "undefined" ? (window.SERMO = window.SERMO || {}) : (this.SERMO = this.SERMO || {}));
SERMO.registry = [
  { code: 'it', name: 'Italian', nativeName: 'Italiano', emblem: 'It', accent: '#b1512d', accentDark: '#e0876a', accentSoft: '#f1dccf', motto: ['Chi va piano va sano e va lontano.', 'Who goes slowly goes safely and goes far.'], script: 'latin',
    files: ['courses/it/course.js', 'courses/it/a1.js', 'courses/it/a2.js', 'courses/it/b1.js', 'courses/it/b2.js', 'courses/it/c1.js'] },
  { code: 'fr', name: 'French', nativeName: 'Français', emblem: 'Fr', accent: '#2f4f86', accentDark: '#8fa9dc', accentSoft: '#dbe2ef', motto: ['Petit à petit, l’oiseau fait son nid.', 'Little by little, the bird builds its nest.'], script: 'latin',
    files: ['courses/fr/course.js', 'courses/fr/a1.js', 'courses/fr/a2.js', 'courses/fr/b1.js', 'courses/fr/b2.js', 'courses/fr/c1.js'] },
  { code: 'de', name: 'German', nativeName: 'Deutsch', emblem: 'De', accent: '#8c6a12', accentDark: '#d9b85a', accentSoft: '#eee3c3', motto: ['Übung macht den Meister.', 'Practice makes the master.'], script: 'latin',
    files: ['courses/de/course.js', 'courses/de/a1.js', 'courses/de/a2.js', 'courses/de/b1.js', 'courses/de/b2.js', 'courses/de/c1.js'] },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', emblem: 'Ru', accent: '#8e2a3a', accentDark: '#e08a98', accentSoft: '#f0d6d9', motto: ['Повторе́ние — мать уче́ния.', 'Repetition is the mother of learning.'], script: 'cyrillic',
    files: ['courses/ru/course.js', 'courses/ru/a1.js', 'courses/ru/a2.js', 'courses/ru/b1.js', 'courses/ru/b2.js', 'courses/ru/c1.js'] },
  { code: 'la', name: 'Latin', nativeName: 'Lingua Latina', emblem: 'La', accent: '#5a3b78', accentDark: '#b89ad6', accentSoft: '#e6dcee', motto: ['Gutta cavat lapidem nōn vī sed saepe cadendō.', 'The drop hollows the stone not by force but by falling often.'], script: 'latin',
    files: ['courses/la/course.js', 'courses/la/a1.js', 'courses/la/a2.js', 'courses/la/b1.js', 'courses/la/b2.js', 'courses/la/c1.js'] },
];
