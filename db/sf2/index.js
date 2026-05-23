import ryu    from './ryu.js';
import ken    from './ken.js';
import guile  from './guile.js';
import chunLi from './chun-li.js';
import blanka from './blanka.js';
import dhalsim from './dhalsim.js';
import eHonda  from './e-honda.js';
import zangief from './zangief.js';
import balrog  from './balrog.js';
import vega    from './vega.js';
import sagat   from './sagat.js';
import mBison  from './m-bison.js';

export default {
  name: "Street Fighter II",
  buttons:   { LP:'q', MP:'w', HP:'e', LK:'a', MK:'s', HK:'d' },
  btnLabels: { LP:'Jab', MP:'Strong', HP:'Fierce', LK:'Short', MK:'Forward', HK:'Roundhouse' },
  btnColors: {
    LP: {bg:'#1c3461',fg:'#7eb3ff',short:'LP'},
    MP: {bg:'#1c4a6a',fg:'#7ed4ff',short:'MP'},
    HP: {bg:'#6a1c1c',fg:'#ff8080',short:'HP'},
    LK: {bg:'#1c5a2a',fg:'#80ff9a',short:'LK'},
    MK: {bg:'#5a4a1c',fg:'#ffe080',short:'MK'},
    HK: {bg:'#44186a',fg:'#d480ff',short:'HK'},
  },
  combos: [
    ...ryu, ...ken, ...guile,
    ...chunLi, ...blanka, ...dhalsim,
    ...eHonda, ...zangief, ...balrog,
    ...vega, ...sagat, ...mBison,
  ],
};
