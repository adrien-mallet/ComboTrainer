export default [
  { char:"Blanka", name:"Rolling Attack HP", diff:2, dmg:"—", steps:[
    {btn:'LP',  label:'cr.LP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'HP', label:'Rolling Attack', maxMs:600},
  ]},
  { char:"Blanka", name:"Rolling Attack combo", diff:2, dmg:"—", steps:[
    {btn:'MP',  label:'s.MP'},
    {btn:'LP',  label:'s.LP',                    maxMs:800},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'MP', label:'Rolling Attack', maxMs:600},
  ]},
  { char:"Blanka", name:"Vertical Rolling", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Vertical Roll',  maxMs:600},
  ]},
];
