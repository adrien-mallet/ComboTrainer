export default [
  { char:"Blue Mary", name:"Sniper Scope BnB", diff:2, dmg:"~260", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Sniper Scope',              maxMs:500},
  ]},
  { char:"Blue Mary", name:"Reverse Facelock grapple", diff:2, dmg:"~280", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'63214', btn:'A', label:'63214A Mary Reverse Facelock', minMs:80, maxMs:420},
  ]},
  { char:"Blue Mary", name:"Facelock command grab C", diff:3, dmg:"~340", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Sniper Scope',              maxMs:450},
    {dir:'63214', btn:'C', label:'63214C Mary Reverse Facelock', minMs:80, maxMs:360},
  ]},
];
