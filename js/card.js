/* The card: its front cover, the swipe to open it, and Santa pulling it open */
import { $, calm, wait, tween, ease, easeOut, clamp } from "./utils.js";
import { app } from "./state.js";
import { audio, whoosh } from "./audio.js";
import { setMusic } from "./music.js";
import { celebrate } from "./effects.js";
import { setupSanta, placeSanta, fly, drawRope, santaWidth, showSanta, resetPath } from "./santa.js";
import { resetLetter, startLetter } from "./letter.js";
import { resetSurprises } from "./surprises.js";

const cover = $("cover");
const setCover = deg => { cover.style.transform = `rotateX(${deg}deg)`; };
let hintTimer = null, drag = null;

export function initCard() {
  /* swipe up (or sideways) on the cover to open it */
  cover.addEventListener("pointerdown", e => {
    if (app.stage !== "front") return;
    drag = {x: e.clientX, y: e.clientY, d: 0};
    cover.setPointerCapture(e.pointerId); cover.classList.remove("peek"); cover.style.transition = "none";
  });
  cover.addEventListener("pointermove", e => {
    if (!drag) return;
    const up = drag.y - e.clientY, side = Math.abs(e.clientX - drag.x);
    drag.d = Math.max(up, side * .8);
    setCover(clamp(drag.d / 4, 0, 24));
  });
  cover.addEventListener("pointerup", endDrag);
  cover.addEventListener("pointercancel", endDrag);
  cover.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && app.stage === "front") { e.preventDefault(); openCard(); } });
  $("again").onclick = () => { if (app.stage === "open") { setMusic(false); showFront(); } };
}

/* show the closed card, and after a while hint that it can be swiped open */
export function showFront() {
  app.stage = "front";
  cover.hidden = false; cover.classList.remove("fade"); cover.style.transform = "";
  $("inside").classList.remove("reveal");
  resetSurprises(); resetLetter();
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { if (app.stage === "front") { $("swipe").classList.add("show"); cover.classList.add("peek"); } }, calm ? 600 : 4200);
}

function endDrag() {
  if (!drag) return;
  const d = drag.d; drag = null;
  cover.style.transition = "transform .45s cubic-bezier(.3,1.6,.5,1)"; setCover(0);
  setTimeout(() => cover.style.transition = "", 460);
  if (d > 40) openCard();
  else { $("swipe").classList.add("show"); cover.classList.add("peek"); }
}

async function openCard() {
  if (app.stage !== "front") return;
  app.stage = "opening";
  clearTimeout(hintTimer);
  $("swipe").classList.remove("show"); cover.classList.remove("peek");
  $("burst").hidden = true; $("again").hidden = true;
  audio();
  const r = $("card").getBoundingClientRect();
  const Wd = innerWidth, Hd = innerHeight;

  if (calm) {
    $("inside").classList.add("reveal"); cover.hidden = true; celebrate(r); startLetter(300); finish(); return;
  }
  setupSanta(); showSanta(true);
  const Sw = santaWidth();

  /* 1: fly-by across the sky */
  whoosh();
  await fly([-Sw - 40, Hd * .32], [Wd * .25, Hd * .02], [Wd * .7, Hd * .26], [Wd + 60, Hd * .04], 2000);
  await wait(350);

  /* 2: swoop in to the bottom-left corner of the card */
  const T = [r.left + 16, r.bottom - 62];
  whoosh(); resetPath();
  await fly([-Sw - 60, r.bottom - 10], [r.left - Sw * .3, r.bottom + 40], [T[0] - 90, T[1] + 24], T, 1800, easeOut);

  /* 3: hook the corner */
  $("bubble").textContent = "Ho ho ho!"; $("bubble").classList.add("on");
  const corner = [r.left + 16, r.bottom - 6];
  await tween(380, t => { const e = easeOut(t); drawRope(T, [T[0] + (corner[0] - T[0]) * e, T[1] + (corner[1] - T[1]) * e]); placeSanta(T[0], T[1] + Math.sin(performance.now() / 170) * 2, false, -4); });
  await tween(800, (t, now) => { const b = Math.sin(now / 140) * 2; placeSanta(T[0], T[1] + b, false, -4); setCover(Math.max(0, Math.sin(t * Math.PI) * 5)); drawRope([T[0], T[1] + b], corner); });
  $("bubble").classList.remove("on");

  /* 4: pull the card open; the cover's angle follows the end of the rope */
  $("inside").classList.add("reveal");
  const ropeLen = corner[1] - T[1];
  const E = [r.left + r.width * .62, r.top - r.height - ropeLen - 30];
  await tween(2000, t => {
    const e = ease(t), gx = T[0] + (E[0] - T[0]) * e, gy = T[1] + (E[1] - T[1]) * e;
    placeSanta(gx, gy, true, -34);
    const Y = gy + ropeLen, th = Math.acos(clamp((Y - r.top) / r.height, -1, 1)) * 57.3;
    setCover(th);
    drawRope([gx, gy], [corner[0], r.top + r.height * Math.cos(th / 57.3)]);
  });
  setCover(180); drawRope(null);
  cover.classList.add("fade");

  /* 5: celebration, then the letter starts writing itself */
  celebrate(r); startLetter(1500);
  setTimeout(() => { cover.hidden = true; }, 650);
  await wait(2300);

  /* 6: farewell lap */
  $("bubble").textContent = "Merry Christmas!"; resetPath(true);
  whoosh();
  setTimeout(() => $("bubble").classList.add("on"), 500);
  await fly([-Sw - 40, Hd * .16], [Wd * .3, Hd * .02], [Wd * .6, Hd * .14], [Wd + 60, Hd * .02], 3200, t => t);
  $("bubble").classList.remove("on");
  finish();
}

function finish() {
  showSanta(false); app.stage = "open";
  $("burst").hidden = false; $("again").hidden = false;
}
