export default [
  // ── DIFF 1 – BnB universels ──────────────────────────────────────────────
  { char:"Ryu", name:"BnB confirm", diff:1, dmg:"~2200", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                        maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:500},
  ]},
  { char:"Ryu", name:"cr.MK Hadoken", diff:1, dmg:"~1900", steps:[
    {btn:'MK',label:'cr.MK'},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:500},
  ]},
  { char:"Ryu", name:"st.HP Shoryuken punish", diff:1, dmg:"~2600", steps:[
    {btn:'HP',label:'st.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:550},
  ]},
  { char:"Ryu", name:"cr.HP Shoryuken", diff:1, dmg:"~2800", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:500},
  ]},

  // ── DIFF 2 – Routes d'exécution ──────────────────────────────────────────
  { char:"Ryu", name:"Drive Rush punish", diff:2, dmg:"~3500", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:400},
  ]},
  { char:"Ryu", name:"Target Combo into Tatsu", diff:2, dmg:"~2900", steps:[
    {btn:'HP',label:'st.HP'},
    {btn:'HK',label:'~HK target combo',              maxMs:500},
    {dir:'214',btn:'HK',label:'214HK Tatsu',         maxMs:400},
  ]},
  { char:"Ryu", name:"cr.MP st.MP OD Hadoken", diff:2, dmg:"~2700", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {dir:'236',btn:'MP',label:'236MP+HP OD Hadoken', maxMs:450},
  ]},
  { char:"Ryu", name:"Drive Rush cr.HP Tatsu DP", diff:2, dmg:"~3800", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'214',btn:'HK',label:'214HK Tatsu',         maxMs:400},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:380},
  ]},
  { char:"Ryu", name:"SA1 Shinku Hadoken confirm", diff:2, dmg:"~3200", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:450},
    {dir:'236236',btn:'LP',label:'236236LP Shinku Hadoken', maxMs:600},
  ]},

  // ── DIFF 3 – Links serrés / Drive Rush avancé ────────────────────────────
  { char:"Ryu", name:"Drive Rush Combo Corner", diff:3, dmg:"~4200", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                              maxMs:600},
    {dir:'214',btn:'HK',label:'214HK Tatsu',              maxMs:380},
    {dir:'623',btn:'HP',label:'623HP Shoryuken OD',       minMs:80, maxMs:280},
  ]},
  { char:"Ryu", name:"SA3 Shin Shoryuken punish", diff:3, dmg:"~5200", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',          maxMs:500},
    {dir:'236236',btn:'HP',label:'236236HP Shin Shoryuken',minMs:80, maxMs:300},
  ]},
  { char:"Ryu", name:"Perfect Parry combo", diff:3, dmg:"~3900", steps:[
    {btn:'MP',label:'Perfect Parry cr.MP'},
    {btn:'HP',label:'cr.HP',                              maxMs:500},
    {dir:'214',btn:'HK',label:'214HK Tatsu',              maxMs:380},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',          minMs:80, maxMs:300},
  ]},
  { char:"Ryu", name:"SA2 Denjin fullscreen", diff:3, dmg:"~4000", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                              maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',            maxMs:450},
    {dir:'236236',btn:'MP',label:'236236MP Denjin Charge',minMs:80, maxMs:350},
  ]},
];
