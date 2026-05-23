export default [
  { char:"Faust", name:"BnB Scalpel", diff:1, dmg:"~140", steps:[
    {btn:'P',label:'5P'},
    {btn:'K',label:'2K',                               maxMs:600},
    {btn:'S',label:'c.S',                              maxMs:500},
    {dir:'236',btn:'HS',label:'236H Scalpel',          maxMs:450},
  ]},
  { char:"Faust", name:"Item toss mix-up", diff:2, dmg:"~150", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                             maxMs:550},
    {dir:'214',btn:'P',label:"214P What's This?",      maxMs:450},
    {dir:'236',btn:'HS',label:'236H Scalpel ender',    maxMs:500},
  ]},
  { char:"Faust", name:"Overhead Pogo loop", diff:3, dmg:"~170", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                              maxMs:500},
    {btn:'HS',label:'5HS',                             maxMs:450},
    {dir:'214',btn:'P',label:"214P Item toss",         maxMs:400},
    {dir:'236',btn:'K',label:'236K Pogo Stick',        maxMs:380},
    {dir:'236',btn:'P',label:'236P From Afar',         maxMs:350},
  ]},
];
