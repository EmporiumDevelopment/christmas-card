import { $, calm, pick } from "./utils.js";
import { pop } from "./audio.js";
import { setMusic, isPlaying } from "./music.js";

export const PAL = ["#ff4d6d", "#f6c453", "#ffffff", "#5fd08a", "#7fd4ff", "#ff9a3c"];
/* ---------- sky canvas: snow + sparkles + confetti + fireworks ---------- */
const cv = $("sky"), cx = cv.getContext("2d");
let W = 0, H = 0, flakes = [], parts = [];
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
const flake = top => ({x: Math.random() * W, y: top ? -10 - Math.random() * H * .3 : Math.random() * H, r: Math.random() * 2.4 + .8, s: Math.random() * .6 + .4, p: Math.random() * 6});
export function spark(x, y, o = {}) { parts.push(Object.assign({x, y, vx: 0, vy: 0, g: 0, drag: .98, life: 40, max: 40, r: 2, c: "#fff", kind: "dot", rot: 0, vr: 0}, o)); }
function tick() {
  cx.clearRect(0, 0, W, H);
  cx.globalAlpha = 1; cx.fillStyle = "rgba(255,255,255,.85)";
  for (const f of flakes) {
    f.y += f.s * (calm ? .3 : 1); f.p += .02; f.x += Math.sin(f.p) * .4;
    if (f.y > H + 5) { if (f.extra) { f.dead = true; continue; } Object.assign(f, flake(true)); }
    cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
  }
  flakes = flakes.filter(f => !f.dead);
  for (const p of parts) {
    p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.life--;
    const a = Math.max(0, p.life / p.max);
    cx.fillStyle = p.c;
    if (p.kind === "conf") {
      cx.globalAlpha = Math.min(1, a * 3); p.rot += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.scale(1, Math.cos(p.rot * 3)); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore();
    } else if (p.kind === "star") {
      cx.globalAlpha = a; const s = p.r * (.6 + a * .6);
      cx.beginPath(); cx.moveTo(p.x, p.y - s * 2); cx.quadraticCurveTo(p.x, p.y, p.x + s * 2, p.y); cx.quadraticCurveTo(p.x, p.y, p.x, p.y + s * 2); cx.quadraticCurveTo(p.x, p.y, p.x - s * 2, p.y); cx.quadraticCurveTo(p.x, p.y, p.x, p.y - s * 2); cx.fill();
    } else {
      cx.globalAlpha = a; cx.beginPath(); cx.arc(p.x, p.y, p.r * (.4 + a * .6), 0, 6.283); cx.fill();
    }
  }
  cx.globalAlpha = 1;
  parts = parts.filter(p => p.life > 0 && p.y < H + 60);
  requestAnimationFrame(tick);
}
export function burst(n = 160) { for (let i = 0; i < n; i++) flakes.push(Object.assign(flake(true), {extra: true, s: Math.random() * 1.4 + .8})); }

export function firework(x, y) {
  const c1 = pick(PAL), c2 = pick(PAL), n = calm ? 20 : 70;
  for (let i = 0; i < n; i++) {
    const ang = i / n * 6.283 + Math.random() * .1, sp = Math.random() * 3.5 + 1.5;
    spark(x, y, {vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: .045, drag: .965, life: 70 + Math.random() * 40, max: 110, r: 2.4, c: i % 2 ? c1 : c2, kind: i % 5 ? "dot" : "star"});
  }
}
export function celebrate(r) {
  const x0 = r.left + r.width / 2, y0 = r.top + r.height * .45;
  for (let i = 0; i < (calm ? 50 : 200); i++) {
    const ang = -Math.PI / 2 + (Math.random() - .5) * 2.4, sp = Math.random() * 9 + 5;
    spark(x0 + (Math.random() - .5) * r.width * .5, y0, {vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: .16, drag: .975, life: 160 + Math.random() * 80, max: 240, r: Math.random() * 3 + 3, c: pick(PAL), kind: "conf", rot: Math.random() * 6, vr: (Math.random() - .5) * .3});
  }
  for (let i = 0; i < 50; i++) {
    const ang = Math.random() * 6.283, sp = Math.random() * 6 + 2;
    spark(x0, y0, {vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: .02, drag: .95, life: 60 + Math.random() * 40, max: 100, r: 3, c: "#ffe08a", kind: "star"});
  }
  for (let i = 0; i < 6; i++) setTimeout(() => { firework(r.left + r.width * (.1 + Math.random() * .8), Math.max(40, r.top + r.height * Math.random() * .45)); pop(); }, 300 + i * 420);
  burst(140);
  $("card").classList.add("glow"); setTimeout(() => $("card").classList.remove("glow"), 2200);
  setTimeout(() => { if (!isPlaying()) setMusic(true); }, 900);
}

export function initSky() {
  size(); addEventListener("resize", size);
  for (let i = 0; i < (calm ? 30 : 110); i++) flakes.push(flake(false));
  tick();
  $("burst").onclick = () => burst();
}
