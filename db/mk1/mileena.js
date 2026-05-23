export default [
  { char:"Mileena", name:"Sai pressure", diff:1, dmg:"~21%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                             maxMs:800},
    {dir:'236',btn:'FP',label:'Sai Blast (QCF+1)',     maxMs:700},
  ]},
  { char:"Mileena", name:"Teleport Kick punish", diff:2, dmg:"~29%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                             maxMs:600},
    {btn:'BK',label:'1,2,4',                           maxMs:550},
    {dir:'214',btn:'BK',label:'Tele-Kick (QCB+4)',     maxMs:500},
  ]},
  { char:"Mileena", name:"B+1 roll mix-up", diff:3, dmg:"~33%", steps:[
    {dir:'4',btn:'FP',label:'B+1'},
    {btn:'BP',label:'B+1,2',                           maxMs:450},
    {btn:'FK',label:'B+1,2,3',                         maxMs:400},
    {dir:'236',btn:'FP',label:'Sai Blast (QCF+1)',     maxMs:350},
    {dir:'214',btn:'BK',label:'Tele-Kick (QCB+4)',     maxMs:300},
  ]},
];
