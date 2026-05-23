export default [
  { char:"Robert", name:"Low confirm BnB", diff:2, dmg:"~260", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'236', btn:'B', label:'236B Galactica Phantom kick', minMs:80, maxMs:400},
  ]},
  { char:"Robert", name:"Ryuugeki-ken combo", diff:2, dmg:"~290", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'623', btn:'C', label:'623C Ryuugeki-ken',              maxMs:500},
  ]},
  { char:"Robert", name:"Kick super chain", diff:3, dmg:"~370", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'D', label:'236D Galactica Phantom kick',    maxMs:450},
    {dir:'623', btn:'C', label:'623C Ryuugeki-ken', minMs:80,    maxMs:380},
  ]},
];
