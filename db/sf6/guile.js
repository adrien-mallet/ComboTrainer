export default [
  // ── DIFF 1 – BnB universels ──────────────────────────────────────────────
  { char:"Guile", name:"Sonic Boom simple", diff:1, dmg:"~1200", steps:[
    {dir:'4',label:'hold back',hold:true},
    {dir:'6',btn:'LP',label:'Sonic Boom LP',         maxMs:700},
  ]},
  { char:"Guile", name:"cr.MP Sonic Boom", diff:1, dmg:"~2000", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom',       maxMs:650},
  ]},
  { char:"Guile", name:"st.HP Flash Kick punish", diff:1, dmg:"~2800", steps:[
    {dir:'2',label:'hold down',hold:true},
    {btn:'HP',label:'st.HP'},
    {dir:'8',btn:'HK',label:'28HK Flash Kick',       maxMs:550},
  ]},

  // ── DIFF 2 – Routes d'exécution ──────────────────────────────────────────
  { char:"Guile", name:"Charge boom flash", diff:2, dmg:"~3000", steps:[
    {dir:'4',label:'hold back',hold:true},
    {dir:'6',btn:'HP',label:'Sonic Boom',            maxMs:700},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'Flash Kick',            maxMs:600},
  ]},
  { char:"Guile", name:"Drive Rush cr.HP Flash Kick", diff:2, dmg:"~3400", steps:[
    {dir:'2',label:'hold down',hold:true},
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'8',btn:'HK',label:'28HK Flash Kick',       maxMs:420},
  ]},
  { char:"Guile", name:"cr.MP cr.HP Boom corner", diff:2, dmg:"~2800", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {btn:'HP',label:'cr.HP',                         maxMs:550},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom',       maxMs:500},
  ]},
  { char:"Guile", name:"SA1 Sonic Hurricane punish", diff:2, dmg:"~3600", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'HP',label:'cr.HP'},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom',       maxMs:500},
    {dir:'4646',btn:'LP',label:'4646LP SA1 Sonic Hurricane',maxMs:600},
  ]},

  // ── DIFF 3 – Links serrés / charge management avancé ────────────────────
  { char:"Guile", name:"Boom Flash Flash corner", diff:3, dmg:"~3800", steps:[
    {dir:'4',label:'hold back',hold:true},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom',            maxMs:700},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'28HK Flash Kick OD',         maxMs:450},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'28HK Flash Kick',            minMs:80, maxMs:320},
  ]},
  { char:"Guile", name:"SA3 Solid Puncher confirm", diff:3, dmg:"~5000", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'HP',label:'cr.HP'},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom OD',         maxMs:500},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'28HK Flash Kick',            maxMs:400},
    {dir:'4646',btn:'HP',label:'4646HP SA3 Solid Puncher',minMs:80, maxMs:300},
  ]},
  { char:"Guile", name:"Drive Rush Boom Flash SA2", diff:3, dmg:"~4500", steps:[
    {dir:'4',label:'hold back',hold:true},
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                              maxMs:600},
    {dir:'6',btn:'HP',label:'46HP Sonic Boom',            maxMs:450},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'28HK Flash Kick',            minMs:80, maxMs:320},
  ]},
];
