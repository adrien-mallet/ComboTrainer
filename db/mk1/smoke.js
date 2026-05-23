export default [
  { char:"Smoke", name:"Smoke Cloud confirm", diff:1, dmg:"~21%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                              maxMs:800},
    {dir:'214',btn:'FP',label:'Smoke Cloud (QCB+1)',    maxMs:700},
  ]},
  { char:"Smoke", name:"Viper Strike combo", diff:2, dmg:"~27%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:600},
    {btn:'FK',label:'1,2,3',                            maxMs:550},
    {dir:'6',btn:'FK',label:'Viper Strike (F+3)',       maxMs:500},
  ]},
  { char:"Smoke", name:"Teleport mix-up", diff:3, dmg:"~32%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:450},
    {btn:'FK',label:'1,2,3',                            maxMs:400},
    {dir:'236',btn:'BK',label:'Shake Tele. (QCF+4)',   maxMs:350},
    {dir:'214',btn:'FP',label:'Smoke Cloud (QCB+1)',   maxMs:300},
  ]},
];
