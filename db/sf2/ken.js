export default [
  // ── EASY ──────────────────────────────────────────────────────────────────
  { char:"Ken", name:"Jab Shoryuken punish", diff:1, dmg:"~25%", steps:[
    {dir:'623',btn:'LP',label:'Shoryuken LP'},
  ]},
  { char:"Ken", name:"Jump-in into Fierce", diff:1, dmg:"~25%", steps:[
    {btn:'HP', label:'j.HP'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
  ]},
  { char:"Ken", name:"s.HP into Hadoken", diff:1, dmg:"~28%", steps:[
    {btn:'HP', label:'s.HP'},
    {dir:'236',btn:'LP',label:'Hadoken LP', maxMs:600},
  ]},
  { char:"Ken", name:"cr.MK into Hadoken", diff:1, dmg:"~22%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:550},
  ]},

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  { char:"Ken", name:"Crouch into DP", diff:2, dmg:"~35%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ken", name:"cr.HP into Shoryuken", diff:2, dmg:"~40%", steps:[
    {btn:'HP', label:'cr.HP'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ken", name:"cr.MK into Tatsumaki", diff:2, dmg:"~30%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'214',btn:'MK',label:'Tatsumaki MK', maxMs:500},
  ]},
  { char:"Ken", name:"cr.LP into Shoryuken", diff:2, dmg:"~30%", steps:[
    {btn:'LP', label:'cr.LP'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ken", name:"Jab jab into Shoryuken", diff:2, dmg:"~33%", steps:[
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ken", name:"s.HP into Tatsumaki HK", diff:2, dmg:"~38%", steps:[
    {btn:'HP', label:'s.HP'},
    {dir:'214',btn:'HK',label:'Tatsumaki HK', maxMs:500},
  ]},
  { char:"Ken", name:"cr.MP into Shoryuken", diff:2, dmg:"~35%", steps:[
    {btn:'MP', label:'cr.MP'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ken", name:"Jump-in cr.HP Shoryuken", diff:2, dmg:"~45%", steps:[
    {btn:'HK', label:'j.HK'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},

  // ── HARD ──────────────────────────────────────────────────────────────────
  { char:"Ken", name:"j.HK cr.HP Shoryuken (tight)", diff:3, dmg:"~50%", steps:[
    {btn:'HK', label:'j.HK'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:350},
  ]},
  { char:"Ken", name:"Triple jab Shoryuken", diff:3, dmg:"~38%", steps:[
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:380},
  ]},
  { char:"Ken", name:"cr.MP cr.HP Shoryuken", diff:3, dmg:"~48%", steps:[
    {btn:'MP', label:'cr.MP'},
    {btn:'HP', label:'cr.HP',              maxMs:500},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:350},
  ]},
  { char:"Ken", name:"Tatsumaki juggle corner", diff:3, dmg:"~35%", steps:[
    {btn:'HP', label:'cr.HP'},
    {dir:'214',btn:'HK',label:'Tatsumaki HK', maxMs:450},
    {dir:'623',btn:'HP',label:'Shoryuken HP (juggle)', maxMs:350},
  ]},
];
