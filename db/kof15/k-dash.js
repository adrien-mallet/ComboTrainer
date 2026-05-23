export default [
  { char:"K'", name:"Eins Trigger BnB", diff:2, dmg:"~280", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'A', label:'236A Eins Trigger',              maxMs:500},
    {dir:'623', btn:'C', label:'623C Second Shell', minMs:80,    maxMs:400},
  ]},
  { char:"K'", name:"Narrow Spike finisher", diff:2, dmg:"~310", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:400},
    {dir:'236', btn:'C', label:'236C Eins Trigger',  minMs:60,  maxMs:450},
    {dir:'214', btn:'B', label:'214B Narrow Spike',  minMs:80,  maxMs:400},
    {btn:'D',   label:'~D follow-up',                minMs:80,  maxMs:350},
  ]},
  { char:"K'", name:"Corner chain", diff:3, dmg:"~350", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Eins Trigger',              maxMs:450},
    {dir:'623', btn:'C', label:'623C Second Shell', minMs:80,    maxMs:380},
    {dir:'214', btn:'B', label:'214B Narrow Spike', minMs:100,   maxMs:320},
    {btn:'D',   label:'~D follow-up',               minMs:80,    maxMs:280},
  ]},
];
