/* Russian course metadata. Items and sentences carry two forms: l2 (plain Cyrillic, ё written as ё)
   and show (the same text with the stressed vowel of every word of two or more syllables marked with
   the combining acute accent U+0301; monosyllables and ё are left unmarked). */
SERMO.defineCourse({
  code: 'ru',
  name: 'Russian',
  nativeName: 'Русский',
  emblem: '🇷🇺',
  script: 'cyrillic',
  dir: 'ltr',
  locale: 'ru-RU',
  voices: ['ru-RU-SvetlanaNeural', 'ru-RU-DmitryNeural'],
  chars: ['ё', 'ъ', 'э', 'ю', 'я', 'ж', 'ш', 'щ', 'ч', 'ц', 'ы', 'й', 'ь', '«', '»'],
  compare: {
    accents: 'ignore',
    equivalents: [['ё', 'е']],
    typoTolerance: true
  },
  display: {
    showField: 'show',
    showLabel: 'Show stress marks'
  },
  levels: [
    { id: 'A1', title: 'Beginner', blurb: 'Greetings, people and things, first verbs, the nominative, accusative and prepositional cases, numbers and age.' },
    { id: 'A2', title: 'Elementary', blurb: 'Having and lacking, the past tense, food, the dative and instrumental, going places, first aspect pairs, adjectives and the full singular declension.' },
    { id: 'B1', title: 'Intermediate', blurb: 'Plural declension, adjectives and pronouns in every case, verbs of motion, aspect in depth, imperatives, numerals with case, dates and time, reflexive verbs and the conditional.' },
    { id: 'B2', title: 'Upper intermediate', blurb: 'Comparison, participles and gerunds, word order and particles, register, indefinite and negative pronouns, verbal government, the meanings of verbal prefixes.' },
    { id: 'C1', title: 'Advanced', blurb: 'Argumentation and connectors, idiom and frozen forms, nominal style and the written language, colloquial speech, numerals in full and the vocabulary of public debate.' }
  ],
  about: 'Contemporary standard Russian as spoken in Moscow and St Petersburg and written in the press. The course assumes you can already read Cyrillic and starts from zero vocabulary. Every word and sentence can be displayed with stress marks (the acute accent over the stressed vowel), because stress is not written in ordinary Russian text yet decides pronunciation and often meaning; ё is always stressed and is written as ё throughout. The six cases are built up one at a time with full tables, singular first and then plural; verbal aspect pairs are taught as separate words with cross-references; verbs of motion, numerals with case, participles and gerunds and questions of word order and register get their own units.',
  credits: 'Grammar follows the Academy Grammar (Русская грамматика, 1980) and Wade, A Comprehensive Russian Grammar; stress follows Зализняк, Грамматический словарь русского языка, and the Орфоэпический словарь. Frequency ordering is guided by Ляшевская & Шаров, Частотный словарь современного русского языка.'
});
