import { $ } from "./utils.js";
import { audio } from "./audio.js";

/* "Silent Night" (Gruber, 1818, public domain): flute melody, waltz piano, string pad, hall reverb */
const mid = n => 440 * 2 ** ((n - 69) / 12);
const MEL = [[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],
  [69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],
  [74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1],[67,1],[64,1],[67,1.5],[65,.5],[62,1],[60,6]];
const CH = {C: {b: 48, n: [60, 64, 67]}, F: {b: 41, n: [60, 65, 69]}, G: {b: 43, n: [59, 62, 67]}, G7: {b: 43, n: [59, 65, 67]}};
const BARS = "C C C C G G C C F F C C F F C C G G7 C C C G7 C C".split(" ");
const BEAT = .62, LOOP = (BARS.length + 1) * 3;
const EVENTS = (() => {
  const ev = []; let t = 3;
  MEL.forEach(([n, d]) => { ev.push({t, k: "mel", n, d}); t += d; });
  BARS.forEach((c, i) => {
    const b = 3 + i * 3, ch = CH[c];
    ev.push({t: b, k: "pad", ns: ch.n, d: 3}, {t: b, k: "bass", n: ch.b, d: 3});
    ch.n.forEach((n, j) => ev.push({t: b + 1 + (j === 2 ? 1 : 0), k: "pno", n, d: 1}));
  });
  ev.push({t: 0, k: "pad", ns: CH.C.n, d: 3}, {t: 0, k: "bass", n: 48, d: 3});
  return ev.sort((a, b) => a.t - b.t);
})();
let playing = false, mus = null;
function reverb(a) {
  const len = a.sampleRate * 2.8, buf = a.createBuffer(2, len, a.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
  const cv = a.createConvolver(); cv.buffer = buf; return cv;
}
function voice(a, out, e, t) {
  const env = a.createGain(), lp = a.createBiquadFilter(); lp.type = "lowpass";
  env.connect(lp).connect(out);
  const end = t + e.d * BEAT, osc = (type, f, g = 1, detune = 0) => { const o = a.createOscillator(), og = a.createGain(); o.type = type; o.frequency.value = f; o.detune.value = detune; og.gain.value = g; o.connect(og).connect(env); o.start(t); o.stop(end + 2); return o; };
  env.gain.setValueAtTime(0, t);
  if (e.k === "mel") {
    lp.frequency.value = 2600;
    const f = mid(e.n), o1 = osc("sine", f), o2 = osc("triangle", f, .12);
    const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + .35);
    lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency); lfo.start(t); lfo.stop(end + 1);
    env.gain.linearRampToValueAtTime(.2, t + .08); env.gain.linearRampToValueAtTime(.16, Math.max(t + .1, end - .05)); env.gain.linearRampToValueAtTime(0, end + .25);
  } else if (e.k === "pad") {
    lp.frequency.value = 900;
    e.ns.forEach(n => { osc("sawtooth", mid(n - 12), .05, -7); osc("sawtooth", mid(n - 12), .05, 7); });
    env.gain.linearRampToValueAtTime(.5, t + .7); env.gain.setValueAtTime(.5, end - .1); env.gain.linearRampToValueAtTime(0, end + .9);
  } else {
    const f = mid(e.n), v = e.k === "bass" ? .3 : .1;
    lp.frequency.value = e.k === "bass" ? 900 : 2000;
    osc("sine", f); osc("triangle", f, .35); osc("sine", f * 2, .12);
    env.gain.linearRampToValueAtTime(v, t + .01); env.gain.exponentialRampToValueAtTime(v * .3, t + .35); env.gain.exponentialRampToValueAtTime(.0001, end + .8);
  }
}
export function setMusic(on) {
  const a = audio();
  playing = on && !!a;
  $("music").setAttribute("aria-pressed", playing);
  $("music").textContent = playing ? "Pause music" : "Play music";
  if (mus) { const m = mus; mus = null; clearInterval(m.timer); m.master.gain.cancelScheduledValues(a.currentTime); m.master.gain.setTargetAtTime(0, a.currentTime, .3); setTimeout(() => m.master.disconnect(), 2500); }
  if (!playing) return;
  const master = a.createGain(), rv = reverb(a), wet = a.createGain(), comp = a.createDynamicsCompressor();
  master.gain.setValueAtTime(0, a.currentTime); master.gain.linearRampToValueAtTime(.75, a.currentTime + 2);
  wet.gain.value = .45; master.connect(comp); master.connect(rv); rv.connect(wet).connect(comp); comp.connect(a.destination);
  const m = mus = {master, start: a.currentTime + .1, i: 0, timer: 0};
  const tick = () => {
    while (true) {
      const e = EVENTS[m.i], t = m.start + e.t * BEAT;
      if (t > a.currentTime + .6) break;
      voice(a, master, e, t);
      if (++m.i >= EVENTS.length) { m.i = 0; m.start += LOOP * BEAT; }
    }
  };
  tick(); m.timer = setInterval(tick, 150);
}

export const isPlaying = () => playing;
export function initMusic() { $("music").onclick = () => setMusic(!playing); }
