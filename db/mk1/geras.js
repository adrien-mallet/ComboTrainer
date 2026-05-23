export default [
  { char:"Geras", name:"Added Time confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:800},
    {dir:'214',btn:'FP',label:'Added Time (QCB+1)',     maxMs:700},
  ]},
  { char:"Geras", name:"Titan Tackle combo", diff:2, dmg:"~28%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:600},
    {btn:'FK',label:'1,2,3',                            maxMs:550},
    {dir:'46',btn:'FP',label:'Titan Tackle (B→F+1)',    maxMs:500},
  ]},
  { char:"Geras", name:"Oki pressure ender", diff:3, dmg:"~35%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:450},
    {btn:'FK',label:'1,2,3',                            maxMs:400},
    {dir:'46',btn:'FP',label:'Titan Tackle (B→F+1)',    maxMs:350},
    {dir:'214',btn:'FP',label:'Added Time (QCB+1)',     maxMs:300},
  ]},
];
