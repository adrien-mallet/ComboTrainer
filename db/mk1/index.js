import scorpion   from './scorpion.js';
import subZero    from './sub-zero.js';
import liuKang    from './liu-kang.js';
import johnnyCage from './johnny-cage.js';
import sonya      from './sonya.js';
import kitana     from './kitana.js';
import mileena    from './mileena.js';
import kungLao    from './kung-lao.js';
import raiden     from './raiden.js';
import jax        from './jax.js';
import smoke      from './smoke.js';
import reptile    from './reptile.js';
import baraka     from './baraka.js';
import kenshi     from './kenshi.js';
import geras      from './geras.js';

export default {
  name: "Mortal Kombat 1",
  buttons:   { FP:'q', BP:'w', FK:'a', BK:'s' },
  btnLabels: { FP:'Front Punch', BP:'Back Punch', FK:'Front Kick', BK:'Back Kick' },
  btnColors: {
    FP: {bg:'#1c3c7a',fg:'#7aacff',short:'FP'},
    BP: {bg:'#7a1c1c',fg:'#ff7a7a',short:'BP'},
    FK: {bg:'#1c6a40',fg:'#7affc8',short:'FK'},
    BK: {bg:'#7a6a1c',fg:'#ffee7a',short:'BK'},
  },
  combos: [
    ...scorpion,
    ...subZero,
    ...liuKang,
    ...johnnyCage,
    ...sonya,
    ...kitana,
    ...mileena,
    ...kungLao,
    ...raiden,
    ...jax,
    ...smoke,
    ...reptile,
    ...baraka,
    ...kenshi,
    ...geras,
  ],
};
