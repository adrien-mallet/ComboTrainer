export default [
  { char:"Bridget", name:"BnB Rolling Movement", diff:1, dmg:"~130", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:600},
    {dir:'236',btn:'S',label:'236S Rolling Movement',  maxMs:450},
  ]},
  { char:"Bridget", name:"Stop & Dash combo", diff:2, dmg:"~160", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:570},
    {btn:'HS',label:'5HS',                              maxMs:520},
    {dir:'214',btn:'K',label:'214K Stop & Dash',        maxMs:440},
    {dir:'236',btn:'S',label:'236S Rolling Movement',  maxMs:400},
  ]},
  { char:"Bridget", name:"Roger mix-up", diff:2, dmg:"~175", steps:[
    {btn:'P',label:'5P'},
    {btn:'K',label:'5K',                                maxMs:560},
    {btn:'S',label:'c.S',                               maxMs:510},
    {btn:'HS',label:'5HS',                              maxMs:470},
    {dir:'236',btn:'K',label:'236K Roger Shoot',        maxMs:430},
    {dir:'214',btn:'K',label:'214K Stop & Dash',        maxMs:400},
    {dir:'236',btn:'S',label:'236S Rolling ender',      maxMs:380},
  ]},
];
