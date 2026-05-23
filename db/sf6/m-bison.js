export default [
  { char:"M. Bison", name:"Scissors Kick confirm", diff:2, dmg:"~2400", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'MK',label:'46MK Scissors Kick',    maxMs:700},
  ]},
  { char:"M. Bison", name:"Psycho Crusher punish", diff:2, dmg:"~3000", steps:[
    {dir:'2',label:'hold down',hold:true},
    {btn:'HP',label:'cr.HP'},
    {dir:'8',btn:'HP',label:'28HP Psycho Crusher',   maxMs:600},
  ]},
  { char:"M. Bison", name:"Charge combo into Crusher", diff:3, dmg:"~4100", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Scissors Heavy',   maxMs:600},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HP',label:'28HP Psycho Crusher OD',minMs:80, maxMs:320},
  ]},
];
