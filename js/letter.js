/* The letter inside the card, written out one character at a time with a fountain pen */
import { $, calm, wait } from "./utils.js";
import { CARD } from "./config.js";
import { refreshHint } from "./surprises.js";

const page = $("page"), pen = $("pen");
const letter = {run: 0, skip: false, chars: [], done: false, started: false};
function layLetter() {
  const mk = (el, text) => {
    el.textContent = "";
    text.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(" ")); return; }
      const w = document.createElement("span"); w.className = "wd";
      w.style.transform = `translateY(${((Math.random() - .5) * 1.2).toFixed(2)}px) rotate(${((Math.random() - .5) * 1.4).toFixed(2)}deg)`;
      for (const c of tok) { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; w.appendChild(s); }
      el.appendChild(w);
    });
    return [...el.querySelectorAll(".ch")];
  };
  letter.chars = [mk($("dear"), "Dear " + CARD.to + ","), mk($("msg"), CARD.message), mk($("sign"), CARD.signature)];
  /* shrink the body text until the whole letter fits on the page */
  const pc = $("pc"); let hs = Math.max(14, Math.min(22, page.clientWidth * .068));
  page.style.setProperty("--hs", hs + "px");
  while (pc.scrollHeight > pc.clientHeight + 1 && hs > 12) { hs -= .5; page.style.setProperty("--hs", hs + "px"); }
}
export function resetLetter() {
  letter.run++; letter.skip = false; letter.done = false; letter.started = false;
  page.classList.remove("away"); $("readb").hidden = true; $("go").hidden = true; $("hint").hidden = true;
  pen.classList.remove("on");
  layLetter();
}
export async function startLetter(delay) {
  const run = ++letter.run; letter.skip = calm; letter.started = true;
  layLetter();
  await wait(delay);
  if (run !== letter.run) return;
  const sections = letter.chars, speed = [85, 44, 70];
  pen.classList.add("on");
  for (let s = 0; s < sections.length && !letter.skip; s++) {
    for (const ch of sections[s]) {
      if (run !== letter.run) return;
      if (letter.skip) break;
      const c = ch.textContent, step = speed[s] * (.8 + Math.random() * .4) + (/[.!?]/.test(c) ? 340 : /[,;:]/.test(c) ? 170 : 0);
      ch.style.transitionDuration = Math.min(200, speed[s] * 1.7) + "ms";
      ch.classList.add("on");
      const P = page.getBoundingClientRect(), b = ch.getBoundingClientRect(), k = P.width / page.offsetWidth || 1;
      pen.style.transform = `translate(${((b.right - P.left) / k - 2).toFixed(1)}px,${((b.top + b.height * .78 - P.top) / k - 42).toFixed(1)}px)`;
      await wait(step + (ch === ch.parentNode.lastChild ? speed[s] * .9 : 0));
    }
    if (!letter.skip) await wait(s === 0 ? 450 : 650);
  }
  if (run !== letter.run) return;
  sections.flat().forEach(ch => { ch.style.transitionDuration = "0s"; ch.classList.add("on"); });
  pen.classList.remove("on"); letter.done = true;
  await wait(500);
  if (run === letter.run) $("go").hidden = false;
}
export function initLetter() {
page.addEventListener("click", e => { if (e.target.closest("button")) return; if (letter.started && !letter.done) letter.skip = true; });
$("go").onclick = () => { page.classList.add("away"); $("go").hidden = true; setTimeout(() => { $("readb").hidden = false; refreshHint(); $("hint").hidden = false; }, 700); };
$("readb").onclick = () => { page.classList.remove("away"); $("readb").hidden = true; $("hint").hidden = true; $("go").hidden = false; };
document.fonts?.ready.then(() => { if (!letter.started) layLetter(); });
resetLetter();
}
