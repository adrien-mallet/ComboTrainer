export default [
  // ── EASY ────────────────────────────────────────────────────────────────────
  { char:"Scorpion", name:"Spear confirm", diff:1, dmg:"~25%", steps:[
    {btn:'FP',label:'1'},
    {btn:'FP',label:'1,1',                          maxMs:500},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:600},
  ]},
  { char:"Scorpion", name:"D+1 Spear poke", diff:1, dmg:"~20%", steps:[
    {dir:'2',btn:'FP',label:'D+1 (poke)'},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:700},
  ]},
  { char:"Scorpion", name:"Hellfire confirm", diff:1, dmg:"~22%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                          maxMs:600},
    {dir:'214',btn:'BP',label:'Hellfire (QCB+2)',   maxMs:700},
  ]},

  // ── MEDIUM ───────────────────────────────────────────────────────────────────
  { char:"Scorpion", name:"BnB Launcher", diff:2, dmg:"~30%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                          maxMs:600},
    {btn:'FK',label:'1,2,3',                        maxMs:550},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:500},
  ]},
  { char:"Scorpion", name:"B+2 string", diff:2, dmg:"~28%", steps:[
    {dir:'4',btn:'BP',label:'B+2'},
    {btn:'FK',label:'B+2,3',                        maxMs:550},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:500},
  ]},
  { char:"Scorpion", name:"Teleport punish", diff:2, dmg:"~32%", steps:[
    {dir:'214',btn:'BK',label:'Teleport (QCB+4)'},
    {btn:'FP',label:'1',                            maxMs:500},
    {btn:'BP',label:'1,2',                          maxMs:600},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:500},
  ]},
  { char:"Scorpion", name:"Hellfire amplified", diff:2, dmg:"~34%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                          maxMs:600},
    {btn:'FK',label:'1,2,3',                        maxMs:550},
    {dir:'214',btn:'BP',label:'Hellfire (QCB+2)',   maxMs:500},
    {dir:'214',btn:'BP',label:'Hellfire AMP (QCB+2+block)', maxMs:400},
  ]},

  // ── HARD ─────────────────────────────────────────────────────────────────────
  { char:"Scorpion", name:"Spear loop ender", diff:3, dmg:"~38%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                          maxMs:450},
    {btn:'FK',label:'1,2,3',                        maxMs:400},
    {btn:'BK',label:'1,2,3,4',                      maxMs:380},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:350},
    {btn:'BP',label:'2',                            maxMs:300},
    {dir:'214',btn:'BP',label:'Hellfire (QCB+2)',   maxMs:280},
  ]},
  { char:"Scorpion", name:"Fatal Blow setup", diff:3, dmg:"~45%", steps:[
    {btn:'FP',label:'1'},
    {btn:'BP',label:'1,2',                          maxMs:450},
    {btn:'FK',label:'1,2,3',                        maxMs:400},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:350},
    {dir:'2',btn:'FP',label:'Fatal Blow (D+1 charge)', maxMs:300},
  ]},
  { char:"Scorpion", name:"Teleport reset", diff:3, dmg:"~36%", steps:[
    {dir:'4',btn:'BP',label:'B+2'},
    {btn:'FK',label:'B+2,3',                        maxMs:450},
    {dir:'214',btn:'BK',label:'Teleport (QCB+4)',   maxMs:400},
    {btn:'FP',label:'1',                            maxMs:350},
    {dir:'46',btn:'FP',label:'Spear (B,F+1)',        maxMs:320},
    {dir:'214',btn:'BP',label:'Hellfire (QCB+2)',   maxMs:300},
  ]},
];
