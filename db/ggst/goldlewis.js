export default [
  { char:"Goldlewis Dickinson", name:"BnB Thunderbird", diff:2, dmg:"~180", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                                    maxMs:550},
    {dir:'4',btn:'HS',hold:true,label:'[4]6HS Thunderbird 1', maxMs:500},
    {dir:'6',btn:'HS',label:'release Thunderbird',            maxMs:400},
  ]},
  { char:"Goldlewis Dickinson", name:"Behemoth Typhoon loop", diff:2, dmg:"~200", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                                     maxMs:560},
    {btn:'HS',label:'5HS',                                    maxMs:510},
    {dir:'236',btn:'S',label:'236S Behemoth Typhoon Lv1',     maxMs:430},
    {dir:'4',btn:'HS',hold:true,label:'[4]6HS Thunderbird',   maxMs:500},
    {dir:'6',btn:'HS',label:'release',                        maxMs:380},
  ]},
  { char:"Goldlewis Dickinson", name:"Security Level meter", diff:3, dmg:"~230", steps:[
    {btn:'P',label:'5P'},
    {btn:'S',label:'c.S',                                     maxMs:500},
    {btn:'HS',label:'5HS',                                    maxMs:460},
    {dir:'236',btn:'S',label:'236S Behemoth Lv1',             maxMs:400},
    {dir:'236',btn:'S',label:'236S Behemoth Lv2',             maxMs:380},
    {dir:'4',btn:'HS',hold:true,label:'[4]6HS Thunderbird',   maxMs:500},
    {dir:'6',btn:'HS',label:'release Thunderbird',            maxMs:320},
  ]},
];
