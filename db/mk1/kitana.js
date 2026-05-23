export default [
  { char:"Kitana", name:"Fan Lift confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                           maxMs:800},
    {dir:'214',btn:'FP',label:'Fan Lift (QCB+1)',    maxMs:700},
  ]},
  { char:"Kitana", name:"Fan Throw combo", diff:2, dmg:"~26%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:600},
    {btn:'FK',label:'1,2,3',                         maxMs:550},
    {dir:'236',btn:'BP',label:'Fan Throw (QCF+2)',   maxMs:500},
  ]},
  { char:"Kitana", name:"B+2 into special", diff:3, dmg:"~31%", steps:[
    {dir:'4',btn:'BP',label:'B+2'},
    {btn:'FK',label:'B+2,3',                         maxMs:450},
    {btn:'BK',label:'B+2,3,4',                       maxMs:400},
    {dir:'214',btn:'FP',label:'Fan Lift (QCB+1)',    maxMs:350},
    {dir:'236',btn:'BP',label:'Fan Throw (QCF+2)',   maxMs:300},
  ]},
];
