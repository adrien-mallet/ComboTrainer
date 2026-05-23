export default [
  { char:"Anji Mito", name:"BnB Fuujin route", diff:1, dmg:"~135", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:580},
    {dir:'236',btn:'P',label:'236P Fuujin',             maxMs:450},
    {btn:'HS',label:'Fuujin→HS follow-up',              maxMs:400},
  ]},
  { char:"Anji Mito", name:"Fuujin mid-screen", diff:2, dmg:"~160", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:560},
    {btn:'HS',label:'5HS',                              maxMs:510},
    {dir:'236',btn:'P',label:'236P Fuujin',             maxMs:430},
    {dir:'214',btn:'K',label:'214K Kou follow-up',      maxMs:400},
    {dir:'236',btn:'P',label:'236P Fuujin again',       maxMs:380},
  ]},
  { char:"Anji Mito", name:"Rin super ender", diff:2, dmg:"~190", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:550},
    {dir:'236',btn:'P',label:'236P Fuujin',             maxMs:430},
    {btn:'K',label:'Fuujin→K Shin follow-up',           maxMs:380},
    {dir:'632146',btn:'HS',label:'632146H Rin super',   maxMs:400},
  ]},
];
