export default [
  // ── DIFF 1 – BnB universels ──────────────────────────────────────────────
  { char:"Luke", name:"BnB into Flash Knuckle", diff:1, dmg:"~2400", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:700},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle', maxMs:500},
  ]},
  { char:"Luke", name:"cr.MK Flash Knuckle", diff:1, dmg:"~2000", steps:[
    {btn:'MK',label:'cr.MK'},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle', maxMs:500},
  ]},
  { char:"Luke", name:"st.HP punish Rising Uppercut", diff:1, dmg:"~2700", steps:[
    {btn:'HP',label:'st.HP'},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:550},
  ]},
  { char:"Luke", name:"cr.HP Rising Uppercut", diff:1, dmg:"~2900", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:500},
  ]},

  // ── DIFF 2 – Routes d'exécution ──────────────────────────────────────────
  { char:"Luke", name:"Drive Rush pressure", diff:2, dmg:"~3300", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:400},
  ]},
  { char:"Luke", name:"cr.MP st.HP Flash Knuckle", diff:2, dmg:"~2900", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'HP',label:'st.HP',                         maxMs:550},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle', maxMs:450},
  ]},
  { char:"Luke", name:"Drive Rush st.HP Uppercut", diff:2, dmg:"~3500", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'st.HP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:420},
  ]},
  { char:"Luke", name:"SA1 confirm into Super", diff:2, dmg:"~3600", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle', maxMs:450},
    {dir:'236236',btn:'LP',label:'236236LP SA1 Giga Jacker',maxMs:600},
  ]},
  { char:"Luke", name:"SA3 Critical Art confirm", diff:2, dmg:"~5000", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:500},
    {dir:'236236',btn:'HP',label:'236236HP SA3 Final Strike',maxMs:500},
  ]},

  // ── DIFF 3 – Links serrés / OD / Drive Rush avancé ──────────────────────
  { char:"Luke", name:"OD Flash Knuckle launch", diff:3, dmg:"~4200", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                               maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle',       maxMs:450},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut OD',  minMs:80, maxMs:300},
  ]},
  { char:"Luke", name:"Drive Rush OD Uppercut corner", diff:3, dmg:"~4800", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                               maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle',       maxMs:400},
    {dir:'623',btn:'HP',label:'623HP OD Rising Uppercut',  minMs:80, maxMs:280},
    {dir:'236236',btn:'HP',label:'236236HP SA3 Final Strike',minMs:80, maxMs:280},
  ]},
  { char:"Luke", name:"SA3 OD Flash full corner", diff:3, dmg:"~5500", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                               maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle OD',    maxMs:380},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',     minMs:80, maxMs:280},
    {dir:'236236',btn:'HP',label:'236236HP SA3 Final Strike',minMs:80, maxMs:300},
  ]},
];
