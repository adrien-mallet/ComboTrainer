export default [
  // ── EASY ──────────────────────────────────────────────────────────────────
  { char:"Ryu", name:"Classic jump-in", diff:1, dmg:"~30%", steps:[
    {btn:'HK', label:'j.HK'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:500},
  ]},
  { char:"Ryu", name:"Jab Hadoken confirm", diff:1, dmg:"~20%", steps:[
    {btn:'LP', label:'s.LP'},
    {dir:'236',btn:'LP',label:'Hadoken LP', maxMs:600},
  ]},
  { char:"Ryu", name:"Jump-in into Fierce", diff:1, dmg:"~25%", steps:[
    {btn:'HP', label:'j.HP'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
  ]},
  { char:"Ryu", name:"Crouching cancel Hadoken", diff:1, dmg:"~22%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:500},
  ]},

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  { char:"Ryu", name:"cr.MK into Shoryuken", diff:2, dmg:"~35%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ryu", name:"cr.HP into Shoryuken", diff:2, dmg:"~40%", steps:[
    {btn:'HP', label:'cr.HP'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ryu", name:"cr.MP into Hadoken", diff:2, dmg:"~28%", steps:[
    {btn:'MP', label:'cr.MP'},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:500},
  ]},
  { char:"Ryu", name:"cr.LP into Shoryuken", diff:2, dmg:"~30%", steps:[
    {btn:'LP', label:'cr.LP'},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ryu", name:"s.HP into Tatsumaki", diff:2, dmg:"~35%", steps:[
    {btn:'HP', label:'s.HP'},
    {dir:'214',btn:'MK',label:'Tatsumaki MK', maxMs:500},
  ]},
  { char:"Ryu", name:"cr.MK into Tatsumaki", diff:2, dmg:"~30%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'214',btn:'HK',label:'Tatsumaki HK', maxMs:500},
  ]},
  { char:"Ryu", name:"Jump-in cr.HP into Hadoken", diff:2, dmg:"~38%", steps:[
    {btn:'HK', label:'j.HK'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:500},
  ]},
  { char:"Ryu", name:"Jab jab into Shoryuken", diff:2, dmg:"~32%", steps:[
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:450},
  ]},
  { char:"Ryu", name:"s.MP into Hadoken", diff:2, dmg:"~25%", steps:[
    {btn:'MP', label:'s.MP'},
    {dir:'236',btn:'MP',label:'Hadoken MP', maxMs:550},
  ]},

  // ── HARD ──────────────────────────────────────────────────────────────────
  { char:"Ryu", name:"j.HK cr.HP Shoryuken", diff:3, dmg:"~48%", steps:[
    {btn:'HK', label:'j.HK'},
    {btn:'HP', label:'cr.HP',              maxMs:700},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:380},
  ]},
  { char:"Ryu", name:"Triple jab into Shoryuken", diff:3, dmg:"~35%", steps:[
    {btn:'LP', label:'cr.LP'},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {btn:'LP', label:'cr.LP',              maxMs:800},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:380},
  ]},
  { char:"Ryu", name:"cr.MP cr.HP Shoryuken", diff:3, dmg:"~45%", steps:[
    {btn:'MP', label:'cr.MP'},
    {btn:'HP', label:'cr.HP',              maxMs:500},
    {dir:'623',btn:'HP',label:'Shoryuken HP', maxMs:380},
  ]},
  { char:"Ryu", name:"cr.LP cr.MP Hadoken", diff:3, dmg:"~30%", steps:[
    {btn:'LP', label:'cr.LP'},
    {btn:'MP', label:'cr.MP',              maxMs:500},
    {dir:'236',btn:'HP',label:'Hadoken HP', maxMs:450},
  ]},
];
