export default [
  { char:"Raiden", name:"Thunderbolt confirm", diff:1, dmg:"~24%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                              maxMs:800},
    {dir:'236',btn:'FP',label:'Thunderbolt (QCF+1)',    maxMs:700},
  ]},
  { char:"Raiden", name:"Superman launcher", diff:2, dmg:"~30%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:600},
    {btn:'FK',label:'1,2,3',                            maxMs:550},
    {dir:'623',btn:'BP',label:'Superman (DP+2)',        maxMs:500},
  ]},
  { char:"Raiden", name:"Electric Fly ender", diff:3, dmg:"~36%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:450},
    {btn:'FK',label:'1,2,3',                            maxMs:400},
    {btn:'BK',label:'1,2,3,4',                          maxMs:350},
    {dir:'214',btn:'FK',label:'Elec. Fly (QCB+3)',      maxMs:300},
  ]},
];
