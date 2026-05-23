export default [
  { char:"E. Honda", name:"Hundred Hand Slap", diff:2, dmg:"—", steps:[
    {btn:'LP',  label:'cr.LP'},
    {dir:'4',   label:'charge b', hold:true},
    {dir:'6',   btn:'LP', label:'Hundred Hand Slap', maxMs:600},
  ]},
  { char:"E. Honda", name:"Headbutt punish", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HP', label:'Headbutt',        maxMs:600},
  ]},
  { char:"E. Honda", name:"Jab chain into Headbutt", diff:2, dmg:"—", steps:[
    {btn:'LP',  label:'s.LP'},
    {btn:'LP',  label:'s.LP',                      maxMs:800},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'MP', label:'Headbutt',         maxMs:600},
  ]},
];
