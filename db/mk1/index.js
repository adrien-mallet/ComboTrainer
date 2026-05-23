import scorpion from './scorpion.js';
import subZero  from './sub-zero.js';
import liuKang  from './liu-kang.js';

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
  combos: [...scorpion, ...subZero, ...liuKang],
};
