export default [
  // ── EASY ──────────────────────────────────────────────────────────────────
  { char:"Guile", name:"Sonic Boom punish", diff:1, dmg:"~20%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP'},
  ]},
  { char:"Guile", name:"s.HP into Sonic Boom", diff:1, dmg:"~30%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'HP', label:'s.HP'},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:650},
  ]},
  { char:"Guile", name:"cr.HP into Sonic Boom", diff:1, dmg:"~32%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'HP', label:'cr.HP'},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:650},
  ]},

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  { char:"Guile", name:"Flash Kick anti-air", diff:2, dmg:"~30%", steps:[
    {dir:'1',  label:'charge db', hold:true},
    {dir:'9',  btn:'HK', label:'Flash Kick HK'},
  ]},
  { char:"Guile", name:"Charge punish Flash Kick", diff:2, dmg:"~30%", steps:[
    {dir:'1',  label:'charge db', hold:true},
    {dir:'9',  btn:'HK', label:'Flash Kick HK'},
  ]},
  { char:"Guile", name:"cr.MP into Sonic Boom", diff:2, dmg:"~28%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'MP', label:'cr.MP'},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:600},
  ]},
  { char:"Guile", name:"cr.MK into Sonic Boom", diff:2, dmg:"~26%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'MK', label:'cr.MK'},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:600},
  ]},
  { char:"Guile", name:"s.LP into Sonic Boom", diff:2, dmg:"~22%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'LP', label:'s.LP'},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:650},
  ]},
  { char:"Guile", name:"j.HK into cr.HP Sonic Boom", diff:2, dmg:"~42%", steps:[
    {btn:'HK', label:'j.HK'},
    {dir:'4',  label:'charge b', hold:true},
    {btn:'HP', label:'cr.HP',                   maxMs:700},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:600},
  ]},
  { char:"Guile", name:"cr.LP cr.LP Sonic Boom", diff:2, dmg:"~28%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',                   maxMs:800},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:600},
  ]},
  { char:"Guile", name:"s.MP into Flash Kick", diff:2, dmg:"~35%", steps:[
    {dir:'1',  label:'charge db', hold:true},
    {btn:'MP', label:'s.MP'},
    {dir:'9',  btn:'HK', label:'Flash Kick HK', maxMs:550},
  ]},

  // ── HARD ──────────────────────────────────────────────────────────────────
  { char:"Guile", name:"cr.HP Flash Kick (charge swap)", diff:3, dmg:"~42%", steps:[
    {dir:'1',  label:'charge db', hold:true},
    {btn:'HP', label:'cr.HP'},
    {dir:'9',  btn:'HK', label:'Flash Kick HK', maxMs:400},
  ]},
  { char:"Guile", name:"cr.LP cr.LP Flash Kick", diff:3, dmg:"~32%", steps:[
    {dir:'1',  label:'charge db', hold:true},
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',                   maxMs:800},
    {dir:'9',  btn:'HK', label:'Flash Kick HK', maxMs:400},
  ]},
  { char:"Guile", name:"cr.MP cr.HP Sonic Boom", diff:3, dmg:"~40%", steps:[
    {dir:'4',  label:'charge b', hold:true},
    {btn:'MP', label:'cr.MP'},
    {btn:'HP', label:'cr.HP',                   maxMs:500},
    {dir:'6',  btn:'HP', label:'Sonic Boom HP', maxMs:500},
  ]},
  { char:"Guile", name:"j.HK cr.HP Flash Kick", diff:3, dmg:"~48%", steps:[
    {btn:'HK', label:'j.HK'},
    {dir:'1',  label:'charge db', hold:true},
    {btn:'HP', label:'cr.HP',                   maxMs:700},
    {dir:'9',  btn:'HK', label:'Flash Kick HK', maxMs:380},
  ]},
];
