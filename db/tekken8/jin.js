export default [
  // ── LAUNCHERS & STARTERS ─────────────────────────────────────────
  { char:"Jin", name:"df+2 launcher", diff:1, dmg:"~60", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
  ]},
  { char:"Jin", name:"Magic 4 launcher", diff:1, dmg:"~55", steps:[
    {btn:'4', label:'4 (Magic 4)', maxMs:800},
  ]},
  { char:"Jin", name:"WS+2 launcher (from crouch)", diff:2, dmg:"~58", steps:[
    {dir:'d', label:'d (crouch)', maxMs:800},
    {dir:'df', btn:'2', label:'WS+2 launch', maxMs:600},
  ]},
  { char:"Jin", name:"CH df+1,2 counter-hit launch", diff:2, dmg:"~65", steps:[
    {dir:'df', btn:'1', label:'df+1 (CH)', maxMs:700},
    {btn:'2', label:'2 launch', maxMs:600},
  ]},
  { char:"Jin", name:"b+2,3 high-low string", diff:1, dmg:"~30", steps:[
    {dir:'b', btn:'2', label:'b+2', maxMs:750},
    {btn:'3', label:'3 (low)', maxMs:650},
  ]},
  { char:"Jin", name:"1,2 jab string", diff:1, dmg:"~20", steps:[
    {btn:'1', label:'1 jab', maxMs:900},
    {btn:'2', label:'2', maxMs:800},
  ]},
  { char:"Jin", name:"f+2 mid poke", diff:1, dmg:"~22", steps:[
    {dir:'f', btn:'2', label:'f+2 mid', maxMs:800},
  ]},

  // ── JUGGLE ROUTES (MIDSCREEN) ────────────────────────────────────
  { char:"Jin", name:"df+2 → 4 → b+2,3 juggle (easy)", diff:1, dmg:"~55", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'4', label:'4', maxMs:700},
    {dir:'b', btn:'2', label:'b+2', maxMs:650},
    {btn:'3', label:'3', maxMs:600},
    {dir:'f', btn:'4', label:'f+4 ender', maxMs:550},
  ]},
  { char:"Jin", name:"df+2 → 2,1 → ff+3 juggle", diff:2, dmg:"~65", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'2', label:'2', maxMs:700},
    {btn:'1', label:'1', maxMs:650},
    {dir:'f', label:'f', maxMs:500},
    {dir:'f', btn:'3', label:'ff+3', maxMs:500},
    {btn:'4', label:'4 ender', maxMs:450},
  ]},
  { char:"Jin", name:"Magic 4 → 2,1 → b+4 juggle", diff:2, dmg:"~62", steps:[
    {btn:'4', label:'4 (Magic 4)', maxMs:800},
    {btn:'2', label:'2', maxMs:700},
    {btn:'1', label:'1', maxMs:650},
    {dir:'b', btn:'4', label:'b+4', maxMs:600},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:550},
  ]},
  { char:"Jin", name:"df+2 → f+4 → b+2,3 juggle (mid)", diff:2, dmg:"~68", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {dir:'f', btn:'4', label:'f+4', maxMs:650},
    {btn:'2', label:'2', maxMs:600},
    {dir:'b', btn:'2', label:'b+2', maxMs:550},
    {btn:'3', label:'3', maxMs:500},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:450},
  ]},
  { char:"Jin", name:"WS+2 → 4 → 2,1 → ff+3 juggle", diff:2, dmg:"~62", steps:[
    {dir:'d', label:'d (crouch)', maxMs:800},
    {dir:'df', btn:'2', label:'WS+2 launch', maxMs:600},
    {btn:'4', label:'4', maxMs:650},
    {btn:'2', label:'2', maxMs:600},
    {btn:'1', label:'1', maxMs:550},
    {dir:'f', label:'f', maxMs:500},
    {dir:'f', btn:'3', label:'ff+3 ender', maxMs:480},
  ]},

  // ── CORNER COMBOS ────────────────────────────────────────────────
  { char:"Jin", name:"df+2 corner carry → ender", diff:2, dmg:"~75", steps:[
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
    {btn:'4', label:'4', maxMs:700},
    {btn:'2', label:'2', maxMs:650},
    {btn:'1', label:'1', maxMs:600},
    {dir:'b', btn:'3', label:'b+3', maxMs:550},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:500},
  ]},
  { char:"Jin", name:"Corner Magic 4 extended", diff:2, dmg:"~72", steps:[
    {btn:'4', label:'4 (Magic 4)', maxMs:800},
    {btn:'2', label:'2', maxMs:700},
    {btn:'1', label:'1', maxMs:650},
    {btn:'4', label:'4', maxMs:600},
    {dir:'b', btn:'3', label:'b+3', maxMs:550},
    {dir:'df', btn:'2', label:'df+2 ender', maxMs:500},
  ]},

  // ── HEAT COMBOS ──────────────────────────────────────────────────
  { char:"Jin", name:"Heat Smash (b+1+2)", diff:1, dmg:"~60", steps:[
    {dir:'b', btn:'1', label:'b+1+2 Heat Smash', maxMs:900},
  ]},
  { char:"Jin", name:"df+2 Heat → extended juggle", diff:3, dmg:"~90", steps:[
    {dir:'df', btn:'2', label:'df+2 launch (Heat)', maxMs:650},
    {btn:'4', label:'4', maxMs:700},
    {dir:'f', btn:'4', label:'f+4', maxMs:650},
    {btn:'2', label:'2', maxMs:600},
    {dir:'b', btn:'2', label:'b+2', maxMs:550},
    {btn:'3', label:'3', maxMs:500},
    {dir:'b', btn:'1', label:'b+1+2 Heat Smash', maxMs:450},
  ]},

  // ── RAGE ART ─────────────────────────────────────────────────────
  { char:"Jin", name:"Rage Art (f,f+1+2)", diff:1, dmg:"~50-65 (scaling)", steps:[
    {dir:'f', label:'f', maxMs:700},
    {dir:'f', btn:'1', label:'ff+1+2 Rage Art', maxMs:600},
  ]},

  // ── MIX-UPS & POKES ──────────────────────────────────────────────
  { char:"Jin", name:"d+1 low → df+2 mix-up", diff:2, dmg:"~65", steps:[
    {dir:'d', btn:'1', label:'d+1 low poke', maxMs:800},
    {dir:'df', btn:'2', label:'df+2 launch', maxMs:650},
  ]},
  { char:"Jin", name:"CD (crouch dash) into WS+2", diff:2, dmg:"~58", steps:[
    {dir:'f', label:'f', maxMs:500},
    {dir:'n', label:'n', maxMs:300},
    {dir:'d', label:'d', maxMs:300},
    {dir:'df', btn:'2', label:'WS+2 launch', maxMs:500},
  ]},
];
