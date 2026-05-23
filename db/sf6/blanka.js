export default [
  { char:"Blanka", name:"Charge Rolling Attack", diff:2, dmg:"~2200", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Rolling Attack', maxMs:700},
  ]},
  { char:"Blanka", name:"Backstep Roll punish", diff:2, dmg:"~2400", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'HP',label:'214HP Backstep Roll',maxMs:600},
  ]},
  { char:"Blanka", name:"Charge into Backstep Roll", diff:3, dmg:"~3400", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Rolling Attack',  maxMs:600},
    {dir:'214',btn:'HP',label:'214HP Backstep Roll',minMs:80, maxMs:340},
  ]},
];
