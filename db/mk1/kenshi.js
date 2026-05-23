export default [
  { char:"Kenshi", name:"Tele-Sword confirm", diff:1, dmg:"~24%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                              maxMs:800},
    {dir:'236',btn:'FP',label:'Tele-Sword (QCF+1)',     maxMs:700},
  ]},
  { char:"Kenshi", name:"Blade Tornado combo", diff:2, dmg:"~30%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:600},
    {btn:'FK',label:'1,2,3',                            maxMs:550},
    {dir:'214',btn:'BP',label:'Blade Tornado (QCB+2)',  maxMs:500},
  ]},
  { char:"Kenshi", name:"Teleport Slam ender", diff:3, dmg:"~37%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:450},
    {btn:'FK',label:'1,2,3',                            maxMs:400},
    {btn:'BK',label:'1,2,3,4',                          maxMs:350},
    {dir:'623',btn:'FP',label:'Tele-Slam (DP+1)',       maxMs:300},
  ]},
];
