import sol        from './sol-badguy.js';
import ky         from './ky-kiske.js';
import may        from './may.js';
import chipp      from './chipp.js';
import axl        from './axl-low.js';
import faust      from './faust.js';
import millia     from './millia-rage.js';
import zato       from './zato.js';
import ramlethal  from './ramlethal.js';
import leo        from './leo-whitefang.js';
import nagoriyuki from './nagoriyuki.js';
import giovanna   from './giovanna.js';
import anji       from './anji-mito.js';
import ino        from './i-no.js';
import goldlewis  from './goldlewis.js';
import baiken     from './baiken.js';
import testament  from './testament.js';
import bridget    from './bridget.js';

export default {
  name: "Guilty Gear Strive",
  buttons:   { P:'q', K:'w', S:'e', HS:'r', D:'t' },
  btnLabels: { P:'Punch', K:'Kick', S:'Slash', HS:'Heavy Slash', D:'Dust' },
  btnColors: {
    P:  {bg:'#1c3c7a',fg:'#7aacff',short:'P'},
    K:  {bg:'#7a1c1c',fg:'#ff7a7a',short:'K'},
    S:  {bg:'#7a6a1c',fg:'#ffee7a',short:'S'},
    HS: {bg:'#521c7a',fg:'#cc7aff',short:'HS'},
    D:  {bg:'#1c6a40',fg:'#7affc8',short:'D'},
  },
  combos: [
    ...sol, ...ky, ...may, ...chipp,
    ...axl, ...faust, ...millia, ...zato,
    ...ramlethal, ...leo, ...nagoriyuki, ...giovanna,
    ...anji, ...ino, ...goldlewis, ...baiken,
    ...testament, ...bridget,
  ],
};
