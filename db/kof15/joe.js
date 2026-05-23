export default [
  { char:"Joe", name:"Hurricane Upper BnB", diff:2, dmg:"~270", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Hurricane Upper',           maxMs:500},
  ]},
  { char:"Joe", name:"Slash Kick confirm", diff:2, dmg:"~280", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'214', btn:'B', label:'214B Slide Touch',  minMs:80,    maxMs:400},
  ]},
  { char:"Joe", name:"Rising Kneeing ender", diff:3, dmg:"~330", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Hurricane Upper',           maxMs:450},
    {dir:'623', btn:'C', label:'623C Rising Kneeing', minMs:80,  maxMs:380},
  ]},
];
