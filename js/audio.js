/* Sound effects, synthesised with the Web Audio API */
let ac = null;
export const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) { ac = null; } return ac; };
export function noise(dur, f0, f1, vol, when = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + when, buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = "bandpass"; f.Q.value = 1.2;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f).connect(g).connect(a.destination); s.start(t);
}
export const whoosh = () => noise(1.1, 300, 2400, .25);
export const pop = when => { noise(.35, 1800, 300, .35, when); };

export function purr() {
  const a = audio(); if (!a) return;
  const t = a.currentTime, len = 1.8, buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), lp = a.createBiquadFilter(), g = a.createGain(), am = a.createGain(), lfo = a.createOscillator(), lg = a.createGain();
  s.buffer = buf; lp.type = "lowpass"; lp.frequency.value = 260; lfo.frequency.value = 24; lg.gain.value = .5; am.gain.value = .5;
  lfo.connect(lg).connect(am.gain); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + .3); g.gain.linearRampToValueAtTime(0, t + len);
  s.connect(lp).connect(am).connect(g).connect(a.destination); s.start(t); lfo.start(t); lfo.stop(t + len);
}
export const crackle = () => { for (let i = 0; i < 10; i++) noise(.05, 2600 + Math.random() * 2000, 900, .18 + Math.random() * .15, Math.random() * 1.2); };
