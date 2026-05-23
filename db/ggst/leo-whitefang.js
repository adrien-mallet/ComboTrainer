export default [
  { char:"Leo Whitefang", name:"BnB Kaltes ender", diff:1, dmg:"~150", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:550},
    {dir:'623',btn:'S',label:'623S Kaltes Gestöber',    maxMs:430},
  ]},
  { char:"Leo Whitefang", name:"Brynhildr back-turn", diff:2, dmg:"~175", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:550},
    {btn:'HS',label:'5HS',                              maxMs:500},
    {dir:'214',btn:'K',label:'214K Siegfried (BT)',     maxMs:430},
    {btn:'HS',label:'BT 5HS Brynhildr',                 maxMs:400},
  ]},
  { char:"Leo Whitefang", name:"BT pressure loop", diff:3, dmg:"~190", steps:[
    {btn:'P',label:'5P'},
    {btn:'K',label:'5K',                                maxMs:500},
    {btn:'S',label:'c.S',                               maxMs:450},
    {btn:'HS',label:'5HS',                              maxMs:420},
    {dir:'214',btn:'K',label:'214K Siegfried (BT)',     maxMs:380},
    {btn:'S',label:'BT 2S Kahn Schild',                 maxMs:350},
    {btn:'HS',label:'BT 5HS Brynhildr',                 maxMs:300},
  ]},
];
