/* Nine hidden surprises in the living room, plus the presents' notes */
import { $, pick } from "./utils.js";
import { CARD } from "./config.js";
import { audio, noise, pop, purr, crackle } from "./audio.js";
import { spark, burst, firework, PAL } from "./effects.js";

const EGGS = ["star", "fire", "cat", "stock", "win", "cook", "g0", "g1", "g2"];
const found = new Set();
let doneShown = false, bites = 0;
export const refreshHint = () => { $("hint").textContent = found.size < EGGS.length ? `Find the surprises · ${found.size}/${EGGS.length}` : "You found every surprise!"; };
const centre = el => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b]; };
const sparkle = (x, y, n, cols, up = 0) => { for (let i = 0; i < n; i++) { const a = up ? -Math.PI / 2 + (Math.random() - .5) * 1.6 : Math.random() * 6.283, s = Math.random() * 3.5 + 1; spark(x, y, {vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: up ? .06 : .03, drag: .96, life: 55 + Math.random() * 25, max: 80, r: Math.random() * 1.6 + 1.4, c: pick(cols), kind: i % 3 ? "dot" : "star"}); } };
const flash = (el, cls, ms) => { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove(cls), ms); };
function findEgg(name) {
  if (found.has(name)) return;
  found.add(name); refreshHint();
  if (found.size === EGGS.length) setTimeout(checkDone, 900);
}
function checkDone() {
  if (doneShown || found.size < EGGS.length || !$("note").hidden) return;
  doneShown = true;
  $("done").hidden = false; burst(220); $("doneX").focus();
  const r = $("card").getBoundingClientRect();
  for (let i = 0; i < 3; i++) setTimeout(() => { firework(r.left + r.width * (.2 + Math.random() * .6), r.top + r.height * .25); pop(); }, i * 400);
}
function showNote(t, p) { $("noteT").textContent = t; $("noteP").textContent = p; $("note").hidden = false; $("noteX").focus(); }
function openGift(el) {
  const i = +el.id.slice(1);
  if (!el.classList.contains("open")) {
    el.classList.add("open"); pop();
    const [x, y, b] = centre(el.querySelector(".lid"));
    for (let n = 0; n < 34; n++) { const a = -Math.PI / 2 + (Math.random() - .5) * 1.8, s = Math.random() * 5 + 2; spark(x, b.top, {vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .14, drag: .97, life: 70, max: 70, r: 3, c: pick(PAL), kind: "conf", rot: Math.random() * 6, vr: .2}); }
    sparkle(x, y, 16, ["#ffe08a", "#fff"], 1);
  }
  const g = CARD.gifts[i] || CARD.gifts[0];
  setTimeout(() => showNote(g.title, g.text), 450);
}
const EGG = {
  star: el => { $("roomFx").classList.toggle("party"); const [x, y] = centre($("starBody")); sparkle(x, y, 40, ["#ffe08a", "#fff", "#ff6b85", "#8fd8ff", "#9cff8a"]); noise(.6, 7000, 3500, .06); },
  fire: el => { flash(el, "flare", 1500); const [x, y, b] = centre(el); for (let i = 0; i < 30; i++) spark(x + (Math.random() - .5) * b.width * .5, b.top + b.height * .6, {vx: (Math.random() - .5) * 1.6, vy: -Math.random() * 4 - 2, g: .02, drag: .985, life: 70, max: 70, r: Math.random() * 1.4 + .8, c: pick(["#ffb347", "#ffd36b", "#ff7a1a"])}); crackle(); },
  cat: el => { flash(el, "awake", 2600); purr(); const b = el.getBoundingClientRect(); setTimeout(() => sparkle(b.right - b.width * .25, b.top + 8, 10, ["#ff8fab", "#ffc2d1"], 1), 300); },
  stock: el => { flash(el, "wig", 800); const [x, y, b] = centre(el); sparkle(x, b.top, 22, ["#ffffff", "#d0102c", "#f6c453"], 1); pop(); },
  win: () => { flash($("sleigh"), "fly", 5000); const [x, y] = centre($("winfx")); setTimeout(() => sparkle(x + 20, y - 30, 12, ["#ffe08a", "#fff"]), 2400); },
  cook: () => {
    if (bites < 3) { const ck = $("ck" + (2 - bites)); ck.classList.add("gone"); bites++; const [x, y] = centre(ck); sparkle(x, y, 12, ["#cf8f4c", "#9a5c26", "#f4e1c1"]); noise(.12, 1400, 700, .25); }
    if (bites === 3) { bites = 4; setTimeout(() => showNote("Thank you!", "Those cookies were delicious. Merry Christmas! Love, Santa"), 500); }
  }
};
export function initSurprises() {
$("roomFx").addEventListener("click", e => {
  const orn = e.target.closest("[data-orn]");
  if (orn) { flash(orn, "sw", 1800); const [x, y] = centre(orn); sparkle(x, y, 6, ["#fff", "#ffe08a"]); return; }
  const el = e.target.closest("[data-egg]"); if (!el) return;
  audio();
  const name = el.dataset.egg;
  if (name[0] === "g") openGift(el); else EGG[name](el);
  findEgg(name);
});
$("roomFx").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset?.egg) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", {bubbles: true})); } });
$("noteX").onclick = () => { $("note").hidden = true; checkDone(); };
$("doneX").onclick = () => { $("done").hidden = true; };
}
export function resetSurprises() {
  found.clear(); doneShown = false; bites = 0;
  document.querySelectorAll(".gft.open,.ck.gone").forEach(el => el.classList.remove("open", "gone"));
  $("roomFx").classList.remove("party"); $("note").hidden = true; $("done").hidden = true;
}
