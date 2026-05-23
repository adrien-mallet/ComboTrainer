export default [
  // ── EASY ────────────────────────────────────────────────────────────────────
  { char:"Sub-Zero", name:"Ice Ball confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:600},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:700},
  ]},
  { char:"Sub-Zero", name:"1,1 Ice Ball", diff:1, dmg:"~20%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                            maxMs:500},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:700},
  ]},
  { char:"Sub-Zero", name:"Ice Klone setup", diff:1, dmg:"~24%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:600},
    {dir:'214',btn:'FP',label:'Ice Klone (QCB+1)',    maxMs:700},
  ]},

  // ── MEDIUM ───────────────────────────────────────────────────────────────────
  { char:"Sub-Zero", name:"BnB launcher", diff:2, dmg:"~28%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:600},
    {btn:'FK',label:'1,2,3',                          maxMs:550},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:500},
  ]},
  { char:"Sub-Zero", name:"B+3 overhead launch", diff:2, dmg:"~30%", steps:[
    {dir:'4',btn:'FK',label:'B+3 (overhead launcher)'},
    {btn:'FP',label:'1',                              maxMs:500},
    {btn:'BP',label:'1,2',                            maxMs:550},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:500},
  ]},
  { char:"Sub-Zero", name:"Ice Slide combo", diff:2, dmg:"~29%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:600},
    {btn:'FK',label:'1,2,3',                          maxMs:550},
    {dir:'214',btn:'FK',label:'Ice Slide (QCB+3)',    maxMs:500},
  ]},
  { char:"Sub-Zero", name:"Ice Ball AMP juggle", diff:2, dmg:"~34%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:550},
    {btn:'FK',label:'1,2,3',                          maxMs:500},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:450},
    {dir:'236',btn:'FK',label:'Ice Ball AMP (QCF+3+block)', maxMs:400},
  ]},

  // ── HARD ─────────────────────────────────────────────────────────────────────
  { char:"Sub-Zero", name:"Klone juggle ender", diff:3, dmg:"~38%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:450},
    {btn:'FK',label:'1,2,3',                          maxMs:400},
    {btn:'BK',label:'1,2,3,4',                        maxMs:380},
    {dir:'214',btn:'FP',label:'Ice Klone (QCB+1)',    maxMs:350},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:300},
  ]},
  { char:"Sub-Zero", name:"Frozen grounded ender", diff:3, dmg:"~40%", steps:[
    {dir:'4',btn:'FK',label:'B+3 (launcher)'},
    {btn:'FP',label:'1',                              maxMs:450},
    {btn:'BP',label:'1,2',                            maxMs:400},
    {btn:'FK',label:'1,2,3',                          maxMs:380},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:350},
    {dir:'214',btn:'FK',label:'Ice Slide (QCB+3)',    maxMs:300},
  ]},
  { char:"Sub-Zero", name:"Fatal Blow freeze setup", diff:3, dmg:"~45%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                            maxMs:450},
    {dir:'236',btn:'FK',label:'Ice Ball (QCF+3)',      maxMs:400},
    {dir:'2',btn:'FP',label:'Fatal Blow (D+block)',   maxMs:350},
  ]},
];
