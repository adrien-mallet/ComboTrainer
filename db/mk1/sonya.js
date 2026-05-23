export default [
  { char:"Sonya", name:"Ring Toss opener", diff:1, dmg:"~20%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                           maxMs:800},
    {dir:'236',btn:'FK',label:'Ring Toss (QCF+3)',   maxMs:700},
  ]},
  { char:"Sonya", name:"Cartwheel combo", diff:2, dmg:"~27%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                           maxMs:600},
    {btn:'FK',label:'1,2,3',                         maxMs:550},
    {dir:'214',btn:'FK',label:'Cartwheel (QCB+3)',   maxMs:500},
  ]},
  { char:"Sonya", name:"Military Stance punish", diff:3, dmg:"~32%", steps:[
    {dir:'4',btn:'FP',label:'B+1'},
    {btn:'BP',label:'B+1,2',                         maxMs:450},
    {btn:'FK',label:'B+1,2,3',                       maxMs:400},
    {dir:'236',btn:'FK',label:'Ring Toss (QCF+3)',   maxMs:350},
    {dir:'214',btn:'FK',label:'Cartwheel (QCB+3)',   maxMs:300},
  ]},
];
