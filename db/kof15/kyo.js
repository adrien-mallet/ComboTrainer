export default [
  // ── EASY (sans barre / 1 barre max) ──────────────────────────────────────
  { char:"Kyo", name:"cl.C Rekka 2 hits", diff:1, dmg:"~200", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu',              maxMs:500},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',   minMs:80,     maxMs:420},
  ]},
  { char:"Kyo", name:"cr.B cr.B confirm rekka", diff:1, dmg:"~220", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:450},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,    maxMs:400},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,    maxMs:380},
  ]},
  { char:"Kyo", name:"st.B st.D poke into 75 Shiki", diff:1, dmg:"~180", steps:[
    {btn:'B', label:'st.B'},
    {btn:'D', label:'st.D',                                       maxMs:500},
    {dir:'623', btn:'A', label:'623A 75 Shiki Kai',  minMs:60,   maxMs:450},
  ]},

  // ── MEDIUM (MAX mode, combos 1-2 barres) ─────────────────────────────────
  { char:"Kyo", name:"Rekka chain full 3 hits", diff:2, dmg:"~280", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu',              maxMs:500},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',   minMs:80,     maxMs:400},
    {dir:'214', btn:'C', label:'~214C (3ème rekka finish)', minMs:80, maxMs:350},
  ]},
  { char:"Kyo", name:"cr.B cr.B MAX rekka", diff:2, dmg:"~320", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:450},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,    maxMs:400},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,    maxMs:380},
    {dir:'214', btn:'C', label:'~214C (finish)',     minMs:80,    maxMs:320},
  ]},
  { char:"Kyo", name:"j.C cl.C rekka MAX", diff:2, dmg:"~340", steps:[
    {btn:'C', label:'j.C'},
    {btn:'C', label:'cl.C',                                       maxMs:500},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,    maxMs:450},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,    maxMs:380},
    {dir:'214', btn:'C', label:'~214C (finish)',     minMs:80,    maxMs:320},
  ]},
  { char:"Kyo", name:"cl.C 75 Shiki DP", diff:2, dmg:"~300", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'623', btn:'C', label:'623C 75 Shiki Kai',              maxMs:470},
  ]},
  { char:"Kyo", name:"cl.C Oniyaki MAX mode activaton", diff:2, dmg:"~350", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:500},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:450},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,   maxMs:400},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,   maxMs:370},
    {dir:'214', btn:'C', label:'~214C (finish)',     minMs:80,   maxMs:320},
  ]},

  // ── HARD (Climax, tight links, cancel chains) ────────────────────────────
  { char:"Kyo", name:"cl.C rekka super DM 182 Shiki", diff:3, dmg:"~420", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu',              maxMs:450},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',   minMs:80,     maxMs:380},
    {dir:'2363214', btn:'A', label:'2363214A Ura 108 Shiki DM', minMs:80, maxMs:300},
  ]},
  { char:"Kyo", name:"MAX mode cl.C rekka Climax", diff:3, dmg:"~580", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:500},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:420},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,   maxMs:380},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,   maxMs:340},
    {dir:'214', btn:'C', label:'~214C (finish)',     minMs:80,   maxMs:300},
    {dir:'2363214', btn:'BD', label:'2363214BD Climax', minMs:80, maxMs:260},
  ]},
  { char:"Kyo", name:"cr.B cr.B DM punish", diff:3, dmg:"~380", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:440},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,    maxMs:380},
    {dir:'2363214', btn:'A', label:'2363214A Ura 108 Shiki DM', minMs:80, maxMs:300},
  ]},
  { char:"Kyo", name:"Neomax punish combo", diff:3, dmg:"~650", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:480},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:420},
    {dir:'236', btn:'C', label:'236C Ara Nikagetsu', minMs:80,   maxMs:370},
    {dir:'236', btn:'A', label:'~A (2ème rekka)',    minMs:80,   maxMs:330},
    {dir:'214', btn:'C', label:'~214C (finish)',     minMs:80,   maxMs:290},
    {dir:'2363214', btn:'BD', label:'2363214BD Neomax Climax', minMs:80, maxMs:250},
  ]},
];
