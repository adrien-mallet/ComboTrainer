export default [
  { char:"M. Bison", name:"Psycho Crusher", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Psycho Crusher',  maxMs:600},
  ]},
  { char:"M. Bison", name:"Scissors Kick combo", diff:2, dmg:"—", steps:[
    {btn:'MK',  label:'cr.MK'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'MK', label:'Scissors Kick',   maxMs:600},
  ]},
  { char:"M. Bison", name:"Slide into Scissors", diff:3, dmg:"—", steps:[
    {dir:'3',   btn:'MK', label:'Slide (f+MK)'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'HK', label:'Scissors Kick HK', maxMs:450},
  ]},
];
