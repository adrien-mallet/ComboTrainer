export default [
  { char:"Baiken", name:"BnB Kabari route", diff:1, dmg:"~140", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:580},
    {dir:'236',btn:'K',label:'236K Kabari',             maxMs:450},
  ]},
  { char:"Baiken", name:"Tatami Gaeshi ender", diff:2, dmg:"~165", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:560},
    {btn:'HS',label:'5HS',                              maxMs:510},
    {dir:'214',btn:'P',label:'214P Tatami Gaeshi',      maxMs:430},
    {dir:'236',btn:'K',label:'236K Kabari',             maxMs:400},
  ]},
  { char:"Baiken", name:"Parry punish route", diff:3, dmg:"~185", steps:[
    {btn:'P',label:'4P Parry (on block)',                maxMs:600},
    {btn:'S',label:'c.S (punish)',                      maxMs:400},
    {btn:'HS',label:'5HS',                              maxMs:380},
    {dir:'214',btn:'P',label:'214P Tatami Gaeshi',      maxMs:350},
    {dir:'632146',btn:'P',label:'632146P Kenjyu super', maxMs:380},
  ]},
];
