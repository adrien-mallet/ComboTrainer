export default [
  { char:"Axl Low", name:"BnB Rensen", diff:1, dmg:"~130", steps:[
    {btn:'S',label:'f.S'},
    {btn:'HS',label:'5HS',                           maxMs:600},
    {dir:'236',btn:'S',label:'236S Rensen',          maxMs:500},
  ]},
  { char:"Axl Low", name:"Rensen→Snail ender", diff:2, dmg:"~160", steps:[
    {btn:'P',label:'5P'},
    {btn:'S',label:'f.S',                            maxMs:600},
    {btn:'HS',label:'5HS',                           maxMs:500},
    {dir:'236',btn:'S',label:'236S Rensen',          maxMs:400},
    {dir:'214',btn:'S',label:'214S Snail (follow)',  maxMs:400},
  ]},
  { char:"Axl Low", name:"Anti-air Axl Bomber", diff:2, dmg:"~140", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'f.S',                            maxMs:600},
    {dir:'236',btn:'S',label:'236S Rensen',          maxMs:450},
    {dir:'236',btn:'HS',label:'236HS One Vision RC', maxMs:400},
  ]},
];
