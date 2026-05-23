export default [
  { char:"Baraka", name:"Blade Spark confirm", diff:1, dmg:"~23%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                             maxMs:800},
    {dir:'236',btn:'FP',label:'Blade Spark (QCF+1)',   maxMs:700},
  ]},
  { char:"Baraka", name:"Blade Swipe combo", diff:2, dmg:"~29%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                             maxMs:600},
    {btn:'FK',label:'1,2,3',                           maxMs:550},
    {dir:'214',btn:'FP',label:'Blade Swipe (QCB+1)',   maxMs:500},
  ]},
  { char:"Baraka", name:"B+1 blade pressure", diff:3, dmg:"~34%", steps:[
    {dir:'4',btn:'FP',label:'B+1'},
    {btn:'BP',label:'B+1,2',                           maxMs:450},
    {btn:'FK',label:'B+1,2,3',                         maxMs:400},
    {dir:'236',btn:'FP',label:'Blade Spark (QCF+1)',   maxMs:350},
    {dir:'214',btn:'FP',label:'Blade Swipe (QCB+1)',   maxMs:300},
  ]},
];
