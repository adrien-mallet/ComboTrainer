export default [
  { char:"Balrog", name:"Dash Punch HP", diff:2, dmg:"—", steps:[
    {btn:'MP',  label:'cr.MP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'HP', label:'Dash Punch HP',   maxMs:600},
  ]},
  { char:"Balrog", name:"Dash Uppercut", diff:2, dmg:"—", steps:[
    {btn:'LP',  label:'cr.LP'},
    {btn:'LP',  label:'cr.LP',                     maxMs:800},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Dash Uppercut',   maxMs:600},
  ]},
  { char:"Balrog", name:"Turn Punch punish", diff:3, dmg:"—", steps:[
    {btn:'LP',  label:'hold LP+MP+HP (TAP)',  hold:true},
    {btn:'HP',  label:'release Turn Punch HP',      maxMs:450},
  ]},
];
