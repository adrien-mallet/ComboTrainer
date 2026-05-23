export default [
  { char:"Sagat", name:"Tiger Shot HP", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'HP', label:'Tiger Shot HP',   maxMs:600},
  ]},
  { char:"Sagat", name:"Tiger Uppercut punish", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Tiger Uppercut',  maxMs:600},
  ]},
  { char:"Sagat", name:"Low Tiger Shot poke", diff:1, dmg:"—", steps:[
    {btn:'MP',  label:'s.MP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'LP', label:'Tiger Shot LP',   maxMs:700},
  ]},
];
