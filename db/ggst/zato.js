export default [
  { char:"Zato-1", name:"Eddie summon BnB", diff:2, dmg:"~140", steps:[
    {btn:'S',label:'c.S'},
    {dir:'214',btn:'HS',label:'214H Summon Eddie',     maxMs:500},
    {btn:'HS',label:'5HS',                             maxMs:450},
    {dir:'236',btn:'S',label:'236S Amorphous',         maxMs:400},
  ]},
  { char:"Zato-1", name:"Drunkard Shade mix-up", diff:2, dmg:"~130", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                              maxMs:550},
    {dir:'214',btn:'HS',label:'214H Eddie out',        maxMs:450},
    {btn:'HS',label:'[4]6HS Drunkard Shade',           maxMs:400},
  ]},
  { char:"Zato-1", name:"Pierce loop", diff:3, dmg:"~175", steps:[
    {btn:'P',label:'5P'},
    {btn:'S',label:'c.S',                              maxMs:500},
    {btn:'HS',label:'5HS',                             maxMs:450},
    {dir:'236',btn:'S',label:'236S Amorphous',         maxMs:380},
    {dir:'214',btn:'HS',label:'214H Eddie recall',     maxMs:350},
    {dir:'236',btn:'HS',label:'236HS Pierce',          maxMs:330},
  ]},
];
