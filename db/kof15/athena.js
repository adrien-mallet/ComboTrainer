export default [
  { char:"Athena", name:"Psycho Ball BnB", diff:2, dmg:"~250", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Psycho Ball',               maxMs:500},
  ]},
  { char:"Athena", name:"Phoenix Arrow combo", diff:2, dmg:"~290", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'623', btn:'C', label:'623C Phoenix Arrow', minMs:80,   maxMs:400},
  ]},
  { char:"Athena", name:"Reflector counter-combo", diff:3, dmg:"~310", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'C', label:'214C Psycho Reflector',          maxMs:450},
    {dir:'236', btn:'A', label:'236A Psycho Ball',  minMs:80,    maxMs:380},
    {dir:'623', btn:'C', label:'623C Phoenix Arrow', minMs:80,   maxMs:320},
  ]},
];
