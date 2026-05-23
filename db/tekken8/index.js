import kazuya     from './kazuya.js';
import jin        from './jin.js';
import paul       from './paul.js';
import king       from './king.js';
import nina       from './nina.js';
import law        from './law.js';
import yoshimitsu from './yoshimitsu.js';
import hwoarang   from './hwoarang.js';
import xiaoyu     from './xiaoyu.js';
import bryan      from './bryan.js';
import heihachi   from './heihachi.js';
import lili       from './lili.js';
import asuka      from './asuka.js';
import lars       from './lars.js';

export default {
  name: "Tekken 8",
  note: "Notation Tekken : 1=jab G, 2=jab D, 3=kick G, 4=kick D · f/b/u/d directions",
  buttons:   { '1':'q', '2':'w', '3':'a', '4':'s' },
  btnLabels: { '1':'Left Punch', '2':'Right Punch', '3':'Left Kick', '4':'Right Kick' },
  btnColors: {
    '1': {bg:'#1c3c7a',fg:'#7aacff',short:'①'},
    '2': {bg:'#1c6a40',fg:'#7affc8',short:'②'},
    '3': {bg:'#6a1c40',fg:'#ff7ab0',short:'③'},
    '4': {bg:'#6a3a1c',fg:'#ffaa7a',short:'④'},
  },
  tekken: true,
  combos: [
    ...kazuya, ...jin, ...paul, ...king,
    ...nina, ...law, ...yoshimitsu, ...hwoarang,
    ...xiaoyu, ...bryan, ...heihachi, ...lili,
    ...asuka, ...lars,
  ],
};
