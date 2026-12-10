/* The full-screen winter landscape behind everything (procedural SVG, redrawn to fit the screen) */
import { $, clamp } from "../utils.js";

export function buildBackdrop() {
  const W = innerWidth, H = innerHeight;
  let sd = 23;
  const r = () => (sd = sd * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r(), f = n => (+n).toFixed(1);
  const COLS = ["#ff5470", "#ffd447", "#7fd4ff", "#9cff8a", "#ff9a3c"];
  const S = [];
  function pine(x, base, h, lights) {
    const out = [], tr = h * .07, n = h > 120 ? 8 : 5, top = base - h;
    out.push(`<rect x="${f(x - h * .022)}" y="${f(base - tr - 4)}" width="${f(h * .044)}" height="${f(tr + 4)}" fill="#2e1d10"/>`);
    for (let i = n - 1; i >= 0; i--) {
      const t = i / (n - 1), yT = top + (h - tr) * .6 * t, yB = top + (h - tr) * (.2 + .8 * t);
      const w = h * (.07 + .23 * t) * rr(.92, 1.06), L = x - w, R = x + w, mY = yT + (yB - yT) * .62;
      let d = `M${f(x)} ${f(yT)} Q${f(x - w * .3)} ${f(mY)} ${f(L)} ${f(yB)}`;
      const k = Math.max(3, Math.round(w / 7));
      for (let j = 1; j <= k; j++) { const xj = L + 2 * w * j / k, xm = L + 2 * w * (j - .5) / k; d += ` Q${f(xm)} ${f(yB + rr(.015, .03) * h)} ${f(xj)} ${f(yB - (j === k ? 0 : rr(0, .01) * h))}`; }
      d += ` Q${f(x + w * .3)} ${f(mY)} ${f(x)} ${f(yT)}Z`;
      out.push(`<path d="${d}" fill="${i % 2 ? "#18472f" : "#153f2a"}"/>`);
      out.push(`<path d="M${f(x)} ${f(yT)} Q${f(x - w * .3)} ${f(mY)} ${f(L)} ${f(yB)} L${f(x - w * .1)} ${f(yB + 3)}Z" fill="#081d13" opacity=".55"/>`);
      out.push(`<path d="M${f(x + 1)} ${f(yT + 2)} Q${f(x + w * .3)} ${f(mY)} ${f(R)} ${f(yB)}" stroke="#5c9a78" stroke-width="1.2" fill="none" opacity=".5"/>`);
      const sy = yT + (yB - yT) * .7, q1 = yT + (yB - yT) * .45, q2 = yT + (yB - yT) * .6, q3 = yT + (yB - yT) * .25, lump = Math.max(2, h * .012);
      out.push(`<path d="M${f(x)} ${f(yT - 1.5)} Q${f(x - w * .3)} ${f(q1)} ${f(x - w * .78)} ${f(sy)} q-${f(lump)} ${f(lump * 1.4)} ${f(lump * .7)} ${f(lump * 1.5)} Q${f(x - w * .3)} ${f(q2)} ${f(x)} ${f(q3)}Z" fill="#d3def3"/>`);
      out.push(`<path d="M${f(x)} ${f(yT - 1.5)} Q${f(x + w * .3)} ${f(q1)} ${f(x + w * .8)} ${f(sy)} q${f(lump)} ${f(lump * 1.4)} -${f(lump * .7)} ${f(lump * 1.5)} Q${f(x + w * .3)} ${f(q2)} ${f(x)} ${f(q3)}Z" fill="#f4f8ff"/>`);
      out.push(`<ellipse cx="${f(L + lump)}" cy="${f(yB - 1)}" rx="${f(lump * 1.3)}" ry="${f(lump * .8)}" fill="#d3def3"/><ellipse cx="${f(R - lump)}" cy="${f(yB - 1)}" rx="${f(lump * 1.3)}" ry="${f(lump * .8)}" fill="#f4f8ff"/>`);
      if (lights) for (let j = 0; j < Math.round(w / 10); j++) {
        const ly = yB - rr(3, (yB - yT) * .5), lx = x + rr(-1, 1) * w * ((ly - yT) / (yB - yT)) * .8;
        out.push(`<circle class="rl" style="animation-delay:-${f(rr(0, 1.2))}s" cx="${f(lx)}" cy="${f(ly)}" r="${f(Math.max(2, h * .008))}" fill="${COLS[Math.floor(r() * COLS.length)]}"/>`);
      }
    }
    if (lights) out.push(`<circle cx="${f(x)}" cy="${f(top)}" r="${f(h * .06)}" fill="url(#bGlow)"/><circle cx="${f(x)}" cy="${f(top)}" r="${f(h * .015)}" fill="#ffd447"/>`);
    return out.join("");
  }
  function range(base, lo, hi, step, lit, shade, cap) {
    const pts = [[-40, base]]; let x = -40, up = true;
    while (x < W + 40) { x += rr(step * .6, step * 1.3); pts.push([x, up ? rr(lo, hi) : rr(hi + (base - hi) * .25, hi + (base - hi) * .55)]); up = !up; }
    pts.push([W + 60, base]);
    const out = [`<path d="M${pts.map(p => f(p[0]) + " " + f(p[1])).join(" L")} Z" fill="${lit}"/>`];
    for (let i = 1; i < pts.length - 1; i++) {
      const P = pts[i], A = pts[i - 1], B = pts[i + 1];
      if (P[1] > A[1] || P[1] > B[1]) continue;
      out.push(`<path d="M${f(P[0])} ${f(P[1])} L${f(A[0])} ${f(A[1])} L${f(P[0] + (B[0] - P[0]) * .15)} ${f(base)}Z" fill="${shade}"/>`);
      const lp = (Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
      const l1 = lp(A, .38), r1 = lp(B, .42), m1 = lp(A, .2), m2 = lp(B, .22), dy = (base - P[1]) * .08;
      out.push(`<path d="M${f(P[0])} ${f(P[1])} L${f(l1[0])} ${f(l1[1])} L${f(m1[0] + 4)} ${f(m1[1] + dy)} L${f(P[0] - 1)} ${f(P[1] + dy * 1.8)} L${f(m2[0] - 2)} ${f(m2[1] + dy)} L${f(r1[0])} ${f(r1[1])}Z" fill="${cap}"/>`);
    }
    return out.join("");
  }
  function house(x, b, s) {
    const w = s * rr(1.1, 1.6), h = s * rr(.8, 1.1), rf = b - h - w * .55;
    return `<rect x="${f(x - w / 2)}" y="${f(b - h)}" width="${f(w)}" height="${f(h)}" fill="#323c70"/><rect x="${f(x + w / 6)}" y="${f(b - h)}" width="${f(w / 3)}" height="${f(h)}" fill="#262f5e"/>
      <path d="M${f(x - w / 2 - 2)} ${f(b - h)} L${f(x)} ${f(rf)} L${f(x + w / 2 + 2)} ${f(b - h)}Z" fill="#232a52"/><path d="M${f(x - w / 2 - 2)} ${f(b - h)} L${f(x)} ${f(rf)} L${f(x + w / 2 + 2)} ${f(b - h)} L${f(x + w / 2)} ${f(b - h + 2)} L${f(x)} ${f(rf + 3)} L${f(x - w / 2)} ${f(b - h + 2)}Z" fill="#e3ebfa"/>
      <circle cx="${f(x - w / 5)}" cy="${f(b - h * .5)}" r="${f(s * .55)}" fill="url(#bGlow)"/><rect x="${f(x - w / 5 - s * .14)}" y="${f(b - h * .64)}" width="${f(s * .28)}" height="${f(s * .28)}" fill="#ffd27a"/>`;
  }
  function lamp(x, base, h) {
    const lw = h * .1;
    return `<circle cx="${f(x)}" cy="${f(base - h)}" r="${f(h * .7)}" fill="url(#bGlow)"/><ellipse cx="${f(x)}" cy="${f(base)}" rx="${f(h * .6)}" ry="${f(h * .1)}" fill="url(#bGlow)" opacity=".7"/>
      <rect x="${f(x - h * .02)}" y="${f(base - h)}" width="${f(h * .04)}" height="${f(h)}" fill="#151820"/>
      <path d="M${f(x - lw / 2)} ${f(base - h - lw * 1.4)} h${f(lw)} l-${f(lw * .15)} ${f(lw * 1.4)} h-${f(lw * .7)}z" fill="#ffe7a3" stroke="#151820" stroke-width="1.5"/>
      <path d="M${f(x - lw * .75)} ${f(base - h - lw * 1.4)} l${f(lw * .75)} -${f(lw * .6)} ${f(lw * .75)} ${f(lw * .6)}z" fill="#151820"/><path d="M${f(x - lw * .8)} ${f(base - h - lw * 1.45)} q${f(lw * .8)} -${f(lw * 1.1)} ${f(lw * 1.6)} 0z" fill="#f4f8ff"/>
      <path d="M${f(x - h * .02)} ${f(base - h * .82)} q${f(h * .05)} ${f(h * .05)} 0 ${f(h * .1)} q-${f(h * .05)} ${f(h * .05)} 0 ${f(h * .1)} q${f(h * .05)} ${f(h * .05)} 0 ${f(h * .1)}" stroke="#2f7a4b" stroke-width="2.5" fill="none"/>`;
  }

  S.push(`<defs>
    <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030818"/><stop offset=".45" stop-color="#0d1f4f"/><stop offset=".7" stop-color="#2a447f"/></linearGradient>
    <radialGradient id="bHor" cx=".5" cy=".72" r=".6"><stop offset="0" stop-color="#ffb48a" stop-opacity=".22"/><stop offset="1" stop-color="#ffb48a" stop-opacity="0"/></radialGradient>
    <radialGradient id="bMilky"><stop offset="0" stop-color="#cfd8ff" stop-opacity=".18"/><stop offset="1" stop-color="#cfd8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="bAur0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6dffb8" stop-opacity=".45"/><stop offset=".45" stop-color="#3fe0a0" stop-opacity=".18"/><stop offset="1" stop-color="#9a6bff" stop-opacity="0"/></linearGradient>
    <linearGradient id="bAur1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7ef0ff" stop-opacity=".32"/><stop offset=".5" stop-color="#5fb8ff" stop-opacity=".12"/><stop offset="1" stop-color="#c06bff" stop-opacity="0"/></linearGradient>
    <radialGradient id="bHalo"><stop offset=".12" stop-color="#fff3cf" stop-opacity=".5"/><stop offset=".35" stop-color="#fff3cf" stop-opacity=".12"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
    <radialGradient id="bMoon" cx=".4" cy=".4"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#ead9a8"/></radialGradient>
    <linearGradient id="bMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d4f2" stop-opacity="0"/><stop offset=".6" stop-color="#c8d4f2" stop-opacity=".3"/><stop offset="1" stop-color="#c8d4f2" stop-opacity="0"/></linearGradient>
    <linearGradient id="bField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb0d6"/><stop offset="1" stop-color="#d9e3f5"/></linearGradient>
    <linearGradient id="bFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3fd"/><stop offset="1" stop-color="#c3d0ea"/></linearGradient>
    <radialGradient id="bGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset=".4" stop-color="#ffb347" stop-opacity=".22"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="bSpot"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".2"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
    <radialGradient id="bVig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  </defs>`);
  S.push(`<rect width="${W}" height="${H}" fill="url(#bSky)"/><rect width="${W}" height="${H}" fill="url(#bHor)"/>`);
  const mx = W * .45, my = H * .22, La = Math.hypot(W, H) * .6, ca = Math.cos(-18 * Math.PI / 180), sa = Math.sin(-18 * Math.PI / 180);
  S.push(`<ellipse cx="${f(mx)}" cy="${f(my)}" rx="${f(La)}" ry="${f(H * .07)}" fill="url(#bMilky)" transform="rotate(-18 ${f(mx)} ${f(my)})"/>`);
  const dust = clamp(W * H / 2800, 140, 420);
  for (let i = 0; i < dust; i++) { const t = rr(-La, La), o = (r() + r() + r() - 1.5) * H * .06; S.push(`<circle cx="${f(mx + t * ca - o * sa)}" cy="${f(my + t * sa + o * ca)}" r="${f(rr(.3, .8))}" fill="#fff" opacity="${f(rr(.25, .75))}"/>`); }
  const nst = clamp(W * H / 2600, 150, 450);
  for (let i = 0; i < nst; i++) {
    const x = rr(0, W), y = rr(0, H * .66), big = r() < .08, tw = i < 60 ? `class="tw" style="animation-delay:-${f(rr(0, 3))}s"` : "";
    S.push(`<circle ${tw} cx="${f(x)}" cy="${f(y)}" r="${f(big ? rr(1.1, 1.7) : rr(.4, 1))}" fill="${r() < .15 ? "#ffe9c4" : r() < .15 ? "#cfe0ff" : "#fff"}"/>`);
    if (big) S.push(`<path class="tw" style="animation-delay:-${f(rr(0, 3))}s" d="M${f(x - 6)} ${f(y)}H${f(x + 6)}M${f(x)} ${f(y - 6)}V${f(y + 6)}" stroke="#fff" stroke-width=".5" opacity=".7"/>`);
  }
  [0, 1].forEach(b => {
    const out = [], ph = rr(0, 6), ph2 = rr(0, 6);
    for (let x = -10; x < W + 10; x += 4) { const y0 = H * (.34 - b * .05) + H * .035 * Math.sin(x / (W * .11) + ph), h = H * (.11 + .07 * Math.sin(x / (W * .045) + ph2)) + rr(0, H * .035); out.push(`<rect x="${x}" y="${f(y0 - h)}" width="3.4" height="${f(h)}" fill="url(#bAur${b})" opacity="${f(rr(.45, 1))}"/>`); }
    S.push(`<g class="aur" style="animation-delay:-${b * 3}s">${out.join("")}</g>`);
  });
  const mmx = W * .84, mmy = H * .13, mr = clamp(Math.min(W, H) * .04, 14, 34);
  S.push(`<circle cx="${f(mmx)}" cy="${f(mmy)}" r="${f(mr * 5)}" fill="url(#bHalo)"/><circle cx="${f(mmx)}" cy="${f(mmy)}" r="${f(mr)}" fill="url(#bMoon)"/>`);
  [[-.3, -.3, .2], [.3, .3, .15], [.15, -.45, .1], [-.45, .3, .12]].forEach(([a, b, c]) => S.push(`<circle cx="${f(mmx + a * mr)}" cy="${f(mmy + b * mr)}" r="${f(c * mr)}" fill="#d9c592" opacity=".5"/>`));
  const step = clamp(W / 7, 60, 170);
  S.push(range(H * .70, H * .45, H * .54, step, "#34477f", "#24356a", "#c9d5ee"));
  S.push(`<rect x="0" y="${f(H * .5)}" width="${W}" height="${f(H * .22)}" fill="url(#bMist)"/>`);
  S.push(range(H * .73, H * .56, H * .63, step * .8, "#263867", "#1a2852", "#b3c2e2"));
  { const out = []; for (let x = -5; x < W + 5; x += rr(4, 9)) { const b = H * .727 + H * .006 * Math.sin(x / 30) + H * .004 * Math.sin(x / 11), h = rr(H * .018, H * .042), w = h * .32; out.push(`<path d="M${f(x)} ${f(b - h)} L${f(x + w)} ${f(b)} L${f(x - w)} ${f(b)}Z" fill="${r() < .5 ? "#16244a" : "#1d2e58"}"/><path d="M${f(x)} ${f(b - h)} L${f(x + w * .35)} ${f(b - h * .62)} L${f(x - w * .35)} ${f(b - h * .62)}Z" fill="#9fb2d8" opacity=".65"/>`); } S.push(out.join("")); }
  S.push(`<path d="M0 ${f(H * .74)} Q${f(W * .3)} ${f(H * .72)} ${f(W * .5)} ${f(H * .745)} T${W} ${f(H * .735)} V${H} H0Z" fill="url(#bField)"/>`);
  const hs = clamp(H * .016, 7, 15);
  [[.05, .3], [.7, .95]].forEach(([a, b]) => { for (let i = 0; i < 5; i++) S.push(house(W * rr(a, b), H * .748 + rr(-3, 3), hs)); });
  { const mids = []; for (let i = 0; i < Math.max(6, Math.round(W / 110)); i++) mids.push([rr(0, W), H * rr(.77, .83), H * rr(.07, .13)]);
    mids.sort((a, b) => a[1] - b[1]).forEach(([x, b, h]) => S.push(pine(x, b, h, false))); }
  if (W > 760) { const dx = Math.min(W * .31, 380); S.push(lamp(W / 2 - dx, H * .9, H * .17), lamp(W / 2 + dx, H * .9, H * .17)); }
  const hb = Math.min(H * .62, W * 1.05);
  if (W > 700) S.push(pine(W * .16, H * .98, hb * .7, false), pine(W * .84, H * .97, hb * .68, false));
  S.push(pine(W * .03, H * 1.02, hb, false), pine(W * .97, H * 1.03, hb * .95, true));
  S.push(`<path d="M0 ${f(H * .9)} Q${f(W * .25)} ${f(H * .86)} ${f(W * .5)} ${f(H * .9)} T${W} ${f(H * .89)} V${H} H0Z" fill="url(#bFront)"/><path d="M0 ${f(H * .9)} Q${f(W * .25)} ${f(H * .86)} ${f(W * .5)} ${f(H * .9)} T${W} ${f(H * .89)}" stroke="#fff" stroke-width="2" fill="none"/>`);
  for (let i = 0; i < 30; i++) { const x = rr(0, W), y = rr(H * .88, H), s = rr(1.2, 2.8); S.push(`<path class="tw" style="animation-delay:-${f(rr(0, 3))}s" d="M${f(x)} ${f(y - s * 2)} Q${f(x)} ${f(y)} ${f(x + s * 2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y + s * 2)} Q${f(x)} ${f(y)} ${f(x - s * 2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y - s * 2)}Z" fill="#fff"/>`); }
  S.push(`<circle cx="${f(W / 2)}" cy="${f(H * .48)}" r="${f(Math.max(W, H) * .45)}" fill="url(#bSpot)"/><rect width="${W}" height="${H}" fill="url(#bVig)"/>`);
  return S.join("");
}
const draw = () => { const b = $("backdrop"); b.setAttribute("viewBox", `0 0 ${innerWidth} ${innerHeight}`); b.innerHTML = buildBackdrop(); };

export function initBackdrop() {
  draw();
  let t = null;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 250); });
}
