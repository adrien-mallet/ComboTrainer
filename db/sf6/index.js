import ryu    from './ryu.js';
import ken    from './ken.js';
import chunLi from './chun-li.js';
import cammy  from './cammy.js';
import guile  from './guile.js';

export default {
  name: "Street Fighter 6",
  buttons:   { LP:'q', MP:'w', HP:'e', LK:'a', MK:'s', HK:'d', DI:'r', DRIVE:'f' },
  btnLabels: { LP:'Light P', MP:'Med P', HP:'Heavy P', LK:'Light K', MK:'Med K', HK:'Heavy K' },
  btnColors: {
    LP:    {bg:'#1c3461',fg:'#7eb3ff',short:'LP'},
    MP:    {bg:'#1c4a6a',fg:'#7ed4ff',short:'MP'},
    HP:    {bg:'#6a1c1c',fg:'#ff8080',short:'HP'},
    LK:    {bg:'#1c5a2a',fg:'#80ff9a',short:'LK'},
    MK:    {bg:'#5a4a1c',fg:'#ffe080',short:'MK'},
    HK:    {bg:'#44186a',fg:'#d480ff',short:'HK'},
    DI:    {bg:'#1c5a5a',fg:'#80ffee',short:'DI'},
    DRIVE: {bg:'#2a5a1c',fg:'#aaff80',short:'DR'},
  },
  combos: [...ryu, ...ken, ...chunLi, ...cammy, ...guile],
};
