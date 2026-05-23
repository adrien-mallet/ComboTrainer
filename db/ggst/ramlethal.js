export default [
  { char:"Ramlethal Valentine", name:"BnB Grav ender", diff:1, dmg:"~160", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                             maxMs:550},
    {dir:'236',btn:'HS',label:'236H Grav',             maxMs:450},
  ]},
  { char:"Ramlethal Valentine", name:"Sword toss route", diff:2, dmg:"~180", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                              maxMs:550},
    {btn:'HS',label:'5HS',                             maxMs:500},
    {dir:'214',btn:'HS',label:'214H Sword toss',       maxMs:420},
    {dir:'236',btn:'HS',label:'236H Grav ender',       maxMs:400},
  ]},
  { char:"Ramlethal Valentine", name:"j.H oki loop", diff:3, dmg:"~200", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                             maxMs:500},
    {dir:'214',btn:'S',label:'214S Sword low',         maxMs:420},
    {dir:'214',btn:'HS',label:'214H Sword toss',       maxMs:380},
    {btn:'HS',label:'j.H (jump-in)',                   maxMs:350},
    {dir:'236',btn:'HS',label:'236H Grav',             maxMs:330},
  ]},
];
