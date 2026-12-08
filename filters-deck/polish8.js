/* Round three, part two: the art-history page repainted, frames taken off Stitched, Albumen and Stained Glass,
   Blackout on a real poem, and three new modern cards (Binary, Glitch, painted Neon). */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const jit = (c, amt, r) => { const [R, G, B] = hex(c), d = (r() - .5) * amt; return `rgb(${clamp(R + d, 0, 255) | 0},${clamp(G + d, 0, 255) | 0},${clamp(B + d, 0, 255) | 0})`; };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);
const replace = (oldId, id, draw) => { const c = FC.CARDS.find(c => c.id === oldId); if (c) { c.id = id; c.draw = draw; } else FC.CARDS.push({ id, draw }); };
const offscreen = (S) => { const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S); return [c, o, px]; };
const blitRaw = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };

/* ---------- Gold Leaf: Klimt. Leaf sheets with seams and cracks, a tooled sun of spirals, a robe of black-and-white rectangles, a meadow of round flowers. ---------- */
set('goldleaf', (g) => {
  const r = mulberry(431), far = P.ridge({ base: 150, depth: 58, power: 1, rough: 6, seed: 433 }), near = P.ridge({ base: 196, depth: 84, power: 1.5, rough: 4, seed: 435 });
  for (let y = 0; y < 300; y += 25) for (let x = -(y / 25 % 2) * 12; x < 300; x += 25) { g.fillStyle = jit(['#d4ac48', '#c99f3a', '#dcb758', '#c3973a'][Math.floor(r() * 4)], 14, r); g.fillRect(x, y, 25.5, 25.5); g.fillStyle = 'rgba(255,240,180,.25)'; g.fillRect(x, y, 25, 3); g.strokeStyle = 'rgba(120,80,20,.35)'; g.lineWidth = .6; g.strokeRect(x, y, 25, 25); }
  for (let i = 0; i < 30; i++) { let x = r() * 300, y = r() * 160; g.strokeStyle = 'rgba(110,60,20,.45)'; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - .5) * 10; y += r() * 6; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 12; i++) { g.fillStyle = '#9a4a2a'; poly(g, jitter(circlePts(r() * 300, r() * 150, 1.5 + r() * 2.5, 7), i, 1, 3)); g.fill(); }
  g.strokeStyle = 'rgba(110,70,20,.55)'; g.lineWidth = .7; for (let ring = 50; ring < 150; ring += 16) for (let a = 0; a < TAU; a += 7 / ring) { const x = 150 + Math.cos(a) * ring, y = 112 + Math.sin(a) * ring * .9; if (y < far(x) - 4) { circ(g, x, y, 1.6); g.stroke(); } }
  g.fillStyle = '#f0cf6a'; circ(g, 150, 112, 38); g.fill();
  const spiral = (cx, cy, R, turns, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let t = 0; t <= turns * TAU; t += .15) { const rr = R * t / (turns * TAU); g.lineTo(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr); } g.stroke(); };
  spiral(150, 112, 16, 3, '#8a5a14', 1.4); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; spiral(150 + Math.cos(a) * 27, 112 + Math.sin(a) * 27, 7, 2, '#8a5a14', 1); }
  for (let k = 0; k < 36; k++) { const a = k / 36 * TAU; g.fillStyle = k % 2 ? '#1b1b1b' : '#f6f0e2'; g.save(); g.translate(150 + Math.cos(a) * 42, 112 + Math.sin(a) * 42); g.rotate(a); g.fillRect(-2.5, -3, 5, 6); g.restore(); }
  g.fillStyle = '#1b1b1b'; poly(g, P.under(far)); g.fill();
  P.clip(g, P.under(far), () => { for (let i = 0; i < 90; i++) { const x = r() * 300, y = far(x) + r() * 60, w = 4 + r() * 8, h = 10 + r() * 18; g.fillStyle = r() < .6 ? '#f2ede2' : '#9b9a96'; g.fillRect(x, y, w, h); g.fillStyle = '#1b1b1b'; g.fillRect(x + w * .3, y + 2, w * .4, h - 4); }
    for (let i = 0; i < 80; i++) { g.fillStyle = '#d4ac48'; circ(g, r() * 300, 140 + r() * 120, 1.5 + r() * 2); g.fill(); } });
  g.fillStyle = '#2f4a3a'; poly(g, P.under(near)); g.fill();
  P.clip(g, P.under(near), () => { const cols = ['#c8413a', '#e9879a', '#f2ede2', '#3f6fa8', '#f0c84a', '#8a5aa8']; for (let i = 0; i < 260; i++) { const x = r() * 300, y = near(x) + r() * 130, s = 2 + r() * 5 * (y / 300); const c = cols[Math.floor(r() * cols.length)];
      g.fillStyle = c; circ(g, x, y, s); g.fill(); g.fillStyle = c === '#f0c84a' ? '#c8413a' : '#f0c84a'; circ(g, x, y, s * .4); g.fill(); if (s > 4) { g.strokeStyle = '#f2ede2'; g.lineWidth = .5; circ(g, x, y, s * .7); g.stroke(); } } });
  g.strokeStyle = '#d4ac48'; g.lineWidth = 1.4; strokeLine(g, P.line(far)); strokeLine(g, P.line(near));
  grain(g, .08);
});

/* ---------- Illuminated: a Book of Kells page. Braided border with over-under crossings, triskele roundels, lapis sky, red-dot outlines. ---------- */
set('illuminated', (g) => {
  const r = mulberry(441); g.fillStyle = '#ecdcb8'; g.fillRect(0, 0, SZ, SZ);
  const B = 30, far = P.ridge({ base: 150, depth: 55, power: 1, rough: 4, seed: 443 }), near = P.ridge({ base: 196, depth: 70, power: 1.4, rough: 3, seed: 445 });
  const inner = rectPts(B, B, 300 - B, 300 - B);
  P.clip(g, inner, () => {
    g.fillStyle = '#2f4c8a'; g.fillRect(0, 0, 300, 300);
    g.fillStyle = '#e2b64a'; for (let i = 0; i < 22; i++) { const x = B + 10 + r() * 220, y = B + 8 + r() * 90; if (Math.hypot(x - 150, y - 108) < 40) continue; [[0, 0], [3, 0], [1.5, -2.6]].forEach(([dx, dy]) => { circ(g, x + dx, y + dy, 1.1); g.fill(); }); }
    g.fillStyle = '#b8432f'; poly(g, P.under(far)); g.fill(); g.fillStyle = '#3f7a4e'; poly(g, P.under(near)); g.fill();
    P.clip(g, P.under(far), () => { g.strokeStyle = '#e2b64a'; g.lineWidth = 1.4; for (let x = B; x < 300 - B; x += 12) { const y = far(x) + 10; if (y > near(x) - 6) continue; g.beginPath(); g.moveTo(x, y + 6); g.lineTo(x, y); g.lineTo(x + 6, y); g.lineTo(x + 6, y + 3); g.lineTo(x + 3, y + 3); g.stroke(); } });
    P.clip(g, P.under(near), () => { g.strokeStyle = '#e2b64a'; g.lineWidth = 1; for (let i = 0; i < 26; i++) { const x = B + r() * 240, y = near(x) + 12 + r() * 50; g.beginPath(); for (let t = 0; t < 4 * PI; t += .3) g.lineTo(x + Math.cos(t) * t * .55, y + Math.sin(t) * t * .55); g.stroke(); } });
    g.strokeStyle = '#1b1612'; g.lineWidth = 1.6; strokeLine(g, P.line(far)); strokeLine(g, P.line(near));
    g.fillStyle = '#c8402e'; [far, near].forEach(f => { for (let x = B + 4; x < 300 - B; x += 5) { circ(g, x, f(x) - 3.5, 1); g.fill(); } });
  });
  const triskele = (cx, cy, R, cols) => { g.fillStyle = cols[0]; circ(g, cx, cy, R); g.fill(); g.strokeStyle = '#1b1612'; g.lineWidth = 1.4; g.stroke();
    for (let k = 0; k < 3; k++) { const a0 = k / 3 * TAU; g.strokeStyle = cols[1 + (k % 2)]; g.lineWidth = R * .12; g.beginPath(); for (let t = 0; t < 2.4 * PI; t += .12) { const rr = R * .85 * (1 - t / (2.6 * PI)); g.lineTo(cx + Math.cos(a0 + t) * rr, cy + Math.sin(a0 + t) * rr); } g.stroke(); }
    g.fillStyle = '#c8402e'; for (let a = 0; a < TAU; a += .26) { circ(g, cx + Math.cos(a) * (R + 4), cy + Math.sin(a) * (R + 4), 1.1); g.fill(); } };
  triskele(150, 108, 26, ['#e2b64a', '#b8432f', '#3f7a4e']);
  // braided border
  g.fillStyle = '#1b1612'; [[0, 0, 300, B], [0, 300 - B, 300, B], [0, 0, B, 300], [300 - B, 0, B, 300]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
  const braid = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, A = 8, per = 24;
    const pt = (s, k) => { const o = A * Math.sin(s / per * TAU + k * PI); return [x0 + ux * s + nx * o, y0 + uy * s + ny * o]; };
    const seg = (k, s0, s1) => { const pts = []; for (let s = s0; s <= s1; s += 1.5) pts.push(pt(s, k)); g.strokeStyle = '#1b1612'; g.lineWidth = 6.5; strokeLine(g, pts); g.strokeStyle = k ? '#e2b64a' : '#c8a04a'; g.lineWidth = 4; strokeLine(g, pts); };
    seg(0, 0, L); seg(1, 0, L); for (let s = per / 2, i = 0; s < L; s += per / 2, i++) seg(i % 2, Math.max(0, s - 5), Math.min(L, s + 5)); };
  g.lineCap = 'butt'; braid(B, B / 2, 300 - B, B / 2); braid(B, 300 - B / 2, 300 - B, 300 - B / 2); braid(B / 2, B, B / 2, 300 - B); braid(300 - B / 2, B, 300 - B / 2, 300 - B);
  [[B / 2, B / 2], [300 - B / 2, B / 2], [B / 2, 300 - B / 2], [300 - B / 2, 300 - B / 2]].forEach(([x, y]) => triskele(x, y, 11, ['#3f7a4e', '#e2b64a', '#b8432f']));
  g.strokeStyle = '#c8402e'; g.lineWidth = 1; g.strokeRect(B - 2, B - 2, 300 - 2 * B + 4, 300 - 2 * B + 4);
  grain(g, .12);
});

/* ---------- Tomb Painting: the akhet. The hieroglyph for horizon is literally a sun between two hills. Starred ceiling above, a garden pond below. ---------- */
set('tomb', (g) => {
  const r = mulberry(451), ink = '#2b1f17'; g.fillStyle = '#e6d3ac'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#26406e'; g.fillRect(0, 0, 300, 58); g.fillStyle = '#e9c24a';
  const star = (x, y, s) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - PI / 2, rr = k % 2 ? s * .4 : s; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); };
  for (let y = 12; y < 54; y += 15) for (let x = 12 + (y / 15 % 2) * 9; x < 300; x += 18) star(x, y, 4.2);
  const band = (y) => { ['#c8442c', '#e6d3ac', '#3f7a5a', '#e6d3ac', '#2f5f8a', '#e6d3ac'].forEach((c, i) => { g.fillStyle = c; for (let x = i * 6; x < 300; x += 36) g.fillRect(x, y, 5, 8); }); g.fillStyle = ink; g.fillRect(0, y - 1, 300, 1); g.fillRect(0, y + 8, 300, 1); };
  band(58);
  const hill = (cx) => { g.beginPath(); g.moveTo(cx - 64, 190); g.bezierCurveTo(cx - 64, 120, cx - 20, 98, cx, 98); g.bezierCurveTo(cx + 20, 98, cx + 64, 120, cx + 64, 190); g.closePath(); };
  g.fillStyle = '#c8442c'; circ(g, 150, 124, 27); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = '#e9c24a'; g.lineWidth = 3; circ(g, 150, 124, 32); g.stroke();
  [94, 206].forEach(cx => { hill(cx); g.fillStyle = '#c9923f'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke(); g.save(); hill(cx); g.clip(); g.fillStyle = '#a4562c'; for (let i = 0; i < 70; i++) { circ(g, cx - 60 + r() * 120, 104 + r() * 86, 1.4); g.fill(); } g.restore(); });
  g.fillStyle = ink; g.fillRect(20, 190, 260, 2);
  g.fillStyle = '#3f7fae'; g.fillRect(64, 204, 172, 66); g.strokeStyle = ink; g.lineWidth = 1.5; g.strokeRect(64, 204, 172, 66);
  g.strokeStyle = '#1f4f7a'; g.lineWidth = 1.1; for (let y = 212; y < 268; y += 8) { g.beginPath(); for (let x = 66; x <= 234; x += 6) g.lineTo(x, y + ((x - 66) / 6 % 2 ? 3 : 0)); g.stroke(); }
  const fish = (x, y, d) => { g.save(); g.translate(x, y); g.scale(d, 1); g.fillStyle = '#9aa6a0'; g.beginPath(); g.ellipse(0, 0, 10, 5, 0, 0, TAU); g.fill(); g.strokeStyle = ink; g.lineWidth = .8; g.stroke(); g.beginPath(); g.moveTo(-9, 0); g.lineTo(-15, -4); g.lineTo(-15, 4); g.closePath(); g.fill(); g.stroke(); g.fillStyle = ink; circ(g, 6, -1, .9); g.fill(); g.restore(); };
  fish(110, 226, 1); fish(186, 250, -1); fish(150, 238, 1);
  const lotus = (x, y) => { g.strokeStyle = '#2f6f4a'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 12); g.stroke(); g.fillStyle = '#6fa0d0'; g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x - 5, y - 8); g.lineTo(x, y - 4); g.lineTo(x + 5, y - 8); g.closePath(); g.fill(); g.strokeStyle = ink; g.lineWidth = .6; g.stroke(); };
  [80, 128, 172, 218].forEach(x => lotus(x, 214));
  const tree = (x, y) => { g.fillStyle = '#6b4a2a'; g.fillRect(x - 1.5, y - 20, 3, 22); g.fillStyle = '#3f7a5a'; g.beginPath(); g.ellipse(x, y - 30, 12, 16, 0, 0, TAU); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke(); g.fillStyle = '#c8442c'; for (let k = 0; k < 6; k++) { circ(g, x + (r() - .5) * 14, y - 30 + (r() - .5) * 20, 1.4); g.fill(); } };
  [[34, 236], [34, 278], [266, 236], [266, 278]].forEach(([x, y]) => tree(x, y));
  band(282);
  for (let i = 0; i < 12; i++) { let x = r() * 300, y = r() * 300; g.strokeStyle = 'rgba(90,60,30,.35)'; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 18; y += (r() - .5) * 18; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(214,196,160,.9)'; poly(g, jitter(circlePts(r() * 300, r() * 300, 3 + r() * 7, 10), i + 5, 3, 4)); g.fill(); }
  grain(g, .1);
});

/* ---------- Fresco: a Pompeian landscape painted straight onto cinnabar plaster. Quick earth-green hills, white highlights flicked on, a tiny shrine, cracks and losses. ---------- */
set('fresco', (g) => {
  const r = mulberry(461); g.fillStyle = '#a8352a'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < .5 ? '80,20,15' : '200,90,70'},${(r() * .12).toFixed(3)})`; circ(g, r() * 300, r() * 300, 2 + r() * 8); g.fill(); }
  const far = P.ridge({ base: 150, depth: 56, power: 1, rough: 12, seed: 463 }), near = P.ridge({ base: 192, depth: 82, power: 1.5, rough: 8, seed: 465 });
  g.fillStyle = 'rgba(232,200,122,.92)'; poly(g, jitter(circlePts(150, 114, 26, 24), 5, 2, 6)); g.fill(); g.fillStyle = 'rgba(250,230,170,.7)'; circ(g, 146, 110, 12); g.fill();
  g.lineCap = 'round';
  const paint = (f, cols, n, bot) => P.clip(g, P.under(f), () => { g.fillStyle = cols[0]; poly(g, P.under(f)); g.globalAlpha = .9; g.fill(); g.globalAlpha = 1; for (let i = 0; i < n; i++) { const x = r() * 320 - 10, y = f(x) + r() * bot, a = slope(f, x) + (r() - .5) * .6; g.strokeStyle = cols[1 + Math.floor(r() * (cols.length - 1))]; g.globalAlpha = .5 + r() * .4; g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (8 + r() * 12), y + Math.sin(a) * (8 + r() * 12)); g.stroke(); } g.globalAlpha = 1; });
  paint(far, ['#8f9a62', '#a3a56a', '#7a8754', '#c0b07a'], 400, 60); paint(near, ['#4f6040', '#5c6e48', '#3c4c34', '#7a7a4a'], 500, 120);
  g.strokeStyle = 'rgba(245,236,210,.85)'; g.lineWidth = 1.4; for (let x = 20; x < 290; x += 7 + r() * 9) { const y = far(x) + 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + slope(far, x) * 5 + 1); g.stroke(); }
  g.fillStyle = '#e9dcc0'; g.fillRect(206, near(214) - 26, 18, 14); g.fillStyle = '#c9b48a'; g.beginPath(); g.moveTo(203, near(214) - 26); g.lineTo(215, near(214) - 34); g.lineTo(227, near(214) - 26); g.fill(); g.fillStyle = 'rgba(40,30,20,.6)'; g.fillRect(211, near(214) - 22, 2, 10); g.fillRect(217, near(214) - 22, 2, 10);
  for (let k = 0; k < 2; k++) { const x = 70 + k * 16, y = near(x) - 4; g.strokeStyle = '#2f2a20'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x + 1, y - 14); g.stroke(); for (let i = 0; i < 18; i++) { g.fillStyle = r() < .5 ? '#2f3f2a' : '#5a6a40'; circ(g, x + (r() - .5) * 12, y - 16 + (r() - .5) * 12, 2 + r() * 2); g.fill(); } }
  g.fillStyle = 'rgba(30,20,15,.7)'; [[120, 236], [126, 238]].forEach(([x, y]) => { g.fillRect(x, y - 6, 1.6, 6); circ(g, x + .8, y - 7.5, 1.3); g.fill(); });
  for (let i = 0; i < 9; i++) { let x = r() * 300, y = r() * 300; g.strokeStyle = 'rgba(50,20,10,.45)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - .5) * 26; y += (r() - .3) * 18; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 6; i++) { const x = r() * 300, y = r() < .5 ? r() * 60 : 240 + r() * 60; g.fillStyle = '#d9c7a6'; poly(g, jitter(circlePts(x, y, 4 + r() * 10, 12), i + 9, 4, 4)); g.fill(); g.fillStyle = 'rgba(160,130,90,.4)'; for (let k = 0; k < 10; k++) { circ(g, x + (r() - .5) * 12, y + (r() - .5) * 12, .8); g.fill(); } }
  grain(g, .14);
});

/* ---------- Blue and White: painted in cobalt on glaze, edge to edge. Layered peaks in graded washes, ruyi clouds, a pine bough, wave crests on the valley floor. ---------- */
set('delft', (g) => {
  const r = mulberry(471), B = a => `rgba(34,58,140,${a})`; g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = rg(g, 90, 70, 10, 260, [[0, 'rgba(255,255,255,.6)'], [1, 'rgba(220,226,235,.3)']]); g.fillRect(0, 0, 300, 300);
  g.strokeStyle = B(.9); g.lineWidth = 1.6; circ(g, 150, 112, 22); g.stroke(); g.fillStyle = B(.12); circ(g, 150, 112, 22); g.fill();
  const ruyi = (x, y, s) => { g.strokeStyle = B(.85); g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 6 * s, PI * .9, PI * 2.1); g.arc(x + 11 * s, y + 2 * s, 5 * s, PI, PI * 2.2); g.arc(x + 20 * s, y + 1 * s, 4 * s, PI, PI * 2.1); g.stroke(); g.beginPath(); g.moveTo(x - 6 * s, y + 1); g.quadraticCurveTo(x + 10 * s, y + 9 * s, x + 26 * s, y + 3 * s); g.stroke(); };
  ruyi(46, 66, 1.2); ruyi(204, 54, 1); ruyi(90, 104, .8);
  const peaks = (base, depth, seed, a, outlineA) => { const f = P.ridge({ base, depth, power: 1.2, rough: 22, freq: .06, seed }); const pts = P.under(f);
    P.clip(g, pts, () => { for (let k = 0; k < 6; k++) { g.fillStyle = lg(g, 0, base, 0, base + depth + 60, [[0, B(a)], [1, B(0)]]); poly(g, pts.map(([x, y]) => [x, y + k * 6])); g.fill(); }
      for (let i = 0; i < 200; i++) { const x = r() * 300, y = f(x) + r() * 14; g.fillStyle = B(.35 + r() * .5); circ(g, x, y, .5 + r() * 1.1); g.fill(); }
      g.strokeStyle = B(.55); g.lineWidth = .7; for (let i = 0; i < 60; i++) { const x = r() * 300, y = f(x) + 4 + r() * 30, s = slope(f, x); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(s + 1.2) * 8, y + Math.sin(s + 1.2) * 8); g.stroke(); } });
    g.strokeStyle = B(outlineA); g.lineWidth = 1.5; strokeLine(g, P.jopen(P.line(f), seed, 1, 5)); return f; };
  peaks(118, 70, 473, .16, .55); peaks(156, 84, 475, .32, .8); const nr = peaks(196, 96, 477, .55, .95);
  P.clip(g, rectPts(0, 250, 300, 300), () => { g.fillStyle = '#f6f3ea'; poly(g, P.under(x => 250 + Math.abs(x - 150) * .12)); g.fill();
    for (let row = 0; row < 4; row++) for (let x = -10 + (row % 2) * 12; x < 310; x += 24) { const y = 262 + row * 11; g.strokeStyle = B(.85); g.lineWidth = 1.2; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x, y + 8, 12 - k * 4, PI, TAU); g.stroke(); } g.fillStyle = B(.85); circ(g, x + 9, y - 1, 1.2); g.fill(); } });
  g.strokeStyle = B(.9); g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-5, 30); g.quadraticCurveTo(40, 22, 74, 40); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.moveTo(40, 30); g.lineTo(56, 18); g.stroke();
  [[30, 32], [58, 24], [74, 42], [50, 18]].forEach(([x, y]) => { for (let k = 0; k < 14; k++) { const a = -PI / 2 + (k / 13 - .5) * 2.6; g.strokeStyle = B(.85); g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } });
  g.strokeStyle = 'rgba(120,120,110,.16)'; g.lineWidth = .4; for (let i = 0; i < 40; i++) { let x = r() * 300, y = r() * 300, a = r() * TAU; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { a += (r() - .5) * 1.2; x += Math.cos(a) * 10; y += Math.sin(a) * 10; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Pattern Repeat: a Morris-style textile, mirrored. Each tile: a rosette sun, two acanthus leaves making the V, birds facing in, berries on scrolling vines. ---------- */
set('morris', (g) => {
  g.fillStyle = '#1f2b48'; g.fillRect(0, 0, SZ, SZ);
  const tile = (ox, oy) => { g.save(); g.translate(ox, oy); for (const m of [1, -1]) { g.save(); g.translate(75, 0); g.scale(m, 1); g.translate(-75, 0);
      g.strokeStyle = '#d9c89a'; g.lineWidth = 2; g.beginPath(); g.moveTo(75, 150); g.bezierCurveTo(60, 120, 20, 120, 18, 90); g.bezierCurveTo(16, 60, 40, 52, 50, 64); g.stroke();
      g.fillStyle = '#5f8460'; g.beginPath(); g.moveTo(75, 112); g.bezierCurveTo(56, 108, 26, 92, 10, 64); g.bezierCurveTo(30, 72, 44, 70, 54, 84); g.bezierCurveTo(56, 74, 64, 72, 70, 76); g.bezierCurveTo(66, 88, 70, 100, 75, 112); g.fill(); g.strokeStyle = '#d9c89a'; g.lineWidth = .9; g.stroke();
      g.strokeStyle = '#2f4f3a'; g.lineWidth = .8; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(70 - k * 9, 104 - k * 6); g.lineTo(62 - k * 9, 94 - k * 6); g.stroke(); }
      g.fillStyle = '#c8452f'; [[50, 64], [44, 58], [54, 58]].forEach(([x, y]) => { circ(g, x, y, 3.2); g.fill(); }); g.fillStyle = '#f0d9a0'; [[50, 64], [44, 58], [54, 58]].forEach(([x, y]) => { circ(g, x - 1, y - 1, .8); g.fill(); });
      g.save(); g.translate(30, 34); g.fillStyle = '#8fa6c8'; g.beginPath(); g.ellipse(0, 0, 11, 6, -.3, 0, TAU); g.fill(); g.fillStyle = '#d9c89a'; g.beginPath(); g.ellipse(-2, 2, 6, 3, -.2, 0, TAU); g.fill();
      g.fillStyle = '#8fa6c8'; circ(g, 10, -4, 4.4); g.fill(); g.fillStyle = '#e0b04a'; g.beginPath(); g.moveTo(14, -4); g.lineTo(19, -3); g.lineTo(14, -2); g.fill(); g.fillStyle = '#1f2b48'; circ(g, 11, -5, .9); g.fill();
      g.fillStyle = '#6f86ac'; g.beginPath(); g.moveTo(-10, 0); g.lineTo(-20, 4); g.lineTo(-16, -2); g.fill(); g.restore();
      for (let k = 0; k < 5; k++) { g.fillStyle = '#7fa070'; g.save(); g.translate(18 + k * 3, 90 - k * 7); g.rotate(-.6 + k * .2); g.beginPath(); g.ellipse(-4, 0, 5, 2, 0, 0, TAU); g.fill(); g.restore(); }
      g.restore(); }
    g.fillStyle = '#c8452f'; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; g.beginPath(); g.ellipse(75 + Math.cos(a) * 12, 56 + Math.sin(a) * 12, 7, 4, a, 0, TAU); g.fill(); }
    g.fillStyle = '#e0b04a'; circ(g, 75, 56, 10); g.fill(); g.strokeStyle = '#1f2b48'; g.lineWidth = .8; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; g.beginPath(); g.moveTo(75, 56); g.lineTo(75 + Math.cos(a) * 9, 56 + Math.sin(a) * 9); g.stroke(); }
    g.restore(); };
  for (let row = -1; row < 3; row++) for (let col = -1; col < 3; col++) tile(col * 150 + (row % 2 ? 75 : 0), row * 150);
  grain(g, .12);
});

/* ---------- Art Nouveau: Mucha. A great halo for a sun, its rays turned into whiplash curls like hair, hills in flowing outlined bands, poppies in front. ---------- */
set('nouveau', (g) => {
  const r = mulberry(481), ink = '#4a3524'; g.fillStyle = '#efe0c2'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#e8c9a0'; circ(g, 150, 124, 104); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
  [92, 84, 64].forEach((rad, i) => { g.strokeStyle = i === 1 ? '#c9a24a' : ink; g.lineWidth = i === 1 ? 6 : 1.2; circ(g, 150, 124, rad); g.stroke(); });
  g.fillStyle = '#efe0c2'; for (let a = 0; a < TAU; a += TAU / 32) { circ(g, 150 + Math.cos(a) * 84, 124 + Math.sin(a) * 84, 1.4); g.fill(); }
  g.fillStyle = '#f1e7d2'; circ(g, 150, 124, 64); g.fill();
  for (let k = 0; k < 14; k++) { const a = -PI + k / 13 * PI, x0 = 150 + Math.cos(a) * 34, y0 = 124 + Math.sin(a) * 34, side = Math.cos(a) < 0 ? -1 : 1; g.strokeStyle = k % 2 ? '#c98a4a' : '#a86a3a'; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0); const x1 = 150 + Math.cos(a) * 90, y1 = 124 + Math.sin(a) * 90; g.bezierCurveTo(x0 + Math.cos(a) * 30 + side * 14, y0 + Math.sin(a) * 30, x1 - side * 18, y1 + 10, x1, y1); g.bezierCurveTo(x1 + side * 8, y1 - 6, x1 + side * 2, y1 - 14, x1 - side * 5, y1 - 8); g.stroke(); }
  g.fillStyle = '#e07a44'; circ(g, 150, 124, 32); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
  const bands = [[150, 62, 1, '#b9a36a'], [176, 82, 1.3, '#8f9a66'], [206, 92, 1.7, '#6f805a'], [236, 90, 2.4, '#4f6048']];
  bands.forEach(([b, d, p, c], i) => { const f = x => b + d * Math.max(0, 1 - Math.abs(x - 150) / 150) ** p + Math.sin(x * .03 + i) * 4; g.fillStyle = c; poly(g, P.under(f)); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; strokeLine(g, P.line(f));
    g.strokeStyle = 'rgba(74,53,36,.35)'; g.lineWidth = .7; strokeLine(g, P.line(x => f(x) + 5)); });
  const poppy = (x, y, s) => { g.strokeStyle = '#4f6048'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, 300); g.bezierCurveTo(x - 10 * s, 280, x + 12 * s, y + 30, x, y); g.stroke();
    g.fillStyle = '#c8452f'; for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + .4; g.beginPath(); g.ellipse(x + Math.cos(a) * 6 * s, y + Math.sin(a) * 5 * s, 8 * s, 6 * s, a, 0, TAU); g.fill(); } g.strokeStyle = ink; g.lineWidth = 1; circ(g, x, y, 11 * s); g.stroke(); g.fillStyle = '#2b2018'; circ(g, x, y, 3 * s); g.fill(); };
  poppy(36, 238, 1); poppy(64, 262, .8); poppy(264, 244, 1); poppy(238, 268, .75);
  grain(g, .1);
});

/* ---------- Art Deco: a Cassandre poster. Airbrushed facets, a stepped sunburst rising in the notch, speed lines racing to the vanishing point. ---------- */
set('deco', (g) => {
  g.fillStyle = lg(g, 0, 0, 0, 200, [[0, '#0f1a22'], [1, '#1f4a50']]); g.fillRect(0, 0, SZ, SZ);
  const sx = 150, sy = 172;
  for (let k = 0; k < 17; k++) { const a0 = PI + k / 17 * PI, a1 = PI + (k + 1) / 17 * PI; g.fillStyle = k % 2 ? 'rgba(214,178,94,.0)' : lg(g, sx, sy, sx + Math.cos((a0 + a1) / 2) * 220, sy + Math.sin((a0 + a1) / 2) * 220, [[0, 'rgba(234,204,120,.9)'], [1, 'rgba(214,178,94,0)']]); g.beginPath(); g.moveTo(sx, sy); g.arc(sx, sy, 240, a0, a1); g.closePath(); g.fill(); }
  [58, 46, 34].forEach((rad, i) => { g.fillStyle = ['#d6b25e', '#e8c878', '#f6e2a8'][i]; g.beginPath(); g.arc(sx, sy, rad, PI, TAU); g.fill(); });
  const facet = (pts, c0, c1) => { const ys = pts.map(p => p[1]); g.fillStyle = lg(g, 0, Math.min(...ys), 0, Math.max(...ys), [[0, c0], [1, c1]]); poly(g, pts); g.fill(); };
  facet([[0, 70], [70, 120], [150, 172], [0, 172]], '#3f7a72', '#173a3e'); facet([[0, 70], [70, 120], [0, 150]], '#6fa89a', '#2f6060');
  facet([[300, 60], [232, 112], [150, 172], [300, 172]], '#2f6660', '#102a2e'); facet([[300, 60], [232, 112], [300, 140]], '#5f968a', '#244e50');
  facet([[0, 172], [300, 172], [300, 300], [0, 300]], '#16353a', '#0b1a1e');
  g.strokeStyle = 'rgba(214,178,94,.85)'; g.lineWidth = 1; for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(sx, 172); g.lineTo(sx + k * 30, 300); g.stroke(); }
  for (let y = 180, d = 4; y < 300; y += d, d *= 1.32) { g.strokeStyle = 'rgba(214,178,94,.5)'; g.beginPath(); g.moveTo(0, y); g.lineTo(300, y); g.stroke(); }
  g.fillStyle = '#d6b25e'; g.fillRect(0, 171, 300, 1.6);
  g.strokeStyle = '#d6b25e'; g.lineWidth = 1.6; strokeLine(g, [[0, 70], [70, 120], [150, 172], [232, 112], [300, 60]]);
  grain(g, .1);
});

/* ---------- Charcoal handled in polish7. ---------- */

/* ---------- Stitched: no hoop. Linen edge to edge, satin-stitched sun, long-and-short stitch slopes, french-knot flowers, running-stitch clouds. ---------- */
set('stitched', (g) => {
  const r = mulberry(171); g.fillStyle = '#ece3cf'; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = 'rgba(150,130,95,.18)'; g.lineWidth = .5; for (let i = 0; i < SZ; i += 1.8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + (r() - .5), SZ); g.moveTo(0, i); g.lineTo(SZ, i + (r() - .5)); g.stroke(); }
  const stitch = (x0, y0, x1, y1, col, w) => { g.strokeStyle = 'rgba(60,40,20,.25)'; g.lineWidth = w + .8; g.beginPath(); g.moveTo(x0, y0 + .6); g.lineTo(x1, y1 + .6); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = w * .35; g.beginPath(); g.moveTo(x0, y0 - w * .2); g.lineTo(x1, y1 - w * .2); g.stroke(); };
  g.lineCap = 'round';
  const far = P.ridge({ base: 148, depth: 58, power: 1, rough: 8, seed: 171 }), mid = P.ridge({ base: 176, depth: 72, power: 1.3, rough: 6, seed: 173 }), near = P.ridge({ base: 210, depth: 86, power: 1.8, rough: 4, seed: 175 });
  for (let y = 90; y <= 146; y += 2.4) { const hw = Math.sqrt(Math.max(0, 28 * 28 - (y - 118) ** 2)); if (hw > 1) stitch(150 - hw, y, 150 + hw, y, jit('#e0a83c', 18, r), 2.4); }
  const longShort = (top, bot, cols, ang) => { for (let x = -6; x < 306; x += 3) { const t0 = top(x), t1 = bot ? bot(x) : 306; let y = t0 + 1; let k = 0; while (y < t1) { const L = (k % 2 ? 7 : 11) + r() * 3, a = slope(top, x) * .5 + ang * (x < 150 ? 1 : -1); const y2 = Math.min(t1, y + L); stitch(x, y, x + Math.sin(a) * (y2 - y), y2, jit(cols[k % cols.length], 16, r), 2.2); y = y2 + .3; k++; } } };
  longShort(far, mid, ['#b5b27a', '#a6a66a', '#c2bc86'], .25); longShort(mid, near, ['#7f9658', '#6f8a52', '#89a062'], .3); longShort(near, null, ['#3f5f42', '#4a6a46', '#355238'], .35);
  [far, mid, near].forEach((f, i) => { const col = ['#6f6a3a', '#3f5530', '#203424'][i]; for (let x = -6; x < 306; x += 5) stitch(x, f(x), x + 5, f(x + 5), col, 1.6); });
  for (let i = 0; i < 26; i++) { const x = r() * 300, y = near(x) + 14 + r() * 60; const c = r() < .5 ? '#c8452f' : r() < .5 ? '#f0d9a0' : '#8fa6c8'; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; g.fillStyle = 'rgba(60,40,20,.3)'; circ(g, x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2 + .5, 1.6); g.fill(); g.fillStyle = c; circ(g, x + Math.cos(a) * 2.2, y + Math.sin(a) * 2.2, 1.5); g.fill(); } g.fillStyle = '#e0a83c'; circ(g, x, y, 1.3); g.fill(); }
  // clouds: white satin stitch in long-and-short rows, a grey-blue underside, a split-stitch outline over the puffs
  [[62, 66, 1.15], [226, 50, 1], [128, 36, .72]].forEach(([cx, by, sc], ci) => { const puffs = [[-22, -5, 9], [-9, -11, 12], [7, -15, 14], [22, -8, 10], [33, -4, 7]].map(([dx, dy, q]) => [cx + dx * sc, by + dy * sc, q * sc]);
    for (let y = by - 30 * sc, row = 0; y <= by; y += 2.1, row++) { const iv = puffs.filter(([, py, q]) => Math.abs(y - py) < q).map(([px, py, q]) => { const hw = Math.sqrt(q * q - (y - py) ** 2); return [px - hw, px + hw]; }).sort((a, b) => a[0] - b[0]); const mg = []; iv.forEach(v => { const l = mg[mg.length - 1]; if (l && v[0] <= l[1] + 1) l[1] = Math.max(l[1], v[1]); else mg.push([...v]); });
      mg.forEach(([a, b]) => { let x = a; const under = by - y < 4.4 * sc; let k = row; while (x < b - .5) { const L = Math.min(b - x, (k % 2 ? 9 : 14) + r() * 4); stitch(x, y, x + L, y, jit(under ? '#b9c6d6' : (by - y < 9 * sc ? '#e9eef2' : '#fbf9f3'), 8, r), 2.1); x += L + .2; k++; } }); }
    puffs.forEach(([px, py, q]) => { let prev = null; for (let a = PI; a <= TAU + .001; a += 3.2 / q) { const x = px + Math.cos(a) * (q + .6), y = py + Math.sin(a) * (q + .6); const hid = y > by || puffs.some(([ox, oy, oq]) => (ox !== px || oy !== py) && Math.hypot(x - ox, y - oy) < oq - .2); if (!hid && prev) stitch(prev[0], prev[1], x, y, '#8fa3bd', 1.2); prev = hid ? null : [x, y]; } });
    const x0 = Math.min(...puffs.map(([px, py, q]) => px - Math.sqrt(Math.max(0, q * q - (by - py) ** 2)))), x1 = Math.max(...puffs.map(([px, py, q]) => px + Math.sqrt(Math.max(0, q * q - (by - py) ** 2)))); for (let x = x0; x < x1 - 1; x += 4.6) stitch(x, by + 1.6, Math.min(x1, x + 4), by + 1.6, '#8fa3bd', 1.2); });
});

/* ---------- Albumen: no mount. An 1860s albumen print edge to edge: blank overexposed sky, aerial haze, warm sepia, faded corners and foxing. ---------- */
set('albumen', (g) => {
  const r = mulberry(191), far = P.ridge({ base: 150, depth: 58, power: 1, rough: 12, seed: 193 }), mid = P.ridge({ base: 182, depth: 74, power: 1.3, rough: 9, seed: 195 }), near = P.ridge({ base: 214, depth: 86, power: 1.8, rough: 6, seed: 197 });
  const n = P.noise1(199), stops = ['#2e1a0e', '#6e4526', '#b98a58', '#ecd8b4', '#f6ecd6'].map(hex);
  const ramp = v => { const t = clamp(v) * 4, i = Math.min(3, Math.floor(t)), f = t - i; return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f); };
  const W = 300, img = pixels(W, (x, y) => { let v = .97 - (y < 140 ? 0 : .04); if (Math.hypot(x - 150, y - 118) < 22) v = 1;
    if (y > far(x)) v = .7 + (n(x * .07 + y * .02) - .5) * .08; if (y > mid(x)) v = .5 + (n(x * .09 + y * .05 + 3) - .5) * .14 - (y - mid(x)) / 900; if (y > near(x)) v = .24 + (n(x * .12 + y * .08 + 7) - .5) * .18;
    const e = Math.max(Math.abs(x - 150), Math.abs(y - 150)) / 150; v = v + clamp((e - .75) * 1.6) * (1 - v) * .8; return ramp(v + (r() - .5) * .04); });
  g.drawImage(img, 0, 0, 300, 300);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(150,90,40,${(.1 + r() * .2).toFixed(2)})`; circ(g, r() * 300, r() * 300, .8 + r() * 2.4); g.fill(); }
  g.strokeStyle = 'rgba(255,250,235,.35)'; g.lineWidth = .5; for (let i = 0; i < 6; i++) { let x = r() * 300, y = r() * 300, a = r() * TAU; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { a += (r() - .5) * .8; x += Math.cos(a) * 8; y += Math.sin(a) * 8; g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = 'rgba(40,25,15,.75)'; g.fillRect(96, near(96) - 9, 1.4, 9); circ(g, 96.7, near(96) - 10.5, 1.4); g.fill();
  grain(g, .1);
});

/* ---------- Stained Glass: no dark wall. Panes edge to edge; the arch only shows as a slightly heavier lead line and deeper blue glass outside it. ---------- */
set('glass', (g) => {
  const r = mulberry(27), lead = '#2a2320';
  const far = P.ridge({ base: 160, depth: 50, power: 1, rough: 6, seed: 271 }), near = P.ridge({ base: 200, depth: 70, power: 1.6, rough: 4, seed: 273 });
  const inArch = (x, y) => { if (x < 30 || x > 270) return false; if (y > 140) return true; const dl = Math.hypot(x - 270, y - 140), dr = Math.hypot(x - 30, y - 140); return dl < 240 && dr < 240; };
  const panes = []; for (let y = -10; y < 310; y += 24) for (let x = -10 + (y / 24 % 2) * 14; x < 310; x += 28) panes.push(jitter(rectPts(x, y, x + 28, y + 24), (x * 7 + y * 3) | 0, 6, 28));
  panes.forEach(p => { const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length; let pal = ['#f2c27a', '#eeb46a', '#f6d496', '#f0a860'];
    if (cy > far(cx)) pal = ['#c9643c', '#b9573a', '#d9784c']; if (cy > near(cx)) pal = ['#5f7f4b', '#4f6f42', '#6e8f56', '#3f6a4a']; if (Math.hypot(cx - 150, cy - 128) < 32) pal = ['#fbe6a2', '#f8dc8a', '#fff2c0']; if (!inArch(cx, cy)) pal = ['#2f4f8a', '#3a5a9a', '#26437a', '#5a3a7a'];
    const c = pal[Math.floor(r() * pal.length)]; g.fillStyle = c; poly(g, p); g.fill(); P.clip(g, p, () => { g.fillStyle = lg(g, cx - 14, cy - 12, cx + 14, cy + 12, [[0, 'rgba(255,255,255,.28)'], [.5, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,.18)']]); g.fillRect(cx - 20, cy - 20, 40, 40);
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = .6; for (let k = 0; k < 4; k++) { const y = cy - 10 + r() * 20; g.beginPath(); g.moveTo(cx - 16, y); g.quadraticCurveTo(cx, y + (r() - .5) * 6, cx + 16, y); g.stroke(); } }); });
  g.strokeStyle = lead; g.lineWidth = 2.4; g.lineJoin = 'round'; panes.forEach(p => { poly(g, p); g.stroke(); });
  g.lineWidth = 3.2; strokeLine(g, P.line(far)); strokeLine(g, P.line(near)); circ(g, 150, 128, 32); g.stroke();
  g.lineWidth = 3.6; g.beginPath(); g.moveTo(30, 310); g.lineTo(30, 140); g.arc(270, 140, 240, PI, PI + .5236); g.arc(30, 140, 240, -.5236, 0); g.lineTo(270, 310); g.stroke();
  g.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,255,255,${(r() * .3).toFixed(2)})`; circ(g, r() * SZ, r() * SZ, 6 + r() * 18); g.fill(); } g.globalCompositeOperation = 'source-over';
});

/* ---------- Blackout: Wordsworth, 1807, set as a printed page. Blue marker over the sky, black over the hills, the sun a highlighter circle. ---------- */
const POEM = window.FC_POEM = "I wandered lonely as a cloud That floats on high o'er vales and hills, When all at once I saw a crowd, A host, of golden daffodils; Beside the lake, beneath the trees, Fluttering and dancing in the breeze. Continuous as the stars that shine And twinkle on the milky way, They stretched in never-ending line Along the margin of a bay: Ten thousand saw I at a glance, Tossing their heads in sprightly dance. The waves beside them danced; but they Out-did the sparkling waves in glee: A poet could not but be gay, In such a jocund company: I gazed and gazed but little thought What wealth the show to me had brought: For oft, when on my couch I lie In vacant or in pensive mood, They flash upon that inward eye Which is the bliss of solitude; And then my heart with pleasure fills, And dances with the daffodils.";
set('blackout', (g, S) => {
  const r = mulberry(131); g.fillStyle = '#f1eadb'; g.fillRect(0, 0, SZ, SZ);
  const words = POEM.split(' '), boxes = []; g.font = '400 12.4px "Cormorant Garamond", Georgia, serif'; g.textBaseline = 'alphabetic'; g.fillStyle = '#2a2622';
  let x = 14, y = 22; const LH = 14.6, sp = g.measureText(' ').width;
  words.forEach((w, i) => { const wd = g.measureText(w).width; if (x + wd > 288) { x = 14; y += LH; } g.fillText(w, x, y); boxes.push([x, y - 10, wd, 13, i]); x += wd + sp; });
  const keep = new Set(); const want = ['a cloud', 'floats on high', "o'er vales and hills,", 'golden', 'the bliss of solitude;'];
  want.forEach(ph => { const p = ph.split(' '); for (let i = 0; i <= words.length - p.length; i++) if (p.every((w, k) => words[i + k] === w)) { p.forEach((_, k) => keep.add(i + k)); break; } });
  const far = P.ridge({ base: 120, depth: 70, power: 1.1, rough: 10, seed: 133 }), near = P.ridge({ base: 186, depth: 80, power: 1.6, rough: 6, seed: 135 });
  const [c, o] = offscreen(S); o.lineCap = 'round';
  for (let yy = 22 - 10; yy < 310; yy += LH) for (let xx = 8; xx < 296; xx += 4) { const cy = yy + 6; const col = Math.hypot(xx - 150, cy - 112) < 30 ? null : cy > near(xx) ? '#141414' : cy > far(xx) ? '#22252b' : '#2c4a86'; if (!col) continue; o.strokeStyle = col; o.globalAlpha = .9 + r() * .1; o.lineWidth = 12.5 + r() * 1.5; o.beginPath(); o.moveTo(xx, cy + (r() - .5)); o.lineTo(xx + 5, cy + (r() - .5)); o.stroke(); }
  o.globalAlpha = 1; o.globalCompositeOperation = 'destination-out'; boxes.forEach(([bx, by, bw, bh, i]) => { if (keep.has(i)) { o.beginPath(); o.roundRect(bx - 2, by - 1.5, bw + 4, bh + 3, 3); o.fill(); } });
  blitRaw(g, c);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(250,214,80,.75)'; poly(g, jitter(circlePts(150, 112, 29, 30), 3, 1.5, 6)); g.fill(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(200,60,40,.85)'; g.lineWidth = 1; boxes.forEach(([bx, by, bw, bh, i]) => { if (keep.has(i) && !keep.has(i - 1)) { let end = i; while (keep.has(end + 1) && boxes[end + 1][1] === by) end++; const x1 = boxes[end][0] + boxes[end][2]; g.beginPath(); g.ellipse((bx + x1) / 2, by + bh / 2, (x1 - bx) / 2 + 5, bh / 2 + 3, (r() - .5) * .05, 0, TAU); g.stroke(); } });
  grain(g, .08);
});

/* ---------- Binary (replaces Matchbox): the valley written in ones and zeros. The stream spells "sky valley" in ASCII, over and over; colour and weight follow the land. ---------- */
replace('matchbox', 'binary', (g) => {
  g.fillStyle = '#f4efe4'; g.fillRect(0, 0, SZ, SZ);
  const bits = [...'sky valley '].map(ch => ch.charCodeAt(0).toString(2).padStart(8, '0')).join('');
  const far = P.ridge({ base: 142, depth: 64, power: 1.1, rough: 8, seed: 491 }), near = P.ridge({ base: 192, depth: 88, power: 1.6, rough: 5, seed: 493 });
  g.textBaseline = 'top'; let i = 0;
  for (let y = 8; y < 292; y += 9.4) for (let x = 9; x < 292; x += 6.2) { const b = bits[i++ % bits.length], d = Math.hypot(x + 3 - 150, y + 4 - 118);
    let col, wt; if (d < 30) { col = b === '1' ? '#e8572e' : '#f2a05a'; wt = 800; } else if (y + 4 > near(x)) { col = b === '1' ? '#22402c' : '#4f6a4a'; wt = 800; } else if (y + 4 > far(x)) { col = b === '1' ? '#6f8a4a' : '#a6b07a'; wt = 500; } else { col = b === '1' ? '#5d7fb5' : '#b9c7dc'; wt = 400; }
    g.font = `${wt} 8.6px "DM Mono", "Courier New", monospace`; g.fillStyle = col; g.fillText(b, x, y); }
});

/* ---------- Glitch (replaces Scratch Card): a clean picture of the valley, datamoshed. Rows torn sideways, channels split, the sun pixel-sorted down the slope. ---------- */
replace('scratch', 'glitch', (g, S) => {
  const [c, o, px] = offscreen(S), r = mulberry(501);
  o.fillStyle = lg(o, 0, 0, 0, 200, [[0, '#4f86c6'], [1, '#f6c79a']]); o.fillRect(0, 0, 300, 300); o.fillStyle = '#fff0c8'; circ(o, 150, 116, 26); o.fill();
  o.fillStyle = '#6aa654'; poly(o, P.under(P.ridge({ base: 146, depth: 64, power: 1.1, rough: 8, seed: 503 }))); o.fill(); o.fillStyle = '#2f6b3f'; poly(o, P.under(P.ridge({ base: 192, depth: 90, power: 1.6, rough: 5, seed: 505 }))); o.fill();
  const id = o.getImageData(0, 0, px, px), d = id.data, out = new Uint8ClampedArray(d), at = (x, y) => (clamp(y, 0, px - 1) * px + clamp(x, 0, px - 1)) * 4;
  // pixel sort: bright runs under the sun fall downward
  for (let x = Math.round(118 * S); x < Math.round(182 * S); x++) { if (r() < .3) continue; const y0 = Math.round(100 * S), y1 = Math.round((150 + r() * 120) * S), col = []; for (let y = y0; y < y1; y++) { const i = at(x, y); col.push([d[i], d[i + 1], d[i + 2]]); } col.sort((a, b) => (b[0] + b[1] + b[2]) - (a[0] + a[1] + a[2])); col.forEach((p, k) => { const i = at(x, y0 + k); out[i] = p[0]; out[i + 1] = p[1]; out[i + 2] = p[2]; }); }
  // torn rows and channel split
  const shift = new Array(px).fill(0); for (let k = 0; k < 14; k++) { const y = Math.floor(r() * px), h = Math.floor((2 + r() * 14) * S), s = Math.round((r() - .5) * 60 * S); for (let j = y; j < Math.min(px, y + h); j++) shift[j] = s; }
  const res = new Uint8ClampedArray(out.length); const cs = Math.round(3 * S);
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const i = (y * px + x) * 4, sx = x - shift[y]; res[i] = out[at(sx + cs, y)]; res[i + 1] = out[at(sx, y) + 1]; res[i + 2] = out[at(sx - cs, y) + 2]; res[i + 3] = 255; }
  // blocky compression smears
  const B = Math.round(10 * S); for (let k = 0; k < 18; k++) { const bx = Math.floor(r() * (px / B)) * B, by = Math.floor(r() * (px / B)) * B, src = at(bx + B / 2, by + B / 2); for (let y = by; y < Math.min(px, by + B); y++) for (let x = bx; x < Math.min(px, bx + B * (1 + Math.floor(r() * 3))); x++) { const i = (y * px + x) * 4; res[i] = (res[i] + out[src]) / 2; res[i + 1] = (res[i + 1] + out[src + 1]) / 2; res[i + 2] = (res[i + 2] + out[src + 2]) / 2; } }
  d.set(res); o.putImageData(id, 0, 0); blitRaw(g, c);
  g.fillStyle = 'rgba(0,0,0,.06)'; for (let y = 0; y < 300; y += 2) g.fillRect(0, y, 300, .7);
});

/* ---------- Neon, painted: no wall. A night painted in soft dark strokes, the tubes glowing so hard the paint around them blooms. ---------- */
set('neon', (g) => {
  const r = mulberry(851); g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#1a1230'], [1, '#2a1426']]); g.fillRect(0, 0, SZ, SZ);
  g.lineCap = 'round'; for (let i = 0; i < 500; i++) { const x = r() * 320 - 10, y = r() * 300; g.strokeStyle = r() < .5 ? 'rgba(60,40,90,.35)' : 'rgba(80,30,60,.3)'; g.lineWidth = 4 + r() * 8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14 + r() * 16, y + (r() - .5) * 6); g.stroke(); }
  const far = P.ridge({ base: 120, depth: 92, power: 1.5, rough: 6, seed: 853 }), near = P.ridge({ base: 170, depth: 100, power: 2.2, rough: 4, seed: 855 });
  const glowPath = (pts, col, closed = false) => { g.save(); g.filter = 'blur(16px)'; g.strokeStyle = col; g.globalAlpha = .55; g.lineWidth = 26; poly(g, pts, closed); g.stroke(); g.filter = 'blur(5px)'; g.globalAlpha = .8; g.lineWidth = 9; poly(g, pts, closed); g.stroke(); g.restore();
    for (let k = 0; k < 3; k++) { g.strokeStyle = k === 2 ? '#fff6ee' : col; g.globalAlpha = k === 2 ? .95 : .7; g.lineWidth = [5, 3.4, 1.4][k]; poly(g, P.jopen(pts, 860 + k, .6, 6), closed); g.stroke(); } g.globalAlpha = 1; };
  glowPath(P.line(far, 10, 290, 4), '#ffb347'); glowPath(P.line(near, 30, 270, 4), '#ff7a3d'); glowPath(circlePts(150, 118, 30, 60), '#ff5c8a', true);
  for (let i = 0; i < 120; i++) { const a = r() * TAU, d = 34 + r() * 30; g.strokeStyle = `rgba(255,120,160,${(r() * .25).toFixed(2)})`; g.lineWidth = 2 + r() * 3; g.beginPath(); const x = 150 + Math.cos(a) * d, y = 118 + Math.sin(a) * d; g.moveTo(x, y); g.lineTo(x + Math.cos(a + PI / 2) * 8, y + Math.sin(a + PI / 2) * 8); g.stroke(); }
  grain(g, .1);
});
})();
