/* Registry of Sermo courses. The app reads this before anything else; a course's files are loaded
   only when the learner opens that language. Add a language by adding an entry here. */
var SERMO = (typeof window !== "undefined" ? (window.SERMO = window.SERMO || {}) : (this.SERMO = this.SERMO || {}));
SERMO.registry = [
  { code: 'it', name: 'Italian', nativeName: 'Italiano', emblem: '🇮🇹', script: 'latin',
    files: ['courses/it/course.js', 'courses/it/a1.js', 'courses/it/a2.js', 'courses/it/b1.js', 'courses/it/b2.js', 'courses/it/c1.js'] },
  { code: 'fr', name: 'French', nativeName: 'Français', emblem: '🇫🇷', script: 'latin',
    files: ['courses/fr/course.js', 'courses/fr/a1.js', 'courses/fr/a2.js', 'courses/fr/b1.js', 'courses/fr/b2.js', 'courses/fr/c1.js'] },
  { code: 'de', name: 'German', nativeName: 'Deutsch', emblem: '🇩🇪', script: 'latin',
    files: ['courses/de/course.js', 'courses/de/a1.js', 'courses/de/a2.js', 'courses/de/b1.js', 'courses/de/b2.js', 'courses/de/c1.js'] },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', emblem: '🇷🇺', script: 'cyrillic',
    files: ['courses/ru/course.js', 'courses/ru/a1.js', 'courses/ru/a2.js', 'courses/ru/b1.js', 'courses/ru/b2.js', 'courses/ru/c1.js'] },
  { code: 'la', name: 'Latin', nativeName: 'Lingua Latina', emblem: '🏛️', script: 'latin',
    files: ['courses/la/course.js', 'courses/la/a1.js', 'courses/la/a2.js', 'courses/la/b1.js', 'courses/la/b2.js', 'courses/la/c1.js'] },
];
