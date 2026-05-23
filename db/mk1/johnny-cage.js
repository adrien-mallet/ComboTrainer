export default [
  { char:"Johnny Cage", name:"Nut Punch pressure", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                           maxMs:800},
    {dir:'4',btn:'BP',label:'Nut Punch (B+2)',        maxMs:800},
  ]},
  { char:"Johnny Cage", name:"Shadow Kick combo", diff:2, dmg:"~28%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:600},
    {btn:'FK',label:'1,2,3',                         maxMs:600},
    {dir:'236',btn:'FK',label:'Shadow Kick (QCF+3)', maxMs:500},
  ]},
  { char:"Johnny Cage", name:"Forceball ender", diff:3, dmg:"~35%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:500},
    {btn:'FK',label:'1,2,3',                         maxMs:450},
    {btn:'BK',label:'1,2,3,4',                       maxMs:400},
    {dir:'236',btn:'FP',label:'High Forceball (QCF+1)', maxMs:350},
  ]},
];
