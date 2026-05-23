import { DB } from './db/index.js';

/* ============================================================
   STATE
   ============================================================ */
let curGameKey = 'sf6';
let curCombo = null;
let active = false;
let stepIdx = 0;
let cleared = new Set();
let totalCleared = 0;

/* combo list accordion state */
let expandedChars = new Set();
let charFilter = '';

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

/* link timing */
let lastStepTime = 0;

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
    b.onclick=()=>{ curGameKey=k; expandedChars=new Set(); charFilter=''; document.getElementById('charSearch').value=''; buildGameTabs(); buildList(); clearStage(); buildKeymap(); };
    c.appendChild(b);
  });
}

function comboKey(g,combo){ return g+'|'+combo.char+'|'+combo.name; }

function buildList(){
  const g=DB[curGameKey];
  document.getElementById('listTitle').textContent=g.name.toUpperCase();
  document.getElementById('listCount').textContent=g.combos.length;
  const list=document.getElementById('comboList'); list.innerHTML='';

  // group combos by character
  const allGroups=[], charIdx={};
  g.combos.forEach(combo=>{
    if(charIdx[combo.char]===undefined){ charIdx[combo.char]=allGroups.length; allGroups.push({char:combo.char,combos:[]}); }
    allGroups[charIdx[combo.char]].combos.push(combo);
  });

  const filterLow=charFilter.toLowerCase();
  const groups=filterLow ? allGroups.filter(gr=>gr.char.toLowerCase().includes(filterLow)) : allGroups;

  if(groups.length===0){
    const empty=document.createElement('div');
    empty.style.cssText='padding:20px 16px;font-family:"JetBrains Mono",monospace;font-size:11px;color:var(--dim);text-align:center';
    empty.textContent='Aucun résultat';
    list.appendChild(empty);
    return;
  }

  groups.forEach(({char,combos:cs})=>{
    const isOpen=filterLow ? true : expandedChars.has(char);
    const clearedN=cs.filter(c=>cleared.has(comboKey(curGameKey,c))).length;
    const allDone=clearedN===cs.length;

    const hdr=document.createElement('div');
    hdr.className='char-header'+(isOpen?' open':'');
    hdr.innerHTML=`
      <div class="char-arrow">${isOpen?'▼':'▶'}</div>
      <div class="char-name">${char}</div>
      <div class="char-badge">${allDone?`<span class="char-done">✔</span>`:clearedN>0?`<span class="char-prog">${clearedN}/${cs.length}</span>`:`<span class="char-count">${cs.length}</span>`}</div>`;
    hdr.onclick=()=>{ const wasOpen=expandedChars.has(char); expandedChars.clear(); if(!wasOpen) expandedChars.add(char); buildList(); };
    list.appendChild(hdr);

    const section=document.createElement('div');
    section.className='char-combos'+(isOpen?' open':'');
    cs.forEach(combo=>{
      const ck=comboKey(curGameKey,combo);
      const it=document.createElement('div');
      it.className='combo-item'+(cleared.has(ck)?' cleared':'')+(curCombo===combo?' sel':'');
      it.innerHTML=`
        <div class="combo-name">${combo.name}</div>
        <div class="combo-meta">
          <span class="chip diff${combo.diff}">${['','EASY','MED','HARD'][combo.diff]}</span>
          <span class="chip dmg">${combo.dmg}</span>
          <span class="chip" style="background:var(--panel2);color:var(--dim)">${combo.steps.length} STEPS</span>
        </div>
        <div class="done">✔</div>`;
      it.onclick=()=>{ selectCombo(combo,it); };
      section.appendChild(it);
    });
    list.appendChild(section);
  });
}

function selectCombo(combo,el){
  expandedChars.clear(); expandedChars.add(combo.char);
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
  const charge  = s.hold   ? '<div class="charge-bar-wrap"><div class="charge-bar"></div></div>' : '';
  const linkBar = s.maxMs !== undefined ? '<div class="link-bar-wrap"><div class="link-bar"></div></div>' : '';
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
  return `${glyphHtml}<div class="lbl">${s.label||''}</div>${charge}${linkBar}`;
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
  if(ok){
    if(checkStepTiming(step)==='early'){
      setBig('TROP TÔT','fail','Attends encore...');
      setTimeout(()=>{ if(active) setBig('GO!','go','Exécute → '+(curCombo.steps[stepIdx].label||'')); },400);
      return;
    }
    advanceStep();
  } else if(wrongBtn){ flashFail(); }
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
  if(step.dir&&!step.btn&&!step.hold&&motionMatched(step.dir)){
    if(checkStepTiming(step)==='early'){
      setBig('TROP TÔT','fail','Attends encore...');
      setTimeout(()=>{ if(active) setBig('GO!','go','Exécute → '+(step.label||'')); },400);
      return;
    }
    advanceStep();
  }
}

/* Returns 'early'|'ok' based on minMs. maxMs is enforced by tickTiming (RAF). */
function checkStepTiming(step){
  if(step.minMs === undefined) return 'ok';
  return (performance.now() - lastStepTime) < step.minMs ? 'early' : 'ok';
}

function advanceStep(){
  lastStepTime = performance.now();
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

function flashFail(msg='MISS!', hint='Mauvais input — recommence'){
  doFlash('fail');
  setBig(msg,'fail',hint);
  active=false; stepIdx=0; lastStepTime=0;
  document.getElementById('hitN').textContent=0;
  highlightStep();
  setTimeout(()=>{
    if(!active && curCombo){
      active=true; stepIdx=0; dirBuffer=[]; lastNumpad=5;
      lastStepTime=performance.now();
      highlightStep();
      setBig('GO!','go','Exécute → '+(curCombo.steps[0].label||''));
    }
  }, 900);
}

/* Vérifie chaque frame si la fenêtre maxMs du step courant est dépassée. */
function tickTiming(){
  if(!active||!curCombo) return;
  const step=curCombo.steps[stepIdx];
  if(!step||step.maxMs===undefined) return;
  const elapsed=performance.now()-lastStepTime;
  const pct=Math.max(0,(1-elapsed/step.maxMs)*100);
  const bar=document.querySelector('.token.cur .link-bar');
  if(bar){ bar.style.width=pct+'%'; bar.style.background=pct<25?'var(--bad)':'var(--cyan)'; }
  if(elapsed>step.maxMs) flashFail('TROP LENT','Fenêtre dépassée — recommence');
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
  lastStepTime=performance.now();
  document.getElementById('hitN').textContent=0;
  highlightStep();
  setBig('GO!','go','Exécute → '+(curCombo.steps[0].label||''));
};
document.getElementById('resetBtn').onclick=()=>{
  if(!curCombo) return;
  active=false; stepIdx=0; lastStepTime=0;
  document.getElementById('hitN').textContent=0;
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
  tickTiming();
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
  document.getElementById('charSearch').oninput=e=>{ charFilter=e.target.value; buildList(); };
  const slider=document.getElementById('chargeSlider');
  const chargeValEl=document.getElementById('chargeVal');
  slider.oninput=()=>{ chargeHoldMs=parseInt(slider.value,10); chargeValEl.textContent=chargeHoldMs+'ms'; };
})();
