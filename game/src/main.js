// The Tidebound Archive — a one-room escape game.
// Chain: chart+clock clue (4·1·7) → desk keypad → brass key + crank;
// book-spine order (8·3·9) → porthole safe → tide lens;
// lens on chart reveals hidden ink (2·6·5) → door chain; key + crank finish the door.
import { drawRoom } from './scene.js';
import { sfx, setMuted } from './audio.js';

const $ = id => document.getElementById(id);
const cv = $('cv'), c = cv.getContext('2d');
const ITEMS = {
  key:   { icon: '🗝️', name: 'Brass key' },
  crank: { icon: '⚙️', name: 'Crank handle' },
  lens:  { icon: '🔍', name: 'Tide lens' },
};
let S;
function fresh() {
  return { started: false, won: false, t0: 0, elapsed: 0, hints: 0,
    inv: [], sel: null, drawerOpen: false, safeOpen: false, lensUsed: false,
    locks: { chain: false, key: false, crank: false }, muted: false };
}
S = fresh();

const HOT = [
  { id: 'chart',  x: 56,  y: 86,  w: 252, h: 216, label: 'Tide & star chart' },
  { id: 'shelf',  x: 356, y: 96,  w: 196, h: 196, label: 'Tide-books shelf' },
  { id: 'window', x: 536, y: 92,  w: 208, h: 208, label: 'Round window — the sea' },
  { id: 'clock',  x: 848, y: 84,  w: 104, h: 210, label: 'Stopped clock' },
  { id: 'desk',   x: 110, y: 380, w: 400, h: 140, label: "Keeper's desk — keypad drawer" },
  { id: 'safe',   x: 596, y: 330, w: 150, h: 172, label: 'Porthole safe — 3 dials' },
  { id: 'door',   x: 992, y: 88,  w: 246, h: 440, label: 'The great door — 3 locks' },
];
let hover = null;

function say(html) { $('dialog').innerHTML = html; }
function objective() {
  const n = Object.values(S.locks).filter(Boolean).length;
  $('locks').textContent = `🔒 ${n}/3 locks open`;
  $('objective').textContent =
    S.won ? 'Free at last — mind the wet steps.' :
    !S.drawerOpen ? 'Objective: find a way into the desk drawer.' :
    !S.safeOpen ? 'Objective: the porthole safe hides something. Check the books.' :
    !S.lensUsed ? 'Objective: use the tide lens somewhere with ink…' :
    n < 3 ? `Objective: open the great door — ${3 - n} lock${3 - n > 1 ? 's' : ''} to go.` :
    'Objective: push the door open!';
}
function renderInv() {
  const inv = $('inv'); inv.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = S.inv[i], d = document.createElement('div');
    d.className = 'slot' + (id ? (S.sel === id ? ' sel' : '') : ' empty');
    d.innerHTML = id ? `<span class="ic">${ITEMS[id].icon}</span>${ITEMS[id].name}` : '<span class="ic">·</span>empty';
    if (id) d.onclick = () => { S.sel = S.sel === id ? null : id; sfx.click();
      say(S.sel ? `<b>${ITEMS[id].name}</b> in hand — click where to use it.` : 'Put it away.'); renderInv(); };
    inv.appendChild(d);
  }
  objective();
}
function give(id) { if (!S.inv.includes(id)) S.inv.push(id); renderInv(); }
function fmt(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }

// ---- keypad (desk drawer + door chain share it) ----
let padTarget = null, padCode = '';
function openPad(target) {
  padTarget = target; padCode = '';
  $('padTitle').textContent = target === 'desk' ? 'Desk Drawer Keypad' : 'Door Chain Keypad';
  $('code').textContent = '···';
  $('keypad').classList.remove('hidden'); sfx.click();
}
function closePad() { $('keypad').classList.add('hidden'); padTarget = null; }
function padPress(d) {
  if (!padTarget) return;
  if (d === '⌫') padCode = padCode.slice(0, -1);
  else if (padCode.length < 3) padCode += d;
  sfx.key();
  $('code').textContent = (padCode + '···').slice(0, 3);
  if (padCode.length === 3) setTimeout(checkPad, 220);
}
function checkPad() {
  const want = padTarget === 'desk' ? '417' : '265';
  if (padCode !== want) { sfx.deny(); $('code').textContent = '✗✗✗';
    say(padTarget === 'desk' ? 'Buzz. Wrong code — the chart and clock agree on something…' : 'The chain rattles. Wrong code.');
    padCode = ''; setTimeout(() => { if (padTarget) $('code').textContent = '···'; }, 600); return; }
  sfx.unlock(); const target = padTarget; closePad();
  if (target === 'desk') {
    S.drawerOpen = true; give('key'); give('crank'); sfx.pickup();
    say('Click! Inside: a <b>🗝️ brass key</b> and a <b>⚙️ crank handle</b>. Both pocketed.');
  } else {
    S.locks.chain = true;
    say('⛓ The coded chain falls away with a clatter. <b>Lock 1 of 3 open.</b>');
    maybeWin();
  }
  renderInv();
}
for (const d of ['1','2','3','4','5','6','7','8','9','⌫','0','✓']) {
  const b = document.createElement('button'); b.textContent = d;
  b.onclick = () => d === '✓' ? (padCode.length === 3 && checkPad()) : padPress(d);
  $('pad').appendChild(b);
}
$('padClear').onclick = () => { padCode = ''; $('code').textContent = '···'; };
$('padClose').onclick = closePad;

// ---- porthole safe dials ----
const dialVals = [0, 0, 0];
function renderDials() {
  const box = $('dials'); box.innerHTML = '';
  dialVals.forEach((v, i) => {
    const d = document.createElement('div'); d.className = 'dial';
    d.innerHTML = `<button>▲</button><div class="num">${v}</div><button>▼</button>`;
    const [up, , down] = d.children;
    up.onclick = () => { dialVals[i] = (dialVals[i] + 1) % 10; sfx.key(); renderDials(); };
    down.onclick = () => { dialVals[i] = (dialVals[i] + 9) % 10; sfx.key(); renderDials(); };
    box.appendChild(d);
  });
}
$('dialClose').onclick = () => $('dialBox').classList.add('hidden');
$('dialTry').onclick = () => {
  if (dialVals.join('') === '839') {
    S.safeOpen = true; $('dialBox').classList.add('hidden');
    give('lens'); sfx.unlock(); setTimeout(() => sfx.pickup(), 150);
    say('The porthole safe swings open: a <b>🔍 tide lens</b> in velvet. “For reading what the sea wrote,” says the tag.');
  } else { sfx.deny(); say('The handle refuses to turn. Three numbered spines, in shelf order…'); }
  renderInv();
};

// ---- door locks & winning ----
function maybeWin() {
  if (Object.values(S.locks).every(Boolean) && !S.won) {
    S.won = true; S.elapsed = (performance.now() - S.t0) / 1000;
    sfx.clunk(); setTimeout(() => sfx.win(), 250);
    const stars = S.hints === 0 ? 3 : S.hints <= 2 ? 2 : 1;
    $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('winText').innerHTML = `All <b>3 locks</b> open. Dawn, gulls, and dry land.<br>
      ⏱ Time <b>${fmt(S.elapsed)}</b> · 💡 Hints used <b>${S.hints}</b> · 🔒 Locks <b>3/3</b><br>
      ${stars === 3 ? 'A keeper-grade escape — no hints at all!' : stars === 2 ? 'Sharp work, keeper.' : 'Out is out. The tide forgives.'}`;
    setTimeout(() => $('win').classList.remove('hidden'), 700);
    say('🌅 The great door groans open on the morning tide…');
  }
  objective();
}
function clickDoor() {
  if (S.won) return;
  if (S.sel === 'key' && !S.locks.key) {
    S.locks.key = true; S.sel = null; sfx.unlock();
    say('🗝️ The brass key turns like it was oiled yesterday. <b>Key lock open.</b>'); renderInv(); maybeWin(); return;
  }
  if (S.sel === 'crank' && !S.locks.crank) {
    S.locks.crank = true; S.sel = null; sfx.crank(); setTimeout(() => sfx.clunk(), 700);
    say('⚙️ Crank seated — you wind, gears grind, the bolt slides and the floor water drains away. <b>Crank lock open.</b>');
    renderInv(); maybeWin(); return;
  }
  if (!S.locks.chain) {
    if (S.lensUsed) { openPad('chain'); return; }
    sfx.deny(); say('⛓ A coded chain, a keyhole, and a crank socket. The chain wants 3 digits you have not found yet.'); return;
  }
  if (!S.locks.key) { say(S.inv.includes('key') ? 'Select the <b>🗝️ brass key</b> below, then click the door.' : 'The keyhole is brass and empty. A key must be kept somewhere…'); return; }
  if (!S.locks.crank) { say(S.inv.includes('crank') ? 'Select the <b>⚙️ crank handle</b> below, then click the door.' : 'A square crank socket. Something must wind this bolt.'); }
}


// ---- examining the room ----
function examine(id) {
  sfx.click();
  if (id === 'chart') {
    if (S.sel === 'lens' && !S.lensUsed) {
      S.lensUsed = true; S.sel = null; sfx.unlock();
      say('🔍 Through the tide lens, hidden ink blooms on the chart: <b>2 · 6 · 5</b>. That must be the door chain code!');
      renderInv(); return;
    }
    say(S.lensUsed
      ? 'The chart again: circled tide heights <b>4 · 1 · 7</b>, and lens-ink <b>2 · 6 · 5</b>.'
      : 'A tide chart, lovingly kept. Three heights are circled in red, left to right: <b>4 · 1 · 7</b>. Hidden in plain sight.');
  }
  else if (id === 'clock') say('The clock stopped at <b>4:17</b> — the same numbers the chart circles. The keeper loved that hour.');
  else if (id === 'shelf') say('Tide-books, top shelf: a <b>crimson spine numbered 8</b>, an <b>ochre spine numbered 3</b>, a <b>teal spine numbered 9</b> — in that order.');
  else if (id === 'window') say('Moonlight on a rising sea. High tide 23:59, says the brass plate. Best not be here then.');
  else if (id === 'desk') {
    if (!S.drawerOpen) openPad('desk');
    else say('The drawer stands open and empty. The keeper kept exactly two useful things.');
  }
  else if (id === 'safe') {
    if (!S.safeOpen) { renderDials(); $('dialBox').classList.remove('hidden'); }
    else say('The porthole safe, open. Velvet, dust, and the smell of salt.');
  }
  else if (id === 'door') clickDoor();
}
function pos(e) {
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * 1280, y: (e.clientY - r.top) / r.height * 720, cx: e.clientX - r.left, cy: e.clientY - r.top };
}
cv.addEventListener('mousemove', e => {
  const p = pos(e);
  hover = HOT.find(h => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) || null;
  const tip = $('hover');
  if (hover && S.started && !S.won) { tip.style.display = 'block'; tip.textContent = hover.label;
    tip.style.left = (p.cx + 14) + 'px'; tip.style.top = (p.cy + 10) + 'px'; }
  else tip.style.display = 'none';
});
cv.addEventListener('click', e => { if (!S.started || S.won) return; const p = pos(e);
  const h = HOT.find(h => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h);
  if (h) examine(h.id); else say('Dust, salt, and old paper. Nothing there — try what glows.');
});

// ---- hints (progressive, counted) ----
const HINTS = [
  () => !S.drawerOpen ? 'Read the chart on the left wall — and check the stopped clock. They agree.' :
        !S.safeOpen ? 'Three numbered book spines on the top shelf, left to right, are the safe dials.' :
        !S.lensUsed ? 'Select the tide lens, then click the chart. Ink hides in plain sight.' :
        'Door: chain code from the lens-ink, then select key and crank in turn and click the door.',
  () => !S.drawerOpen ? 'Circled heights: 4, then 1, then 7. The desk keypad wants exactly that.' :
        !S.safeOpen ? 'Crimson 8, ochre 3, teal 9 — set the safe dials to 8-3-9.' :
        !S.lensUsed ? 'Lens + chart = 2-6-5 for the chain.' :
        'Chain 2-6-5, brass key, crank handle. Three locks, in any order.',
];
$('hintBtn').onclick = () => { if (!S.started) return; sfx.click();
  say('💡 ' + HINTS[Math.min(S.hints, 1)]()); S.hints++; };
$('muteBtn').onclick = e => { S.muted = !S.muted; setMuted(S.muted); e.target.textContent = S.muted ? '🔇' : '🔊'; };
function restart() { const m = S.muted; S = fresh(); S.muted = m; S.started = true; S.t0 = performance.now();
  dialVals.fill(0); $('win').classList.add('hidden'); $('intro').classList.add('hidden');
  closePad(); $('dialBox').classList.add('hidden');
  say('Locked in again. The chart, the clock, and the tide keep their secrets — for now.'); renderInv(); }
$('restartBtn').onclick = restart;
$('againBtn').onclick = restart;
$('startBtn').onclick = () => { S.started = true; S.t0 = performance.now(); sfx.unlock();
  $('intro').classList.add('hidden');
  say('The door clicks shut behind you. Water seeps under it. <b>Examine the room</b> — start with the chart.'); renderInv(); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePad(); $('dialBox').classList.add('hidden'); }
  else if (padTarget && /^[0-9]$/.test(e.key)) padPress(e.key);
  else if (padTarget && e.key === 'Backspace') padPress('⌫');
  else if (padTarget && e.key === 'Enter' && padCode.length === 3) checkPad();
  else if (e.key === 'h' || e.key === 'H') $('hintBtn').click();
  else if (e.key === 'i' || e.key === 'I') { const el = $('inv');
    el.style.outline = '3px solid #ffd98a'; setTimeout(() => el.style.outline = '', 700);
    say(S.inv.length ? 'Your pockets: ' + S.inv.map(id => ITEMS[id].icon + ' ' + ITEMS[id].name).join(' · ') : 'Your pockets are empty. For now.'); }
});

// ---- deterministic screenshot states (?shot=start|play|keypad|end) ----
const shot = new URLSearchParams(location.search).get('shot');
if (shot && shot !== 'start') {
  S.started = true; S.t0 = performance.now() - 154000;
  $('intro').classList.add('hidden');
  if (shot === 'play' || shot === 'end') {
    S.drawerOpen = true; S.safeOpen = true; S.lensUsed = true;
    S.inv = ['key', 'crank', 'lens']; S.locks.chain = true;
    say('⛓ Chain open. Select the <b>🗝️ brass key</b>, then the <b>⚙️ crank</b> — two locks to go.');
  }
  if (shot === 'keypad') { say('The drawer keypad waits. Chart: <b>4 · 1 · 7</b> — clock: <b>4:17</b>.'); openPad('desk'); padCode = '41'; $('code').textContent = '41·'; }
  if (shot === 'end') { S.locks = { chain: true, key: true, crank: true }; S.hints = 0; maybeWin(); }
  renderInv();
} else { say('A locked archive, a rising tide, three locks. Press Begin.'); renderInv(); }

// ---- render loop ----
function frame(t) {
  drawRoom(c, S, t, S.started && !S.won ? hover : null);
  if (S.started && !S.won) $('timer').textContent = '⏱ ' + fmt((performance.now() - S.t0) / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
