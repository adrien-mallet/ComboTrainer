export default [
  { char:"Mai", name:"Kachousen BnB", diff:2, dmg:"~260", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'D', label:'236D Kachousen',                 maxMs:500},
  ]},
  { char:"Mai", name:"Ryuenbu combo", diff:2, dmg:"~290", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'623', btn:'B', label:'623B Ryuenbu',      minMs:80,    maxMs:400},
  ]},
  { char:"Mai", name:"j.D cross-up combo", diff:3, dmg:"~320", steps:[
    {btn:'D', label:'j.D cross-up'},
    {btn:'C', label:'cl.C',                                      maxMs:500},
    {dir:'236', btn:'D', label:'236D Kachousen',    minMs:80,    maxMs:420},
    {dir:'623', btn:'D', label:'623D Ryuenbu',      minMs:80,    maxMs:350},
  ]},
];
