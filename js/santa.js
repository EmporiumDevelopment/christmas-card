/* Santa's sleigh: positioning, flight paths and the rope he pulls the card open with */
import { $, calm, tween, ease, bez, clamp } from "./utils.js";
import { spark } from "./effects.js";

const santa = $("santa");
let Sw = 240, k = 1, G = [0, 0], sAng = 0, last = null;
export function setupSanta() {
  Sw = clamp(innerWidth * .55, 190, 300); k = Sw / 340; G = [8 * k, 82 * k];
  santa.style.width = Sw + "px"; santa.style.transformOrigin = `${G[0]}px ${G[1]}px`;
  last = null; sAng = 0;
}
export function placeSanta(x, y, trail = true, fixedAng = null) {
  if (last) {
    const want = fixedAng ?? clamp(Math.atan2(y - last[1], x - last[0]) * 57.3, -40, 28);
    if (Math.hypot(x - last[0], y - last[1]) > .3 || fixedAng !== null) sAng += (want - sAng) * .15;
  }
  last = [x, y];
  santa.style.transform = `translate(${x - G[0]}px,${y - G[1]}px) rotate(${sAng}deg)`;
  if (trail && !calm) for (let i = 0; i < 2; i++) spark(x + Math.random() * 10, y + 26 * k + Math.random() * 6, {vx: -Math.random() * .6, vy: Math.random() * .6, g: .01, life: 50, max: 50, r: Math.random() * 1.8 + 1, c: Math.random() < .6 ? "#ffe08a" : "#fff", kind: Math.random() < .2 ? "star" : "dot"});
}
export async function fly(p0, p1, p2, p3, ms, fn = ease) {
  await tween(ms, (t, now) => {
    const [x, y] = bez(p0, p1, p2, p3, fn(t));
    placeSanta(x, y + Math.sin(now / 170) * 3);
  });
}

const ropeP = $("ropeP"), hook = $("hook");
export const drawRope = (a, b) => {
  if (!a) { ropeP.setAttribute("d", ""); hook.setAttribute("d", ""); return; }
  const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + 10;
  ropeP.setAttribute("d", `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`);
  hook.setAttribute("d", `M${b[0]} ${b[1] - 2} v8 q0 6 -6 6 q-5 0 -5 -5`);
};

export const santaWidth = () => Sw;
export const showSanta = on => { santa.hidden = !on; };
/* forget the last position so the next flight doesn't swing round to face it */
export const resetPath = (level = false) => { last = null; if (level) sAng = 0; };
