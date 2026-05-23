export default [
  // ── LAUNCHERS & STARTERS ─────────────────────────────────────────
  { char:"Kazuya", name:"EWGF (Electric Wind God Fist)", diff:3, dmg:"—", steps:[
    {dir:'f', label:'f', maxMs:280},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF', maxMs:166},
  ]},
  { char:"Kazuya", name:"df+2 launcher", diff:1, dmg:"~60", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
  ]},
  { char:"Kazuya", name:"WS+2 launcher (from crouch)", diff:2, dmg:"~55", steps:[
    {dir:'d', label:'d (crouch)', maxMs:800},
    {dir:'df', btn:'2', label:'WS+2 launch', maxMs:600},
  ]},
  { char:"Kazuya", name:"CH b+2,4 counter-hit launcher", diff:2, dmg:"~65", steps:[
    {dir:'b', btn:'2', label:'b+2 (CH)', maxMs:700},
    {btn:'4', label:'4', maxMs:600},
  ]},
  { char:"Kazuya", name:"1,2,f+2 mid punish", diff:1, dmg:"~35", steps:[
    {btn:'1', label:'1 jab', maxMs:900},
    {btn:'2', label:'2', maxMs:800},
    {dir:'f', btn:'2', label:'f+2', maxMs:700},
  ]},

  // ── JUGGLE ROUTES (MIDSCREEN) ────────────────────────────────────
  { char:"Kazuya", name:"df+2 → EWGF juggle (basic)", diff:2, dmg:"~70", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {dir:'f', label:'f', maxMs:600},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF', maxMs:166},
    {btn:'1', label:'1', maxMs:600},
    {dir:'b', btn:'2', label:'b+2,4', maxMs:550},
    {btn:'4', label:'4', maxMs:500},
  ]},
  { char:"Kazuya", name:"df+2 → 2,1,4 juggle (easy route)", diff:1, dmg:"~60", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'2', label:'2', maxMs:700},
    {btn:'1', label:'1', maxMs:650},
    {btn:'4', label:'4', maxMs:600},
    {dir:'b', btn:'1', label:'b+1+4 ender', maxMs:550},
  ]},
  { char:"Kazuya", name:"EWGF → EWGF → b+2,4 juggle (optimal)", diff:3, dmg:"~85", steps:[
    {dir:'f', label:'f', maxMs:280},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF 1', maxMs:166},
    {dir:'f', label:'f', maxMs:400},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF 2', maxMs:166},
    {btn:'1', label:'1', maxMs:600},
    {dir:'b', btn:'2', label:'b+2', maxMs:550},
    {btn:'4', label:'4', maxMs:500},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:450},
  ]},
  { char:"Kazuya", name:"df+2 → f+4 → b+2,4 juggle", diff:2, dmg:"~68", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {dir:'f', btn:'4', label:'f+4', maxMs:650},
    {btn:'2', label:'2', maxMs:600},
    {dir:'b', btn:'2', label:'b+2', maxMs:550},
    {btn:'4', label:'4', maxMs:500},
  ]},

  // ── CORNER COMBOS ────────────────────────────────────────────────
  { char:"Kazuya", name:"EWGF corner carry", diff:3, dmg:"~90", steps:[
    {dir:'f', label:'f', maxMs:280},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF 1', maxMs:166},
    {dir:'f', label:'f', maxMs:400},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF 2', maxMs:166},
    {dir:'f', label:'f', maxMs:400},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF 3', maxMs:166},
    {btn:'1', label:'1', maxMs:550},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:450},
  ]},
  { char:"Kazuya", name:"df+2 corner → 2,1 → EWGF", diff:3, dmg:"~80", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'2', label:'2', maxMs:650},
    {btn:'1', label:'1', maxMs:600},
    {dir:'f', label:'f', maxMs:450},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF ender', maxMs:166},
  ]},

  // ── HEAT COMBOS ──────────────────────────────────────────────────
  { char:"Kazuya", name:"Heat Smash (f+1+2) punish", diff:2, dmg:"~55", steps:[
    {dir:'f', btn:'1', label:'f+1+2 Heat Smash', maxMs:700},
  ]},
  { char:"Kazuya", name:"Heat df+2 → EWGF extension", diff:3, dmg:"~95", steps:[
    {dir:'df', btn:'2', label:'df+2 launch (Heat)', maxMs:650},
    {dir:'f', label:'f', maxMs:450},
    {dir:'n', label:'n', maxMs:200},
    {dir:'d', label:'d', maxMs:200},
    {dir:'df', btn:'2', label:'EWGF', maxMs:166},
    {btn:'1', label:'1', maxMs:600},
    {dir:'b', btn:'2', label:'b+2', maxMs:550},
    {btn:'4', label:'4', maxMs:500},
    {dir:'f', btn:'1', label:'f+1+2 Heat Smash', maxMs:450},
  ]},

  // ── RAGE ART ─────────────────────────────────────────────────────
  { char:"Kazuya", name:"Rage Art (b+1+2)", diff:1, dmg:"~50-70 (scaling)", steps:[
    {dir:'b', btn:'1', label:'b+1+2 Rage Art', maxMs:900},
  ]},
  { char:"Kazuya", name:"df+2 → Rage Art ender", diff:2, dmg:"~80", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'2', label:'2', maxMs:700},
    {btn:'1', label:'1', maxMs:650},
    {dir:'b', btn:'1', label:'b+1+2 Rage Art ender', maxMs:500},
  ]},

  // ── LOW POKES & MIX-UPS ──────────────────────────────────────────
  { char:"Kazuya", name:"d+1+2 Hell Lancer (low)", diff:2, dmg:"~25", steps:[
    {dir:'d', btn:'1', label:'d+1+2 Hell Lancer (low)', maxMs:700},
  ]},
  { char:"Kazuya", name:"d/b+4 low sweep", diff:1, dmg:"~20", steps:[
    {dir:'db', btn:'4', label:'db+4 low sweep', maxMs:800},
  ]},
];
