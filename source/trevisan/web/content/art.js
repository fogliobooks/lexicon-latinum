/* Public-domain paintings of Venice and the Treviso country, with attributions. Files live in art/. */
var ARTWORK = {
  giorgione_tempest: { file: 'giorgione_tempest.jpg', artist: 'Giorgione (from Castelfranco Veneto)', title: 'The Tempest', year: 'c. 1508' },
  giorgione_castelfranco: { file: 'giorgione_castelfranco.jpg', artist: 'Giorgione', title: 'Castelfranco Madonna', year: 'c. 1504' },
  cima_madonna: { file: 'cima_madonna.jpg', artist: 'Cima da Conegliano', title: 'Saint Jerome in the Wilderness', year: 'c. 1500' },
  titian_assunta: { file: 'titian_assunta.jpg', artist: 'Titian', title: 'Assumption of the Virgin (Frari, Venice)', year: '1518' },
  titian_bacchus: { file: 'titian_bacchus.jpg', artist: 'Titian', title: 'Bacchus and Ariadne', year: '1523' },
  lotto_youngman: { file: 'lotto_youngman.jpg', artist: 'Lorenzo Lotto', title: 'Portrait of Andrea Odoni', year: '1527' },
  carpaccio_rialto: { file: 'carpaccio_rialto.jpg', artist: 'Vittore Carpaccio', title: 'Miracle of the Relic of the Cross at the Rialto', year: '1494' },
  bellini_procession: { file: 'bellini_procession.jpg', artist: 'Gentile Bellini', title: 'Procession in Piazza San Marco', year: '1496' },
  veronese_cana: { file: 'veronese_cana.jpg', artist: 'Paolo Veronese', title: 'The Wedding at Cana', year: '1563' },
  canaletto_grandcanal: { file: 'canaletto_grandcanal.jpg', artist: 'Canaletto', title: 'The Grand Canal and the Church of the Salute', year: '1730' },
  canaletto_bucintoro: { file: 'canaletto_bucintoro.jpg', artist: 'Canaletto', title: 'Return of the Bucintoro to the Molo on Ascension Day', year: 'c. 1730' },
  longhi_dance: { file: 'longhi_dance.jpg', artist: 'Pietro Longhi', title: 'The Morning Chocolate', year: 'c. 1775' },
  turner_venice: { file: 'turner_venice.jpg', artist: 'J. M. W. Turner', title: 'The Dogana, San Giorgio, Citella, from the Steps of the Europa', year: '1842' },
  reader: { file: 'canaletto_grandcanal.jpg', artist: 'Canaletto', title: 'The Grand Canal and the Church of the Salute', year: '1730' },
};
var HOME_ART = ['giorgione_tempest', 'titian_bacchus', 'lotto_youngman', 'bellini_procession', 'veronese_cana', 'canaletto_grandcanal', 'canaletto_bucintoro', 'turner_venice', 'carpaccio_rialto'];
if (typeof module === 'object' && module.exports) module.exports = ARTWORK;
