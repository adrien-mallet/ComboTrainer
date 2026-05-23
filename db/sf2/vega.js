export default [
  { char:"Vega", name:"Rolling Crystal Flash", diff:2, dmg:"—", steps:[
    {btn:'MP',  label:'s.MP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'HP', label:'Rolling Crystal Flash', maxMs:600},
  ]},
  { char:"Vega", name:"Sky High Claw", diff:2, dmg:"—", steps:[
    {btn:'HK',  label:'j.HK'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Sky High Claw',   maxMs:600},
  ]},
  { char:"Vega", name:"Poke into Crystal Flash", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {btn:'MK',  label:'s.MK',                      maxMs:700},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'MP', label:'Rolling Crystal Flash', maxMs:600},
  ]},
];
