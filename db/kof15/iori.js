export default [
  // ── EASY (sans barre) ────────────────────────────────────────────────────
  { char:"Iori", name:"cl.C Rekka 1 hit", diff:1, dmg:"~160", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'A', label:'214A Yami Barai',                 maxMs:500},
  ]},
  { char:"Iori", name:"cr.B cr.B into rekka", diff:1, dmg:"~220", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:450},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,     maxMs:400},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,    maxMs:350},
  ]},
  { char:"Iori", name:"st.B cr.A rekka", diff:1, dmg:"~210", steps:[
    {btn:'B', label:'st.B'},
    {btn:'A', label:'cr.A',                                       maxMs:500},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,     maxMs:430},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,    maxMs:370},
  ]},

  // ── MEDIUM (rekka chains, combos MAX mode) ───────────────────────────────
  { char:"Iori", name:"Rekka rush 3 hits", diff:2, dmg:"~320", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'A', label:'214A Yami Barai',                 maxMs:450},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',  minMs:100,     maxMs:350},
    {dir:'214', btn:'A', label:'~A (3ème rekka)',  minMs:100,     maxMs:300},
  ]},
  { char:"Iori", name:"j.C cl.C rekka full", diff:2, dmg:"~360", steps:[
    {btn:'C', label:'j.C'},
    {btn:'C', label:'cl.C',                                       maxMs:500},
    {dir:'214', btn:'A', label:'214A Yami Barai',  minMs:80,      maxMs:420},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',  minMs:100,     maxMs:350},
    {dir:'214', btn:'A', label:'~A (3ème rekka)',  minMs:100,     maxMs:300},
  ]},
  { char:"Iori", name:"cl.C Kototsuki-in DP", diff:2, dmg:"~290", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'623', btn:'B', label:'623B Kototsuki-in', minMs:80,    maxMs:460},
  ]},
  { char:"Iori", name:"cr.B cr.B MAX rekka 3 hits", diff:2, dmg:"~350", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:450},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,    maxMs:390},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,   maxMs:340},
    {dir:'214', btn:'A', label:'~A (3ème rekka)',   minMs:100,   maxMs:290},
  ]},
  { char:"Iori", name:"MAX activation cl.C rekka", diff:2, dmg:"~400", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:500},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:420},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,   maxMs:380},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,  maxMs:330},
    {dir:'214', btn:'A', label:'~A (3ème rekka)',   minMs:100,  maxMs:290},
  ]},
  { char:"Iori", name:"EX rekka chain", diff:2, dmg:"~380", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'AC', label:'214AC EX Yami Barai', minMs:80, maxMs:450},
    {dir:'214', btn:'A',  label:'~A (2ème rekka)',  minMs:100,   maxMs:360},
    {dir:'214', btn:'A',  label:'~A (3ème rekka)',  minMs:100,   maxMs:300},
  ]},

  // ── HARD (DM, Climax, tight links) ──────────────────────────────────────
  { char:"Iori", name:"cl.C rekka into DM", diff:3, dmg:"~450", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'A', label:'214A Yami Barai',                 maxMs:440},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',  minMs:100,     maxMs:350},
    {dir:'632146', btn:'A', label:'632146A Kin 1211 Shiki DM', minMs:80, maxMs:280},
  ]},
  { char:"Iori", name:"MAX cl.C rekka Climax", diff:3, dmg:"~600", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:500},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:410},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,   maxMs:370},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,  maxMs:320},
    {dir:'214', btn:'A', label:'~A (3ème rekka)',   minMs:100,  maxMs:280},
    {dir:'632146', btn:'BD', label:'632146BD Climax DM', minMs:80, maxMs:240},
  ]},
  { char:"Iori", name:"cr.B cr.B DM confirm", diff:3, dmg:"~380", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'B', label:'cr.B',                                       maxMs:500},
    {btn:'A', label:'cr.A',                          minMs:60,    maxMs:440},
    {dir:'214', btn:'A', label:'214A Yami Barai',   minMs:80,    maxMs:380},
    {dir:'214', btn:'A', label:'~A (2ème rekka)',   minMs:100,   maxMs:320},
    {dir:'632146', btn:'A', label:'632146A DM',     minMs:80,    maxMs:260},
  ]},
  { char:"Iori", name:"Corner MAX Climax full", diff:3, dmg:"~680", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'CD', label:'214CD MAX mode',                 maxMs:480},
    {btn:'C',  label:'cl.C',                        minMs:60,    maxMs:400},
    {dir:'214', btn:'AC', label:'214AC EX Yami Barai', minMs:80, maxMs:360},
    {dir:'214', btn:'A',  label:'~A (2ème rekka)',  minMs:100,  maxMs:310},
    {dir:'214', btn:'A',  label:'~A (3ème rekka)',  minMs:100,  maxMs:270},
    {dir:'632146', btn:'BD', label:'632146BD Climax DM', minMs:80, maxMs:230},
  ]},
];
