export default [
  // ── EASY ──────────────────────────────────────────────────────────────────
  { char:"Chun-Li", name:"Kikoken punish", diff:1, dmg:"~20%", steps:[
    {btn:'MP', label:'s.MP'},
    {dir:'236',btn:'HP', label:'Kikoken HP',         maxMs:550},
  ]},
  { char:"Chun-Li", name:"cr.MK into Kikoken", diff:1, dmg:"~22%", steps:[
    {btn:'MK', label:'cr.MK'},
    {dir:'236',btn:'HP', label:'Kikoken HP',         maxMs:550},
  ]},
  { char:"Chun-Li", name:"s.HP poke", diff:1, dmg:"~18%", steps:[
    {btn:'HP', label:'s.HP'},
  ]},
  { char:"Chun-Li", name:"Jab confirm Kikoken", diff:1, dmg:"~18%", steps:[
    {btn:'LP', label:'s.LP'},
    {dir:'236',btn:'LP', label:'Kikoken LP',         maxMs:600},
  ]},

  // ── MEDIUM ────────────────────────────────────────────────────────────────
  { char:"Chun-Li", name:"Spinning Bird Kick", diff:2, dmg:"~28%", steps:[
    {btn:'MK',  label:'cr.MK'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'MK', label:'Spinning Bird Kick MK', maxMs:600},
  ]},
  { char:"Chun-Li", name:"Hazanshu combo", diff:2, dmg:"~28%", steps:[
    {btn:'MP',  label:'s.MP'},
    {btn:'MK',  label:'s.MK',                        maxMs:700},
    {dir:'214', btn:'HK', label:'Hazanshu HK',        maxMs:500},
  ]},
  { char:"Chun-Li", name:"cr.HP into Spinning Bird Kick", diff:2, dmg:"~35%", steps:[
    {btn:'HP',  label:'cr.HP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HK', label:'Spinning Bird Kick HK', maxMs:550},
  ]},
  { char:"Chun-Li", name:"j.HK into cr.HP Kikoken", diff:2, dmg:"~38%", steps:[
    {btn:'HK',  label:'j.HK'},
    {btn:'HP',  label:'cr.HP',                       maxMs:700},
    {dir:'236', btn:'HP', label:'Kikoken HP',         maxMs:500},
  ]},
  { char:"Chun-Li", name:"cr.LP cr.LP Kikoken", diff:2, dmg:"~25%", steps:[
    {btn:'LP',  label:'cr.LP'},
    {btn:'LP',  label:'cr.LP',                       maxMs:800},
    {dir:'236', btn:'HP', label:'Kikoken HP',         maxMs:500},
  ]},
  { char:"Chun-Li", name:"s.MP s.MK Kikoken", diff:2, dmg:"~30%", steps:[
    {btn:'MP',  label:'s.MP'},
    {btn:'MK',  label:'s.MK',                        maxMs:700},
    {dir:'236', btn:'HP', label:'Kikoken HP',         maxMs:500},
  ]},
  { char:"Chun-Li", name:"cr.MP into SBK", diff:2, dmg:"~30%", steps:[
    {btn:'MP',  label:'cr.MP'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HK', label:'Spinning Bird Kick HK', maxMs:550},
  ]},
  { char:"Chun-Li", name:"s.HP into Hazanshu", diff:2, dmg:"~30%", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'214', btn:'HK', label:'Hazanshu HK',        maxMs:500},
  ]},

  // ── HARD ──────────────────────────────────────────────────────────────────
  { char:"Chun-Li", name:"j.HK cr.HP SBK HK", diff:3, dmg:"~45%", steps:[
    {btn:'HK',  label:'j.HK'},
    {btn:'HP',  label:'cr.HP',                       maxMs:700},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HK', label:'Spinning Bird Kick HK', maxMs:420},
  ]},
  { char:"Chun-Li", name:"cr.LP cr.MP Kikoken", diff:3, dmg:"~28%", steps:[
    {btn:'LP',  label:'cr.LP'},
    {btn:'MP',  label:'cr.MP',                       maxMs:500},
    {dir:'236', btn:'HP', label:'Kikoken HP',         maxMs:480},
  ]},
  { char:"Chun-Li", name:"Triple cr.LP into SBK", diff:3, dmg:"~32%", steps:[
    {btn:'LP',  label:'cr.LP'},
    {btn:'LP',  label:'cr.LP',                       maxMs:800},
    {btn:'LP',  label:'cr.LP',                       maxMs:800},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'HK', label:'Spinning Bird Kick HK', maxMs:420},
  ]},
  { char:"Chun-Li", name:"s.MP Hazanshu (meaty)", diff:3, dmg:"~32%", steps:[
    {btn:'MP',  label:'s.MP'},
    {dir:'214', btn:'MK', label:'Hazanshu MK',        maxMs:420},
  ]},
];
