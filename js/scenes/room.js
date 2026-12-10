/* The living room inside the card: a static layer (roomBg) and an animated, tappable layer (roomFx) */

export function buildRoom() {
  let sd = 4242;
  const r = () => (sd = sd * 16807 % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * r(), f = n => (+n).toFixed(1);
  const B = [], X = [];
  const BALL = [["#ff8a9c", "#d0102c", "#5e0412"], ["#fff2b0", "#e0a82e", "#6e4708"], ["#ffffff", "#b9c2cf", "#4b5563"], ["#a9d4ff", "#2b5fb3", "#0d2350"], ["#b6f0c4", "#1f8a4c", "#0a3a1e"], ["#f3c4ff", "#9b3fd0", "#3c0f58"]];
  const BH = ["#ff6b85", "#ffe066", "#8fd8ff", "#9cff8a", "#ffa94d"];
  const needles = (pts, len, cols, w) => {
    const P = cols.map(() => "");
    pts.forEach(([x, y, a]) => { for (const s of [-1, 1]) { const ang = a + s * rr(.5, 1.05), L = len * rr(.75, 1.2); let dx = Math.cos(ang), dy = Math.sin(ang) + .35; const m = Math.hypot(dx, dy); const k = s < 0 ? 0 : 1; const ci = Math.min(cols.length - 1, k + (r() < .25 ? 1 : 0)); P[ci] += `M${f(x)} ${f(y)}l${f(dx / m * L)} ${f(dy / m * L)}`; } });
    return P.map((d, i) => d ? `<path d="${d}" stroke="${cols[i]}" stroke-width="${w}" stroke-linecap="round" fill="none"/>` : "").join("");
  };
  const quad = (a, c, b, n) => Array.from({length: n}, (_, i) => { const u = (i + 1) / n, v = 1 - u; const x = v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], y = v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]; const tx = 2 * v * (c[0] - a[0]) + 2 * u * (b[0] - c[0]), ty = 2 * v * (c[1] - a[1]) + 2 * u * (b[1] - c[1]); return [x, y, Math.atan2(ty, tx)]; });

  function gift(x, b, w, h, c, rib, pat, inter) {
    const y = b - h, mx = x + w / 2, dx = 10, dy = 7;
    const bow = (px, py) => `<path d="M${f(px)} ${f(py)} c-6 -9 -16 -9 -14 -2 c1 4 8 4 14 2Z" fill="${rib[0]}" stroke="${rib[1]}" stroke-width=".6"/><path d="M${f(px)} ${f(py)} c6 -9 16 -9 14 -2 c-1 4 -8 4 -14 2Z" fill="${rib[0]}" stroke="${rib[1]}" stroke-width=".6"/><path d="M${f(px - 1)} ${f(py)} l-5 9 3 -1 1 3Z M${f(px + 1)} ${f(py)} l6 8 -3 0 -.5 3Z" fill="${rib[1]}"/><ellipse cx="${f(px)}" cy="${f(py - .5)}" rx="2.8" ry="2.2" fill="${rib[1]}"/><path d="M${f(px - 11)} ${f(py - 4)} q3 -3 6 -1" stroke="#fff" stroke-width=".8" fill="none" opacity=".5"/>`;
    const top = `<path d="M${x} ${y} H${x + w} l${dx} ${-dy} H${x + dx}Z" fill="${c[2]}"/><path d="M${f(mx - 3.5)} ${y} l${dx} ${-dy} h7 l${-dx} ${dy}Z" fill="${rib[0]}"/><path d="M${f(x + dx / 2)} ${f(y - dy / 2 - 3)} H${f(x + w + dx / 2)} v6 H${f(x + dx / 2)}Z" fill="${rib[0]}" opacity=".92"/>`;
    const lip = `<rect x="${x - 1}" y="${y}" width="${w + 1}" height="6" fill="${c[0]}"/>${pat ? `<rect x="${x - 1}" y="${y}" width="${w + 1}" height="6" fill="url(#${pat})"/>` : ""}<rect x="${x - 1}" y="${y + 5}" width="${w + 1}" height="1.4" fill="#000" opacity=".2"/><rect x="${f(mx - 3.5)}" y="${y}" width="7" height="6" fill="${rib[0]}"/>`;
    const body = `<path d="M${x} ${b} V${y} H${x + w} V${b}Z" fill="${c[0]}"/>${pat ? `<path d="M${x} ${b} V${y} H${x + w} V${b}Z" fill="url(#${pat})"/>` : ""}<path d="M${x + w} ${b} V${y} l${dx} ${-dy} V${b - dy}Z" fill="${c[1]}"/>${pat ? `<path d="M${x + w} ${b} V${y} l${dx} ${-dy} V${b - dy}Z" fill="url(#${pat})" opacity=".55"/>` : ""}
      <rect x="${f(mx - 3.5)}" y="${y}" width="7" height="${h}" fill="${rib[0]}"/><rect x="${f(mx + 2)}" y="${y}" width="1.5" height="${h}" fill="${rib[1]}" opacity=".5"/><path d="M${x + w} ${f(y + h / 2 - 3)} l${dx} ${-dy} v6 l${-dx} ${dy}Z" fill="${rib[1]}"/>
      <path d="M${x} ${b} V${y} H${x + w} V${b}Z" fill="url(#rGshade)"/>`;
    if (!inter) return `<ellipse cx="${f(mx + 4)}" cy="${b + 1}" rx="${f(w * .62)}" ry="4" fill="#000" opacity=".35"/><g>${body}${top}${lip}${bow(mx + dx / 2, y - dy / 2)}</g>`;
    return `<ellipse cx="${f(mx + 4)}" cy="${b + 1}" rx="${f(w * .62)}" ry="4" fill="#000" opacity=".35"/>
      <path class="beam" d="M${x + 4} ${y - 3} L${x - 18} ${y - 120} L${x + w + dx + 18} ${y - 120} L${x + w + dx - 4} ${y - 3}Z" fill="url(#rBeam)"/>
      <g class="gb">${body}<path d="M${x} ${y} H${x + w} l${dx} ${-dy} H${x + dx}Z" fill="#1a0b05"/><path d="M${x + 2} ${y - 1} H${x + w - 1} l${dx - 2} ${-dy + 2} H${x + dx}Z" fill="#ffd76a" opacity=".55"/>
      <g class="lid">${top}${lip}${bow(mx + dx / 2, y - dy / 2)}</g></g>`;
  }

  /* ---- defs (shared by both layers) ---- */
  B.push(`<defs>
    <linearGradient id="rWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c0a12"/><stop offset=".7" stop-color="#4a1220"/><stop offset="1" stop-color="#561626"/></linearGradient>
    <pattern id="rDam" width="44" height="56" patternUnits="userSpaceOnUse"><g fill="none" stroke="#f0c27a" stroke-width=".8" opacity=".17"><path d="M22 6 C30 14 32 22 22 30 C12 22 14 14 22 6Z"/><path d="M22 30 C26 38 34 40 38 34 C40 30 36 27 33 30 M22 30 C18 38 10 40 6 34 C4 30 8 27 11 30"/><path d="M22 30 V42 M18 46 q4 -6 8 0"/><path d="M0 0 C6 6 6 14 0 20 M44 0 C38 6 38 14 44 20"/></g><circle cx="22" cy="18" r="1.6" fill="#f0c27a" opacity=".2"/></pattern>
    <pattern id="rStone" width="36" height="18" patternUnits="userSpaceOnUse"><rect width="36" height="18" fill="#a8977c"/><rect x="1" y="1" width="16" height="7.5" rx="1" fill="#d6c6aa"/><rect x="19" y="1" width="16" height="7.5" rx="1" fill="#cbb99d"/><rect x="-8" y="10" width="16" height="7.5" rx="1" fill="#c2b093"/><rect x="10" y="10" width="16" height="7.5" rx="1" fill="#d2c1a4"/><rect x="28" y="10" width="16" height="7.5" rx="1" fill="#c6b497"/></pattern>
    <linearGradient id="rStoneSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140608" stop-opacity=".75"/><stop offset=".55" stop-color="#140608" stop-opacity=".25"/><stop offset="1" stop-color="#ff8a2a" stop-opacity=".25"/></linearGradient>
    <linearGradient id="rCream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cbb0"/><stop offset=".5" stop-color="#f3e9d4"/><stop offset="1" stop-color="#cbbb9c"/></linearGradient>
    <linearGradient id="rWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a1c"/><stop offset="1" stop-color="#3a1d0c"/></linearGradient>
    <linearGradient id="rFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1c0d"/><stop offset=".4" stop-color="#5e3218"/><stop offset="1" stop-color="#7d4622"/></linearGradient>
    <linearGradient id="rBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050202"/><stop offset="1" stop-color="#2a0d04"/></linearGradient>
    <radialGradient id="rFireG"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset=".45" stop-color="#ff7a1a" stop-opacity=".2"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="rWarm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="rFlameO" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a00"/><stop offset=".6" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ffcf4a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="rFlameI" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff7d0"/><stop offset=".6" stop-color="#ffe066"/><stop offset="1" stop-color="#ffb02e" stop-opacity=".3"/></linearGradient>
    <linearGradient id="rNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07122e"/><stop offset="1" stop-color="#2c4a86"/></linearGradient>
    <radialGradient id="rMoon" cx=".4" cy=".4"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#e8d7a4"/></radialGradient>
    <radialGradient id="rHalo"><stop offset=".2" stop-color="#fff3cf" stop-opacity=".45"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
    <radialGradient id="rFrost"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="rVelvet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d3a24"/><stop offset=".3" stop-color="#1d6b43"/><stop offset=".55" stop-color="#0f4029"/><stop offset=".8" stop-color="#1a5e3b"/><stop offset="1" stop-color="#0b301e"/></linearGradient>
    <radialGradient id="rRug" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7a1626"/><stop offset=".7" stop-color="#5a0f1c"/><stop offset="1" stop-color="#3d0812"/></radialGradient>
    <radialGradient id="rSkirt" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#d4213d"/><stop offset="1" stop-color="#6e0a1a"/></radialGradient>
    <linearGradient id="rGshade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
    <linearGradient id="rBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></linearGradient>
    <radialGradient id="rCat" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b9b2a8"/><stop offset="1" stop-color="#6d655c"/></radialGradient>
    <radialGradient id="rStar" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffd447"/><stop offset="1" stop-color="#c98a12"/></radialGradient>
    <radialGradient id="rStarG"><stop offset="0" stop-color="#fff2b0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd447" stop-opacity=".35"/><stop offset="1" stop-color="#ffd447" stop-opacity="0"/></radialGradient>
    <radialGradient id="rBhW"><stop offset="0" stop-color="#fff1c2" stop-opacity=".9"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    ${BH.map((c, i) => `<radialGradient id="rBh${i}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}
    ${BALL.map((c, i) => `<radialGradient id="rB${i}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join("")}
    <pattern id="pDot" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".75"/><circle cx="6" cy="6" r="1.3" fill="#fff" opacity=".75"/></pattern>
    <pattern id="pStr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="3" height="8" fill="#fff" opacity=".8"/></pattern>
    <pattern id="pTar" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="4" y="4" fill="#b3122e" opacity=".55"/><rect width="4" height="12" x="4" fill="#b3122e" opacity=".45"/><path d="M0 1 H12 M1 0 V12" stroke="#f6c453" stroke-width=".6" opacity=".7"/></pattern>
    <pattern id="pFlake" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 3 V11 M3 7 H11 M4.2 4.2 L9.8 9.8 M9.8 4.2 L4.2 9.8" stroke="#fff" stroke-width=".8" opacity=".75"/></pattern>
    <radialGradient id="rVig" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
    <clipPath id="rWinC"><rect x="203" y="51" width="80" height="137"/></clipPath>
  </defs>`);

  /* ---- wall, moulding, wainscot ---- */
  B.push(`<rect width="400" height="402" fill="url(#rWall)"/><rect width="400" height="402" fill="url(#rDam)"/>
    <rect width="400" height="12" fill="#1c070c"/><rect y="12" width="400" height="3" fill="#c9a24a" opacity=".55"/><rect y="15" width="400" height="4" fill="#000" opacity=".25"/>
    <rect x="184" y="326" width="216" height="76" fill="#3a1c0e"/><rect x="184" y="324" width="216" height="6" fill="#5a3218"/><rect x="184" y="324" width="216" height="1.2" fill="#c08a52" opacity=".6"/>`);
  for (let x = 196; x < 400; x += 52) B.push(`<rect x="${x}" y="338" width="40" height="46" rx="2" fill="none" stroke="#241006" stroke-width="2"/><path d="M${x + 1} 384 H${x + 40} V339" stroke="#6b3e1e" stroke-width="1" fill="none" opacity=".7"/>`);
  B.push(`<rect y="392" width="400" height="10" fill="#26110a"/><rect y="392" width="400" height="1.4" fill="#7a4a26" opacity=".6"/>`);

  /* ---- window with a snowy night outside ---- */
  B.push(`<rect x="194" y="42" width="100" height="178" rx="3" fill="#e9dfca"/><rect x="194" y="42" width="100" height="178" rx="3" fill="none" stroke="#b8aa8c" stroke-width="1"/>
    <rect x="203" y="51" width="82" height="137" fill="url(#rNight)"/>`);
  for (let i = 0; i < 40; i++) B.push(`<circle cx="${f(rr(204, 284))}" cy="${f(rr(52, 150))}" r="${f(rr(.3, .9))}" fill="#fff" opacity="${f(rr(.4, 1))}"/>`);
  B.push(`<circle cx="264" cy="82" r="34" fill="url(#rHalo)"/><circle cx="264" cy="82" r="10" fill="url(#rMoon)"/><circle cx="261" cy="79" r="2" fill="#d9c592" opacity=".5"/><circle cx="267" cy="86" r="1.4" fill="#d9c592" opacity=".5"/>
    <path d="M203 160 Q230 146 255 156 T285 150 V188 H203Z" fill="#3c5590"/><path d="M203 170 Q238 160 285 168 V188 H203Z" fill="#c8d5ef"/>`);
  for (let i = 0; i < 7; i++) { const x = 206 + i * 12 + rr(-3, 3), b = 168 + rr(-3, 3), h = rr(12, 22); B.push(`<path d="M${f(x)} ${f(b - h)} L${f(x + h * .32)} ${f(b)} H${f(x - h * .32)}Z" fill="#132a3e"/><path d="M${f(x)} ${f(b - h)} L${f(x + h * .14)} ${f(b - h * .55)} H${f(x - h * .14)}Z" fill="#dfe8f8"/>`); }
  B.push(`<rect x="212" y="172" width="4" height="3" fill="#ffd27a"/><rect x="232" y="174" width="3" height="3" fill="#ffd27a"/><rect x="270" y="171" width="4" height="3" fill="#ffd27a"/>`);
  B.push(`<circle cx="203" cy="51" r="20" fill="url(#rFrost)" opacity=".45"/><circle cx="203" cy="188" r="20" fill="url(#rFrost)" opacity=".55"/><circle cx="285" cy="188" r="18" fill="url(#rFrost)" opacity=".5"/><circle cx="285" cy="51" r="16" fill="url(#rFrost)" opacity=".4"/>
    <rect x="242" y="51" width="4" height="137" fill="#e9dfca"/><rect x="203" y="118" width="82" height="4" fill="#e9dfca"/><rect x="242" y="51" width="1" height="137" fill="#fff" opacity=".6"/>
    <rect x="203" y="51" width="82" height="137" fill="none" stroke="#9a8c70" stroke-width="1.5"/>
    <rect x="186" y="218" width="116" height="9" rx="1.5" fill="#efe6d2"/><rect x="186" y="226" width="116" height="3" fill="#000" opacity=".3"/>`);
  /* poinsettia on the sill */
  B.push(`<path d="M206 218 l3 -14 h14 l3 14Z" fill="#b8862e"/><rect x="208" y="204" width="16" height="3" fill="#d9a441"/><path d="M206 204 q-4 -4 0 -8 M226 204 q4 -4 0 -8" stroke="#1f6b45" stroke-width="3" fill="none"/>`);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .3, x = 216 + Math.cos(a) * 9, y = 196 + Math.sin(a) * 6; B.push(`<path d="M216 197 Q${f((216 + x) / 2 + 3)} ${f((197 + y) / 2 - 3)} ${f(x)} ${f(y)} Q${f((216 + x) / 2 - 3)} ${f((197 + y) / 2 + 3)} 216 197Z" fill="${i % 2 ? "#c8102e" : "#e3263f"}"/>`); }
  B.push(`<circle cx="216" cy="197" r="2" fill="#ffd447"/>`);
  /* curtains */
  B.push(`<path d="M178 30 H210 C206 90 200 150 210 186 C204 230 212 280 214 318 H176 Z" fill="url(#rVelvet)"/>
    <path d="M186 34 C186 120 196 160 194 190 C192 240 196 290 196 316 M200 34 C198 110 202 160 202 186 M182 200 C184 250 182 290 184 316" stroke="#062012" stroke-width="1.4" fill="none" opacity=".6"/>
    <path d="M196 184 q10 4 16 0 l-2 7 q-7 3 -14 -1Z" fill="#c9a24a"/><circle cx="212" cy="188" r="3" fill="#e9c46a"/><path d="M211 191 l-3 14 M213 191 l3 13" stroke="#c9a24a" stroke-width="1.6"/>
    <path d="M174 26 H310 V44 Q290 56 270 46 Q250 56 230 46 Q210 56 190 46 Q180 52 174 46Z" fill="#14502f"/><path d="M174 44 Q180 52 190 46 Q210 56 230 46 Q250 56 270 46 Q290 56 310 44" stroke="#c9a24a" stroke-width="2" fill="none"/>
    <rect x="170" y="22" width="144" height="5" rx="2.5" fill="#b8862e"/><circle cx="170" cy="24.5" r="4" fill="#d9a441"/>`);

  /* ---- chimney breast, wreath, fireplace ---- */
  B.push(`<rect x="14" y="10" width="170" height="392" fill="url(#rStone)"/><rect x="14" y="10" width="170" height="392" fill="url(#rStoneSh)"/><rect x="182" y="10" width="3" height="392" fill="#000" opacity=".35"/><rect x="14" y="10" width="2" height="392" fill="#000" opacity=".3"/>`);
  { const wx = 99, wy = 160, pts = [];
    for (let i = 0; i < 420; i++) { const a = rr(0, 6.283), rad = rr(25, 41); pts.push([wx + Math.cos(a) * rad, wy + Math.sin(a) * rad, a + Math.PI / 2 + rr(-.6, .6)]); }
    B.push(`<circle cx="${wx}" cy="${wy + 4}" r="40" fill="none" stroke="#000" stroke-width="12" opacity=".25"/><circle cx="${wx}" cy="${wy}" r="33" fill="none" stroke="#0c2a19" stroke-width="15"/>`);
    B.push(needles(pts, 6, ["#174a2d", "#2a6b40", "#3f8a55"], 1.2));
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .4, x = wx + Math.cos(a) * 33, y = wy + Math.sin(a) * 33; if (Math.sin(a) > .75) continue; B.push(`<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#c8102e"/><circle cx="${f(x + 3.5)}" cy="${f(y + 1.5)}" r="2.4" fill="#a80c24"/><circle cx="${f(x + 1)}" cy="${f(y - 3)}" r="2.4" fill="#e0233f"/><circle cx="${f(x - .2)}" cy="${f(y - 1)}" r=".8" fill="#fff" opacity=".7"/>`); }
    [-.9, .3, 1.2, 2.4].forEach(a => { const x = wx + Math.cos(a - 1.4) * 34, y = wy + Math.sin(a - 1.4) * 34, tr = `rotate(${f(a * 40)} ${f(x)} ${f(y)})`; B.push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.6" ry="5.4" fill="#6a3d1c" transform="${tr}"/><path d="M${f(x - 3)} ${f(y - 2)} l6 0 M${f(x - 3.4)} ${f(y + 1)} l6.8 0 M${f(x - 2.4)} ${f(y + 3.6)} l4.8 0" stroke="#3d200b" stroke-width=".8" transform="${tr}"/>`); });
    B.push(`<path d="M${wx} ${wy + 34} c-8 -14 -24 -12 -20 -2 c2 6 12 6 20 2Z" fill="#c8102e"/><path d="M${wx} ${wy + 34} c8 -14 24 -12 20 -2 c-2 6 -12 6 -20 2Z" fill="#b00c26"/><path d="M${wx - 2} ${wy + 35} l-9 22 6 -3 3 5Z" fill="#a50a22"/><path d="M${wx + 2} ${wy + 35} l9 21 -6 -2 -3 5Z" fill="#8e0a1e"/><ellipse cx="${wx}" cy="${wy + 34}" rx="4.5" ry="3.6" fill="#e0233f"/><path d="M${wx - 16} ${wy + 26} q6 -5 12 0" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>`);
  }
  B.push(`<path d="M86 262 V240 Q86 226 99 226 Q112 226 112 240 V262Z" fill="url(#rWood)"/><circle cx="99" cy="242" r="9" fill="#f6efdc" stroke="#c9a24a" stroke-width="1.6"/><path d="M99 242 V236 M99 242 L103 244" stroke="#2a1a0a" stroke-width="1" stroke-linecap="round"/><rect x="84" y="258" width="30" height="4" fill="#3d2213"/>
    <rect x="35" y="252" width="10" height="10" rx="1" fill="#c9a24a"/><rect x="37" y="232" width="6" height="21" rx="1" fill="#f4ecd6"/><rect x="153" y="252" width="10" height="10" rx="1" fill="#c9a24a"/><rect x="155" y="236" width="6" height="17" rx="1" fill="#f4ecd6"/>`);
  B.push(`<rect x="16" y="270" width="166" height="132" fill="url(#rCream)"/><rect x="8" y="260" width="182" height="11" rx="1.5" fill="#3d2213"/><rect x="8" y="260" width="182" height="2" fill="#7a4a26"/><rect x="10" y="270" width="178" height="4" fill="#000" opacity=".25"/>
    <rect x="16" y="274" width="166" height="20" fill="#e8dcc3"/><path d="M40 284 h118" stroke="#b9a782" stroke-width="1"/><circle cx="99" cy="284" r="5" fill="none" stroke="#b9a782" stroke-width="1.2"/>
    <rect x="18" y="294" width="20" height="108" fill="#ece1ca"/><rect x="160" y="294" width="20" height="108" fill="#ddd0b4"/><path d="M22 300 V396 M34 300 V396 M164 300 V396 M176 300 V396" stroke="#b9a782" stroke-width=".8"/>
    <path d="M44 402 V320 Q99 292 154 320 V402Z" fill="#2b1e18"/><path d="M50 402 V323 Q99 299 148 323 V402Z" fill="url(#rBox)"/>`);
  for (let y = 330; y < 400; y += 9) B.push(`<path d="M52 ${y} H146" stroke="#3a1a10" stroke-width=".7" opacity=".7"/>`);
  B.push(`<path d="M62 398 Q99 386 136 398" stroke="#1a0d08" stroke-width="3" fill="none"/><path d="M60 392 h78 M66 392 v8 M82 392 v8 M98 392 v8 M114 392 v8 M130 392 v8" stroke="#141414" stroke-width="2"/>
    <rect x="58" y="378" width="56" height="11" rx="5.5" fill="#5a3418" transform="rotate(-8 86 384)"/><rect x="84" y="380" width="58" height="11" rx="5.5" fill="#4a2a12" transform="rotate(7 113 385)"/>
    <ellipse cx="60" cy="387" rx="3.5" ry="5.5" fill="#c9965a" transform="rotate(-8 86 384)"/><ellipse cx="141" cy="386" rx="3.5" ry="5.5" fill="#b98550" transform="rotate(7 113 385)"/>
    <rect x="4" y="400" width="190" height="16" rx="1.5" fill="#8f826c"/><rect x="4" y="400" width="190" height="4" fill="#b8a98d"/><rect x="4" y="414" width="190" height="3" fill="#000" opacity=".3"/>`);
  { const pts = [];
    quad([8, 268], [54, 296], [99, 268], 60).concat(quad([99, 268], [144, 296], [190, 268], 60)).forEach(p => { pts.push([p[0] + rr(-2, 2), p[1] + rr(-3, 3), p[2] + rr(-.4, .4)]); pts.push([p[0], p[1] - 2, p[2] + Math.PI]); });
    B.push(needles(pts, 6.5, ["#174a2d", "#2a6b40", "#3f8a55"], 1.2));
    for (let i = 0; i < 9; i++) { const p = pts[Math.floor(rr(0, pts.length))]; B.push(`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="2.2" fill="#c8102e"/><circle cx="${f(p[0] + 2.5)}" cy="${f(p[1] + 1)}" r="2" fill="#e0233f"/>`); }
  }

  /* ---- floor, rug ---- */
  B.push(`<rect y="402" width="400" height="158" fill="url(#rFloor)"/>`);
  for (let xb = -500; xb <= 900; xb += 46) { const xt = 200 + (xb - 200) * (402 - 150) / (560 - 150); B.push(`<path d="M${f(xt)} 402 L${f(xb)} 560" stroke="#2a1206" stroke-width="1.2" opacity=".55"/>`); }
  for (let i = 0; i < 26; i++) { const y = rr(408, 556), x = rr(0, 400), w = rr(14, 30) * (y - 380) / 100; B.push(`<path d="M${f(x)} ${f(y)} h${f(w)}" stroke="#2a1206" stroke-width="1" opacity=".5"/>`); }
  B.push(`<ellipse cx="99" cy="430" rx="150" ry="40" fill="url(#rFireG)"/><ellipse cx="300" cy="440" rx="130" ry="36" fill="url(#rWarm)"/>
    <ellipse cx="150" cy="498" rx="146" ry="44" fill="#000" opacity=".3"/><ellipse cx="150" cy="494" rx="144" ry="42" fill="url(#rRug)"/>
    <ellipse cx="150" cy="494" rx="132" ry="36" fill="none" stroke="#c9a24a" stroke-width="2.5" stroke-dasharray="6 3"/><ellipse cx="150" cy="494" rx="122" ry="31" fill="none" stroke="#1f4d3a" stroke-width="6"/>
    <ellipse cx="150" cy="494" rx="60" ry="15" fill="none" stroke="#c9a24a" stroke-width="1.5"/><ellipse cx="150" cy="494" rx="36" ry="8" fill="#1f4d3a" opacity=".8"/>`);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, x = 150 + Math.cos(a) * 92, y = 494 + Math.sin(a) * 23; B.push(`<path d="M${f(x)} ${f(y - 3)} l3 3 -3 3 -3 -3Z" fill="#c9a24a" opacity=".85"/>`); }
  for (let x = 14; x < 288; x += 4) { const t = (x - 150) / 144, y = 494 + 42 * Math.sqrt(Math.max(0, 1 - t * t)); if (y > 520) B.push(`<path d="M${x} ${f(y)} l${f(rr(-1, 1))} 5" stroke="#e8dcc0" stroke-width="1" opacity=".7"/>`); }

  /* ---- the tree, needle by needle ---- */
  const cx = 302, top = 64, base = 420, H = base - top;
  const yAt = t => top + H * t, hwAt = t => 7 + 96 * Math.pow(t, 1.02);
  B.push(`<rect x="${cx - 7}" y="${base - 30}" width="14" height="30" fill="#3d200b"/>
    <ellipse cx="${cx}" cy="${base + 6}" rx="100" ry="17" fill="#000" opacity=".35"/><ellipse cx="${cx}" cy="${base + 2}" rx="96" ry="15" fill="url(#rSkirt)"/><ellipse cx="${cx}" cy="${base + 2}" rx="96" ry="15" fill="none" stroke="#f4efe6" stroke-width="4"/>`);
  { const L = [], R = []; for (let i = 0; i <= 30; i++) { const t = i / 30, y = yAt(t) + 6, w = hwAt(t) * (.82 + (i % 2) * .1); L.push(`${f(cx - w)} ${f(y)}`); R.unshift(`${f(cx + w)} ${f(y)}`); }
    B.push(`<path d="M${cx} ${top - 4} L${L.join(" L")} L${R.join(" L")}Z" fill="#081a10"/>`); }
  const TCOL = [["#0b2617", "#12341f"], ["#113420", "#1a4a2c"], ["#174529", "#235d37"], ["#1e5633", "#2d7244"], ["#286a40", "#3a8752"], ["#317a4a", "#4c9a62"]];
  const branches = [];
  for (let k = 0; k < 16; k++) {
    const t = (k + .5) / 16, y = yAt(t), hw = hwAt(t), nb = 2 + Math.round(t * 4);
    for (const side of [-1, 1]) for (let j = 0; j < nb; j++) {
      const depth = r(), reach = hw * rr(.5, 1.06) * (.65 + .35 * depth);
      const a = [cx + side * rr(0, 5), y - rr(4, 12)], b2 = [cx + side * reach, y + rr(2, 6 + 12 * t)], c = [cx + side * reach * .55, a[1] - rr(0, 5)];
      branches.push({depth, a, b: b2, c, t, side, reach});
    }
  }
  branches.sort((p, q) => p.depth - q.depth).forEach(br => {
    const pts = quad(br.a, br.c, br.b, Math.max(5, Math.round(br.reach / 2.3)));
    const ci = Math.min(5, Math.floor(br.depth * 4 + (br.side < 0 ? 1.3 : .6) + br.t * .4));
    if (br.depth > .5) B.push(`<path d="M${f(br.a[0])} ${f(br.a[1])} Q${f(br.c[0])} ${f(br.c[1])} ${f(br.b[0])} ${f(br.b[1])}" stroke="#2a1a0c" stroke-width="1" fill="none"/>`);
    for (let i = 0; i < 4; i++) pts.push([br.b[0], br.b[1], Math.atan2(br.b[1] - br.c[1], br.b[0] - br.c[0]) + rr(-.5, .5)]);
    B.push(needles(pts, 4.2 + 3.6 * br.t, TCOL[ci], 1.15));
  });
  { const pts = []; for (let i = 0; i < 14; i++) pts.push([cx + rr(-1, 1), top - 6 + i * 2.2, -Math.PI / 2 + rr(-.2, .2)]); B.push(needles(pts, 4, TCOL[3], 1.1)); }
  for (const t of [.22, .45, .7]) { const y1 = yAt(t), y2 = yAt(t + .12); B.push(`<path d="M${f(cx - hwAt(t) * .85)} ${f(y1)} Q${cx} ${f((y1 + y2) / 2 + 22 * t + 8)} ${f(cx + hwAt(t + .12) * .85)} ${f(y2)}" stroke="#e9c46a" stroke-width="1.6" stroke-dasharray="1.5 2.2" stroke-linecap="round" fill="none" opacity=".9"/>`); }
  B.push(gift(232, 432, 40, 24, ["#c9a24a", "#9a7a30", "#e3c063"], ["#b3122e", "#7d0a1f"], "pStr", false));
  B.push(gift(334, 428, 30, 20, ["#5b2b8a", "#3e1d60", "#7744aa"], ["#f6c453", "#b8861d"], "pDot", false));
  B.push(`<ellipse cx="99" cy="370" rx="150" ry="120" fill="url(#rFireG)" opacity=".6"/>`);

  /* ===== interactive / animated layer ===== */
  X.push(`<g class="glowf" pointer-events="none"><ellipse cx="99" cy="380" rx="170" ry="150" fill="url(#rFireG)" opacity=".55"/></g>`);
  { const fl = (x, b, w, h, g) => `<path class="flm" style="animation-duration:${f(rr(.35, .7))}s;animation-delay:-${f(rr(0, .7))}s" d="M${f(x - w / 2)} ${b} C${f(x - w / 2)} ${f(b - h * .45)} ${f(x - w * .15)} ${f(b - h * .6)} ${f(x + rr(-2, 2))} ${f(b - h)} C${f(x + w * .2)} ${f(b - h * .55)} ${f(x + w / 2)} ${f(b - h * .45)} ${f(x + w / 2)} ${b}Z" fill="url(#${g})"/>`;
    X.push(`<g id="eFire" data-egg="fire" tabindex="0" role="button" aria-label="The fire"><rect x="50" y="322" width="98" height="78" fill="#000" opacity="0"/>
      <ellipse cx="99" cy="386" rx="44" ry="10" fill="#ff7a1a" opacity=".35"/><g class="fg">`
      + [[72, 18, 34], [86, 22, 48], [100, 24, 58], [114, 22, 46], [128, 18, 32]].map(([x, w, h]) => fl(x, 388, w, h, "rFlameO")).join("")
      + [[82, 12, 26], [99, 14, 36], [116, 12, 24]].map(([x, w, h]) => fl(x, 388, w, h, "rFlameI")).join("")
      + `</g>${Array.from({length: 9}, () => `<circle class="emb" style="animation-delay:-${f(rr(0, 1.6))}s" cx="${f(rr(64, 136))}" cy="${f(rr(386, 396))}" r="${f(rr(.8, 1.8))}" fill="#ffb347"/>`).join("")}</g>`);
  }
  X.push(`<g pointer-events="none"><circle cx="40" cy="226" r="12" fill="url(#rBhW)"/><circle cx="158" cy="230" r="12" fill="url(#rBhW)"/>
    <path class="cfl" d="M40 232 c-2.4 -3 -2 -6 0 -9 c2 3 2.4 6 0 9Z" fill="#ffd36b"/><path class="cfl" d="M158 236 c-2.4 -3 -2 -6 0 -9 c2 3 2.4 6 0 9Z" fill="#ffd36b"/></g>`);
  { const pts = quad([8, 268], [54, 296], [99, 268], 7).concat(quad([99, 268], [144, 296], [190, 268], 7)); X.push(`<g pointer-events="none">${pts.map((p, i) => `<circle class="bh c${i % 5}" style="animation-delay:-${f(rr(0, 2.4))}s" cx="${f(p[0])}" cy="${f(p[1] + 3)}" r="7"/><circle class="bl c${i % 5}" cx="${f(p[0])}" cy="${f(p[1] + 3)}" r="1.8"/>`).join("")}</g>`); }
  { const stocking = (tx, flip, col, pat, label) => `<g transform="translate(${tx} 271)${flip ? " scale(-1 1)" : ""}"><g class="stk" data-egg="stock" tabindex="0" role="button" aria-label="${label}">
      <path d="M8 -6 q4 -6 8 0" stroke="#c9a24a" stroke-width="1.6" fill="none"/>
      <g class="cane"><path d="M14 10 V-6 q0 -6 5 -6 q5 0 5 5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M14 10 V-6 q0 -6 5 -6 q5 0 5 5" stroke="#d0102c" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-dasharray="2.2 2.2"/></g>
      <path d="M2 8 L2 40 Q2 54 15 54 L32 54 Q40 54 40 46 Q40 39 31 38 L22 37 L22 8Z" fill="${col[0]}"/><path d="M2 8 L2 40 Q2 54 15 54 L32 54 Q40 54 40 46 Q40 39 31 38 L22 37 L22 8Z" fill="url(#${pat})"/>
      <path d="M12 8 V44 Q12 50 18 51" stroke="${col[1]}" stroke-width="3" fill="none" opacity=".45"/><path d="M28 54 Q40 54 40 46 Q40 39 31 38 Q26 44 28 54Z" fill="#f4efe6" opacity=".9"/>
      <path d="M-1 0 H25 V11 H-1Z" fill="#f7f3ec"/>${[0, 5, 10, 15, 20, 25].map(x => `<circle cx="${x}" cy="${x % 2 ? 11 : 0}" r="2.6" fill="#f7f3ec"/>`).join("")}<path d="M-1 9 H25" stroke="#d8d0c2" stroke-width="1.2"/></g></g>`;
    X.push(stocking(15, false, ["#b3122e", "#7d0a1f"], "pFlake", "The red stocking"), stocking(183, true, ["#1f6b45", "#0f3f27"], "pStr", "The green stocking"));
  }
  X.push(`<g clip-path="url(#rWinC)" pointer-events="none" id="winfx">${Array.from({length: 26}, () => `<circle class="ws" style="animation-duration:${f(rr(4, 8))}s;animation-delay:-${f(rr(0, 8))}s" cx="${f(rr(204, 283))}" cy="${f(rr(20, 50))}" r="${f(rr(.6, 1.5))}" fill="#fff" opacity=".9"/>`).join("")}
    <g class="sleigh" id="sleigh"><g transform="translate(196 92)" fill="#0b1022">
      <path d="M-14 -2 h12 q4 0 5 5 l-1 2 h-15 q-3 0 -3 -3Z"/><path d="M-17 6 h20 q3 0 4 -3" stroke="#0b1022" stroke-width="1" fill="none"/><circle cx="-9" cy="-6" r="3"/><path d="M-12 -4 h7 v3 h-7Z"/>
      <path d="M3 0 L28 -6" stroke="#0b1022" stroke-width=".6"/>
      <ellipse cx="16" cy="-3" rx="5" ry="2.4"/><circle cx="21.5" cy="-6" r="1.6"/><path d="M13 -2 l-2 5 M15 -1 l-1 5 M18 -1 l1 5 M20 -2 l2 4 M21 -7 l-1 -3 M22 -7 l1 -3" stroke="#0b1022" stroke-width=".9"/>
      <ellipse cx="29" cy="-8" rx="5" ry="2.4"/><circle cx="34.5" cy="-11" r="1.6"/><circle cx="36" cy="-11" r=".8" fill="#ff3b3b"/><path d="M26 -7 l-2 5 M28 -6 l-1 5 M31 -6 l1 5 M33 -7 l2 4 M34 -12 l-1 -3 M35 -12 l1 -3" stroke="#0b1022" stroke-width=".9"/></g></g></g>
    <rect x="203" y="51" width="80" height="137" fill="#000" opacity="0" data-egg="win" tabindex="0" role="button" aria-label="The window"/>`);
  const lights = [];
  for (let s = 0; s < 6; s++) { const t1 = .1 + s * .145, t2 = t1 + .1, y1 = yAt(t1), y2 = yAt(t2), x1 = cx - hwAt(t1) * .88, x2 = cx + hwAt(t2) * .88, sag = 10 + 14 * t1; quad([x1, y1], [cx, (y1 + y2) / 2 + sag], [x2, y2], Math.round((x2 - x1) / 9)).forEach(p => lights.push(p)); }
  X.push(`<g pointer-events="none">${lights.map((p, i) => `<circle class="bh c${i % 5}" style="animation-delay:-${f(rr(0, 2.4))}s" cx="${f(p[0])}" cy="${f(p[1])}" r="8"/>`).join("")}${lights.map((p, i) => `<circle class="bl c${i % 5}" cx="${f(p[0])}" cy="${f(p[1])}" r="2"/>`).join("")}</g>`);
  const orns = [];
  for (let tries = 0; orns.length < 17 && tries < 400; tries++) {
    const t = rr(.14, .92), y = yAt(t) + rr(2, 10), x = cx + rr(-.78, .78) * hwAt(t), rad = 3.8 + 4.2 * t;
    if (orns.every(o => Math.hypot(o.x - x, o.y - y) > o.rad + rad + 7)) orns.push({x, y, rad, c: orns.length % BALL.length});
  }
  X.push(orns.map(o => { const capY = o.y - o.rad - 2.6, hx = o.x - o.rad * .35, hy = o.y - o.rad * .4; return `<g class="orn" style="transform-origin:${f(o.x)}px ${f(capY - 5)}px" data-orn="1"><path d="M${f(o.x)} ${f(capY - 5)} V${f(capY)}" stroke="#e9c46a" stroke-width=".6"/><rect x="${f(o.x - 1.8)}" y="${f(capY)}" width="3.6" height="3" rx=".6" fill="#d9b25a"/>
    <circle cx="${f(o.x)}" cy="${f(o.y)}" r="${f(o.rad)}" fill="url(#rB${o.c})"/><path d="M${f(o.x - o.rad)} ${f(o.y)} q${f(o.rad)} ${f(o.rad * .5)} ${f(o.rad * 2)} 0" stroke="#fff" stroke-width=".6" fill="none" opacity=".35"/><ellipse cx="${f(hx)}" cy="${f(hy)}" rx="${f(o.rad * .3)}" ry="${f(o.rad * .18)}" fill="#fff" opacity=".8" transform="rotate(-35 ${f(hx)} ${f(hy)})"/></g>`; }).join(""));
  [[.3, -1], [.55, 1], [.8, -1], [.62, 1]].forEach(([t, s]) => { const x = cx + s * hwAt(t) * .45, y = yAt(t) + 6; X.push(`<g pointer-events="none"><path d="M${f(x)} ${f(y + 14)} V${f(y)} q0 -5 4 -5 q4 0 4 4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M${f(x)} ${f(y + 14)} V${f(y)} q0 -5 4 -5 q4 0 4 4" stroke="#d0102c" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-dasharray="1.6 1.8"/></g>`); });
  { const sx = cx, sy = top - 8, star = n => Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? n * .42 : n; return `${f(sx + Math.cos(a) * rad)} ${f(sy + Math.sin(a) * rad)}`; }).join(" L");
    X.push(`<g id="eStar" data-egg="star" tabindex="0" role="button" aria-label="The star on top of the tree"><circle cx="${sx}" cy="${sy}" r="30" fill="url(#rStarG)"/>
      <g class="srays">${Array.from({length: 12}, (_, i) => { const a = i / 12 * 6.283, L = i % 2 ? 22 : 30; return `<path d="M${f(sx + Math.cos(a - .05) * 10)} ${f(sy + Math.sin(a - .05) * 10)} L${f(sx + Math.cos(a) * L)} ${f(sy + Math.sin(a) * L)} L${f(sx + Math.cos(a + .05) * 10)} ${f(sy + Math.sin(a + .05) * 10)}Z" fill="#fff3c4" opacity=".55"/>`; }).join("")}</g>
      <path id="starBody" d="M${star(14)}Z" fill="url(#rStar)" stroke="#b8861d" stroke-width="1"/><circle cx="${sx - 3}" cy="${sy - 4}" r="2" fill="#fff" opacity=".8"/></g>`);
  }
  X.push(`<g class="gft" id="g0" data-egg="g0" tabindex="0" role="button" aria-label="Open the red present">${gift(214, 456, 50, 36, ["#c8102e", "#8e0a1e", "#e0233f"], ["#f6c453", "#b8861d"], null, true)}</g>`);
  X.push(`<g class="gft" id="g1" data-egg="g1" tabindex="0" role="button" aria-label="Open the blue present">${gift(296, 468, 58, 30, ["#2b5fb3", "#1b3f80", "#3d74cc"], ["#f2f4f8", "#a9b4c6"], "pDot", true)}</g>`);
  X.push(`<g class="gft" id="g2" data-egg="g2" tabindex="0" role="button" aria-label="Open the green present">${gift(350, 444, 36, 42, ["#1f6b45", "#124a2f", "#2a8758"], ["#d0102c", "#8e0a1e"], "pTar", true)}</g>`);
  X.push(`<g id="eCook" data-egg="cook" tabindex="0" role="button" aria-label="Cookies and milk for Santa"><rect x="176" y="472" width="78" height="38" fill="#000" opacity="0"/>
    <ellipse cx="206" cy="502" rx="25" ry="7.5" fill="#000" opacity=".3"/><ellipse cx="205" cy="499" rx="25" ry="7.5" fill="#f4f1ea"/><ellipse cx="205" cy="499" rx="25" ry="7.5" fill="none" stroke="#2b5fb3" stroke-width="1.4"/><ellipse cx="205" cy="498.5" rx="17" ry="4.6" fill="#e7e2d6"/>
    ${[[193, 497], [215, 498], [204, 493]].map(([x, y], i) => `<g class="ck" id="ck${i}"><ellipse cx="${x}" cy="${y}" rx="9" ry="3.8" fill="#9a5c26"/><ellipse cx="${x}" cy="${y - 1}" rx="9" ry="3.6" fill="#cf8f4c"/>${[[-4, -1], [2, -2], [4, 0], [-1, 0]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy - 1}" r=".9" fill="#3b1f0c"/>`).join("")}</g>`).join("")}
    <path d="M232 474 L246 474 L244 500 Q239 503 234 500Z" fill="#fff" opacity=".92"/><path d="M232.6 482 L245.4 482" stroke="#e6e6e6" stroke-width="1"/><path d="M234 475 L236 499" stroke="#fff" stroke-width="1.2" opacity=".8"/><ellipse cx="239" cy="474" rx="7" ry="1.6" fill="#f2f2f2" stroke="#d6d6d6" stroke-width=".5"/></g>`);
  X.push(`<g id="eCat" data-egg="cat" tabindex="0" role="button" aria-label="The sleeping cat"><g transform="translate(108 482)">
    <rect x="-40" y="-36" width="86" height="58" fill="#000" opacity="0"/>
    <ellipse cx="2" cy="16" rx="40" ry="7" fill="#000" opacity=".35"/>
    <path d="M-34 8 C-40 -12 -16 -24 6 -20 C24 -18 34 -6 32 8 C30 16 -30 18 -34 8Z" fill="url(#rCat)"/>
    <path d="M-24 -10 q4 6 2 14 M-14 -16 q4 8 2 18 M-4 -19 q3 8 2 18 M6 -19 q2 7 1 16" stroke="#5a524a" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>
    <g class="tail"><path d="M-30 8 C-38 18 -10 24 12 17 C18 15 22 13 22 10" stroke="#8a8279" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 16 C18 15 22 13 22 10" stroke="#4f4842" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g class="chead"><path d="M16 -10 L19 -24 L26 -14Z M30 -14 L37 -24 L38 -9Z" fill="#8a8279"/><path d="M18.5 -13 L20 -20 L24 -14Z M32 -13 L36 -20 L36.5 -11Z" fill="#e7a8a8"/>
      <ellipse cx="27" cy="-4" rx="14" ry="11.5" fill="url(#rCat)"/><path d="M20 -13 q2 4 0 6 M27 -15 v6 M33 -13 q-2 4 0 6" stroke="#5a524a" stroke-width="1.4" fill="none" opacity=".6"/>
      <g class="eyec"><path d="M19 -3 q3 2.4 6 0 M29 -3 q3 2.4 6 0" stroke="#2a2420" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>
      <g class="eyeo"><ellipse cx="22" cy="-3.5" rx="2.6" ry="2.4" fill="#c9d64a"/><ellipse cx="32" cy="-3.5" rx="2.6" ry="2.4" fill="#c9d64a"/><ellipse cx="22" cy="-3.5" rx=".8" ry="2.1" fill="#111"/><ellipse cx="32" cy="-3.5" rx=".8" ry="2.1" fill="#111"/></g>
      <path d="M25.6 1 h2.8 l-1.4 1.6Z" fill="#d98c8c"/><path d="M27 2.6 q-2 2.4 -4 1 M27 2.6 q2 2.4 4 1" stroke="#2a2420" stroke-width=".8" fill="none"/>
      <path d="M17 1 l-9 -1 M17 3 l-9 2 M37 1 l9 -1 M37 3 l9 2" stroke="#efe9e0" stroke-width=".5" opacity=".8"/></g>
    <text class="zz" x="40" y="-22" font-family="Nunito,sans-serif" font-weight="800" font-size="9" fill="#fff6dc">z</text><text class="zz" style="animation-delay:-1.1s" x="44" y="-30" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#fff6dc">z</text><text class="zz" style="animation-delay:-2.2s" x="38" y="-26" font-family="Nunito,sans-serif" font-weight="800" font-size="8" fill="#fff6dc">z</text>
  </g></g>`);
  X.push(`<rect width="400" height="560" fill="url(#rVig)" pointer-events="none"/>`);
  return [B.join(""), X.join("")];
}
