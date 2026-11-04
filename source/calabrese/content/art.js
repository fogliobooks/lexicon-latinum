/* Public-domain views of Calabria, with attributions. Files live in art/. */
var ARTWORK = {
  lear_reggio: { file: 'lear_reggio.jpg', artist: 'Edward Lear', title: 'View of Reggio and the Straits of Messina', year: '1852' },
  lear_pentedattilo: { file: 'lear_pentedattilo.jpg', artist: 'Edward Lear', title: 'Pentedattilo, Calabria (drawing from the 1847 journey)', year: '1847' },
  lear_palmi: { file: 'lear_palmi.jpg', artist: 'Edward Lear', title: 'The Piano delle Muraglie at Palmi', year: '1847' },
  saintnon_rocca: { file: 'saintnon_rocca.jpg', artist: 'Louis-Jean Desprez, for Saint-Non\'s Voyage pittoresque', title: 'View of Rocca Imperiale', year: '1783' },
  saintnon_roseto: { file: 'saintnon_roseto.jpg', artist: 'Louis-Jean Desprez, for Saint-Non\'s Voyage pittoresque', title: 'View of Castel Roseto (Roseto Capo Spulico)', year: '1783' },
  saintnon_roccella: { file: 'saintnon_roccella.jpg', artist: 'Louis-Jean Desprez, for Saint-Non\'s Voyage pittoresque', title: 'View of the town of Roccella', year: '1783' },
  reader: { file: 'lear_reggio.jpg', artist: 'Edward Lear', title: 'View of Reggio and the Straits of Messina', year: '1852' },
};
var HOME_ART = ['lear_reggio', 'lear_palmi', 'saintnon_rocca', 'saintnon_roseto', 'saintnon_roccella', 'lear_pentedattilo'];
if (typeof module === 'object' && module.exports) module.exports = { ARTWORK, HOME_ART };
