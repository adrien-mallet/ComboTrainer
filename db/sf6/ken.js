export default [
  // ── DIFF 1 – BnB universels ──────────────────────────────────────────────
  { char:"Ken", name:"cr.MK Hadoken", diff:1, dmg:"~1900", steps:[
    {btn:'MK',label:'cr.MK'},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:500},
  ]},
  { char:"Ken", name:"cr.MP st.MP DP", diff:1, dmg:"~2700", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:500},
  ]},
  { char:"Ken", name:"st.HP punish DP", diff:1, dmg:"~2800", steps:[
    {btn:'HP',label:'st.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:550},
  ]},

  // ── DIFF 2 – Routes d'exécution ──────────────────────────────────────────
  { char:"Ken", name:"Target into DP", diff:2, dmg:"~3100", steps:[
    {btn:'MP',label:'st.MP'},
    {btn:'HP',label:'~HP target',                maxMs:500},
    {dir:'623',btn:'MP',label:'623MP DP',        maxMs:350},
  ]},
  { char:"Ken", name:"Drive Rush cr.HP Jinrai", diff:2, dmg:"~3600", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Jinrai Kick 1', maxMs:400},
    {dir:'236',btn:'HP',label:'236HP Jinrai Kick 2', maxMs:400},
  ]},
  { char:"Ken", name:"cr.HP Tatsumaki DP corner", diff:2, dmg:"~3200", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'HK',label:'214HK Tatsumaki',     maxMs:500},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:400},
  ]},
  { char:"Ken", name:"SA1 Dragonlash punish", diff:2, dmg:"~3400", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:500},
    {dir:'236236',btn:'LP',label:'236236LP Shinryuken', maxMs:600},
  ]},
  { char:"Ken", name:"Drive Rush Target Combo corner", diff:2, dmg:"~3800", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {btn:'HP',label:'~HP target',                    maxMs:450},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:380},
  ]},

  // ── DIFF 3 – Links serrés / Drive Rush avancé ────────────────────────────
  { char:"Ken", name:"SA3 Shinryuken full punish", diff:3, dmg:"~5500", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'HK',label:'214HK Tatsumaki',          maxMs:500},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',           maxMs:400},
    {dir:'236236',btn:'HP',label:'236236HP Shinryuken SA3',minMs:80, maxMs:300},
  ]},
  { char:"Ken", name:"Drive Rush Jinrai corner full", diff:3, dmg:"~4500", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                               maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Jinrai Kick 1',       maxMs:380},
    {dir:'236',btn:'HP',label:'236HP Jinrai Kick 2',       maxMs:350},
    {dir:'623',btn:'HP',label:'623HP Shoryuken OD',        minMs:80, maxMs:280},
  ]},
  { char:"Ken", name:"Perfect Parry DP punish", diff:3, dmg:"~3500", steps:[
    {btn:'HP',label:'Perfect Parry cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',           maxMs:450},
    {dir:'236236',btn:'LP',label:'236236LP SA1 Shinryuken',minMs:80, maxMs:300},
  ]},
];
