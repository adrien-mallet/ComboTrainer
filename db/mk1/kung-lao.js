export default [
  { char:"Kung Lao", name:"Hat Throw confirm", diff:1, dmg:"~23%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                           maxMs:800},
    {dir:'236',btn:'FP',label:'Hat Throw (QCF+1)',   maxMs:700},
  ]},
  { char:"Kung Lao", name:"Hat Spin combo", diff:2, dmg:"~30%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:600},
    {btn:'FK',label:'1,2,3',                         maxMs:550},
    {dir:'214',btn:'FP',label:'Hat Spin (QCB+1)',    maxMs:500},
  ]},
  { char:"Kung Lao", name:"Buzzsaw ender", diff:3, dmg:"~38%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:450},
    {btn:'FK',label:'1,2,3',                         maxMs:400},
    {btn:'BK',label:'1,2,3,4',                       maxMs:350},
    {dir:'623',btn:'FP',label:'Buzzsaw (DP+1)',      maxMs:300},
  ]},
];
