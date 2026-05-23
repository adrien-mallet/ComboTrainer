export default [
  { char:"Benimaru", name:"Raikouken BnB", diff:2, dmg:"~270", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'236', btn:'A', label:'236A Raikouken',    minMs:80,    maxMs:400},
  ]},
  { char:"Benimaru", name:"Raijinken combo", diff:2, dmg:"~300", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Raikouken',                 maxMs:500},
    {dir:'623', btn:'C', label:'623C Raijinken',    minMs:80,    maxMs:400},
  ]},
  { char:"Benimaru", name:"Low confirm into super", diff:3, dmg:"~360", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:440},
    {dir:'236', btn:'A', label:'236A Raikouken',    minMs:80,    maxMs:380},
    {dir:'236', btn:'A', label:'~A follow-up',      minMs:80,    maxMs:320},
    {dir:'623', btn:'C', label:'623C Raijinken',    minMs:100,   maxMs:280},
  ]},
];
