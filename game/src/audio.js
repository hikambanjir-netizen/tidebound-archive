// Synthesized WebAudio sounds — no audio files, no network.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', vol = 0.12, slide = 0) {
  if (muted) return;
  try {
    const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur);
  } catch (e) { /* audio is decoration */ }
}
export const sfx = {
  click: () => tone(880, 0.06, 'triangle', 0.06),
  key: () => tone(1200, 0.05, 'square', 0.03),
  deny: () => { tone(180, 0.18, 'sawtooth', 0.07, -60); },
  unlock: () => { tone(520, 0.1, 'triangle', 0.1); setTimeout(() => tone(780, 0.16, 'triangle', 0.1), 90); },
  clunk: () => tone(110, 0.25, 'sine', 0.22, -50),
  pickup: () => { tone(660, 0.09, 'sine', 0.09); setTimeout(() => tone(990, 0.14, 'sine', 0.09), 80); },
  crank: () => { for (let i = 0; i < 5; i++) setTimeout(() => tone(240 + i * 40, 0.09, 'square', 0.04), i * 130); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'triangle', 0.12), i * 160)),
};
