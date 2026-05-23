export default [
  { char:"Testament", name:"BnB Arbiter Sign", diff:1, dmg:"~145", steps:[
    {btn:'S',label:'c.S'},
    {btn:'HS',label:'5HS',                              maxMs:580},
    {dir:'236',btn:'S',label:'236S Arbiter Sign',       maxMs:450},
  ]},
  { char:"Testament", name:"Possession loop", diff:2, dmg:"~175", steps:[
    {btn:'K',label:'2K'},
    {btn:'S',label:'c.S',                               maxMs:560},
    {btn:'HS',label:'5HS',                              maxMs:510},
    {dir:'214',btn:'HS',label:'214H Possession',        maxMs:430},
    {dir:'236',btn:'S',label:'236S Arbiter Sign',       maxMs:400},
    {dir:'214',btn:'HS',label:'214H Possession (2)',    maxMs:380},
  ]},
  { char:"Testament", name:"Unholy Diver corner", diff:3, dmg:"~200", steps:[
    {btn:'P',label:'5P'},
    {btn:'S',label:'c.S',                               maxMs:500},
    {btn:'HS',label:'5HS',                              maxMs:460},
    {dir:'214',btn:'HS',label:'214H Possession',        maxMs:400},
    {btn:'HS',label:'j.H Unholy Diver',                 maxMs:370},
    {dir:'236',btn:'S',label:'236S Arbiter Sign',       maxMs:340},
    {dir:'632146',btn:'HS',label:'632146H Calamity',    maxMs:320},
  ]},
];
