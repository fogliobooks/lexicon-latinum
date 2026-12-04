/* German B1: units 1–9 */
SERMO.addUnits('de', [
  {
    id: 'de.b1.01',
    level: 'B1',
    title: 'Describing people: adjective endings after der, die, das',
    intro: 'Describe character and appearance. From here on adjectives before a noun take endings; this unit covers the simplest set, the endings after the definite article and words like dieser and jeder.',
    grammar: [
      {
        id: 'de.g.adjektiv-bestimmt',
        title: 'Adjective endings after der, die, das (weak declension)',
        body: 'After a definite article the adjective needs only two endings: **-e** or **-en**. The article already shows gender and case, so the adjective stays weak.\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | der nett**e** Mann | die nett**e** Frau | das nett**e** Kind | die nett**en** Leute |\n| accusative | den nett**en** Mann | die nett**e** Frau | das nett**e** Kind | die nett**en** Leute |\n| dative | dem nett**en** Mann | der nett**en** Frau | dem nett**en** Kind | den nett**en** Leuten |\n| genitive | des nett**en** Mannes | der nett**en** Frau | des nett**en** Kindes | der nett**en** Leute |\n\nRule of thumb: **-e** in the five cells where the article is **der, die, das** in its nominative form (nominative singular, accusative feminine and neuter); **-en** everywhere else.\n\nThe same endings follow **dieser** (this), **jener**, **jeder** (every), **welcher** (which), **mancher**, **alle** (plural): **dieser nette Mann, jedes kleine Kind, alle netten Leute**.\n\nSeveral adjectives in a row all take the same ending: **der kleine, schüchterne Junge**.'
      },
      {
        id: 'de.g.adjektiv-besonderheiten',
        title: 'Spelling changes and adjectives that take no ending',
        body: '- Adjectives in **-el** drop the e: dunkel → **die dunkle Nacht**; **-er** after a vowel does too: teuer → **die teure Jacke**, sauer → **die sauren Gurken**.\n- **hoch** becomes **hoh-**: **der hohe Berg**.\n- Comparatives and superlatives decline like any adjective: **der ältere Bruder, die beste Freundin, das schnellste Auto**.\n- Adjectives after the noun or after **sein, werden, bleiben** stay unchanged: **Der Mann ist nett.**\n- Colour words from foreign nouns and city adjectives in **-er** never change: **das lila Hemd, das rosa Kleid, der Kölner Dom, die Wiener Küche**.\n\nTo describe appearance: **Wie sieht er aus?** – **Er ist groß / klein / schlank; er hat kurze braune Haare und blaue Augen; sie trägt eine Brille.** For character: **Wie ist sie?** – **Sie ist freundlich, aber ein bisschen schüchtern.**'
      }
    ],
    items: [
      { id: 'de.nett', l2: 'nett', l1: 'nice; kind (of a person)', pos: 'adj', note: 'Das ist nett von dir = That is kind of you. For things use schön.' },
      { id: 'de.freundlich', l2: 'freundlich', l1: 'friendly', pos: 'adj', note: 'Mit freundlichen Grüßen = Yours sincerely (standard letter ending).' },
      { id: 'de.hoeflich', l2: 'höflich', l1: 'polite', pos: 'adj', note: 'Opposite: unhöflich. die Höflichkeit = politeness.' },
      { id: 'de.ehrlich', l2: 'ehrlich', l1: 'honest', pos: 'adj', note: 'Ehrlich gesagt … = To be honest …' },
      { id: 'de.fleissig', l2: 'fleißig', l1: 'hard-working; diligent', pos: 'adj', note: 'Classic school-report word. der Fleiß = diligence.' },
      { id: 'de.faul', l2: 'faul', l1: 'lazy; rotten (of fruit)', pos: 'adj', note: 'Two meanings: ein fauler Schüler, ein fauler Apfel.' },
      { id: 'de.klug', l2: 'klug', l1: 'clever; intelligent', pos: 'adj', forms: { 'Komparativ': 'klüger', 'Superlativ': 'am klügsten' }, note: 'Synonyms: intelligent, schlau (cunning, smart).' },
      { id: 'de.lustig', l2: 'lustig', l1: 'funny; amusing', pos: 'adj', note: 'Not "lusty". sich lustig machen über = to make fun of.' },
      { id: 'de.ernst', l2: 'ernst', l1: 'serious', pos: 'adj', note: 'Ist das dein Ernst? = Are you serious? etwas ernst nehmen = to take seriously.' },
      { id: 'de.schuechtern', l2: 'schüchtern', l1: 'shy', pos: 'adj' },
      { id: 'de.selbstbewusst', l2: 'selbstbewusst', l1: 'self-confident', pos: 'adj', note: 'False friend: not "self-conscious" (that is gehemmt, unsicher).' },
      { id: 'de.sympathisch', l2: 'sympathisch', l1: 'likeable; pleasant (of a person)', pos: 'adj', note: 'False friend: not "sympathetic" (mitfühlend). Er ist mir sympathisch = I like him.' },
      { id: 'de.ordentlich', l2: 'ordentlich', l1: 'tidy; orderly; proper', pos: 'adj', note: 'Also "decent, proper": eine ordentliche Portion. Opposite: unordentlich.' },
      { id: 'de.zuverlaessig', l2: 'zuverlässig', l1: 'reliable', pos: 'adj', note: 'sich verlassen auf = to rely on (B2).' },
      { id: 'de.geduldig', l2: 'geduldig', l1: 'patient (adjective)', pos: 'adj', note: 'die Geduld = patience; Opposite: ungeduldig. A patient at the doctor is der Patient.' },
      { id: 'de.charakter', l2: 'der Charakter', l1: 'the character (personality)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Charaktere', 'Genitiv': 'des Charakters' }, note: 'Pronounced with a hard k: Ka-RAK-ter.' },
      { id: 'de.eigenschaft', l2: 'die Eigenschaft', l1: 'the quality; the characteristic; the trait', pos: 'n', gender: 'f', forms: { 'Plural': 'die Eigenschaften' } },
      { id: 'de.mensch', l2: 'der Mensch', l1: 'the human being; the person', pos: 'n', gender: 'm', forms: { 'Plural': 'die Menschen', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Menschen' }, note: 'Weak noun (n-declension). die Menschen = people in general; die Leute = people (a group). Mensch! is an exclamation.' },
      { id: 'de.person', l2: 'die Person', l1: 'the person', pos: 'n', gender: 'f', forms: { 'Plural': 'die Personen' }, note: 'Feminine even for a man. Ein Tisch für vier Personen.' },
      { id: 'de.beschreiben', l2: 'beschreiben', l1: 'to describe', pos: 'v', forms: { 'ich': 'beschreibe', 'er/sie/es': 'beschreibt', 'Partizip II': 'beschrieben', 'Präteritum': 'beschrieb' }, formsTitle: 'Formen (inseparable, strong)' },
      { id: 'de.aussehen', l2: 'aussehen', l1: 'to look (appear)', pos: 'v', forms: { 'ich': 'sehe aus', 'du': 'siehst aus', 'er/sie/es': 'sieht aus', 'Partizip II': 'ausgesehen' }, formsTitle: 'Formen (separable, e → ie)', note: 'Wie sieht sie aus? = What does she look like? Du siehst müde aus = You look tired. The noun das Aussehen = appearance.' },
      { id: 'de.haare', l2: 'die Haare', l1: 'the hair (on the head)', pos: 'n', gender: 'pl', forms: { 'Singular': 'das Haar' }, note: 'Usually plural in German: Sie hat lange Haare. Sich die Haare schneiden lassen = to have a haircut.' }
    ],
    sentences: [
      { id: 'de.b1.01.s01', l2: 'Der neue Kollege ist sehr nett und freundlich.', l1: 'The new colleague is very nice and friendly.', words: ['de.kollege', 'de.nett', 'de.freundlich'], gap: 'neue', gapHint: 'der + adjective, nominative masculine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s02', l2: 'Ich mag die lustige Frau aus dem dritten Stock.', l1: 'I like the funny woman from the third floor.', words: ['de.moegen', 'de.lustig', 'de.frau'], gap: 'lustige', gapHint: 'die + adjective, accusative feminine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s03', l2: 'Das kleine Kind ist sehr schüchtern.', l1: 'The little child is very shy.', words: ['de.kind', 'de.schuechtern'], gap: 'kleine', gapHint: 'das + adjective, nominative neuter', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s04', l2: 'Kennst du den jungen Mann mit den dunklen Haaren?', l1: 'Do you know the young man with the dark hair?', words: ['de.mann', 'de.haare', 'de.mit'], gap: 'jungen', gapHint: 'den + adjective, accusative masculine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s05', l2: 'Die fleißigen Studenten bestehen die schwere Prüfung.', l1: 'The hard-working students pass the difficult exam.', words: ['de.fleissig', 'de.student', 'de.bestehen', 'de.pruefung'], gap: 'fleißigen', gapHint: 'die (plural) + adjective', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s06', l2: 'Die ehrliche Antwort hat mir gefallen.', l1: 'I liked the honest answer.', alt1: ['The honest answer pleased me.'], words: ['de.ehrlich', 'de.gefallen'], gap: 'ehrliche', gapHint: 'die + adjective, nominative feminine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s07', l2: 'Wie sieht dein Bruder aus? – Er ist groß und hat kurze Haare.', l1: 'What does your brother look like? – He is tall and has short hair.', words: ['de.aussehen', 'de.bruder', 'de.haare'], gap: 'sieht', gapHint: 'aussehen, er', grammar: 'de.g.adjektiv-besonderheiten' },
      { id: 'de.b1.01.s08', l2: 'Beschreib mir die neue Chefin! – Sie ist klug, ernst und sehr zuverlässig.', l1: 'Describe the new boss to me! – She is clever, serious and very reliable.', words: ['de.beschreiben', 'de.chef', 'de.klug', 'de.ernst', 'de.zuverlaessig'], gap: 'zuverlässig', grammar: 'de.g.adjektiv-besonderheiten' },
      { id: 'de.b1.01.s09', l2: 'Meine beste Eigenschaft ist meine Geduld: Ich bin sehr geduldig.', l1: 'My best quality is my patience: I am very patient.', words: ['de.eigenschaft', 'de.geduldig', 'de.gut'], gap: 'geduldig' },
      { id: 'de.b1.01.s10', l2: 'Der faule Hund schläft den ganzen Tag.', l1: 'The lazy dog sleeps all day.', alt1: ['The lazy dog sleeps the whole day long.'], words: ['de.faul', 'de.schlafen'], gap: 'faule', gapHint: 'der + adjective', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s11', l2: 'Die höflichen Kinder sagen immer „bitte“ und „danke“.', l1: 'The polite children always say "please" and "thank you".', words: ['de.hoeflich', 'de.kind', 'de.sagen'], gap: 'höflichen', gapHint: 'plural after die', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s12', l2: 'Mit dem selbstbewussten Mädchen kann man gut reden.', l1: 'You can talk easily with the self-confident girl.', alt1: ['The self-confident girl is easy to talk to.'], words: ['de.selbstbewusst', 'de.maedchen', 'de.koennen'], gap: 'selbstbewussten', gapHint: 'dem + adjective, dative neuter', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s13', l2: 'Ich finde den alten Lehrer sehr sympathisch.', l1: 'I find the old teacher very likeable.', alt1: ['I really like the old teacher.'], words: ['de.finden', 'de.alt', 'de.lehrer', 'de.sympathisch'], gap: 'alten', gapHint: 'den + adjective, accusative masculine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s14', l2: 'Welchen Charakter hat sie? – Sie ist ordentlich und ehrlich.', l1: 'What is her character like? – She is tidy and honest.', words: ['de.charakter', 'de.ordentlich', 'de.ehrlich'], gap: 'ordentlich' },
      { id: 'de.b1.01.s15', l2: 'Die klugen Antworten haben alle überrascht.', l1: 'The clever answers surprised everyone.', words: ['de.klug', 'de.antworten'], gap: 'klugen', gapHint: 'plural after die', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s16', l2: 'Jeder nette Mensch hat auch schlechte Tage.', l1: 'Every nice person has bad days too.', words: ['de.nett', 'de.mensch', 'de.auch'], gap: 'nette', gapHint: 'jeder + adjective: like der', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s17', l2: 'Diese Person kenne ich nicht. Wer ist das?', l1: 'I do not know this person. Who is that?', alt1: ["I don't know this person. Who is it?"], words: ['de.person', 'de.wer'], gap: 'Diese' },
      { id: 'de.b1.01.s18', l2: 'Ich beschreibe dir den Weg: Du gehst an der großen Kirche vorbei.', l1: 'I will describe the way to you: you go past the big church.', words: ['de.beschreiben', 'de.gehen', 'de.kirche'], gap: 'großen', gapHint: 'der + adjective, dative feminine', grammar: 'de.g.adjektiv-bestimmt' },
      { id: 'de.b1.01.s19', l2: 'Er sieht müde aus, aber er arbeitet fleißig.', l1: 'He looks tired, but he works hard.', words: ['de.aussehen', 'de.muede', 'de.fleissig'], gap: 'aus', gapHint: 'separable prefix of aussehen' },
      { id: 'de.b1.01.s20', l2: 'Der hohe Berg hinter dem dunklen Wald ist der Watzmann.', l1: 'The high mountain behind the dark forest is the Watzmann.', words: ['de.berg'], gap: 'hohe', gapHint: 'hoch loses its c before an ending', grammar: 'de.g.adjektiv-besonderheiten' }
    ],
    dialogue: [
      { who: 'Clara', l2: 'Wie ist eigentlich der neue Kollege?', l1: 'What is the new colleague actually like?' },
      { who: 'Max', l2: 'Sehr sympathisch. Ein ruhiger, höflicher Mensch, aber nicht schüchtern.', l1: 'Very likeable. A calm, polite person, but not shy.' },
      { who: 'Clara', l2: 'Und wie sieht er aus? Ich habe ihn noch nicht gesehen.', l1: 'And what does he look like? I have not seen him yet.' },
      { who: 'Max', l2: 'Groß, schlank, mit kurzen dunklen Haaren und einer Brille.', l1: 'Tall, slim, with short dark hair and glasses.' },
      { who: 'Clara', l2: 'Ist er fleißig? Die alte Kollegin war ziemlich faul.', l1: 'Is he hard-working? The old colleague was pretty lazy.' },
      { who: 'Max', l2: 'Ja, sehr zuverlässig. Und er ist lustig, das gefällt den anderen Kollegen.', l1: 'Yes, very reliable. And he is funny, the other colleagues like that.' },
      { who: 'Clara', l2: 'Dann bin ich ja gespannt auf den neuen Kollegen!', l1: 'Then I am curious to meet the new colleague!' }
    ]
  },
  {
    id: 'de.b1.02',
    level: 'B1',
    title: 'Eating out and cooking: adjective endings after ein and without article',
    intro: 'Order in a restaurant, talk about taste and follow a recipe. The adjective endings after ein, kein and the possessives, and the strong endings when there is no article at all, complete the adjective system.',
    grammar: [
      {
        id: 'de.g.adjektiv-unbestimmt',
        title: 'Adjective endings after ein, kein, mein (mixed declension)',
        body: 'After **ein, kein** and the possessives the article does not always show the gender (**ein** Mann, **ein** Kind), so in those three cells the adjective takes over the signal: **-er** (masculine), **-es** (neuter). Everywhere else the endings are the weak **-e / -en**.\n\n| | masculine | feminine | neuter | plural (keine / meine) |\n|---|---|---|---|---|\n| nominative | ein gut**er** Wein | eine gut**e** Suppe | ein gut**es** Brot | keine gut**en** Weine |\n| accusative | einen gut**en** Wein | eine gut**e** Suppe | ein gut**es** Brot | keine gut**en** Weine |\n| dative | einem gut**en** Wein | einer gut**en** Suppe | einem gut**en** Brot | keinen gut**en** Weinen |\n| genitive | eines gut**en** Weines | einer gut**en** Suppe | eines gut**en** Brotes | keiner gut**en** Weine |\n\n**Das ist ein leckeres Gericht. Ich nehme ein frisches Brötchen. Haben Sie einen trockenen Weißwein?**'
      },
      {
        id: 'de.g.adjektiv-ohne-artikel',
        title: 'Adjectives without an article (strong declension)',
        body: 'With no article at all, the adjective carries the full signal and takes the endings of **der, die, das** (except genitive masculine and neuter, which take **-en**).\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | frisch**er** Fisch | frisch**e** Milch | frisch**es** Brot | frisch**e** Äpfel |\n| accusative | frisch**en** Fisch | frisch**e** Milch | frisch**es** Brot | frisch**e** Äpfel |\n| dative | frisch**em** Fisch | frisch**er** Milch | frisch**em** Brot | frisch**en** Äpfeln |\n| genitive | frisch**en** Fisches | frisch**er** Milch | frisch**en** Brotes | frisch**er** Äpfel |\n\nThis is the pattern for food and drink without an article, for plurals after numbers (**zwei kleine Kinder**) and after **viele, wenige, einige, mehrere, andere** (**viele nette Leute**).\n\n> Typical menu language: **Vorspeise** (starter), **Hauptgericht** (main course), **Nachtisch / Dessert**, **Beilage** (side dish), **Tagesgericht** (dish of the day). In Austria the menu is **die Speisekarte**, the set menu **das Menü**.'
      }
    ],
    items: [
      { id: 'de.frisch', l2: 'frisch', l1: 'fresh', pos: 'adj', note: 'Also "chilly": Es ist frisch heute.' },
      { id: 'de.lecker', l2: 'lecker', l1: 'tasty; delicious', pos: 'adj', note: 'Everyday word in Germany; Austrians and Swiss rather say gut or fein. Lecker! = Yum!' },
      { id: 'de.scharf', l2: 'scharf', l1: 'spicy; hot (food); sharp (knife)', pos: 'adj', forms: { 'Komparativ': 'schärfer', 'Superlativ': 'am schärfsten' }, note: 'Hot in temperature is heiß; scharf is spicy or sharp.' },
      { id: 'de.suess', l2: 'süß', l1: 'sweet', pos: 'adj', note: 'Also "cute": ein süßes Baby. Süßigkeiten = sweets.' },
      { id: 'de.sauer', l2: 'sauer', l1: 'sour; (colloquial) annoyed', pos: 'adj', note: 'Drops the e before an ending: saure Gurken. Ich bin sauer = I am cross.' },
      { id: 'de.salzig', l2: 'salzig', l1: 'salty', pos: 'adj', note: 'das Salz = salt; versalzen = too salty.' },
      { id: 'de.gericht', l2: 'das Gericht', l1: 'the dish (food); the court (law)', pos: 'n', gender: 'n', forms: { 'Plural': 'die Gerichte', 'Genitiv': 'des Gerichts' }, note: 'Two unrelated meanings: a prepared dish and a court of law.' },
      { id: 'de.speisekarte', l2: 'die Speisekarte', l1: 'the menu', pos: 'n', gender: 'f', forms: { 'Plural': 'die Speisekarten' }, note: 'Die Karte, bitte! Das Menü is a set meal of several courses, not the menu.' },
      { id: 'de.vorspeise', l2: 'die Vorspeise', l1: 'the starter; the appetiser', pos: 'n', gender: 'f', forms: { 'Plural': 'die Vorspeisen' }, note: 'als Vorspeise = as a starter.' },
      { id: 'de.hauptgericht', l2: 'das Hauptgericht', l1: 'the main course', pos: 'n', gender: 'n', forms: { 'Plural': 'die Hauptgerichte' }, note: 'Haupt- as a prefix means main: Hauptstadt, Hauptbahnhof.' },
      { id: 'de.nachtisch', l2: 'der Nachtisch', l1: 'the dessert', pos: 'n', gender: 'm', alt2: ['das Dessert'], note: 'zum Nachtisch = for dessert. Also das Dessert; Austria: die Nachspeise.' },
      { id: 'de.bestellen', l2: 'bestellen', l1: 'to order (food, goods)', pos: 'v', forms: { 'ich': 'bestelle', 'er/sie/es': 'bestellt', 'Partizip II': 'bestellt' }, formsTitle: 'Formen (inseparable)', note: 'Haben Sie schon bestellt? die Bestellung = the order.' },
      { id: 'de.empfehlen', l2: 'empfehlen', l1: 'to recommend', pos: 'v', forms: { 'ich': 'empfehle', 'du': 'empfiehlst', 'er/sie/es': 'empfiehlt', 'Partizip II': 'empfohlen', 'Präteritum': 'empfahl' }, formsTitle: 'Formen (inseparable, strong, e → ie)', note: 'Was können Sie empfehlen? die Empfehlung = recommendation.' },
      { id: 'de.rechnung', l2: 'die Rechnung', l1: 'the bill; the invoice', pos: 'n', gender: 'f', forms: { 'Plural': 'die Rechnungen' }, note: 'Die Rechnung, bitte! or Zahlen, bitte! Zusammen oder getrennt? = Together or separately?' },
      { id: 'de.trinkgeld', l2: 'das Trinkgeld', l1: 'the tip (gratuity)', pos: 'n', gender: 'n', forms: { 'Plural': 'die Trinkgelder' }, note: 'Usually 5–10 %, given by rounding up when you pay: Stimmt so! = Keep the change.' },
      { id: 'de.kellner', l2: 'der Kellner', l1: 'the waiter', pos: 'n', gender: 'm', forms: { 'Plural': 'die Kellner', 'feminine': 'die Kellnerin' }, note: 'Address: Entschuldigung! (not Herr Ober any more). Austria: der Ober is still heard.' },
      { id: 'de.zutat', l2: 'die Zutat', l1: 'the ingredient', pos: 'n', gender: 'f', forms: { 'Plural': 'die Zutaten' }, note: 'Usually plural in recipes.' },
      { id: 'de.braten', l2: 'braten', l1: 'to fry; to roast', pos: 'v', forms: { 'ich': 'brate', 'du': 'brätst', 'er/sie/es': 'brät', 'Partizip II': 'gebraten', 'Präteritum': 'briet' }, formsTitle: 'Formen (strong, a → ä)', note: 'der Braten = the roast (noun); Bratwurst, Bratkartoffeln.' },
      { id: 'de.backen', l2: 'backen', l1: 'to bake', pos: 'v', forms: { 'ich': 'backe', 'er/sie/es': 'backt / bäckt', 'Partizip II': 'gebacken', 'Präteritum': 'backte' }, formsTitle: 'Formen', note: 'Both backt and bäckt are correct. der Bäcker = baker, die Bäckerei = bakery.' },
      { id: 'de.schneiden', l2: 'schneiden', l1: 'to cut; to slice', pos: 'v', forms: { 'ich': 'schneide', 'er/sie/es': 'schneidet', 'Partizip II': 'geschnitten', 'Präteritum': 'schnitt' }, formsTitle: 'Formen (strong)', note: 'klein schneiden = to chop; sich schneiden = to cut oneself.' },
      { id: 'de.probieren', l2: 'probieren', l1: 'to try (taste, test)', pos: 'v', forms: { 'ich': 'probiere', 'er/sie/es': 'probiert', 'Partizip II': 'probiert' }, formsTitle: 'Formen (-ieren)', note: 'Probier mal! = Have a taste! anprobieren = to try on (clothes); versuchen = to try (attempt).' },
      { id: 'de.gemuese', l2: 'das Gemüse', l1: 'the vegetables', pos: 'n', gender: 'n', note: 'Singular collective: Das Gemüse ist frisch. das Obst = fruit (also collective).' }
    ],
    sentences: [
      { id: 'de.b1.02.s01', l2: 'Ich nehme ein frisches Brötchen mit Käse.', l1: 'I will have a fresh roll with cheese.', words: ['de.nehmen', 'de.frisch', 'de.broetchen'], gap: 'frisches', gapHint: 'ein + adjective, neuter', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s02', l2: 'Das ist ein sehr leckeres Gericht.', l1: 'That is a very tasty dish.', alt1: ["That's a really delicious dish."], words: ['de.lecker', 'de.gericht'], gap: 'leckeres', gapHint: 'ein + adjective, neuter nominative', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s03', l2: 'Möchten Sie eine scharfe oder eine milde Sauce?', l1: 'Would you like a spicy or a mild sauce?', words: ['de.moechten', 'de.scharf', 'de.oder'], gap: 'scharfe', gapHint: 'eine + adjective, feminine', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s04', l2: 'Als Vorspeise empfehle ich Ihnen einen frischen Salat.', l1: 'As a starter I recommend a fresh salad.', words: ['de.vorspeise', 'de.empfehlen', 'de.frisch'], gap: 'frischen', gapHint: 'einen + adjective, accusative masculine', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s05', l2: 'Frischer Fisch schmeckt am besten mit Zitrone.', l1: 'Fresh fish tastes best with lemon.', words: ['de.frisch', 'de.schmecken', 'de.gut'], gap: 'Frischer', gapHint: 'no article, nominative masculine', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s06', l2: 'Ich trinke morgens gern heißen Kaffee mit kalter Milch.', l1: 'In the morning I like drinking hot coffee with cold milk.', words: ['de.trinken', 'de.kaffee', 'de.kalt', 'de.milch'], gap: 'kalter', gapHint: 'no article, dative feminine', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s07', l2: 'Haben Sie die Speisekarte? Wir möchten bestellen.', l1: 'Do you have the menu? We would like to order.', words: ['de.speisekarte', 'de.bestellen', 'de.moechten'], gap: 'bestellen' },
      { id: 'de.b1.02.s08', l2: 'Zum Nachtisch gibt es süßen Apfelkuchen mit Sahne.', l1: 'For dessert there is sweet apple cake with cream.', words: ['de.nachtisch', 'de.es-gibt', 'de.suess', 'de.kuchen'], gap: 'süßen', gapHint: 'no article, accusative masculine', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s09', l2: 'Die Rechnung, bitte! – Zusammen oder getrennt?', l1: 'The bill, please! – Together or separately?', alt1: ['Can we have the check, please? – All together or separate?'], words: ['de.rechnung', 'de.bitte', 'de.oder'], gap: 'Rechnung' },
      { id: 'de.b1.02.s10', l2: 'In Deutschland gibt man ungefähr zehn Prozent Trinkgeld.', l1: 'In Germany you give about ten percent as a tip.', words: ['de.geben', 'de.trinkgeld', 'de.deutschland', 'de.zehn'], gap: 'Trinkgeld' },
      { id: 'de.b1.02.s11', l2: 'Der Kellner bringt uns gleich das Hauptgericht.', l1: 'The waiter is bringing us the main course in a moment.', words: ['de.kellner', 'de.hauptgericht', 'de.uns'], gap: 'Hauptgericht' },
      { id: 'de.b1.02.s12', l2: 'Schneide die Zwiebeln klein und brate sie in heißem Öl.', l1: 'Chop the onions and fry them in hot oil.', alt1: ['Cut the onions small and fry them in hot oil.'], words: ['de.schneiden', 'de.braten', 'de.in'], gap: 'heißem', gapHint: 'no article, dative neuter', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s13', l2: 'Für den Kuchen brauchst du nur fünf einfache Zutaten.', l1: 'For the cake you need only five simple ingredients.', words: ['de.kuchen', 'de.brauchen', 'de.zutat', 'de.fuenf'], gap: 'einfache', gapHint: 'plural after a number: strong -e', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s14', l2: 'Meine Mutter backt jeden Sonntag einen großen Kuchen.', l1: 'My mother bakes a big cake every Sunday.', words: ['de.backen', 'de.mutter', 'de.kuchen'], gap: 'großen', gapHint: 'einen + adjective, accusative masculine', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s15', l2: 'Probier mal die sauren Gurken, die sind lecker!', l1: 'Try the pickled gherkins, they are delicious!', alt1: ['Have a taste of the sour gherkins, they are yummy!'], words: ['de.probieren', 'de.sauer', 'de.lecker'], gap: 'sauren', gapHint: 'sauer loses its e: die sauren', grammar: 'de.g.adjektiv-besonderheiten' },
      { id: 'de.b1.02.s16', l2: 'Die Suppe ist zu salzig, aber das Gemüse ist gut.', l1: 'The soup is too salty, but the vegetables are good.', words: ['de.salzig', 'de.gemuese', 'de.gut'], gap: 'salzig' },
      { id: 'de.b1.02.s17', l2: 'Mit frischem Gemüse kocht man gesünder.', l1: 'With fresh vegetables you cook more healthily.', words: ['de.frisch', 'de.gemuese', 'de.kochen', 'de.gesund'], gap: 'frischem', gapHint: 'no article, dative neuter', grammar: 'de.g.adjektiv-ohne-artikel' },
      { id: 'de.b1.02.s18', l2: 'Das war ein wunderbares Essen, vielen Dank!', l1: 'That was a wonderful meal, thank you very much!', words: ['de.essen', 'de.danke'], gap: 'wunderbares', gapHint: 'ein + adjective, neuter', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s19', l2: 'Kennst du ein gutes Restaurant mit österreichischer Küche?', l1: 'Do you know a good restaurant with Austrian cuisine?', words: ['de.restaurant', 'de.kueche', 'de.gut'], gap: 'gutes', gapHint: 'ein + adjective, neuter accusative', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.02.s20', l2: 'Als Hauptgericht hat sie ein scharfes Curry mit süßem Mango-Chutney bestellt.', l1: 'For the main course she ordered a spicy curry with sweet mango chutney.', words: ['de.hauptgericht', 'de.scharf', 'de.suess', 'de.bestellen'], gap: 'scharfes', gapHint: 'ein + adjective, neuter accusative', grammar: 'de.g.adjektiv-unbestimmt' }
    ],
    dialogue: [
      { who: 'Kellnerin', l2: 'Guten Abend! Haben Sie schon gewählt?', l1: 'Good evening! Have you chosen yet?' },
      { who: 'Gast', l2: 'Noch nicht ganz. Was können Sie als Vorspeise empfehlen?', l1: 'Not quite. What can you recommend as a starter?' },
      { who: 'Kellnerin', l2: 'Die Kürbissuppe ist heute sehr gut, mit frischem Brot.', l1: 'The pumpkin soup is very good today, with fresh bread.' },
      { who: 'Gast', l2: 'Gern. Und als Hauptgericht nehme ich das Wiener Schnitzel mit Kartoffelsalat.', l1: 'Yes please. And for the main course I will have the Wiener Schnitzel with potato salad.' },
      { who: 'Kellnerin', l2: 'Eine gute Wahl. Möchten Sie dazu einen trockenen Weißwein?', l1: 'A good choice. Would you like a dry white wine with it?' },
      { who: 'Gast', l2: 'Lieber ein kleines Bier, bitte. Ist das Schnitzel sehr scharf?', l1: 'I would rather have a small beer, please. Is the schnitzel very spicy?' },
      { who: 'Kellnerin', l2: 'Nein, gar nicht. Und zum Nachtisch gibt es einen leckeren Apfelstrudel.', l1: 'No, not at all. And for dessert there is a delicious apple strudel.' },
      { who: 'Gast', l2: 'Den probiere ich auf jeden Fall!', l1: 'I will definitely try that!' }
    ]
  },
  {
    id: 'de.b1.03',
    level: 'B1',
    title: 'Telling stories: the Präteritum',
    intro: 'Narrate the past as books, newspapers and biographies do. The Präteritum is the tense of written storytelling, and the strong verbs with their vowel changes must be learned. You also meet the history of the German-speaking countries and the difference between als and wenn.',
    grammar: [
      {
        id: 'de.g.praeteritum-schwach',
        title: 'The Präteritum of weak and mixed verbs',
        body: 'Weak verbs add **-te** to the stem, then the personal endings. The **ich** and **er/sie/es** forms are identical.\n\n| | wohnen | arbeiten | (mixed) bringen |\n|---|---|---|---|\n| ich | wohn**te** | arbeit**ete** | brach**te** |\n| du | wohn**test** | arbeit**etest** | brach**test** |\n| er / sie / es | wohn**te** | arbeit**ete** | brach**te** |\n| wir | wohn**ten** | arbeit**eten** | brach**ten** |\n| ihr | wohn**tet** | arbeit**etet** | brach**tet** |\n| sie / Sie | wohn**ten** | arbeit**eten** | brach**ten** |\n\nMixed verbs take the weak endings on a changed stem: **bringen → brachte, denken → dachte, kennen → kannte, wissen → wusste, nennen → nannte**, and the modals **konnte, musste, wollte, durfte, sollte, mochte**.\n\nIn speech the Präteritum of ordinary verbs is rare in the south (Austria, Switzerland, Bavaria) and fairly common in the north; in writing it is the standard narrative tense everywhere. **sein, haben**, the modals and a few frequent verbs (**es gab, ich dachte, ich wusste, er sagte**) are Präteritum even in conversation.'
      },
      {
        id: 'de.g.praeteritum-stark',
        title: 'The Präteritum of strong verbs',
        body: 'Strong verbs change the stem vowel and take **no ending** in the **ich** and **er/sie/es** forms: **ich ging, er kam, sie sah**. The other endings are **-st, -en, -t, -en**: *du gingst, wir gingen, ihr gingt, sie gingen*.\n\n| infinitive | Präteritum | Partizip II |\n|---|---|---|\n| gehen | ging | gegangen |\n| kommen | kam | gekommen |\n| sehen | sah | gesehen |\n| geben | gab | gegeben |\n| fahren | fuhr | gefahren |\n| sprechen | sprach | gesprochen |\n| nehmen | nahm | genommen |\n| essen | aß | gegessen |\n| trinken | trank | getrunken |\n| schreiben | schrieb | geschrieben |\n| bleiben | blieb | geblieben |\n| finden | fand | gefunden |\n| lesen | las | gelesen |\n| laufen | lief | gelaufen |\n| fallen | fiel | gefallen |\n| sterben | starb | gestorben |\n| wachsen | wuchs | gewachsen |\n| werden | wurde | geworden |\n\nAbout 170 verbs are strong; the course marks each one. Vowel patterns repeat (**ei → ie → ie**: bleiben, schreiben; **i → a → u**: finden, trinken, singen), which makes them easier to retain.'
      },
      {
        id: 'de.g.als-wenn',
        title: 'als, wenn and wann',
        body: 'Three words for *when*:\n\n- **als**: a **single** event or period in the **past**: **Als ich ein Kind war, wohnten wir in Dresden. Als die Mauer fiel, war ich zehn.**\n- **wenn**: **repeated** events (whenever) in any tense, and **future** events: **Wenn ich damals Zeit hatte, las ich. Wenn ich ankomme, rufe ich an.** Also *if*.\n- **wann**: only in questions, direct or indirect: **Wann kommst du? Ich weiß nicht, wann er kommt.**\n\nBoth **als** and **wenn** send the verb to the end. Other narrative connectors: **zuerst** (first), **dann / danach** (then), **plötzlich** (suddenly), **schließlich** (finally), **damals** (at that time), **früher** (in the past).\n\n> Dates: years are said without *in*: **1989 fiel die Mauer** or **im Jahr 1989**; never *in 1989*. Years up to 1999 are read in hundreds: *neunzehnhundertneunundachtzig*; from 2000: *zweitausendzwanzig*.'
      }
    ],
    items: [
      { id: 'de.geboren', l2: 'geboren', l1: 'born', pos: 'adj', note: 'Ich bin / wurde 1990 in Köln geboren. In speech bin, in biographies wurde. geborene Müller = née Müller.' },
      { id: 'de.aufwachsen', l2: 'aufwachsen', l1: 'to grow up', pos: 'v', forms: { 'er/sie/es': 'wächst auf', 'Präteritum': 'wuchs auf', 'Partizip II': 'ist aufgewachsen' }, formsTitle: 'Formen (separable, strong, sein)', note: 'Perfekt with sein. Ich bin in Bern aufgewachsen.' },
      { id: 'de.kindheit', l2: 'die Kindheit', l1: 'the childhood', pos: 'n', gender: 'f', note: 'in meiner Kindheit = in my childhood. -heit forms feminine abstract nouns.' },
      { id: 'de.jugend', l2: 'die Jugend', l1: 'the youth (period of life; young people)', pos: 'n', gender: 'f', note: 'die Jugendherberge = youth hostel; der/die Jugendliche = young person, teenager.' },
      { id: 'de.jahrhundert', l2: 'das Jahrhundert', l1: 'the century', pos: 'n', gender: 'n', forms: { 'Plural': 'die Jahrhunderte' }, note: 'im 19. Jahrhundert (im neunzehnten Jahrhundert). das Jahrzehnt = decade.' },
      { id: 'de.geschichte', l2: 'die Geschichte', l1: 'the history; the story', pos: 'n', gender: 'f', forms: { 'Plural': 'die Geschichten' }, note: 'One word for both history and story; the plural Geschichten means stories.' },
      { id: 'de.krieg', l2: 'der Krieg', l1: 'the war', pos: 'n', gender: 'm', forms: { 'Plural': 'die Kriege', 'Genitiv': 'des Krieges' }, note: 'der Zweite Weltkrieg = the Second World War; Krieg führen = to wage war.' },
      { id: 'de.mauer', l2: 'die Mauer', l1: 'the wall (free-standing, of stone)', pos: 'n', gender: 'f', forms: { 'Plural': 'die Mauern' }, note: 'die Berliner Mauer. An inside wall is die Wand.' },
      { id: 'de.fall', l2: 'der Fall', l1: 'the fall; the case (instance; grammar)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Fälle', 'Genitiv': 'des Falls' }, note: 'der Mauerfall = the fall of the Wall; auf jeden Fall = in any case; der Fall (grammar) = case.' },
      { id: 'de.wiedervereinigung', l2: 'die Wiedervereinigung', l1: 'the reunification (of Germany, 1990)', pos: 'n', gender: 'f', note: 'The national holiday is 3 October, der Tag der Deutschen Einheit. Often simply die Wende (the turning point) for 1989–90.' },
      { id: 'de.gruenden', l2: 'gründen', l1: 'to found; to establish', pos: 'v', forms: { 'ich': 'gründe', 'er/sie/es': 'gründet', 'Präteritum': 'gründete', 'Partizip II': 'gegründet' }, formsTitle: 'Formen', note: 'eine Firma gründen; der Gründer = founder. Austria and Germany both date their republics to 1918/1949.' },
      { id: 'de.sterben', l2: 'sterben', l1: 'to die', pos: 'v', forms: { 'er/sie/es': 'stirbt', 'Präteritum': 'starb', 'Partizip II': 'ist gestorben' }, formsTitle: 'Formen (strong, e → i, sein)', note: 'sterben an + D = to die of. Perfekt with sein.' },
      { id: 'de.vergangenheit', l2: 'die Vergangenheit', l1: 'the past', pos: 'n', gender: 'f', note: 'in der Vergangenheit; also the grammatical past tense. die Gegenwart = present, die Zukunft = future.' },
      { id: 'de.damals', l2: 'damals', l1: 'at that time; back then', pos: 'adv', note: 'Refers to a specific past time already mentioned. Opposite: heute, heutzutage.' },
      { id: 'de.ploetzlich', l2: 'plötzlich', l1: 'suddenly', pos: 'adv' },
      { id: 'de.zuerst', l2: 'zuerst', l1: 'first; at first', pos: 'adv', note: 'Sequencing: zuerst … dann … danach … schließlich / zum Schluss.' },
      { id: 'de.danach', l2: 'danach', l1: 'after that; afterwards', pos: 'adv', note: 'da- + preposition: danach, davor, damit, dafür (B2).' },
      { id: 'de.schliesslich', l2: 'schließlich', l1: 'finally; in the end; after all', pos: 'adv', note: 'Two uses: last in a sequence, and "after all" as a reason: Er ist schließlich dein Bruder.' },
      { id: 'de.erzaehlen', l2: 'erzählen', l1: 'to tell (a story); to narrate', pos: 'v', forms: { 'ich': 'erzähle', 'er/sie/es': 'erzählt', 'Präteritum': 'erzählte', 'Partizip II': 'erzählt' }, formsTitle: 'Formen (inseparable)', note: 'jemandem etwas erzählen; erzählen von + D = to tell about. die Erzählung = tale, narrative.' },
      { id: 'de.bringen', l2: 'bringen', l1: 'to bring; to take (somewhere)', pos: 'v', forms: { 'ich': 'bringe', 'er/sie/es': 'bringt', 'Präteritum': 'brachte', 'Partizip II': 'gebracht' }, formsTitle: 'Formen (mixed)', note: 'Mixed verb: brachte, gebracht. mitbringen = to bring along.' },
      { id: 'de.kennen', l2: 'kennen', l1: 'to know (a person, a place); to be familiar with', pos: 'v', forms: { 'ich': 'kenne', 'er/sie/es': 'kennt', 'Präteritum': 'kannte', 'Partizip II': 'gekannt' }, formsTitle: 'Formen (mixed)', note: 'kennen = to be acquainted with (people, places, things); wissen = to know facts. kennenlernen = to get to know.' },
      { id: 'de.laufen', l2: 'laufen', l1: 'to run; to walk', pos: 'v', forms: { 'ich': 'laufe', 'du': 'läufst', 'er/sie/es': 'läuft', 'Präteritum': 'lief', 'Partizip II': 'ist gelaufen' }, formsTitle: 'Formen (strong, au → äu, sein)', note: 'In the north laufen often just means to walk (zu Fuß gehen); to run fast is rennen.' }
    ],
    sentences: [
      { id: 'de.b1.03.s01', l2: 'Ich wurde 1990 in Dresden geboren.', l1: 'I was born in Dresden in 1990.', words: ['de.werden', 'de.geboren'], gap: 'wurde', gapHint: 'werden, Präteritum', grammar: 'de.g.praeteritum-stark', tts: 'Ich wurde neunzehnhundertneunzig in Dresden geboren.' },
      { id: 'de.b1.03.s02', l2: 'Als ich ein Kind war, wohnten wir in einem kleinen Dorf.', l1: 'When I was a child we lived in a small village.', words: ['de.als', 'de.kind', 'de.wohnen'], gap: 'wohnten', gapHint: 'wohnen, Präteritum, wir', grammar: 'de.g.praeteritum-schwach' },
      { id: 'de.b1.03.s03', l2: 'Er wuchs in Österreich auf und ging in Salzburg zur Schule.', l1: 'He grew up in Austria and went to school in Salzburg.', words: ['de.aufwachsen', 'de.gehen', 'de.schule'], gap: 'wuchs', gapHint: 'aufwachsen, Präteritum', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s04', l2: 'Die Berliner Mauer fiel im November 1989.', l1: 'The Berlin Wall fell in November 1989.', words: ['de.mauer', 'de.fall'], gap: 'fiel', gapHint: 'fallen, Präteritum', grammar: 'de.g.praeteritum-stark', tts: 'Die Berliner Mauer fiel im November neunzehnhundertneunundachtzig.' },
      { id: 'de.b1.03.s05', l2: 'Die Wiedervereinigung kam ein Jahr nach dem Fall der Mauer.', l1: 'Reunification came one year after the fall of the Wall.', words: ['de.wiedervereinigung', 'de.kommen', 'de.fall', 'de.mauer'], gap: 'kam', gapHint: 'kommen, Präteritum', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s06', l2: 'Der Krieg begann 1939 und endete 1945.', l1: 'The war began in 1939 and ended in 1945.', words: ['de.krieg'], gap: 'begann', gapHint: 'beginnen, Präteritum', grammar: 'de.g.praeteritum-stark', tts: 'Der Krieg begann neunzehnhundertneununddreißig und endete neunzehnhundertfünfundvierzig.' },
      { id: 'de.b1.03.s07', l2: 'Meine Großeltern gründeten 1952 eine kleine Firma in Linz.', l1: 'My grandparents founded a small company in Linz in 1952.', words: ['de.gruenden', 'de.firma'], gap: 'gründeten', gapHint: 'gründen, Präteritum, sie', grammar: 'de.g.praeteritum-schwach', tts: 'Meine Großeltern gründeten neunzehnhundertzweiundfünfzig eine kleine Firma in Linz.' },
      { id: 'de.b1.03.s08', l2: 'Goethe starb 1832 in Weimar.', l1: 'Goethe died in Weimar in 1832.', words: ['de.sterben'], gap: 'starb', gapHint: 'sterben, Präteritum', grammar: 'de.g.praeteritum-stark', tts: 'Goethe starb achtzehnhundertzweiunddreißig in Weimar.' },
      { id: 'de.b1.03.s09', l2: 'Damals hatten wir kein Telefon, aber wir schrieben viele Briefe.', l1: 'Back then we had no telephone, but we wrote many letters.', words: ['de.damals', 'de.haben', 'de.schreiben'], gap: 'schrieben', gapHint: 'schreiben, Präteritum, wir', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s10', l2: 'Plötzlich hörte ich ein Geräusch und lief zur Tür.', l1: 'Suddenly I heard a noise and ran to the door.', words: ['de.ploetzlich', 'de.hoeren', 'de.laufen', 'de.tuer'], gap: 'lief', gapHint: 'laufen, Präteritum', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s11', l2: 'Zuerst gab es nur Regen, danach schien die Sonne.', l1: 'At first there was only rain, afterwards the sun shone.', words: ['de.zuerst', 'de.es-gibt', 'de.danach'], gap: 'gab', gapHint: 'geben, Präteritum', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s12', l2: 'Schließlich fanden wir das Hotel in einer kleinen Straße.', l1: 'Finally we found the hotel in a small street.', words: ['de.schliesslich', 'de.finden', 'de.hotel', 'de.strasse'], gap: 'fanden', gapHint: 'finden, Präteritum, wir', grammar: 'de.g.praeteritum-stark' },
      { id: 'de.b1.03.s13', l2: 'Meine Oma erzählte uns oft Geschichten aus ihrer Jugend.', l1: 'My grandma often told us stories from her youth.', words: ['de.erzaehlen', 'de.geschichte', 'de.jugend', 'de.uns'], gap: 'erzählte', gapHint: 'erzählen, Präteritum', grammar: 'de.g.praeteritum-schwach' },
      { id: 'de.b1.03.s14', l2: 'In meiner Kindheit kannte ich das Internet noch nicht.', l1: 'In my childhood I did not know the internet yet.', words: ['de.kindheit', 'de.kennen', 'de.noch'], gap: 'kannte', gapHint: 'kennen, Präteritum (mixed)', grammar: 'de.g.praeteritum-schwach' },
      { id: 'de.b1.03.s15', l2: 'Er brachte uns Brot und sagte nichts.', l1: 'He brought us bread and said nothing.', words: ['de.bringen', 'de.sagen', 'de.brot'], gap: 'brachte', gapHint: 'bringen, Präteritum (mixed)', grammar: 'de.g.praeteritum-schwach' },
      { id: 'de.b1.03.s16', l2: 'Im 19. Jahrhundert wurde die Schweiz ein moderner Bundesstaat.', l1: 'In the 19th century Switzerland became a modern federal state.', words: ['de.jahrhundert', 'de.werden', 'de.schweiz'], gap: 'Jahrhundert', tts: 'Im neunzehnten Jahrhundert wurde die Schweiz ein moderner Bundesstaat.' },
      { id: 'de.b1.03.s17', l2: 'Wusstest du das? – Nein, das wusste ich nicht.', l1: 'Did you know that? – No, I did not know that.', alt1: ["Did you know? – No, I didn't."], words: ['de.wissen', 'de.das'], gap: 'wusste', gapHint: 'wissen, Präteritum', grammar: 'de.g.praeteritum-schwach' },
      { id: 'de.b1.03.s18', l2: 'Die Vergangenheit kann man nicht ändern.', l1: 'You cannot change the past.', alt1: ['The past cannot be changed.'], words: ['de.vergangenheit', 'de.koennen'], gap: 'Vergangenheit' },
      { id: 'de.b1.03.s19', l2: 'Wenn ich damals Zeit hatte, las ich jeden Abend ein Buch.', l1: 'Whenever I had time back then, I read a book every evening.', words: ['de.wenn', 'de.damals', 'de.lesen', 'de.zeit'], gap: 'las', gapHint: 'lesen, Präteritum', grammar: 'de.g.als-wenn' },
      { id: 'de.b1.03.s20', l2: 'Als wir in Wien ankamen, regnete es, und wir liefen schnell ins Hotel.', l1: 'When we arrived in Vienna it was raining, and we ran quickly into the hotel.', words: ['de.als', 'de.ankommen', 'de.regnen', 'de.laufen'], gap: 'Als', gapHint: 'single past event', grammar: 'de.g.als-wenn' }
    ],
    dialogue: [
      { who: 'Enkelin', l2: 'Oma, wo bist du eigentlich aufgewachsen?', l1: 'Grandma, where did you actually grow up?' },
      { who: 'Oma', l2: 'In Leipzig. Als ich ein Kind war, gab es die DDR noch. Wir hatten wenig, aber wir waren zufrieden.', l1: 'In Leipzig. When I was a child the GDR still existed. We had little, but we were content.' },
      { who: 'Enkelin', l2: 'Und wie war das, als die Mauer fiel?', l1: 'And what was it like when the Wall fell?' },
      { who: 'Oma', l2: 'Unglaublich. Wir saßen vor dem Fernseher und weinten. Am nächsten Tag fuhren wir nach West-Berlin.', l1: 'Unbelievable. We sat in front of the TV and cried. The next day we drove to West Berlin.' },
      { who: 'Enkelin', l2: 'Was habt ihr dort gemacht?', l1: 'What did you do there?' },
      { who: 'Oma', l2: 'Zuerst liefen wir nur durch die Straßen. Dann kauften wir Bananen und Schokolade, das weiß ich noch genau.', l1: 'At first we just walked through the streets. Then we bought bananas and chocolate, I remember that exactly.' },
      { who: 'Enkelin', l2: 'Erzähl mir mehr davon! Das ist ja Geschichte.', l1: 'Tell me more about it! That is history, after all.' }
    ]
  },
  {
    id: 'de.b1.04',
    level: 'B1',
    title: 'State and society: the genitive',
    intro: 'Talk about the country, its people and its politics. The genitive is the fourth and last case; it marks possession and follows a group of prepositions (wegen, trotz, während, statt) that educated German uses constantly.',
    grammar: [
      {
        id: 'de.g.genitiv',
        title: 'The genitive case',
        body: 'The genitive expresses *of* / possession and answers **wessen?** (whose?). It comes **after** the noun it belongs to: **die Hauptstadt der Schweiz** (the capital of Switzerland).\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| definite | **des** Mann**es** | **der** Frau | **des** Kind**es** | **der** Kinder |\n| indefinite | **eines** Mann**es** | **einer** Frau | **eines** Kind**es** | – |\n| possessive | **meines** Vater**s** | **meiner** Mutter | **meines** Kind**es** | **meiner** Eltern |\n| adjective | des alt**en** Mannes | der alt**en** Frau | des alt**en** Kindes | der alt**en** Kinder |\n\n- Masculine and neuter nouns add **-s** (**des Vaters, des Landes**); one-syllable nouns and those ending in -s, -ß, -z, -sch usually take **-es** (**des Mannes, des Platzes**). Weak nouns take **-(e)n** (**des Studenten, des Menschen**); **der Name** has **des Namens**.\n- Feminine and plural nouns do not change.\n- Proper names take **-s** before the noun: **Annas Buch, Goethes Werke**.\n\nIn speech the genitive is often replaced by **von** + dative (**das Auto von meinem Vater**); in writing and in formal speech the genitive is expected.'
      },
      {
        id: 'de.g.genitiv-praepositionen',
        title: 'Prepositions with the genitive',
        body: '| | | example |\n|---|---|---|\n| **wegen** | because of | wegen des schlechten Wetters |\n| **trotz** | in spite of | trotz des Regens |\n| **während** | during | während der Wahl |\n| **(an)statt** | instead of | statt eines Autos |\n| **außerhalb / innerhalb** | outside / inside, within | innerhalb einer Woche |\n| **aufgrund** | on the basis of, owing to | aufgrund der Krise |\n| **laut** | according to | laut der Zeitung |\n\nColloquial German uses the dative after **wegen** and **trotz** (*wegen dem Wetter*); the genitive is the standard. Pronouns: **meinetwegen** (because of me, as far as I am concerned), **deswegen** (because of that).\n\n> Austrian and Swiss official German uses the genitive readily; **während** can also be a conjunction (while), with the verb at the end: **Während ich kochte, las er Zeitung.**'
      }
    ],
    items: [
      { id: 'de.teil', l2: 'der Teil', l1: 'the part', pos: 'n', gender: 'm', forms: { 'Plural': 'die Teile', 'Genitiv': 'des Teils' }, note: 'zum Teil = partly; ein Teil der Bevölkerung. das Teil (neuter) = a component, a piece.' },
      { id: 'de.haelfte', l2: 'die Hälfte', l1: 'the half', pos: 'n', gender: 'f', forms: { 'Plural': 'die Hälften' }, note: 'die Hälfte des Geldes. The adjective is halb: ein halbes Jahr.' },
      { id: 'de.mehrheit', l2: 'die Mehrheit', l1: 'the majority', pos: 'n', gender: 'f', forms: { 'Plural': 'die Mehrheiten' }, note: 'Opposite: die Minderheit.' },
      { id: 'de.bevoelkerung', l2: 'die Bevölkerung', l1: 'the population', pos: 'n', gender: 'f' },
      { id: 'de.regierung', l2: 'die Regierung', l1: 'the government', pos: 'n', gender: 'f', forms: { 'Plural': 'die Regierungen' }, note: 'regieren = to govern; die Bundesregierung = federal government; der Bundeskanzler / die Bundeskanzlerin.' },
      { id: 'de.gesellschaft', l2: 'die Gesellschaft', l1: 'the society; the company (firm)', pos: 'n', gender: 'f', forms: { 'Plural': 'die Gesellschaften' }, note: 'GmbH = Gesellschaft mit beschränkter Haftung (limited company).' },
      { id: 'de.staat', l2: 'der Staat', l1: 'the state (country)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Staaten', 'Genitiv': 'des Staates' }, note: 'die Vereinigten Staaten = the USA. A German federal state is das Bundesland; a Swiss one der Kanton.' },
      { id: 'de.wahl', l2: 'die Wahl', l1: 'the election; the choice', pos: 'n', gender: 'f', forms: { 'Plural': 'die Wahlen' }, note: 'die Bundestagswahl = federal election. Eine gute Wahl! = Good choice! Keine Wahl haben = to have no choice.' },
      { id: 'de.waehlen', l2: 'wählen', l1: 'to choose; to elect; to vote', pos: 'v', forms: { 'ich': 'wähle', 'er/sie/es': 'wählt', 'Präteritum': 'wählte', 'Partizip II': 'gewählt' }, formsTitle: 'Formen', note: 'Also to dial a number. wählen gehen = to go and vote.' },
      { id: 'de.partei', l2: 'die Partei', l1: 'the (political) party', pos: 'n', gender: 'f', forms: { 'Plural': 'die Parteien' }, note: 'Stress on the last syllable. A celebration is die Party.' },
      { id: 'de.gesetz', l2: 'das Gesetz', l1: 'the law (statute)', pos: 'n', gender: 'n', forms: { 'Plural': 'die Gesetze', 'Genitiv': 'des Gesetzes' }, note: 'das Grundgesetz = Germany\'s constitution (Basic Law). Law as a field is das Recht.' },
      { id: 'de.buerger', l2: 'der Bürger', l1: 'the citizen', pos: 'n', gender: 'm', forms: { 'Plural': 'die Bürger', 'feminine': 'die Bürgerin' }, note: 'der Bürgermeister = mayor; das Bürgeramt = citizens\' registration office.' },
      { id: 'de.hauptstadt', l2: 'die Hauptstadt', l1: 'the capital (city)', pos: 'n', gender: 'f', forms: { 'Plural': 'die Hauptstädte' }, note: 'Bern is the Swiss federal city (Bundesstadt), Vienna and Berlin are capitals.' },
      { id: 'de.wegen', l2: 'wegen', l1: 'because of', pos: 'prep', note: 'Genitive: wegen des Wetters. Colloquially dative. meinetwegen = as far as I am concerned.' },
      { id: 'de.trotz', l2: 'trotz', l1: 'in spite of; despite', pos: 'prep', note: 'Genitive: trotz des Regens. The adverb is trotzdem (nevertheless).' },
      { id: 'de.waehrend', l2: 'während', l1: 'during; while', pos: 'prep', note: 'Preposition with genitive (während der Pause) or conjunction with verb at the end (während ich arbeite).' },
      { id: 'de.statt', l2: 'statt', l1: 'instead of', pos: 'prep', alt2: ['anstatt'], note: 'Genitive: statt eines Autos. Also statt … zu + infinitive: Statt zu arbeiten, schläft er.' },
      { id: 'de.land', l2: 'das Land', l1: 'the country; the land; the (federal) state', pos: 'n', gender: 'n', forms: { 'Plural': 'die Länder', 'Genitiv': 'des Landes' }, note: 'auf dem Land = in the countryside. Die Bundesländer = federal states; die Niederlande (plural).' },
      { id: 'de.haus', l2: 'das Haus', l1: 'the house', pos: 'n', gender: 'n', forms: { 'Plural': 'die Häuser', 'Genitiv': 'des Hauses' }, note: 'zu Hause = at home; nach Hause = home (direction); das Rathaus = town hall.' },
      { id: 'de.anfang', l2: 'der Anfang', l1: 'the beginning; the start', pos: 'n', gender: 'm', forms: { 'Plural': 'die Anfänge', 'Genitiv': 'des Anfangs' }, note: 'am Anfang = at the beginning; Anfang Mai = at the start of May.' },
      { id: 'de.ende', l2: 'das Ende', l1: 'the end', pos: 'n', gender: 'n', forms: { 'Plural': 'die Enden', 'Genitiv': 'des Endes' }, note: 'am Ende = in the end; Ende Juni = at the end of June; zu Ende sein = to be over.' },
      { id: 'de.name', l2: 'der Name', l1: 'the name', pos: 'n', gender: 'm', forms: { 'Plural': 'die Namen', 'Akkusativ/Dativ': 'den/dem Namen', 'Genitiv': 'des Namens' }, note: 'Weak noun with genitive -ns. der Vorname = first name, der Nachname / Familienname = surname.' }
    ],
    sentences: [
      { id: 'de.b1.04.s01', l2: 'Die Hauptstadt der Schweiz ist Bern, nicht Zürich.', l1: 'The capital of Switzerland is Bern, not Zurich.', words: ['de.hauptstadt', 'de.schweiz'], gap: 'der', gapHint: 'die Schweiz, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s02', l2: 'Ein Teil der Bevölkerung spricht Französisch.', l1: 'Part of the population speaks French.', words: ['de.teil', 'de.bevoelkerung', 'de.sprechen'], gap: 'der', gapHint: 'die Bevölkerung, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s03', l2: 'Die Mehrheit der Bürger hat die neue Regierung gewählt.', l1: 'The majority of citizens voted for the new government.', words: ['de.mehrheit', 'de.buerger', 'de.regierung', 'de.waehlen'], gap: 'Mehrheit', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s04', l2: 'Wegen des schlechten Wetters bleiben wir zu Hause.', l1: 'Because of the bad weather we are staying at home.', words: ['de.wegen', 'de.wetter', 'de.bleiben'], gap: 'des', gapHint: 'das Wetter, genitive', grammar: 'de.g.genitiv-praepositionen' },
      { id: 'de.b1.04.s05', l2: 'Trotz des Regens sind wir in den Bergen gewandert.', l1: 'Despite the rain we went hiking in the mountains.', words: ['de.trotz', 'de.berg'], gap: 'Trotz', grammar: 'de.g.genitiv-praepositionen' },
      { id: 'de.b1.04.s06', l2: 'Während der Wahl darf man vor dem Wahllokal keine Werbung machen.', l1: 'During the election you may not advertise in front of the polling station.', words: ['de.waehrend', 'de.wahl', 'de.duerfen'], gap: 'Während', grammar: 'de.g.genitiv-praepositionen' },
      { id: 'de.b1.04.s07', l2: 'Statt eines Autos kaufe ich mir ein gutes Fahrrad.', l1: 'Instead of a car I am buying myself a good bicycle.', words: ['de.statt', 'de.kaufen'], gap: 'eines', gapHint: 'ein, genitive neuter', grammar: 'de.g.genitiv-praepositionen' },
      { id: 'de.b1.04.s08', l2: 'Das Gesetz gilt für alle Bürger des Landes.', l1: 'The law applies to all citizens of the country.', words: ['de.gesetz', 'de.buerger', 'de.land'], gap: 'Landes', gapHint: 'das Land, genitive with -es', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s09', l2: 'Die Hälfte des Geldes gehört meiner Schwester.', l1: 'Half of the money belongs to my sister.', words: ['de.haelfte', 'de.geld', 'de.gehoeren', 'de.schwester'], gap: 'Geldes', gapHint: 'das Geld, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s10', l2: 'Der Name des Kindes ist Lukas.', l1: 'The name of the child is Lukas.', alt1: ["The child's name is Lukas."], words: ['de.name', 'de.kind'], gap: 'Kindes', gapHint: 'das Kind, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s11', l2: 'Am Ende des Jahres wählt Österreich ein neues Parlament.', l1: 'At the end of the year Austria elects a new parliament.', words: ['de.ende', 'de.jahr', 'de.waehlen', 'de.oesterreich'], gap: 'Ende', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s12', l2: 'Welche Partei hast du gewählt? – Das sage ich nicht.', l1: 'Which party did you vote for? – I am not telling.', alt1: ["Which party did you vote for? – I won't say."], words: ['de.partei', 'de.waehlen', 'de.sagen'], gap: 'gewählt' },
      { id: 'de.b1.04.s13', l2: 'Die Politik der neuen Regierung gefällt nicht allen.', l1: 'Not everyone likes the policies of the new government.', words: ['de.regierung', 'de.gefallen'], gap: 'Regierung', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s14', l2: 'Deutschland ist ein demokratischer Staat mit sechzehn Bundesländern.', l1: 'Germany is a democratic state with sixteen federal states.', words: ['de.deutschland', 'de.staat', 'de.land'], gap: 'Staat', grammar: 'de.g.adjektiv-unbestimmt' },
      { id: 'de.b1.04.s15', l2: 'In einer modernen Gesellschaft hat jeder Mensch die gleichen Rechte.', l1: 'In a modern society every person has the same rights.', words: ['de.gesellschaft', 'de.mensch'], gap: 'Gesellschaft' },
      { id: 'de.b1.04.s16', l2: 'Das Auto meines Vaters ist älter als ich.', l1: 'My father\'s car is older than me.', words: ['de.vater', 'de.alt', 'de.als'], gap: 'meines', gapHint: 'mein, genitive masculine', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s17', l2: 'Wessen Jacke ist das? – Das ist die Jacke meiner Mutter.', l1: 'Whose jacket is that? – That is my mother\'s jacket.', words: ['de.wer', 'de.jacke', 'de.mutter'], gap: 'Wessen', gapHint: 'wer, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s18', l2: 'Die Farbe des Hauses gefällt mir nicht.', l1: 'I do not like the colour of the house.', words: ['de.farbe', 'de.haus', 'de.gefallen'], gap: 'Hauses', gapHint: 'das Haus, genitive', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s19', l2: 'Am Anfang des Kurses kannte ich niemanden, am Ende waren wir Freunde.', l1: 'At the beginning of the course I knew nobody; at the end we were friends.', words: ['de.anfang', 'de.kurs', 'de.kennen', 'de.ende'], gap: 'Anfang', grammar: 'de.g.genitiv' },
      { id: 'de.b1.04.s20', l2: 'Trotz der Kritik vieler Bürger hat die Regierung das Gesetz nicht geändert.', l1: 'Despite the criticism of many citizens the government has not changed the law.', words: ['de.trotz', 'de.buerger', 'de.regierung', 'de.gesetz'], gap: 'der', gapHint: 'die Kritik, genitive', grammar: 'de.g.genitiv-praepositionen' }
    ],
    dialogue: [
      { who: 'Nora', l2: 'Gehst du am Sonntag wählen?', l1: 'Are you going to vote on Sunday?' },
      { who: 'Elias', l2: 'Natürlich. Die Wahl ist wichtig, trotz des schlechten Wetters gehe ich hin.', l1: 'Of course. The election is important; despite the bad weather I am going.' },
      { who: 'Nora', l2: 'Ich weiß noch nicht, welche Partei ich wähle. Die Politik der Regierung finde ich nicht schlecht.', l1: 'I do not know yet which party I will vote for. I do not think the government\'s policies are bad.' },
      { who: 'Elias', l2: 'Die Hälfte meiner Freunde sieht das anders. Wegen der hohen Mieten sind viele sauer.', l1: 'Half of my friends see it differently. Because of the high rents many are annoyed.' },
      { who: 'Nora', l2: 'Das stimmt. Am Ende des Monats bleibt wenig Geld.', l1: 'That is true. At the end of the month there is little money left.' },
      { who: 'Elias', l2: 'Eben. Während des Wahlkampfs versprechen alle Parteien viel.', l1: 'Exactly. During the election campaign all the parties promise a lot.' },
      { who: 'Nora', l2: 'Dann lese ich heute Abend noch die Programme. Die Mehrheit der Bürger macht das wahrscheinlich nicht.', l1: 'Then I will read the manifestos tonight. The majority of citizens probably do not.' }
    ]
  },
  {
    id: 'de.b1.05',
    level: 'B1',
    title: 'Technology and media: relative clauses',
    intro: 'Define and specify things with relative clauses, the tool that lets you say which device, which article, which person you mean. The vocabulary covers computers, phones, media and the internet.',
    grammar: [
      {
        id: 'de.g.relativsatz',
        title: 'Relative clauses',
        body: 'A relative clause describes a noun. It is a subordinate clause, so the **verb goes to the end**, and it is set off by commas. The relative pronoun looks like the definite article, except in the dative plural (**denen**) and the genitive (**dessen, deren**).\n\n| | masculine | feminine | neuter | plural |\n|---|---|---|---|---|\n| nominative | der | die | das | die |\n| accusative | den | die | das | die |\n| dative | dem | der | dem | **denen** |\n| genitive | **dessen** | **deren** | **dessen** | **deren** |\n\nThe pronoun takes its **gender and number from the noun** it refers to, and its **case from its role in the relative clause**:\n\n- **Der Mann, der dort steht, …** (he stands: nominative)\n- **Der Mann, den ich kenne, …** (I know him: accusative)\n- **Der Mann, dem ich geholfen habe, …** (I helped him: dative)\n- **Der Mann, dessen Auto kaputt ist, …** (his car: genitive)\n\nThe relative clause usually follows its noun immediately, even if that splits the main clause: **Die Datei, die du brauchst, habe ich gespeichert.**'
      },
      {
        id: 'de.g.relativsatz-praeposition',
        title: 'Relative clauses with prepositions, wo and was',
        body: '- A preposition stands **before** the relative pronoun and decides its case: **die Frau, mit der ich gesprochen habe**; **der Artikel, über den alle reden**; **das Haus, in dem ich wohne**. German never leaves the preposition at the end.\n- For places **wo** may replace *in dem / in der*: **die Stadt, wo ich geboren bin**; for direction **wohin**, origin **woher**.\n- After **alles, etwas, nichts, vieles, das** and neuter superlatives the pronoun is **was**: **Alles, was er sagt, ist wahr. Das ist das Beste, was ich kenne.**\n- Preposition + **was** becomes **wo(r)-**: **etwas, worüber ich mich freue**; **nichts, womit ich rechne**.\n- **wer … , der …** = whoever: **Wer zu spät kommt, (der) bekommt nichts.**\n\nUseful technology verbs are separable: **herunterladen** (lädt herunter), **hochladen**, **ausschalten / einschalten**, **anklicken**.'
      }
    ],
    items: [
      { id: 'de.geraet', l2: 'das Gerät', l1: 'the device; the appliance', pos: 'n', gender: 'n', forms: { 'Plural': 'die Geräte', 'Genitiv': 'des Geräts' }, note: 'Haushaltsgeräte = household appliances.' },
      { id: 'de.nachricht', l2: 'die Nachricht', l1: 'the message; the piece of news', pos: 'n', gender: 'f', forms: { 'Plural': 'die Nachrichten' }, note: 'die Nachrichten (plural) = the news (broadcast). eine Nachricht schicken = to send a message.' },
      { id: 'de.zeitung', l2: 'die Zeitung', l1: 'the newspaper', pos: 'n', gender: 'f', forms: { 'Plural': 'die Zeitungen' }, note: 'Zeitung lesen (no article). die Zeitschrift = magazine.' },
      { id: 'de.artikel', l2: 'der Artikel', l1: 'the article (text; grammar; item)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Artikel', 'Genitiv': 'des Artikels' }, note: 'Also the grammatical article (der, die, das) and an item of goods.' },
      { id: 'de.sendung', l2: 'die Sendung', l1: 'the (TV or radio) programme; the broadcast; the consignment', pos: 'n', gender: 'f', forms: { 'Plural': 'die Sendungen' }, note: 'senden = to broadcast, to send. der Sender = channel, station.' },
      { id: 'de.internet', l2: 'das Internet', l1: 'the internet', pos: 'n', gender: 'n', note: 'im Internet = on the internet; ins Internet gehen.' },
      { id: 'de.webseite', l2: 'die Webseite', l1: 'the website; the web page', pos: 'n', gender: 'f', forms: { 'Plural': 'die Webseiten' }, note: 'Also die Website (pronounced English). die Seite = page, side.' },
      { id: 'de.herunterladen', l2: 'herunterladen', l1: 'to download', pos: 'v', forms: { 'ich': 'lade herunter', 'er/sie/es': 'lädt herunter', 'Partizip II': 'heruntergeladen' }, formsTitle: 'Formen (separable, a → ä)', note: 'Colloquial: downloaden (hat downgeloadet). Opposite: hochladen (upload).' },
      { id: 'de.speichern', l2: 'speichern', l1: 'to save (a file); to store', pos: 'v', forms: { 'ich': 'speichere', 'er/sie/es': 'speichert', 'Partizip II': 'gespeichert' }, formsTitle: 'Formen', note: 'der Speicher = memory, storage, also attic.' },
      { id: 'de.loeschen', l2: 'löschen', l1: 'to delete; to extinguish', pos: 'v', forms: { 'ich': 'lösche', 'er/sie/es': 'löscht', 'Partizip II': 'gelöscht' }, formsTitle: 'Formen', note: 'Also to put out a fire: ein Feuer löschen.' },
      { id: 'de.datei', l2: 'die Datei', l1: 'the (computer) file', pos: 'n', gender: 'f', forms: { 'Plural': 'die Dateien' }, note: 'A paper file is die Akte or der Ordner (also folder on a computer).' },
      { id: 'de.passwort', l2: 'das Passwort', l1: 'the password', pos: 'n', gender: 'n', forms: { 'Plural': 'die Passwörter' }, note: 'Also das Kennwort. Benutzername = user name.' },
      { id: 'de.bildschirm', l2: 'der Bildschirm', l1: 'the screen; the monitor', pos: 'n', gender: 'm', forms: { 'Plural': 'die Bildschirme' }, note: 'Literally "picture shield". Cinema screen: die Leinwand.' },
      { id: 'de.drucken', l2: 'drucken', l1: 'to print', pos: 'v', forms: { 'ich': 'drucke', 'er/sie/es': 'druckt', 'Partizip II': 'gedruckt' }, formsTitle: 'Formen', note: 'Do not confuse with drücken (to press, push): Hier drücken!' },
      { id: 'de.funktionieren', l2: 'funktionieren', l1: 'to work (function)', pos: 'v', forms: { 'es': 'funktioniert', 'Partizip II': 'funktioniert' }, formsTitle: 'Formen (-ieren)', note: 'Das Gerät funktioniert nicht. People work = arbeiten; a plan works = klappen.' },
      { id: 'de.fehler', l2: 'der Fehler', l1: 'the mistake; the error; the fault', pos: 'n', gender: 'm', forms: { 'Plural': 'die Fehler', 'Genitiv': 'des Fehlers' }, note: 'einen Fehler machen; die Fehlermeldung = error message.' },
      { id: 'de.werbung', l2: 'die Werbung', l1: 'the advertising; the advertisement', pos: 'n', gender: 'f', forms: { 'Plural': 'die Werbungen (rare)' }, note: 'Werbung machen für = to advertise. A single ad: die Anzeige, der Werbespot.' },
      { id: 'de.veroeffentlichen', l2: 'veröffentlichen', l1: 'to publish', pos: 'v', forms: { 'ich': 'veröffentliche', 'er/sie/es': 'veröffentlicht', 'Partizip II': 'veröffentlicht' }, formsTitle: 'Formen (inseparable)', note: 'öffentlich = public. der Verlag = publishing house.' },
      { id: 'de.handy', l2: 'das Handy', l1: 'the mobile phone', pos: 'n', gender: 'n', forms: { 'Plural': 'die Handys' }, alt1: ['the cell phone'], note: 'A German coinage, pronounced "hendi"; not understood in English. Switzerland: das Natel (older). das Smartphone also used.' },
      { id: 'de.computer', l2: 'der Computer', l1: 'the computer', pos: 'n', gender: 'm', forms: { 'Plural': 'die Computer' }, alt2: ['der Rechner'], note: 'Also der Rechner; der Laptop; die Tastatur = keyboard; die Maus = mouse.' },
      { id: 'de.benutzen', l2: 'benutzen', l1: 'to use', pos: 'v', forms: { 'ich': 'benutze', 'er/sie/es': 'benutzt', 'Partizip II': 'benutzt' }, formsTitle: 'Formen (inseparable)', alt2: ['verwenden', 'nutzen'], note: 'benutzen, nutzen and verwenden overlap; der Benutzer = user.' },
      { id: 'de.information', l2: 'die Information', l1: 'the information', pos: 'n', gender: 'f', forms: { 'Plural': 'die Informationen' }, note: 'Countable in German: eine Information, viele Informationen. Colloquial: die Info.' }
    ],
    sentences: [
      { id: 'de.b1.05.s01', l2: 'Das ist das Gerät, das ich gestern gekauft habe.', l1: 'That is the device I bought yesterday.', alt1: ['This is the device that I bought yesterday.'], words: ['de.geraet', 'de.kaufen', 'de.gestern'], gap: 'das', gapHint: 'relative pronoun, neuter accusative', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s02', l2: 'Der Mann, der dort steht, ist mein Nachbar.', l1: 'The man who is standing there is my neighbour.', words: ['de.mann', 'de.stehen'], gap: 'der', gapHint: 'relative pronoun, masculine nominative', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s03', l2: 'Die Zeitung, die ich jeden Morgen lese, heißt „Der Standard“.', l1: 'The newspaper I read every morning is called "Der Standard".', words: ['de.zeitung', 'de.lesen', 'de.heissen'], gap: 'die', gapHint: 'relative pronoun, feminine accusative', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s04', l2: 'Kennst du die Frau, mit der ich gesprochen habe?', l1: 'Do you know the woman I was talking to?', alt1: ['Do you know the woman with whom I spoke?'], words: ['de.kennen', 'de.frau', 'de.sprechen', 'de.mit'], gap: 'der', gapHint: 'mit + relative pronoun, feminine dative', grammar: 'de.g.relativsatz-praeposition' },
      { id: 'de.b1.05.s05', l2: 'Die Nachricht, die du mir geschickt hast, habe ich gelöscht.', l1: 'I deleted the message you sent me.', words: ['de.nachricht', 'de.loeschen'], gap: 'gelöscht', gapHint: 'löschen, Partizip II', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s06', l2: 'Das ist der Artikel, über den alle reden.', l1: 'That is the article everyone is talking about.', words: ['de.artikel'], gap: 'den', gapHint: 'über + relative pronoun, masculine accusative', grammar: 'de.g.relativsatz-praeposition' },
      { id: 'de.b1.05.s07', l2: 'Ich habe die Datei gespeichert, die du brauchst.', l1: 'I have saved the file you need.', words: ['de.datei', 'de.speichern', 'de.brauchen'], gap: 'gespeichert', gapHint: 'speichern, Partizip II' },
      { id: 'de.b1.05.s08', l2: 'Das Passwort, das ich benutze, ist zu einfach.', l1: 'The password I use is too simple.', words: ['de.passwort', 'de.benutzen'], gap: 'benutze', gapHint: 'verb at the end of the relative clause', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s09', l2: 'Die Kollegen, denen ich geholfen habe, haben sich bedankt.', l1: 'The colleagues I helped said thank you.', alt1: ['The colleagues whom I helped thanked me.'], words: ['de.kollege', 'de.helfen'], gap: 'denen', gapHint: 'relative pronoun, dative plural', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s10', l2: 'Der Computer, dessen Bildschirm kaputt ist, ist schon alt.', l1: 'The computer whose screen is broken is already old.', words: ['de.computer', 'de.bildschirm', 'de.alt'], gap: 'dessen', gapHint: 'relative pronoun, genitive masculine', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s11', l2: 'Die Sendung, die wir gestern gesehen haben, war langweilig.', l1: 'The programme we watched yesterday was boring.', words: ['de.sendung', 'de.sehen'], gap: 'die', gapHint: 'relative pronoun, feminine accusative', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s12', l2: 'Das Internet ist eine Erfindung, die unser Leben verändert hat.', l1: 'The internet is an invention that has changed our lives.', words: ['de.internet', 'de.unser'], gap: 'verändert', gapHint: 'verändern, Partizip II', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s13', l2: 'Ich lade die App herunter, die du mir empfohlen hast.', l1: 'I am downloading the app you recommended to me.', words: ['de.herunterladen', 'de.empfehlen'], gap: 'herunter', gapHint: 'separable prefix', grammar: 'de.g.trennbare-verben' },
      { id: 'de.b1.05.s14', l2: 'Der Drucker, mit dem ich drucken will, funktioniert nicht.', l1: 'The printer I want to print with is not working.', words: ['de.drucken', 'de.funktionieren', 'de.wollen'], gap: 'funktioniert', grammar: 'de.g.relativsatz-praeposition' },
      { id: 'de.b1.05.s15', l2: 'Das ist der Fehler, den ich immer mache.', l1: 'That is the mistake I always make.', words: ['de.fehler', 'de.machen'], gap: 'den', gapHint: 'relative pronoun, masculine accusative', grammar: 'de.g.relativsatz' },
      { id: 'de.b1.05.s16', l2: 'Die Webseite, auf der ich die Information gefunden habe, ist neu.', l1: 'The website where I found the information is new.', words: ['de.webseite', 'de.information', 'de.finden'], gap: 'der', gapHint: 'auf + relative pronoun, feminine dative', grammar: 'de.g.relativsatz-praeposition' },
      { id: 'de.b1.05.s17', l2: 'Werbung, die mich nicht interessiert, ist überall im Internet.', l1: 'Advertising that does not interest me is everywhere on the internet.', words: ['de.werbung', 'de.sich-interessieren', 'de.internet'], gap: 'Werbung' },
      { id: 'de.b1.05.s18', l2: 'Die Zeitung hat den Artikel veröffentlicht, den sie geschrieben hat.', l1: 'The newspaper published the article she wrote.', words: ['de.veroeffentlichen', 'de.artikel', 'de.schreiben'], gap: 'veröffentlicht', gapHint: 'veröffentlichen, Partizip II' },
      { id: 'de.b1.05.s19', l2: 'Das Dorf, wo ich aufgewachsen bin, hat kein schnelles Internet.', l1: 'The village where I grew up has no fast internet.', words: ['de.aufwachsen', 'de.internet', 'de.schnell'], gap: 'wo', gapHint: 'relative adverb for places', grammar: 'de.g.relativsatz-praeposition' },
      { id: 'de.b1.05.s20', l2: 'Alles, was auf meinem Handy ist, habe ich auf dem Computer gespeichert.', l1: 'Everything on my phone I have saved on the computer.', words: ['de.handy', 'de.computer', 'de.speichern'], gap: 'was', gapHint: 'relative pronoun after alles', grammar: 'de.g.relativsatz-praeposition' }
    ],
    dialogue: [
      { who: 'Omar', l2: 'Kannst du mir helfen? Mein Computer, den ich erst letztes Jahr gekauft habe, funktioniert nicht mehr.', l1: 'Can you help me? My computer, which I only bought last year, is not working any more.' },
      { who: 'Julia', l2: 'Was passiert denn genau?', l1: 'What exactly happens?' },
      { who: 'Omar', l2: 'Der Bildschirm bleibt schwarz. Und die Datei, an der ich seit Wochen arbeite, ist nur dort gespeichert.', l1: 'The screen stays black. And the file I have been working on for weeks is only saved on there.' },
      { who: 'Julia', l2: 'Hast du kein Backup im Internet? Es gibt Dienste, mit denen das automatisch geht.', l1: 'Do you not have a backup online? There are services that do that automatically.' },
      { who: 'Omar', l2: 'Nein, leider nicht. Das ist der Fehler, den ich immer wieder mache.', l1: 'No, unfortunately not. That is the mistake I keep making.' },
      { who: 'Julia', l2: 'Bring ihn morgen mit. Ich kenne jemanden, der solche Geräte reparieren kann.', l1: 'Bring it tomorrow. I know someone who can repair devices like that.' },
      { who: 'Omar', l2: 'Danke! Und danach speichere ich alles, was wichtig ist, auch online.', l1: 'Thanks! And after that I will save everything that is important online as well.' }
    ]
  },
  {
    id: 'de.b1.06',
    level: 'B1',
    title: 'Wishes, advice and politeness: Konjunktiv II',
    intro: 'Say what you would do, what you wish were different and how you would advise a friend. The Konjunktiv II (würde, hätte, wäre, könnte …) is the mood of the unreal and of politeness, and German uses it far more than English uses would.',
    grammar: [
      {
        id: 'de.g.konjunktiv2-formen',
        title: 'Forming the Konjunktiv II',
        body: 'Two ways to form it:\n\n**1. würde + infinitive** (for almost all verbs): **ich würde kommen, du würdest kommen, er würde kommen, wir würden kommen, ihr würdet kommen, sie würden kommen.**\n\n**2. The one-word form**, used for the auxiliaries, the modals and a few frequent strong verbs. It is the Präteritum with an umlaut and an **-e**:\n\n| infinitive | Präteritum | Konjunktiv II |\n|---|---|---|\n| sein | war | **wäre** (wärst, wären, wärt) |\n| haben | hatte | **hätte** |\n| werden | wurde | **würde** |\n| können | konnte | **könnte** |\n| müssen | musste | **müsste** |\n| dürfen | durfte | **dürfte** |\n| sollen | sollte | **sollte** (no umlaut) |\n| wollen | wollte | **wollte** (no umlaut) |\n| mögen | mochte | **möchte** |\n| wissen | wusste | **wüsste** |\n| kommen / gehen / geben | kam / ging / gab | **käme / ginge / gäbe** |\n| es gibt | es gab | **es gäbe** |\n\nEndings: -e, -est, -e, -en, -et, -en. Weak verbs would be identical to the Präteritum (*ich machte*), so they always use **würde machen**.'
      },
      {
        id: 'de.g.konjunktiv2-gebrauch',
        title: 'Using the Konjunktiv II',
        body: '| use | example |\n|---|---|\n| unreal condition | **Wenn ich mehr Zeit hätte, würde ich reisen.** (If I had more time I would travel.) |\n| wish | **Wenn ich doch reich wäre! Ich wünschte, ich könnte fliegen.** |\n| polite request | **Könnten Sie mir helfen? Hätten Sie einen Moment Zeit? Ich hätte gern einen Kaffee.** |\n| advice | **An deiner Stelle würde ich … Du solltest mehr schlafen.** |\n| careful statement | **Das wäre eine gute Lösung. Ich würde sagen, …** |\n| unreal comparison | **Er tut so, als ob er alles wüsste.** (B2) |\n\nIn a **wenn**-sentence both halves are Konjunktiv II; the **wenn**-clause has its verb at the end, the main clause starts with the verb: **Wenn es möglich wäre, käme ich morgen.** Without **wenn** the verb comes first: **Hätte ich Zeit, würde ich kommen.**\n\nAvoid two würde-forms in one sentence if a one-word form exists: *Wenn ich Zeit hätte, würde ich kommen* is better than *Wenn ich Zeit haben würde …*.'
      }
    ],
    items: [
      { id: 'de.wunsch', l2: 'der Wunsch', l1: 'the wish; the desire', pos: 'n', gender: 'm', forms: { 'Plural': 'die Wünsche', 'Genitiv': 'des Wunsches' }, note: 'Haben Sie noch einen Wunsch? = Anything else? (in shops). Alles Gute und viele liebe Wünsche.' },
      { id: 'de.wuenschen', l2: 'wünschen', l1: 'to wish', pos: 'v', forms: { 'ich': 'wünsche', 'er/sie/es': 'wünscht', 'Konjunktiv II': 'ich wünschte', 'Partizip II': 'gewünscht' }, formsTitle: 'Formen', note: 'jemandem etwas wünschen: Ich wünsche dir alles Gute. Ich wünschte, … = I wish …; sich etwas wünschen = to wish for something.' },
      { id: 'de.traum', l2: 'der Traum', l1: 'the dream', pos: 'n', gender: 'm', forms: { 'Plural': 'die Träume', 'Genitiv': 'des Traums' }, note: 'der Traumjob, die Traumfrau = dream job, dream woman.' },
      { id: 'de.traeumen', l2: 'träumen', l1: 'to dream', pos: 'v', forms: { 'ich': 'träume', 'er/sie/es': 'träumt', 'Partizip II': 'geträumt' }, formsTitle: 'Formen', note: 'träumen von + D = to dream of.' },
      { id: 'de.million', l2: 'die Million', l1: 'the million', pos: 'n', gender: 'f', forms: { 'Plural': 'die Millionen' }, note: 'eine Million Euro, zwei Millionen Menschen. 1.000.000 is written with dots in German.' },
      { id: 'de.gewinnen', l2: 'gewinnen', l1: 'to win; to gain', pos: 'v', forms: { 'ich': 'gewinne', 'er/sie/es': 'gewinnt', 'Präteritum': 'gewann', 'Partizip II': 'gewonnen' }, formsTitle: 'Formen (strong)', note: 'im Lotto gewinnen; ein Spiel gewinnen. Opposite: verlieren (verlor, verloren).' },
      { id: 'de.lotto', l2: 'das Lotto', l1: 'the lottery', pos: 'n', gender: 'n', note: 'Lotto spielen; im Lotto gewinnen; der Lottogewinn.' },
      { id: 'de.reich', l2: 'reich', l1: 'rich; wealthy', pos: 'adj', note: 'das Reich = empire, realm (das Deutsche Reich). reich an + D = rich in.' },
      { id: 'de.arm.adj', l2: 'arm', l1: 'poor', pos: 'adj', forms: { 'Komparativ': 'ärmer', 'Superlativ': 'am ärmsten' }, note: 'Same spelling as der Arm (the arm). die Armut = poverty. Du Armer! = You poor thing!' },
      { id: 'de.moeglichkeit', l2: 'die Möglichkeit', l1: 'the possibility; the opportunity', pos: 'n', gender: 'f', forms: { 'Plural': 'die Möglichkeiten' }, note: 'die Möglichkeit haben, etwas zu tun. -keit after -lich, -ig, -bar makes feminine nouns.' },
      { id: 'de.moeglich', l2: 'möglich', l1: 'possible', pos: 'adj', note: 'so bald wie möglich = as soon as possible. Opposite: unmöglich.' },
      { id: 'de.unmoeglich', l2: 'unmöglich', l1: 'impossible', pos: 'adj', note: 'Also "outrageous" about behaviour: Er ist unmöglich!' },
      { id: 'de.vorschlag', l2: 'der Vorschlag', l1: 'the suggestion; the proposal', pos: 'n', gender: 'm', forms: { 'Plural': 'die Vorschläge', 'Genitiv': 'des Vorschlags' }, note: 'einen Vorschlag machen; Ich habe einen Vorschlag.' },
      { id: 'de.vorschlagen', l2: 'vorschlagen', l1: 'to suggest; to propose', pos: 'v', forms: { 'ich': 'schlage vor', 'er/sie/es': 'schlägt vor', 'Präteritum': 'schlug vor', 'Partizip II': 'vorgeschlagen' }, formsTitle: 'Formen (separable, strong, a → ä)', note: 'Ich schlage vor, dass wir … / Ich schlage vor, … zu …' },
      { id: 'de.raten', l2: 'raten', l1: 'to advise; to guess', pos: 'v', forms: { 'ich': 'rate', 'du': 'rätst', 'er/sie/es': 'rät', 'Präteritum': 'riet', 'Partizip II': 'geraten' }, formsTitle: 'Formen (strong, a → ä, + dative)', note: 'jemandem raten = to advise someone (dative): Ich rate dir, … Also "to guess": Rate mal!' },
      { id: 'de.rat', l2: 'der Rat', l1: 'the (piece of) advice; the council', pos: 'n', gender: 'm', forms: { 'Plural (advice)': 'die Ratschläge', 'Plural (council)': 'die Räte' }, note: 'ein guter Rat; um Rat fragen = to ask for advice. der Stadtrat = city council.' },
      { id: 'de.loesung', l2: 'die Lösung', l1: 'the solution', pos: 'n', gender: 'f', forms: { 'Plural': 'die Lösungen' }, note: 'eine Lösung finden; die Lösung des Problems.' },
      { id: 'de.loesen', l2: 'lösen', l1: 'to solve; to loosen; to buy (a ticket)', pos: 'v', forms: { 'ich': 'löse', 'er/sie/es': 'löst', 'Partizip II': 'gelöst' }, formsTitle: 'Formen', note: 'ein Problem lösen; eine Fahrkarte lösen (formal, on signs). Not löschen (delete).' },
      { id: 'de.sonst', l2: 'sonst', l1: 'otherwise; or else; apart from that', pos: 'adv', note: 'Beeil dich, sonst … = Hurry, or else … Sonst noch etwas? = Anything else?' },
      { id: 'de.an-deiner-stelle', l2: 'an deiner Stelle', l1: 'in your place; if I were you', pos: 'phrase', alt2: ['an Ihrer Stelle'], note: 'An deiner Stelle würde ich … Formal: an Ihrer Stelle; an seiner Stelle = in his place.' },
      { id: 'de.welt', l2: 'die Welt', l1: 'the world', pos: 'n', gender: 'f', forms: { 'Plural': 'die Welten' }, note: 'auf der ganzen Welt = all over the world; eine Weltreise = a round-the-world trip.' },
      { id: 'de.leben', l2: 'das Leben', l1: 'the life', pos: 'n', gender: 'n', forms: { 'Plural': 'die Leben', 'Genitiv': 'des Lebens' }, note: 'The verb leben = to live, to be alive. mein ganzes Leben lang = all my life.' }
    ],
    sentences: [
      { id: 'de.b1.06.s01', l2: 'Wenn ich mehr Zeit hätte, würde ich eine Weltreise machen.', l1: 'If I had more time, I would travel around the world.', words: ['de.wenn', 'de.haben', 'de.welt', 'de.machen'], gap: 'hätte', gapHint: 'haben, Konjunktiv II', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s02', l2: 'Könnten Sie mir bitte helfen?', l1: 'Could you help me, please?', words: ['de.koennen', 'de.helfen', 'de.bitte'], gap: 'Könnten', gapHint: 'können, Konjunktiv II, polite', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s03', l2: 'Ich wäre gern reich, aber ich habe noch nie im Lotto gewonnen.', l1: 'I would like to be rich, but I have never won the lottery.', words: ['de.sein', 'de.reich', 'de.lotto', 'de.gewinnen'], gap: 'wäre', gapHint: 'sein, Konjunktiv II', grammar: 'de.g.konjunktiv2-formen' },
      { id: 'de.b1.06.s04', l2: 'Wenn ich eine Million gewinnen würde, würde ich ein Haus am See kaufen.', l1: 'If I won a million, I would buy a house by the lake.', words: ['de.million', 'de.gewinnen', 'de.haus', 'de.kaufen'], gap: 'würde', gapHint: 'würde + infinitive', grammar: 'de.g.konjunktiv2-formen' },
      { id: 'de.b1.06.s05', l2: 'An deiner Stelle würde ich sofort den Arzt anrufen.', l1: 'If I were you, I would call the doctor straight away.', alt1: ['In your place I would phone the doctor immediately.'], words: ['de.an-deiner-stelle', 'de.anrufen', 'de.arzt'], gap: 'würde', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s06', l2: 'Du solltest mehr schlafen und weniger arbeiten.', l1: 'You should sleep more and work less.', alt1: ['You ought to sleep more and work less.'], words: ['de.sollen', 'de.schlafen', 'de.arbeiten'], gap: 'solltest', gapHint: 'sollen, Konjunktiv II, advice', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s07', l2: 'Ich wünschte, ich könnte besser Deutsch sprechen.', l1: 'I wish I could speak German better.', words: ['de.wuenschen', 'de.koennen', 'de.deutsch'], gap: 'könnte', gapHint: 'können, Konjunktiv II', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s08', l2: 'Wenn es möglich wäre, käme ich schon morgen.', l1: 'If it were possible, I would come tomorrow already.', words: ['de.moeglich', 'de.kommen', 'de.morgen'], gap: 'käme', gapHint: 'kommen, Konjunktiv II (one-word form)', grammar: 'de.g.konjunktiv2-formen' },
      { id: 'de.b1.06.s09', l2: 'Hättest du Lust, mit uns ins Kino zu gehen?', l1: 'Would you like to go to the cinema with us?', alt1: ['Would you fancy coming to the cinema with us?'], words: ['de.haben', 'de.lust', 'de.kino'], gap: 'Hättest', gapHint: 'haben, Konjunktiv II, du', grammar: 'de.g.konjunktiv2-formen' },
      { id: 'de.b1.06.s10', l2: 'Was würdest du machen, wenn du plötzlich arm wärst?', l1: 'What would you do if you were suddenly poor?', words: ['de.werden', 'de.machen', 'de.ploetzlich', 'de.arm.adj'], gap: 'wärst', gapHint: 'sein, Konjunktiv II, du', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s11', l2: 'Mein Traum wäre ein ruhiges Leben am Meer.', l1: 'My dream would be a quiet life by the sea.', words: ['de.traum', 'de.leben', 'de.meer', 'de.ruhig'], gap: 'wäre', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s12', l2: 'Das wäre eine gute Lösung für unser Problem.', l1: 'That would be a good solution to our problem.', words: ['de.loesung', 'de.problem'], gap: 'wäre', gapHint: 'careful statement', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s13', l2: 'Ich hätte gern einen Kaffee und ein Stück Kuchen, bitte.', l1: 'I would like a coffee and a piece of cake, please.', words: ['de.haben', 'de.gern', 'de.kaffee', 'de.kuchen'], gap: 'hätte', gapHint: 'polite order: ich hätte gern', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s14', l2: 'Ich schlage vor, dass wir uns morgen um zehn treffen. – Guter Vorschlag!', l1: 'I suggest we meet tomorrow at ten. – Good suggestion!', words: ['de.vorschlagen', 'de.sich-treffen', 'de.morgen', 'de.vorschlag'], gap: 'vor', gapHint: 'separable prefix of vorschlagen', grammar: 'de.g.trennbare-verben' },
      { id: 'de.b1.06.s15', l2: 'Was rätst du mir? – Ich würde die Stelle in Zürich nehmen.', l1: 'What do you advise me? – I would take the job in Zurich.', words: ['de.raten', 'de.stelle', 'de.nehmen'], gap: 'rätst', gapHint: 'raten, du: a → ä', grammar: 'de.g.konjunktiv2-gebrauch' },
      { id: 'de.b1.06.s16', l2: 'Es wäre schön, wenn du kommen könntest.', l1: 'It would be nice if you could come.', words: ['de.schoen', 'de.wenn', 'de.koennen', 'de.kommen'], gap: 'könntest', gapHint: 'können, Konjunktiv II, du', grammar: 'de.g.konjunktiv2-formen' },
      { id: 'de.b1.06.s17', l2: 'Ohne deine Hilfe wäre das unmöglich gewesen.', l1: 'Without your help that would have been impossible.', words: ['de.unmoeglich', 'de.sein'], gap: 'unmöglich' },
      { id: 'de.b1.06.s18', l2: 'Beeil dich, sonst kommen wir zu spät!', l1: 'Hurry up, otherwise we will be late!', alt1: ["Hurry, or else we'll be late!"], words: ['de.sich-beeilen', 'de.sonst', 'de.spaet'], gap: 'sonst' },
      { id: 'de.b1.06.s19', l2: 'Mein Rat: Löse das Problem sofort, sonst wird es größer.', l1: 'My advice: solve the problem at once, or it will get bigger.', words: ['de.rat', 'de.loesen', 'de.problem', 'de.sonst'], gap: 'Löse', gapHint: 'lösen, imperative du', grammar: 'de.g.imperativ' },
      { id: 'de.b1.06.s20', l2: 'Ich träume von einer Welt ohne Krieg; das wäre mein größter Wunsch.', l1: 'I dream of a world without war; that would be my greatest wish.', words: ['de.traeumen', 'de.welt', 'de.krieg', 'de.wunsch'], gap: 'träume', gapHint: 'träumen von + dative' },
      { id: 'de.b1.06.s21', l2: 'Gäbe es eine andere Möglichkeit, würde ich sie nehmen.', l1: 'If there were another possibility, I would take it.', words: ['de.es-gibt', 'de.moeglichkeit', 'de.nehmen'], gap: 'Gäbe', gapHint: 'es gibt, Konjunktiv II; condition without wenn', grammar: 'de.g.konjunktiv2-gebrauch' }
    ],
    dialogue: [
      { who: 'Leon', l2: 'Was würdest du machen, wenn du im Lotto gewinnen würdest?', l1: 'What would you do if you won the lottery?' },
      { who: 'Amira', l2: 'Ich würde sofort aufhören zu arbeiten und eine Weltreise machen. Und du?', l1: 'I would stop working immediately and travel round the world. And you?' },
      { who: 'Leon', l2: 'Ich hätte gern ein kleines Haus in den Bergen. Aber eine Million wäre dafür fast zu wenig!', l1: 'I would like a small house in the mountains. But a million would almost be too little for that!' },
      { who: 'Amira', l2: 'Dann solltest du vielleicht in Österreich suchen, nicht in der Schweiz.', l1: 'Then perhaps you should look in Austria, not in Switzerland.' },
      { who: 'Leon', l2: 'Guter Vorschlag. An deiner Stelle würde ich aber nicht ganz aufhören zu arbeiten.', l1: 'Good suggestion. But if I were you I would not stop working completely.' },
      { who: 'Amira', l2: 'Warum nicht? Es wäre doch schön, nie wieder früh aufzustehen.', l1: 'Why not? Surely it would be nice never to get up early again.' },
      { who: 'Leon', l2: 'Weil du nach drei Monaten unglücklich wärst. Du brauchst eine Aufgabe.', l1: 'Because after three months you would be unhappy. You need something to do.' },
      { who: 'Amira', l2: 'Könnte sein. Aber ich wünschte, ich hätte die Möglichkeit, das auszuprobieren!', l1: 'Could be. But I wish I had the chance to try it out!' }
    ]
  },
  {
    id: 'de.b1.07',
    level: 'B1',
    title: 'Environment and production: the passive',
    intro: 'Talk about how things are made, invented, recycled and destroyed. The passive (werden + Partizip II) is the voice of processes, instructions and news; this unit covers it in the present, Präteritum and Perfekt, with modal verbs and the alternative man.',
    grammar: [
      {
        id: 'de.g.passiv',
        title: 'The passive: werden + Partizip II',
        body: 'The passive puts the thing acted on into the subject position. It is formed with **werden** and the **Partizip II** at the end of the clause.\n\n| tense | example |\n|---|---|\n| Präsens | Das Auto **wird** in Wolfsburg **gebaut**. |\n| Präteritum | Das Telefon **wurde** 1876 **erfunden**. |\n| Perfekt | Die Brücke **ist** letztes Jahr **gebaut worden**. |\n| Futur / Konjunktiv II | Das Haus **wird / würde** renoviert **werden**. |\n\nNote the Perfekt: **ist … worden** (not *geworden*).\n\nThe person or thing doing the action is often left out; if named, use **von** + dative for a person or cause (**von Kolumbus, vom Wind**) and **durch** + accusative for a means or process (**durch Wind und Sonne, durch einen Unfall**).\n\nOnly the **accusative** object becomes the subject. Dative objects stay dative: **Mir wurde geholfen** (I was helped), **Den Kindern wird das Spiel erklärt**. Verbs without an object can form an impersonal passive: **Hier wird gebaut. Es wurde viel gelacht.**'
      },
      {
        id: 'de.g.passiv-modal-man',
        title: 'Passive with modal verbs; man as an alternative',
        body: 'With a modal verb the passive infinitive **Partizip II + werden** goes to the end:\n\n- **Der Müll muss getrennt werden.** (The rubbish must be separated.)\n- **Die Umwelt soll geschützt werden.**\n- **Das kann nicht repariert werden.**\n- Präteritum: **Das Problem konnte gelöst werden.**\n- In a subordinate clause the modal is last: **…, weil der Müll getrennt werden muss.**\n\nSpoken German often prefers the active with **man** (one, you, people): **Man trennt in Deutschland den Müll. Hier spricht man Deutsch. Man kann das nicht reparieren.** **man** is nominative only; its other forms are **einen** (accusative) and **einem** (dative).\n\nOther passive substitutes (B2): **sich lassen** (*Das lässt sich reparieren*), **sein + zu** (*Das ist zu beachten*), **-bar** (*trinkbar*).\n\nTypical environmental vocabulary: **Mülltrennung** (waste separation) with **Papier, Glas, Plastik / Verpackungen (gelber Sack), Bio, Restmüll**; **Pfand** (deposit on bottles).'
      }
    ],
    items: [
      { id: 'de.herstellen', l2: 'herstellen', l1: 'to manufacture; to produce', pos: 'v', forms: { 'er/sie/es': 'stellt her', 'Präteritum': 'stellte her', 'Partizip II': 'hergestellt' }, formsTitle: 'Formen (separable)', note: 'der Hersteller = manufacturer; hergestellt in Deutschland = made in Germany.' },
      { id: 'de.produzieren', l2: 'produzieren', l1: 'to produce', pos: 'v', forms: { 'er/sie/es': 'produziert', 'Partizip II': 'produziert' }, formsTitle: 'Formen (-ieren)', note: 'das Produkt, die Produktion, der Produzent.' },
      { id: 'de.bauen', l2: 'bauen', l1: 'to build', pos: 'v', forms: { 'ich': 'baue', 'er/sie/es': 'baut', 'Präteritum': 'baute', 'Partizip II': 'gebaut' }, formsTitle: 'Formen', note: 'die Baustelle = building site; der Bauer = farmer (unrelated).' },
      { id: 'de.erfinden', l2: 'erfinden', l1: 'to invent', pos: 'v', forms: { 'er/sie/es': 'erfindet', 'Präteritum': 'erfand', 'Partizip II': 'erfunden' }, formsTitle: 'Formen (inseparable, strong)', note: 'die Erfindung = invention; der Erfinder = inventor. Also to make up a story.' },
      { id: 'de.entwickeln', l2: 'entwickeln', l1: 'to develop', pos: 'v', forms: { 'er/sie/es': 'entwickelt', 'Präteritum': 'entwickelte', 'Partizip II': 'entwickelt' }, formsTitle: 'Formen (inseparable)', note: 'die Entwicklung = development; sich entwickeln = to develop (intransitive).' },
      { id: 'de.fabrik', l2: 'die Fabrik', l1: 'the factory', pos: 'n', gender: 'f', forms: { 'Plural': 'die Fabriken' }, note: 'Stress on the last syllable: Fa-BRIK. False friend: not "fabric" (der Stoff).' },
      { id: 'de.umwelt', l2: 'die Umwelt', l1: 'the environment', pos: 'n', gender: 'f', note: 'der Umweltschutz = environmental protection; umweltfreundlich = environmentally friendly.' },
      { id: 'de.muell', l2: 'der Müll', l1: 'the rubbish; the waste', pos: 'n', gender: 'm', alt1: ['the garbage; the trash'], note: 'der Mülleimer = bin; die Mülltonne = wheelie bin; Austria: der Mist; Switzerland: der Abfall, der Kehricht.' },
      { id: 'de.trennen', l2: 'trennen', l1: 'to separate; to sort (waste)', pos: 'v', forms: { 'ich': 'trenne', 'er/sie/es': 'trennt', 'Partizip II': 'getrennt' }, formsTitle: 'Formen', note: 'Müll trennen; sich trennen = to split up; getrennt zahlen = to pay separately.' },
      { id: 'de.recyceln', l2: 'recyceln', l1: 'to recycle', pos: 'v', forms: { 'er/sie/es': 'recycelt', 'Partizip II': 'recycelt' }, formsTitle: 'Formen', note: 'Pronounced as in English: ri-SAI-keln. Also wiederverwerten.' },
      { id: 'de.energie', l2: 'die Energie', l1: 'the energy', pos: 'n', gender: 'f', forms: { 'Plural': 'die Energien' }, note: 'erneuerbare Energien = renewables; die Energiewende = the energy transition.' },
      { id: 'de.strom', l2: 'der Strom', l1: 'the electricity; the (large) river; the current', pos: 'n', gender: 'm', forms: { 'Plural': 'die Ströme', 'Genitiv': 'des Stroms' }, note: 'Everyday word for electricity: Der Strom ist ausgefallen = There is a power cut. Also a big river (der Rhein ist ein Strom).' },
      { id: 'de.sonne', l2: 'die Sonne', l1: 'the sun', pos: 'n', gender: 'f', forms: { 'Plural': 'die Sonnen' }, note: 'Die Sonne scheint. die Solaranlage = solar panel installation.' },
      { id: 'de.wind', l2: 'der Wind', l1: 'the wind', pos: 'n', gender: 'm', forms: { 'Plural': 'die Winde', 'Genitiv': 'des Windes' }, note: 'Es ist windig. das Windrad = wind turbine.' },
      { id: 'de.klima', l2: 'das Klima', l1: 'the climate', pos: 'n', gender: 'n', note: 'der Klimawandel = climate change; der Klimaschutz = climate protection.' },
      { id: 'de.schuetzen', l2: 'schützen', l1: 'to protect', pos: 'v', forms: { 'ich': 'schütze', 'er/sie/es': 'schützt', 'Partizip II': 'geschützt' }, formsTitle: 'Formen', note: 'schützen vor + D = to protect from; der Schutz = protection.' },
      { id: 'de.verbrauchen', l2: 'verbrauchen', l1: 'to consume; to use up', pos: 'v', forms: { 'er/sie/es': 'verbraucht', 'Partizip II': 'verbraucht' }, formsTitle: 'Formen (inseparable)', note: 'der Verbrauch = consumption; der Verbraucher = consumer.' },
      { id: 'de.verpackung', l2: 'die Verpackung', l1: 'the packaging', pos: 'n', gender: 'f', forms: { 'Plural': 'die Verpackungen' }, note: 'verpacken = to pack, wrap. Plastic packaging goes in the gelber Sack / gelbe Tonne.' },
      { id: 'de.entdecken', l2: 'entdecken', l1: 'to discover', pos: 'v', forms: { 'er/sie/es': 'entdeckt', 'Präteritum': 'entdeckte', 'Partizip II': 'entdeckt' }, formsTitle: 'Formen (inseparable)', note: 'die Entdeckung = discovery. Not erfinden (invent).' },
      { id: 'de.zerstoeren', l2: 'zerstören', l1: 'to destroy', pos: 'v', forms: { 'er/sie/es': 'zerstört', 'Präteritum': 'zerstörte', 'Partizip II': 'zerstört' }, formsTitle: 'Formen (inseparable)', note: 'zer- means "to pieces": zerbrechen, zerreißen. die Zerstörung = destruction.' },
      { id: 'de.natur', l2: 'die Natur', l1: 'nature', pos: 'n', gender: 'f', note: 'in der Natur = in the countryside; der Naturschutz = conservation.' },
      { id: 'de.durch', l2: 'durch', l1: 'through; by (means of)', pos: 'prep', note: 'Always accusative: durch die Stadt. In the passive: the means or cause (durch Wind, durch einen Unfall).' }
    ],
    sentences: [
      { id: 'de.b1.07.s01', l2: 'In dieser Fabrik werden Autos hergestellt.', l1: 'Cars are manufactured in this factory.', words: ['de.fabrik', 'de.herstellen', 'de.werden'], gap: 'hergestellt', gapHint: 'Partizip II at the end', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s02', l2: 'Das Telefon wurde 1876 erfunden.', l1: 'The telephone was invented in 1876.', words: ['de.erfinden', 'de.werden'], gap: 'wurde', gapHint: 'werden, Präteritum', grammar: 'de.g.passiv', tts: 'Das Telefon wurde achtzehnhundertsechsundsiebzig erfunden.' },
      { id: 'de.b1.07.s03', l2: 'Der Müll muss getrennt werden.', l1: 'The rubbish has to be separated.', alt1: ['The waste must be sorted.'], words: ['de.muell', 'de.trennen', 'de.muessen'], gap: 'getrennt', gapHint: 'Partizip II + werden after a modal', grammar: 'de.g.passiv-modal-man' },
      { id: 'de.b1.07.s04', l2: 'In Deutschland wird viel Papier recycelt.', l1: 'In Germany a lot of paper is recycled.', words: ['de.recyceln', 'de.deutschland', 'de.viel'], gap: 'recycelt', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s05', l2: 'Die Brücke ist im letzten Jahr gebaut worden.', l1: 'The bridge was built last year.', alt1: ['The bridge has been built in the past year.'], words: ['de.bauen', 'de.letzte', 'de.jahr'], gap: 'worden', gapHint: 'Perfekt passive: ist … worden', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s06', l2: 'Der Strom wird durch Wind und Sonne produziert.', l1: 'The electricity is produced by wind and sun.', words: ['de.strom', 'de.durch', 'de.wind', 'de.sonne', 'de.produzieren'], gap: 'durch', gapHint: 'means or process', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s07', l2: 'Die Umwelt muss besser geschützt werden.', l1: 'The environment must be protected better.', words: ['de.umwelt', 'de.schuetzen', 'de.besser'], gap: 'geschützt', grammar: 'de.g.passiv-modal-man' },
      { id: 'de.b1.07.s08', l2: 'Amerika wurde 1492 von Kolumbus entdeckt.', l1: 'America was discovered by Columbus in 1492.', words: ['de.entdecken', 'de.werden'], gap: 'von', gapHint: 'agent: a person', grammar: 'de.g.passiv', tts: 'Amerika wurde vierzehnhundertzweiundneunzig von Kolumbus entdeckt.' },
      { id: 'de.b1.07.s09', l2: 'Jedes Jahr werden viele Wälder zerstört.', l1: 'Every year many forests are destroyed.', words: ['de.zerstoeren', 'de.jahr', 'de.viel'], gap: 'zerstört', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s10', l2: 'Dieses Medikament wurde in der Schweiz entwickelt.', l1: 'This medicine was developed in Switzerland.', words: ['de.medikament', 'de.entwickeln', 'de.schweiz'], gap: 'entwickelt', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s11', l2: 'Hier wird ein neues Haus gebaut.', l1: 'A new house is being built here.', words: ['de.bauen', 'de.haus'], gap: 'gebaut', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s12', l2: 'In reichen Ländern wird zu viel Energie verbraucht.', l1: 'In rich countries too much energy is consumed.', words: ['de.reich', 'de.land', 'de.energie', 'de.verbrauchen'], gap: 'verbraucht', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s13', l2: 'Die Verpackung wird aus Plastik hergestellt und kann recycelt werden.', l1: 'The packaging is made of plastic and can be recycled.', words: ['de.verpackung', 'de.herstellen', 'de.recyceln', 'de.koennen'], gap: 'Verpackung', grammar: 'de.g.passiv-modal-man' },
      { id: 'de.b1.07.s14', l2: 'Man trennt in Deutschland Glas, Papier und Plastik.', l1: 'In Germany people separate glass, paper and plastic.', alt1: ['Glass, paper and plastic are separated in Germany.'], words: ['de.trennen', 'de.deutschland'], gap: 'trennt', gapHint: 'man + 3rd person singular', grammar: 'de.g.passiv-modal-man' },
      { id: 'de.b1.07.s15', l2: 'Das Klima verändert sich, weil zu viel Kohlendioxid produziert wird.', l1: 'The climate is changing because too much carbon dioxide is produced.', words: ['de.klima', 'de.weil', 'de.produzieren'], gap: 'wird', gapHint: 'passive auxiliary at the end of the weil-clause', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s16', l2: 'Die Natur wird vom Menschen zerstört.', l1: 'Nature is being destroyed by humans.', words: ['de.natur', 'de.mensch', 'de.zerstoeren'], gap: 'vom', gapHint: 'von + dem: agent', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s17', l2: 'Wo werden diese Schuhe produziert? – In Portugal.', l1: 'Where are these shoes produced? – In Portugal.', words: ['de.produzieren', 'de.schuh', 'de.wo'], gap: 'produziert', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s18', l2: 'Die Energie der Sonne wird immer wichtiger.', l1: 'The energy of the sun is becoming more and more important.', words: ['de.energie', 'de.sonne', 'de.wichtig', 'de.werden'], gap: 'Sonne', grammar: 'de.g.genitiv' },
      { id: 'de.b1.07.s19', l2: 'Das alte Gebäude wurde abgerissen, und ein Park wurde gebaut.', l1: 'The old building was demolished, and a park was built.', words: ['de.alt', 'de.bauen', 'de.werden'], gap: 'gebaut', grammar: 'de.g.passiv' },
      { id: 'de.b1.07.s20', l2: 'Den Kindern wurde erklärt, warum man den Müll trennen muss.', l1: 'The children were told why one has to separate the rubbish.', words: ['de.kind', 'de.erklaeren', 'de.muell', 'de.trennen'], gap: 'Kindern', gapHint: 'dative object stays dative in the passive', grammar: 'de.g.passiv' }
    ],
    dialogue: [
      { who: 'Vermieterin', l2: 'Willkommen in der Wohnung! Eine Sache ist wichtig: Hier wird der Müll getrennt.', l1: 'Welcome to the flat! One thing is important: here the rubbish is separated.' },
      { who: 'Mieter', l2: 'Natürlich. Wie wird das gemacht?', l1: 'Of course. How is that done?' },
      { who: 'Vermieterin', l2: 'Papier kommt in die blaue Tonne, Verpackungen in den gelben Sack, Glas wird zum Container gebracht.', l1: 'Paper goes in the blue bin, packaging in the yellow bag, glass is taken to the container.' },
      { who: 'Mieter', l2: 'Und Flaschen? In meinem Land wird nichts recycelt.', l1: 'And bottles? In my country nothing is recycled.' },
      { who: 'Vermieterin', l2: 'Für viele Flaschen zahlt man Pfand. Das Geld bekommen Sie im Supermarkt zurück.', l1: 'For many bottles you pay a deposit. You get the money back at the supermarket.' },
      { who: 'Mieter', l2: 'Praktisch! Woher kommt eigentlich der Strom für das Haus?', l1: 'Practical! Where does the electricity for the house actually come from?' },
      { who: 'Vermieterin', l2: 'Er wird auf dem Dach durch Solarzellen produziert. So wird die Umwelt geschützt und Geld gespart.', l1: 'It is produced on the roof by solar cells. That way the environment is protected and money is saved.' }
    ]
  },
  {
    id: 'de.b1.08',
    level: 'B1',
    title: 'Plans and goals: infinitive clauses and time conjunctions',
    intro: 'Talk about intentions, purposes and the order of events. Infinitive clauses with zu, um … zu and ohne … zu, and the conjunctions bevor, nachdem, obwohl, damit, bis and seitdem give your German the structure of a fluent speaker.',
    grammar: [
      {
        id: 'de.g.infinitiv-zu',
        title: 'Infinitive clauses with zu',
        body: 'Many verbs, adjectives and nouns are followed by **zu + infinitive**, which goes to the end of its clause. A comma is usual (optional in short cases).\n\n- after verbs: **Ich versuche, jeden Tag zu lernen. Er hat aufgehört zu rauchen. Vergiss nicht, anzurufen! Wir haben vor, … zu … / uns entschieden, … zu …**\n- after **es ist + adjective**: **Es ist wichtig, pünktlich zu sein. Es ist schwer, sich daran zu gewöhnen.**\n- after nouns: **Ich habe keine Zeit / keine Lust, … zu …; die Möglichkeit / die Entscheidung, … zu …**\n\nWith a **separable verb**, **zu** goes between prefix and stem, written as one word: **anzurufen, aufzustehen, abzuschließen**. With a modal: **… ohne arbeiten zu müssen**.\n\nNo **zu** after modal verbs, after **lassen, sehen, hören, gehen** (*Ich gehe schwimmen*) and after **werden** (future).\n\n> The subject of the infinitive is the subject (or object) of the main verb; if the subjects differ, use **dass**: *Ich hoffe, dass du kommst.*'
      },
      {
        id: 'de.g.um-zu-damit',
        title: 'Purpose: um … zu and damit; ohne … zu, (an)statt … zu',
        body: '| | | |\n|---|---|---|\n| **um … zu** + infinitive | in order to (same subject) | **Ich lerne Deutsch, um in Wien zu arbeiten.** |\n| **damit** + clause (verb at end) | so that (any subject) | **Ich spare, damit meine Kinder studieren können.** |\n| **ohne … zu** | without -ing | **Sie ging, ohne ein Wort zu sagen.** |\n| **(an)statt … zu** | instead of -ing | **Statt zu arbeiten, schläft er.** |\n\n**um … zu** can only be used when the subject of both parts is the same; otherwise **damit** is required. **damit** can also be used with the same subject, but **um … zu** is more elegant. Do not confuse purpose **damit** with the pronoun adverb **damit** (= with it).'
      },
      {
        id: 'de.g.temporale-konjunktionen',
        title: 'Time conjunctions and the Plusquamperfekt',
        body: '| conjunction | meaning | example |\n|---|---|---|\n| **bevor** | before | Bevor ich frühstücke, laufe ich. |\n| **nachdem** | after | Nachdem er gegessen hatte, ging er. |\n| **während** | while | Während ich kochte, las sie. |\n| **bis** | until | Warte, bis ich zurückkomme. |\n| **seit / seitdem** | since | Seitdem ich hier wohne, bin ich glücklich. |\n| **sobald** | as soon as | Sobald ich ankomme, rufe ich an. |\n| **solange** | as long as | Solange es regnet, bleiben wir. |\n| **obwohl** | although (concession) | Obwohl es regnete, gingen wir. |\n\nAll send the verb to the end. After **nachdem** the first action is one tense further back: Plusquamperfekt (**hatte / war + Partizip II**) with Präteritum, or Perfekt with Präsens: **Nachdem er die Prüfung bestanden hatte, feierte er. Nachdem ich gegessen habe, gehe ich.**\n\nThe **Plusquamperfekt** (past perfect) is simply **hatte** or **war** + Partizip II: **Ich hatte schon gegessen, als er kam.**'
      }
    ],
    items: [
      { id: 'de.vorhaben', l2: 'vorhaben', l1: 'to intend; to have planned', pos: 'v', forms: { 'ich': 'habe vor', 'du': 'hast vor', 'er/sie/es': 'hat vor', 'Partizip II': 'vorgehabt' }, formsTitle: 'Formen (separable)', note: 'Was hast du heute vor? = What are your plans today? Ich habe vor, … zu …' },
      { id: 'de.ziel', l2: 'das Ziel', l1: 'the goal; the aim; the destination', pos: 'n', gender: 'n', forms: { 'Plural': 'die Ziele', 'Genitiv': 'des Ziels' }, note: 'ein Ziel erreichen = to reach a goal; das Reiseziel = destination; mit dem Ziel, … zu …' },
      { id: 'de.erreichen', l2: 'erreichen', l1: 'to reach; to achieve; to get hold of (someone)', pos: 'v', forms: { 'er/sie/es': 'erreicht', 'Partizip II': 'erreicht' }, formsTitle: 'Formen (inseparable)', note: 'den Zug erreichen = to catch the train; Sie erreichen mich unter … = You can reach me at …' },
      { id: 'de.versuchen', l2: 'versuchen', l1: 'to try; to attempt', pos: 'v', forms: { 'ich': 'versuche', 'er/sie/es': 'versucht', 'Partizip II': 'versucht' }, formsTitle: 'Formen (inseparable)', note: 'versuchen, … zu …; der Versuch = attempt, experiment. Tasting is probieren.' },
      { id: 'de.aufhoeren', l2: 'aufhören', l1: 'to stop (doing); to cease', pos: 'v', forms: { 'ich': 'höre auf', 'er/sie/es': 'hört auf', 'Partizip II': 'aufgehört' }, formsTitle: 'Formen (separable)', note: 'aufhören mit + D or aufhören, … zu …: Hör auf zu reden! Not stoppen (a vehicle).' },
      { id: 'de.vergessen', l2: 'vergessen', l1: 'to forget', pos: 'v', forms: { 'ich': 'vergesse', 'du': 'vergisst', 'er/sie/es': 'vergisst', 'Präteritum': 'vergaß', 'Partizip II': 'vergessen' }, formsTitle: 'Formen (inseparable, strong, e → i)', note: 'Participle identical to the infinitive. Vergiss nicht, … zu …!' },
      { id: 'de.sich-entscheiden', l2: 'sich entscheiden', l1: 'to decide; to make up one\'s mind', pos: 'v', forms: { 'ich': 'entscheide mich', 'er/sie/es': 'entscheidet sich', 'Präteritum': 'entschied sich', 'Partizip II': 'hat sich entschieden' }, formsTitle: 'Formen (reflexive, strong)', note: 'sich entscheiden für + A = to decide on; sich entscheiden, … zu … Non-reflexive entscheiden = to decide (a question).' },
      { id: 'de.entscheidung', l2: 'die Entscheidung', l1: 'the decision', pos: 'n', gender: 'f', forms: { 'Plural': 'die Entscheidungen' }, note: 'eine Entscheidung treffen = to make a decision (not machen).' },
      { id: 'de.zukunft', l2: 'die Zukunft', l1: 'the future', pos: 'n', gender: 'f', note: 'in der Zukunft / in Zukunft = in future; zukünftig = future (adj).' },
      { id: 'de.erfahrung', l2: 'die Erfahrung', l1: 'the experience (gained over time)', pos: 'n', gender: 'f', forms: { 'Plural': 'die Erfahrungen' }, note: 'Erfahrung haben / sammeln; die Erfahrung machen, dass … A single experience or event is das Erlebnis.' },
      { id: 'de.ausland', l2: 'das Ausland', l1: 'abroad; foreign countries', pos: 'n', gender: 'n', note: 'im Ausland = abroad; ins Ausland gehen = to go abroad. der Ausländer = foreigner. No plural.' },
      { id: 'de.verbessern', l2: 'verbessern', l1: 'to improve', pos: 'v', forms: { 'ich': 'verbessere', 'er/sie/es': 'verbessert', 'Partizip II': 'verbessert' }, formsTitle: 'Formen (inseparable)', note: 'sich verbessern = to get better; die Verbesserung = improvement; also to correct.' },
      { id: 'de.sich-gewoehnen', l2: 'sich gewöhnen', l1: 'to get used (to)', pos: 'v', forms: { 'ich': 'gewöhne mich', 'er/sie/es': 'gewöhnt sich', 'Partizip II': 'hat sich gewöhnt' }, formsTitle: 'Formen (reflexive)', note: 'sich gewöhnen an + A: Ich habe mich an das Wetter gewöhnt. gewöhnt sein an = to be used to.' },
      { id: 'de.bevor', l2: 'bevor', l1: 'before (conjunction)', pos: 'conj', note: 'Verb at the end. The preposition is vor: vor dem Essen.' },
      { id: 'de.nachdem', l2: 'nachdem', l1: 'after (conjunction)', pos: 'conj', note: 'Usually with Plusquamperfekt: Nachdem er gegangen war, … The preposition is nach.' },
      { id: 'de.obwohl', l2: 'obwohl', l1: 'although; even though', pos: 'conj', note: 'Verb at the end. The adverb equivalent is trotzdem (nevertheless).' },
      { id: 'de.damit', l2: 'damit', l1: 'so that (purpose); with it', pos: 'conj', note: 'As a conjunction: verb at the end. As a pronoun adverb: Was machst du damit? = What are you doing with it?' },
      { id: 'de.bis', l2: 'bis', l1: 'until; by (a deadline); as far as', pos: 'conj', note: 'Conjunction (bis ich komme) and preposition with accusative (bis nächsten Montag, bis Berlin). Bis bald! = See you soon!' },
      { id: 'de.seitdem', l2: 'seitdem', l1: 'since (then); ever since', pos: 'conj', note: 'Conjunction (verb at end) or adverb: Seitdem habe ich ihn nicht gesehen. The preposition is seit.' },
      { id: 'de.um-zu', l2: 'um … zu', l1: 'in order to', pos: 'phrase', note: 'Only when both parts share a subject: Ich lerne, um zu bestehen. Otherwise damit.' },
      { id: 'de.ohne-zu', l2: 'ohne … zu', l1: 'without (doing)', pos: 'phrase', note: 'Sie ging, ohne zu grüßen. With a noun: ohne + accusative (ohne dich).' },
      { id: 'de.ziehen', l2: 'ziehen', l1: 'to pull; to move (house)', pos: 'v', forms: { 'ich': 'ziehe', 'er/sie/es': 'zieht', 'Präteritum': 'zog', 'Partizip II (pull)': 'hat gezogen', 'Partizip II (move)': 'ist gezogen' }, formsTitle: 'Formen (strong)', note: 'nach Berlin ziehen = to move to Berlin (sein); umziehen = to move house; einziehen / ausziehen = move in / out.' }
    ],
    sentences: [
      { id: 'de.b1.08.s01', l2: 'Ich habe vor, nächstes Jahr im Ausland zu studieren.', l1: 'I intend to study abroad next year.', alt1: ['I am planning to study abroad next year.'], words: ['de.vorhaben', 'de.ausland', 'de.studieren'], gap: 'zu', gapHint: 'zu + infinitive', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s02', l2: 'Er hat endlich aufgehört zu rauchen.', l1: 'He has finally stopped smoking.', words: ['de.aufhoeren'], gap: 'aufgehört', gapHint: 'aufhören, Partizip II', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s03', l2: 'Vergiss nicht, die Tür abzuschließen!', l1: 'Do not forget to lock the door!', alt1: ["Don't forget to lock the door!"], words: ['de.vergessen', 'de.tuer'], gap: 'abzuschließen', gapHint: 'separable verb: zu goes inside', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s04', l2: 'Ich lerne Deutsch, um in Österreich zu arbeiten.', l1: 'I am learning German in order to work in Austria.', words: ['de.um-zu', 'de.lernen', 'de.oesterreich', 'de.arbeiten'], gap: 'um', gapHint: 'purpose, same subject', grammar: 'de.g.um-zu-damit' },
      { id: 'de.b1.08.s05', l2: 'Sie ging weg, ohne ein Wort zu sagen.', l1: 'She left without saying a word.', words: ['de.ohne-zu', 'de.gehen', 'de.sagen'], gap: 'ohne', grammar: 'de.g.um-zu-damit' },
      { id: 'de.b1.08.s06', l2: 'Ich spare Geld, damit meine Kinder studieren können.', l1: 'I am saving money so that my children can go to university.', words: ['de.damit', 'de.geld', 'de.kind', 'de.studieren'], gap: 'damit', gapHint: 'purpose, different subject', grammar: 'de.g.um-zu-damit' },
      { id: 'de.b1.08.s07', l2: 'Wir haben uns entschieden, nach Berlin zu ziehen.', l1: 'We have decided to move to Berlin.', words: ['de.sich-entscheiden', 'de.ziehen'], gap: 'entschieden', gapHint: 'sich entscheiden, Partizip II', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s08', l2: 'Bevor ich frühstücke, laufe ich eine halbe Stunde.', l1: 'Before I have breakfast, I run for half an hour.', words: ['de.bevor', 'de.laufen'], gap: 'Bevor', grammar: 'de.g.temporale-konjunktionen' },
      { id: 'de.b1.08.s09', l2: 'Nachdem er die Prüfung bestanden hatte, feierte er mit Freunden.', l1: 'After he had passed the exam, he celebrated with friends.', words: ['de.nachdem', 'de.pruefung', 'de.bestehen', 'de.freund'], gap: 'hatte', gapHint: 'Plusquamperfekt after nachdem', grammar: 'de.g.temporale-konjunktionen' },
      { id: 'de.b1.08.s10', l2: 'Obwohl es regnete, sind wir wandern gegangen.', l1: 'Although it was raining, we went hiking.', words: ['de.obwohl', 'de.regnen', 'de.gehen'], gap: 'Obwohl', grammar: 'de.g.temporale-konjunktionen' },
      { id: 'de.b1.08.s11', l2: 'Warte hier, bis ich zurückkomme.', l1: 'Wait here until I come back.', words: ['de.warten', 'de.bis', 'de.kommen'], gap: 'bis', grammar: 'de.g.temporale-konjunktionen' },
      { id: 'de.b1.08.s12', l2: 'Mein Ziel ist es, fließend Deutsch zu sprechen.', l1: 'My goal is to speak German fluently.', words: ['de.ziel', 'de.deutsch', 'de.sprechen'], gap: 'Ziel', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s13', l2: 'Ich versuche, jeden Tag zehn neue Wörter zu lernen.', l1: 'I try to learn ten new words every day.', words: ['de.versuchen', 'de.lernen', 'de.zehn'], gap: 'versuche', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s14', l2: 'Es ist schwer, sich an das kalte Wetter zu gewöhnen.', l1: 'It is hard to get used to the cold weather.', words: ['de.sich-gewoehnen', 'de.kalt', 'de.wetter'], gap: 'gewöhnen', gapHint: 'sich gewöhnen an + accusative', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s15', l2: 'Die Entscheidung, ins Ausland zu gehen, war richtig.', l1: 'The decision to go abroad was right.', words: ['de.entscheidung', 'de.ausland', 'de.richtig'], gap: 'Entscheidung', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s16', l2: 'Ich habe die Erfahrung gemacht, dass man im Ausland viel über sich selbst lernt.', l1: 'I have found from experience that you learn a lot about yourself abroad.', words: ['de.erfahrung', 'de.ausland', 'de.lernen'], gap: 'Erfahrung' },
      { id: 'de.b1.08.s17', l2: 'Um mein Deutsch zu verbessern, lese ich jeden Tag Zeitung.', l1: 'To improve my German, I read the newspaper every day.', words: ['de.um-zu', 'de.verbessern', 'de.zeitung', 'de.lesen'], gap: 'verbessern', grammar: 'de.g.um-zu-damit' },
      { id: 'de.b1.08.s18', l2: 'In der Zukunft möchte ich weniger arbeiten und mehr reisen.', l1: 'In the future I would like to work less and travel more.', words: ['de.zukunft', 'de.arbeiten', 'de.reisen'], gap: 'Zukunft' },
      { id: 'de.b1.08.s19', l2: 'Wir haben vor, unser Ziel bis zum Sommer zu erreichen.', l1: 'We intend to reach our goal by the summer.', words: ['de.vorhaben', 'de.ziel', 'de.erreichen', 'de.bis'], gap: 'erreichen', grammar: 'de.g.infinitiv-zu' },
      { id: 'de.b1.08.s20', l2: 'Seitdem ich in Hamburg wohne, fühle ich mich wohl.', l1: 'Since I have been living in Hamburg, I have felt at home.', words: ['de.seitdem', 'de.wohnen', 'de.sich-fuehlen'], gap: 'Seitdem', grammar: 'de.g.temporale-konjunktionen' },
      { id: 'de.b1.08.s21', l2: 'Statt zu arbeiten, saß er den ganzen Tag vor dem Fernseher.', l1: 'Instead of working, he sat in front of the television all day.', words: ['de.statt', 'de.arbeiten', 'de.sitzen'], gap: 'Statt', grammar: 'de.g.um-zu-damit' }
    ],
    dialogue: [
      { who: 'Berater', l2: 'Was haben Sie nach dem Studium vor, Frau Kaya?', l1: 'What do you intend to do after your degree, Ms Kaya?' },
      { who: 'Frau Kaya', l2: 'Ich habe mich entschieden, ein Jahr ins Ausland zu gehen, um Erfahrung zu sammeln.', l1: 'I have decided to go abroad for a year in order to gain experience.' },
      { who: 'Berater', l2: 'Gute Idee. Wohin möchten Sie?', l1: 'Good idea. Where would you like to go?' },
      { who: 'Frau Kaya', l2: 'In die Schweiz. Bevor ich mich bewerbe, muss ich aber mein Französisch verbessern.', l1: 'To Switzerland. But before I apply I have to improve my French.' },
      { who: 'Berater', l2: 'Dann empfehle ich Ihnen einen Intensivkurs, damit Sie bis zum Sommer fit sind.', l1: 'Then I recommend an intensive course so that you are ready by the summer.' },
      { who: 'Frau Kaya', l2: 'Obwohl ich wenig Zeit habe, versuche ich das. Mein Ziel ist es, im September anzufangen.', l1: 'Although I have little time, I will try. My goal is to start in September.' },
      { who: 'Berater', l2: 'Vergessen Sie nicht, sich rechtzeitig um eine Wohnung zu kümmern. Nachdem Sie den Vertrag haben, wird das leichter.', l1: 'Do not forget to see about a flat in good time. After you have the contract, that becomes easier.' }
    ]
  },
  {
    id: 'de.b1.09',
    level: 'B1',
    title: 'Everyday organisation: word order, weak nouns and particles',
    intro: 'Put the middle of the sentence in the right order (time before manner before place), master the masculine nouns that add -n in every case, and start using the small words — doch, mal, eigentlich, nämlich — that make German sound natural.',
    grammar: [
      {
        id: 'de.g.tekamolo',
        title: 'Word order in the middle field: TeKaMoLo',
        body: 'Between the verb (position 2) and the end of the clause, adverbials follow the order **Te–Ka–Mo–Lo**: **temporal** (when), **kausal** (why), **modal** (how), **lokal** (where):\n\n**Ich fahre | morgen | wegen der Prüfung | mit dem Zug | nach Wien.**\n\nOther rules of the middle field:\n- **Pronouns come first**, straight after the verb (or after a noun subject): **Gestern hat er ihr das Buch gegeben.** Among pronouns: nominative, accusative, dative: **Er hat es ihr gegeben.**\n- **Dative noun before accusative noun**: **Er gibt dem Nachbarn den Schlüssel.** An accusative pronoun precedes a dative noun: **Er gibt ihn dem Nachbarn.**\n- **Known before new**: definite before indefinite information.\n- **nicht** stands before the part it negates, otherwise at the end before any infinitive or participle: **Sie hat die Prüfung leider nicht bestanden.**\n\nAnything can be moved to position 1 for emphasis; the verb stays second and the rest keeps its order.'
      },
      {
        id: 'de.g.n-deklination',
        title: 'Weak masculine nouns (n-declension)',
        body: 'A group of masculine nouns takes **-(e)n** in every case except the nominative singular. They are mostly male persons and animals.\n\n| | singular | plural |\n|---|---|---|\n| nominative | der Nachbar | die Nachbarn |\n| accusative | den Nachbar**n** | die Nachbarn |\n| dative | dem Nachbar**n** | den Nachbarn |\n| genitive | des Nachbar**n** | der Nachbarn |\n\nMembers: nouns ending in **-e** (**der Kollege, der Kunde, der Junge, der Name**), many in **-ent, -ant, -ist, -at** (**der Student, der Praktikant, der Journalist, der Soldat, der Automat**), and **der Mensch, der Herr** (den Herrn, plural die Herren), **der Bauer, der Nachbar**.\n\n**Ich kenne den Studenten. Ich helfe dem Kunden. Das Auto des Nachbarn. Guten Tag, Herr Müller! – Ich suche Herrn Müller.**\n\n**der Name, der Gedanke, der Glaube, der Friede(n)** add **-ns** in the genitive: *des Namens*.'
      },
      {
        id: 'de.g.partikeln-konnektoren',
        title: 'Connecting adverbs and the first modal particles',
        body: 'Adverbs in position 1 push the verb to position 2: **Trotzdem gingen wir. Außerdem ist es billig. Allerdings war es kalt.**\n\n| | |\n|---|---|\n| **trotzdem** | nevertheless |\n| **allerdings** | however, admittedly |\n| **außerdem** | besides, in addition |\n| **nämlich** | namely; you see (gives the reason, **never** in position 1): *Ich komme nicht, ich bin nämlich krank.* |\n| **inzwischen** | meanwhile, by now |\n| **neulich** | the other day |\n\nModal particles have no translation; they colour the sentence:\n- **doch**: contradiction or encouragement: **Komm doch mit!** (go on, come along); **Das ist doch klar.**\n- **mal**: softens a request: **Zeig mal! Komm mal her.**\n- **eigentlich**: actually, by the way: **Was machst du eigentlich beruflich?**\n- **überhaupt**: at all: **Hast du überhaupt zugehört?**\n- **ja**: shared knowledge: **Du weißt ja, …**\n\nThe full set is treated at C1.'
      }
    ],
    items: [
      { id: 'de.nachbar', l2: 'der Nachbar', l1: 'the neighbour (male)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Nachbarn', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Nachbarn', 'feminine': 'die Nachbarin' }, note: 'Weak noun. die Nachbarschaft = neighbourhood.' },
      { id: 'de.kunde', l2: 'der Kunde', l1: 'the customer (male)', pos: 'n', gender: 'm', forms: { 'Plural': 'die Kunden', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Kunden', 'feminine': 'die Kundin' }, note: 'Weak noun. der Kundendienst = customer service.' },
      { id: 'de.herr', l2: 'der Herr', l1: 'the gentleman; Mr; the lord', pos: 'n', gender: 'm', forms: { 'Plural': 'die Herren', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Herrn' }, note: 'Weak noun with -n in the singular and -en in the plural: Guten Tag, Herr Braun. Ich suche Herrn Braun. Sehr geehrte Damen und Herren.' },
      { id: 'de.junge', l2: 'der Junge', l1: 'the boy', pos: 'n', gender: 'm', forms: { 'Plural': 'die Jungen', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Jungen' }, note: 'Weak noun. Austria and Switzerland: der Bub.' },
      { id: 'de.journalist', l2: 'der Journalist', l1: 'the journalist', pos: 'n', gender: 'm', forms: { 'Plural': 'die Journalisten', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Journalisten', 'feminine': 'die Journalistin' }, note: 'Weak noun; French pronunciation of j.' },
      { id: 'de.praktikant', l2: 'der Praktikant', l1: 'the intern; the trainee', pos: 'n', gender: 'm', forms: { 'Plural': 'die Praktikanten', 'Akkusativ/Dativ/Genitiv': 'den/dem/des Praktikanten', 'feminine': 'die Praktikantin' }, note: 'Weak noun. das Praktikum = internship.' },
      { id: 'de.neulich', l2: 'neulich', l1: 'the other day; recently', pos: 'adv', note: 'For a single recent occasion. in letzter Zeit = lately (period).' },
      { id: 'de.vorher', l2: 'vorher', l1: 'before (that); beforehand', pos: 'adv', note: 'Adverb; the conjunction is bevor, the preposition vor.' },
      { id: 'de.inzwischen', l2: 'inzwischen', l1: 'meanwhile; by now; in the meantime', pos: 'adv', alt2: ['mittlerweile'] },
      { id: 'de.regelmaessig', l2: 'regelmäßig', l1: 'regular; regularly', pos: 'adj', note: 'die Regel = rule; in der Regel = as a rule.' },
      { id: 'de.meistens', l2: 'meistens', l1: 'mostly; usually', pos: 'adv', note: 'From meist. Also meist in writing.' },
      { id: 'de.selten', l2: 'selten', l1: 'seldom; rarely', pos: 'adv', note: 'Also adjective: ein seltenes Tier.' },
      { id: 'de.kaum', l2: 'kaum', l1: 'hardly; barely', pos: 'adv', note: 'Ich habe kaum geschlafen. kaum … da = no sooner … than.' },
      { id: 'de.ziemlich', l2: 'ziemlich', l1: 'quite; fairly; rather', pos: 'adv', note: 'ziemlich teuer = pretty expensive. Not "quite" in the sense of completely (ganz).' },
      { id: 'de.allerdings', l2: 'allerdings', l1: 'however; admittedly; though', pos: 'adv', note: 'Also strong agreement: Allerdings! = Absolutely!' },
      { id: 'de.trotzdem', l2: 'trotzdem', l1: 'nevertheless; all the same', pos: 'adv', note: 'Adverb (verb second). The conjunction is obwohl.' },
      { id: 'de.ausserdem', l2: 'außerdem', l1: 'besides; in addition; moreover', pos: 'adv' },
      { id: 'de.naemlich', l2: 'nämlich', l1: 'namely; you see (giving a reason)', pos: 'adv', note: 'Never in position 1. Ich bleibe hier, ich bin nämlich müde = I am staying, you see, I am tired.' },
      { id: 'de.eigentlich', l2: 'eigentlich', l1: 'actually; really; by the way', pos: 'adv', note: 'Particle in questions: Wie alt bist du eigentlich? As adjective: der eigentliche Grund = the real reason.' },
      { id: 'de.ueberhaupt', l2: 'überhaupt', l1: 'at all; in general; anyway', pos: 'adv', note: 'überhaupt nicht = not at all; Hast du überhaupt Zeit? = Do you even have time?' },
      { id: 'de.doch', l2: 'doch', l1: 'yes (contradicting a negative); but; after all (particle)', pos: 'adv', note: 'Answers a negative question positively: Kommst du nicht? – Doch! As a particle: Komm doch mit!' },
      { id: 'de.mal', l2: 'mal', l1: 'just (softening a request); once; times (multiplication)', pos: 'adv', note: 'Short for einmal. Zeig mal! Komm mal her! drei mal vier = three times four.' }
    ],
    sentences: [
      { id: 'de.b1.09.s01', l2: 'Ich fahre morgen wegen der Prüfung mit dem Zug nach Wien.', l1: 'Tomorrow I am taking the train to Vienna because of the exam.', words: ['de.fahren', 'de.morgen', 'de.wegen', 'de.zug'], gap: 'morgen', gapHint: 'temporal comes first', grammar: 'de.g.tekamolo' },
      { id: 'de.b1.09.s02', l2: 'Er hat gestern dem Nachbarn den Schlüssel gegeben.', l1: 'Yesterday he gave the neighbour the key.', words: ['de.nachbar', 'de.geben', 'de.gestern'], gap: 'Nachbarn', gapHint: 'weak noun, dative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s03', l2: 'Hast du den Kunden angerufen? – Ja, ich habe ihn vorher angerufen.', l1: 'Did you call the customer? – Yes, I called him beforehand.', words: ['de.kunde', 'de.anrufen', 'de.vorher'], gap: 'Kunden', gapHint: 'weak noun, accusative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s04', l2: 'Herrn Meier habe ich neulich im Supermarkt getroffen.', l1: 'I met Mr Meier in the supermarket the other day.', words: ['de.herr', 'de.neulich', 'de.treffen', 'de.supermarkt'], gap: 'Herrn', gapHint: 'der Herr, accusative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s05', l2: 'Der Journalist stellte dem Praktikanten viele Fragen.', l1: 'The journalist asked the intern many questions.', words: ['de.journalist', 'de.stellen', 'de.praktikant'], gap: 'Praktikanten', gapHint: 'weak noun, dative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s06', l2: 'Inzwischen wohne ich seit drei Jahren in Leipzig.', l1: 'By now I have been living in Leipzig for three years.', words: ['de.inzwischen', 'de.wohnen', 'de.seit'], gap: 'Inzwischen', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s07', l2: 'Ich gehe regelmäßig schwimmen, meistens am frühen Morgen.', l1: 'I go swimming regularly, usually early in the morning.', words: ['de.regelmaessig', 'de.meistens', 'de.gehen'], gap: 'regelmäßig' },
      { id: 'de.b1.09.s08', l2: 'Wir essen selten Fleisch und trinken kaum Alkohol.', l1: 'We seldom eat meat and hardly drink any alcohol.', words: ['de.selten', 'de.kaum', 'de.essen', 'de.trinken'], gap: 'kaum' },
      { id: 'de.b1.09.s09', l2: 'Das Essen war ziemlich teuer, allerdings auch sehr gut.', l1: 'The meal was quite expensive, though also very good.', words: ['de.ziemlich', 'de.teuer', 'de.allerdings'], gap: 'allerdings', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s10', l2: 'Es regnete, trotzdem gingen wir spazieren.', l1: 'It was raining; nevertheless we went for a walk.', words: ['de.regnen', 'de.trotzdem', 'de.gehen'], gap: 'trotzdem', gapHint: 'adverb: verb follows', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s11', l2: 'Die Wohnung ist schön; außerdem liegt sie sehr zentral.', l1: 'The flat is nice; besides, it is very central.', words: ['de.ausserdem', 'de.schoen', 'de.liegen'], gap: 'außerdem', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s12', l2: 'Ich kann heute nicht kommen, ich habe nämlich keine Zeit.', l1: 'I cannot come today; you see, I have no time.', words: ['de.naemlich', 'de.koennen', 'de.zeit'], gap: 'nämlich', gapHint: 'never in first position', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s13', l2: 'Was machst du eigentlich beruflich?', l1: 'What do you actually do for a living?', words: ['de.eigentlich', 'de.machen', 'de.was'], gap: 'eigentlich', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s14', l2: 'Hast du mir überhaupt zugehört?', l1: 'Were you even listening to me?', alt1: ['Did you listen to me at all?'], words: ['de.ueberhaupt', 'de.hoeren', 'de.mir'], gap: 'überhaupt', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s15', l2: 'Komm doch mal vorbei, wenn du Zeit hast!', l1: 'Do drop by some time when you have a moment!', words: ['de.doch', 'de.mal', 'de.kommen', 'de.wenn'], gap: 'doch', gapHint: 'encouraging particle', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s16', l2: 'Der Junge gibt dem Herrn den Ball zurück.', l1: 'The boy gives the ball back to the gentleman.', words: ['de.junge', 'de.herr', 'de.geben'], gap: 'Herrn', gapHint: 'der Herr, dative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s17', l2: 'Ich habe es ihm gestern Abend im Café erklärt.', l1: 'I explained it to him last night at the café.', words: ['de.erklaeren', 'de.gestern', 'de.cafe'], gap: 'ihm', gapHint: 'pronouns first: accusative before dative', grammar: 'de.g.tekamolo' },
      { id: 'de.b1.09.s18', l2: 'Sie hat die Prüfung leider nicht bestanden.', l1: 'Unfortunately she did not pass the exam.', words: ['de.pruefung', 'de.leider', 'de.nicht', 'de.bestehen'], gap: 'nicht', gapHint: 'nicht before the participle', grammar: 'de.g.tekamolo' },
      { id: 'de.b1.09.s19', l2: 'Kommst du nicht mit? – Doch, ich komme mit!', l1: 'Are you not coming along? – Yes, I am coming!', alt1: ["Aren't you coming? – Yes I am!"], words: ['de.doch', 'de.kommen', 'de.mit'], gap: 'Doch', gapHint: 'positive answer to a negative question', grammar: 'de.g.partikeln-konnektoren' },
      { id: 'de.b1.09.s20', l2: 'Ich kenne den Menschen nicht, der dort mit dem Nachbarn spricht.', l1: 'I do not know the person who is talking to the neighbour over there.', words: ['de.kennen', 'de.mensch', 'de.nachbar', 'de.sprechen'], gap: 'Menschen', gapHint: 'weak noun, accusative', grammar: 'de.g.n-deklination' },
      { id: 'de.b1.09.s21', l2: 'Meistens frühstücke ich schnell in der Küche, heute allerdings gemütlich auf dem Balkon.', l1: 'Usually I have a quick breakfast in the kitchen; today, however, a leisurely one on the balcony.', words: ['de.meistens', 'de.schnell', 'de.kueche', 'de.allerdings'], gap: 'Meistens', grammar: 'de.g.tekamolo' }
    ],
    dialogue: [
      { who: 'Frau Lenz', l2: 'Guten Tag, ich suche Herrn Weber. Ist er da?', l1: 'Good day, I am looking for Mr Weber. Is he in?' },
      { who: 'Praktikant', l2: 'Herr Weber ist leider gerade bei einem Kunden. Kann ich Ihnen helfen? Ich bin der neue Praktikant.', l1: 'Mr Weber is unfortunately with a customer at the moment. Can I help you? I am the new intern.' },
      { who: 'Frau Lenz', l2: 'Vielleicht. Ich habe neulich eine Rechnung bekommen, die ich eigentlich schon bezahlt hatte.', l1: 'Perhaps. The other day I received an invoice that I had actually already paid.' },
      { who: 'Praktikant', l2: 'Das tut mir leid. Haben Sie die Rechnung mal dabei?', l1: 'I am sorry about that. Do you happen to have the invoice with you?' },
      { who: 'Frau Lenz', l2: 'Ja, hier. Ich habe sie vorher noch einmal geprüft; außerdem habe ich den Kontoauszug mitgebracht.', l1: 'Yes, here. I checked it once more beforehand; besides, I have brought the bank statement.' },
      { who: 'Praktikant', l2: 'Inzwischen sehe ich das Problem: Die Zahlung wurde dem falschen Kunden zugeordnet.', l1: 'I now see the problem: the payment was assigned to the wrong customer.' },
      { who: 'Frau Lenz', l2: 'Dann ist ja alles klar. Trotzdem möchte ich eine Bestätigung, nämlich schriftlich.', l1: 'Then everything is clear. Nevertheless I would like a confirmation, in writing, that is.' },
      { who: 'Praktikant', l2: 'Natürlich. Die schicke ich Ihnen heute noch per E-Mail.', l1: 'Of course. I will send it to you by email today.' }
    ]
  }
]);
