export default [
  { char:"Nagoriyuki", name:"BnB Shizuriyuki", diff:1, dmg:"~170", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:550},
    {dir:'623',btn:'HS',label:'623H Shizuriyuki',       maxMs:430},
  ]},
  { char:"Nagoriyuki", name:"Blood gauge extension", diff:2, dmg:"~200", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:530},
    {dir:'236',btn:'S',label:'236S Fukyo dash',         maxMs:450},
    {btn:'S',label:'c.S (blood)',                       maxMs:420},
    {btn:'HS',label:'5HS (blood)',                      maxMs:400},
    {dir:'623',btn:'HS',label:'623H Shizuriyuki',       maxMs:380},
  ]},
  { char:"Nagoriyuki", name:"Clone blood loop", diff:3, dmg:"~230", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:500},
    {btn:'HS',label:'5HS',                              maxMs:450},
    {dir:'236',btn:'S',label:'236S Fukyo',              maxMs:400},
    {btn:'S',label:'c.S (blood+)',                      maxMs:370},
    {btn:'HS',label:'5HS (blood+)',                     maxMs:350},
    {dir:'632146',btn:'HS',label:'632146H Zansetsu',    maxMs:320},
  ]},
];
