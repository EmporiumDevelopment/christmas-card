/* Small shared helpers */
export const $ = id => document.getElementById(id);

/* people who ask their device for less motion get a quicker, calmer card */
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

export const pick = a => a[Math.floor(Math.random() * a.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const wait = ms => new Promise(r => setTimeout(r, ms));

/* run fn(t, now) every frame for ms milliseconds, t going 0 -> 1 */
export const tween = (ms, fn) => new Promise(res => {
  const t0 = performance.now();
  const step = now => { const t = Math.min(1, (now - t0) / ms); fn(t, now); t < 1 ? requestAnimationFrame(step) : res(); };
  requestAnimationFrame(step);
});
export const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
export const easeOut = t => 1 - (1 - t) ** 3;

/* point on a cubic bezier curve */
export const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
