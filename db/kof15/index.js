import kyo      from './kyo.js';
import terry    from './terry.js';
import iori     from './iori.js';
import leona    from './leona.js';
import kDash    from './k-dash.js';
import benimaru from './benimaru.js';
import andy     from './andy.js';
import joe      from './joe.js';
import mai      from './mai.js';
import ralf     from './ralf.js';
import athena   from './athena.js';
import yuri     from './yuri.js';
import robert   from './robert.js';
import blueMary from './blue-mary.js';
import elisabeth from './elisabeth.js';
import shunei   from './shunei.js';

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
  combos: [
    ...kyo, ...terry, ...iori, ...leona,
    ...kDash, ...benimaru, ...andy, ...joe,
    ...mai, ...ralf, ...athena, ...yuri,
    ...robert, ...blueMary, ...elisabeth, ...shunei,
  ],
};
