export default [
  { char:"Andy", name:"Hishoken BnB", diff:2, dmg:"~260", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Hishoken',                  maxMs:500},
  ]},
  { char:"Andy", name:"Zaneiken combo", diff:2, dmg:"~290", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'623', btn:'C', label:'623C Zaneiken',     minMs:80,    maxMs:400},
  ]},
  { char:"Andy", name:"Super finisher", diff:3, dmg:"~400", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Hishoken',                  maxMs:450},
    {dir:'214', btn:'B', label:'214B',              minMs:80,    maxMs:380},
    {btn:'C',   label:'~C Super',                  minMs:80,    maxMs:300},
  ]},
];
