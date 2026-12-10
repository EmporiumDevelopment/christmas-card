/* The sealed envelope and its opening sequence */
import { $, calm, wait, pick } from "./utils.js";
import { CARD } from "./config.js";
import { app } from "./state.js";
import { audio, noise, whoosh } from "./audio.js";
import { setMusic } from "./music.js";
import { spark } from "./effects.js";
import { showFront } from "./card.js";

export function initEnvelope() {
  $("to").textContent = "For " + CARD.to;
  drawSeal();
  setInterval(idleSparkle, 160);
  $("env").onclick = openEnvelope;
}

/* the gold wax seal, stamped with the first letter of the recipient's name */
function drawSeal() {
  let s2 = 5; const rn = () => (s2 = s2 * 16807 % 2147483647) / 2147483647;
  const pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, rad = 44 + rn() * 5 - 2.5; pts.push([50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad]); }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[19], pts[0]);
  let d = `M${m0[0].toFixed(1)} ${m0[1].toFixed(1)}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % 20]); d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; });
  const dots = Array.from({length: 24}, (_, i) => { const a = i / 24 * 6.283; return `<circle cx="${(50 + Math.cos(a) * 36.5).toFixed(1)}" cy="${(50 + Math.sin(a) * 36.5).toFixed(1)}" r="1" fill="#a87414"/>`; }).join("");
  const ini = CARD.to.charAt(0).replace(/[<&>"']/g, "");
  const svg = `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="wax" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffefb8"/><stop offset=".4" stop-color="#ebb540"/><stop offset="1" stop-color="#8f600e"/></radialGradient></defs>
    <path d="${d}" fill="url(#wax)"/><circle cx="50" cy="50" r="31" fill="none" stroke="#a87414" stroke-width="2.6" opacity=".85"/><circle cx="50" cy="50" r="28" fill="none" stroke="#fff0b8" stroke-width="1" opacity=".6"/>${dots}
    <text x="49" y="64" text-anchor="middle" font-family="Great Vibes, cursive" font-size="42" fill="#fff3c4" opacity=".6">${ini}</text><text x="50" y="65" text-anchor="middle" font-family="Great Vibes, cursive" font-size="42" fill="#7d520a">${ini}</text>
    <ellipse cx="36" cy="30" rx="10" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 36 30)"/></svg>`;
  document.querySelectorAll(".half").forEach(h => h.innerHTML = svg);
}

/* a sparkle drifting up somewhere around the waiting envelope */
function idleSparkle() {
  if (app.stage !== "env" || calm || document.hidden) return;
  const b = $("env").getBoundingClientRect();
  spark(b.left - 20 + Math.random() * (b.width + 40), b.top - 10 + Math.random() * (b.height + 20), {vx: (Math.random() - .5) * .3, vy: -Math.random() * .5 - .2, g: 0, drag: 1, life: 70, max: 70, r: Math.random() * 1.5 + 1.2, c: Math.random() < .5 ? "#ffe08a" : "#fff", kind: "star"});
}

async function openEnvelope() {
  if (app.stage !== "env") return;
  app.stage = "envopen";
  audio();
  const env = $("env"), card = $("card"), letter = $("letter");
  $("tapEnv").hidden = true;
  /* the miniature card inside the envelope is a copy of the real front */
  letter.innerHTML = `<svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${$("scene").innerHTML}</svg><span class="lt">Merry Christmas<span class="ls"></span></span>`;
  letter.querySelector(".ls").textContent = $("frontSub").textContent;
  if (calm) { env.hidden = true; card.hidden = false; $("ctrl").classList.remove("off"); showFront(); return; }

  /* 1: the envelope trembles */
  env.classList.add("shake");
  await wait(520);

  /* 2: the wax seal cracks apart */
  env.classList.add("crack");
  noise(.22, 4200, 900, .45);
  const sb = env.querySelector(".seal").getBoundingClientRect(), sx = sb.left + sb.width / 2, sy = sb.top + sb.height / 2;
  for (let i = 0; i < 50; i++) { const a = Math.random() * 6.283, s = Math.random() * 5 + 1.5; spark(sx, sy, {vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .08, drag: .95, life: 55 + Math.random() * 30, max: 85, r: Math.random() * 2 + 1.5, c: pick(["#ffe08a", "#f6c453", "#fff", "#ffcf6b"]), kind: i % 3 ? "dot" : "star"}); }
  await wait(380);

  /* 3: the flap swings open and the music begins */
  env.classList.add("open"); setMusic(true);
  noise(.7, 500, 1600, .12);
  await wait(750);

  /* 4: golden light pours out */
  env.classList.add("glow");
  const emit = setInterval(() => {
    const b = env.getBoundingClientRect();
    for (let i = 0; i < 4; i++) spark(b.left + b.width * (.2 + Math.random() * .6), b.top + 4, {vx: (Math.random() - .5) * 1.2, vy: -Math.random() * 2.6 - 1, g: -.005, drag: .99, life: 70, max: 70, r: Math.random() * 2 + 1, c: Math.random() < .6 ? "#ffe08a" : "#fff", kind: Math.random() < .3 ? "star" : "dot"});
  }, 50);
  await wait(250);

  /* 5: the card rises out */
  env.classList.add("rise");
  await wait(1750);
  clearInterval(emit);

  /* 6: swap the miniature for the real card (FLIP), and the envelope falls away */
  const L = letter.getBoundingClientRect();
  card.classList.add("noanim"); card.hidden = false;
  const C = card.getBoundingClientRect();
  card.style.transformOrigin = "0 0";
  card.style.transform = `translate(${L.left - C.left}px,${L.top - C.top}px) scale(${L.width / C.width})`;
  letter.style.visibility = "hidden";
  env.classList.add("fall");
  card.getBoundingClientRect();
  card.style.transition = "transform 1.1s cubic-bezier(.3,.8,.3,1)";
  card.style.transform = "none";
  whoosh();
  await wait(1150);
  env.hidden = true;
  card.style.transition = ""; card.style.transform = ""; card.style.transformOrigin = "";
  $("ctrl").classList.remove("off");
  showFront();
}
