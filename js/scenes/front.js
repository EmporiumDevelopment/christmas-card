/* The painted winter village on the front of the card (procedural SVG) */

export function buildScene() {
  let sd = 11;
  const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const rr = (a, b) => a + (b - a) * r();
  const f = n => (+n).toFixed(1);
  const COLS = ["#ff5470", "#ffd447", "#7fd4ff", "#9cff8a", "#ff9a3c"];
  const S = [];

  function pine(x, base, h, o) {
    const out = [], tr = h * .07, n = 8, top = base - h;
    out.push(`<rect x="${f(x - h * .022)}" y="${f(base - tr - 4)}" width="${f(h * .044)}" height="${f(tr + 4)}" fill="#3a2414"/>`);
    for (let i = n - 1; i >= 0; i--) {
      const t = i / (n - 1), yT = top + (h - tr) * .6 * t, yB = top + (h - tr) * (.2 + .8 * t);
      const w = h * (.07 + .23 * t) * rr(.92, 1.06), L = x - w, R = x + w, mY = yT + (yB - yT) * .62;
      let d = `M${f(x)} ${f(yT)} Q${f(x - w * .3)} ${f(mY)} ${f(L)} ${f(yB)}`;
      const k = Math.max(3, Math.round(w / 6));
      for (let j = 1; j <= k; j++) { const xj = L + 2 * w * j / k, xm = L + 2 * w * (j - .5) / k; d += ` Q${f(xm)} ${f(yB + rr(2.5, 5.5))} ${f(xj)} ${f(yB - (j === k ? 0 : rr(0, 2.5)))}`; }
      d += ` Q${f(x + w * .3)} ${f(mY)} ${f(x)} ${f(yT)}Z`;
      out.push(`<path d="${d}" fill="${i % 2 ? "#1d5438" : "#1a4c33"}"/>`);
      out.push(`<path d="M${f(x)} ${f(yT)} Q${f(x - w * .3)} ${f(mY)} ${f(L)} ${f(yB)} L${f(x - w * .1)} ${f(yB + 3)}Z" fill="#0b2619" opacity=".55"/>`);
      out.push(`<path d="M${f(x + 1)} ${f(yT + 2)} Q${f(x + w * .3)} ${f(mY)} ${f(R)} ${f(yB)}" stroke="#5c9a78" stroke-width="1.2" fill="none" opacity=".55"/>`);
      const sy = yT + (yB - yT) * .7, q1 = yT + (yB - yT) * .45, q2 = yT + (yB - yT) * .6, q3 = yT + (yB - yT) * .25;
      out.push(`<path d="M${f(x)} ${f(yT - 1.5)} Q${f(x - w * .3)} ${f(q1)} ${f(x - w * .78)} ${f(sy)} q-3 4 2 4.5 Q${f(x - w * .3)} ${f(q2)} ${f(x)} ${f(q3)}Z" fill="#dbe5f7"/>`);
      out.push(`<path d="M${f(x)} ${f(yT - 1.5)} Q${f(x + w * .3)} ${f(q1)} ${f(x + w * .8)} ${f(sy)} q3 4 -2 4.5 Q${f(x + w * .3)} ${f(q2)} ${f(x)} ${f(q3)}Z" fill="#ffffff"/>`);
      out.push(`<ellipse cx="${f(L + 3)}" cy="${f(yB - 1)}" rx="3.6" ry="2.1" fill="#dbe5f7"/><ellipse cx="${f(R - 3)}" cy="${f(yB - 1)}" rx="3.6" ry="2.1" fill="#fff"/>`);
      if (o.lights) for (let j = 0; j < Math.round(w / 8); j++) {
        const ly = yB - rr(3, (yB - yT) * .5), lx = x + rr(-1, 1) * w * ((ly - yT) / (yB - yT)) * .8;
        out.push(`<circle class="rl" style="animation-delay:-${f(rr(0, 1.2))}s" cx="${f(lx)}" cy="${f(ly)}" r="2.1" fill="${COLS[Math.floor(r() * COLS.length)]}"/>`);
      }
    }
    if (o.lights) out.push(`<circle cx="${x}" cy="${f(top)}" r="12" fill="url(#sGlow)"/><path d="M${x} ${f(top - 7)} l2 5 5 .5 -4 3.5 1.3 5 -4.3 -2.7 -4.3 2.7 1.3 -5 -4 -3.5 5 -.5Z" fill="#ffd447"/>`);
    return out.join("");
  }

  function win(x, y, w, h, kind) {
    let inner = "";
    if (kind === "tree") {
      inner = `<path d="M${x + w * .32} ${y + h} L${x + w * .5} ${y + h * .2} L${x + w * .68} ${y + h}Z" fill="#1f5a35" opacity=".85"/>` +
        [[.45, .55, "#ff5470"], [.55, .7, "#7fd4ff"], [.5, .82, "#ffd447"], [.42, .88, "#9cff8a"], [.6, .9, "#ff5470"], [.5, .42, "#ffd447"]].map(([a, b, c]) => `<circle cx="${f(x + w * a)}" cy="${f(y + h * b)}" r="1.1" fill="${c}"/>`).join("") +
        `<circle cx="${f(x + w * .5)}" cy="${f(y + h * .2)}" r="1.6" fill="#fff4b0"/>`;
    } else {
      inner = [.3, .5, .7].map((a, i) => { const ch = h * (.3 + i % 2 * .12); return `<rect x="${f(x + w * a - 1.4)}" y="${f(y + h - ch)}" width="2.8" height="${f(ch)}" fill="#fff8ea"/><ellipse cx="${f(x + w * a)}" cy="${f(y + h - ch - 2.4)}" rx="1.3" ry="2.4" fill="#ff9a2e"/>`; }).join("") +
        `<path d="M${x} ${y + 3} Q${x + w / 4} ${y + 9} ${x + w / 2} ${y + 3} Q${x + w * .75} ${y + 9} ${x + w} ${y + 3}" stroke="#2e7a4b" stroke-width="2" fill="none"/>`;
    }
    return `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${w * 1.25}" fill="url(#sGlow)"/>
      <rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="#3a2214"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sWin)"/>${inner}
      <path d="M${x} ${y} h${f(w * .2)} q-${f(w * .08)} ${h * .5} 0 ${h} h-${f(w * .2)}z M${x + w} ${y} h-${f(w * .2)} q${f(w * .08)} ${h * .5} 0 ${h} h${f(w * .2)}z" fill="#9b1f2e" opacity=".75"/>
      <path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="#3a2214" stroke-width="2"/>
      <path d="M${x - 5} ${y + h + 3} q${(w + 10) / 2} -5 ${w + 10} 0 v3 h-${w + 10}z" fill="#fff"/>
      <path d="M${x - 4} ${y - 3} q${(w + 8) / 2} -6 ${w + 8} 0z" fill="#fff"/>`;
  }

  function cottage() {
    const o = [];
    o.push(`<rect x="204" y="328" width="18" height="44" fill="#6f5a52"/>`);
    for (let y = 330, row = 0; y < 370; y += 6, row++) for (let x = 204 - (row % 2) * 4; x < 222; x += 8) o.push(`<rect x="${Math.max(204, x)}" y="${y}" width="${Math.min(7.4, 222 - Math.max(204, x))}" height="5.2" rx="1" fill="${r() < .5 ? "#7d6860" : "#65524a"}"/>`);
    o.push(`<rect x="201" y="324" width="24" height="6" fill="#4f3d36"/><path d="M200 325 q13 -10 26 0 v2 h-26z" fill="#fff"/>`);
    [0, 1.2, 2.4, 3.6].forEach(dl => o.push(`<circle class="smoke" style="animation-delay:-${dl}s" cx="213" cy="320" r="4" fill="#dfe7f5"/>`));
    o.push(`<rect x="100" y="396" width="140" height="58" fill="#4a2c17"/>`);
    for (let y = 397; y < 452; y += 6.6) o.push(`<rect x="99" y="${f(y)}" width="142" height="6" rx="3" fill="url(#sLog)"/><path d="M103 ${f(y + 1.3)} H237" stroke="#c9945f" stroke-width=".7" opacity=".45"/><circle cx="99" cy="${f(y + 3)}" r="3.1" fill="#b98250" stroke="#6b4426" stroke-width=".7"/><circle cx="241" cy="${f(y + 3)}" r="3.1" fill="#b98250" stroke="#6b4426" stroke-width=".7"/>`);
    for (let row = 0; row < 2; row++) for (let x = 97 + row * 5; x < 241;) { const w = Math.min(rr(8, 13), 243 - x); o.push(`<rect x="${f(x)}" y="${452 + row * 7}" width="${f(w - 1)}" height="6.5" rx="2.5" fill="${r() < .5 ? "#6f7894" : "#5b6480"}"/>`); x += w; }
    o.push(`<path d="M86 400 L254 400 L230 346 L110 346Z" fill="#4a2a1a"/>`);
    o.push(`<path d="M80 402 Q78 394 86 392 L112 342 Q170 330 228 342 L254 392 Q262 394 260 402 Q250 409 240 404 Q230 411 218 405 Q206 412 194 405 Q182 412 170 405 Q158 412 146 405 Q134 412 122 405 Q110 411 98 405 Q88 408 80 402Z" fill="url(#sRoof)"/>`);
    o.push(`<path d="M118 356 Q170 346 222 356 M106 374 Q170 362 236 374 M96 390 Q170 380 246 390" stroke="#b6c6e6" stroke-width="1.6" fill="none" opacity=".7"/>`);
    for (let x = 88; x < 252; x += rr(5, 9)) { const len = rr(4, 14); o.push(`<path d="M${f(x - 1.6)} 406 L${f(x + 1.6)} 406 L${f(x)} ${f(406 + len)}Z" fill="url(#sIce)"/>`); }
    o.push(`<path d="M88 409 Q170 417 252 409" stroke="#2b2b2b" stroke-width=".7" fill="none"/>`);
    for (let x = 92, i = 0; x < 250; x += 8, i++) { const t = (x - 88) / 164; o.push(`<circle class="rl" style="animation-delay:-${(i % 3) * .4}s" cx="${x}" cy="${f(409 + 8 * t * (1 - t) * 2 + 1.5)}" r="1.9" fill="${COLS[i % COLS.length]}"/>`); }
    o.push(`<circle cx="170" cy="370" r="22" fill="url(#sGlow)"/><path d="M156 382 V362 H184 V382Z" fill="#4a2c17"/><rect x="161" y="365" width="18" height="15" fill="url(#sWin)"/><path d="M170 365 V380 M161 372.5 H179" stroke="#3a2214" stroke-width="1.6"/>
      <path d="M151 365 L170 348 L189 365Z" fill="#4a2a1a"/><path d="M148 366 L170 344 L192 366 L187 367 L170 351 L153 367Z" fill="#fff"/><ellipse cx="170" cy="383" rx="18" ry="3.5" fill="#f4f8ff"/>`);
    o.push(win(112, 410, 32, 28, "tree"), win(196, 410, 32, 28, "candle"));
    o.push(`<path d="M155 454 V420 Q170 402 185 420 V454Z" fill="#3a2214"/><path d="M158 454 V421 Q170 406 182 421 V454Z" fill="#7a2e1f"/><path d="M164 412 V454 M170 408 V454 M176 412 V454" stroke="#5e2216" stroke-width="1"/>
      <circle cx="170" cy="427" r="6.5" fill="none" stroke="#1f5a35" stroke-width="4"/><circle cx="170" cy="427" r="6.5" fill="none" stroke="#3a8c5a" stroke-width="1.3" stroke-dasharray="1.6 2"/>
      ${[0, 1.3, 2.5, 3.8, 5].map(a => `<circle cx="${f(170 + Math.cos(a) * 6.5)}" cy="${f(427 + Math.sin(a) * 6.5)}" r="1.1" fill="#e0233f"/>`).join("")}
      <path d="M170 433 l-4.5 3 1 -5.5z M170 433 l4.5 3 -1 -5.5z M168 433 l-2 6 M172 433 l2 6" fill="#e0233f" stroke="#e0233f" stroke-width="1"/><circle cx="179" cy="440" r="1.3" fill="#f6c453"/>
      <circle cx="193" cy="420" r="18" fill="url(#sGlow)"/><rect x="190" y="414" width="6" height="9" rx="1" fill="#ffe08a" stroke="#222" stroke-width="1"/><path d="M189 414 l4 -3 4 3z" fill="#222"/>`);
    o.push(`<path d="M146 468 Q150 456 170 455 Q190 456 194 468Z" fill="#f4f8ff"/><path d="M90 470 Q100 456 122 463 Q140 458 150 468Z" fill="#eef3fd"/><path d="M190 468 Q206 457 226 463 Q242 456 252 470Z" fill="#eef3fd"/>`);
    return o.join("");
  }

  S.push(`<defs>
    <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a20"/><stop offset=".42" stop-color="#112457"/><stop offset=".62" stop-color="#2c4686"/><stop offset=".74" stop-color="#5a5f9c"/></linearGradient>
    <radialGradient id="sHor" cx=".5" cy=".7" r=".55"><stop offset="0" stop-color="#ffb48a" stop-opacity=".3"/><stop offset="1" stop-color="#ffb48a" stop-opacity="0"/></radialGradient>
    <radialGradient id="sMilky"><stop offset="0" stop-color="#cfd8ff" stop-opacity=".2"/><stop offset="1" stop-color="#cfd8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="sAur0" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6dffb8" stop-opacity=".5"/><stop offset=".45" stop-color="#3fe0a0" stop-opacity=".2"/><stop offset="1" stop-color="#9a6bff" stop-opacity="0"/></linearGradient>
    <linearGradient id="sAur1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7ef0ff" stop-opacity=".35"/><stop offset=".5" stop-color="#5fb8ff" stop-opacity=".14"/><stop offset="1" stop-color="#c06bff" stop-opacity="0"/></linearGradient>
    <radialGradient id="sHalo"><stop offset=".12" stop-color="#fff3cf" stop-opacity=".55"/><stop offset=".35" stop-color="#fff3cf" stop-opacity=".13"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
    <radialGradient id="sMoon" cx=".4" cy=".4"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#ead9a8"/></radialGradient>
    <linearGradient id="sMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d4f2" stop-opacity="0"/><stop offset=".6" stop-color="#c8d4f2" stop-opacity=".38"/><stop offset="1" stop-color="#c8d4f2" stop-opacity="0"/></linearGradient>
    <linearGradient id="sField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5d3ef"/><stop offset="1" stop-color="#eef3fd"/></linearGradient>
    <linearGradient id="sFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9ff"/><stop offset="1" stop-color="#dde7f8"/></linearGradient>
    <radialGradient id="sGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset=".4" stop-color="#ffb347" stop-opacity=".25"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="sPool"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <radialGradient id="sWin" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#fff4c2"/><stop offset=".55" stop-color="#ffc35a"/><stop offset="1" stop-color="#e2771f"/></radialGradient>
    <linearGradient id="sLog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a40"/><stop offset=".5" stop-color="#7a4d2b"/><stop offset="1" stop-color="#55331b"/></linearGradient>
    <linearGradient id="sRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cbd8f0"/></linearGradient>
    <linearGradient id="sIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a8c6f0" stop-opacity=".3"/></linearGradient>
    <radialGradient id="sBall" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6eefb"/><stop offset="1" stop-color="#b4c4e4"/></radialGradient>
    <radialGradient id="sFlake"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="sVig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
  </defs>`);

  /* sky, milky way, stars */
  S.push(`<rect width="400" height="560" fill="url(#sSky)"/><rect width="400" height="560" fill="url(#sHor)"/>`);
  S.push(`<ellipse cx="200" cy="170" rx="300" ry="46" fill="url(#sMilky)" transform="rotate(-22 200 170)"/>`);
  const ca = Math.cos(-22 * Math.PI / 180), sa = Math.sin(-22 * Math.PI / 180);
  for (let i = 0; i < 170; i++) { const t = rr(-260, 260), o = (r() + r() + r() - 1.5) * 34; S.push(`<circle cx="${f(200 + t * ca - o * sa)}" cy="${f(170 + t * sa + o * ca)}" r="${f(rr(.3, .8))}" fill="#fff" opacity="${f(rr(.25, .8))}"/>`); }
  for (let i = 0; i < 120; i++) {
    const x = rr(0, 400), y = rr(0, 330), big = r() < .1, tw = i < 45 ? `class="tw" style="animation-delay:-${f(rr(0, 3))}s"` : "";
    S.push(`<circle ${tw} cx="${f(x)}" cy="${f(y)}" r="${f(big ? rr(1.1, 1.6) : rr(.4, 1))}" fill="${r() < .15 ? "#ffe9c4" : r() < .15 ? "#cfe0ff" : "#fff"}"/>`);
    if (big) S.push(`<path class="tw" style="animation-delay:-${f(rr(0, 3))}s" d="M${f(x - 5)} ${f(y)}H${f(x + 5)}M${f(x)} ${f(y - 5)}V${f(y + 5)}" stroke="#fff" stroke-width=".5" opacity=".7"/>`);
  }
  S.push(`<line class="shoot" x1="352" y1="70" x2="380" y2="56" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`);

  /* northern lights */
  [0, 1].forEach(b => {
    const out = [], ph = rr(0, 6), ph2 = rr(0, 6);
    for (let x = -10; x < 410; x += 3) { const y0 = 292 - b * 26 + 26 * Math.sin(x / 70 + ph), h = 70 + 45 * Math.sin(x / 33 + ph2) + rr(0, 25); out.push(`<rect x="${x}" y="${f(y0 - h)}" width="2.6" height="${f(h)}" fill="url(#sAur${b})" opacity="${f(rr(.45, 1))}"/>`); }
    S.push(`<g class="aur" style="animation-delay:-${b * 3}s">${out.join("")}</g>`);
  });

  /* moon */
  S.push(`<circle cx="318" cy="262" r="95" fill="url(#sHalo)"/><circle cx="318" cy="262" r="20" fill="url(#sMoon)"/>`);
  [[312, 256, 4], [324, 268, 3], [321, 252, 2], [309, 268, 2.4], [328, 258, 1.6]].forEach(([x, y, rad]) => S.push(`<circle cx="${x}" cy="${y}" r="${rad}" fill="#d9c592" opacity=".5"/>`));

  /* mountains */
  function range(base, lo, hi, step, lit, shade, cap) {
    const pts = [[-20, base]]; let x = -20, up = true;
    while (x < 420) { x += rr(step * .6, step * 1.3); pts.push([x, up ? rr(lo, hi) : rr(hi + 15, hi + 40)]); up = !up; }
    pts.push([440, base]);
    const out = [`<path d="M${pts.map(p => f(p[0]) + " " + f(p[1])).join(" L")} Z" fill="${lit}"/>`];
    for (let i = 1; i < pts.length - 1; i++) {
      const P = pts[i], A = pts[i - 1], B = pts[i + 1];
      if (P[1] > A[1] || P[1] > B[1]) continue;
      out.push(`<path d="M${f(P[0])} ${f(P[1])} L${f(A[0])} ${f(A[1])} L${f(P[0] + (B[0] - P[0]) * .15)} ${base}Z" fill="${shade}"/>`);
      const lp = (Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
      const l1 = lp(A, .38), r1 = lp(B, .42), m1 = lp(A, .2), m2 = lp(B, .22);
      out.push(`<path d="M${f(P[0])} ${f(P[1])} L${f(l1[0])} ${f(l1[1])} L${f(m1[0] + 4)} ${f(m1[1] + 6)} L${f(P[0] - 1)} ${f(P[1] + 12)} L${f(m2[0] - 2)} ${f(m2[1] + 7)} L${f(r1[0])} ${f(r1[1])}Z" fill="${cap}"/>`);
    }
    return out.join("");
  }
  S.push(range(412, 282, 318, 55, "#3d5190", "#2b3c72", "#d3def5"));
  S.push(`<rect x="0" y="318" width="400" height="90" fill="url(#sMist)"/>`);
  S.push(range(416, 322, 348, 45, "#2c3f74", "#1f2e5c", "#c3d1ee"));

  /* distant forest line */
  { const out = []; for (let x = -5; x < 405; x += rr(4, 8)) { const b = 405 + 5 * Math.sin(x / 28) + 3 * Math.sin(x / 11), h = rr(10, 24), w = h * .32; out.push(`<path d="M${f(x)} ${f(b - h)} L${f(x + w)} ${f(b)} L${f(x - w)} ${f(b)}Z" fill="${r() < .5 ? "#1a2a52" : "#22345f"}"/><path d="M${f(x)} ${f(b - h)} L${f(x + w * .35)} ${f(b - h * .62)} L${f(x - w * .35)} ${f(b - h * .62)}Z" fill="#9fb2d8" opacity=".7"/>`); } S.push(out.join("")); }
  S.push(`<path d="M0 410 Q90 398 180 412 T400 404 V560 H0Z" fill="#b7c6e6"/>`);

  /* village on the hill */
  S.push(`<path d="M190 427 Q280 388 400 394 V442 H190Z" fill="#c7d4ee"/>`);
  const hq = []; for (let i = 0; i <= 60; i++) { const t = i / 60, u = 1 - t; hq.push([u * u * 190 + 2 * u * t * 280 + t * t * 400, u * u * 427 + 2 * u * t * 388 + t * t * 394]); }
  const hillY = x => hq.reduce((a, p) => Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a)[1];
  [[236, 10, 9], [254, 13, 11], [273, 9, 8], [326, 12, 10], [345, 10, 9], [364, 14, 11], [386, 11, 9]].forEach(([x, w, h]) => {
    const b = hillY(x) + 3, rf = b - h - w * .55;
    S.push(`<rect x="${f(x - w / 2)}" y="${f(b - h)}" width="${w}" height="${h}" fill="#3b4579"/><rect x="${f(x + w / 6)}" y="${f(b - h)}" width="${f(w / 3)}" height="${h}" fill="#2d3667"/>
      <path d="M${f(x - w / 2 - 2)} ${f(b - h)} L${x} ${f(rf)} L${f(x + w / 2 + 2)} ${f(b - h)}Z" fill="#283058"/><path d="M${f(x - w / 2 - 2)} ${f(b - h)} L${x} ${f(rf)} L${f(x + w / 2 + 2)} ${f(b - h)} L${f(x + w / 2)} ${f(b - h + 1.6)} L${x} ${f(rf + 2.2)} L${f(x - w / 2)} ${f(b - h + 1.6)}Z" fill="#eef3fd"/>
      <circle cx="${f(x - w / 5)}" cy="${f(b - h * .5)}" r="5" fill="url(#sGlow)"/><rect x="${f(x - w / 5 - 1.3)}" y="${f(b - h * .62)}" width="2.6" height="2.6" fill="#ffd27a"/>`);
  });
  { const b = hillY(302) + 3;
    S.push(`<rect x="295" y="${f(b - 17)}" width="14" height="17" fill="#3b4579"/><path d="M293 ${f(b - 17)} L302 ${f(b - 25)} L311 ${f(b - 17)}Z" fill="#eef3fd"/><rect x="298.5" y="${f(b - 34)}" width="7" height="12" fill="#323c70"/>
      <path d="M297.5 ${f(b - 34)} L302 ${f(b - 50)} L306.5 ${f(b - 34)}Z" fill="#283058"/><path d="M302 ${f(b - 50)} L306.5 ${f(b - 34)} L305 ${f(b - 34)}Z" fill="#eef3fd"/><path d="M302 ${f(b - 50)} V${f(b - 57)} M299.5 ${f(b - 54.5)} H304.5" stroke="#ffd27a" stroke-width="1"/>
      <circle cx="302" cy="${f(b - 28)}" r="6" fill="url(#sGlow)"/><circle cx="302" cy="${f(b - 28)}" r="1.8" fill="#ffd27a"/><path d="M300 ${f(b)} v-5 q2 -3 4 0 v5z" fill="#ffc45a"/>`); }

  /* deer on the ridge */
  const deer = (x, y, s, graze) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#1b2748" stroke="#1b2748" stroke-linecap="round"><ellipse cx="0" cy="0" rx="12" ry="5.5"/><path d="M-8 3 v12 M-4 4 v11 M6 4 v11 M9 3 v12" stroke-width="2.2" fill="none"/>${graze ? `<path d="M9 -2 L16 8 L19 10" stroke-width="4" fill="none"/>` : `<path d="M8 -2 L13 -13 L18 -12" stroke-width="4" fill="none"/><path d="M13 -15 l-3 -8 m1 3 l-4 -2 M15 -15 l2 -8 m-1 3 l4 -2" stroke-width="1.2" fill="none"/>`}</g>`;
  S.push(deer(62, 404, .55, false), deer(88, 407, .5, true));

  /* main snow field and warm light on the snow */
  S.push(`<path d="M0 440 Q110 420 220 434 T400 428 V560 H0Z" fill="url(#sField)"/>`);
  [[128, 476, 36], [214, 476, 36], [172, 470, 28], [268, 498, 48]].forEach(([x, y, w]) => S.push(`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${f(w * .22)}" fill="url(#sPool)"/>`));

  /* fence */
  { const out = [`<path d="M0 457 L92 452 M0 466 L92 461" stroke="#6b4a2e" stroke-width="2.5"/><path d="M0 455.6 L92 450.6" stroke="#fff" stroke-width="1.6"/>`];
    for (let x = 4; x < 92; x += 14) { const y = 470 - x * .05; out.push(`<rect x="${f(x)}" y="${f(y - 20)}" width="4" height="24" fill="#5b3e26"/><ellipse cx="${f(x + 2)}" cy="${f(y - 20)}" rx="4" ry="2.4" fill="#fff"/>`); }
    S.push(out.join("")); }

  S.push(cottage());

  /* footprints from the door */
  { const out = []; for (let i = 0; i < 11; i++) { const t = i / 10, x = 172 + 40 * t + 8 * Math.sin(t * 5), y = 470 + 58 * t; out.push(`<ellipse cx="${f(x + (i % 2 ? 4 : -4))}" cy="${f(y)}" rx="${f(1.6 + t * 2)}" ry="${f(.8 + t)}" fill="#b5c5e6"/>`); } S.push(out.join("")); }

  /* lamp post */
  S.push(`<circle cx="268" cy="425" r="44" fill="url(#sGlow)"/>
    <rect x="266.5" y="430" width="3" height="66" fill="#1d212b"/><path d="M262 497 h12 l-2 -6 h-8z" fill="#1d212b"/>
    <path d="M266.5 440 q4 6 0 10 q-4 6 0 10 q4 6 0 10" stroke="#2f7a4b" stroke-width="2" fill="none"/><path d="M262 437 l6 5 6 -5 -6 2z" fill="#c8193a"/>
    <path d="M261 418 h14 l-2 14 h-10z" fill="#ffe7a3"/><path d="M261 418 h14 l-2 14 h-10z M268 418 v14" stroke="#1d212b" stroke-width="1.2" fill="none"/>
    <path d="M258 418 l10 -7 10 7z" fill="#1d212b"/><path d="M258 417 q10 -11 20 0 q-10 -4 -20 0z" fill="#fff"/>`);

  /* big snowy pines */
  S.push(pine(392, 548, 280, {lights: true}), pine(20, 542, 290, {}));

  /* sled full of presents */
  S.push(`<path d="M200 521 H252 q10 0 10 -8" stroke="#8a1c1c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M208 521 v-7 M244 521 v-7" stroke="#8a1c1c" stroke-width="2"/><rect x="202" y="508" width="50" height="6" rx="2" fill="#a0683d"/>
    <rect x="208" y="492" width="16" height="16" fill="#2b5fb3"/><rect x="214.5" y="492" width="3" height="16" fill="#f6c453"/><rect x="226" y="496" width="14" height="12" fill="#c8193a"/><rect x="231.5" y="496" width="3" height="12" fill="#fff"/><rect x="214" y="482" width="12" height="10" fill="#2e7a4b"/><rect x="219" y="482" width="2.5" height="10" fill="#f6c453"/>
    <path d="M220 482 q-5 -6 -7 -1 q2 3 7 1 q5 -6 7 -1 q-2 3 -7 1" fill="#f6c453"/><path d="M206 492 q9 -3 19 0 M224 496 q8 -3 17 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);

  /* snowman */
  S.push(`<ellipse cx="316" cy="533" rx="30" ry="6" fill="#aebfe2" opacity=".7"/>
    <circle cx="314" cy="510" r="22" fill="url(#sBall)"/><circle cx="314" cy="476" r="16" fill="url(#sBall)"/><circle cx="314" cy="450" r="11.5" fill="url(#sBall)"/>
    <path d="M299 474 L283 462 M287 465 l-5 1 M287 465 l-1 -5" stroke="#5a3a22" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path class="wave" d="M329 474 L346 458 M342 462 l5 0 M342 462 l0 -5" stroke="#5a3a22" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M302 461 q12 6 24 0 l0 5 q-12 6 -24 0z" fill="#c8193a"/><path d="M320 464 l4 16 l6 -2 l-4 -15z" fill="#c8193a"/><path d="M306 462.5 v5 M312 464 v5 M318 464 v5 M324 462.5 v5 M322 470 l5 -1.5 M323.5 475 l5 -1.5" stroke="#fff" stroke-width="1.3"/>
    <circle cx="310" cy="447" r="1.4" fill="#1d1d1d"/><circle cx="318" cy="447" r="1.4" fill="#1d1d1d"/><path d="M314 450 l10 2 -10 1.6z" fill="#ff8a1e"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${f(308.5 + i * 2.8)}" cy="${f(454.5 + Math.sin(i / 4 * Math.PI) * 1.6)}" r=".8" fill="#1d1d1d"/>`).join("")}
    <circle cx="314" cy="474" r="1.6" fill="#1d1d1d"/><circle cx="314" cy="482" r="1.6" fill="#1d1d1d"/><circle cx="314" cy="503" r="1.8" fill="#1d1d1d"/>
    <rect x="302" y="439" width="24" height="3" rx="1" fill="#1d1d1d"/><rect x="306" y="424" width="16" height="16" fill="#1d1d1d"/><rect x="306" y="434" width="16" height="3" fill="#c8193a"/><circle cx="320" cy="434.5" r="2.2" fill="#2e7a4b"/><circle cx="321" cy="433.5" r="1" fill="#e0233f"/><path d="M305 425 q9 -5 18 0z" fill="#fff"/>`);

  /* foreground drift with glints */
  S.push(`<path d="M0 528 Q70 510 150 526 T300 530 T400 520 V560 H0Z" fill="url(#sFront)"/><path d="M0 528 Q70 510 150 526 T300 530 T400 520" stroke="#fff" stroke-width="2" fill="none"/>`);
  for (let i = 0; i < 24; i++) { const x = rr(0, 400), y = rr(472, 556), s = rr(1.2, 2.6); S.push(`<path class="tw" style="animation-delay:-${f(rr(0, 3))}s" d="M${f(x)} ${f(y - s * 2)} Q${f(x)} ${f(y)} ${f(x + s * 2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y + s * 2)} Q${f(x)} ${f(y)} ${f(x - s * 2)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y - s * 2)}Z" fill="#fff"/>`); }

  /* falling snow at three depths */
  { const out = []; for (let i = 0; i < 64; i++) { const big = i >= 56, mid = i >= 38, rad = big ? rr(3.5, 5.5) : mid ? rr(1.4, 2.2) : rr(.5, 1.1); out.push(`<circle class="cs" style="animation-duration:${f(big ? rr(5, 7) : mid ? rr(8, 11) : rr(11, 17))}s;animation-delay:-${f(rr(0, 17))}s" cx="${f(rr(0, 400))}" cy="-10" r="${f(rad)}" fill="${big ? "url(#sFlake)" : "#fff"}" opacity=".9"/>`); } S.push(out.join("")); }
  S.push(`<rect width="400" height="560" fill="url(#sVig)"/>`);
  return S.join("");
}
