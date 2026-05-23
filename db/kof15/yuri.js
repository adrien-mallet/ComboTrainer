export default [
  { char:"Yuri", name:"Ko'ouken BnB", diff:2, dmg:"~250", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:"236A Ko'ouken",                  maxMs:500},
  ]},
  { char:"Yuri", name:"Hyakuretsu Binta rush", diff:2, dmg:"~270", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'214', btn:'A', label:'214A Hyakuretsu Binta', minMs:80, maxMs:400},
    {btn:'A',   label:'~A',                          minMs:80,   maxMs:350},
    {btn:'A',   label:'~A',                          minMs:80,   maxMs:300},
  ]},
  { char:"Yuri", name:"Hien Hou'oukyaku aerial", diff:3, dmg:"~320", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:"236A Ko'ouken",                  maxMs:450},
    {dir:'623', btn:'D', label:"623D Hien Hou'oukyaku", minMs:80, maxMs:380},
  ]},
];
