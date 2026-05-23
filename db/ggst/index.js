import sol   from './sol-badguy.js';
import ky    from './ky-kiske.js';
import may   from './may.js';
import chipp from './chipp.js';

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
  combos: [...sol, ...ky, ...may, ...chipp],
};
