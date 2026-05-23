export default [
  { char:"Reptile", name:"Force Ball confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                             maxMs:800},
    {dir:'236',btn:'FP',label:'Force Ball (QCF+1)',    maxMs:700},
  ]},
  { char:"Reptile", name:"Slide combo", diff:2, dmg:"~27%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                             maxMs:600},
    {btn:'FK',label:'1,2,3',                           maxMs:550},
    {dir:'214',btn:'FK',label:'Slide (QCB+3)',         maxMs:500},
  ]},
  { char:"Reptile", name:"Acid Hand ender", diff:3, dmg:"~33%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                             maxMs:450},
    {btn:'FK',label:'1,2,3',                           maxMs:400},
    {btn:'BK',label:'1,2,3,4',                         maxMs:350},
    {dir:'623',btn:'FK',label:'Acid Hand (DP+3)',      maxMs:300},
  ]},
];
