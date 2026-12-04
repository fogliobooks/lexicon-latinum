/* Italian A1: dense and quick. The learner who already knows some Italian should move through these in a sitting. */
SERMO.addUnits('it', [
  {
    id: 'it.a1.01',
    level: 'A1',
    title: 'Saluti e presentazioni',
    intro: 'Greeting people, saying who you are and where you are from, and choosing between informal tu and formal Lei. The verbs essere, stare and chiamarsi carry the whole unit.',
    grammar: [
      {
        id: 'it.g.essere-pronomi',
        title: 'Subject pronouns and essere',
        body: 'Italian normally drops the subject pronoun: the verb ending tells you who is speaking. **Sono di Roma** = I am from Rome. Pronouns are added for emphasis or contrast (**io sono inglese, lui è italiano**).\n\n| | pronoun | essere (to be) |\n|---|---|---|\n| I | io | sono |\n| you (informal) | tu | sei |\n| he / she / you (formal) | lui / lei / Lei | è |\n| we | noi | siamo |\n| you (plural) | voi | siete |\n| they | loro | sono |\n\n> **è** carries a grave accent. **e** without accent means *and*. The accent matters: *Lui è italiano e lei è inglese.*'
      },
      {
        id: 'it.g.tu-lei',
        title: 'tu or Lei?',
        body: 'Use **tu** with friends, family, children, colleagues of your age and anyone who uses tu with you. Use **Lei** (third person singular, often capitalised in writing) with strangers, officials, older people, shop and office staff. Italians switch to tu quickly once introduced; the offer is **diamoci del tu**.\n\nThe verb goes into the third person with Lei:\n\n| | tu | Lei |\n|---|---|---|\n| How are you? | Come stai? | Come sta? |\n| What is your name? | Come ti chiami? | Come si chiama? |\n| Excuse me | scusa | scusi |\n\n**Stare** (not essere) is used for health and wellbeing: **sto bene**, **sta male**. **Chiamarsi** is reflexive: literally *I call myself*.'
      },
      {
        id: 'it.g.aggettivi-o-a',
        title: 'Adjectives agree: -o / -a / -i / -e',
        body: 'Adjectives ending in **-o** have four forms: **italiano** (m sg), **italiana** (f sg), **italiani** (m pl), **italiane** (f pl). Adjectives ending in **-e** have two: **inglese** (sg), **inglesi** (pl).\n\n- *Marco è italiano. Giulia è italiana. Marco e Giulia sono italiani.*\n- *Lei è inglese? Loro sono inglesi.*\n\nA mixed group takes the masculine plural.'
      }
    ],
    items: [
      { id: 'it.ciao', l2: 'ciao', l1: 'hi; bye (informal)', pos: 'intj', note: 'Used both on meeting and on leaving, only with people you address as tu.' },
      { id: 'it.buongiorno', l2: 'buongiorno', l1: 'good morning; good day', pos: 'intj', alt1: ['hello (daytime)'], note: 'The standard polite greeting until early afternoon; after that buonasera. Buon pomeriggio is rare in speech.' },
      { id: 'it.buonasera', l2: 'buonasera', l1: 'good evening', pos: 'intj', note: 'Used from mid-afternoon onwards, both on arriving and (less often) on leaving.' },
      { id: 'it.arrivederci', l2: 'arrivederci', l1: 'goodbye', pos: 'intj', note: 'Neutral and polite. ArrivederLa is very formal; ciao is informal.' },
      { id: 'it.grazie', l2: 'grazie', l1: 'thank you', pos: 'intj', alt1: ['thanks'], note: 'Grazie mille = thanks a lot. Note: grazie, never grazia.' },
      { id: 'it.prego', l2: 'prego', l1: "you're welcome; please, go ahead", pos: 'intj', note: 'Also what a shop assistant or waiter says to invite you to speak: Prego? = Can I help you?' },
      { id: 'it.per-favore', l2: 'per favore', l1: 'please', pos: 'phrase', alt2: ['per cortesia', 'per piacere'] },
      { id: 'it.si', l2: 'sì', l1: 'yes', pos: 'adv', note: 'With the accent. Without it, si is the reflexive or impersonal pronoun.' },
      { id: 'it.non', l2: 'non', l1: 'not', pos: 'adv', note: 'Goes directly before the verb: non sono, non capisco.' },
      { id: 'it.essere', l2: 'essere', l1: 'to be', pos: 'v', forms: { 'io': 'sono', 'tu': 'sei', 'lui/lei/Lei': 'è', 'noi': 'siamo', 'voi': 'siete', 'loro': 'sono' }, formsTitle: 'presente' },
      { id: 'it.stare', l2: 'stare', l1: 'to be (health, state); to stay', pos: 'v', forms: { 'io': 'sto', 'tu': 'stai', 'lui/lei/Lei': 'sta', 'noi': 'stiamo', 'voi': 'state', 'loro': 'stanno' }, formsTitle: 'presente', note: 'Come stai? = How are you? Also: sta a casa = he is staying at home.' },
      { id: 'it.chiamarsi', l2: 'chiamarsi', l1: 'to be called', pos: 'v', forms: { 'io': 'mi chiamo', 'tu': 'ti chiami', 'lui/lei/Lei': 'si chiama', 'noi': 'ci chiamiamo', 'voi': 'vi chiamate', 'loro': 'si chiamano' }, formsTitle: 'presente' },
      { id: 'it.io', l2: 'io', l1: 'I', pos: 'pron' },
      { id: 'it.tu', l2: 'tu', l1: 'you (informal singular)', pos: 'pron' },
      { id: 'it.lei-formale', l2: 'Lei', l1: 'you (formal)', pos: 'pron', note: 'Takes third-person singular verbs. Lowercase lei = she; context decides.' },
      { id: 'it.come', l2: 'come', l1: 'how; like, as', pos: 'adv' },
      { id: 'it.piacere.intj', l2: 'molto piacere', l1: 'pleased to meet you', pos: 'intj', alt1: ['nice to meet you', 'very pleased to meet you'], alt2: ['piacere'], note: 'Said while shaking hands; just piacere is equally common. The reply is piacere mio.' },
      { id: 'it.bene', l2: 'bene', l1: 'well; fine', pos: 'adv', alt1: ['good (adverb)'], note: 'Adverb. The adjective is buono.' },
      { id: 'it.di-dove', l2: 'di dove', l1: 'from where', pos: 'phrase', note: 'Di dove sei? Sono di Bologna. Note di, not da, for your home town.' },
      { id: 'it.italiano', l2: 'italiano', l1: 'Italian', pos: 'adj', alt2: ['italiana'], forms: { 'm sg': 'italiano', 'f sg': 'italiana', 'm pl': 'italiani', 'f pl': 'italiane' }, note: 'Nationality adjectives are written with a small letter.' },
      { id: 'it.scusi', l2: 'scusi', l1: 'excuse me; sorry (formal)', pos: 'intj', alt2: ['scusa'], note: 'Scusi to Lei, scusa to tu. Both to apologise and to get attention.' },
      { id: 'it.e', l2: 'e', l1: 'and', pos: 'conj', note: 'No accent. Before a vowel sometimes ed: Marco ed Anna.' }
    ],
    sentences: [
      { id: 'it.a1.01.s01', l2: 'Ciao, io sono Marco.', l1: "Hi, I'm Marco.", alt1: ['Hi, I am Marco.'], words: ['it.ciao', 'it.io', 'it.essere'], gap: 'sono', gapHint: 'essere, io', grammar: 'it.g.essere-pronomi' },
      { id: 'it.a1.01.s02', l2: 'Buongiorno, come sta?', l1: 'Good morning, how are you?', alt1: ['Good morning, how are you? (formal)'], alt2: ['Buongiorno, come stai?'], words: ['it.buongiorno', 'it.come', 'it.stare'], gap: 'sta', gapHint: 'stare, Lei', grammar: 'it.g.tu-lei' },
      { id: 'it.a1.01.s03', l2: 'Sto bene, grazie. E tu?', l1: "I'm fine, thanks. And you?", alt1: ['I am well, thank you. And you?'], words: ['it.stare', 'it.bene', 'it.grazie', 'it.tu'], gap: 'Sto', gapHint: 'stare, io' },
      { id: 'it.a1.01.s04', l2: 'Come ti chiami?', l1: "What's your name?", alt1: ['What are you called?'], words: ['it.come', 'it.chiamarsi'], gap: 'chiami', gapHint: 'chiamarsi, tu', grammar: 'it.g.tu-lei' },
      { id: 'it.a1.01.s05', l2: 'Mi chiamo Giulia, piacere.', l1: 'My name is Giulia, pleased to meet you.', alt1: ["I'm Giulia, nice to meet you."], words: ['it.chiamarsi', 'it.piacere.intj'], gap: 'chiamo', gapHint: 'chiamarsi, io' },
      { id: 'it.a1.01.s06', l2: 'Lei è italiano?', l1: 'Are you Italian?', alt1: ['Are you Italian, sir?'], words: ['it.lei-formale', 'it.essere', 'it.italiano'], gap: 'è', gapHint: 'essere, Lei', grammar: 'it.g.essere-pronomi' },
      { id: 'it.a1.01.s07', l2: 'No, non sono italiano, sono di Londra.', l1: "No, I'm not Italian, I'm from London.", alt1: ['No, I am not Italian, I am from London.'], words: ['it.non', 'it.essere', 'it.italiano'], gap: 'non', gapHint: 'negation' },
      { id: 'it.a1.01.s08', l2: 'Di dove sei?', l1: 'Where are you from?', alt1: ['Where do you come from?'], words: ['it.di-dove', 'it.essere'], gap: 'sei', gapHint: 'essere, tu' },
      { id: 'it.a1.01.s09', l2: 'Sono di Napoli, e Lei?', l1: "I'm from Naples, and you?", alt1: ['I am from Naples, and you?'], words: ['it.essere', 'it.e', 'it.lei-formale'], gap: 'Sono' },
      { id: 'it.a1.01.s10', l2: 'Buonasera, Lei è italiana?', l1: 'Good evening, are you Italian?', alt1: ['Good evening, are you Italian, madam?'], words: ['it.buonasera', 'it.italiano'], gap: 'italiana', gapHint: 'feminine singular', grammar: 'it.g.aggettivi-o-a' },
      { id: 'it.a1.01.s11', l2: 'Scusi, Lei come si chiama?', l1: 'Excuse me, what is your name?', alt1: ['Excuse me, what are you called?'], words: ['it.scusi', 'it.chiamarsi', 'it.lei-formale'], gap: 'chiama', gapHint: 'chiamarsi, Lei', grammar: 'it.g.tu-lei' },
      { id: 'it.a1.01.s12', l2: 'Grazie, arrivederci!', l1: 'Thank you, goodbye!', alt1: ['Thanks, bye!'], words: ['it.grazie', 'it.arrivederci'] },
      { id: 'it.a1.01.s13', l2: 'Scusi, per favore!', l1: 'Excuse me, please!', alt1: ['Excuse me, please! (formal)'], words: ['it.scusi', 'it.per-favore'] },
      { id: 'it.a1.01.s14', l2: 'Io sto bene, e tu come stai?', l1: "I'm fine, and how are you?", alt1: ['I am well, and you, how are you?'], words: ['it.stare', 'it.come', 'it.tu'], gap: 'stai', gapHint: 'stare, tu' },
      { id: 'it.a1.01.s15', l2: 'Noi siamo di Roma.', l1: 'We are from Rome.', alt1: ["We're from Rome."], words: ['it.essere'], gap: 'siamo', gapHint: 'essere, noi', grammar: 'it.g.essere-pronomi' },
      { id: 'it.a1.01.s16', l2: 'Loro sono italiani.', l1: 'They are Italian.', alt1: ["They're Italian."], words: ['it.essere', 'it.italiano'], gap: 'italiani', gapHint: 'masculine plural', grammar: 'it.g.aggettivi-o-a' },
      { id: 'it.a1.01.s17', l2: 'Sì, sono io.', l1: "Yes, it's me.", alt1: ['Yes, it is me.'], words: ['it.si', 'it.io', 'it.essere'] },
      { id: 'it.a1.01.s18', l2: 'Lui si chiama Paolo e lei si chiama Anna.', l1: 'His name is Paolo and her name is Anna.', alt1: ['He is called Paolo and she is called Anna.'], words: ['it.chiamarsi', 'it.e'], gap: 'chiama', gapHint: 'chiamarsi, lui' },
      { id: 'it.a1.01.s19', l2: 'Prego, grazie a Lei.', l1: "You're welcome, thank you.", alt1: ['Not at all, thank you.'], words: ['it.prego', 'it.grazie'] }
    ],
    dialogue: [
      { who: 'Marco', l2: 'Buongiorno! Io sono Marco.', l1: 'Good morning! I am Marco.' },
      { who: 'Sarah', l2: 'Piacere, Marco. Mi chiamo Sarah.', l1: 'Pleased to meet you, Marco. My name is Sarah.' },
      { who: 'Marco', l2: 'Piacere mio. Di dove sei, Sarah?', l1: 'The pleasure is mine. Where are you from, Sarah?' },
      { who: 'Sarah', l2: 'Sono di Manchester. E tu sei di Roma?', l1: 'I am from Manchester. And are you from Rome?' },
      { who: 'Marco', l2: 'No, non sono di Roma. Sono di Bari.', l1: 'No, I am not from Rome. I am from Bari.' },
      { who: 'Sarah', l2: 'Come stai?', l1: 'How are you?' },
      { who: 'Marco', l2: 'Sto bene, grazie. E tu?', l1: 'I am fine, thanks. And you?' },
      { who: 'Sarah', l2: 'Bene, grazie. Ciao, Marco!', l1: 'Fine, thanks. Bye, Marco!' }
    ]
  },
  {
    id: 'it.a1.02',
    level: 'A1',
    title: 'Persone, famiglia e numeri',
    intro: 'Nouns with their gender and article, the verb avere for age and possession, and numbers up to twenty. Family words are the first nouns everyone needs.',
    grammar: [
      {
        id: 'it.g.articoli',
        title: 'Gender and the articles',
        body: 'Every noun is masculine or feminine. Most nouns in **-o** are masculine, most in **-a** feminine; nouns in **-e** can be either (**il padre**, **la madre**). The article changes with gender, number and the first sound of the noun.\n\n| | masculine | feminine |\n|---|---|---|\n| the (sg) | il ragazzo, lo studente, lo zaino, l\'amico | la ragazza, l\'amica |\n| the (pl) | i ragazzi, gli studenti, gli zaini, gli amici | le ragazze, le amiche |\n| a / an | un ragazzo, uno studente, uno zaino, un amico | una ragazza, un\'amica |\n\n**lo / gli / uno** are used before s + consonant, z, gn, ps, x, y and (for lo/gli) before a vowel as **l\' / gli**. Learn each noun with its article: *il libro, la casa, lo zio, l\'ora.*'
      },
      {
        id: 'it.g.avere',
        title: 'avere: to have, and age',
        body: '| | avere |\n|---|---|\n| io | ho |\n| tu | hai |\n| lui/lei/Lei | ha |\n| noi | abbiamo |\n| voi | avete |\n| loro | hanno |\n\nThe **h** is silent and only written: *ho, hai, ha, hanno* (compare *o* = or, *a* = to, *anno* = year). Age uses avere: **Ho trent\'anni** = I am thirty. **Quanti anni hai?** = How old are you?\n\nNumbers 1–20: **uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci, undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove, venti.** Then **ventuno, ventidue … trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento.** Before *anni*, numbers ending in a vowel drop it: *trent\'anni, quarant\'anni*, but *ventidue anni*.'
      }
    ],
    items: [
      { id: 'it.avere', l2: 'avere', l1: 'to have', pos: 'v', forms: { 'io': 'ho', 'tu': 'hai', 'lui/lei/Lei': 'ha', 'noi': 'abbiamo', 'voi': 'avete', 'loro': 'hanno' }, formsTitle: 'presente' },
      { id: 'it.uomo', l2: "l'uomo", l1: 'the man', pos: 'n', gender: 'm', note: 'Irregular plural: gli uomini.' },
      { id: 'it.donna', l2: 'la donna', l1: 'the woman', pos: 'n', gender: 'f' },
      { id: 'it.ragazzo', l2: 'il ragazzo', l1: 'the boy; the boyfriend', pos: 'n', gender: 'm', note: 'Used for young men up to thirty or so. Il mio ragazzo = my boyfriend.' },
      { id: 'it.ragazza', l2: 'la ragazza', l1: 'the girl; the girlfriend', pos: 'n', gender: 'f' },
      { id: 'it.bambino', l2: 'il bambino', l1: 'the child (boy)', pos: 'n', gender: 'm', alt1: ['the little boy'], note: 'la bambina for a girl; i bambini = children.' },
      { id: 'it.madre', l2: 'la madre', l1: 'the mother', pos: 'n', gender: 'f', alt2: ['la mamma'], note: 'In speech, la mamma is far more common for your own mother.' },
      { id: 'it.padre', l2: 'il padre', l1: 'the father', pos: 'n', gender: 'm', alt2: ['il papà'], note: 'Il papà (with the accent) = dad. Il papa = the pope.' },
      { id: 'it.fratello', l2: 'il fratello', l1: 'the brother', pos: 'n', gender: 'm' },
      { id: 'it.sorella', l2: 'la sorella', l1: 'the sister', pos: 'n', gender: 'f' },
      { id: 'it.figlio', l2: 'il figlio', l1: 'the son', pos: 'n', gender: 'm', note: 'la figlia = daughter; i figli = children (sons and daughters). Hai figli? = Do you have children?' },
      { id: 'it.famiglia', l2: 'la famiglia', l1: 'the family', pos: 'n', gender: 'f' },
      { id: 'it.amico', l2: "l'amico", l1: 'the friend (male)', pos: 'n', gender: 'm', note: "Plural gli amici; feminine l'amica, le amiche." },
      { id: 'it.signore', l2: 'il signore', l1: 'the gentleman; Mr', pos: 'n', gender: 'm', alt1: ['the man (polite)', 'sir'], note: 'Before a name it loses the final -e: il signor Rossi. Il signore is also how staff refer to a male customer.' },
      { id: 'it.signora', l2: 'la signora', l1: 'the lady; Mrs; madam', pos: 'n', gender: 'f', note: 'Used for any adult woman; signorina (Miss) is now avoided for adults.' },
      { id: 'it.anno', l2: "l'anno", l1: 'the year', pos: 'n', gender: 'm', note: 'Quanti anni hai? Ho venti anni. Pronounce the double n: anno, not ano.' },
      { id: 'it.quanto', l2: 'quanto', l1: 'how much; how many', pos: 'adj', forms: { 'm sg': 'quanto', 'f sg': 'quanta', 'm pl': 'quanti', 'f pl': 'quante' }, note: 'Agrees with the noun: quanti anni, quante persone. Quanto costa? = How much does it cost?' },
      { id: 'it.chi', l2: 'chi', l1: 'who', pos: 'pron', note: 'Only for people. Chi è? = Who is it?' },
      { id: 'it.ma', l2: 'ma', l1: 'but', pos: 'conj' },
      { id: 'it.molto', l2: 'molto', l1: 'very; a lot; much', pos: 'adv', forms: { 'adverb (invariable)': 'molto', 'm sg': 'molto', 'f sg': 'molta', 'm pl': 'molti', 'f pl': 'molte' }, note: 'Invariable as an adverb (molto bene, molto bella); agrees as an adjective (molti amici, molta gente).' },
      { id: 'it.anche', l2: 'anche', l1: 'also; too', pos: 'adv', note: "Goes before the word it refers to: anche io (anch'io) = me too." },
      { id: 'it.inglese', l2: 'inglese', l1: 'English', pos: 'adj', forms: { 'sg': 'inglese', 'pl': 'inglesi' }, note: "Also the language: parlo inglese. Americans are americani, Brits often just inglesi in casual speech." }
    ],
    sentences: [
      { id: 'it.a1.02.s01', l2: 'Quanti anni hai?', l1: 'How old are you?', alt1: ['How many years do you have?'], words: ['it.quanto', 'it.anno', 'it.avere'], gap: 'hai', gapHint: 'avere, tu', grammar: 'it.g.avere' },
      { id: 'it.a1.02.s02', l2: "Ho trent'anni e mia sorella ha ventisei anni.", l1: 'I am thirty and my sister is twenty-six.', alt1: ["I'm thirty and my sister is twenty-six years old."], words: ['it.avere', 'it.anno', 'it.sorella'], gap: 'Ho', gapHint: 'avere, io', grammar: 'it.g.avere' },
      { id: 'it.a1.02.s03', l2: 'Hai fratelli?', l1: 'Do you have brothers or sisters?', alt1: ['Do you have any siblings?'], words: ['it.avere', 'it.fratello'], gap: 'fratelli', gapHint: 'plural of fratello' },
      { id: 'it.a1.02.s04', l2: 'Sì, ho un fratello e una sorella.', l1: 'Yes, I have a brother and a sister.', alt1: ['Yes, I have one brother and one sister.'], words: ['it.avere', 'it.fratello', 'it.sorella'], gap: 'una', gapHint: 'indefinite article, feminine', grammar: 'it.g.articoli' },
      { id: 'it.a1.02.s05', l2: 'Chi è quella signora?', l1: 'Who is that lady?', alt1: ['Who is that woman?'], words: ['it.chi', 'it.signora', 'it.essere'], gap: 'Chi' },
      { id: 'it.a1.02.s06', l2: 'È la madre di Marco.', l1: "She is Marco's mother.", alt1: ['It is the mother of Marco.'], words: ['it.madre', 'it.essere'], gap: 'la', gapHint: 'definite article, feminine', grammar: 'it.g.articoli' },
      { id: 'it.a1.02.s07', l2: 'Il padre di Giulia è un uomo molto gentile.', l1: "Giulia's father is a very kind man.", alt1: ["Giulia's father is a very nice man."], words: ['it.padre', 'it.uomo', 'it.molto'], gap: 'un', gapHint: 'indefinite article, masculine', grammar: 'it.g.articoli' },
      { id: 'it.a1.02.s08', l2: 'La mia famiglia è grande: abbiamo cinque figli.', l1: 'My family is big: we have five children.', alt1: ['My family is large; we have five kids.'], words: ['it.famiglia', 'it.avere', 'it.figlio'], gap: 'abbiamo', gapHint: 'avere, noi', grammar: 'it.g.avere' },
      { id: 'it.a1.02.s09', l2: "Gli amici di mio fratello sono tutti inglesi.", l1: "My brother's friends are all English.", alt1: ["All of my brother's friends are English."], words: ['it.amico', 'it.fratello', 'it.inglese'], gap: 'Gli', gapHint: 'plural article before a vowel', grammar: 'it.g.articoli' },
      { id: 'it.a1.02.s10', l2: 'Il bambino ha due anni e non parla ancora.', l1: "The child is two and doesn't talk yet.", alt1: ['The little boy is two years old and does not speak yet.'], words: ['it.bambino', 'it.avere', 'it.anno'], gap: 'ha', gapHint: 'avere, lui', grammar: 'it.g.avere' },
      { id: 'it.a1.02.s11', l2: 'Anche tu sei di Torino?', l1: 'Are you from Turin too?', alt1: ['You are from Turin as well?'], words: ['it.anche', 'it.essere'], gap: 'Anche' },
      { id: 'it.a1.02.s12', l2: 'Non sono italiano, ma parlo un po\' italiano.', l1: "I'm not Italian, but I speak a little Italian.", words: ['it.non', 'it.ma', 'it.italiano'], gap: 'ma' },
      { id: 'it.a1.02.s13', l2: 'Questa è la mia ragazza, Elena.', l1: 'This is my girlfriend, Elena.', alt1: ['This is Elena, my girlfriend.'], words: ['it.ragazza', 'it.essere'], gap: 'ragazza' },
      { id: 'it.a1.02.s14', l2: 'I ragazzi hanno diciotto anni.', l1: 'The boys are eighteen.', alt1: ['The kids are eighteen years old.'], words: ['it.ragazzo', 'it.avere', 'it.anno'], gap: 'hanno', gapHint: 'avere, loro', grammar: 'it.g.avere' },
      { id: 'it.a1.02.s15', l2: 'Buongiorno, signor Bianchi, come sta?', l1: 'Good morning, Mr Bianchi, how are you?', alt1: ['Good morning, Mr Bianchi, how are you doing?'], words: ['it.signore', 'it.stare', 'it.buongiorno'], gap: 'signor', gapHint: 'signore before a surname' },
      { id: 'it.a1.02.s16', l2: 'Le donne della mia famiglia sono molto forti.', l1: 'The women in my family are very strong.', alt1: ['The women of my family are very strong.'], words: ['it.donna', 'it.famiglia', 'it.molto'], gap: 'Le', gapHint: 'plural article, feminine', grammar: 'it.g.articoli' },
      { id: 'it.a1.02.s17', l2: 'Quante persone ci sono? Siamo in dieci.', l1: 'How many people are there? There are ten of us.', alt1: ['How many people are there? We are ten.'], words: ['it.quanto', 'it.essere'], gap: 'Quante', gapHint: 'quanto, feminine plural' },
      { id: 'it.a1.02.s18', l2: 'Avete figli? No, non abbiamo figli.', l1: "Do you have children? No, we don't have children.", alt1: ['Do you have any children? No, we have no children.'], words: ['it.avere', 'it.figlio', 'it.non'], gap: 'Avete', gapHint: 'avere, voi', grammar: 'it.g.avere' }
    ],
    dialogue: [
      { who: 'Luca', l2: 'Chi è quel ragazzo con tua sorella?', l1: 'Who is that boy with your sister?' },
      { who: 'Anna', l2: 'È il suo ragazzo, si chiama Davide.', l1: 'He is her boyfriend, his name is Davide.' },
      { who: 'Luca', l2: 'Quanti anni ha?', l1: 'How old is he?' },
      { who: 'Anna', l2: "Ha ventisette anni, come mia sorella.", l1: 'He is twenty-seven, like my sister.' },
      { who: 'Luca', l2: 'È italiano?', l1: 'Is he Italian?' },
      { who: 'Anna', l2: 'No, è inglese, ma la madre è di Palermo.', l1: 'No, he is English, but his mother is from Palermo.' },
      { who: 'Luca', l2: 'E tu hai un ragazzo?', l1: 'And do you have a boyfriend?' },
      { who: 'Anna', l2: 'Io? No, non ho tempo!', l1: 'Me? No, I have no time!' }
    ]
  },
  {
    id: 'it.a1.03',
    level: 'A1',
    title: 'Al bar',
    intro: 'Ordering at the bar and the restaurant, and the present tense of regular verbs in -are, -ere and -ire. The Italian bar is where the day starts: a caffè standing at the counter, a cornetto, and the conto at the cassa.',
    grammar: [
      {
        id: 'it.g.presente-regolare',
        title: 'The present tense of regular verbs',
        body: 'Three conjugations, recognised by the infinitive ending.\n\n| | parlare (-are) | prendere (-ere) | dormire (-ire) |\n|---|---|---|---|\n| io | parlo | prendo | dormo |\n| tu | parli | prendi | dormi |\n| lui/lei/Lei | parla | prende | dorme |\n| noi | parliamo | prendiamo | dormiamo |\n| voi | parlate | prendete | dormite |\n| loro | parlano | prendono | dormono |\n\nThe io, tu and noi endings are the same in all three groups. Stress falls on the stem in the loro form: **PARlano**, **PRENdono**. Verbs in **-care/-gare** add an **h** before i: *paghi, paghiamo, cerchi*. Verbs in **-iare** do not double the i: *mangi, mangiamo*.\n\nThe present also expresses the near future: **Domani mangio con Luca** = Tomorrow I am eating with Luca.'
      },
      {
        id: 'it.g.plurale',
        title: 'Plurals of nouns',
        body: '| singular | plural | example |\n|---|---|---|\n| -o | -i | il panino, i panini |\n| -a | -e | la pizza, le pizze |\n| -e | -i | il cameriere, i camerieri; la stazione, le stazioni |\n| -ca / -ga | -che / -ghe | l\'amica, le amiche |\n| accented vowel or consonant | unchanged | il caffè, i caffè; il bar, i bar |\n\nMasculine nouns in **-co/-go** usually take **-chi/-ghi** (*il tedesco, i tedeschi*) but many common ones take **-ci**: *l\'amico, gli amici; il medico, i medici*.\n\n> **Vorrei** (I would like) is the polite way to order: *Vorrei un caffè e un cornetto.* Equally common: *Un caffè, per favore* or *Mi dà un caffè?*'
      }
    ],
    items: [
      { id: 'it.caffe', l2: 'il caffè', l1: 'the coffee; the espresso', pos: 'n', gender: 'm', note: 'Un caffè means an espresso. Caffè macchiato has a dash of milk; caffè lungo is longer; a cappuccino after lunch marks you as a tourist.' },
      { id: 'it.cappuccino', l2: 'il cappuccino', l1: 'the cappuccino', pos: 'n', gender: 'm' },
      { id: 'it.acqua', l2: "l'acqua", l1: 'the water', pos: 'n', gender: 'f', note: 'Acqua naturale (still) or frizzante / gassata (sparkling).' },
      { id: 'it.vino', l2: 'il vino', l1: 'the wine', pos: 'n', gender: 'm', note: 'Vino rosso, vino bianco; un bicchiere di vino = a glass of wine.' },
      { id: 'it.birra', l2: 'la birra', l1: 'the beer', pos: 'n', gender: 'f', note: 'Una birra media = a 40cl draught; una piccola = 20cl.' },
      { id: 'it.pane', l2: 'il pane', l1: 'the bread', pos: 'n', gender: 'm' },
      { id: 'it.cornetto', l2: 'il cornetto', l1: 'the croissant', pos: 'n', gender: 'm', note: 'In the north often called brioche. Cornetto vuoto, alla crema, alla marmellata.' },
      { id: 'it.panino', l2: 'il panino', l1: 'the sandwich; the bread roll', pos: 'n', gender: 'm', note: 'Panino is the singular; the English plural "paninis" does not exist.' },
      { id: 'it.conto', l2: 'il conto', l1: 'the bill (in a restaurant)', pos: 'n', gender: 'm', alt1: ['the check'], note: 'Il conto, per favore. At a bar you usually pay at la cassa first and show the receipt (lo scontrino).' },
      { id: 'it.bar', l2: 'il bar', l1: 'the bar; the café', pos: 'n', gender: 'm', note: 'An Italian bar sells coffee, pastries and sandwiches, not only alcohol. Plural: i bar.' },
      { id: 'it.ristorante', l2: 'il ristorante', l1: 'the restaurant', pos: 'n', gender: 'm', note: 'Trattoria and osteria are simpler, more traditional places.' },
      { id: 'it.pizza', l2: 'la pizza', l1: 'the pizza', pos: 'n', gender: 'f' },
      { id: 'it.mangiare', l2: 'mangiare', l1: 'to eat', pos: 'v', forms: { 'io': 'mangio', 'tu': 'mangi', 'lui/lei/Lei': 'mangia', 'noi': 'mangiamo', 'voi': 'mangiate', 'loro': 'mangiano' }, formsTitle: 'presente' },
      { id: 'it.bere', l2: 'bere', l1: 'to drink', pos: 'v', forms: { 'io': 'bevo', 'tu': 'bevi', 'lui/lei/Lei': 'beve', 'noi': 'beviamo', 'voi': 'bevete', 'loro': 'bevono' }, formsTitle: 'presente', note: 'Irregular: the stem is bev-. Participle bevuto.' },
      { id: 'it.prendere', l2: 'prendere', l1: 'to take; to have (food or drink)', pos: 'v', forms: { 'io': 'prendo', 'tu': 'prendi', 'lui/lei/Lei': 'prende', 'noi': 'prendiamo', 'voi': 'prendete', 'loro': 'prendono' }, formsTitle: 'presente', note: 'Cosa prendi? = What are you having? Prendo un caffè. Also prendere il treno.' },
      { id: 'it.vorrei', l2: 'vorrei', l1: 'I would like', pos: 'phrase', note: 'Conditional of volere; the polite way to order or ask. Vorrei un tavolo per due.' },
      { id: 'it.tavolo', l2: 'il tavolo', l1: 'the table', pos: 'n', gender: 'm', note: 'Il tavolo is the piece of furniture; la tavola is the table laid for a meal (a tavola! = dinner is ready).' },
      { id: 'it.buono', l2: 'buono', l1: 'good; tasty', pos: 'adj', forms: { 'm sg': 'buono', 'f sg': 'buona', 'm pl': 'buoni', 'f pl': 'buone' }, note: 'Before a noun behaves like un: un buon caffè, una buona pizza. Buono! = delicious.' },
      { id: 'it.parlare', l2: 'parlare', l1: 'to speak; to talk', pos: 'v', forms: { 'io': 'parlo', 'tu': 'parli', 'lui/lei/Lei': 'parla', 'noi': 'parliamo', 'voi': 'parlate', 'loro': 'parlano' }, formsTitle: 'presente', note: 'Parlare italiano / parlare con qualcuno / parlare di qualcosa.' },
      { id: 'it.lavorare', l2: 'lavorare', l1: 'to work', pos: 'v', forms: { 'io': 'lavoro', 'tu': 'lavori', 'lui/lei/Lei': 'lavora', 'noi': 'lavoriamo', 'voi': 'lavorate', 'loro': 'lavorano' }, formsTitle: 'presente' },
      { id: 'it.cameriere', l2: 'il cameriere', l1: 'the waiter', pos: 'n', gender: 'm', note: 'la cameriera = waitress. To call one, say scusi! not cameriere!' },
      { id: 'it.quanto-costa', l2: 'quanto costa', l1: 'how much does it cost', pos: 'phrase', alt1: ['how much is it'], note: 'Plural: quanto costano. Also: quant\'è? = how much is it (the total)?' }
    ],
    sentences: [
      { id: 'it.a1.03.s01', l2: 'Vorrei un caffè e un cornetto, per favore.', l1: 'I would like a coffee and a croissant, please.', alt1: ["I'd like an espresso and a croissant, please."], words: ['it.vorrei', 'it.caffe', 'it.cornetto', 'it.per-favore'], gap: 'Vorrei' },
      { id: 'it.a1.03.s02', l2: 'Cosa prendi? Io prendo un cappuccino.', l1: 'What are you having? I am having a cappuccino.', alt1: ["What will you have? I'll have a cappuccino."], words: ['it.prendere', 'it.cappuccino'], gap: 'prendi', gapHint: 'prendere, tu', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s03', l2: "Un'acqua naturale e una birra media, grazie.", l1: 'A still water and a medium beer, thanks.', alt1: ['One still water and one medium beer, thank you.'], words: ['it.acqua', 'it.birra', 'it.grazie'], gap: "Un'", gapHint: 'indefinite article before a feminine vowel' },
      { id: 'it.a1.03.s04', l2: 'Il conto, per favore.', l1: 'The bill, please.', alt1: ['Can we have the bill, please?'], words: ['it.conto', 'it.per-favore'], gap: 'conto' },
      { id: 'it.a1.03.s05', l2: 'Quanto costa un panino?', l1: 'How much is a sandwich?', alt1: ['How much does a sandwich cost?'], words: ['it.quanto-costa', 'it.panino'], gap: 'costa' },
      { id: 'it.a1.03.s06', l2: 'Mangiamo una pizza stasera?', l1: 'Shall we have a pizza tonight?', alt1: ['Shall we eat a pizza this evening?'], words: ['it.mangiare', 'it.pizza'], gap: 'Mangiamo', gapHint: 'mangiare, noi', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s07', l2: 'Gli italiani bevono il caffè in piedi, al bar.', l1: 'Italians drink their coffee standing up, at the bar.', alt1: ['Italians drink coffee standing at the bar.'], words: ['it.bere', 'it.caffe', 'it.bar'], gap: 'bevono', gapHint: 'bere, loro', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s08', l2: 'Non bevo vino, prendo solo acqua.', l1: "I don't drink wine, I'll just have water.", alt1: ['I do not drink wine, I only take water.'], words: ['it.bere', 'it.vino', 'it.acqua'], gap: 'bevo', gapHint: 'bere, io' },
      { id: 'it.a1.03.s09', l2: 'Un tavolo per due, per favore.', l1: 'A table for two, please.', alt1: ['A table for two people, please.'], words: ['it.tavolo', 'it.per-favore'], gap: 'tavolo' },
      { id: 'it.a1.03.s10', l2: 'Questo pane è molto buono!', l1: 'This bread is very good!', alt1: ['This bread is really tasty!'], words: ['it.pane', 'it.buono', 'it.molto'], gap: 'buono', gapHint: 'buono, masculine singular' },
      { id: 'it.a1.03.s11', l2: 'Parli inglese? Sì, parlo inglese e un po\' di francese.', l1: 'Do you speak English? Yes, I speak English and a little French.', words: ['it.parlare', 'it.inglese'], gap: 'Parli', gapHint: 'parlare, tu', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s12', l2: 'Dove lavori? Lavoro in un ristorante.', l1: 'Where do you work? I work in a restaurant.', alt1: ['Where do you work? I work at a restaurant.'], words: ['it.lavorare', 'it.ristorante'], gap: 'Lavoro', gapHint: 'lavorare, io', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s13', l2: 'Il cameriere porta due caffè e il conto.', l1: 'The waiter brings two coffees and the bill.', alt1: ['The waiter brings two coffees and the check.'], words: ['it.cameriere', 'it.caffe', 'it.conto'], gap: 'caffè', gapHint: 'plural of caffè', grammar: 'it.g.plurale' },
      { id: 'it.a1.03.s14', l2: 'Le pizze qui sono buone ma care.', l1: 'The pizzas here are good but expensive.', alt1: ['The pizzas here are good but pricey.'], words: ['it.pizza', 'it.buono', 'it.ma'], gap: 'pizze', gapHint: 'plural of pizza', grammar: 'it.g.plurale' },
      { id: 'it.a1.03.s15', l2: 'A pranzo mangio sempre un panino al bar.', l1: 'At lunch I always eat a sandwich at the bar.', alt1: ['For lunch I always have a sandwich at the bar.'], words: ['it.mangiare', 'it.panino', 'it.bar'], gap: 'mangio', gapHint: 'mangiare, io' },
      { id: 'it.a1.03.s16', l2: 'Scusi, un altro cappuccino, per favore.', l1: 'Excuse me, another cappuccino, please.', alt1: ['Excuse me, one more cappuccino, please.'], words: ['it.scusi', 'it.cappuccino'], gap: 'Scusi' },
      { id: 'it.a1.03.s17', l2: 'Voi prendete il vino rosso o il bianco?', l1: 'Are you having the red wine or the white?', alt1: ['Will you take the red wine or the white?'], words: ['it.prendere', 'it.vino'], gap: 'prendete', gapHint: 'prendere, voi', grammar: 'it.g.presente-regolare' },
      { id: 'it.a1.03.s18', l2: 'Lavoriamo in un bar vicino alla stazione.', l1: 'We work in a café near the station.', alt1: ['We work in a bar near the station.'], words: ['it.lavorare', 'it.bar'], gap: 'Lavoriamo', gapHint: 'lavorare, noi' }
    ],
    dialogue: [
      { who: 'Barista', l2: 'Buongiorno, prego?', l1: 'Good morning, what can I get you?' },
      { who: 'Cliente', l2: 'Buongiorno. Un caffè e un cornetto alla crema, per favore.', l1: 'Good morning. An espresso and a custard croissant, please.' },
      { who: 'Barista', l2: 'Il caffè normale o macchiato?', l1: 'Normal espresso or with a dash of milk?' },
      { who: 'Cliente', l2: 'Macchiato, grazie. E un bicchiere d\'acqua.', l1: 'With milk, thanks. And a glass of water.' },
      { who: 'Barista', l2: 'Naturale o frizzante?', l1: 'Still or sparkling?' },
      { who: 'Cliente', l2: 'Naturale. Quant\'è?', l1: 'Still. How much is it?' },
      { who: 'Barista', l2: 'Due e cinquanta. Paga alla cassa, grazie.', l1: 'Two fifty. Pay at the till, thanks.' }
    ]
  },
  {
    id: 'it.a1.04',
    level: 'A1',
    title: 'In città',
    intro: "Finding your way: c'è and ci sono, simple prepositions, and the three most useful irregular verbs, andare, venire and fare. Italian towns are built around the piazza, and directions start from there.",
    grammar: [
      {
        id: 'it.g.ce-ci-sono',
        title: "c'è and ci sono",
        body: "**C'è** = there is, **ci sono** = there are. The question is the same with rising intonation; the negative puts **non** first.\n\n- *C'è una farmacia qui vicino?* Is there a chemist near here?\n- *Ci sono due treni per Firenze.* There are two trains to Florence.\n- *Non c'è nessuno.* There is nobody.\n\nUse **c'è** to say that something exists or is present, **è** to say where a known thing is: *C'è un museo in piazza. Il museo è in piazza.*"
      },
      {
        id: 'it.g.preposizioni-semplici',
        title: 'Simple prepositions',
        body: '| | meaning | example |\n|---|---|---|\n| a | to, at, in (cities) | vado a Roma, sono a casa |\n| in | in, to (countries, regions, streets) | vivo in Italia, in via Verdi |\n| di | of, from (origin) | il libro di Anna, sono di Bari |\n| da | from, at someone\'s place | vengo da Milano, vado da Marco |\n| con | with | con te |\n| per | for, to (destination), through | un treno per Napoli |\n| su | on | sul tavolo |\n| tra / fra | between, in (time) | tra cinque minuti |\n\n**a** with cities, **in** with countries and regions: *a Venezia, in Veneto, in Italia*. Means of transport: **in treno, in macchina, in autobus, a piedi**.'
      },
      {
        id: 'it.g.andare-venire-fare',
        title: 'andare, venire, fare',
        body: '| | andare (to go) | venire (to come) | fare (to do, make) |\n|---|---|---|---|\n| io | vado | vengo | faccio |\n| tu | vai | vieni | fai |\n| lui/lei/Lei | va | viene | fa |\n| noi | andiamo | veniamo | facciamo |\n| voi | andate | venite | fate |\n| loro | vanno | vengono | fanno |\n\n**Fare** is everywhere: *fare colazione* (have breakfast), *fare la spesa* (do the food shopping), *fare una foto*, *fare una domanda*, *fa caldo* (it is hot). *Come va?* = How is it going?'
      }
    ],
    items: [
      { id: 'it.citta', l2: 'la città', l1: 'the city; the town', pos: 'n', gender: 'f', note: 'Invariable in the plural: le città. Final accent is obligatory.' },
      { id: 'it.strada', l2: 'la strada', l1: 'the road; the street', pos: 'n', gender: 'f', note: 'In addresses: via (via Roma 12), corso, viale, piazza.' },
      { id: 'it.piazza', l2: 'la piazza', l1: 'the square (in a town)', pos: 'n', gender: 'f', note: 'The social centre of every Italian town. Piazza del Duomo, Piazza Navona.' },
      { id: 'it.stazione', l2: 'la stazione', l1: 'the station', pos: 'n', gender: 'f', note: 'Nouns in -zione are always feminine. La stazione centrale.' },
      { id: 'it.treno', l2: 'il treno', l1: 'the train', pos: 'n', gender: 'm', note: 'Regionale (slow, cheap), Intercity, Frecciarossa (high speed). Il binario = the platform.' },
      { id: 'it.autobus', l2: "l'autobus", l1: 'the bus', pos: 'n', gender: 'm', note: 'Invariable: gli autobus. Tickets are bought beforehand at a tabaccheria and validated on board.' },
      { id: 'it.macchina', l2: 'la macchina', l1: 'the car', pos: 'n', gender: 'f', alt2: ["l'auto"], note: "Also any machine (macchina del caffè). L'automobile / l'auto is more formal." },
      { id: 'it.chiesa', l2: 'la chiesa', l1: 'the church', pos: 'n', gender: 'f', note: 'Il duomo is the main church of a city.' },
      { id: 'it.museo', l2: 'il museo', l1: 'the museum', pos: 'n', gender: 'm', note: 'Masculine despite ending in -eo: il museo, i musei.' },
      { id: 'it.negozio', l2: 'il negozio', l1: 'the shop', pos: 'n', gender: 'm', alt1: ['the store'], note: 'Plural i negozi (one i). Many shops still close for pranzo, roughly 13:00–16:00.' },
      { id: 'it.farmacia', l2: 'la farmacia', l1: 'the chemist; the pharmacy', pos: 'n', gender: 'f', note: 'Stress on the i: farmacìa. Look for the green cross.' },
      { id: 'it.dove', l2: 'dove', l1: 'where', pos: 'adv', note: "Dov'è? = Where is it? Dove sono? = Where are they?" },
      { id: 'it.qui', l2: 'qui', l1: 'here', pos: 'adv', alt2: ['qua'], note: 'Qui and qua are interchangeable; lì and là mean there.' },
      { id: 'it.a-destra', l2: 'a destra', l1: 'to the right; on the right', pos: 'phrase', note: 'Gira a destra = turn right. La destra is also the political right.' },
      { id: 'it.a-sinistra', l2: 'a sinistra', l1: 'to the left; on the left', pos: 'phrase' },
      { id: 'it.dritto', l2: 'dritto', l1: 'straight ahead', pos: 'adv', alt2: ['diritto'], note: 'Vai sempre dritto = keep going straight.' },
      { id: 'it.vicino', l2: 'vicino', l1: 'near; nearby', pos: 'adv', note: 'Vicino a + place: vicino alla stazione. Qui vicino = near here. As adjective it agrees: una città vicina.' },
      { id: 'it.lontano', l2: 'lontano', l1: 'far; far away', pos: 'adv', note: 'Lontano da + place. È lontano? = Is it far?' },
      { id: 'it.andare', l2: 'andare', l1: 'to go', pos: 'v', forms: { 'io': 'vado', 'tu': 'vai', 'lui/lei/Lei': 'va', 'noi': 'andiamo', 'voi': 'andate', 'loro': 'vanno' }, formsTitle: 'presente', note: 'Andare a + city, in + country, da + person. Andiamo! = Let\'s go!' },
      { id: 'it.venire', l2: 'venire', l1: 'to come', pos: 'v', forms: { 'io': 'vengo', 'tu': 'vieni', 'lui/lei/Lei': 'viene', 'noi': 'veniamo', 'voi': 'venite', 'loro': 'vengono' }, formsTitle: 'presente', note: 'Vieni con noi? = Are you coming with us? Vengo da Roma = I come from Rome.' },
      { id: 'it.fare', l2: 'fare', l1: 'to do; to make', pos: 'v', forms: { 'io': 'faccio', 'tu': 'fai', 'lui/lei/Lei': 'fa', 'noi': 'facciamo', 'voi': 'fate', 'loro': 'fanno' }, formsTitle: 'presente', note: 'Che lavoro fai? = What do you do for a living? Non fa niente = it does not matter.' },
      { id: 'it.ce', l2: "c'è", l1: 'there is', pos: 'phrase', alt1: ['is there'], note: 'Plural ci sono. Negative non c\'è.' }
    ],
    sentences: [
      { id: 'it.a1.04.s01', l2: "Scusi, dov'è la stazione?", l1: 'Excuse me, where is the station?', alt1: ["Excuse me, where's the station?"], words: ['it.scusi', 'it.dove', 'it.stazione'], gap: "dov'è", gapHint: 'dove + è' },
      { id: 'it.a1.04.s02', l2: 'Vai dritto e poi a sinistra.', l1: 'Go straight ahead and then turn left.', alt1: ['Go straight on and then left.'], words: ['it.andare', 'it.dritto', 'it.a-sinistra'], gap: 'dritto' },
      { id: 'it.a1.04.s03', l2: "C'è una farmacia qui vicino?", l1: 'Is there a chemist near here?', alt1: ['Is there a pharmacy nearby?'], words: ['it.ce', 'it.farmacia', 'it.qui', 'it.vicino'], gap: "C'è", grammar: 'it.g.ce-ci-sono' },
      { id: 'it.a1.04.s04', l2: 'Sì, è in piazza, a destra della chiesa.', l1: 'Yes, it is in the square, to the right of the church.', alt1: ["Yes, it's in the square, on the right of the church."], words: ['it.piazza', 'it.a-destra', 'it.chiesa'], gap: 'destra' },
      { id: 'it.a1.04.s05', l2: 'Il museo è lontano? No, dieci minuti a piedi.', l1: 'Is the museum far? No, ten minutes on foot.', alt1: ['Is the museum far away? No, a ten-minute walk.'], words: ['it.museo', 'it.lontano'], gap: 'lontano' },
      { id: 'it.a1.04.s06', l2: 'Ci sono due treni per Firenze questa mattina.', l1: 'There are two trains to Florence this morning.', alt1: ['There are two trains for Florence this morning.'], words: ['it.ce', 'it.treno'], gap: 'Ci sono', gapHint: "plural of c'è", grammar: 'it.g.ce-ci-sono' },
      { id: 'it.a1.04.s07', l2: 'Vado a Milano in treno, non in macchina.', l1: 'I am going to Milan by train, not by car.', alt1: ["I'm going to Milan by train, not by car."], words: ['it.andare', 'it.treno', 'it.macchina'], gap: 'Vado', gapHint: 'andare, io', grammar: 'it.g.andare-venire-fare' },
      { id: 'it.a1.04.s08', l2: "L'autobus per il centro parte dalla stazione.", l1: 'The bus to the centre leaves from the station.', alt1: ['The bus for the city centre departs from the station.'], words: ['it.autobus', 'it.stazione'], gap: 'per', gapHint: 'preposition: destination', grammar: 'it.g.preposizioni-semplici' },
      { id: 'it.a1.04.s09', l2: 'Vieni con noi in città stasera?', l1: 'Are you coming into town with us tonight?', alt1: ['Are you coming to town with us this evening?'], words: ['it.venire', 'it.citta'], gap: 'Vieni', gapHint: 'venire, tu', grammar: 'it.g.andare-venire-fare' },
      { id: 'it.a1.04.s10', l2: 'Che lavoro fai? Lavoro in un negozio di scarpe.', l1: 'What do you do for a living? I work in a shoe shop.', alt1: ['What is your job? I work in a shoe store.'], words: ['it.fare', 'it.lavorare', 'it.negozio'], gap: 'fai', gapHint: 'fare, tu', grammar: 'it.g.andare-venire-fare' },
      { id: 'it.a1.04.s11', l2: 'I negozi in questa strada sono tutti chiusi.', l1: 'The shops on this street are all closed.', alt1: ['The shops in this street are all shut.'], words: ['it.negozio', 'it.strada'], gap: 'negozi', gapHint: 'plural of negozio' },
      { id: 'it.a1.04.s12', l2: 'Dove andate domenica? Andiamo al mare.', l1: 'Where are you going on Sunday? We are going to the seaside.', alt1: ["Where are you going on Sunday? We're going to the beach."], words: ['it.dove', 'it.andare'], gap: 'andate', gapHint: 'andare, voi' },
      { id: 'it.a1.04.s13', l2: 'Vengo da Bologna, ma vivo a Roma.', l1: 'I come from Bologna, but I live in Rome.', alt1: ["I'm from Bologna, but I live in Rome."], words: ['it.venire', 'it.ma'], gap: 'da', gapHint: 'preposition: from', grammar: 'it.g.preposizioni-semplici' },
      { id: 'it.a1.04.s14', l2: 'La chiesa è qui, vicino al museo.', l1: 'The church is here, near the museum.', alt1: ['The church is here, next to the museum.'], words: ['it.chiesa', 'it.qui', 'it.vicino', 'it.museo'], gap: 'vicino' },
      { id: 'it.a1.04.s15', l2: 'Facciamo una foto in piazza!', l1: "Let's take a photo in the square!", alt1: ["Let's take a picture in the square!"], words: ['it.fare', 'it.piazza'], gap: 'Facciamo', gapHint: 'fare, noi', grammar: 'it.g.andare-venire-fare' },
      { id: 'it.a1.04.s16', l2: 'Non c\'è un autobus a quest\'ora.', l1: 'There is no bus at this hour.', alt1: ["There isn't a bus at this time."], words: ['it.ce', 'it.autobus', 'it.non'], gap: "c'è", grammar: 'it.g.ce-ci-sono' },
      { id: 'it.a1.04.s17', l2: 'I miei amici vengono a Napoli in macchina.', l1: 'My friends are coming to Naples by car.', alt1: ['My friends are driving to Naples.'], words: ['it.venire', 'it.macchina', 'it.amico'], gap: 'vengono', gapHint: 'venire, loro' },
      { id: 'it.a1.04.s18', l2: 'Che cosa fate stasera? Andiamo al ristorante.', l1: 'What are you doing tonight? We are going to the restaurant.', alt1: ["What are you doing this evening? We're going to a restaurant."], words: ['it.fare', 'it.andare', 'it.ristorante'], gap: 'fate', gapHint: 'fare, voi' }
    ]
  }
]);
SERMO.addUnits('it', [
  {
    id: 'it.a1.05',
    level: 'A1',
    title: 'La giornata',
    intro: 'Daily routine and time: reflexive verbs, the clock, the days of the week, and -ire verbs that take -isc-. The vocabulary of work, school and the working day.',
    grammar: [
      {
        id: 'it.g.riflessivi',
        title: 'Reflexive verbs',
        body: 'Many daily-routine verbs are reflexive: the infinitive ends in **-si** (*alzarsi, lavarsi, vestirsi, svegliarsi*). The pronoun goes before the conjugated verb.\n\n| | alzarsi (to get up) |\n|---|---|\n| io | mi alzo |\n| tu | ti alzi |\n| lui/lei/Lei | si alza |\n| noi | ci alziamo |\n| voi | vi alzate |\n| loro | si alzano |\n\n*A che ora ti alzi?* *Mi alzo alle sette.* With an infinitive the pronoun attaches to the end: *devo alzarmi presto*.'
      },
      {
        id: 'it.g.ora',
        title: 'Telling the time',
        body: '**Che ora è? / Che ore sono?** Both are correct.\n\n| | |\n|---|---|\n| È l\'una. | It is one o\'clock. |\n| Sono le due / le dieci. | It is two / ten. |\n| Sono le otto e mezza. | It is half past eight. |\n| Sono le nove e un quarto. | It is a quarter past nine. |\n| Sono le dieci meno un quarto. | It is a quarter to ten. |\n| È mezzogiorno / mezzanotte. | It is midday / midnight. |\n\n**A che ora?** *Alle otto* (at eight), *all\'una* (at one), *a mezzogiorno*. Timetables use the 24-hour clock: *il treno delle 17:30 (diciassette e trenta)*.\n\nDays: **lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica** (all masculine except domenica, small letters). *Il lunedì* = on Mondays; *lunedì* = this Monday.'
      },
      {
        id: 'it.g.verbi-isc',
        title: 'Verbs in -ire with -isc-',
        body: 'Many -ire verbs insert **-isc-** in all forms except noi and voi: **finire, capire, preferire, pulire, spedire, costruire**.\n\n| | finire | capire |\n|---|---|---|\n| io | finisco | capisco |\n| tu | finisci | capisci |\n| lui/lei/Lei | finisce | capisce |\n| noi | finiamo | capiamo |\n| voi | finite | capite |\n| loro | finiscono | capiscono |\n\n*Dormire, partire, aprire, sentire* do not take -isc-: *dormo, parto, apro, sento.*'
      }
    ],
    items: [
      { id: 'it.giorno', l2: 'il giorno', l1: 'the day', pos: 'n', gender: 'm', note: 'La giornata = the day as it unfolds: buona giornata! = have a nice day. Tutto il giorno = all day.' },
      { id: 'it.settimana', l2: 'la settimana', l1: 'the week', pos: 'n', gender: 'f', note: 'Il fine settimana / il weekend = the weekend.' },
      { id: 'it.oggi', l2: 'oggi', l1: 'today', pos: 'adv' },
      { id: 'it.domani', l2: 'domani', l1: 'tomorrow', pos: 'adv', note: 'Dopodomani = the day after tomorrow. A domani! = see you tomorrow.' },
      { id: 'it.ieri', l2: 'ieri', l1: 'yesterday', pos: 'adv', note: "L'altro ieri = the day before yesterday." },
      { id: 'it.mattina', l2: 'la mattina', l1: 'the morning', pos: 'n', gender: 'f', alt2: ['il mattino'], note: 'La mattina (adverbial) = in the morning(s). Stamattina = this morning.' },
      { id: 'it.sera', l2: 'la sera', l1: 'the evening', pos: 'n', gender: 'f', note: 'Stasera = this evening, tonight. Di sera = in the evening.' },
      { id: 'it.notte', l2: 'la notte', l1: 'the night', pos: 'n', gender: 'f', note: 'Buonanotte = good night (only when going to bed). Stanotte = tonight / last night.' },
      { id: 'it.ora', l2: "l'ora", l1: 'the hour; the time (of day)', pos: 'n', gender: 'f', note: 'Che ora è? = What time is it? Also ora = now (adverb).' },
      { id: 'it.alzarsi', l2: 'alzarsi', l1: 'to get up', pos: 'v', forms: { 'io': 'mi alzo', 'tu': 'ti alzi', 'lui/lei/Lei': 'si alza', 'noi': 'ci alziamo', 'voi': 'vi alzate', 'loro': 'si alzano' }, formsTitle: 'presente', note: 'Svegliarsi = to wake up; alzarsi = to get out of bed.' },
      { id: 'it.dormire', l2: 'dormire', l1: 'to sleep', pos: 'v', forms: { 'io': 'dormo', 'tu': 'dormi', 'lui/lei/Lei': 'dorme', 'noi': 'dormiamo', 'voi': 'dormite', 'loro': 'dormono' }, formsTitle: 'presente' },
      { id: 'it.finire', l2: 'finire', l1: 'to finish', pos: 'v', forms: { 'io': 'finisco', 'tu': 'finisci', 'lui/lei/Lei': 'finisce', 'noi': 'finiamo', 'voi': 'finite', 'loro': 'finiscono' }, formsTitle: 'presente', note: 'Finire di + infinitive: finisco di lavorare alle sei.' },
      { id: 'it.capire', l2: 'capire', l1: 'to understand', pos: 'v', forms: { 'io': 'capisco', 'tu': 'capisci', 'lui/lei/Lei': 'capisce', 'noi': 'capiamo', 'voi': 'capite', 'loro': 'capiscono' }, formsTitle: 'presente', note: 'Non capisco = I don\'t understand. Capito? = Got it? Ho capito = I see.' },
      { id: 'it.cominciare', l2: 'cominciare', l1: 'to begin; to start', pos: 'v', alt2: ['iniziare'], forms: { 'io': 'comincio', 'tu': 'cominci', 'lui/lei/Lei': 'comincia', 'noi': 'cominciamo', 'voi': 'cominciate', 'loro': 'cominciano' }, formsTitle: 'presente', note: 'Cominciare a + infinitive: comincio a lavorare alle nove.' },
      { id: 'it.lavoro', l2: 'il lavoro', l1: 'the work; the job', pos: 'n', gender: 'm', note: 'Che lavoro fai? = What is your job? Al lavoro = at work. Cerco lavoro = I am looking for a job.' },
      { id: 'it.scuola', l2: 'la scuola', l1: 'the school', pos: 'n', gender: 'f', note: 'A scuola (no article) = at / to school.' },
      { id: 'it.ufficio', l2: "l'ufficio", l1: 'the office', pos: 'n', gender: 'm', note: 'In ufficio = at the office. Ufficio postale = post office.' },
      { id: 'it.sempre', l2: 'sempre', l1: 'always', pos: 'adv' },
      { id: 'it.spesso', l2: 'spesso', l1: 'often', pos: 'adv' },
      { id: 'it.mai', l2: 'mai', l1: 'never; ever', pos: 'adv', note: 'Needs non before the verb: non dormo mai = I never sleep. In questions: sei mai stato a Roma? = have you ever been to Rome?' },
      { id: 'it.presto', l2: 'presto', l1: 'early; soon', pos: 'adv', note: 'A presto! = see you soon. Presto also = quickly (fai presto!).' },
      { id: 'it.tardi', l2: 'tardi', l1: 'late', pos: 'adv', note: 'È tardi = it is late. Faccio tardi = I am running late. In ritardo = late (for an appointment).' }
    ],
    sentences: [
      { id: 'it.a1.05.s01', l2: 'A che ora ti alzi la mattina?', l1: 'What time do you get up in the morning?', alt1: ['At what time do you get up in the morning?'], words: ['it.ora', 'it.alzarsi', 'it.mattina'], gap: 'alzi', gapHint: 'alzarsi, tu', grammar: 'it.g.riflessivi' },
      { id: 'it.a1.05.s02', l2: 'Mi alzo alle sette e faccio colazione al bar.', l1: 'I get up at seven and have breakfast at the bar.', alt1: ["I get up at seven o'clock and have breakfast at the café."], words: ['it.alzarsi', 'it.fare', 'it.bar'], gap: 'Mi alzo', gapHint: 'alzarsi, io', grammar: 'it.g.riflessivi' },
      { id: 'it.a1.05.s03', l2: 'Che ore sono? Sono le dieci e mezza.', l1: 'What time is it? It is half past ten.', alt1: ["What's the time? It's ten thirty."], words: ['it.ora', 'it.essere'], gap: 'Sono le', gapHint: 'plural hours', grammar: 'it.g.ora' },
      { id: 'it.a1.05.s04', l2: "È l'una, andiamo a pranzo?", l1: "It's one o'clock, shall we go to lunch?", alt1: ["It's one o'clock, shall we go and have lunch?"], words: ['it.essere', 'it.andare'], gap: "l'una", gapHint: 'one o\'clock is singular', grammar: 'it.g.ora' },
      { id: 'it.a1.05.s05', l2: 'Comincio a lavorare alle nove e finisco alle sei.', l1: 'I start work at nine and finish at six.', alt1: ['I begin working at nine and I finish at six.'], words: ['it.cominciare', 'it.lavorare', 'it.finire'], gap: 'finisco', gapHint: 'finire, io', grammar: 'it.g.verbi-isc' },
      { id: 'it.a1.05.s06', l2: 'Scusi, non capisco. Può ripetere?', l1: "Sorry, I don't understand. Can you repeat?", alt1: ["Excuse me, I don't understand. Could you repeat that?"], words: ['it.scusi', 'it.capire', 'it.non'], gap: 'capisco', gapHint: 'capire, io', grammar: 'it.g.verbi-isc' },
      { id: 'it.a1.05.s07', l2: 'I bambini finiscono la scuola alle quattro.', l1: 'The children finish school at four.', alt1: ["The children finish school at four o'clock."], words: ['it.bambino', 'it.finire', 'it.scuola'], gap: 'finiscono', gapHint: 'finire, loro', grammar: 'it.g.verbi-isc' },
      { id: 'it.a1.05.s08', l2: 'Oggi lavoro in ufficio, domani lavoro da casa.', l1: 'Today I am working at the office, tomorrow I am working from home.', alt1: ['Today I work in the office, tomorrow I work from home.'], words: ['it.oggi', 'it.ufficio', 'it.domani', 'it.lavorare'], gap: 'domani' },
      { id: 'it.a1.05.s09', l2: 'Dormo sempre poco la notte.', l1: 'I always sleep little at night.', alt1: ["I never sleep much at night."], words: ['it.dormire', 'it.sempre', 'it.notte'], gap: 'Dormo', gapHint: 'dormire, io (no -isc-)' },
      { id: 'it.a1.05.s10', l2: 'Non vado mai a letto tardi durante la settimana.', l1: 'I never go to bed late during the week.', alt1: ['I never go to bed late on weekdays.'], words: ['it.mai', 'it.tardi', 'it.settimana', 'it.andare'], gap: 'mai' },
      { id: 'it.a1.05.s11', l2: 'Ieri sera ho finito di lavorare molto tardi.', l1: 'Last night I finished work very late.', alt1: ['Yesterday evening I finished working very late.'], words: ['it.ieri', 'it.sera', 'it.finire', 'it.tardi'], gap: 'Ieri' },
      { id: 'it.a1.05.s12', l2: 'Il lunedì mi alzo presto e vado in piscina.', l1: 'On Mondays I get up early and go to the pool.', alt1: ['On Mondays I get up early and go swimming.'], words: ['it.alzarsi', 'it.presto', 'it.andare'], gap: 'presto' },
      { id: 'it.a1.05.s13', l2: 'Che lavoro fai? Lavoro in una scuola, sono insegnante.', l1: 'What do you do? I work in a school, I am a teacher.', alt1: ["What is your job? I work at a school, I'm a teacher."], words: ['it.lavoro', 'it.scuola', 'it.lavorare'], gap: 'lavoro', gapHint: 'the noun' },
      { id: 'it.a1.05.s14', l2: 'Spesso la sera mangiamo alle nove.', l1: 'In the evening we often eat at nine.', alt1: ['We often have dinner at nine in the evening.'], words: ['it.spesso', 'it.sera', 'it.mangiare'], gap: 'Spesso' },
      { id: 'it.a1.05.s15', l2: 'A che ora comincia il film? Alle otto e un quarto.', l1: 'What time does the film start? At a quarter past eight.', alt1: ['What time does the movie start? At eight fifteen.'], words: ['it.ora', 'it.cominciare'], gap: 'comincia', gapHint: 'cominciare, lui', grammar: 'it.g.ora' },
      { id: 'it.a1.05.s16', l2: 'Capite quando parlo veloce?', l1: 'Do you understand when I speak fast?', alt1: ['Do you (all) understand when I talk quickly?'], words: ['it.capire', 'it.parlare'], gap: 'Capite', gapHint: 'capire, voi (no -isc-)', grammar: 'it.g.verbi-isc' },
      { id: 'it.a1.05.s17', l2: 'Buona giornata e a domani!', l1: 'Have a good day and see you tomorrow!', alt1: ['Have a nice day and see you tomorrow!'], words: ['it.giorno', 'it.domani'], gap: 'giornata', gapHint: 'the day as it unfolds' },
      { id: 'it.a1.05.s18', l2: 'A che ora vi alzate la domenica?', l1: 'What time do you get up on Sundays?', alt1: ['At what time do you (plural) get up on Sundays?'], words: ['it.alzarsi', 'it.ora'], gap: 'vi alzate', gapHint: 'alzarsi, voi', grammar: 'it.g.riflessivi' }
    ],
    dialogue: [
      { who: 'Chiara', l2: 'A che ora ti alzi di solito?', l1: 'What time do you usually get up?' },
      { who: 'Tom', l2: 'Alle sei e mezza. Comincio a lavorare alle otto.', l1: 'At half past six. I start work at eight.' },
      { who: 'Chiara', l2: 'Così presto! E a che ora finisci?', l1: 'So early! And what time do you finish?' },
      { who: 'Tom', l2: 'Alle cinque. Poi vado in palestra o a casa.', l1: 'At five. Then I go to the gym or home.' },
      { who: 'Chiara', l2: 'Io invece lavoro la sera, in un ristorante.', l1: 'I, on the other hand, work in the evening, in a restaurant.' },
      { who: 'Tom', l2: 'E quando dormi?', l1: 'And when do you sleep?' },
      { who: 'Chiara', l2: 'La mattina! Non mi alzo mai prima delle undici.', l1: 'In the morning! I never get up before eleven.' }
    ]
  },
  {
    id: 'it.a1.06',
    level: 'A1',
    title: 'La casa',
    intro: 'The home and its rooms, possessives, the prepositions that fuse with the article (al, della, nel, sul), and the first descriptive adjectives with their place before or after the noun.',
    grammar: [
      {
        id: 'it.g.possessivi',
        title: 'Possessives',
        body: 'Possessives agree with the thing possessed, not the owner, and normally take the article: **il mio libro, la mia casa, i miei amici, le mie chiavi**.\n\n| | m sg | f sg | m pl | f pl |\n|---|---|---|---|---|\n| my | il mio | la mia | i miei | le mie |\n| your (tu) | il tuo | la tua | i tuoi | le tue |\n| his / her / your (Lei) | il suo | la sua | i suoi | le sue |\n| our | il nostro | la nostra | i nostri | le nostre |\n| your (voi) | il vostro | la vostra | i vostri | le vostre |\n| their | il loro | la loro | i loro | le loro |\n\n**Suo** means his or her: *la sua casa* is his house or her house. **Loro** never changes.\n\nThe article is dropped before singular family members: **mia madre, tuo fratello, sua sorella** (but *la mia mamma*, *i miei fratelli*, *il loro padre*).'
      },
      {
        id: 'it.g.preposizioni-articolate',
        title: 'Prepositions + article',
        body: '**a, da, di, in, su** fuse with the definite article.\n\n| | il | lo | l\' | la | i | gli | le |\n|---|---|---|---|---|---|---|---|\n| a | al | allo | all\' | alla | ai | agli | alle |\n| da | dal | dallo | dall\' | dalla | dai | dagli | dalle |\n| di | del | dello | dell\' | della | dei | degli | delle |\n| in | nel | nello | nell\' | nella | nei | negli | nelle |\n| su | sul | sullo | sull\' | sulla | sui | sugli | sulle |\n\n*Vado al bar. Le chiavi sono sul tavolo. Il libro è nella camera di Luca. Vengo dall\'ufficio.* **Con** and **per** stay separate (*con il, per la*); *col* is heard in speech.\n\nAdjectives usually follow the noun (**una casa grande**), but a few short common ones often precede it: **bello, brutto, buono, grande, piccolo, nuovo, vecchio, giovane** (*una bella casa*).'
      }
    ],
    items: [
      { id: 'it.casa', l2: 'la casa', l1: 'the house; the home', pos: 'n', gender: 'f', note: 'A casa = at home / home (no article): vado a casa, sono a casa. Casa mia = my place.' },
      { id: 'it.cucina', l2: 'la cucina', l1: 'the kitchen; the cuisine', pos: 'n', gender: 'f', note: 'Also cooking: la cucina italiana. Cucinare = to cook.' },
      { id: 'it.camera', l2: 'la camera', l1: 'the bedroom; the room (hotel)', pos: 'n', gender: 'f', alt1: ['the room'], note: 'Camera da letto = bedroom. Una camera doppia / singola in a hotel. Not a camera (la macchina fotografica).' },
      { id: 'it.bagno', l2: 'il bagno', l1: 'the bathroom; the toilet', pos: 'n', gender: 'm', note: "Dov'è il bagno? works everywhere. Fare il bagno = to have a bath / to swim." },
      { id: 'it.letto', l2: 'il letto', l1: 'the bed', pos: 'n', gender: 'm', note: 'Andare a letto = to go to bed. Letto is also the participle of leggere (ho letto = I read).' },
      { id: 'it.porta', l2: 'la porta', l1: 'the door', pos: 'n', gender: 'f', note: 'Also 3rd person of portare (to carry, bring).' },
      { id: 'it.finestra', l2: 'la finestra', l1: 'the window', pos: 'n', gender: 'f' },
      { id: 'it.sedia', l2: 'la sedia', l1: 'the chair', pos: 'n', gender: 'f', note: 'La poltrona = armchair, il divano = sofa.' },
      { id: 'it.libro', l2: 'il libro', l1: 'the book', pos: 'n', gender: 'm', note: 'La libreria = bookshop (and bookcase); la biblioteca = library.' },
      { id: 'it.telefono', l2: 'il telefono', l1: 'the telephone', pos: 'n', gender: 'm', alt2: ['il cellulare', 'il telefonino'], note: 'Il cellulare or il telefonino = mobile phone. Telefonare a qualcuno = to phone someone.' },
      { id: 'it.chiave', l2: 'la chiave', l1: 'the key', pos: 'n', gender: 'f', note: 'Plural le chiavi. Chiudere a chiave = to lock.' },
      { id: 'it.mio', l2: 'mio', l1: 'my; mine', pos: 'det', forms: { 'm sg': 'il mio', 'f sg': 'la mia', 'm pl': 'i miei', 'f pl': 'le mie' }, note: 'Usually with the article (il mio libro) except before singular family members (mio padre).' },
      { id: 'it.tuo', l2: 'tuo', l1: 'your (informal); yours', pos: 'det', forms: { 'm sg': 'il tuo', 'f sg': 'la tua', 'm pl': 'i tuoi', 'f pl': 'le tue' } },
      { id: 'it.suo', l2: 'suo', l1: 'his; her; your (formal)', pos: 'det', forms: { 'm sg': 'il suo', 'f sg': 'la sua', 'm pl': 'i suoi', 'f pl': 'le sue' }, note: 'Agrees with the thing, not the owner: la sua macchina = his or her car.' },
      { id: 'it.grande', l2: 'grande', l1: 'big; large; great', pos: 'adj', forms: { 'sg': 'grande', 'pl': 'grandi' }, note: 'Before a noun often gran: un gran bel film. Also grown-up: da grande = when I grow up.' },
      { id: 'it.piccolo', l2: 'piccolo', l1: 'small; little', pos: 'adj', forms: { 'm sg': 'piccolo', 'f sg': 'piccola', 'm pl': 'piccoli', 'f pl': 'piccole' } },
      { id: 'it.nuovo', l2: 'nuovo', l1: 'new', pos: 'adj', forms: { 'm sg': 'nuovo', 'f sg': 'nuova', 'm pl': 'nuovi', 'f pl': 'nuove' }, note: 'Di nuovo = again.' },
      { id: 'it.bello', l2: 'bello', l1: 'beautiful; nice; lovely', pos: 'adj', forms: { 'm sg': 'bello / bel (before noun)', 'f sg': 'bella', 'm pl': 'belli / bei (before noun)', 'f pl': 'belle' }, note: 'Before a noun it behaves like the article: un bel libro, bei libri, un bello zaino, begli amici, una bella casa. Che bello! = how lovely!' },
      { id: 'it.rosso', l2: 'rosso', l1: 'red', pos: 'adj', forms: { 'm sg': 'rosso', 'f sg': 'rossa', 'm pl': 'rossi', 'f pl': 'rosse' }, note: 'Other colours: giallo, verde, blu (invariable), azzurro, marrone, grigio, arancione, rosa (invariable), viola (invariable).' },
      { id: 'it.bianco', l2: 'bianco', l1: 'white', pos: 'adj', forms: { 'm sg': 'bianco', 'f sg': 'bianca', 'm pl': 'bianchi', 'f pl': 'bianche' }, note: 'Nero = black. In bianco e nero = in black and white.' },
      { id: 'it.questo', l2: 'questo', l1: 'this', pos: 'det', forms: { 'm sg': 'questo', 'f sg': 'questa', 'm pl': 'questi', 'f pl': 'queste' }, note: 'Quello = that: quel libro, quella casa, quei libri, quegli amici, quelle case.' },
      { id: 'it.abitare', l2: 'abitare', l1: 'to live (in a place)', pos: 'v', alt2: ['vivere'], forms: { 'io': 'abito', 'tu': 'abiti', 'lui/lei/Lei': 'abita', 'noi': 'abitiamo', 'voi': 'abitate', 'loro': 'abitano' }, formsTitle: 'presente', note: 'Dove abiti? Abito a Roma, in via Garibaldi. Vivere = to live (in general, and in a place).' }
    ],
    sentences: [
      { id: 'it.a1.06.s01', l2: 'Dove abiti? Abito a Bologna, in centro.', l1: 'Where do you live? I live in Bologna, in the centre.', alt1: ['Where do you live? I live in Bologna, in the city centre.'], words: ['it.dove', 'it.abitare'], gap: 'abiti', gapHint: 'abitare, tu' },
      { id: 'it.a1.06.s02', l2: 'La mia casa è piccola ma ha una cucina grande.', l1: 'My house is small but it has a big kitchen.', alt1: ['My house is small but has a large kitchen.'], words: ['it.casa', 'it.piccolo', 'it.cucina', 'it.grande'], gap: 'La mia', gapHint: 'possessive, f sg', grammar: 'it.g.possessivi' },
      { id: 'it.a1.06.s03', l2: 'Le chiavi sono sul tavolo in cucina.', l1: 'The keys are on the table in the kitchen.', alt1: ['The keys are on the kitchen table.'], words: ['it.chiave', 'it.tavolo', 'it.cucina'], gap: 'sul', gapHint: 'su + il', grammar: 'it.g.preposizioni-articolate' },
      { id: 'it.a1.06.s04', l2: "Dov'è il bagno? È la seconda porta a destra.", l1: 'Where is the bathroom? It is the second door on the right.', alt1: ["Where's the bathroom? It's the second door on the right."], words: ['it.bagno', 'it.porta', 'it.a-destra'], gap: 'porta' },
      { id: 'it.a1.06.s05', l2: 'Nella mia camera ci sono un letto e una finestra grande.', l1: 'In my bedroom there is a bed and a big window.', alt1: ['In my room there is a bed and a large window.'], words: ['it.camera', 'it.letto', 'it.finestra'], gap: 'Nella', gapHint: 'in + la', grammar: 'it.g.preposizioni-articolate' },
      { id: 'it.a1.06.s06', l2: 'Il tuo telefono è nuovo? Sì, è un regalo di mio padre.', l1: 'Is your phone new? Yes, it is a present from my father.', alt1: ["Is your phone new? Yes, it's a gift from my father."], words: ['it.tuo', 'it.telefono', 'it.nuovo', 'it.padre'], gap: 'nuovo', grammar: 'it.g.possessivi' },
      { id: 'it.a1.06.s07', l2: 'Questa è la casa dei miei genitori.', l1: "This is my parents' house.", alt1: ['This is the house of my parents.'], words: ['it.questo', 'it.casa', 'it.mio'], gap: 'dei', gapHint: 'di + i', grammar: 'it.g.preposizioni-articolate' },
      { id: 'it.a1.06.s08', l2: 'Che bella casa! E che vista dalla finestra!', l1: 'What a beautiful house! And what a view from the window!', alt1: ['What a lovely house! And what a view from the window!'], words: ['it.bello', 'it.casa', 'it.finestra'], gap: 'bella', gapHint: 'bello, f sg' },
      { id: 'it.a1.06.s09', l2: 'I libri sono sulla sedia vicino alla porta.', l1: 'The books are on the chair near the door.', alt1: ['The books are on the chair next to the door.'], words: ['it.libro', 'it.sedia', 'it.porta', 'it.vicino'], gap: 'sulla', gapHint: 'su + la', grammar: 'it.g.preposizioni-articolate' },
      { id: 'it.a1.06.s10', l2: 'Mia sorella ha una macchina rossa.', l1: 'My sister has a red car.', alt1: ['My sister owns a red car.'], words: ['it.sorella', 'it.macchina', 'it.rosso'], gap: 'Mia', gapHint: 'no article before singular family member', grammar: 'it.g.possessivi' },
      { id: 'it.a1.06.s11', l2: 'Il suo appartamento è al terzo piano, senza ascensore.', l1: 'His flat is on the third floor, with no lift.', alt1: ['Her apartment is on the third floor, without an elevator.'], words: ['it.suo'], gap: 'al', gapHint: 'a + il', grammar: 'it.g.preposizioni-articolate' },
      { id: 'it.a1.06.s12', l2: 'Vado a letto, buonanotte!', l1: 'I am going to bed, good night!', alt1: ["I'm off to bed, goodnight!"], words: ['it.andare', 'it.letto'], gap: 'letto' },
      { id: 'it.a1.06.s13', l2: 'Le pareti della cucina sono bianche.', l1: 'The kitchen walls are white.', alt1: ['The walls of the kitchen are white.'], words: ['it.cucina', 'it.bianco'], gap: 'bianche', gapHint: 'bianco, f pl' },
      { id: 'it.a1.06.s14', l2: 'Questo libro è tuo o di tua sorella?', l1: "Is this book yours or your sister's?", alt1: ["Is this book yours or is it your sister's?"], words: ['it.questo', 'it.libro', 'it.tuo', 'it.sorella'], gap: 'Questo', gapHint: 'this, m sg' },
      { id: 'it.a1.06.s15', l2: 'I nostri amici abitano in una vecchia casa in campagna.', l1: 'Our friends live in an old house in the countryside.', alt1: ['Our friends live in an old country house.'], words: ['it.amico', 'it.abitare', 'it.casa'], gap: 'abitano', gapHint: 'abitare, loro', grammar: 'it.g.possessivi' },
      { id: 'it.a1.06.s16', l2: 'La camera è piccola, ma il letto è grande e nuovo.', l1: 'The room is small, but the bed is big and new.', alt1: ['The bedroom is small, but the bed is large and new.'], words: ['it.camera', 'it.piccolo', 'it.letto', 'it.grande', 'it.nuovo'], gap: 'piccola', gapHint: 'piccolo, f sg' },
      { id: 'it.a1.06.s17', l2: 'Le tue chiavi sono nella borsa?', l1: 'Are your keys in the bag?', alt1: ['Are your keys in your bag?'], words: ['it.tuo', 'it.chiave'], gap: 'Le tue', gapHint: 'possessive, f pl', grammar: 'it.g.possessivi' },
      { id: 'it.a1.06.s18', l2: 'Il mio telefono è sul letto, in camera.', l1: 'My phone is on the bed, in the bedroom.', alt1: ['My phone is on the bed, in my room.'], words: ['it.mio', 'it.telefono', 'it.letto', 'it.camera'], gap: 'Il mio', gapHint: 'possessive, m sg', grammar: 'it.g.possessivi' }
    ]
  },
  {
    id: 'it.a1.07',
    level: 'A1',
    title: 'Fare la spesa',
    intro: 'Food shopping at the mercato and the supermercato, quantities, the modal verbs volere, potere and dovere, and the verb piacere, which works backwards compared with English.',
    grammar: [
      {
        id: 'it.g.piacere',
        title: 'piacere: mi piace, mi piacciono',
        body: '**Piacere** means *to be pleasing to*. The thing you like is the subject; the person is an indirect object.\n\n| | singular thing / infinitive | plural things |\n|---|---|---|\n| I like | mi piace | mi piacciono |\n| you like (tu) | ti piace | ti piacciono |\n| he/she likes, you like (Lei) | gli / le / Le piace | gli / le piacciono |\n| we like | ci piace | ci piacciono |\n| you like (voi) | vi piace | vi piacciono |\n| they like | gli piace | gli piacciono |\n\n*Mi piace il caffè. Mi piacciono le mele. Ti piace cucinare?* With a name: **A Marco piace il vino**. Negative: **non mi piace**. To like a person: *mi piace Luca* is attraction; *Luca mi è simpatico* is friendly liking.\n\nAnswer *Anche a me* (me too) / *Neanche a me* (me neither).'
      },
      {
        id: 'it.g.modali',
        title: 'volere, potere, dovere + infinitive',
        body: '| | volere (to want) | potere (can, may) | dovere (must, have to) |\n|---|---|---|---|\n| io | voglio | posso | devo |\n| tu | vuoi | puoi | devi |\n| lui/lei/Lei | vuole | può | deve |\n| noi | vogliamo | possiamo | dobbiamo |\n| voi | volete | potete | dovete |\n| loro | vogliono | possono | devono |\n\nThe modal is followed directly by the infinitive: **Voglio mangiare. Posso entrare? Devo andare.** Pronouns go before the modal or attach to the infinitive: *lo devo comprare* = *devo comprarlo*.\n\n**Vorrei** (I would like) is politer than *voglio*, which can sound blunt.'
      },
      {
        id: 'it.g.quantita',
        title: 'Quantities and the partitive',
        body: 'Quantities use **di** without article: **un chilo di pomodori, un litro di latte, un etto di prosciutto** (100 g), **un po\' di pane, una bottiglia di vino, un pacco di pasta**.\n\n*Some* can be **del / della / dei / delle** (the partitive): *vorrei del pane, delle mele*; in speech **un po\' di** or just the plural noun are more common: *compro mele*. **Qualche** + singular = some (countable): *qualche mela*. **Alcuni / alcune** + plural: *alcune mele*.\n\nAt the market: *Quanto ne vuole?* (How much do you want?) *Basta così, grazie.* (That is enough, thanks.) *Altro?* (Anything else?)'
      }
    ],
    items: [
      { id: 'it.mercato', l2: 'il mercato', l1: 'the market', pos: 'n', gender: 'm', note: 'Most towns have a weekly market; many cities have a daily covered market.' },
      { id: 'it.supermercato', l2: 'il supermercato', l1: 'the supermarket', pos: 'n', gender: 'm', note: 'Fare la spesa = to do the food shopping; fare spese / fare shopping = to go shopping for clothes etc.' },
      { id: 'it.frutta', l2: 'la frutta', l1: 'the fruit', pos: 'n', gender: 'f', note: 'Collective, singular: la frutta è cara. One piece: un frutto.' },
      { id: 'it.verdura', l2: 'la verdura', l1: 'the vegetables', pos: 'n', gender: 'f', alt1: ['the greens'], note: 'Collective singular like frutta. Il fruttivendolo sells both.' },
      { id: 'it.mela', l2: 'la mela', l1: 'the apple', pos: 'n', gender: 'f', note: 'Il melo = the apple tree. Likewise pera/pero, arancia/arancio.' },
      { id: 'it.pomodoro', l2: 'il pomodoro', l1: 'the tomato', pos: 'n', gender: 'm', note: 'Literally golden apple. Pomodori is the plural; pasta al pomodoro.' },
      { id: 'it.formaggio', l2: 'il formaggio', l1: 'the cheese', pos: 'n', gender: 'm', note: 'Parmigiano, pecorino, gorgonzola, mozzarella. Formaggio on fish pasta is a crime.' },
      { id: 'it.carne', l2: 'la carne', l1: 'the meat', pos: 'n', gender: 'f', note: 'Feminine. La macelleria = the butcher\'s.' },
      { id: 'it.pesce', l2: 'il pesce', l1: 'the fish', pos: 'n', gender: 'm', note: 'Pesce (one s) = fish; pesche = peaches. Pronounce: PE-she.' },
      { id: 'it.latte', l2: 'il latte', l1: 'the milk', pos: 'n', gender: 'm', note: 'Masculine despite the -e. Ordering un latte in a bar gets you a glass of milk; you want un caffellatte or un latte macchiato.' },
      { id: 'it.uovo', l2: "l'uovo", l1: 'the egg', pos: 'n', gender: 'm', note: 'Irregular plural, feminine: le uova. Other such nouns: il braccio / le braccia, il dito / le dita.' },
      { id: 'it.chilo', l2: 'il chilo', l1: 'the kilo', pos: 'n', gender: 'm', note: 'Un chilo di, mezzo chilo di. Un etto = 100 g, very common for cheese and ham.' },
      { id: 'it.un-po-di', l2: "un po' di", l1: 'a bit of; some', pos: 'phrase', alt1: ['a little'], note: "Po' has an apostrophe (short for poco), not an accent. Un po' alone = a bit: sono un po' stanco." },
      { id: 'it.piacere.v', l2: 'piacere', l1: 'to be pleasing to; to like', pos: 'v', forms: { 'mi': 'piace / piacciono', 'ti': 'piace / piacciono', 'gli / le / Le': 'piace / piacciono', 'ci': 'piace / piacciono', 'vi': 'piace / piacciono', 'gli (loro)': 'piace / piacciono' }, formsTitle: 'presente with indirect pronouns', note: 'Mi piace la pizza (singular), mi piacciono le mele (plural). Passato prossimo with essere: mi è piaciuto il film.' },
      { id: 'it.volere', l2: 'volere', l1: 'to want', pos: 'v', forms: { 'io': 'voglio', 'tu': 'vuoi', 'lui/lei/Lei': 'vuole', 'noi': 'vogliamo', 'voi': 'volete', 'loro': 'vogliono' }, formsTitle: 'presente', note: 'Volere + infinitive or noun. Vuoi un caffè? Voglio dire = I mean.' },
      { id: 'it.potere', l2: 'potere', l1: 'to be able to; can; may', pos: 'v', forms: { 'io': 'posso', 'tu': 'puoi', 'lui/lei/Lei': 'può', 'noi': 'possiamo', 'voi': 'potete', 'loro': 'possono' }, formsTitle: 'presente', note: 'Posso? = May I? Può (with accent) is the verb; poi = then.' },
      { id: 'it.dovere', l2: 'dovere', l1: 'to have to; must', pos: 'v', forms: { 'io': 'devo', 'tu': 'devi', 'lui/lei/Lei': 'deve', 'noi': 'dobbiamo', 'voi': 'dovete', 'loro': 'devono' }, formsTitle: 'presente', note: 'Also to owe: ti devo dieci euro. Debbo and debbono are older variants.' },
      { id: 'it.comprare', l2: 'comprare', l1: 'to buy', pos: 'v', forms: { 'io': 'compro', 'tu': 'compri', 'lui/lei/Lei': 'compra', 'noi': 'compriamo', 'voi': 'comprate', 'loro': 'comprano' }, formsTitle: 'presente' },
      { id: 'it.costare', l2: 'costare', l1: 'to cost', pos: 'v', forms: { 'it costs': 'costa', 'they cost': 'costano', 'it cost (past)': 'è costato' }, note: 'Quanto costa? Quanto costano? Costa un occhio della testa = it costs an arm and a leg.' },
      { id: 'it.caro', l2: 'caro', l1: 'expensive; dear', pos: 'adj', forms: { 'm sg': 'caro', 'f sg': 'cara', 'm pl': 'cari', 'f pl': 'care' }, note: 'Also dear in letters: Cara Anna. Economico = cheap.' },
      { id: 'it.soldi', l2: 'i soldi', l1: 'the money', pos: 'n', gender: 'pl', note: 'Plural in Italian: i soldi sono pochi. Il denaro is more formal. Contanti = cash.' },
      { id: 'it.pagare', l2: 'pagare', l1: 'to pay', pos: 'v', forms: { 'io': 'pago', 'tu': 'paghi', 'lui/lei/Lei': 'paga', 'noi': 'paghiamo', 'voi': 'pagate', 'loro': 'pagano' }, formsTitle: 'presente', note: 'Note the h in paghi, paghiamo. Pago io = my treat. Pagare con la carta / in contanti.' }
    ],
    sentences: [
      { id: 'it.a1.07.s01', l2: 'Vorrei un chilo di pomodori e un po\' di basilico.', l1: 'I would like a kilo of tomatoes and a bit of basil.', words: ['it.vorrei', 'it.chilo', 'it.pomodoro', 'it.un-po-di'], gap: 'di', gapHint: 'quantity + di', grammar: 'it.g.quantita' },
      { id: 'it.a1.07.s02', l2: 'Ti piace il formaggio? Sì, mi piace molto.', l1: 'Do you like cheese? Yes, I like it a lot.', alt1: ['Do you like cheese? Yes, I like it very much.'], words: ['it.piacere.v', 'it.formaggio', 'it.molto'], gap: 'piace', gapHint: 'piacere, singular subject', grammar: 'it.g.piacere' },
      { id: 'it.a1.07.s03', l2: 'Mi piacciono le mele, ma non mi piace la frutta troppo dolce.', l1: "I like apples, but I don't like fruit that is too sweet.", alt1: ["I like apples, but I don't like fruit that's too sweet."], words: ['it.piacere.v', 'it.mela', 'it.frutta'], gap: 'piacciono', gapHint: 'piacere, plural subject', grammar: 'it.g.piacere' },
      { id: 'it.a1.07.s04', l2: 'Devo fare la spesa: non abbiamo né pane né latte.', l1: 'I have to do the shopping: we have neither bread nor milk.', alt1: ['I need to go food shopping: we have no bread and no milk.'], words: ['it.dovere', 'it.fare', 'it.pane', 'it.latte'], gap: 'Devo', gapHint: 'dovere, io', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s05', l2: 'Quanto costano le uova? Tre euro la dozzina.', l1: 'How much are the eggs? Three euros a dozen.', alt1: ['How much do the eggs cost? Three euros a dozen.'], words: ['it.costare', 'it.uovo'], gap: 'uova', gapHint: 'irregular plural of uovo' },
      { id: 'it.a1.07.s06', l2: 'Posso pagare con la carta?', l1: 'Can I pay by card?', alt1: ['May I pay with a card?'], words: ['it.potere', 'it.pagare'], gap: 'Posso', gapHint: 'potere, io', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s07', l2: 'Al mercato la verdura è fresca e costa meno.', l1: 'At the market the vegetables are fresh and cost less.', alt1: ['At the market the vegetables are fresh and cheaper.'], words: ['it.mercato', 'it.verdura', 'it.costare'], gap: 'Al', gapHint: 'a + il' },
      { id: 'it.a1.07.s08', l2: 'Vuoi venire al supermercato con me?', l1: 'Do you want to come to the supermarket with me?', alt1: ['Do you want to come to the supermarket with me?', 'Would you like to come to the supermarket with me?'], words: ['it.volere', 'it.venire', 'it.supermercato'], gap: 'Vuoi', gapHint: 'volere, tu', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s09', l2: 'Non mangio carne, ma mangio il pesce.', l1: "I don't eat meat, but I eat fish.", alt1: ["I don't eat meat, but I do eat fish."], words: ['it.mangiare', 'it.carne', 'it.pesce'], gap: 'carne' },
      { id: 'it.a1.07.s10', l2: 'Questo formaggio è troppo caro, ne compro un altro.', l1: 'This cheese is too expensive, I will buy a different one.', alt1: ["This cheese is too expensive, I'm buying another one."], words: ['it.formaggio', 'it.caro', 'it.comprare'], gap: 'caro' },
      { id: 'it.a1.07.s11', l2: 'Dobbiamo comprare il latte per la colazione.', l1: 'We have to buy milk for breakfast.', alt1: ['We need to buy milk for breakfast.'], words: ['it.dovere', 'it.comprare', 'it.latte'], gap: 'Dobbiamo', gapHint: 'dovere, noi', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s12', l2: 'Non ho soldi, puoi pagare tu?', l1: "I haven't got any money, can you pay?", alt1: ['I have no money, could you pay?'], words: ['it.soldi', 'it.potere', 'it.pagare'], gap: 'puoi', gapHint: 'potere, tu', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s13', l2: 'A mio padre piace il vino rosso, a mia madre il bianco.', l1: 'My father likes red wine, my mother white.', alt1: ['My father likes red wine, my mother likes white.'], words: ['it.piacere.v', 'it.padre', 'it.vino', 'it.madre'], gap: 'piace', grammar: 'it.g.piacere' },
      { id: 'it.a1.07.s14', l2: 'Vi piace la cucina italiana? Ci piace moltissimo!', l1: 'Do you like Italian food? We like it very much!', alt1: ['Do you like Italian cooking? We love it!'], words: ['it.piacere.v', 'it.cucina', 'it.italiano'], gap: 'Vi piace', gapHint: 'piacere, voi', grammar: 'it.g.piacere' },
      { id: 'it.a1.07.s15', l2: 'Un etto di prosciutto e mezzo chilo di pane, per favore.', l1: 'A hundred grams of ham and half a kilo of bread, please.', alt1: ['A hundred grams of prosciutto and half a kilo of bread, please.'], words: ['it.chilo', 'it.pane', 'it.per-favore'], gap: 'mezzo', gapHint: 'half', grammar: 'it.g.quantita' },
      { id: 'it.a1.07.s16', l2: 'I bambini non vogliono mangiare la verdura.', l1: "The children don't want to eat their vegetables.", alt1: ["The children don't want to eat vegetables."], words: ['it.bambino', 'it.volere', 'it.verdura'], gap: 'vogliono', gapHint: 'volere, loro', grammar: 'it.g.modali' },
      { id: 'it.a1.07.s17', l2: 'Chi paga stasera? Pago io, è il mio compleanno.', l1: "Who is paying tonight? I'll pay, it's my birthday.", alt1: ["Who's paying tonight? I am, it's my birthday."], words: ['it.chi', 'it.pagare', 'it.mio'], gap: 'Pago', gapHint: 'pagare, io' },
      { id: 'it.a1.07.s18', l2: 'Le mele costano due euro al chilo.', l1: 'Apples cost two euros a kilo.', alt1: ['The apples are two euros per kilo.'], words: ['it.mela', 'it.costare', 'it.chilo'], gap: 'costano', gapHint: 'costare, plural' },
      { id: 'it.a1.07.s19', l2: 'Potete venire domani? Dobbiamo lavorare, purtroppo.', l1: 'Can you come tomorrow? We have to work, unfortunately.', alt1: ['Can you come tomorrow? Unfortunately we have to work.'], words: ['it.potere', 'it.dovere', 'it.lavorare'], gap: 'Potete', gapHint: 'potere, voi', grammar: 'it.g.modali' }
    ],
    dialogue: [
      { who: 'Fruttivendolo', l2: 'Buongiorno signora, cosa le do?', l1: 'Good morning madam, what can I give you?' },
      { who: 'Cliente', l2: 'Un chilo di pomodori, ma maturi, per la salsa.', l1: 'A kilo of tomatoes, but ripe ones, for the sauce.' },
      { who: 'Fruttivendolo', l2: 'Questi sono perfetti. Altro?', l1: 'These are perfect. Anything else?' },
      { who: 'Cliente', l2: "Sì, un po' di basilico e mezzo chilo di mele.", l1: 'Yes, a bit of basil and half a kilo of apples.' },
      { who: 'Fruttivendolo', l2: 'Le mele rosse o le verdi?', l1: 'The red apples or the green ones?' },
      { who: 'Cliente', l2: 'Le rosse. Quanto costano?', l1: 'The red ones. How much are they?' },
      { who: 'Fruttivendolo', l2: 'Due e venti al chilo. In tutto fanno sei euro.', l1: 'Two twenty a kilo. That comes to six euros in total.' },
      { who: 'Cliente', l2: 'Ecco. Grazie e buona giornata!', l1: 'Here you are. Thanks and have a good day!' }
    ]
  }
]);
