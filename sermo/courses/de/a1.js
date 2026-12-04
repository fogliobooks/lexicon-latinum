/* German A1: units 1–7 */
SERMO.addUnits('de', [
  {
    id: 'de.a1.01',
    level: 'A1',
    title: 'Hallo! Greetings and introductions',
    intro: 'Say hello, give your name and where you are from, and choose between informal du and polite Sie. You also meet the verb sein and the most important rule of German word order: the verb comes second.',
    grammar: [
      {
        id: 'de.g.sein-pronomen',
        title: 'Personal pronouns and sein',
        body: '**sein** (to be) is irregular and the most important verb in German. Learn it together with the personal pronouns.\n\n| | sein |\n|---|---|\n| ich (I) | bin |\n| du (you, informal) | bist |\n| er / sie / es (he / she / it) | ist |\n| wir (we) | sind |\n| ihr (you, informal plural) | seid |\n| sie / Sie (they / you, formal) | sind |\n\n- **sie** (lower case) means *she* or *they*; the verb tells you which: **sie ist** (she is), **sie sind** (they are).\n- **Sie** with a capital S is the polite *you*, singular and plural, and always takes the plural verb form.\n\n> Verbs ending in **-ßen** or **-sen** merge the **-st** of the du form: **du heißt**, not *heißst*.'
      },
      {
        id: 'de.g.du-sie',
        title: 'du, ihr and Sie',
        body: 'German has three words for *you*.\n\n- **du**: one person you are on familiar terms with: family, friends, children, fellow students, usually colleagues of the same rank.\n- **ihr**: several people you would each call **du**.\n- **Sie**: one or more adults you do not know well, officials, shop staff, older people. It is always capitalised and takes the same verb form as **sie** (they).\n\nWhen in doubt use **Sie**; moving to **du** is usually offered by the older or more senior person (*Wir können uns duzen*). The polite forms of a question are **Wie heißen Sie?** and **Woher kommen Sie?**; the informal ones **Wie heißt du?** and **Woher kommst du?**'
      },
      {
        id: 'de.g.verbzweit',
        title: 'The verb comes second',
        body: 'In a German statement the conjugated verb is always the **second element**, whatever comes first.\n\n| 1 | 2 (verb) | rest |\n|---|---|---|\n| Ich | komme | aus Wien. |\n| Aus Wien | komme | ich. |\n| Heute | bin | ich in Berlin. |\n\nA **yes/no question** starts with the verb: **Kommen Sie aus Deutschland?** A **W-question** starts with the question word and then the verb: **Woher kommst du?** **Wie heißen Sie?**\n\nThis rule (Verbzweitstellung) never changes in main clauses; you will meet the exception, subordinate clauses with the verb at the end, at A2.'
      }
    ],
    items: [
      { id: 'de.hallo', l2: 'hallo', l1: 'hello; hi', pos: 'intj', note: 'Informal, used at any time of day. In Austria and Bavaria you also hear servus, in Switzerland hoi (informal) and grüezi (polite).' },
      { id: 'de.guten-tag', l2: 'guten Tag', l1: 'good day; hello (daytime, neutral or formal)', pos: 'phrase', note: 'Standard polite greeting in Germany. In southern Germany and Austria people say Grüß Gott, in Switzerland Grüezi.' },
      { id: 'de.tschuess', l2: 'tschüss', l1: 'bye', pos: 'intj', note: 'Informal but very common everywhere in Germany, even in shops. Austrians also say baba or servus, Swiss say ade or tschau.' },
      { id: 'de.auf-wiedersehen', l2: 'auf Wiedersehen', l1: 'goodbye (polite)', pos: 'phrase', alt1: ['goodbye'], note: 'Literally "until we see again". On the phone it becomes auf Wiederhören.' },
      { id: 'de.ja', l2: 'ja', l1: 'yes', pos: 'adv' },
      { id: 'de.nein', l2: 'nein', l1: 'no', pos: 'adv', note: 'nein answers a question. The word that negates inside a sentence is nicht (unit 4).' },
      { id: 'de.danke', l2: 'danke', l1: 'thank you; thanks', pos: 'intj', alt2: ['danke schön', 'vielen Dank'], note: 'Stronger: danke schön, vielen Dank. Note that danke as an answer to an offer means "no, thank you".' },
      { id: 'de.bitte', l2: 'bitte', l1: 'please; you are welcome; here you are', pos: 'intj', alt1: ["you're welcome"], note: 'One word, many uses: a request (Ein Kaffee, bitte), the answer to danke (Bitte schön), handing something over (Bitte!), and "pardon?" (Wie bitte?).' },
      { id: 'de.ich', l2: 'ich', l1: 'I', pos: 'pron', note: 'Not capitalised unless it starts the sentence.' },
      { id: 'de.du', l2: 'du', l1: 'you (informal, one person)', pos: 'pron', alt1: ['you'] },
      { id: 'de.sie-formal', l2: 'Sie', l1: 'you (formal)', pos: 'pron', alt1: ['you'], note: 'Always capitalised, singular and plural; takes the same verb form as sie (they).' },
      { id: 'de.sein', l2: 'sein', l1: 'to be', pos: 'v', forms: { 'ich': 'bin', 'du': 'bist', 'er/sie/es': 'ist', 'wir': 'sind', 'ihr': 'seid', 'sie/Sie': 'sind' }, formsTitle: 'Präsens', note: 'Irregular. Also used as the possessive "his", so context decides.' },
      { id: 'de.heissen', l2: 'heißen', l1: 'to be called', pos: 'v', forms: { 'ich': 'heiße', 'du': 'heißt', 'er/sie/es': 'heißt', 'wir': 'heißen', 'ihr': 'heißt', 'sie/Sie': 'heißen' }, formsTitle: 'Präsens', note: 'Ich heiße Anna = My name is Anna. Also "to mean": Was heißt das?' },
      { id: 'de.kommen', l2: 'kommen', l1: 'to come', pos: 'v', forms: { 'ich': 'komme', 'du': 'kommst', 'er/sie/es': 'kommt', 'wir': 'kommen', 'ihr': 'kommt', 'sie/Sie': 'kommen' }, formsTitle: 'Präsens' },
      { id: 'de.aus', l2: 'aus', l1: 'from (a place of origin); out of', pos: 'prep', note: 'Takes the dative: aus der Schweiz, aus den USA. Countries without an article simply follow: aus Deutschland.' },
      { id: 'de.wie', l2: 'wie', l1: 'how', pos: 'adv', note: 'Also "what" in Wie heißen Sie? (literally "how are you called") and "like/as" in comparisons.' },
      { id: 'de.wie-gehts', l2: 'Wie geht es dir?', l1: 'How are you? (informal)', pos: 'phrase', alt2: ["Wie geht's?", 'Wie geht es Ihnen?'], alt1: ['How are you doing?'], note: 'Literally "how goes it to you". Formal: Wie geht es Ihnen? Typical answers: Gut, danke. / Es geht. / Nicht so gut.' },
      { id: 'de.deutschland', l2: 'Deutschland', l1: 'Germany', pos: 'n', gender: 'n', note: 'Most countries are neuter and used without an article: in Deutschland, aus Deutschland. Exceptions take their article: die Schweiz, die Türkei, die USA (plural), der Iran.' },
      { id: 'de.oesterreich', l2: 'Österreich', l1: 'Austria', pos: 'n', gender: 'n' },
      { id: 'de.schweiz', l2: 'die Schweiz', l1: 'Switzerland', pos: 'n', gender: 'f', note: 'Feminine, so the article changes with case: aus der Schweiz, in der Schweiz, in die Schweiz (motion towards).' },
      { id: 'de.woher', l2: 'woher', l1: 'where from', pos: 'adv', alt1: ['from where'], note: 'wo = where (location), woher = where from, wohin = where to. German keeps these three apart.' },
      { id: 'de.gut', l2: 'gut', l1: 'good; well', pos: 'adj', forms: { 'Komparativ': 'besser', 'Superlativ': 'am besten' }, note: 'Irregular comparison: gut, besser, am besten.' }
    ],
    sentences: [
      { id: 'de.a1.01.s01', l2: 'Hallo, ich bin Anna.', l1: "Hello, I'm Anna.", alt1: ['Hi, I am Anna.'], words: ['de.hallo', 'de.ich', 'de.sein'], gap: 'bin', gapHint: 'sein, ich', grammar: 'de.g.sein-pronomen' },
      { id: 'de.a1.01.s02', l2: 'Guten Tag, wie heißen Sie?', l1: 'Good day, what is your name?', alt1: ['Hello, what are you called?', "Good afternoon, what's your name?"], words: ['de.guten-tag', 'de.wie', 'de.heissen', 'de.sie-formal'], gap: 'heißen', gapHint: 'heißen, Sie', grammar: 'de.g.du-sie' },
      { id: 'de.a1.01.s03', l2: 'Ich heiße Thomas Müller.', l1: 'My name is Thomas Müller.', alt1: ["I'm called Thomas Müller."], words: ['de.heissen', 'de.ich'], gap: 'heiße', gapHint: 'heißen, ich' },
      { id: 'de.a1.01.s04', l2: 'Woher kommst du?', l1: 'Where are you from?', alt1: ['Where do you come from?'], words: ['de.woher', 'de.kommen', 'de.du'], gap: 'kommst', gapHint: 'kommen, du', grammar: 'de.g.verbzweit' },
      { id: 'de.a1.01.s05', l2: 'Ich komme aus Österreich, aus Wien.', l1: 'I come from Austria, from Vienna.', alt1: ["I'm from Austria, from Vienna."], words: ['de.kommen', 'de.aus', 'de.oesterreich'], gap: 'komme', gapHint: 'kommen, ich' },
      { id: 'de.a1.01.s06', l2: 'Kommen Sie aus Deutschland? – Ja, aus Berlin.', l1: 'Do you come from Germany? – Yes, from Berlin.', alt1: ['Are you from Germany? – Yes, from Berlin.'], words: ['de.kommen', 'de.sie-formal', 'de.deutschland', 'de.ja'], gap: 'Kommen', gapHint: 'kommen, Sie; yes/no question: verb first', grammar: 'de.g.verbzweit' },
      { id: 'de.a1.01.s07', l2: 'Wie geht es dir? – Danke, gut.', l1: 'How are you? – Fine, thanks.', alt1: ['How are you doing? – Good, thank you.'], words: ['de.wie-gehts', 'de.danke', 'de.gut'], gap: 'geht', gapHint: 'gehen, es' },
      { id: 'de.a1.01.s08', l2: 'Sind Sie Frau Schmidt? – Nein, ich bin Frau Weber.', l1: 'Are you Mrs Schmidt? – No, I am Mrs Weber.', alt1: ["Are you Ms Schmidt? – No, I'm Ms Weber."], words: ['de.sein', 'de.sie-formal', 'de.nein'], gap: 'Sind', gapHint: 'sein, Sie', grammar: 'de.g.sein-pronomen' },
      { id: 'de.a1.01.s09', l2: 'Du bist aus der Schweiz, oder?', l1: "You're from Switzerland, aren't you?", alt1: ['You are from Switzerland, right?'], words: ['de.du', 'de.sein', 'de.aus', 'de.schweiz'], gap: 'bist', gapHint: 'sein, du' },
      { id: 'de.a1.01.s10', l2: 'Wir kommen aus Zürich.', l1: 'We come from Zurich.', alt1: ["We're from Zurich."], words: ['de.kommen', 'de.aus'], gap: 'kommen', gapHint: 'kommen, wir' },
      { id: 'de.a1.01.s11', l2: 'Danke, auf Wiedersehen!', l1: 'Thank you, goodbye!', alt1: ['Thanks, goodbye!'], words: ['de.danke', 'de.auf-wiedersehen'] },
      { id: 'de.a1.01.s12', l2: 'Tschüss, Lena!', l1: 'Bye, Lena!', words: ['de.tschuess'] },
      { id: 'de.a1.01.s13', l2: '„Danke schön!“ – „Bitte schön!“', l1: '"Thank you very much!" – "You are welcome!"', alt1: ['"Thanks a lot!" – "You\'re welcome!"'], words: ['de.danke', 'de.bitte'], gap: 'Bitte', gapHint: 'the answer to danke' },
      { id: 'de.a1.01.s14', l2: 'Wie heißt du? – Ich heiße Lena.', l1: "What's your name? – My name is Lena.", alt1: ['What are you called? – I am called Lena.'], words: ['de.wie', 'de.heissen', 'de.du'], gap: 'heißt', gapHint: 'heißen, du (not heißst)', grammar: 'de.g.du-sie' },
      { id: 'de.a1.01.s15', l2: 'Er ist aus Hamburg und sie ist aus München.', l1: 'He is from Hamburg and she is from Munich.', alt1: ["He's from Hamburg and she's from Munich."], words: ['de.sein', 'de.aus'], gap: 'ist', gapHint: 'sein, er', grammar: 'de.g.sein-pronomen' },
      { id: 'de.a1.01.s16', l2: 'Ja, das ist gut.', l1: 'Yes, that is good.', alt1: ["Yes, that's good."], words: ['de.ja', 'de.sein', 'de.gut'], gap: 'gut' },
      { id: 'de.a1.01.s17', l2: 'Woher kommen Sie, Herr Bauer?', l1: 'Where are you from, Mr Bauer?', alt1: ['Where do you come from, Mr Bauer?'], words: ['de.woher', 'de.kommen', 'de.sie-formal'], gap: 'kommen', gapHint: 'kommen, Sie' },
      { id: 'de.a1.01.s18', l2: 'Ich komme aus Deutschland, und du?', l1: 'I come from Germany, and you?', alt1: ["I'm from Germany, what about you?"], words: ['de.kommen', 'de.deutschland', 'de.du'], gap: 'Deutschland' },
      { id: 'de.a1.01.s19', l2: 'Hallo, wie geht es Ihnen? – Gut, danke. Und Ihnen?', l1: 'Hello, how are you? – Fine, thank you. And you?', alt1: ['Hello, how are you doing? – Good, thanks. And you?'], words: ['de.hallo', 'de.wie-gehts', 'de.gut', 'de.danke'], gap: 'Ihnen', gapHint: 'formal "to you"', grammar: 'de.g.du-sie' }
    ],
    dialogue: [
      { who: 'Anna', l2: 'Guten Tag! Ich bin Anna Berger.', l1: 'Good day! I am Anna Berger.' },
      { who: 'Herr Keller', l2: 'Guten Tag, Frau Berger. Ich heiße Markus Keller.', l1: 'Good day, Mrs Berger. My name is Markus Keller.' },
      { who: 'Anna', l2: 'Woher kommen Sie, Herr Keller?', l1: 'Where are you from, Mr Keller?' },
      { who: 'Herr Keller', l2: 'Ich komme aus Graz, aus Österreich. Und Sie?', l1: 'I come from Graz, in Austria. And you?' },
      { who: 'Anna', l2: 'Ich komme aus Basel, aus der Schweiz.', l1: 'I come from Basel, in Switzerland.' },
      { who: 'Herr Keller', l2: 'Wie geht es Ihnen?', l1: 'How are you?' },
      { who: 'Anna', l2: 'Danke, gut. Und Ihnen?', l1: 'Fine, thank you. And you?' },
      { who: 'Herr Keller', l2: 'Auch gut, danke.', l1: 'Fine too, thanks.' }
    ]
  },
  {
    id: 'de.a1.02',
    level: 'A1',
    title: 'Family: gender, articles and haben',
    intro: 'Every German noun has a gender, and you must learn it with the word. This unit introduces the three definite articles, the plural, the remaining pronouns and the verb haben, using the vocabulary of the family.',
    grammar: [
      {
        id: 'de.g.genus-artikel',
        title: 'Gender and the definite article',
        body: 'German nouns are masculine, feminine or neuter. The gender is a property of the word, not the thing: **das Mädchen** (the girl) is neuter. Always learn the noun with its article; this course shows it in every word.\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| the | **der** Mann | **die** Frau | **das** Kind | **die** Kinder |\n\nSome patterns help:\n- Masculine: male people (**der Vater**), days, months, seasons, most nouns in **-er** that are people or tools (**der Lehrer**).\n- Feminine: female people (**die Mutter**), nouns ending in **-e** (most), **-ung**, **-heit**, **-keit**, **-schaft**, **-ion**, **-in** (**die Freundin**).\n- Neuter: diminutives in **-chen** and **-lein** (**das Mädchen**), nouns in **-um**, infinitives used as nouns (**das Essen**), most metals and most countries.\n\nIn the plural every noun takes **die**. All nouns are capitalised.'
      },
      {
        id: 'de.g.haben',
        title: 'haben and the full set of pronouns',
        body: '**haben** (to have) is the second essential verb. Only the **du** and **er/sie/es** forms are irregular.\n\n| | haben |\n|---|---|\n| ich | habe |\n| du | hast |\n| er / sie / es | hat |\n| wir | haben |\n| ihr | habt |\n| sie / Sie | haben |\n\nPronouns agree with the grammatical gender of the noun, not with meaning: **der Tisch … er ist groß** (the table … it is big), **die Familie … sie ist groß**, **das Kind … es ist klein**.\n\n> **das** on its own (without a noun) means *this/that* and works for any gender: **Das ist mein Bruder. Das ist meine Mutter.**'
      },
      {
        id: 'de.g.plural',
        title: 'Plural forms',
        body: 'There is no single plural ending; learn the plural with each noun. The main patterns:\n\n| ending | example |\n|---|---|\n| -e (often with umlaut) | der Freund → die Freunde, der Sohn → die Söhne |\n| -(e)n | die Frau → die Frauen, die Schwester → die Schwestern, die Familie → die Familien |\n| -er (often with umlaut) | das Kind → die Kinder, der Mann → die Männer |\n| – (no ending, often umlaut) | der Vater → die Väter, die Mutter → die Mütter, der Bruder → die Brüder |\n| -s | das Auto → die Autos, das Handy → die Handys |\n| -nen | die Freundin → die Freundinnen |\n\nFeminine nouns almost always take **-(e)n**; nouns in **-in** double the n. Some nouns exist only in the plural: **die Eltern** (parents), **die Leute** (people).'
      }
    ],
    items: [
      { id: 'de.mann', l2: 'der Mann', l1: 'the man; the husband', pos: 'n', gender: 'm', forms: { 'Plural': 'die Männer', 'Genitiv': 'des Mannes' }, note: 'mein Mann = my husband.' },
      { id: 'de.frau', l2: 'die Frau', l1: 'the woman; the wife; Mrs / Ms', pos: 'n', gender: 'f', forms: { 'Plural': 'die Frauen' }, note: 'Frau Weber = Mrs or Ms Weber; Fräulein is no longer used. meine Frau = my wife.' },
      { id: 'de.kind', l2: 'das Kind', l1: 'the child', pos: 'n', gender: 'n', forms: { 'Plural': 'die Kinder', 'Genitiv': 'des Kindes' } },
      { id: 'de.familie', l2: 'die Familie', l1: 'the family', pos: 'n', gender: 'f', forms: { 'Plural': 'die Familien' } },
      { id: 'de.vater', l2: 'der Vater', l1: 'the father', pos: 'n', gender: 'm', forms: { 'Plural': 'die Väter', 'Genitiv': 'des Vaters' }, note: 'Informal: der Papa.' },
      { id: 'de.mutter', l2: 'die Mutter', l1: 'the mother', pos: 'n', gender: 'f', forms: { 'Plural': 'die Mütter' }, note: 'Informal: die Mama.' },
      { id: 'de.bruder', l2: 'der Bruder', l1: 'the brother', pos: 'n', gender: 'm', forms: { 'Plural': 'die Brüder', 'Genitiv': 'des Bruders' } },
      { id: 'de.schwester', l2: 'die Schwester', l1: 'the sister', pos: 'n', gender: 'f', forms: { 'Plural': 'die Schwestern' }, note: 'Also "nurse" in Krankenschwester. Siblings together: die Geschwister.' },
      { id: 'de.eltern', l2: 'die Eltern', l1: 'the parents', pos: 'n', gender: 'pl', note: 'Plural only; one parent is ein Elternteil.' },
      { id: 'de.freund', l2: 'der Freund', l1: 'the friend (male); the boyfriend', pos: 'n', gender: 'm', forms: { 'Plural': 'die Freunde', 'Genitiv': 'des Freundes' }, note: 'mein Freund usually means "my boyfriend"; for a male friend say ein Freund von mir.' },
      { id: 'de.freundin', l2: 'die Freundin', l1: 'the friend (female); the girlfriend', pos: 'n', gender: 'f', forms: { 'Plural': 'die Freundinnen' }, note: 'meine Freundin usually means "my girlfriend"; a female friend is eine Freundin von mir.' },
      { id: 'de.maedchen', l2: 'das Mädchen', l1: 'the girl', pos: 'n', gender: 'n', forms: { 'Plural': 'die Mädchen' }, note: 'Neuter because of the ending -chen; the pronoun is es, though people often say sie in speech.' },
      { id: 'de.haben', l2: 'haben', l1: 'to have', pos: 'v', forms: { 'ich': 'habe', 'du': 'hast', 'er/sie/es': 'hat', 'wir': 'haben', 'ihr': 'habt', 'sie/Sie': 'haben' }, formsTitle: 'Präsens' },
      { id: 'de.er', l2: 'er', l1: 'he; it (masculine noun)', pos: 'pron' },
      { id: 'de.sie', l2: 'sie', l1: 'she; they', pos: 'pron', alt1: ['she', 'they'], note: 'The verb form shows which: sie ist (she is), sie sind (they are).' },
      { id: 'de.es', l2: 'es', l1: 'it', pos: 'pron' },
      { id: 'de.wir', l2: 'wir', l1: 'we', pos: 'pron' },
      { id: 'de.ihr', l2: 'ihr', l1: 'you (informal, plural)', pos: 'pron', alt1: ['you'] },
      { id: 'de.und', l2: 'und', l1: 'and', pos: 'conj' },
      { id: 'de.aber', l2: 'aber', l1: 'but', pos: 'conj', note: 'Does not count as a sentence element: Ich bin müde, aber ich arbeite (verb still second after aber).' },
      { id: 'de.oder', l2: 'oder', l1: 'or', pos: 'conj', note: 'At the end of a sentence, …, oder? means "…, right?"' },
      { id: 'de.das', l2: 'das', l1: 'this; that (pointing)', pos: 'pron', note: 'Das ist … works for all genders and numbers: Das sind meine Eltern.' },
      { id: 'de.wer', l2: 'wer', l1: 'who', pos: 'pron', forms: { 'Nominativ': 'wer', 'Akkusativ': 'wen', 'Dativ': 'wem', 'Genitiv': 'wessen' }, note: 'False friend: wer = who, not "where" (wo).' },
      { id: 'de.auch', l2: 'auch', l1: 'also; too', pos: 'adv' }
    ],
    sentences: [
      { id: 'de.a1.02.s01', l2: 'Das ist meine Familie.', l1: 'This is my family.', alt1: ['That is my family.'], words: ['de.das', 'de.familie'], gap: 'Familie', grammar: 'de.g.genus-artikel' },
      { id: 'de.a1.02.s02', l2: 'Der Mann ist mein Vater und die Frau ist meine Mutter.', l1: 'The man is my father and the woman is my mother.', words: ['de.mann', 'de.vater', 'de.frau', 'de.mutter', 'de.und'], gap: 'Der', gapHint: 'article of Mann', grammar: 'de.g.genus-artikel' },
      { id: 'de.a1.02.s03', l2: 'Hast du Geschwister? – Ja, ich habe einen Bruder und eine Schwester.', l1: 'Do you have siblings? – Yes, I have a brother and a sister.', alt1: ['Have you got brothers and sisters? – Yes, I have one brother and one sister.'], words: ['de.haben', 'de.bruder', 'de.schwester'], gap: 'Hast', gapHint: 'haben, du', grammar: 'de.g.haben' },
      { id: 'de.a1.02.s04', l2: 'Wer ist das? – Das ist mein Freund Jonas.', l1: 'Who is that? – That is my boyfriend Jonas.', alt1: ["Who's that? – That's my boyfriend Jonas."], words: ['de.wer', 'de.das', 'de.freund'], gap: 'Wer' },
      { id: 'de.a1.02.s05', l2: 'Wir haben zwei Kinder, ein Mädchen und einen Jungen.', l1: 'We have two children, a girl and a boy.', words: ['de.wir', 'de.haben', 'de.kind', 'de.maedchen'], gap: 'Kinder', gapHint: 'plural of Kind', grammar: 'de.g.plural' },
      { id: 'de.a1.02.s06', l2: 'Meine Eltern sind aus der Schweiz, aber sie wohnen in Deutschland.', l1: 'My parents are from Switzerland, but they live in Germany.', words: ['de.eltern', 'de.aber', 'de.sie'], gap: 'sind', gapHint: 'sein, sie (plural)' },
      { id: 'de.a1.02.s07', l2: 'Hat er eine Freundin? – Nein, aber er hat viele Freunde.', l1: 'Does he have a girlfriend? – No, but he has many friends.', alt1: ["Has he got a girlfriend? – No, but he's got lots of friends."], words: ['de.haben', 'de.er', 'de.freundin', 'de.freund'], gap: 'hat', gapHint: 'haben, er', grammar: 'de.g.haben' },
      { id: 'de.a1.02.s08', l2: 'Das Kind ist klein, es ist zwei Jahre alt.', l1: 'The child is small, it is two years old.', alt1: ["The child is little, it's two years old."], words: ['de.kind', 'de.es'], gap: 'es', gapHint: 'pronoun for das Kind', grammar: 'de.g.haben' },
      { id: 'de.a1.02.s09', l2: 'Seid ihr Schwestern? – Ja, wir sind Schwestern.', l1: 'Are you sisters? – Yes, we are sisters.', words: ['de.ihr', 'de.schwester', 'de.wir'], gap: 'Seid', gapHint: 'sein, ihr', grammar: 'de.g.sein-pronomen' },
      { id: 'de.a1.02.s10', l2: 'Die Mütter und die Väter kommen auch.', l1: 'The mothers and the fathers are coming too.', alt1: ['The mothers and fathers are also coming.'], words: ['de.mutter', 'de.vater', 'de.auch'], gap: 'Mütter', gapHint: 'plural of Mutter', grammar: 'de.g.plural' },
      { id: 'de.a1.02.s11', l2: 'Ist das dein Bruder oder dein Freund?', l1: 'Is that your brother or your boyfriend?', words: ['de.das', 'de.bruder', 'de.oder', 'de.freund'], gap: 'oder' },
      { id: 'de.a1.02.s12', l2: 'Meine Schwester hat drei Kinder.', l1: 'My sister has three children.', alt1: ["My sister's got three children."], words: ['de.schwester', 'de.haben', 'de.kind'], gap: 'hat', gapHint: 'haben, sie (singular)' },
      { id: 'de.a1.02.s13', l2: 'Habt ihr eine große Familie?', l1: 'Do you have a big family?', alt1: ['Have you (all) got a big family?'], words: ['de.haben', 'de.ihr', 'de.familie'], gap: 'Habt', gapHint: 'haben, ihr', grammar: 'de.g.haben' },
      { id: 'de.a1.02.s14', l2: 'Die Frau ist nett und der Mann ist auch nett.', l1: 'The woman is nice and the man is nice too.', words: ['de.frau', 'de.mann', 'de.auch', 'de.und'], gap: 'der', gapHint: 'article of Mann' },
      { id: 'de.a1.02.s15', l2: 'Sie ist meine Freundin, sie kommt aus Köln.', l1: 'She is my girlfriend, she comes from Cologne.', alt1: ["She's my girlfriend, she's from Cologne."], words: ['de.sie', 'de.freundin', 'de.kommen'], gap: 'kommt', gapHint: 'kommen, sie (singular)' },
      { id: 'de.a1.02.s16', l2: 'Das Mädchen heißt Mia, es ist meine Nichte.', l1: 'The girl is called Mia, she is my niece.', alt1: ["The girl's name is Mia, she's my niece."], words: ['de.maedchen', 'de.heissen', 'de.es'], gap: 'Das', gapHint: 'article of Mädchen', grammar: 'de.g.genus-artikel' },
      { id: 'de.a1.02.s17', l2: 'Wer sind die Leute? – Das sind meine Eltern.', l1: 'Who are those people? – Those are my parents.', words: ['de.wer', 'de.das', 'de.eltern'], gap: 'sind', gapHint: 'sein, plural' }
    ],
    dialogue: [
      { who: 'Lena', l2: 'Ist das deine Familie?', l1: 'Is that your family?' },
      { who: 'Jonas', l2: 'Ja. Das ist mein Vater und das ist meine Mutter.', l1: 'Yes. This is my father and this is my mother.' },
      { who: 'Lena', l2: 'Und wer ist das Mädchen?', l1: 'And who is the girl?' },
      { who: 'Jonas', l2: 'Das ist meine Schwester Emma. Sie ist zehn.', l1: 'That is my sister Emma. She is ten.' },
      { who: 'Lena', l2: 'Hast du auch einen Bruder?', l1: 'Do you also have a brother?' },
      { who: 'Jonas', l2: 'Nein, ich habe keinen Bruder. Und du? Hast du Geschwister?', l1: 'No, I have no brother. And you? Do you have siblings?' },
      { who: 'Lena', l2: 'Ja, ich habe zwei Brüder. Sie wohnen in Hamburg.', l1: 'Yes, I have two brothers. They live in Hamburg.' }
    ]
  },
  {
    id: 'de.a1.03',
    level: 'A1',
    title: 'Numbers, age, where you live and work',
    intro: 'Count to a hundred, say how old you are, where you live and what you do. The grammar is the regular present tense, which covers most German verbs, plus the vowel change in sprechen.',
    grammar: [
      {
        id: 'de.g.zahlen',
        title: 'Numbers 0–100',
        body: '| | | | |\n|---|---|---|---|\n| 0 null | 1 eins | 2 zwei | 3 drei |\n| 4 vier | 5 fünf | 6 sechs | 7 sieben |\n| 8 acht | 9 neun | 10 zehn | 11 elf |\n| 12 zwölf | 13 dreizehn | 14 vierzehn | 15 fünfzehn |\n| 16 sechzehn | 17 siebzehn | 18 achtzehn | 19 neunzehn |\n| 20 zwanzig | 30 dreißig | 40 vierzig | 50 fünfzig |\n| 60 sechzig | 70 siebzig | 80 achtzig | 90 neunzig |\n| 100 hundert | 1000 tausend | | |\n\n- 13–19 add **-zehn**; note **sechzehn** and **siebzehn** lose a letter.\n- 21–99 are said units first, joined by **und**, written as one word: 21 **einundzwanzig**, 45 **fünfundvierzig**, 99 **neunundneunzig**.\n- **eins** becomes **ein-** inside a number (einundzwanzig) and **ein/eine** before a noun.\n- On the phone and in Switzerland **zwo** is often used for *zwei* to avoid confusion with *drei*.'
      },
      {
        id: 'de.g.praesens-regelmaessig',
        title: 'The regular present tense',
        body: 'Take off **-en** from the infinitive and add the endings.\n\n| | wohnen | arbeiten | sprechen |\n|---|---|---|---|\n| ich | wohn**e** | arbeit**e** | sprech**e** |\n| du | wohn**st** | arbeit**est** | spr**i**ch**st** |\n| er / sie / es | wohn**t** | arbeit**et** | spr**i**ch**t** |\n| wir | wohn**en** | arbeit**en** | sprech**en** |\n| ihr | wohn**t** | arbeit**et** | sprech**t** |\n| sie / Sie | wohn**en** | arbeit**en** | sprech**en** |\n\n- Stems ending in **-t** or **-d** insert an **e** before -st and -t: **du arbeitest, er findet**.\n- A group of strong verbs changes the stem vowel in the **du** and **er/sie/es** forms only: **e → i** (sprechen → spricht, essen → isst, nehmen → nimmt), **e → ie** (lesen → liest, sehen → sieht), **a → ä** (fahren → fährt, schlafen → schläft). These are marked in the word notes.\n\nGerman has one present tense: **ich wohne** means both *I live* and *I am living*.'
      }
    ],
    items: [
      { id: 'de.eins', l2: 'eins', l1: 'one', pos: 'num', note: 'eins when counting; ein/eine before a noun (ein Kind, eine Frau).' },
      { id: 'de.zwei', l2: 'zwei', l1: 'two', pos: 'num', note: 'On the phone often zwo, to distinguish from drei.' },
      { id: 'de.drei', l2: 'drei', l1: 'three', pos: 'num' },
      { id: 'de.vier', l2: 'vier', l1: 'four', pos: 'num' },
      { id: 'de.fuenf', l2: 'fünf', l1: 'five', pos: 'num' },
      { id: 'de.sechs', l2: 'sechs', l1: 'six', pos: 'num', note: 'The x-sound disappears in sechzehn and sechzig.' },
      { id: 'de.sieben', l2: 'sieben', l1: 'seven', pos: 'num', note: 'siebzehn, siebzig (not siebenzehn).' },
      { id: 'de.acht', l2: 'acht', l1: 'eight', pos: 'num' },
      { id: 'de.neun', l2: 'neun', l1: 'nine', pos: 'num', note: 'Do not confuse with neu (new).' },
      { id: 'de.zehn', l2: 'zehn', l1: 'ten', pos: 'num' },
      { id: 'de.elf', l2: 'elf', l1: 'eleven', pos: 'num' },
      { id: 'de.zwoelf', l2: 'zwölf', l1: 'twelve', pos: 'num' },
      { id: 'de.zwanzig', l2: 'zwanzig', l1: 'twenty', pos: 'num', note: '21 = einundzwanzig, 22 = zweiundzwanzig: units first, one word.' },
      { id: 'de.hundert', l2: 'hundert', l1: 'hundred', pos: 'num', note: '100 = hundert or einhundert; 200 = zweihundert; 135 = hundertfünfunddreißig.' },
      { id: 'de.alt', l2: 'alt', l1: 'old', pos: 'adj', forms: { 'Komparativ': 'älter', 'Superlativ': 'am ältesten' }, note: 'Wie alt bist du? = How old are you? Ich bin 20 Jahre alt.' },
      { id: 'de.jahr', l2: 'das Jahr', l1: 'the year', pos: 'n', gender: 'n', forms: { 'Plural': 'die Jahre', 'Genitiv': 'des Jahres' } },
      { id: 'de.wohnen', l2: 'wohnen', l1: 'to live (reside)', pos: 'v', forms: { 'ich': 'wohne', 'du': 'wohnst', 'er/sie/es': 'wohnt', 'wir': 'wohnen', 'ihr': 'wohnt', 'sie/Sie': 'wohnen' }, formsTitle: 'Präsens', note: 'wohnen = to live at an address; leben = to be alive, to live in a country or in general.' },
      { id: 'de.arbeiten', l2: 'arbeiten', l1: 'to work', pos: 'v', forms: { 'ich': 'arbeite', 'du': 'arbeitest', 'er/sie/es': 'arbeitet', 'wir': 'arbeiten', 'ihr': 'arbeitet', 'sie/Sie': 'arbeiten' }, formsTitle: 'Präsens', note: 'Stem ends in -t, so du arbeitest, er arbeitet.' },
      { id: 'de.lernen', l2: 'lernen', l1: 'to learn; to study (a subject)', pos: 'v', forms: { 'ich': 'lerne', 'du': 'lernst', 'er/sie/es': 'lernt', 'wir': 'lernen', 'ihr': 'lernt', 'sie/Sie': 'lernen' }, formsTitle: 'Präsens', note: 'lernen = to learn, also to revise; studieren = to study at university.' },
      { id: 'de.sprechen', l2: 'sprechen', l1: 'to speak', pos: 'v', forms: { 'ich': 'spreche', 'du': 'sprichst', 'er/sie/es': 'spricht', 'wir': 'sprechen', 'ihr': 'sprecht', 'sie/Sie': 'sprechen' }, formsTitle: 'Präsens', note: 'Strong verb, e → i in the du and er forms.' },
      { id: 'de.in', l2: 'in', l1: 'in; into', pos: 'prep', note: 'Dative for a location (in der Stadt), accusative for movement into (in die Stadt). See unit 6 and A2.' },
      { id: 'de.stadt', l2: 'die Stadt', l1: 'the town; the city', pos: 'n', gender: 'f', forms: { 'Plural': 'die Städte' }, note: 'Pronounced with a short a: "Schtatt".' },
      { id: 'de.deutsch', l2: 'Deutsch', l1: 'German (language)', pos: 'n', gender: 'n', note: 'Capitalised as the name of the language (Ich lerne Deutsch), lower case as an adjective (ein deutsches Auto) or adverb (Sprichst du deutsch?).' }
    ],
    sentences: [
      { id: 'de.a1.03.s01', l2: 'Wie alt bist du? – Ich bin zwanzig Jahre alt.', l1: 'How old are you? – I am twenty years old.', alt1: ["How old are you? – I'm twenty."], words: ['de.alt', 'de.zwanzig', 'de.jahr'], gap: 'alt', grammar: 'de.g.zahlen' },
      { id: 'de.a1.03.s02', l2: 'Mein Bruder ist elf und meine Schwester ist sieben.', l1: 'My brother is eleven and my sister is seven.', words: ['de.elf', 'de.sieben', 'de.bruder'], gap: 'elf' },
      { id: 'de.a1.03.s03', l2: 'Wo wohnst du? – Ich wohne in Leipzig.', l1: 'Where do you live? – I live in Leipzig.', words: ['de.wohnen', 'de.in'], gap: 'wohnst', gapHint: 'wohnen, du', grammar: 'de.g.praesens-regelmaessig' },
      { id: 'de.a1.03.s04', l2: 'Wir wohnen in einer kleinen Stadt in Österreich.', l1: 'We live in a small town in Austria.', words: ['de.wohnen', 'de.stadt', 'de.in', 'de.oesterreich'], gap: 'wohnen', gapHint: 'wohnen, wir' },
      { id: 'de.a1.03.s05', l2: 'Ich arbeite in Frankfurt, aber ich wohne in Mainz.', l1: 'I work in Frankfurt, but I live in Mainz.', words: ['de.arbeiten', 'de.aber', 'de.wohnen'], gap: 'arbeite', gapHint: 'arbeiten, ich' },
      { id: 'de.a1.03.s06', l2: 'Arbeitest du oder lernst du noch?', l1: 'Do you work or are you still studying?', alt1: ['Are you working or still learning?'], words: ['de.arbeiten', 'de.oder', 'de.lernen'], gap: 'Arbeitest', gapHint: 'arbeiten, du: stem in -t adds -e-', grammar: 'de.g.praesens-regelmaessig' },
      { id: 'de.a1.03.s07', l2: 'Sprichst du Deutsch? – Ja, ein bisschen.', l1: 'Do you speak German? – Yes, a little.', alt1: ['Do you speak German? – Yes, a bit.'], words: ['de.sprechen', 'de.deutsch'], gap: 'Sprichst', gapHint: 'sprechen, du: e → i', grammar: 'de.g.praesens-regelmaessig' },
      { id: 'de.a1.03.s08', l2: 'Ich lerne Deutsch und meine Freundin lernt Englisch.', l1: 'I am learning German and my girlfriend is learning English.', alt1: ['I learn German and my girlfriend learns English.'], words: ['de.lernen', 'de.deutsch', 'de.freundin'], gap: 'lernt', gapHint: 'lernen, sie (singular)' },
      { id: 'de.a1.03.s09', l2: 'Eins, zwei, drei, vier, fünf, sechs.', l1: 'One, two, three, four, five, six.', words: ['de.eins', 'de.zwei', 'de.drei', 'de.vier', 'de.fuenf', 'de.sechs'], gap: 'fünf' },
      { id: 'de.a1.03.s10', l2: 'Die Hausnummer ist zwölf, nicht zehn.', l1: 'The house number is twelve, not ten.', words: ['de.zwoelf', 'de.zehn'], gap: 'zwölf' },
      { id: 'de.a1.03.s11', l2: 'Zwei und acht ist zehn.', l1: 'Two and eight is ten.', alt1: ['Two plus eight equals ten.'], words: ['de.zwei', 'de.acht', 'de.zehn'], gap: 'zehn' },
      { id: 'de.a1.03.s12', l2: 'Sie ist neun Jahre alt und er ist sechs.', l1: 'She is nine years old and he is six.', alt1: ["She's nine and he's six."], words: ['de.neun', 'de.jahr', 'de.alt', 'de.sechs'], gap: 'Jahre', gapHint: 'plural of Jahr' },
      { id: 'de.a1.03.s13', l2: 'Wir sprechen Deutsch und ein bisschen Französisch.', l1: 'We speak German and a little French.', words: ['de.sprechen', 'de.deutsch', 'de.wir'], gap: 'sprechen', gapHint: 'sprechen, wir' },
      { id: 'de.a1.03.s14', l2: 'Die Stadt ist alt, aber sehr schön.', l1: 'The town is old, but very beautiful.', alt1: ['The city is old but very pretty.'], words: ['de.stadt', 'de.alt', 'de.aber'], gap: 'alt' },
      { id: 'de.a1.03.s15', l2: 'Wie viele Kinder habt ihr? – Vier.', l1: 'How many children do you have? – Four.', alt1: ['How many kids have you got? – Four.'], words: ['de.vier', 'de.haben', 'de.kind'], gap: 'habt', gapHint: 'haben, ihr' },
      { id: 'de.a1.03.s16', l2: 'Herr Braun ist Lehrer, er arbeitet in Bern.', l1: 'Mr Braun is a teacher, he works in Bern.', alt1: ['Mr Braun is a teacher; he works in Berne.'], words: ['de.arbeiten', 'de.in', 'de.er'], gap: 'arbeitet', gapHint: 'arbeiten, er: -et', grammar: 'de.g.praesens-regelmaessig' },
      { id: 'de.a1.03.s17', l2: 'Meine Großmutter ist achtzig und mein Großvater ist zweiundachtzig.', l1: 'My grandmother is eighty and my grandfather is eighty-two.', words: ['de.acht', 'de.zwei', 'de.alt'], gap: 'zweiundachtzig', gapHint: '82: units first', grammar: 'de.g.zahlen' },
      { id: 'de.a1.03.s18', l2: 'Hundert Jahre sind ein Jahrhundert.', l1: 'A hundred years are a century.', words: ['de.hundert', 'de.jahr'], gap: 'Hundert' },
      { id: 'de.a1.03.s19', l2: 'Wohnen Sie in Wien? – Nein, ich wohne in Graz.', l1: 'Do you live in Vienna? – No, I live in Graz.', words: ['de.wohnen', 'de.sie-formal', 'de.nein'], gap: 'Wohnen', gapHint: 'wohnen, Sie' }
    ],
    dialogue: [
      { who: 'Paul', l2: 'Hallo, ich bin Paul. Wie heißt du?', l1: 'Hi, I am Paul. What is your name?' },
      { who: 'Sofia', l2: 'Ich heiße Sofia. Woher kommst du, Paul?', l1: 'My name is Sofia. Where are you from, Paul?' },
      { who: 'Paul', l2: 'Aus Dresden. Ich wohne aber jetzt in Berlin und arbeite dort.', l1: 'From Dresden. But I live in Berlin now and work there.' },
      { who: 'Sofia', l2: 'Ich komme aus Italien und lerne hier Deutsch.', l1: 'I come from Italy and am learning German here.' },
      { who: 'Paul', l2: 'Du sprichst schon sehr gut Deutsch! Wie alt bist du?', l1: 'You already speak German very well! How old are you?' },
      { who: 'Sofia', l2: 'Ich bin dreiundzwanzig. Und du?', l1: 'I am twenty-three. And you?' },
      { who: 'Paul', l2: 'Ich bin dreißig Jahre alt.', l1: 'I am thirty years old.' }
    ]
  },
  {
    id: 'de.a1.04',
    level: 'A1',
    title: 'Food and drink: the accusative',
    intro: 'Order food, say what you like and do not like, and learn the first case ending: the accusative, where der becomes den and ein becomes einen. You also learn to negate with kein and nicht.',
    grammar: [
      {
        id: 'de.g.ein-kein',
        title: 'ein and kein',
        body: 'The indefinite article **ein** (a, an) and its negative **kein** (no, not a, not any) take the same endings. There is no plural of **ein**: the plural of *ein Apfel* is just *Äpfel*. **kein** does have a plural.\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | ein / kein Mann | eine / keine Frau | ein / kein Kind | – / keine Kinder |\n| accusative | einen / keinen Mann | eine / keine Frau | ein / kein Kind | – / keine Kinder |\n\nUse **kein** to negate a noun that has **ein** or no article: **Ich habe keinen Hunger. Wir haben kein Brot. Das sind keine Äpfel.**\n\nUse **nicht** for everything else: a verb, an adjective, an adverb, or a noun with a definite article or possessive: **Ich trinke nicht. Der Kaffee ist nicht gut. Ich esse den Kuchen nicht. Das ist nicht mein Auto.** **nicht** goes to the end of a simple sentence but before an adjective, adverb or prepositional phrase: **Ich wohne nicht in Berlin.**'
      },
      {
        id: 'de.g.akkusativ',
        title: 'The accusative case',
        body: 'The **nominative** is the case of the subject (who does it). The **accusative** is the case of the direct object (what is acted on). Only masculine words change their form.\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | **der** Kaffee | die Milch | das Brot | die Äpfel |\n| accusative | **den** Kaffee | die Milch | das Brot | die Äpfel |\n\nSo: **Der Kaffee ist gut** (subject) but **Ich trinke den Kaffee** (object); **Ein Apfel liegt da** but **Ich esse einen Apfel**.\n\nThe question word for an accusative person is **wen?** (whom). After **es gibt** (there is / there are) the noun is always accusative: **Es gibt einen Markt. Gibt es hier einen Bäcker?**\n\n> Because cases mark the roles, German can put the object first for emphasis: **Den Kaffee trinke ich, den Tee nicht.** The verb stays second.'
      }
    ],
    items: [
      { id: 'de.ein', l2: 'ein', l1: 'a; an', pos: 'det', forms: { 'Nominativ m/f/n': 'ein / eine / ein', 'Akkusativ m/f/n': 'einen / eine / ein', 'Dativ m/f/n': 'einem / einer / einem' }, note: 'eine for feminine nouns; einen for a masculine direct object.' },
      { id: 'de.kein', l2: 'kein', l1: 'no; not a; not any', pos: 'det', forms: { 'Nominativ m/f/n/pl': 'kein / keine / kein / keine', 'Akkusativ m/f/n/pl': 'keinen / keine / kein / keine', 'Dativ m/f/n/pl': 'keinem / keiner / keinem / keinen' }, note: 'Negates a noun that would have ein or no article: Ich habe kein Auto.' },
      { id: 'de.nicht', l2: 'nicht', l1: 'not', pos: 'adv', note: 'Negates verbs, adjectives and nouns with definite article: Ich komme nicht. Das ist nicht gut.' },
      { id: 'de.essen', l2: 'essen', l1: 'to eat', pos: 'v', forms: { 'ich': 'esse', 'du': 'isst', 'er/sie/es': 'isst', 'wir': 'essen', 'ihr': 'esst', 'sie/Sie': 'essen', 'Partizip II': 'gegessen' }, formsTitle: 'Präsens', note: 'Strong verb, e → i. Note du isst and er isst are identical; ist (is) sounds the same.' },
      { id: 'de.trinken', l2: 'trinken', l1: 'to drink', pos: 'v', forms: { 'ich': 'trinke', 'du': 'trinkst', 'er/sie/es': 'trinkt', 'wir': 'trinken', 'ihr': 'trinkt', 'sie/Sie': 'trinken', 'Partizip II': 'getrunken' }, formsTitle: 'Präsens' },
      { id: 'de.moechten', l2: 'möchten', l1: 'would like', pos: 'v', forms: { 'ich': 'möchte', 'du': 'möchtest', 'er/sie/es': 'möchte', 'wir': 'möchten', 'ihr': 'möchtet', 'sie/Sie': 'möchten' }, formsTitle: 'Präsens', note: 'Polite way to ask for things. Note ich möchte and er möchte have no -t. A following verb goes to the end: Ich möchte einen Kaffee trinken.' },
      { id: 'de.nehmen', l2: 'nehmen', l1: 'to take', pos: 'v', forms: { 'ich': 'nehme', 'du': 'nimmst', 'er/sie/es': 'nimmt', 'wir': 'nehmen', 'ihr': 'nehmt', 'sie/Sie': 'nehmen', 'Partizip II': 'genommen' }, formsTitle: 'Präsens', note: 'Strong verb, e → i with a spelling change: nimmst, nimmt. Ich nehme … = I will have … when ordering.' },
      { id: 'de.kaufen', l2: 'kaufen', l1: 'to buy', pos: 'v', forms: { 'ich': 'kaufe', 'du': 'kaufst', 'er/sie/es': 'kauft', 'wir': 'kaufen', 'ihr': 'kauft', 'sie/Sie': 'kaufen' }, formsTitle: 'Präsens' },
      { id: 'de.brot', l2: 'das Brot', l1: 'the bread; the loaf', pos: 'n', gender: 'n', forms: { 'Plural': 'die Brote', 'Genitiv': 'des Brotes' } },
      { id: 'de.broetchen', l2: 'das Brötchen', l1: 'the bread roll', pos: 'n', gender: 'n', forms: { 'Plural': 'die Brötchen' }, note: 'Regional names: die Semmel (Bavaria, Austria), die Schrippe (Berlin), das Weckle (Swabia), das Weggli (Switzerland).' },
      { id: 'de.apfel', l2: 'der Apfel', l1: 'the apple', pos: 'n', gender: 'm', forms: { 'Plural': 'die Äpfel', 'Genitiv': 'des Apfels' } },
      { id: 'de.kaese', l2: 'der Käse', l1: 'the cheese', pos: 'n', gender: 'm', forms: { 'Plural': 'die Käse (sorts)' }, note: 'Masculine despite ending in -e. Also slang for "nonsense": So ein Käse!' },
      { id: 'de.wasser', l2: 'das Wasser', l1: 'the water', pos: 'n', gender: 'n', forms: { 'Plural': 'die Wasser / Wässer (rare)' }, note: 'In restaurants specify: ein stilles Wasser (still) or ein Wasser mit Kohlensäure / mit Sprudel (sparkling).' },
      { id: 'de.kaffee', l2: 'der Kaffee', l1: 'the coffee', pos: 'n', gender: 'm', forms: { 'Plural': 'die Kaffees' }, note: 'Stress on the first syllable in Germany (KAffee), on the second in Austria (KafFEE).' },
      { id: 'de.tee', l2: 'der Tee', l1: 'the tea', pos: 'n', gender: 'm', forms: { 'Plural': 'die Tees' } },
      { id: 'de.bier', l2: 'das Bier', l1: 'the beer', pos: 'n', gender: 'n', forms: { 'Plural': 'die Biere', 'Genitiv': 'des Bieres' } },
      { id: 'de.wein', l2: 'der Wein', l1: 'the wine', pos: 'n', gender: 'm', forms: { 'Plural': 'die Weine', 'Genitiv': 'des Weines' }, note: 'Rotwein, Weißwein; a wine spritzer is eine Schorle (Germany) or ein Gespritzter (Austria).' },
      { id: 'de.milch', l2: 'die Milch', l1: 'the milk', pos: 'n', gender: 'f', note: 'No plural.' },
      { id: 'de.kuchen', l2: 'der Kuchen', l1: 'the cake', pos: 'n', gender: 'm', forms: { 'Plural': 'die Kuchen', 'Genitiv': 'des Kuchens' }, note: 'Kaffee und Kuchen is the afternoon ritual. A layered cream cake is eine Torte.' },
      { id: 'de.gern', l2: 'gern', l1: 'gladly; with pleasure (to like doing)', pos: 'adv', alt2: ['gerne'], alt1: ['gladly'], forms: { 'Komparativ': 'lieber', 'Superlativ': 'am liebsten' }, note: 'verb + gern = to like doing: Ich trinke gern Tee = I like tea. gern and gerne are identical. Comparison: lieber (rather), am liebsten (best of all).' },
      { id: 'de.es-gibt', l2: 'es gibt', l1: 'there is; there are', pos: 'phrase', note: 'Always singular gibt, followed by the accusative: Es gibt einen Markt. Gibt es hier Wein?' },
      { id: 'de.hunger-haben', l2: 'Hunger haben', l1: 'to be hungry', pos: 'phrase', alt1: ['to be hungry (literally: to have hunger)'], note: 'Ich habe Hunger, not ich bin hungrig (possible but less common). Likewise Durst haben = to be thirsty.' }
    ],
    sentences: [
      { id: 'de.a1.04.s01', l2: 'Ich möchte einen Kaffee, bitte.', l1: 'I would like a coffee, please.', alt1: ["I'd like a coffee, please."], words: ['de.moechten', 'de.ein', 'de.kaffee', 'de.bitte'], gap: 'einen', gapHint: 'ein, accusative masculine', grammar: 'de.g.akkusativ' },
      { id: 'de.a1.04.s02', l2: 'Trinkst du Tee oder Kaffee?', l1: 'Do you drink tea or coffee?', words: ['de.trinken', 'de.tee', 'de.kaffee', 'de.oder'], gap: 'Trinkst', gapHint: 'trinken, du' },
      { id: 'de.a1.04.s03', l2: 'Er isst ein Brötchen mit Käse.', l1: 'He is eating a roll with cheese.', alt1: ['He eats a bread roll with cheese.'], words: ['de.essen', 'de.broetchen', 'de.kaese'], gap: 'isst', gapHint: 'essen, er: e → i' },
      { id: 'de.a1.04.s04', l2: 'Wir haben kein Brot mehr.', l1: 'We have no bread left.', alt1: ["We haven't got any more bread.", 'We are out of bread.'], words: ['de.kein', 'de.brot', 'de.haben'], gap: 'kein', gapHint: 'negation of a noun', grammar: 'de.g.ein-kein' },
      { id: 'de.a1.04.s05', l2: 'Ich esse keinen Kuchen, danke.', l1: 'I am not having any cake, thank you.', alt1: ["I won't eat any cake, thanks.", "I don't eat cake, thanks."], words: ['de.essen', 'de.kein', 'de.kuchen'], gap: 'keinen', gapHint: 'kein, accusative masculine', grammar: 'de.g.ein-kein' },
      { id: 'de.a1.04.s06', l2: 'Nimmst du den Apfel? – Ja, ich nehme den Apfel.', l1: 'Are you taking the apple? – Yes, I am taking the apple.', alt1: ['Will you take the apple? – Yes, I will take the apple.'], words: ['de.nehmen', 'de.apfel'], gap: 'den', gapHint: 'der, accusative', grammar: 'de.g.akkusativ' },
      { id: 'de.a1.04.s07', l2: 'Möchten Sie ein Glas Wasser?', l1: 'Would you like a glass of water?', words: ['de.moechten', 'de.sie-formal', 'de.wasser'], gap: 'Möchten', gapHint: 'möchten, Sie' },
      { id: 'de.a1.04.s08', l2: 'Ich trinke gern Milch, aber ich trinke nicht gern Bier.', l1: 'I like drinking milk, but I do not like drinking beer.', alt1: ["I like milk but I don't like beer."], words: ['de.trinken', 'de.gern', 'de.milch', 'de.nicht', 'de.bier'], gap: 'nicht', gapHint: 'negation of gern', grammar: 'de.g.ein-kein' },
      { id: 'de.a1.04.s09', l2: 'Gibt es hier Wein? – Ja, es gibt Rotwein und Weißwein.', l1: 'Is there wine here? – Yes, there is red wine and white wine.', words: ['de.es-gibt', 'de.wein'], gap: 'gibt', gapHint: 'es gibt', grammar: 'de.g.akkusativ' },
      { id: 'de.a1.04.s10', l2: 'Hast du Hunger? – Ja, ich habe großen Hunger.', l1: 'Are you hungry? – Yes, I am very hungry.', alt1: ["Are you hungry? – Yes, I'm starving."], words: ['de.hunger-haben', 'de.haben'], gap: 'Hunger' },
      { id: 'de.a1.04.s11', l2: 'Was kaufst du? – Ich kaufe Brot, Käse und Äpfel.', l1: 'What are you buying? – I am buying bread, cheese and apples.', alt1: ['What do you buy? – I buy bread, cheese and apples.'], words: ['de.kaufen', 'de.brot', 'de.kaese', 'de.apfel'], gap: 'Äpfel', gapHint: 'plural of Apfel', grammar: 'de.g.plural' },
      { id: 'de.a1.04.s12', l2: 'Das Bier ist aus Bayern und der Wein ist aus Österreich.', l1: 'The beer is from Bavaria and the wine is from Austria.', words: ['de.bier', 'de.wein', 'de.aus'], gap: 'Das', gapHint: 'article of Bier' },
      { id: 'de.a1.04.s13', l2: 'Isst du gern Käse? – Nein, Käse esse ich nicht gern.', l1: 'Do you like cheese? – No, I do not like cheese.', alt1: ["Do you like eating cheese? – No, I don't like cheese."], words: ['de.essen', 'de.gern', 'de.kaese', 'de.nicht'], gap: 'esse', gapHint: 'essen, ich; object first, verb second', grammar: 'de.g.verbzweit' },
      { id: 'de.a1.04.s14', l2: 'Ich nehme einen Tee und ein Stück Kuchen.', l1: 'I will have a tea and a piece of cake.', alt1: ["I'll take a tea and a slice of cake."], words: ['de.nehmen', 'de.tee', 'de.kuchen', 'de.ein'], gap: 'nehme', gapHint: 'nehmen, ich' },
      { id: 'de.a1.04.s15', l2: 'Das ist kein Wasser, das ist Wein!', l1: 'That is not water, that is wine!', alt1: ["That's not water, that's wine!"], words: ['de.kein', 'de.wasser', 'de.wein'], gap: 'kein', grammar: 'de.g.ein-kein' },
      { id: 'de.a1.04.s16', l2: 'Möchtest du auch ein Bier? – Nein, danke, ich trinke kein Bier.', l1: 'Would you like a beer too? – No, thank you, I do not drink beer.', alt1: ["Do you want a beer as well? – No thanks, I don't drink beer."], words: ['de.moechten', 'de.bier', 'de.kein', 'de.trinken'], gap: 'Möchtest', gapHint: 'möchten, du' },
      { id: 'de.a1.04.s17', l2: 'Der Kaffee ist gut, aber der Tee ist nicht gut.', l1: 'The coffee is good, but the tea is not good.', alt1: ["The coffee is good but the tea isn't."], words: ['de.kaffee', 'de.tee', 'de.nicht', 'de.gut'], gap: 'nicht', gapHint: 'negation of an adjective', grammar: 'de.g.ein-kein' },
      { id: 'de.a1.04.s18', l2: 'Wen siehst du? – Ich sehe den Mann und das Kind.', l1: 'Whom do you see? – I see the man and the child.', alt1: ['Who do you see? – I see the man and the child.'], words: ['de.wer', 'de.mann', 'de.kind'], gap: 'Wen', gapHint: 'wer, accusative', grammar: 'de.g.akkusativ' }
    ],
    dialogue: [
      { who: 'Verkäuferin', l2: 'Guten Morgen! Was möchten Sie?', l1: 'Good morning! What would you like?' },
      { who: 'Kunde', l2: 'Guten Morgen. Ich möchte vier Brötchen und ein Brot, bitte.', l1: 'Good morning. I would like four rolls and a loaf, please.' },
      { who: 'Verkäuferin', l2: 'Gern. Sonst noch etwas?', l1: 'Certainly. Anything else?' },
      { who: 'Kunde', l2: 'Haben Sie Apfelkuchen?', l1: 'Do you have apple cake?' },
      { who: 'Verkäuferin', l2: 'Nein, heute leider nicht. Aber wir haben Käsekuchen.', l1: 'No, unfortunately not today. But we have cheesecake.' },
      { who: 'Kunde', l2: 'Gut, dann nehme ich ein Stück Käsekuchen.', l1: 'Fine, then I will take a piece of cheesecake.' },
      { who: 'Verkäuferin', l2: 'Bitte schön. Das macht sechs Euro zwanzig.', l1: 'Here you are. That comes to six euros twenty.' },
      { who: 'Kunde', l2: 'Danke, auf Wiedersehen!', l1: 'Thank you, goodbye!' }
    ]
  },
  {
    id: 'de.a1.05',
    level: 'A1',
    title: 'Daily routine and telling the time',
    intro: 'Describe your day and ask what time it is. The key grammar is separable verbs, whose prefix jumps to the end of the sentence, together with the a → ä verbs and the question words.',
    grammar: [
      {
        id: 'de.g.trennbare-verben',
        title: 'Separable verbs',
        body: 'Many verbs consist of a stressed prefix and a verb: **auf|stehen**, **an|fangen**, **ein|kaufen**, **fern|sehen**, **an|rufen**. In the present tense the prefix separates and goes to the **end of the clause**; the conjugated verb stays in second position. The two parts form a bracket (**Satzklammer**) around everything else.\n\n| 1 | 2 (verb) | middle | end (prefix) |\n|---|---|---|---|\n| Ich | stehe | um sieben Uhr | auf. |\n| Wann | fängt | der Film | an? |\n| Heute | kaufe | ich im Supermarkt | ein. |\n\nIn the infinitive and after a modal verb the parts are written together: **Ich muss früh aufstehen.**\n\nSeparable prefixes (always stressed): **ab-, an-, auf-, aus-, ein-, fern-, mit-, nach-, vor-, weg-, zu-, zurück-**. The unstressed prefixes **be-, emp-, ent-, er-, ge-, ver-, zer-** never separate: **Ich bezahle, ich verstehe.**'
      },
      {
        id: 'de.g.uhrzeit',
        title: 'Telling the time',
        body: '**Wie spät ist es?** / **Wie viel Uhr ist es?** = What time is it? **Um wie viel Uhr …?** / **Wann …?** = At what time …? Answer with **um**: **um acht Uhr**.\n\n| official (24-hour) | everyday |\n|---|---|\n| 8.00 acht Uhr | acht (Uhr) |\n| 8.05 acht Uhr fünf | fünf nach acht |\n| 8.15 acht Uhr fünfzehn | Viertel nach acht (south: viertel neun) |\n| 8.30 acht Uhr dreißig | **halb neun** |\n| 8.45 acht Uhr fünfundvierzig | Viertel vor neun (south: drei viertel neun) |\n| 8.50 acht Uhr fünfzig | zehn vor neun |\n| 20.00 zwanzig Uhr | acht Uhr abends |\n\n> **halb neun** means half past **eight**: German counts towards the coming hour. **Uhr** here is invariable: *um drei Uhr*, but *die Uhr* = the clock, watch.\n\nParts of the day take **am**: **am Morgen, am Vormittag, am Nachmittag, am Abend**, but **in der Nacht**. The adverbs are **morgens, abends, nachts**.'
      },
      {
        id: 'de.g.w-fragen',
        title: 'Question words',
        body: 'All question words begin with **w** and are followed directly by the verb.\n\n| | |\n|---|---|\n| wer? | who? |\n| was? | what? |\n| wo? | where? |\n| wohin? | where to? |\n| woher? | where from? |\n| wann? | when? |\n| wie? | how? |\n| wie viel? / wie viele? | how much? / how many? |\n| wie lange? | how long? |\n| warum? | why? |\n| welcher / welche / welches? | which? |\n\n**Wie** combines with adjectives: **Wie alt? Wie spät? Wie groß?**'
      }
    ],
    items: [
      { id: 'de.aufstehen', l2: 'aufstehen', l1: 'to get up', pos: 'v', forms: { 'ich': 'stehe auf', 'du': 'stehst auf', 'er/sie/es': 'steht auf', 'wir': 'stehen auf', 'ihr': 'steht auf', 'sie/Sie': 'stehen auf' }, formsTitle: 'Präsens (separable)', note: 'Separable: Ich stehe um sieben auf. Perfekt with sein: ich bin aufgestanden.' },
      { id: 'de.anfangen', l2: 'anfangen', l1: 'to begin; to start', pos: 'v', forms: { 'ich': 'fange an', 'du': 'fängst an', 'er/sie/es': 'fängt an', 'wir': 'fangen an', 'ihr': 'fangt an', 'sie/Sie': 'fangen an', 'Partizip II': 'angefangen' }, formsTitle: 'Präsens (separable, a → ä)', note: 'Separable and a → ä. Synonym: beginnen (not separable).' },
      { id: 'de.einkaufen', l2: 'einkaufen', l1: 'to shop; to do the shopping', pos: 'v', forms: { 'ich': 'kaufe ein', 'du': 'kaufst ein', 'er/sie/es': 'kauft ein', 'wir': 'kaufen ein', 'ihr': 'kauft ein', 'sie/Sie': 'kaufen ein' }, formsTitle: 'Präsens (separable)', note: 'einkaufen gehen = to go shopping (for groceries). Buying a particular thing is kaufen.' },
      { id: 'de.fernsehen', l2: 'fernsehen', l1: 'to watch television', pos: 'v', forms: { 'ich': 'sehe fern', 'du': 'siehst fern', 'er/sie/es': 'sieht fern', 'wir': 'sehen fern', 'ihr': 'seht fern', 'sie/Sie': 'sehen fern', 'Partizip II': 'ferngesehen' }, formsTitle: 'Präsens (separable, e → ie)', note: 'The noun is das Fernsehen (television) or der Fernseher (TV set).' },
      { id: 'de.anrufen', l2: 'anrufen', l1: 'to phone; to call (on the telephone)', pos: 'v', forms: { 'ich': 'rufe an', 'du': 'rufst an', 'er/sie/es': 'ruft an', 'wir': 'rufen an', 'ihr': 'ruft an', 'sie/Sie': 'rufen an', 'Partizip II': 'angerufen' }, formsTitle: 'Präsens (separable)', note: 'Takes a direct object: Ich rufe dich an (not "zu dir").' },
      { id: 'de.machen', l2: 'machen', l1: 'to do; to make', pos: 'v', forms: { 'ich': 'mache', 'du': 'machst', 'er/sie/es': 'macht', 'wir': 'machen', 'ihr': 'macht', 'sie/Sie': 'machen' }, formsTitle: 'Präsens', note: 'Was machst du? = What are you doing? Das macht zehn Euro = That comes to ten euros.' },
      { id: 'de.uhr', l2: 'die Uhr', l1: 'the clock; the watch; o\'clock', pos: 'n', gender: 'f', forms: { 'Plural': 'die Uhren' }, note: 'um acht Uhr = at eight o\'clock (no article, no plural). Wie viel Uhr ist es? = What time is it?' },
      { id: 'de.abend', l2: 'der Abend', l1: 'the evening', pos: 'n', gender: 'm', forms: { 'Plural': 'die Abende', 'Genitiv': 'des Abends' }, note: 'am Abend = in the evening; heute Abend = this evening; abends = in the evenings. Guten Abend = good evening.' },
      { id: 'de.heute', l2: 'heute', l1: 'today', pos: 'adv', note: 'heute Morgen = this morning, heute Abend = tonight.' },
      { id: 'de.morgen', l2: 'morgen', l1: 'tomorrow', pos: 'adv', note: 'morgen (lower case) = tomorrow; der Morgen = the morning; morgen früh = tomorrow morning.' },
      { id: 'de.jetzt', l2: 'jetzt', l1: 'now', pos: 'adv' },
      { id: 'de.um', l2: 'um', l1: 'at (a time); around', pos: 'prep', note: 'um acht Uhr = at eight. Takes the accusative: um den Tisch = around the table.' },
      { id: 'de.wann', l2: 'wann', l1: 'when (question)', pos: 'adv', note: 'Only as a question word. The conjunction "when" is wenn or als (A2/B1).' },
      { id: 'de.was', l2: 'was', l1: 'what', pos: 'pron', note: 'Was für ein …? = What kind of …?' },
      { id: 'de.wo', l2: 'wo', l1: 'where (location)', pos: 'adv', note: 'False friend: wo = where, not "who" (wer).' },
      { id: 'de.arbeit', l2: 'die Arbeit', l1: 'the work; the job', pos: 'n', gender: 'f', forms: { 'Plural': 'die Arbeiten' }, note: 'zur Arbeit gehen = to go to work; bei der Arbeit = at work.' },
      { id: 'de.gehen', l2: 'gehen', l1: 'to go; to walk', pos: 'v', forms: { 'ich': 'gehe', 'du': 'gehst', 'er/sie/es': 'geht', 'wir': 'gehen', 'ihr': 'geht', 'sie/Sie': 'gehen', 'Partizip II': 'gegangen' }, formsTitle: 'Präsens', note: 'gehen means going on foot; for vehicles use fahren. Wie geht es dir? uses the same verb.' },
      { id: 'de.fahren', l2: 'fahren', l1: 'to go (by vehicle); to drive; to ride', pos: 'v', forms: { 'ich': 'fahre', 'du': 'fährst', 'er/sie/es': 'fährt', 'wir': 'fahren', 'ihr': 'fahrt', 'sie/Sie': 'fahren', 'Partizip II': 'gefahren' }, formsTitle: 'Präsens (a → ä)', note: 'Strong verb, a → ä. Used for any wheeled travel: Rad fahren, mit dem Zug fahren.' },
      { id: 'de.schlafen', l2: 'schlafen', l1: 'to sleep', pos: 'v', forms: { 'ich': 'schlafe', 'du': 'schläfst', 'er/sie/es': 'schläft', 'wir': 'schlafen', 'ihr': 'schlaft', 'sie/Sie': 'schlafen', 'Partizip II': 'geschlafen' }, formsTitle: 'Präsens (a → ä)', note: 'Strong verb, a → ä. schlafen gehen = to go to bed.' },
      { id: 'de.guten-morgen', l2: 'guten Morgen', l1: 'good morning', pos: 'phrase', note: 'Often shortened to Morgen! In Switzerland: Guete Morge.' },
      { id: 'de.gute-nacht', l2: 'gute Nacht', l1: 'good night', pos: 'phrase', note: 'Only when someone is going to bed; in the evening say guten Abend.' },
      { id: 'de.spaet', l2: 'spät', l1: 'late', pos: 'adj', forms: { 'Komparativ': 'später', 'Superlativ': 'am spätesten' }, note: 'Wie spät ist es? = What time is it? Opposite: früh (early). Bis später! = See you later!' }
    ],
    sentences: [
      { id: 'de.a1.05.s01', l2: 'Ich stehe um sieben Uhr auf.', l1: 'I get up at seven o\'clock.', alt1: ['I get up at seven.'], words: ['de.aufstehen', 'de.um', 'de.uhr', 'de.sieben'], gap: 'auf', gapHint: 'separable prefix at the end', grammar: 'de.g.trennbare-verben' },
      { id: 'de.a1.05.s02', l2: 'Wann fängt der Film an? – Um acht.', l1: 'When does the film start? – At eight.', alt1: ['When does the movie begin? – At eight.'], words: ['de.wann', 'de.anfangen', 'de.um'], gap: 'fängt', gapHint: 'anfangen, er: a → ä', grammar: 'de.g.trennbare-verben' },
      { id: 'de.a1.05.s03', l2: 'Wie spät ist es? – Es ist halb drei.', l1: 'What time is it? – It is half past two.', alt1: ["What's the time? – It's two thirty."], words: ['de.spaet', 'de.wie', 'de.es'], gap: 'halb', gapHint: 'half way to three', grammar: 'de.g.uhrzeit' },
      { id: 'de.a1.05.s04', l2: 'Heute kaufe ich ein, morgen arbeite ich.', l1: 'Today I am doing the shopping, tomorrow I am working.', alt1: ['Today I shop, tomorrow I work.'], words: ['de.heute', 'de.einkaufen', 'de.morgen', 'de.arbeiten'], gap: 'ein', gapHint: 'prefix of einkaufen', grammar: 'de.g.trennbare-verben' },
      { id: 'de.a1.05.s05', l2: 'Am Abend sehen wir fern.', l1: 'In the evening we watch television.', alt1: ['In the evening we watch TV.'], words: ['de.abend', 'de.fernsehen'], gap: 'fern', gapHint: 'prefix of fernsehen' },
      { id: 'de.a1.05.s06', l2: 'Rufst du mich morgen an?', l1: 'Will you call me tomorrow?', alt1: ['Are you going to phone me tomorrow?'], words: ['de.anrufen', 'de.morgen'], gap: 'an', gapHint: 'prefix of anrufen', grammar: 'de.g.trennbare-verben' },
      { id: 'de.a1.05.s07', l2: 'Was machst du heute? – Ich gehe zur Arbeit.', l1: 'What are you doing today? – I am going to work.', alt1: ['What are you up to today? – I go to work.'], words: ['de.was', 'de.machen', 'de.heute', 'de.gehen', 'de.arbeit'], gap: 'machst', gapHint: 'machen, du' },
      { id: 'de.a1.05.s08', l2: 'Ich fahre um acht Uhr zur Arbeit.', l1: 'I go to work at eight o\'clock.', alt1: ['I drive to work at eight.'], words: ['de.fahren', 'de.um', 'de.uhr', 'de.arbeit'], gap: 'fahre', gapHint: 'fahren, ich' },
      { id: 'de.a1.05.s09', l2: 'Fährst du heute nach Hamburg?', l1: 'Are you going to Hamburg today?', alt1: ['Are you driving to Hamburg today?'], words: ['de.fahren', 'de.heute'], gap: 'Fährst', gapHint: 'fahren, du: a → ä', grammar: 'de.g.praesens-regelmaessig' },
      { id: 'de.a1.05.s10', l2: 'Er schläft bis zehn Uhr.', l1: 'He sleeps until ten o\'clock.', alt1: ['He sleeps till ten.'], words: ['de.schlafen', 'de.uhr', 'de.zehn'], gap: 'schläft', gapHint: 'schlafen, er: a → ä' },
      { id: 'de.a1.05.s11', l2: 'Wo arbeitest du jetzt?', l1: 'Where do you work now?', alt1: ['Where are you working now?'], words: ['de.wo', 'de.arbeiten', 'de.jetzt'], gap: 'Wo', grammar: 'de.g.w-fragen' },
      { id: 'de.a1.05.s12', l2: 'Guten Morgen! Es ist schon acht Uhr.', l1: 'Good morning! It is already eight o\'clock.', alt1: ["Good morning! It's eight already."], words: ['de.guten-morgen', 'de.uhr', 'de.acht'], gap: 'Uhr' },
      { id: 'de.a1.05.s13', l2: 'Gute Nacht, bis morgen!', l1: 'Good night, see you tomorrow!', alt1: ['Good night, until tomorrow!'], words: ['de.gute-nacht', 'de.morgen'], gap: 'Nacht' },
      { id: 'de.a1.05.s14', l2: 'Wann gehst du schlafen? – Um elf.', l1: 'When do you go to bed? – At eleven.', alt1: ['When do you go to sleep? – At eleven.'], words: ['de.wann', 'de.gehen', 'de.schlafen', 'de.elf'], gap: 'gehst', gapHint: 'gehen, du' },
      { id: 'de.a1.05.s15', l2: 'Der Kurs fängt um neun an und ist um zwölf zu Ende.', l1: 'The course starts at nine and finishes at twelve.', alt1: ['The class begins at nine and ends at twelve.'], words: ['de.anfangen', 'de.um', 'de.neun', 'de.zwoelf'], gap: 'an', gapHint: 'prefix of anfangen', grammar: 'de.g.trennbare-verben' },
      { id: 'de.a1.05.s16', l2: 'Es ist Viertel nach zehn.', l1: 'It is a quarter past ten.', alt1: ["It's quarter past ten."], words: ['de.es', 'de.zehn'], gap: 'Viertel', grammar: 'de.g.uhrzeit' },
      { id: 'de.a1.05.s17', l2: 'Was ist das? – Das ist eine Uhr.', l1: 'What is that? – That is a clock.', alt1: ["What's that? – It's a watch."], words: ['de.was', 'de.das', 'de.uhr'], gap: 'Was', grammar: 'de.g.w-fragen' },
      { id: 'de.a1.05.s18', l2: 'Jetzt habe ich keine Zeit, ich arbeite.', l1: 'I have no time now, I am working.', alt1: ["I don't have time right now, I'm working."], words: ['de.jetzt', 'de.haben', 'de.kein', 'de.arbeiten'], gap: 'Jetzt' },
      { id: 'de.a1.05.s19', l2: 'Am Abend gehe ich mit Freunden essen.', l1: 'In the evening I am going out to eat with friends.', alt1: ['Tonight I am going for a meal with friends.'], words: ['de.abend', 'de.gehen', 'de.essen', 'de.freund'], gap: 'Abend' }
    ],
    dialogue: [
      { who: 'Mutter', l2: 'Guten Morgen, Tim! Es ist schon halb acht. Steh auf!', l1: 'Good morning, Tim! It is already half past seven. Get up!' },
      { who: 'Tim', l2: 'Was? Halb acht? Wann fängt die Schule an?', l1: 'What? Half past seven? When does school start?' },
      { who: 'Mutter', l2: 'Um acht Uhr. Du hast dreißig Minuten.', l1: 'At eight o\'clock. You have thirty minutes.' },
      { who: 'Tim', l2: 'Ich fahre mit dem Rad, das geht schnell.', l1: 'I will go by bike, that is quick.' },
      { who: 'Mutter', l2: 'Gut. Was machst du heute Abend?', l1: 'Good. What are you doing this evening?' },
      { who: 'Tim', l2: 'Ich sehe fern. Der Film fängt um neun an.', l1: 'I am watching TV. The film starts at nine.' },
      { who: 'Mutter', l2: 'Und wann gehst du schlafen?', l1: 'And when are you going to bed?' },
      { who: 'Tim', l2: 'Um elf, Mama. Ich rufe dich an, wenn ich zu Hause bin.', l1: 'At eleven, Mum. I will call you when I am home.' }
    ]
  },
  {
    id: 'de.a1.06',
    level: 'A1',
    title: 'In town: modal verbs and dative prepositions',
    intro: 'Find your way around a German town, ask for and give directions, and say what you can, must and want to do. This unit brings the first modal verbs and the prepositions that always take the dative.',
    grammar: [
      {
        id: 'de.g.modalverben-1',
        title: 'Modal verbs: können, müssen, wollen',
        body: 'A modal verb is conjugated in second position; the other verb goes to the **end** of the clause as an infinitive. The singular forms have a different vowel from the infinitive and no ending in **ich** and **er/sie/es**.\n\n| | können (can) | müssen (must) | wollen (want to) |\n|---|---|---|---|\n| ich | kann | muss | will |\n| du | kannst | musst | willst |\n| er / sie / es | kann | muss | will |\n| wir | können | müssen | wollen |\n| ihr | könnt | müsst | wollt |\n| sie / Sie | können | müssen | wollen |\n\n**Ich kann heute nicht kommen. Musst du morgen arbeiten? Wir wollen ins Kino gehen.**\n\n- **können** also means *to know how to*: **Ich kann Deutsch.**\n- **nicht müssen** means *not to have to* (not *must not*, which is **nicht dürfen**, A2): **Du musst nicht kommen** = You need not come.\n- **wollen** is a firm intention and can sound blunt; prefer **möchten** when asking for something.'
      },
      {
        id: 'de.g.dativ-praepositionen',
        title: 'Prepositions that always take the dative',
        body: 'The **dative** is the third case. After these prepositions the article is always dative, whatever the verb: **aus, bei, mit, nach, seit, von, zu** (and **gegenüber**).\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | der | die | das | die |\n| dative | **dem** | **der** | **dem** | **den** (+ -n on the noun) |\n| | einem / keinem | einer / keiner | einem / keinem | – / keinen |\n\n**mit dem Bus, mit der Bahn, mit den Kindern, bei einer Freundin, zu einem Freund.**\n\nCommon contractions: **zu dem → zum**, **zu der → zur**, **bei dem → beim**, **von dem → vom**. For a location (where?) the prepositions **in, an, auf** also take the dative: **in der Stadt, am (an dem) Bahnhof, auf dem Markt**, **im (in dem) Café**.\n\n> Plural nouns add **-n** in the dative if they do not already end in -n or -s: **die Kinder → mit den Kindern**.'
      },
      {
        id: 'de.g.nach-zu-in',
        title: 'Going places: nach, zu, in',
        body: '- **nach** + city or country without article: **nach Berlin, nach Österreich**; also **nach Hause** (home).\n- **zu** + person, shop or institution (dative): **zum Arzt, zur Bank, zu meiner Schwester, zum Bahnhof**.\n- **in** + place you go into (accusative): **ins (in das) Kino, in die Stadt, in die Schweiz** (countries with an article take **in**).\n\n**Wie komme ich zum Bahnhof?** = How do I get to the station? Directions: **geradeaus** (straight on), **links / rechts** (left / right), **die erste Straße links**, **an der Ampel** (at the lights), **gegenüber** (opposite), **neben** (next to).'
      }
    ],
    items: [
      { id: 'de.strasse', l2: 'die Straße', l1: 'the street; the road', pos: 'n', gender: 'f', forms: { 'Plural': 'die Straßen' }, note: 'Spelled -ss- in Switzerland (Strasse). Addresses: Bahnhofstraße 12.' },
      { id: 'de.bahnhof', l2: 'der Bahnhof', l1: 'the railway station', pos: 'n', gender: 'm', forms: { 'Plural': 'die Bahnhöfe', 'Genitiv': 'des Bahnhofs' }, alt1: ['the train station'], note: 'Hauptbahnhof (Hbf) = main station. Idiom: Ich verstehe nur Bahnhof = I do not understand a word.' },
      { id: 'de.zug', l2: 'der Zug', l1: 'the train', pos: 'n', gender: 'm', forms: { 'Plural': 'die Züge', 'Genitiv': 'des Zuges' }, note: 'Also die Bahn (the railway, the train service): mit der Bahn fahren.' },
      { id: 'de.bus', l2: 'der Bus', l1: 'the bus', pos: 'n', gender: 'm', forms: { 'Plural': 'die Busse', 'Genitiv': 'des Busses' } },
      { id: 'de.cafe', l2: 'das Café', l1: 'the café', pos: 'n', gender: 'n', forms: { 'Plural': 'die Cafés' }, note: 'das Café (place, with accent) versus der Kaffee (drink). Austrians say das Kaffeehaus.' },
      { id: 'de.restaurant', l2: 'das Restaurant', l1: 'the restaurant', pos: 'n', gender: 'n', forms: { 'Plural': 'die Restaurants' }, note: 'French pronunciation, final -t silent. Traditional places: das Gasthaus, die Gaststätte, das Wirtshaus (south).' },
      { id: 'de.supermarkt', l2: 'der Supermarkt', l1: 'the supermarket', pos: 'n', gender: 'm', forms: { 'Plural': 'die Supermärkte' } },
      { id: 'de.bank', l2: 'die Bank', l1: 'the bank; the bench', pos: 'n', gender: 'f', forms: { 'Plural (bank)': 'die Banken', 'Plural (bench)': 'die Bänke' }, note: 'Two plurals: die Banken (banks), die Bänke (benches).' },
      { id: 'de.kirche', l2: 'die Kirche', l1: 'the church', pos: 'n', gender: 'f', forms: { 'Plural': 'die Kirchen' }, note: 'Pronounce the ch softly; die Kirsche (cherry) sounds different.' },
      { id: 'de.platz', l2: 'der Platz', l1: 'the square (in a town); the place; the seat', pos: 'n', gender: 'm', forms: { 'Plural': 'die Plätze', 'Genitiv': 'des Platzes' }, note: 'der Marktplatz = market square. Ist hier noch ein Platz frei? = Is this seat free?' },
      { id: 'de.links', l2: 'links', l1: 'left; on the left', pos: 'adv', note: 'nach links = to the left; links von = to the left of.' },
      { id: 'de.rechts', l2: 'rechts', l1: 'right; on the right', pos: 'adv', note: 'nach rechts = to the right.' },
      { id: 'de.geradeaus', l2: 'geradeaus', l1: 'straight ahead', pos: 'adv', alt1: ['straight on'] },
      { id: 'de.koennen', l2: 'können', l1: 'can; to be able to', pos: 'v', forms: { 'ich': 'kann', 'du': 'kannst', 'er/sie/es': 'kann', 'wir': 'können', 'ihr': 'könnt', 'sie/Sie': 'können', 'Präteritum': 'konnte' }, formsTitle: 'Präsens', note: 'Modal verb: the second verb goes to the end. Also "to know (a language)": Ich kann Deutsch.' },
      { id: 'de.muessen', l2: 'müssen', l1: 'must; to have to', pos: 'v', forms: { 'ich': 'muss', 'du': 'musst', 'er/sie/es': 'muss', 'wir': 'müssen', 'ihr': 'müsst', 'sie/Sie': 'müssen', 'Präteritum': 'musste' }, formsTitle: 'Präsens', note: 'nicht müssen = need not (not "must not", which is nicht dürfen).' },
      { id: 'de.wollen', l2: 'wollen', l1: 'to want to', pos: 'v', forms: { 'ich': 'will', 'du': 'willst', 'er/sie/es': 'will', 'wir': 'wollen', 'ihr': 'wollt', 'sie/Sie': 'wollen', 'Präteritum': 'wollte' }, formsTitle: 'Präsens', note: 'False friend: ich will = I want (to), never "I will" (future).' },
      { id: 'de.mit', l2: 'mit', l1: 'with; by (a means of transport)', pos: 'prep', note: 'Always dative: mit dem Auto, mit meiner Freundin.' },
      { id: 'de.zu', l2: 'zu', l1: 'to (a place or person); too (excessively)', pos: 'prep', note: 'Dative: zum Arzt, zur Schule. Also "too": zu teuer. And zu Hause = at home, nach Hause = (going) home.' },
      { id: 'de.nach', l2: 'nach', l1: 'to (a city or country); after', pos: 'prep', note: 'nach Berlin, nach Hause; nach dem Essen = after the meal. Always dative.' },
      { id: 'de.wissen', l2: 'wissen', l1: 'to know (a fact)', pos: 'v', forms: { 'ich': 'weiß', 'du': 'weißt', 'er/sie/es': 'weiß', 'wir': 'wissen', 'ihr': 'wisst', 'sie/Sie': 'wissen', 'Präteritum': 'wusste' }, formsTitle: 'Präsens', note: 'Irregular like a modal. wissen = to know facts; kennen = to know people and places.' },
      { id: 'de.finden', l2: 'finden', l1: 'to find; to think (have an opinion)', pos: 'v', forms: { 'ich': 'finde', 'du': 'findest', 'er/sie/es': 'findet', 'wir': 'finden', 'ihr': 'findet', 'sie/Sie': 'finden', 'Partizip II': 'gefunden' }, formsTitle: 'Präsens', note: 'Ich finde das gut = I think that is good.' },
      { id: 'de.entschuldigung', l2: 'Entschuldigung', l1: 'excuse me; sorry', pos: 'intj', alt2: ['Entschuldigen Sie'], note: 'Used to attract attention and to apologise. Also: Entschuldigen Sie, bitte. Stronger apology: Es tut mir leid.' }
    ],
    sentences: [
      { id: 'de.a1.06.s01', l2: 'Entschuldigung, wo ist der Bahnhof?', l1: 'Excuse me, where is the station?', alt1: ['Excuse me, where is the railway station?'], words: ['de.entschuldigung', 'de.wo', 'de.bahnhof'], gap: 'Bahnhof' },
      { id: 'de.a1.06.s02', l2: 'Gehen Sie geradeaus und dann links.', l1: 'Go straight ahead and then left.', alt1: ['Go straight on and then turn left.'], words: ['de.gehen', 'de.geradeaus', 'de.links'], gap: 'links', grammar: 'de.g.nach-zu-in' },
      { id: 'de.a1.06.s03', l2: 'Die Bank ist rechts, neben der Kirche.', l1: 'The bank is on the right, next to the church.', words: ['de.bank', 'de.rechts', 'de.kirche'], gap: 'rechts' },
      { id: 'de.a1.06.s04', l2: 'Kannst du mir helfen? Ich finde das Restaurant nicht.', l1: 'Can you help me? I cannot find the restaurant.', alt1: ["Can you help me? I can't find the restaurant."], words: ['de.koennen', 'de.finden', 'de.restaurant', 'de.nicht'], gap: 'Kannst', gapHint: 'können, du', grammar: 'de.g.modalverben-1' },
      { id: 'de.a1.06.s05', l2: 'Ich muss zum Supermarkt, wir haben kein Brot.', l1: 'I have to go to the supermarket, we have no bread.', alt1: ["I must go to the supermarket, we're out of bread."], words: ['de.muessen', 'de.zu', 'de.supermarkt', 'de.kein'], gap: 'zum', gapHint: 'zu + dem', grammar: 'de.g.dativ-praepositionen' },
      { id: 'de.a1.06.s06', l2: 'Wir wollen heute ins Café gehen.', l1: 'We want to go to the café today.', words: ['de.wollen', 'de.cafe', 'de.gehen', 'de.heute'], gap: 'wollen', gapHint: 'wollen, wir', grammar: 'de.g.modalverben-1' },
      { id: 'de.a1.06.s07', l2: 'Wie komme ich zur Hauptstraße?', l1: 'How do I get to the main street?', alt1: ['How do I get to Hauptstraße?'], words: ['de.wie', 'de.kommen', 'de.zu', 'de.strasse'], gap: 'zur', gapHint: 'zu + der', grammar: 'de.g.dativ-praepositionen' },
      { id: 'de.a1.06.s08', l2: 'Fahren Sie mit dem Bus oder mit dem Zug?', l1: 'Are you going by bus or by train?', alt1: ['Do you travel by bus or by train?'], words: ['de.fahren', 'de.mit', 'de.bus', 'de.zug'], gap: 'dem', gapHint: 'der, dative', grammar: 'de.g.dativ-praepositionen' },
      { id: 'de.a1.06.s09', l2: 'Ich fahre mit dem Zug nach München.', l1: 'I am going to Munich by train.', alt1: ['I take the train to Munich.'], words: ['de.fahren', 'de.mit', 'de.zug', 'de.nach'], gap: 'nach', gapHint: 'to a city', grammar: 'de.g.nach-zu-in' },
      { id: 'de.a1.06.s10', l2: 'Weißt du das? – Nein, ich weiß es nicht.', l1: 'Do you know that? – No, I do not know.', alt1: ["Do you know? – No, I don't know it."], words: ['de.wissen', 'de.das', 'de.nicht'], gap: 'weiß', gapHint: 'wissen, ich' },
      { id: 'de.a1.06.s11', l2: 'Der Zug nach Wien fährt um neun Uhr.', l1: 'The train to Vienna leaves at nine o\'clock.', alt1: ['The train to Vienna goes at nine.'], words: ['de.zug', 'de.nach', 'de.fahren', 'de.um'], gap: 'nach' },
      { id: 'de.a1.06.s12', l2: 'Musst du heute arbeiten? – Ja, bis sechs.', l1: 'Do you have to work today? – Yes, until six.', alt1: ['Must you work today? – Yes, till six.'], words: ['de.muessen', 'de.arbeiten', 'de.heute'], gap: 'Musst', gapHint: 'müssen, du', grammar: 'de.g.modalverben-1' },
      { id: 'de.a1.06.s13', l2: 'Können wir hier einen Kaffee trinken?', l1: 'Can we have a coffee here?', alt1: ['Can we drink a coffee here?'], words: ['de.koennen', 'de.trinken', 'de.kaffee'], gap: 'trinken', gapHint: 'infinitive at the end', grammar: 'de.g.modalverben-1' },
      { id: 'de.a1.06.s14', l2: 'Die Kinder wollen nicht schlafen.', l1: 'The children do not want to sleep.', alt1: ["The kids don't want to go to sleep."], words: ['de.kind', 'de.wollen', 'de.schlafen'], gap: 'wollen' },
      { id: 'de.a1.06.s15', l2: 'Ich finde den Platz nicht. Wo ist er?', l1: 'I cannot find the square. Where is it?', alt1: ["I can't find the square. Where is it?"], words: ['de.finden', 'de.platz', 'de.wo', 'de.er'], gap: 'den', gapHint: 'der Platz, accusative', grammar: 'de.g.akkusativ' },
      { id: 'de.a1.06.s16', l2: 'Der Bus fährt vom Bahnhof zum Rathaus.', l1: 'The bus goes from the station to the town hall.', words: ['de.bus', 'de.fahren', 'de.bahnhof', 'de.zu'], gap: 'vom', gapHint: 'von + dem', grammar: 'de.g.dativ-praepositionen' },
      { id: 'de.a1.06.s17', l2: 'Das Café ist in der Bahnhofstraße, gleich links.', l1: 'The café is in Bahnhofstraße, immediately on the left.', alt1: ['The café is on Station Street, just to the left.'], words: ['de.cafe', 'de.in', 'de.strasse', 'de.links'], gap: 'der', gapHint: 'die Straße, dative (location)', grammar: 'de.g.dativ-praepositionen' },
      { id: 'de.a1.06.s18', l2: 'Ich kann nicht kommen, ich muss arbeiten.', l1: 'I cannot come, I have to work.', alt1: ["I can't come, I've got to work."], words: ['de.koennen', 'de.kommen', 'de.muessen', 'de.arbeiten'], gap: 'kann', gapHint: 'können, ich' },
      { id: 'de.a1.06.s19', l2: 'Wollt ihr mit dem Auto oder mit dem Bus fahren?', l1: 'Do you want to go by car or by bus?', words: ['de.wollen', 'de.mit', 'de.bus', 'de.fahren'], gap: 'Wollt', gapHint: 'wollen, ihr' }
    ],
    dialogue: [
      { who: 'Tourist', l2: 'Entschuldigung, können Sie mir helfen? Ich suche den Hauptbahnhof.', l1: 'Excuse me, can you help me? I am looking for the main station.' },
      { who: 'Passantin', l2: 'Ja, gern. Gehen Sie hier geradeaus bis zur Kirche.', l1: 'Yes, of course. Go straight on here as far as the church.' },
      { who: 'Tourist', l2: 'Bis zur Kirche. Und dann?', l1: 'As far as the church. And then?' },
      { who: 'Passantin', l2: 'Dann rechts in die Bahnhofstraße. Der Bahnhof ist links, neben dem Supermarkt.', l1: 'Then right into Bahnhofstraße. The station is on the left, next to the supermarket.' },
      { who: 'Tourist', l2: 'Kann ich auch mit dem Bus fahren?', l1: 'Can I also go by bus?' },
      { who: 'Passantin', l2: 'Ja, die Linie 5 fährt zum Bahnhof. Aber zu Fuß sind es nur zehn Minuten.', l1: 'Yes, the number 5 goes to the station. But on foot it is only ten minutes.' },
      { who: 'Tourist', l2: 'Dann gehe ich zu Fuß. Vielen Dank!', l1: 'Then I will walk. Many thanks!' },
      { who: 'Passantin', l2: 'Bitte, gute Reise!', l1: 'You are welcome, have a good trip!' }
    ]
  },
  {
    id: 'de.a1.07',
    level: 'A1',
    title: 'Shopping and clothes: possessives and prices',
    intro: 'Buy clothes, ask prices, name colours and say what belongs to whom. The grammar point is the possessive articles (mein, dein, sein …), which take exactly the same endings as ein and kein.',
    grammar: [
      {
        id: 'de.g.possessivartikel',
        title: 'Possessive articles',
        body: 'Each pronoun has a possessive article. It agrees with the **thing possessed**, not with the owner, and takes the endings of **ein / kein**.\n\n| owner | possessive |\n|---|---|\n| ich | mein |\n| du | dein |\n| er / es | sein |\n| sie (she) | ihr |\n| wir | unser |\n| ihr | euer (eure, euren …) |\n| sie (they) | ihr |\n| Sie | Ihr |\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | mein Vater | mein**e** Mutter | mein Kind | mein**e** Eltern |\n| accusative | mein**en** Vater | mein**e** Mutter | mein Kind | mein**e** Eltern |\n| dative | mein**em** Vater | mein**er** Mutter | mein**em** Kind | mein**en** Eltern |\n\n- **sein** = his / its, **ihr** = her / their, **Ihr** (capital) = your (formal): **Das ist ihr Auto** (her or their car), **Ist das Ihr Auto?** (your car).\n- **euer** drops the second e when it takes an ending: **euer Haus** but **eure Wohnung, euren Freund**.'
      },
      {
        id: 'de.g.preise',
        title: 'Asking and giving prices',
        body: '**Was kostet …?** / **Wie viel kostet …?** = How much is …? Plural: **Was kosten die Schuhe?** At the till: **Das macht zusammen 23,50 €.**\n\nPrices are read as **dreiundzwanzig Euro fünfzig**; in writing the decimal separator is a **comma**: 23,50 €. **Euro** and **Cent** stay singular after numbers: **zehn Euro, fünfzig Cent**. Switzerland uses **Franken** (CHF) and **Rappen**.\n\n| | |\n|---|---|\n| Das ist (zu) teuer. | That is (too) expensive. |\n| Das ist billig / günstig. | That is cheap / good value. |\n| Zahlen Sie bar oder mit Karte? | Are you paying cash or by card? |\n| Ich bezahle bar. | I am paying cash. |\n| Kann ich das anprobieren? | Can I try this on? |\n| Haben Sie das in Größe 40? | Do you have this in size 40? |\n\n> **günstig** is the polite word for cheap; **billig** can imply poor quality.'
      },
      {
        id: 'de.g.adjektiv-praedikativ',
        title: 'Adjectives after sein (no ending)',
        body: 'An adjective that comes **after** the verb (predicative) never changes: **Die Jacke ist rot. Die Schuhe sind teuer. Das Hemd ist schön.**\n\nIntensify with **sehr** (very), **zu** (too), **ganz** (quite), **nicht** (not), **gar nicht** (not at all): **Das ist sehr schön. Das ist zu teuer. Das ist gar nicht billig.**\n\nColours used as nouns are capitalised: **Meine Lieblingsfarbe ist Blau.** The question **Welche Farbe hat …?** asks for the colour: **Welche Farbe hat dein Auto? – Es ist schwarz.**\n\nAdjectives placed **before** a noun take endings (**die rote Jacke, ein rotes Hemd**); those are taught systematically at B1, but you will see them in sentences from now on.'
      }
    ],
    items: [
      { id: 'de.kosten', l2: 'kosten', l1: 'to cost', pos: 'v', forms: { 'es': 'kostet', 'sie (pl)': 'kosten' }, formsTitle: 'Präsens', note: 'Was kostet das? = How much is that? Also "to taste, to try": Möchten Sie kosten?' },
      { id: 'de.euro', l2: 'der Euro', l1: 'the euro', pos: 'n', gender: 'm', forms: { 'Plural': 'die Euro (after numbers) / die Euros (coins)' }, note: 'Singular after numbers: zehn Euro. Switzerland: der Franken (CHF).' },
      { id: 'de.teuer', l2: 'teuer', l1: 'expensive', pos: 'adj', forms: { 'Komparativ': 'teurer', 'Superlativ': 'am teuersten' }, note: 'Loses the e before an ending: teurer, eine teure Jacke.' },
      { id: 'de.billig', l2: 'billig', l1: 'cheap', pos: 'adj', alt2: ['günstig'], note: 'Can imply bad quality; günstig (good value, inexpensive) is more positive.' },
      { id: 'de.hose', l2: 'die Hose', l1: 'the trousers', pos: 'n', gender: 'f', forms: { 'Plural': 'die Hosen' }, alt1: ['the pants (US)'], note: 'Singular in German: eine Hose = one pair of trousers.' },
      { id: 'de.hemd', l2: 'das Hemd', l1: 'the shirt', pos: 'n', gender: 'n', forms: { 'Plural': 'die Hemden', 'Genitiv': 'des Hemdes' }, note: 'A T-shirt is das T-Shirt; a blouse is die Bluse.' },
      { id: 'de.schuh', l2: 'der Schuh', l1: 'the shoe', pos: 'n', gender: 'm', forms: { 'Plural': 'die Schuhe', 'Genitiv': 'des Schuhs' } },
      { id: 'de.jacke', l2: 'die Jacke', l1: 'the jacket', pos: 'n', gender: 'f', forms: { 'Plural': 'die Jacken' }, note: 'A coat is der Mantel.' },
      { id: 'de.rot', l2: 'rot', l1: 'red', pos: 'adj', forms: { 'Komparativ': 'röter', 'Superlativ': 'am rötesten' } },
      { id: 'de.blau', l2: 'blau', l1: 'blue', pos: 'adj', note: 'Colloquially also "drunk": Er ist blau.' },
      { id: 'de.schwarz', l2: 'schwarz', l1: 'black', pos: 'adj', note: 'schwarzfahren = to travel without a ticket.' },
      { id: 'de.weiss', l2: 'weiß', l1: 'white', pos: 'adj', note: 'Same spelling as ich weiß (I know); context decides.' },
      { id: 'de.gruen', l2: 'grün', l1: 'green', pos: 'adj' },
      { id: 'de.mein', l2: 'mein', l1: 'my', pos: 'det', forms: { 'Nominativ m/f/n/pl': 'mein / meine / mein / meine', 'Akkusativ m/f/n/pl': 'meinen / meine / mein / meine', 'Dativ m/f/n/pl': 'meinem / meiner / meinem / meinen' } },
      { id: 'de.dein', l2: 'dein', l1: 'your (informal, one owner)', pos: 'det', alt1: ['your'], forms: { 'Nominativ m/f/n/pl': 'dein / deine / dein / deine', 'Akkusativ m/f/n/pl': 'deinen / deine / dein / deine', 'Dativ m/f/n/pl': 'deinem / deiner / deinem / deinen' } },
      { id: 'de.unser', l2: 'unser', l1: 'our', pos: 'det', forms: { 'Nominativ m/f/n/pl': 'unser / unsere / unser / unsere', 'Akkusativ m/f/n/pl': 'unseren / unsere / unser / unsere', 'Dativ m/f/n/pl': 'unserem / unserer / unserem / unseren' }, note: 'The -er belongs to the stem; the ending follows it: unsere, unseren.' },
      { id: 'de.euer', l2: 'euer', l1: 'your (informal, several owners)', pos: 'det', alt1: ['your'], forms: { 'Nominativ m/f/n/pl': 'euer / eure / euer / eure', 'Akkusativ m/f/n/pl': 'euren / eure / euer / eure', 'Dativ m/f/n/pl': 'eurem / eurer / eurem / euren' }, note: 'Drops its second e before an ending: eure, euren, eurem.' },
      { id: 'de.brauchen', l2: 'brauchen', l1: 'to need', pos: 'v', forms: { 'ich': 'brauche', 'du': 'brauchst', 'er/sie/es': 'braucht', 'wir': 'brauchen', 'ihr': 'braucht', 'sie/Sie': 'brauchen' }, formsTitle: 'Präsens', note: 'Takes the accusative: Ich brauche einen Stift. nicht brauchen + zu = need not.' },
      { id: 'de.suchen', l2: 'suchen', l1: 'to look for; to search', pos: 'v', forms: { 'ich': 'suche', 'du': 'suchst', 'er/sie/es': 'sucht', 'wir': 'suchen', 'ihr': 'sucht', 'sie/Sie': 'suchen' }, formsTitle: 'Präsens', note: 'No preposition: Ich suche meine Schuhe (not "nach").' },
      { id: 'de.bezahlen', l2: 'bezahlen', l1: 'to pay (for)', pos: 'v', forms: { 'ich': 'bezahle', 'du': 'bezahlst', 'er/sie/es': 'bezahlt', 'wir': 'bezahlen', 'ihr': 'bezahlt', 'sie/Sie': 'bezahlen' }, formsTitle: 'Präsens', note: 'Inseparable (be-). Ich bezahle das Essen = I pay for the meal. In a restaurant: Zahlen, bitte!' },
      { id: 'de.farbe', l2: 'die Farbe', l1: 'the colour; the paint', pos: 'n', gender: 'f', forms: { 'Plural': 'die Farben' }, note: 'Welche Farbe hat …? = What colour is …?' },
      { id: 'de.schoen', l2: 'schön', l1: 'beautiful; nice; lovely', pos: 'adj', forms: { 'Komparativ': 'schöner', 'Superlativ': 'am schönsten' }, note: 'Also an intensifier in danke schön, bitte schön.' },
      { id: 'de.wie-viel', l2: 'wie viel', l1: 'how much', pos: 'phrase', note: 'wie viel + singular (Wie viel kostet das?), wie viele + plural (Wie viele Kinder?).' }
    ],
    sentences: [
      { id: 'de.a1.07.s01', l2: 'Was kostet die Jacke? – Sie kostet achtzig Euro.', l1: 'How much is the jacket? – It costs eighty euros.', alt1: ['What does the jacket cost? – It is eighty euros.'], words: ['de.kosten', 'de.jacke', 'de.euro'], gap: 'kostet', grammar: 'de.g.preise' },
      { id: 'de.a1.07.s02', l2: 'Die Schuhe sind teuer, aber sehr schön.', l1: 'The shoes are expensive, but very beautiful.', alt1: ['The shoes are pricey but really nice.'], words: ['de.schuh', 'de.teuer', 'de.schoen'], gap: 'teuer', grammar: 'de.g.adjektiv-praedikativ' },
      { id: 'de.a1.07.s03', l2: 'Ich suche eine blaue Hose.', l1: 'I am looking for a pair of blue trousers.', alt1: ["I'm looking for blue trousers."], words: ['de.suchen', 'de.blau', 'de.hose'], gap: 'suche', gapHint: 'suchen, ich' },
      { id: 'de.a1.07.s04', l2: 'Welche Farbe hat dein Auto? – Es ist rot.', l1: 'What colour is your car? – It is red.', alt1: ["What colour is your car? – It's red."], words: ['de.farbe', 'de.dein', 'de.rot'], gap: 'dein', gapHint: 'possessive, neuter nominative', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s05', l2: 'Meine Jacke ist schwarz und mein Hemd ist weiß.', l1: 'My jacket is black and my shirt is white.', words: ['de.mein', 'de.jacke', 'de.schwarz', 'de.hemd', 'de.weiss'], gap: 'Meine', gapHint: 'mein, feminine', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s06', l2: 'Wie viel kostet das? – Zwölf Euro fünfzig.', l1: 'How much does that cost? – Twelve euros fifty.', alt1: ['How much is that? – Twelve fifty.'], words: ['de.wie-viel', 'de.kosten', 'de.euro'], gap: 'viel', grammar: 'de.g.preise' },
      { id: 'de.a1.07.s07', l2: 'Ich brauche neue Schuhe.', l1: 'I need new shoes.', words: ['de.brauchen', 'de.schuh'], gap: 'brauche', gapHint: 'brauchen, ich' },
      { id: 'de.a1.07.s08', l2: 'Wo ist euer Auto? – Unser Auto ist dort.', l1: 'Where is your car? – Our car is over there.', words: ['de.wo', 'de.euer', 'de.unser'], gap: 'euer', gapHint: 'your (plural), neuter nominative', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s09', l2: 'Bezahlen Sie bar oder mit Karte?', l1: 'Are you paying cash or by card?', alt1: ['Will you pay in cash or by card?'], words: ['de.bezahlen', 'de.oder', 'de.mit'], gap: 'Bezahlen', grammar: 'de.g.preise' },
      { id: 'de.a1.07.s10', l2: 'Dein Hemd ist sehr schön. Ist es neu?', l1: 'Your shirt is very nice. Is it new?', words: ['de.dein', 'de.hemd', 'de.schoen'], gap: 'Dein', grammar: 'de.g.adjektiv-praedikativ' },
      { id: 'de.a1.07.s11', l2: 'Die Hose kostet nur zwanzig Euro, das ist billig.', l1: 'The trousers cost only twenty euros, that is cheap.', alt1: ["The trousers are only twenty euros, that's cheap."], words: ['de.hose', 'de.kosten', 'de.zwanzig', 'de.billig'], gap: 'billig' },
      { id: 'de.a1.07.s12', l2: 'Ich kaufe die rote Jacke nicht, sie ist zu teuer.', l1: 'I am not buying the red jacket, it is too expensive.', alt1: ["I won't buy the red jacket, it's too expensive."], words: ['de.kaufen', 'de.rot', 'de.jacke', 'de.teuer'], gap: 'teuer', grammar: 'de.g.adjektiv-praedikativ' },
      { id: 'de.a1.07.s13', l2: 'Suchst du deinen Schuh? Er ist hier.', l1: 'Are you looking for your shoe? It is here.', alt1: ["Looking for your shoe? It's here."], words: ['de.suchen', 'de.dein', 'de.schuh'], gap: 'deinen', gapHint: 'dein, accusative masculine', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s14', l2: 'Unsere Eltern bezahlen das Essen.', l1: 'Our parents are paying for the meal.', words: ['de.unser', 'de.eltern', 'de.bezahlen'], gap: 'Unsere', gapHint: 'unser, plural', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s15', l2: 'Meine Lieblingsfarbe ist Grün.', l1: 'My favourite colour is green.', words: ['de.mein', 'de.farbe', 'de.gruen'], gap: 'Grün', gapHint: 'colour as a noun, capitalised', grammar: 'de.g.adjektiv-praedikativ' },
      { id: 'de.a1.07.s16', l2: 'Was kosten die Äpfel? – Ein Kilo kostet drei Euro.', l1: 'How much are the apples? – One kilo costs three euros.', words: ['de.kosten', 'de.apfel', 'de.euro', 'de.drei'], gap: 'kosten', gapHint: 'kosten, plural subject', grammar: 'de.g.preise' },
      { id: 'de.a1.07.s17', l2: 'Eure Wohnung ist schön und groß.', l1: 'Your flat is nice and big.', alt1: ['Your apartment is lovely and large.'], words: ['de.euer', 'de.schoen'], gap: 'Eure', gapHint: 'euer + ending loses an e', grammar: 'de.g.possessivartikel' },
      { id: 'de.a1.07.s18', l2: 'Ich brauche deine Hilfe nicht, danke.', l1: 'I do not need your help, thank you.', alt1: ["I don't need your help, thanks."], words: ['de.brauchen', 'de.dein', 'de.nicht'], gap: 'deine', gapHint: 'dein, feminine accusative' },
      { id: 'de.a1.07.s19', l2: 'Das Hemd ist weiß, die Hose ist blau und die Schuhe sind schwarz.', l1: 'The shirt is white, the trousers are blue and the shoes are black.', words: ['de.hemd', 'de.weiss', 'de.hose', 'de.blau', 'de.schuh', 'de.schwarz'], gap: 'weiß' }
    ],
    dialogue: [
      { who: 'Verkäufer', l2: 'Guten Tag, kann ich Ihnen helfen?', l1: 'Good day, can I help you?' },
      { who: 'Kundin', l2: 'Ja, ich suche eine Jacke. Nicht zu teuer.', l1: 'Yes, I am looking for a jacket. Not too expensive.' },
      { who: 'Verkäufer', l2: 'Welche Farbe möchten Sie?', l1: 'What colour would you like?' },
      { who: 'Kundin', l2: 'Schwarz oder blau. Was kostet diese hier?', l1: 'Black or blue. How much is this one here?' },
      { who: 'Verkäufer', l2: 'Die kostet neunundsechzig Euro. Möchten Sie sie anprobieren?', l1: 'That one costs sixty-nine euros. Would you like to try it on?' },
      { who: 'Kundin', l2: 'Ja, gern. … Sie ist sehr schön. Ich nehme sie.', l1: 'Yes, please. … It is very nice. I will take it.' },
      { who: 'Verkäufer', l2: 'Gern. Bezahlen Sie bar oder mit Karte?', l1: 'Certainly. Are you paying cash or by card?' },
      { who: 'Kundin', l2: 'Mit Karte, bitte.', l1: 'By card, please.' }
    ]
  }
]);
