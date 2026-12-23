/* Ciao Gigi — Italian content for ages 5–6.
   Everything is spoken; text is incidental. Pictures are OpenMoji codes (kids/img/<code>.svg).
   Word: { id, it (spoken + shown), en (for grown-ups and the helper voice), pic }
   Sentence: { it, en, pics: [codes] } — a little scene of 1–3 pictures. */
KIDS.lang('it', {
  name: 'Italiano', english: 'Italian', flag: '1F1EE-1F1F9',
  praise: ['Bravo!', 'Bravissimo!', 'Perfetto!', 'Evviva!', 'Sì, giusto!', 'Benissimo!', 'Che brava!'],
  again: ['Quasi! Riprova.', 'Mmm, no. Riprova!'],
  extra: ['Ciao! Sono Gigi!', 'Andiamo!', 'Quanti?', 'Ascolta!', 'Trova!', 'Ripeti con me!'],
  topics: [
    { id: 'ciao', title: 'Hello!', it: 'Ciao!', icon: '1F44B', color: '#FFB703',
      words: [
        { id: 'ciao', it: 'ciao', en: 'hello', pic: '1F44B' },
        { id: 'buongiorno', it: 'buongiorno', en: 'good morning', pic: '1F31E' },
        { id: 'buonanotte', it: 'buonanotte', en: 'good night', pic: '1F319' },
        { id: 'grazie', it: 'grazie', en: 'thank you', pic: '1F64F' },
        { id: 'perfavore', it: 'per favore', en: 'please', pic: '1F932' },
        { id: 'si', it: 'sì', en: 'yes', pic: '1F44D' },
        { id: 'no', it: 'no', en: 'no', pic: '1F44E' },
        { id: 'amici', it: 'gli amici', en: 'friends', pic: '1F46B' }
      ],
      sentences: [
        { it: 'Ciao! Come stai?', en: 'Hi! How are you?', pics: ['1F44B', '1F60A'] },
        { it: 'Sto bene, grazie!', en: 'I am well, thank you!', pics: ['1F60A', '1F64F'] },
        { it: 'Come ti chiami?', en: 'What is your name?', pics: ['2753', '1F642'] },
        { it: 'Mi chiamo Gigi.', en: 'My name is Gigi.', pics: ['1F431', '1F3F7'] }
      ] },

    { id: 'animali', title: 'Animals', it: 'Gli animali', icon: '1F431', color: '#FB8500',
      words: [
        { id: 'gatto', it: 'il gatto', en: 'the cat', pic: '1F431' },
        { id: 'cane', it: 'il cane', en: 'the dog', pic: '1F436' },
        { id: 'coniglio', it: 'il coniglio', en: 'the rabbit', pic: '1F430' },
        { id: 'mucca', it: 'la mucca', en: 'the cow', pic: '1F42E' },
        { id: 'maiale', it: 'il maiale', en: 'the pig', pic: '1F437' },
        { id: 'pecora', it: 'la pecora', en: 'the sheep', pic: '1F411' },
        { id: 'cavallo', it: 'il cavallo', en: 'the horse', pic: '1F434' },
        { id: 'gallina', it: 'la gallina', en: 'the hen', pic: '1F414' },
        { id: 'anatra', it: "l'anatra", en: 'the duck', pic: '1F986' },
        { id: 'topo', it: 'il topo', en: 'the mouse', pic: '1F42D' }
      ],
      sentences: [
        { it: 'Il gatto dorme.', en: 'The cat is sleeping.', pics: ['1F431', '1F4A4'] },
        { it: 'Il cane corre.', en: 'The dog is running.', pics: ['1F436', '1F3C3'] },
        { it: "La mucca mangia l'erba.", en: 'The cow eats the grass.', pics: ['1F42E', '1F33F'] },
        { it: 'Il coniglio salta.', en: 'The rabbit is jumping.', pics: ['1F430', '1F938'] }
      ] },

    { id: 'colori', title: 'Colours', it: 'I colori', icon: '1F308', color: '#8ECAE6',
      words: [
        { id: 'rosso', it: 'rosso', en: 'red', pic: '1F534' },
        { id: 'blu', it: 'blu', en: 'blue', pic: '1F535' },
        { id: 'giallo', it: 'giallo', en: 'yellow', pic: '1F7E1' },
        { id: 'verde', it: 'verde', en: 'green', pic: '1F7E2' },
        { id: 'arancione', it: 'arancione', en: 'orange', pic: '1F7E0' },
        { id: 'viola', it: 'viola', en: 'purple', pic: '1F7E3' },
        { id: 'rosa', it: 'rosa', en: 'pink', pic: '1FA77' },
        { id: 'marrone', it: 'marrone', en: 'brown', pic: '1F7E4' },
        { id: 'nero', it: 'nero', en: 'black', pic: '26AB' },
        { id: 'bianco', it: 'bianco', en: 'white', pic: '26AA' }
      ],
      sentences: [
        { it: 'La mela è rossa.', en: 'The apple is red.', pics: ['1F34E', '1F534'] },
        { it: 'La banana è gialla.', en: 'The banana is yellow.', pics: ['1F34C', '1F7E1'] },
        { it: 'Il mare è blu.', en: 'The sea is blue.', pics: ['1F30A', '1F535'] },
        { it: "L'erba è verde.", en: 'The grass is green.', pics: ['1F33F', '1F7E2'] }
      ] },

    { id: 'numeri', title: 'Numbers', it: 'I numeri', icon: '1F522', color: '#219EBC',
      words: [
        { id: 'uno', it: 'uno', en: 'one', pic: '0031-FE0F-20E3', count: 1 },
        { id: 'due', it: 'due', en: 'two', pic: '0032-FE0F-20E3', count: 2 },
        { id: 'tre', it: 'tre', en: 'three', pic: '0033-FE0F-20E3', count: 3 },
        { id: 'quattro', it: 'quattro', en: 'four', pic: '0034-FE0F-20E3', count: 4 },
        { id: 'cinque', it: 'cinque', en: 'five', pic: '0035-FE0F-20E3', count: 5 },
        { id: 'sei', it: 'sei', en: 'six', pic: '0036-FE0F-20E3', count: 6 },
        { id: 'sette', it: 'sette', en: 'seven', pic: '0037-FE0F-20E3', count: 7 },
        { id: 'otto', it: 'otto', en: 'eight', pic: '0038-FE0F-20E3', count: 8 },
        { id: 'nove', it: 'nove', en: 'nine', pic: '0039-FE0F-20E3', count: 9 },
        { id: 'dieci', it: 'dieci', en: 'ten', pic: '1F51F', count: 10 }
      ],
      sentences: [
        { it: 'Un cane.', en: 'One dog.', pics: ['1F436'] },
        { it: 'Due gatti.', en: 'Two cats.', pics: ['1F431', '1F431'] },
        { it: 'Tre mele.', en: 'Three apples.', pics: ['1F34E', '1F34E', '1F34E'] },
        { it: 'Quattro stelle.', en: 'Four stars.', pics: ['2B50', '2B50', '2B50', '2B50'] }
      ] },

    { id: 'frutta', title: 'Fruit', it: 'La frutta', icon: '1F353', color: '#FF6B6B',
      words: [
        { id: 'mela', it: 'la mela', en: 'the apple', pic: '1F34E' },
        { id: 'banana', it: 'la banana', en: 'the banana', pic: '1F34C' },
        { id: 'arancia', it: "l'arancia", en: 'the orange', pic: '1F34A' },
        { id: 'fragola', it: 'la fragola', en: 'the strawberry', pic: '1F353' },
        { id: 'uva', it: "l'uva", en: 'the grapes', pic: '1F347' },
        { id: 'pera', it: 'la pera', en: 'the pear', pic: '1F350' },
        { id: 'limone', it: 'il limone', en: 'the lemon', pic: '1F34B' },
        { id: 'anguria', it: "l'anguria", en: 'the watermelon', pic: '1F349' },
        { id: 'ciliegia', it: 'la ciliegia', en: 'the cherry', pic: '1F352' },
        { id: 'pesca', it: 'la pesca', en: 'the peach', pic: '1F351' }
      ],
      sentences: [
        { it: 'Mangio una mela.', en: 'I eat an apple.', pics: ['1F60B', '1F34E'] },
        { it: "Mi piace l'uva.", en: 'I like grapes.', pics: ['1F60D', '1F347'] },
        { it: 'La fragola è piccola.', en: 'The strawberry is small.', pics: ['1F353', '1F90F'] },
        { it: "L'anguria è grande.", en: 'The watermelon is big.', pics: ['1F349', '1F4AA'] }
      ] },

    { id: 'cibo', title: 'Food', it: 'Il cibo', icon: '1F355', color: '#F4A261',
      words: [
        { id: 'pane', it: 'il pane', en: 'the bread', pic: '1F35E' },
        { id: 'formaggio', it: 'il formaggio', en: 'the cheese', pic: '1F9C0' },
        { id: 'pizza', it: 'la pizza', en: 'the pizza', pic: '1F355' },
        { id: 'pasta', it: 'la pasta', en: 'the pasta', pic: '1F35D' },
        { id: 'gelato', it: 'il gelato', en: 'the ice cream', pic: '1F368' },
        { id: 'latte', it: 'il latte', en: 'the milk', pic: '1F95B' },
        { id: 'acqua', it: "l'acqua", en: 'the water', pic: '1F4A7' },
        { id: 'uovo', it: "l'uovo", en: 'the egg', pic: '1F95A' },
        { id: 'biscotto', it: 'il biscotto', en: 'the biscuit', pic: '1F36A' },
        { id: 'torta', it: 'la torta', en: 'the cake', pic: '1F382' }
      ],
      sentences: [
        { it: 'Mangio la pizza.', en: 'I eat pizza.', pics: ['1F60B', '1F355'] },
        { it: 'Bevo il latte.', en: 'I drink milk.', pics: ['1F95B', '1F642'] },
        { it: 'Il gelato è freddo.', en: 'The ice cream is cold.', pics: ['1F368', '1F976'] },
        { it: 'La torta è buona!', en: 'The cake is yummy!', pics: ['1F382', '1F60B'] }
      ] },

    { id: 'famiglia', title: 'Family', it: 'La famiglia', icon: '1F46A', color: '#E9C46A',
      words: [
        { id: 'mamma', it: 'la mamma', en: 'mum', pic: '1F469' },
        { id: 'papa', it: 'il papà', en: 'dad', pic: '1F468' },
        { id: 'nonna', it: 'la nonna', en: 'grandma', pic: '1F475' },
        { id: 'nonno', it: 'il nonno', en: 'grandpa', pic: '1F474' },
        { id: 'fratello', it: 'il fratello', en: 'the brother', pic: '1F466' },
        { id: 'sorella', it: 'la sorella', en: 'the sister', pic: '1F467' },
        { id: 'bebe', it: 'il bebè', en: 'the baby', pic: '1F476' },
        { id: 'famiglia', it: 'la famiglia', en: 'the family', pic: '1F46A' }
      ],
      sentences: [
        { it: 'La mamma legge.', en: 'Mum is reading.', pics: ['1F469', '1F4D6'] },
        { it: 'Il papà cucina.', en: 'Dad is cooking.', pics: ['1F468', '1F373'] },
        { it: 'La nonna canta.', en: 'Grandma is singing.', pics: ['1F475', '1F3A4'] },
        { it: 'Il nonno dorme.', en: 'Grandpa is sleeping.', pics: ['1F474', '1F4A4'] }
      ] },

    { id: 'corpo', title: 'My body', it: 'Il corpo', icon: '1F44B', color: '#F28482',
      words: [
        { id: 'occhi', it: 'gli occhi', en: 'the eyes', pic: '1F440' },
        { id: 'naso', it: 'il naso', en: 'the nose', pic: '1F443' },
        { id: 'bocca', it: 'la bocca', en: 'the mouth', pic: '1F444' },
        { id: 'orecchio', it: "l'orecchio", en: 'the ear', pic: '1F442' },
        { id: 'mano', it: 'la mano', en: 'the hand', pic: '270B' },
        { id: 'piede', it: 'il piede', en: 'the foot', pic: '1F9B6' },
        { id: 'dente', it: 'il dente', en: 'the tooth', pic: '1F9B7' },
        { id: 'gamba', it: 'la gamba', en: 'the leg', pic: '1F9B5' },
        { id: 'braccio', it: 'il braccio', en: 'the arm', pic: '1F4AA' }
      ],
      sentences: [
        { it: 'Lavo le mani.', en: 'I wash my hands.', pics: ['270B', '1F9FC'] },
        { it: 'Apro la bocca.', en: 'I open my mouth.', pics: ['1F444', '1F62E'] },
        { it: 'Chiudo gli occhi.', en: 'I close my eyes.', pics: ['1F440', '1F634'] },
        { it: 'Tocco il naso.', en: 'I touch my nose.', pics: ['1F443', '1F446'] }
      ] },

    { id: 'vestiti', title: 'Clothes', it: 'I vestiti', icon: '1F455', color: '#A8DADC',
      words: [
        { id: 'maglietta', it: 'la maglietta', en: 'the t-shirt', pic: '1F455' },
        { id: 'pantaloni', it: 'i pantaloni', en: 'the trousers', pic: '1F456' },
        { id: 'vestito', it: 'il vestito', en: 'the dress', pic: '1F457' },
        { id: 'scarpe', it: 'le scarpe', en: 'the shoes', pic: '1F45F' },
        { id: 'cappello', it: 'il cappello', en: 'the hat', pic: '1F9E2' },
        { id: 'calzini', it: 'i calzini', en: 'the socks', pic: '1F9E6' },
        { id: 'giacca', it: 'la giacca', en: 'the jacket', pic: '1F9E5' },
        { id: 'sciarpa', it: 'la sciarpa', en: 'the scarf', pic: '1F9E3' },
        { id: 'guanti', it: 'i guanti', en: 'the gloves', pic: '1F9E4' },
        { id: 'stivali', it: 'gli stivali', en: 'the boots', pic: '1F462' }
      ],
      sentences: [
        { it: 'Metto il cappello.', en: 'I put on the hat.', pics: ['1F9E2', '1F642'] },
        { it: 'Le scarpe sono rosse.', en: 'The shoes are red.', pics: ['1F45F', '1F534'] },
        { it: 'La maglietta è blu.', en: 'The t-shirt is blue.', pics: ['1F455', '1F535'] },
        { it: 'I calzini sono gialli.', en: 'The socks are yellow.', pics: ['1F9E6', '1F7E1'] }
      ] },

    { id: 'casa', title: 'Home', it: 'La casa', icon: '1F3E0', color: '#B5E48C',
      words: [
        { id: 'casa', it: 'la casa', en: 'the house', pic: '1F3E0' },
        { id: 'porta', it: 'la porta', en: 'the door', pic: '1F6AA' },
        { id: 'finestra', it: 'la finestra', en: 'the window', pic: '1FA9F' },
        { id: 'letto', it: 'il letto', en: 'the bed', pic: '1F6CF' },
        { id: 'sedia', it: 'la sedia', en: 'the chair', pic: '1FA91' },
        { id: 'chiave', it: 'la chiave', en: 'the key', pic: '1F511' },
        { id: 'luce', it: 'la luce', en: 'the light', pic: '1F4A1' },
        { id: 'divano', it: 'il divano', en: 'the sofa', pic: '1F6CB' },
        { id: 'specchio', it: 'lo specchio', en: 'the mirror', pic: '1FA9E' },
        { id: 'giardino', it: 'il giardino', en: 'the garden', pic: '1F3E1' }
      ],
      sentences: [
        { it: 'Apro la porta.', en: 'I open the door.', pics: ['1F6AA', '270B'] },
        { it: 'Dormo nel letto.', en: 'I sleep in the bed.', pics: ['1F6CF', '1F634'] },
        { it: 'Guardo dalla finestra.', en: 'I look out of the window.', pics: ['1FA9F', '1F440'] },
        { it: 'Il gatto è sulla sedia.', en: 'The cat is on the chair.', pics: ['1F431', '1FA91'] }
      ] },

    { id: 'giocattoli', title: 'Toys', it: 'I giocattoli', icon: '1F9F8', color: '#CDB4DB',
      words: [
        { id: 'palla', it: 'la palla', en: 'the ball', pic: '26BD' },
        { id: 'orsacchiotto', it: "l'orsacchiotto", en: 'the teddy bear', pic: '1F9F8' },
        { id: 'bambola', it: 'la bambola', en: 'the doll', pic: '1FA86' },
        { id: 'trenino', it: 'il trenino', en: 'the toy train', pic: '1F682' },
        { id: 'puzzle', it: 'il puzzle', en: 'the puzzle', pic: '1F9E9' },
        { id: 'libro', it: 'il libro', en: 'the book', pic: '1F4D6' },
        { id: 'aquilone', it: "l'aquilone", en: 'the kite', pic: '1FA81' },
        { id: 'bicicletta', it: 'la bicicletta', en: 'the bicycle', pic: '1F6B2' },
        { id: 'pastelli', it: 'i pastelli', en: 'the crayons', pic: '1F58D' },
        { id: 'robot', it: 'il robot', en: 'the robot', pic: '1F916' }
      ],
      sentences: [
        { it: 'Gioco con la palla.', en: 'I play with the ball.', pics: ['26BD', '1F642'] },
        { it: 'Leggo un libro.', en: 'I read a book.', pics: ['1F4D6', '1F440'] },
        { it: "L'orsacchiotto dorme.", en: 'The teddy bear is sleeping.', pics: ['1F9F8', '1F4A4'] },
        { it: 'Il trenino è rosso.', en: 'The toy train is red.', pics: ['1F682', '1F534'] }
      ] },

    { id: 'tempo', title: 'Weather', it: 'Il tempo', icon: '2600', color: '#FFD166',
      words: [
        { id: 'sole', it: 'il sole', en: 'the sun', pic: '2600' },
        { id: 'pioggia', it: 'la pioggia', en: 'the rain', pic: '1F327' },
        { id: 'neve', it: 'la neve', en: 'the snow', pic: '2744' },
        { id: 'vento', it: 'il vento', en: 'the wind', pic: '1F32C' },
        { id: 'nuvola', it: 'la nuvola', en: 'the cloud', pic: '2601' },
        { id: 'arcobaleno', it: "l'arcobaleno", en: 'the rainbow', pic: '1F308' },
        { id: 'temporale', it: 'il temporale', en: 'the storm', pic: '26C8' },
        { id: 'stelle', it: 'le stelle', en: 'the stars', pic: '2B50' },
        { id: 'caldo', it: 'caldo', en: 'hot', pic: '1F975' },
        { id: 'freddo', it: 'freddo', en: 'cold', pic: '1F976' }
      ],
      sentences: [
        { it: "Oggi c'è il sole.", en: 'Today it is sunny.', pics: ['2600', '1F60E'] },
        { it: 'Piove!', en: 'It is raining!', pics: ['1F327', '2602'] },
        { it: 'Nevica!', en: 'It is snowing!', pics: ['2744', '26C4'] },
        { it: 'Ho freddo.', en: 'I am cold.', pics: ['1F976', '1F9E3'] }
      ] },

    { id: 'trasporti', title: 'Let’s go!', it: 'I trasporti', icon: '1F697', color: '#90E0EF',
      words: [
        { id: 'macchina', it: 'la macchina', en: 'the car', pic: '1F697' },
        { id: 'autobus', it: "l'autobus", en: 'the bus', pic: '1F68C' },
        { id: 'treno', it: 'il treno', en: 'the train', pic: '1F686' },
        { id: 'aereo', it: "l'aereo", en: 'the plane', pic: '2708' },
        { id: 'nave', it: 'la nave', en: 'the ship', pic: '1F6A2' },
        { id: 'barca', it: 'la barca', en: 'the boat', pic: '26F5' },
        { id: 'moto', it: 'la moto', en: 'the motorbike', pic: '1F3CD' },
        { id: 'camion', it: 'il camion', en: 'the lorry', pic: '1F69A' },
        { id: 'elicottero', it: "l'elicottero", en: 'the helicopter', pic: '1F681' },
        { id: 'razzo', it: 'il razzo', en: 'the rocket', pic: '1F680' }
      ],
      sentences: [
        { it: 'Vado in macchina.', en: 'I go by car.', pics: ['1F697', '1F642'] },
        { it: "L'aereo vola.", en: 'The plane flies.', pics: ['2708', '2601'] },
        { it: 'La nave è grande.', en: 'The ship is big.', pics: ['1F6A2', '1F30A'] },
        { it: 'Il treno è veloce.', en: 'The train is fast.', pics: ['1F686', '1F4A8'] }
      ] },

    { id: 'azioni', title: 'Doing things', it: 'Le azioni', icon: '1F3C3', color: '#80ED99',
      words: [
        { id: 'corre', it: 'corre', en: 'runs', pic: '1F3C3' },
        { id: 'nuota', it: 'nuota', en: 'swims', pic: '1F3CA' },
        { id: 'dorme', it: 'dorme', en: 'sleeps', pic: '1F634' },
        { id: 'salta', it: 'salta', en: 'jumps', pic: '1F938' },
        { id: 'balla', it: 'balla', en: 'dances', pic: '1F483' },
        { id: 'canta', it: 'canta', en: 'sings', pic: '1F3A4' },
        { id: 'mangia', it: 'mangia', en: 'eats', pic: '1F37D' },
        { id: 'beve', it: 'beve', en: 'drinks', pic: '1F964' },
        { id: 'ride', it: 'ride', en: 'laughs', pic: '1F606' },
        { id: 'piange', it: 'piange', en: 'cries', pic: '1F622' }
      ],
      sentences: [
        { it: 'Il bambino corre.', en: 'The boy is running.', pics: ['1F466', '1F3C3'] },
        { it: 'Il cane nuota.', en: 'The dog is swimming.', pics: ['1F436', '1F3CA'] },
        { it: 'La bambina canta.', en: 'The girl is singing.', pics: ['1F467', '1F3A4'] },
        { it: 'Il nonno ride.', en: 'Grandpa is laughing.', pics: ['1F474', '1F606'] }
      ] },

    { id: 'emozioni', title: 'Feelings', it: 'Le emozioni', icon: '1F600', color: '#FFAFCC',
      words: [
        { id: 'felice', it: 'felice', en: 'happy', pic: '1F600' },
        { id: 'triste', it: 'triste', en: 'sad', pic: '1F61E' },
        { id: 'arrabbiato', it: 'arrabbiato', en: 'angry', pic: '1F620' },
        { id: 'stanco', it: 'stanco', en: 'tired', pic: '1F971' },
        { id: 'spaventato', it: 'spaventato', en: 'scared', pic: '1F628' },
        { id: 'sorpreso', it: 'sorpreso', en: 'surprised', pic: '1F632' },
        { id: 'innamorato', it: 'innamorato', en: 'in love', pic: '1F60D' },
        { id: 'malato', it: 'malato', en: 'ill', pic: '1F912' }
      ],
      sentences: [
        { it: 'Sono felice!', en: 'I am happy!', pics: ['1F600', '2764'] },
        { it: 'Sono triste.', en: 'I am sad.', pics: ['1F61E', '1F4A7'] },
        { it: 'Ho paura!', en: 'I am scared!', pics: ['1F628', '1F47B'] },
        { it: 'Sono stanco.', en: 'I am tired.', pics: ['1F971', '1F6CF'] }
      ] },

    { id: 'natura', title: 'Nature', it: 'La natura', icon: '1F98B', color: '#95D5B2',
      words: [
        { id: 'albero', it: "l'albero", en: 'the tree', pic: '1F333' },
        { id: 'fiore', it: 'il fiore', en: 'the flower', pic: '1F33C' },
        { id: 'erba', it: "l'erba", en: 'the grass', pic: '1F33F' },
        { id: 'montagna', it: 'la montagna', en: 'the mountain', pic: '26F0' },
        { id: 'mare', it: 'il mare', en: 'the sea', pic: '1F30A' },
        { id: 'foglia', it: 'la foglia', en: 'the leaf', pic: '1F342' },
        { id: 'fungo', it: 'il fungo', en: 'the mushroom', pic: '1F344' },
        { id: 'farfalla', it: 'la farfalla', en: 'the butterfly', pic: '1F98B' },
        { id: 'ape', it: "l'ape", en: 'the bee', pic: '1F41D' },
        { id: 'coccinella', it: 'la coccinella', en: 'the ladybird', pic: '1F41E' }
      ],
      sentences: [
        { it: 'La farfalla vola.', en: 'The butterfly flies.', pics: ['1F98B', '1F33C'] },
        { it: "L'ape fa il miele.", en: 'The bee makes honey.', pics: ['1F41D', '1F36F'] },
        { it: "L'albero è alto.", en: 'The tree is tall.', pics: ['1F333', '2B06'] },
        { it: 'Il fiore è rosa.', en: 'The flower is pink.', pics: ['1F338', '1FA77'] }
      ] },

    { id: 'zoo', title: 'At the zoo', it: 'Allo zoo', icon: '1F981', color: '#F9C74F',
      words: [
        { id: 'leone', it: 'il leone', en: 'the lion', pic: '1F981' },
        { id: 'elefante', it: "l'elefante", en: 'the elephant', pic: '1F418' },
        { id: 'giraffa', it: 'la giraffa', en: 'the giraffe', pic: '1F992' },
        { id: 'scimmia', it: 'la scimmia', en: 'the monkey', pic: '1F412' },
        { id: 'zebra', it: 'la zebra', en: 'the zebra', pic: '1F993' },
        { id: 'orso', it: "l'orso", en: 'the bear', pic: '1F43B' },
        { id: 'pinguino', it: 'il pinguino', en: 'the penguin', pic: '1F427' },
        { id: 'coccodrillo', it: 'il coccodrillo', en: 'the crocodile', pic: '1F40A' },
        { id: 'tigre', it: 'la tigre', en: 'the tiger', pic: '1F405' },
        { id: 'serpente', it: 'il serpente', en: 'the snake', pic: '1F40D' }
      ],
      sentences: [
        { it: 'Il leone dorme.', en: 'The lion is sleeping.', pics: ['1F981', '1F4A4'] },
        { it: "L'elefante beve.", en: 'The elephant is drinking.', pics: ['1F418', '1F4A7'] },
        { it: 'La scimmia mangia la banana.', en: 'The monkey eats the banana.', pics: ['1F412', '1F34C'] },
        { it: 'Il pinguino nuota.', en: 'The penguin is swimming.', pics: ['1F427', '1F30A'] }
      ] },

    { id: 'mare', title: 'At the seaside', it: 'Al mare', icon: '1F419', color: '#48CAE4',
      words: [
        { id: 'pesce', it: 'il pesce', en: 'the fish', pic: '1F41F' },
        { id: 'polpo', it: 'il polpo', en: 'the octopus', pic: '1F419' },
        { id: 'granchio', it: 'il granchio', en: 'the crab', pic: '1F980' },
        { id: 'conchiglia', it: 'la conchiglia', en: 'the shell', pic: '1F41A' },
        { id: 'delfino', it: 'il delfino', en: 'the dolphin', pic: '1F42C' },
        { id: 'balena', it: 'la balena', en: 'the whale', pic: '1F433' },
        { id: 'tartaruga', it: 'la tartaruga', en: 'the turtle', pic: '1F422' },
        { id: 'secchiello', it: 'il secchiello', en: 'the bucket', pic: '1FAA3' },
        { id: 'ombrellone', it: "l'ombrellone", en: 'the beach umbrella', pic: '26F1' },
        { id: 'castello', it: 'il castello', en: 'the castle', pic: '1F3F0' }
      ],
      sentences: [
        { it: 'Il pesce nuota.', en: 'The fish swims.', pics: ['1F41F', '1F30A'] },
        { it: 'Il granchio cammina.', en: 'The crab walks.', pics: ['1F980', '1F3D6'] },
        { it: 'La tartaruga è lenta.', en: 'The turtle is slow.', pics: ['1F422', '1F40C'] },
        { it: 'Faccio un castello.', en: 'I make a castle.', pics: ['1F3F0', '1FAA3'] }
      ] },

    { id: 'scuola', title: 'School', it: 'La scuola', icon: '1F392', color: '#FFC8DD',
      words: [
        { id: 'matita', it: 'la matita', en: 'the pencil', pic: '270F' },
        { id: 'zaino', it: 'lo zaino', en: 'the schoolbag', pic: '1F392' },
        { id: 'forbici', it: 'le forbici', en: 'the scissors', pic: '2702' },
        { id: 'quaderno', it: 'il quaderno', en: 'the notebook', pic: '1F4D3' },
        { id: 'penna', it: 'la penna', en: 'the pen', pic: '1F58A' },
        { id: 'righello', it: 'il righello', en: 'the ruler', pic: '1F4CF' },
        { id: 'campanella', it: 'la campanella', en: 'the bell', pic: '1F514' },
        { id: 'maestra', it: 'la maestra', en: 'the teacher', pic: '1F469-200D-1F3EB' },
        { id: 'scuola', it: 'la scuola', en: 'the school', pic: '1F3EB' }
      ],
      sentences: [
        { it: 'Vado a scuola.', en: 'I go to school.', pics: ['1F3EB', '1F392'] },
        { it: 'Disegno con la matita.', en: 'I draw with the pencil.', pics: ['270F', '1F3A8'] },
        { it: 'Taglio con le forbici.', en: 'I cut with the scissors.', pics: ['2702', '1F4C4'] },
        { it: 'Suona la campanella!', en: 'The bell is ringing!', pics: ['1F514', '1F3EB'] }
      ] },

    { id: 'feste', title: 'Party!', it: 'La festa', icon: '1F389', color: '#FF9F1C',
      words: [
        { id: 'festa', it: 'la festa', en: 'the party', pic: '1F389' },
        { id: 'regalo', it: 'il regalo', en: 'the present', pic: '1F381' },
        { id: 'palloncino', it: 'il palloncino', en: 'the balloon', pic: '1F388' },
        { id: 'caramella', it: 'la caramella', en: 'the sweet', pic: '1F36C' },
        { id: 'cioccolato', it: 'il cioccolato', en: 'the chocolate', pic: '1F36B' },
        { id: 'musica', it: 'la musica', en: 'the music', pic: '1F3B5' },
        { id: 'pagliaccio', it: 'il pagliaccio', en: 'the clown', pic: '1F921' },
        { id: 'corona', it: 'la corona', en: 'the crown', pic: '1F451' }
      ],
      sentences: [
        { it: 'Buon compleanno!', en: 'Happy birthday!', pics: ['1F382', '1F389'] },
        { it: 'Apro il regalo.', en: 'I open the present.', pics: ['1F381', '1F60D'] },
        { it: 'Il palloncino vola.', en: 'The balloon flies away.', pics: ['1F388', '2601'] },
        { it: 'Mangio una caramella.', en: 'I eat a sweet.', pics: ['1F36C', '1F60B'] }
      ] }
  ]
});
