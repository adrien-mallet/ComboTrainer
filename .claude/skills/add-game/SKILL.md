# add-game

## Description
Add a new fighting game to FRAME // Combo Trainer. Creates the game folder, button mapping, character files, and wires everything into the DB.

## Input
The user provides the game name and optionally a list of characters. Examples:
- "ajoute Street Fighter Alpha 3"
- "ajoute Samurai Shodown avec Haohmaru, Nakoruru, Genjuro"
- "add Dragon Ball FighterZ with Goku, Vegeta, Gohan"

---

## Step 1 — Determine the game key and button scheme

Choose a short camelCase or kebab-case key for `db/index.js` (e.g. `sfa3`, `samsho`, `dbfz`).

Identify the button scheme. Every game uses one of these archetypes:

| Archetype | Buttons | Typical games |
|-----------|---------|---------------|
| SF 6-button | LP MP HP LK MK HK | SF2, SF Alpha, SF3, SF6 |
| SF 6-button + extras | LP MP HP LK MK HK + DI DRIVE … | SF6 |
| SNK 4-button | A B C D | KOF, Samurai Shodown, Fatal Fury |
| GG/ArcSys | P K S HS D | Guilty Gear Strive, BBCF |
| Tekken 4-button | 1 2 3 4 | Tekken series |
| MK 4-button | FP BP FK BK | Mortal Kombat series |
| Custom | (define from scratch) | — |

---

## Step 2 — Create `db/<key>/index.js`

```js
import charOne from './char-one.js';
// … one import per character

export default {
  name: "Full Game Name",
  buttons:   { BTN:'key', … },   // keyboard key bindings (q w e r a s d f …)
  btnLabels: { BTN:'Label', … }, // human-readable button names
  btnColors: {
    BTN: { bg:'#rrggbb', fg:'#rrggbb', short:'XX' },
    // bg = background, fg = foreground/text, short = 1-3 char abbreviation
  },
  combos: [
    ...charOne,
    // …
  ],
};
```

### Color conventions per archetype

**SF 6-button palette** (reuse exact values for consistency):
```js
LP: {bg:'#1c3461',fg:'#7eb3ff',short:'LP'},
MP: {bg:'#1c4a6a',fg:'#7ed4ff',short:'MP'},
HP: {bg:'#6a1c1c',fg:'#ff8080',short:'HP'},
LK: {bg:'#1c5a2a',fg:'#80ff9a',short:'LK'},
MK: {bg:'#5a4a1c',fg:'#ffe080',short:'MK'},
HK: {bg:'#44186a',fg:'#d480ff',short:'HK'},
```

**SNK 4-button palette**:
```js
A: {bg:'#1c3c7a',fg:'#7aacff',short:'A'},
B: {bg:'#7a6a1c',fg:'#ffee7a',short:'B'},
C: {bg:'#7a1c1c',fg:'#ff7a7a',short:'C'},
D: {bg:'#521c7a',fg:'#cc7aff',short:'D'},
```

**GG/ArcSys palette**:
```js
P:  {bg:'#1c3c7a',fg:'#7aacff',short:'P'},
K:  {bg:'#7a1c1c',fg:'#ff7a7a',short:'K'},
S:  {bg:'#7a6a1c',fg:'#ffee7a',short:'S'},
HS: {bg:'#521c7a',fg:'#cc7aff',short:'HS'},
D:  {bg:'#1c6a40',fg:'#7affc8',short:'D'},
```

**Tekken 4-button palette**:
```js
'1': {bg:'#1c3c7a',fg:'#7aacff',short:'①'},
'2': {bg:'#1c6a40',fg:'#7affc8',short:'②'},
'3': {bg:'#6a1c40',fg:'#ff7ab0',short:'③'},
'4': {bg:'#6a3a1c',fg:'#ffaa7a',short:'④'},
```

---

## Step 3 — Create one file per character: `db/<key>/<char-slug>.js`

File naming: lowercase, spaces → hyphens, accents removed (e.g. `terry-bogard.js`, `m-bison.js`).

```js
export default [
  { char:"Character Name", name:"Combo Name", diff:1, dmg:"~25%", steps:[
    // … steps
  ]},
  // Include ALL notable combos for the character — no limit.
  // Source from community resources (Dustloop, SuperCombo, Tekken Zaibatsu, etc.)
  // Cover the full range: starter BnBs, corner routes, meter variants, punish combos, okizeme enders.
];
```

### Step fields

| Field | Type | Description |
|-------|------|-------------|
| `btn` | string | Button name matching a key in `buttons` (e.g. `'HP'`, `'S'`, `'2'`) |
| `dir` | string | Numpad notation or alias (see table below) |
| `label` | string | Display label shown under the token |
| `hold` | boolean | Charge step — player must hold the direction until the bar fills |
| `maxMs` | number | Link window: player must press within this many ms after the previous step |
| `minMs` | number | Anti-buffer: player must wait at least this many ms after the previous step |

Both `btn` and `dir` can appear together for special moves (e.g. `{dir:'236', btn:'HP', label:'236HP'}`).

### Numpad direction reference
```
7 8 9     ↖ ↑ ↗
4 5 6  =  ← · →
1 2 3     ↙ ↓ ↘
```
Common motions: `236`=QCF, `214`=QCB, `623`=DP, `421`=reverse DP, `632146`=half-circle back, `46`=charge back→fwd.

Tekken aliases also work: `f`, `b`, `u`, `d`, `df`, `db`, `uf`, `ub`, `n`, `qcf`, `qcb`.

### Sources to gather combos from

Search these community resources for each character before writing the file:
- **Dustloop** (dustloop.com) — GG, BB, DNF and other ArcSys games
- **SuperCombo** (wiki.supercombo.gg) — SF, KOF, MK, and most other games
- **Tekken Zaibatsu / Wavu Wiki** — Tekken series
- **Reddit r/[game]** — pinned combo threads and character subreddits
- **YouTube** — "[Character] combo guide [game]" often covers all routes with damage values

Transcribe notation faithfully into numpad format. When damage is given as raw points, keep it (e.g. `"~3200"`); when given as percentage use `"~38%"`.

### Timing guidelines by difficulty

| diff | maxMs typical | feel |
|------|--------------|------|
| 1 (EASY) | 700–900 | generous, beginner-friendly |
| 2 (MED)  | 450–650 | normal execution |
| 3 (HARD) | 250–450 | tight 1-framers, charge links |

Charge steps (`hold:true`) use no `maxMs` — they auto-advance when the charge bar fills.

### Character example (exhaustive — include all combos you can find)
```js
export default [
  // --- EASY (starter routes, universal BnBs) ---
  { char:"Terry Bogard", name:"Power Wave ender", diff:1, dmg:"~30%", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214',btn:'A', label:'214A Crack Shot', maxMs:600},
  ]},
  { char:"Terry Bogard", name:"Standing poke route", diff:1, dmg:"~25%", steps:[
    {btn:'A', label:'5A'},
    {btn:'A', label:'5A',                        maxMs:700},
    {dir:'236',btn:'A', label:'236A Power Wave', maxMs:600},
  ]},

  // --- MEDIUM (execution combos, common tournament routes) ---
  { char:"Terry Bogard", name:"Power Dunk combo", diff:2, dmg:"~40%", steps:[
    {btn:'C', label:'cl.C'},
    {btn:'C', label:'f+C',                        maxMs:500},
    {dir:'623',btn:'B', label:'623B Power Dunk',  maxMs:400},
  ]},
  { char:"Terry Bogard", name:"Corner carry", diff:2, dmg:"~45%", steps:[
    {btn:'C', label:'cl.C'},
    {btn:'D', label:'5D',                          maxMs:500},
    {dir:'236',btn:'C', label:'236C Burn Knuckle', maxMs:450},
    {dir:'214',btn:'B', label:'214B Rising Tackle', maxMs:400},
  ]},

  // --- HARD (tight links, charge links, max damage) ---
  { char:"Terry Bogard", name:"Buster Wolf super", diff:3, dmg:"~55%", steps:[
    {btn:'C', label:'cl.C'},
    {btn:'C', label:'f+C',                         maxMs:500},
    {dir:'236',btn:'C', label:'236C Burn Knuckle', maxMs:350},
    {dir:'236',btn:'C', label:'~236C Power Wave',  maxMs:300, minMs:80},
    {dir:'236',btn:'C', label:'Buster Wolf',        maxMs:250},
  ]},
  { char:"Terry Bogard", name:"MAX mode punish", diff:3, dmg:"~65%", steps:[
    {btn:'C', label:'cl.C'},
    {btn:'C', label:'f+C',                          maxMs:450},
    {dir:'623',btn:'C', label:'623C Power Dunk',    maxMs:350},
    {dir:'632146',btn:'C', label:'Buster Wolf SDM', maxMs:300},
  ]},
];
```

The goal is completeness: a player should be able to train every relevant route for every character without ever leaving the app. Aim for at minimum:
- 1–2 universal BnBs (diff 1)
- 2–3 execution combos / situation-specific routes (diff 2)
- 1–2 max-damage / super / tight-link combos (diff 3)

---

## Step 4 — Wire the game into `db/index.js`

Edit `/home/no-obu/Workspace/Claude/ComboTrainer/db/index.js`:

```js
import sf6     from './sf6/index.js';
// … existing games …
import newGame from './<key>/index.js';   // ← add this line

export const DB = { sf6, sf2, ggst, kof15, tekken8, mk1, newGame };  // ← add key here
```

The key used in `DB` becomes the `curGameKey` in the UI — keep it short (e.g. `sfa3`, `samsho`).

---

## Step 5 — Verify

1. The HTTP server should already be running at `http://localhost:8765` (`python3 -m http.server 8765` from the project root).
2. Open Chrome and check the new game tab appears.
3. Expand a character and select a combo — confirm tokens render with correct button colors.
4. Press Start and test at least one input to confirm the button mapping works.

If the server isn't running: `python3 -m http.server 8765 &`

---

## Checklist

- [ ] `db/<key>/` folder created
- [ ] `db/<key>/index.js` with `name`, `buttons`, `btnLabels`, `btnColors`, `combos`
- [ ] One `.js` file per character in `db/<key>/`
- [ ] Each character has 2–4 combos spanning diff 1–3
- [ ] `db/index.js` updated with import + DB entry
- [ ] Tested in browser: tab visible, buttons colored, inputs recognized
