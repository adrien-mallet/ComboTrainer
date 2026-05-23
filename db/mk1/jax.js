export default [
  { char:"Jax", name:"Gotcha Grab confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:800},
    {dir:'214',btn:'FK',label:'Gotcha Grab (QCB+3)',    maxMs:700},
  ]},
  { char:"Jax", name:"Dash Punch combo", diff:2, dmg:"~28%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:600},
    {btn:'FK',label:'1,2,3',                            maxMs:550},
    {dir:'46',btn:'FP',label:'Dash Punch (B→F+1)',      maxMs:500},
  ]},
  { char:"Jax", name:"Ground Pound ender", diff:3, dmg:"~34%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                              maxMs:450},
    {btn:'FK',label:'1,2,3',                            maxMs:400},
    {dir:'46',btn:'FP',label:'Dash Punch (B→F+1)',      maxMs:350},
    {dir:'2',btn:'BK',label:'Ground Pound (D+4)',       maxMs:300},
  ]},
];
