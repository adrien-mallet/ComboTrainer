/* ============================================================
   COMBO DATABASE
   Notation numpad universelle pour la 2D.
   step = { dir:'236'|null, btn:'P'|'HS'|...|null, label:'...' }
   Un step peut être direction seule, bouton seul, ou direction+bouton.
   hold:true sur un step direction = input de charge (maintien).
   ============================================================ */

const DB = {
  sf6: {
    name:"Street Fighter 6",
    buttons:{ LP:'q', MP:'w', HP:'e', LK:'a', MK:'s', HK:'d', DI:'r', DRIVE:'f' },
    btnLabels:{ LP:'Light P', MP:'Med P', HP:'Heavy P', LK:'Light K', MK:'Med K', HK:'Heavy K' },
    btnColors:{ LP:{bg:'#1c3461',fg:'#7eb3ff',short:'LP'}, MP:{bg:'#1c4a6a',fg:'#7ed4ff',short:'MP'}, HP:{bg:'#6a1c1c',fg:'#ff8080',short:'HP'}, LK:{bg:'#1c5a2a',fg:'#80ff9a',short:'LK'}, MK:{bg:'#5a4a1c',fg:'#ffe080',short:'MK'}, HK:{bg:'#44186a',fg:'#d480ff',short:'HK'}, DI:{bg:'#1c5a5a',fg:'#80ffee',short:'DI'}, DRIVE:{bg:'#2a5a1c',fg:'#aaff80',short:'DR'} },
    combos:[
      {char:"Ryu", name:"BnB confirm", diff:1, dmg:"~2200", steps:[
        {btn:'MP',label:'cr.MP'},{btn:'MP',label:'st.MP'},{dir:'236',btn:'HP',label:'236HP Hadoken'}
      ]},
      {char:"Ryu", name:"Drive Rush punish", diff:2, dmg:"~3500", steps:[
        {dir:'66',label:'Drive Rush'},{btn:'HP',label:'cr.HP'},{dir:'623',btn:'HP',label:'623HP Shoryuken'}
      ]},
      {char:"Ken", name:"Target into DP", diff:2, dmg:"~3100", steps:[
        {btn:'MP',label:'st.MP'},{btn:'HP',label:'~HP target'},{dir:'623',btn:'MP',label:'623MP DP'}
      ]},
      {char:"Chun-Li", name:"Legs loop", diff:3, dmg:"~3800", steps:[
        {btn:'HK',label:'st.HK'},{dir:'236',btn:'HK',label:'236HK Legs'},{btn:'HK',label:'~HK rapid'},{dir:'236',btn:'HK',label:'HK OD Legs'}
      ]},
      {char:"Cammy", name:"Spiral combo", diff:2, dmg:"~3400", steps:[
        {btn:'MP',label:'cr.MP'},{btn:'MK',label:'st.MK'},{dir:'421',btn:'HK',label:'421HK Spiral'}
      ]},
      {char:"Guile", name:"Charge boom flash", diff:3, dmg:"~3000", steps:[
        {dir:'4',label:'hold back',hold:true},{dir:'6',btn:'HP',label:'Sonic Boom'},{dir:'2',label:'hold down',hold:true},{dir:'8',btn:'HK',label:'Flash Kick'}
      ]},
    ]
  },

  sf2: {
    name:"Street Fighter II",
    buttons:{ LP:'q', MP:'w', HP:'e', LK:'a', MK:'s', HK:'d' },
    btnLabels:{ LP:'Jab', MP:'Strong', HP:'Fierce', LK:'Short', MK:'Forward', HK:'Roundhouse' },
    btnColors:{ LP:{bg:'#1c3461',fg:'#7eb3ff',short:'LP'}, MP:{bg:'#1c4a6a',fg:'#7ed4ff',short:'MP'}, HP:{bg:'#6a1c1c',fg:'#ff8080',short:'HP'}, LK:{bg:'#1c5a2a',fg:'#80ff9a',short:'LK'}, MK:{bg:'#5a4a1c',fg:'#ffe080',short:'MK'}, HK:{bg:'#44186a',fg:'#d480ff',short:'HK'} },
    combos:[
      {char:"Ryu", name:"Classic 2-hit", diff:1, dmg:"—", steps:[
        {btn:'HK',label:'j.HK'},{btn:'HP',label:'cr.HP'},{dir:'236',btn:'HP',label:'Hadoken'}
      ]},
      {char:"Ken", name:"Crouch into DP", diff:2, dmg:"—", steps:[
        {btn:'MK',label:'cr.MK'},{dir:'623',btn:'HP',label:'Shoryuken'}
      ]},
      {char:"Guile", name:"Charge punish", diff:2, dmg:"—", steps:[
        {dir:'1',label:'charge db',hold:true},{dir:'9',btn:'HK',label:'Flash Kick'}
      ]},
    ]
  },

  ggst: {
    name:"Guilty Gear Strive",
    buttons:{ P:'q', K:'w', S:'e', HS:'r', D:'t' },
    btnLabels:{ P:'Punch', K:'Kick', S:'Slash', HS:'Heavy Slash', D:'Dust' },
    btnColors:{ P:{bg:'#1c3c7a',fg:'#7aacff',short:'P'}, K:{bg:'#7a1c1c',fg:'#ff7a7a',short:'K'}, S:{bg:'#7a6a1c',fg:'#ffee7a',short:'S'}, HS:{bg:'#521c7a',fg:'#cc7aff',short:'HS'}, D:{bg:'#1c6a40',fg:'#7affc8',short:'D'} },
    combos:[
      {char:"Sol Badguy", name:"BnB Gunflame", diff:1, dmg:"~120", steps:[
        {btn:'S',label:'c.S'},{btn:'HS',label:'f.S→HS'},{dir:'236',btn:'HS',label:'236HS Bandit'}
      ]},
      {char:"Sol Badguy", name:"Volcanic Viper end", diff:2, dmg:"~160", steps:[
        {btn:'S',label:'c.S'},{btn:'HS',label:'5HS'},{dir:'623',btn:'S',label:'623S VV'}
      ]},
      {char:"Ky Kiske", name:"Stun Edge route", diff:1, dmg:"~130", steps:[
        {btn:'S',label:'c.S'},{btn:'HS',label:'5HS'},{dir:'236',btn:'S',label:'236S Stun Edge'}
      ]},
      {char:"May", name:"Dolphin loop", diff:2, dmg:"~170", steps:[
        {btn:'S',label:'c.S'},{btn:'HS',label:'5HS'},{dir:'632146',btn:'HS',label:'Dolphin (HCB→F)'}
      ]},
      {char:"Chipp", name:"Rekka pressure", diff:3, dmg:"~150", steps:[
        {btn:'P',label:'5P'},{btn:'K',label:'5K'},{btn:'S',label:'c.S'},{dir:'236',btn:'K',label:'236K Rekka'},{dir:'236',btn:'K',label:'follow-up'}
      ]},
    ]
  },

  kof15: {
    name:"King of Fighters XV",
    buttons:{ A:'q', B:'w', C:'e', D:'r' },
    btnLabels:{ A:'Light P', B:'Light K', C:'Heavy P', D:'Heavy K' },
    btnColors:{ A:{bg:'#1c3c7a',fg:'#7aacff',short:'A'}, B:{bg:'#7a6a1c',fg:'#ffee7a',short:'B'}, C:{bg:'#7a1c1c',fg:'#ff7a7a',short:'C'}, D:{bg:'#521c7a',fg:'#cc7aff',short:'D'} },
    combos:[
      {char:"Kyo", name:"Rekka chain", diff:2, dmg:"~280", steps:[
        {btn:'C',label:'cl.C'},{dir:'236',btn:'C',label:'236C'},{dir:'236',btn:'A',label:'~A'},{dir:'214',btn:'C',label:'214C finish'}
      ]},
      {char:"Terry", name:"Power combo", diff:2, dmg:"~300", steps:[
        {btn:'C',label:'cl.C'},{dir:'236',btn:'C',label:'Power Wave'},{dir:'623',btn:'C',label:'Burn Knuckle DP'}
      ]},
      {char:"Iori", name:"Rekka rush", diff:3, dmg:"~320", steps:[
        {btn:'C',label:'cl.C'},{dir:'214',btn:'A',label:'214A'},{dir:'214',btn:'A',label:'~A'},{dir:'214',btn:'A',label:'~A'}
      ]},
      {char:"Leona", name:"Charge BnB", diff:2, dmg:"~270", steps:[
        {dir:'2',label:'charge d',hold:true},{dir:'8',btn:'D',label:'Moon Slasher'},{dir:'46',btn:'C',label:'46C Slash'}
      ]},
    ]
  },

  tekken8: {
    name:"Tekken 8",
    note:"Notation Tekken : 1=jab G, 2=jab D, 3=kick G, 4=kick D · f/b/u/d directions",
    buttons:{ '1':'q', '2':'w', '3':'a', '4':'s' },
    btnLabels:{ '1':'Left Punch', '2':'Right Punch', '3':'Left Kick', '4':'Right Kick' },
    btnColors:{ '1':{bg:'#1c3c7a',fg:'#7aacff',short:'①'}, '2':{bg:'#1c6a40',fg:'#7affc8',short:'②'}, '3':{bg:'#6a1c40',fg:'#ff7ab0',short:'③'}, '4':{bg:'#6a3a1c',fg:'#ffaa7a',short:'④'} },
    tekken:true,
    combos:[
      {char:"Kazuya", name:"Electric starter", diff:3, dmg:"—", steps:[
        {dir:'f',label:'f'},{dir:'n',label:'n'},{dir:'d',label:'d'},{dir:'df',btn:'2',label:'EWGF'}
      ]},
      {char:"Jin", name:"Magic 4 combo", diff:2, dmg:"—", steps:[
        {btn:'4',label:'4 (high kick)'},{dir:'f',btn:'4',label:'f+4'},{dir:'b',btn:'3',label:'b+3'}
      ]},
      {char:"Paul", name:"Deathfist setup", diff:1, dmg:"—", steps:[
        {btn:'2',label:'2 jab'},{dir:'qcf',btn:'2',label:'qcf+2 Deathfist'}
      ]},
      {char:"King", name:"Jaguar string", diff:2, dmg:"—", steps:[
        {dir:'f',btn:'2',label:'f+2'},{btn:'1',label:'1'},{dir:'df',btn:'2',label:'df+2 launch'}
      ]},
    ]
  },

  mk1: {
    name:"Mortal Kombat 1",
    buttons:{ FP:'q', BP:'w', FK:'a', BK:'s' },
    btnLabels:{ FP:'Front Punch', BP:'Back Punch', FK:'Front Kick', BK:'Back Kick' },
    btnColors:{ FP:{bg:'#1c3c7a',fg:'#7aacff',short:'FP'}, BP:{bg:'#7a1c1c',fg:'#ff7a7a',short:'BP'}, FK:{bg:'#1c6a40',fg:'#7affc8',short:'FK'}, BK:{bg:'#7a6a1c',fg:'#ffee7a',short:'BK'} },
    combos:[
      {char:"Scorpion", name:"Spear combo", diff:1, dmg:"~25%", steps:[
        {btn:'FP',label:'1'},{btn:'FP',label:'1,1'},{dir:'214',btn:'FP',label:'Spear (B,F)'}
      ]},
      {char:"Sub-Zero", name:"Ice klone", diff:2, dmg:"~28%", steps:[
        {btn:'FP',label:'1'},{btn:'BP',label:'2'},{dir:'236',btn:'FK',label:'Ice Ball'}
      ]},
      {char:"Liu Kang", name:"Bicycle string", diff:2, dmg:"~30%", steps:[
        {btn:'BK',label:'4'},{dir:'214',btn:'BK',label:'Bicycle Kick'},{dir:'236',btn:'FP',label:'Fireball'}
      ]},
    ]
  },
};

/* ============================================================
   STATE
   ============================================================ */
let curGameKey = 'sf6';
let curCombo = null;
let active = false;
let stepIdx = 0;
let cleared = new Set();
let totalCleared = 0;

/* input buffer for motion detection */
let dirBuffer = [];
const DIR_WINDOW = 700;
let heldDirs = new Set();
let lastNumpad = 5;

const DIRKEYS = {
  'ArrowUp':'u','ArrowDown':'d','ArrowLeft':'b','ArrowRight':'f'
};

/* charge hold tracking */
const dirKeyDownTime = {};
let chargeHoldMs = 500;

/* ============================================================
   NUMPAD / MOTION ENGINE
   ============================================================ */
function computeNumpad(){
  const up=heldDirs.has('u'), down=heldDirs.has('d'), back=heldDirs.has('b'), fwd=heldDirs.has('f');
  if(up&&back) return 7; if(up&&fwd) return 9; if(up) return 8;
  if(down&&back) return 1; if(down&&fwd) return 3; if(down) return 2;
  if(back) return 4; if(fwd) return 6;
  return 5;
}

function pushDir(){
  const n = computeNumpad();
  if(n!==lastNumpad){
    const t = performance.now();
    dirBuffer.push({n, t});
    if(dirBuffer.length>30) dirBuffer.shift();
    lastNumpad = n;
    if(n!==5) addHistory(String(n),'dir');
  }
}

function motionMatched(motion){
  const now = performance.now();
  const recent = dirBuffer.filter(d=>now-d.t<=DIR_WINDOW).map(d=>d.n);
  const seq=[]; for(const n of recent){ if(seq[seq.length-1]!==n) seq.push(n); }

  const TEKKEN_MAP = { 'qcf':'236','qcb':'214','f':'6','b':'4','u':'8','d':'2','df':'3','db':'1','uf':'9','ub':'7','n':'5' };
  let m = TEKKEN_MAP[motion]!==undefined ? TEKKEN_MAP[motion] : motion;

  if(m.length===1){
    const want = parseInt(m,10);
    return seq.includes(want) || computeNumpad()===want;
  }
  const want = m.split('').map(Number);
  let wi = want.length-1;
  for(let i=seq.length-1;i>=0 && wi>=0;i--){
    if(seq[i]===want[wi]) wi--;
  }
  return wi<0;
}

/* ============================================================
   RENDER
   ============================================================ */
function glyphForDir(dir){
  const map={
    '236':'↓↘→','214':'↓↙←','623':'→↓↘','421':'←↓↙','632146':'↘↓↙←→','46':'←→',
    '6':'→','4':'←','2':'↓','8':'↑','1':'↙','3':'↘','7':'↖','9':'↗','66':'→→',
    'f':'→','b':'←','u':'↑','d':'↓','df':'↘','db':'↙','uf':'↗','ub':'↖','n':'·',
    'qcf':'↓↘→','qcb':'↓↙←'
  };
  return map[dir]||dir;
}

function buildGameTabs(){
  const c=document.getElementById('games'); c.innerHTML='';
  Object.entries(DB).forEach(([k,g])=>{
    const b=document.createElement('div');
    b.className='game-tab'+(k===curGameKey?' active':'');
    b.textContent=g.name;
    b.onclick=()=>{ curGameKey=k; buildGameTabs(); buildList(); clearStage(); buildKeymap(); };
    c.appendChild(b);
  });
}

function comboKey(g,combo){ return g+'|'+combo.char+'|'+combo.name; }

function buildList(){
  const g=DB[curGameKey];
  document.getElementById('listTitle').textContent=g.name.toUpperCase();
  document.getElementById('listCount').textContent=g.combos.length;
  const list=document.getElementById('comboList'); list.innerHTML='';
  g.combos.forEach((combo)=>{
    const it=document.createElement('div');
    const ck=comboKey(curGameKey,combo);
    it.className='combo-item'+(cleared.has(ck)?' cleared':'');
    it.innerHTML=`
      <div class="combo-char">${combo.char}</div>
      <div class="combo-name">${combo.name}</div>
      <div class="combo-meta">
        <span class="chip diff${combo.diff}">${['','EASY','MED','HARD'][combo.diff]}</span>
        <span class="chip dmg">${combo.dmg}</span>
        <span class="chip" style="background:var(--panel2);color:var(--dim)">${combo.steps.length} STEPS</span>
      </div>
      <div class="done">✔</div>`;
    it.onclick=()=>{ selectCombo(combo,it); };
    list.appendChild(it);
  });
}

function selectCombo(combo,el){
  document.querySelectorAll('.combo-item').forEach(x=>x.classList.remove('sel'));
  if(el) el.classList.add('sel');
  curCombo=combo; active=false; stepIdx=0;
  const g=DB[curGameKey];
  document.getElementById('curChar').textContent=combo.char;
  document.getElementById('curName').textContent=combo.name+' · '+combo.dmg+' dmg';
  document.getElementById('curGame').textContent=g.name;
  renderNotation();
  document.getElementById('totN').textContent=combo.steps.length;
  document.getElementById('hitN').textContent=0;
  setBig('READY','idle','Clique Démarrer puis exécute le combo');
}

function buildTokenHTML(s, g){
  const bc = g.btnColors && s.btn ? g.btnColors[s.btn] : null;
  const dirGlyph = s.dir ? glyphForDir(s.dir) : '';
  const btnShort = bc ? (bc.short||s.btn) : s.btn;
  const charge = s.hold ? '<div class="charge-bar-wrap"><div class="charge-bar"></div></div>' : '';
  let glyphHtml;
  if(s.dir && s.btn){
    const ballStyle = bc
      ? `background:${bc.bg};color:${bc.fg};border-color:${bc.fg}44`
      : `background:var(--panel2);color:var(--ink);border-color:var(--line)`;
    glyphHtml = `<div class="glyph glyph-wide"><span style="color:var(--cyan);font-size:13px">${dirGlyph}</span><span style="color:var(--dim);font-size:11px">+</span><div class="btn-ball sz-sm" style="${ballStyle}">${btnShort}</div></div>`;
  } else if(s.btn){
    if(bc){
      glyphHtml = `<div class="glyph glyph-btn" style="background:${bc.bg};color:${bc.fg};border-color:${bc.fg}44;font-size:${btnShort.length>2?'11px':'14px'}">${btnShort}</div>`;
    } else {
      glyphHtml = `<div class="glyph" style="font-size:${(s.btn||'').length>3?'12px':'18px'}">${s.btn}</div>`;
    }
  } else {
    glyphHtml = `<div class="glyph" style="font-size:${dirGlyph.length>4?'14px':'20px'}">${dirGlyph}</div>`;
  }
  return `${glyphHtml}<div class="lbl">${s.label||''}</div>${charge}`;
}

function renderNotation(){
  const n=document.getElementById('notation'); n.innerHTML='';
  if(!curCombo){ n.innerHTML='<span style="color:var(--dim);font-family:monospace">— select a combo —</span>'; return;}
  const g=DB[curGameKey];
  curCombo.steps.forEach((s,i)=>{
    if(i>0){ const sep=document.createElement('span'); sep.className='sep'; sep.textContent='›'; n.appendChild(sep); }
    const t=document.createElement('div'); t.className='token'; t.dataset.idx=i;
    t.innerHTML=buildTokenHTML(s,g);
    n.appendChild(t);
  });
  highlightStep();
}

function highlightStep(){
  document.querySelectorAll('.token').forEach((t,i)=>{
    t.classList.remove('cur','hit');
    if(i<stepIdx) t.classList.add('hit');
    else if(i===stepIdx && active) t.classList.add('cur');
  });
}

function setBig(txt,cls,hint){
  const b=document.getElementById('bigText');
  b.textContent=txt; b.className='big '+cls;
  if(hint!==undefined) document.getElementById('hintText').textContent=hint;
}

function clearStage(){
  curCombo=null; active=false; stepIdx=0;
  document.getElementById('curChar').textContent='—';
  document.getElementById('curName').textContent='Sélectionne un combo à gauche';
  document.getElementById('curGame').textContent=DB[curGameKey].name;
  renderNotation();
  document.getElementById('totN').textContent=0;
  document.getElementById('hitN').textContent=0;
  setBig('READY','idle','Choisis un combo puis clique Démarrer');
}

function buildKeymap(){
  const g=DB[curGameKey];
  document.getElementById('mapGame').textContent='· '+g.name;
  const grid=document.getElementById('kmGrid'); grid.innerHTML='';
  const dirs=[['↑','ArrowUp'],['↓','ArrowDown'],['←','ArrowLeft'],['→','ArrowRight']];
  dirs.forEach(([sym])=>{
    const d=document.createElement('div'); d.className='km';
    d.innerHTML=`<kbd>${sym}</kbd><span>=</span><b>direction</b>`; grid.appendChild(d);
  });
  Object.entries(g.buttons).forEach(([btn,key])=>{
    const lbl=(g.btnLabels&&g.btnLabels[btn])||btn;
    const bc=g.btnColors&&g.btnColors[btn];
    const d=document.createElement('div'); d.className='km';
    const icon=bc
      ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:${bc.bg};color:${bc.fg};border:1px solid ${bc.fg}44;font-family:'JetBrains Mono',monospace;font-weight:800;font-size:9px;flex-shrink:0">${bc.short||btn}</span>`
      : `<b>${btn}</b>`;
    d.innerHTML=`<kbd>${key.toUpperCase()}</kbd><span>=</span>${icon} <span style="font-size:10px">${lbl}</span>`;
    grid.appendChild(d);
  });
}

/* ============================================================
   INPUT HISTORY FEED
   ============================================================ */
function addHistory(glyph,type){
  const row=document.getElementById('histRow');
  const el=document.createElement('div');
  el.className='hist-glyph '+(type==='dir'?'g-dir':'g-btn');
  el.textContent=glyph;
  if(type==='btn'){
    const bc=DB[curGameKey].btnColors&&DB[curGameKey].btnColors[glyph];
    if(bc){ el.style.background=bc.bg; el.style.color=bc.fg; el.style.borderColor=bc.fg+'44'; el.style.borderRadius='50%'; }
  }
  row.appendChild(el);
  while(row.children.length>22) row.removeChild(row.firstChild);
}

/* ============================================================
   BUTTON PRESS + STEP MATCHING
   ============================================================ */
function pressButton(btn){
  addHistory(btn,'btn');
  if(active) tryAdvance(btn);
}

function tryAdvance(pressedBtn){
  if(!curCombo) return;
  const step=curCombo.steps[stepIdx];
  let ok=false, wrongBtn=false;
  if(step.dir && step.btn){
    ok = (step.btn===pressedBtn) && motionMatched(step.dir);
    if(step.btn!==pressedBtn) wrongBtn=true;
  } else if(step.btn && !step.dir){
    ok = (step.btn===pressedBtn);
    if(!ok) wrongBtn=true;
  }
  if(ok){ advanceStep(); }
  else if(wrongBtn){ flashFail(); }
}

/* charge detection */
function getChargeHeldMs(numpadDir){
  const map={'1':['d','b'],'2':['d'],'3':['d','f'],'4':['b'],'6':['f'],'7':['u','b'],'8':['u'],'9':['u','f']};
  const keys=map[String(numpadDir)];
  if(!keys) return 0;
  const now=performance.now();
  const times=keys.map(k=>dirKeyDownTime[k]?now-dirKeyDownTime[k]:0);
  return Math.min(...times);
}

function tickCharge(){
  if(!active||!curCombo) return;
  const step=curCombo.steps[stepIdx];
  if(step&&step.dir&&!step.btn&&step.hold){
    const pct=Math.min(100,(getChargeHeldMs(step.dir)/chargeHoldMs)*100);
    const bar=document.querySelector('.token.cur .charge-bar');
    if(bar) bar.style.width=pct+'%';
    if(pct>=100) advanceStep();
  }
}

function checkDirOnlyStep(){
  if(!active||!curCombo) return;
  const step=curCombo.steps[stepIdx];
  if(step.dir&&!step.btn&&!step.hold){
    if(motionMatched(step.dir)) advanceStep();
  }
}

function advanceStep(){
  stepIdx++;
  document.getElementById('hitN').textContent=stepIdx;
  highlightStep();
  if(stepIdx>=curCombo.steps.length){
    finishCombo();
  } else {
    setBig('HIT '+stepIdx,'go','Continue → '+(curCombo.steps[stepIdx].label||''));
  }
}

function finishCombo(){
  active=false;
  setBig('COMBO!','win','Combo réussi ✔ — bien joué');
  doFlash('win');
  const ck=comboKey(curGameKey,curCombo);
  if(!cleared.has(ck)){
    cleared.add(ck); totalCleared++;
    document.getElementById('clearedTxt').textContent='CLEARED: '+totalCleared;
    saveProgress();
  }
  buildList();
  setTimeout(()=>{ if(curCombo) document.getElementById('hitN').textContent=curCombo.steps.length; },10);
}

function flashFail(){
  doFlash('fail');
  setBig('MISS!','fail','Mauvais input — recommence');
  active=false; stepIdx=0;
  document.getElementById('hitN').textContent=0;
  highlightStep();
  setTimeout(()=>{
    if(!active && curCombo){
      active=true; stepIdx=0; dirBuffer=[]; lastNumpad=5;
      highlightStep();
      setBig('GO!','go','Exécute → '+(curCombo.steps[0].label||''));
    }
  }, 900);
}

function doFlash(type){
  const f=document.getElementById('flash');
  f.className='flash '+type;
  setTimeout(()=>{f.className='flash';},500);
}

/* ============================================================
   CONTROLS
   ============================================================ */
document.getElementById('startBtn').onclick=()=>{
  if(!curCombo){ setBig('PICK ONE','idle','← Sélectionne d\'abord un combo'); return; }
  active=true; stepIdx=0; dirBuffer=[]; lastNumpad=5;
  document.getElementById('hitN').textContent=0;
  highlightStep();
  setBig('GO!','go','Exécute → '+(curCombo.steps[0].label||''));
};
document.getElementById('resetBtn').onclick=()=>{
  if(!curCombo) return;
  active=false; stepIdx=0; document.getElementById('hitN').textContent=0;
  highlightStep(); setBig('READY','idle','Clique Démarrer pour réessayer');
};

/* ============================================================
   KEYBOARD
   ============================================================ */
window.addEventListener('keydown',e=>{
  if(DIRKEYS[e.key]!==undefined){
    e.preventDefault();
    const d=DIRKEYS[e.key];
    if(!heldDirs.has(d)){ heldDirs.add(d); dirKeyDownTime[d]=performance.now(); pushDir(); checkDirOnlyStep(); }
    return;
  }
  if(e.key===' '||e.key==='Enter'){ e.preventDefault(); document.getElementById('startBtn').click(); return; }
  if(e.key==='Escape'){ e.preventDefault(); document.getElementById('resetBtn').click(); return; }
  if(e.repeat) return;
  const g=DB[curGameKey];
  const key=e.key.toLowerCase();
  for(const [btn,k] of Object.entries(g.buttons)){
    if(k===key){ pressButton(btn); return; }
  }
});
window.addEventListener('keyup',e=>{
  if(DIRKEYS[e.key]!==undefined){ const d=DIRKEYS[e.key]; heldDirs.delete(d); delete dirKeyDownTime[d]; pushDir(); }
});

/* ============================================================
   GAMEPAD
   ============================================================ */
let gpIndex=null, gpPrevBtn=[];
window.addEventListener('gamepadconnected',e=>{
  gpIndex=e.gamepad.index;
  document.getElementById('padDot').classList.add('on');
  document.getElementById('padTxt').textContent='GAMEPAD: '+e.gamepad.id.slice(0,22).toUpperCase();
});
window.addEventListener('gamepaddisconnected',()=>{
  gpIndex=null;
  document.getElementById('padDot').classList.remove('on');
  document.getElementById('padTxt').textContent='NO GAMEPAD — USE KEYBOARD';
});

function pollGamepad(){
  if(gpIndex!==null){
    const gp=navigator.getGamepads()[gpIndex];
    if(gp){
      const ax0=gp.axes[0]||0, ax1=gp.axes[1]||0;
      const dz=0.5;
      const up=(gp.buttons[12]&&gp.buttons[12].pressed)||ax1<-dz;
      const down=(gp.buttons[13]&&gp.buttons[13].pressed)||ax1>dz;
      const left=(gp.buttons[14]&&gp.buttons[14].pressed)||ax0<-dz;
      const right=(gp.buttons[15]&&gp.buttons[15].pressed)||ax0>dz;
      setHeld('u',up); setHeld('d',down); setHeld('b',left); setHeld('f',right);

      const g=DB[curGameKey];
      const btnNames=Object.keys(g.buttons);
      const order=[2,3,5,0,1,4,6,7];
      for(let i=0;i<btnNames.length && i<order.length;i++){
        const bi=order[i]; const pressed=gp.buttons[bi]&&gp.buttons[bi].pressed;
        if(pressed && !gpPrevBtn[bi]){ pressButton(btnNames[i]); }
        gpPrevBtn[bi]=pressed;
      }
    }
  }
  tickCharge();
  requestAnimationFrame(pollGamepad);
}

let _heldChanged=false;
function setHeld(d,on){
  const had=heldDirs.has(d);
  if(on&&!had){heldDirs.add(d);dirKeyDownTime[d]=performance.now();_heldChanged=true;}
  if(!on&&had){heldDirs.delete(d);delete dirKeyDownTime[d];_heldChanged=true;}
  if(_heldChanged){ pushDir(); checkDirOnlyStep(); _heldChanged=false; }
}
requestAnimationFrame(pollGamepad);

/* ============================================================
   PERSISTENCE
   ============================================================ */
function saveProgress(){
  try{ localStorage.setItem('frame_cleared', JSON.stringify([...cleared])); }catch(e){}
}
function loadProgress(){
  try{
    const r=localStorage.getItem('frame_cleared');
    if(r){ cleared=new Set(JSON.parse(r)); totalCleared=cleared.size;
      document.getElementById('clearedTxt').textContent='CLEARED: '+totalCleared; }
  }catch(e){}
}

/* ============================================================
   INIT
   ============================================================ */
(function init(){
  loadProgress();
  buildGameTabs(); buildList(); buildKeymap(); clearStage();
  const slider=document.getElementById('chargeSlider');
  const chargeValEl=document.getElementById('chargeVal');
  slider.oninput=()=>{ chargeHoldMs=parseInt(slider.value,10); chargeValEl.textContent=chargeHoldMs+'ms'; };
})();
