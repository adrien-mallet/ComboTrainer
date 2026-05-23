export default [
  { char:"Shun'ei", name:"Eternity Wail BnB", diff:2, dmg:"~270", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Eternity Wail',             maxMs:500},
  ]},
  { char:"Shun'ei", name:"Phantom Raid combo", diff:2, dmg:"~300", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'214', btn:'C', label:'214C Phantom Raid',  minMs:80,   maxMs:400},
  ]},
  { char:"Shun'ei", name:"Yi Xin Yi Yong super chain", diff:3, dmg:"~400", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Eternity Wail',             maxMs:450},
    {dir:'214', btn:'C', label:'214C Phantom Raid',  minMs:80,   maxMs:380},
    {dir:'623', btn:'B', label:'623BD Yi Xin Yi Yong', minMs:80, maxMs:300},
    {btn:'D',   label:'~D',                           minMs:60,  maxMs:250},
  ]},
];
