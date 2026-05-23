import kyo   from './kyo.js';
import terry from './terry.js';
import iori  from './iori.js';
import leona from './leona.js';

export default {
  name: "King of Fighters XV",
  buttons:   { A:'q', B:'w', C:'e', D:'r' },
  btnLabels: { A:'Light P', B:'Light K', C:'Heavy P', D:'Heavy K' },
  btnColors: {
    A: {bg:'#1c3c7a',fg:'#7aacff',short:'A'},
    B: {bg:'#7a6a1c',fg:'#ffee7a',short:'B'},
    C: {bg:'#7a1c1c',fg:'#ff7a7a',short:'C'},
    D: {bg:'#521c7a',fg:'#cc7aff',short:'D'},
  },
  combos: [...kyo, ...terry, ...iori, ...leona],
};
