/* Polished cards 1-12. Each style reads "Sky Valley" in its own way: its own composition, not the shared template.
   Loaded after the other card files; replaces their draw functions by id. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const PI = Math.PI, TAU = PI * 2;
const P = window.FCP = window.FCP || {};

/* ---------- shared helpers for the polished cards ---------- */
// smooth 1D value noise
P.noise1 = (seed) => { const r = mulberry(seed), v = Array.from({ length: 64 }, r); return x => { const i = Math.floor(x), f = x - i, a = v[((i % 64) + 64) % 64], b = v[(((i + 1) % 64) + 64) % 64], t = f * f * (3 - 2 * f); return a + (b - a) * t; }; };
// a ridge line: a V-shaped valley profile with its own roughness
P.ridge = ({ base, depth, cx = 150, power = 1, rough = 6, freq = .03, seed = 1, tilt = 0 }) => { const n = P.noise1(seed), n2 = P.noise1(seed + 7);
  return x => { const d = Math.min(1.2, Math.abs(x - cx) / 150); return base + depth * Math.max(0, 1 - d) ** power + (n(x * freq) - .5) * rough + (n2(x * freq * 3.1) - .5) * rough * .35 + tilt * (x - 150) / 150; }; };
// polygon under a ridge function
P.under = (f, bottom = 310, x0 = -10, x1 = 310, step = 3) => { const p = []; for (let x = x0; x <= x1; x += step) p.push([x, f(x)]); p.push([x1, bottom], [x0, bottom]); return p; };
P.line = (f, x0 = -10, x1 = 310, step = 3) => { const p = []; for (let x = x0; x <= x1; x += step) p.push([x, f(x)]); return p; };
P.clip = (g, pts, fn) => { g.save(); poly(g, pts); g.clip(); fn(); g.restore(); };
P.rgba = (h, a) => { const [r, gg, b] = hex(h); return `rgba(${r},${gg},${b},${a})`; };
P.mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((c, i) => Math.round(c + (B[i] - c) * t)).join(',')})`; };
// watercolour-style polygon deformation (recursive midpoint displacement)
P.deform = (pts, depth, amt, r) => { let p = pts; for (let d = 0; d < depth; d++) { const out = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]); out.push(a, [(a[0] + b[0]) / 2 + (r() - .5) * len * amt, (a[1] + b[1]) / 2 + (r() - .5) * len * amt]); } p = out; } return p; };
P.wash = (g, pts, color, r, layers = 18, alpha = .055) => { const base = P.deform(pts, 2, .5, r); for (let i = 0; i < layers; i++) { g.fillStyle = P.rgba(color, alpha); poly(g, P.deform(base, 3, .35, r)); g.fill(); } };
// stochastic riso grain fill: each pixel is inked with probability t (no dot screen)
P.grainFill = (g, S, pts, color, tFn, seed) => { const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const cx = c.getContext('2d'), id = cx.createImageData(px, px), d = id.data, r = mulberry(seed), [R, G, B] = hex(color);
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const t = tFn(x / S, y / S); if (r() < t) { const i = (y * px + x) * 4; d[i] = R; d[i + 1] = G; d[i + 2] = B; d[i + 3] = 255; } }
  cx.putImageData(id, 0, 0); g.save(); poly(g, pts); g.clip(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };
P.jopen = (pts, seed, amp, step = 6) => { const r = mulberry(seed), out = []; for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], m = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / step)); for (let j = 0; j < m; j++) out.push([x1 + (x2 - x1) * j / m + (r() - .5) * amp, y1 + (y2 - y1) * j / m + (r() - .5) * amp]); } out.push(pts[pts.length - 1]); return out; };
const set = (id, draw) => { const c = FC.CARDS.find(c => c.id === id); if (c) c.draw = draw; };
P.set = set;

/* 01 Riso: two inks, a big pink sun dropping into a blue V, a river running out to you. Stochastic grain, no dot screen. */
set('place', (g, S) => {
  const PK = '#ff48b0', BL = '#0078bf', paper = '#f4efe4';
  g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  const far = P.ridge({ base: 150, depth: 70, power: .8, rough: 10, seed: 3 }), mid = P.ridge({ base: 185, depth: 70, power: 1.1, rough: 7, seed: 5 }), near = P.ridge({ base: 215, depth: 85, power: 1.6, rough: 5, seed: 9 });
  P.grainFill(g, S, rectPts(0, 0, 300, 300), PK, (x, y) => clamp(.55 - y / 420), 11);
  g.fillStyle = PK; circ(g, 150, 150, 58); g.fill();
  g.save(); g.translate(2, -1.5); P.grainFill(g, S, P.under(far), BL, () => .38, 12); g.restore();
  g.save(); g.translate(2, -1.5); P.grainFill(g, S, P.under(mid), BL, () => .62, 13); g.restore();
  g.save(); g.translate(2, -1.5); g.fillStyle = BL; poly(g, P.under(near)); g.fill(); g.restore();
  const river = []; for (let y = 205; y <= 305; y += 3) { const t = (y - 205) / 100, w = 2 + t * t * 46, x = 150 + Math.sin(t * 4.2) * 26 * t; river.push([x - w, y]); } for (let y = 305; y >= 205; y -= 3) { const t = (y - 205) / 100, w = 2 + t * t * 46, x = 150 + Math.sin(t * 4.2) * 26 * t; river.push([x + w, y]); }
  g.globalCompositeOperation = 'source-over'; g.save(); g.translate(2, -1.5); g.fillStyle = paper; poly(g, river); g.fill(); g.restore();
  g.globalCompositeOperation = 'multiply'; P.grainFill(g, S, river, PK, () => .35, 14);
  g.globalCompositeOperation = 'source-over'; grain(g, .22);
});

/* 02 Machine Sketch: a quick explainer drawing. Wobbly ink, clay hatching, cross-hatch only in the deepest shade, a dotted path down the valley. */
set('sketch', (g) => {
  const ink = '#2a2824', clay = '#d97757', wash = '#f2d6ca', paper = '#f4f1e8', r = mulberry(22);
  g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = 'rgba(42,40,36,.13)'; for (let y = 8; y < SZ; y += 11) for (let x = 8; x < SZ; x += 11) { circ(g, x, y, .7); g.fill(); }
  const back = P.ridge({ base: 90, depth: 85, power: 1.2, rough: 12, freq: .04, seed: 21 }), front = P.ridge({ base: 175, depth: 95, power: 1.5, rough: 8, seed: 23 });
  const wob = (pts, seed, amp = 1.8) => jitter(pts, seed, amp, 9);
  const hatch = (pts, ang, gap, col, w = 1) => P.clip(g, pts, () => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; const ca = Math.cos(ang), sa = Math.sin(ang); for (let u = -440; u < 440; u += gap) { g.beginPath(); g.moveTo(150 - sa * u - ca * 440 + r() * 1.5, 150 + ca * u - sa * 440); g.lineTo(150 - sa * u + ca * 440, 150 + ca * u + sa * 440 + r() * 1.5); g.stroke(); } });
  g.fillStyle = wash; poly(g, wob(circlePts(150, 112, 34, 40), 1, 3)); g.fill();
  hatch(P.under(back), -.6, 6, clay, 1);
  g.fillStyle = wash; poly(g, wob(P.under(front), 3)); g.fill();
  hatch(P.under(front), .7, 4.6, clay, 1.1); hatch(P.under(P.ridge({ base: 238, depth: 70, power: 2, rough: 4, seed: 29 })), -.7, 4.6, clay, 1.1);
  g.strokeStyle = ink; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
  poly(g, wob(circlePts(150, 112, 30, 36), 5, 2.2)); g.stroke();
  poly(g, P.jopen(P.line(back), 7, 1.8, 9), false); g.stroke(); g.lineWidth = 1.9; poly(g, P.jopen(P.line(front), 9, 1.8, 9), false); g.stroke();
  g.lineWidth = 1.2; g.setLineDash([.1, 6]); g.beginPath(); for (let y = 262; y < 300; y += 2) { const t = (y - 262) / 38; g.lineTo(150 + Math.sin(t * 3) * 18 * t, y); } g.stroke(); g.setLineDash([]);
  g.lineWidth = 1.2; [[62, 58], [76, 50]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 6, y + 2); g.quadraticCurveTo(x - 2, y - 3, x, y); g.quadraticCurveTo(x + 2, y - 3, x + 6, y + 2); g.stroke(); });
});

/* 03 Pencil Bloom: dark brown paper, the light drawn in. A huge low sun blooms out of the notch; ridges are just a few bright pencil lines. */
set('pencil', (g) => {
  g.fillStyle = '#3a281e'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(31); g.lineCap = 'round';
  const ridges = [P.ridge({ base: 150, depth: 60, power: .9, rough: 10, seed: 31 }), P.ridge({ base: 185, depth: 75, power: 1.2, rough: 8, seed: 33 }), P.ridge({ base: 222, depth: 80, power: 1.7, rough: 6, seed: 35 })];
  const sx = 150, sy = 196;
  for (let n = 0; n < 16000; n++) { const a = -PI + r() * PI, d = Math.pow(r(), .6) * 200, x = sx + Math.cos(a) * d, y = sy + Math.sin(a) * d * .82;
    if (y > ridges[0](x)) continue; const t = d / 200; if (r() < t * 1.05) continue;
    g.strokeStyle = t < .25 ? '#f6d27a' : t < .55 ? '#f2b84b' : '#f0806a'; g.globalAlpha = .35 + (1 - t) * .5; g.lineWidth = .7 + r() * .5;
    const l = 3 + r() * 5, aa = a + (r() - .5) * .25; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(aa) * l, y + Math.sin(aa) * l); g.stroke(); }
  ridges.forEach((f, k) => { const col = ['#f0806a', '#f2b84b', '#8fbf7a'][k]; for (let pass = 0; pass < 3; pass++) { g.strokeStyle = col; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath(); for (let x = -10; x <= 310; x += 4) { const y = f(x) + (r() - .5) * 1.4; x < -9 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    for (let n = 0; n < 700 - k * 150; n++) { const x = r() * 320 - 10, y = f(x) + r() * r() * 30; g.strokeStyle = col; g.globalAlpha = .25 + r() * .3; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 2); g.stroke(); } });
  g.globalAlpha = 1; for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(246,210,122,.6)'; circ(g, r() * 300, r() * 110, .7 + r() * .6); g.fill(); }
  grain(g, .2);
});

/* 04 Painted Wash: wet-in-wet sky, the sun left as bare paper, three washes of hills, each with a darker dried rim. */
set('wash', (g, S) => {
  g.fillStyle = '#f3ecdf'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(41);
  const soft = (pts, color, blur, alpha) => { g.save(); g.globalAlpha = alpha; g.shadowColor = color; g.shadowBlur = blur * S; g.shadowOffsetX = 2000 * S; g.translate(-2000, 0); g.fillStyle = color; poly(g, pts); g.fill(); g.restore(); };
  g.globalCompositeOperation = 'multiply';
  const sky = g.createLinearGradient(0, 0, 0, 200); sky.addColorStop(0, 'rgba(157,179,196,.75)'); sky.addColorStop(.55, 'rgba(157,179,196,.25)'); sky.addColorStop(1, 'rgba(227,191,138,.45)'); g.fillStyle = sky; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 7; i++) soft(circlePts(r() * 300, 20 + r() * 110, 18 + r() * 26, 20), '#9db3c4', 10, .25);
  g.globalCompositeOperation = 'source-over'; soft(circlePts(150, 118, 27, 30), '#f6efe2', 3, 1); g.globalCompositeOperation = 'multiply';
  const hills = [[P.ridge({ base: 130, depth: 60, power: .8, rough: 12, seed: 41 }), '#c3cbb8', .8], [P.ridge({ base: 165, depth: 75, power: 1.2, rough: 9, seed: 43 }), '#a9b89a', .85], [P.ridge({ base: 205, depth: 95, power: 1.8, rough: 6, seed: 45 }), '#8aa27f', .9]];
  hills.forEach(([f, c, a], k) => { soft(jitter(P.under(f), 50 + k, 2.4, 8), c, 2.5, a); g.strokeStyle = P.rgba(c, .9); g.lineWidth = 1.5; poly(g, P.jopen(P.line(f), 40 + k, 1.2, 6), false); g.stroke(); });
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(110,120,100,${(r() * .14).toFixed(2)})`; circ(g, r() * 300, 160 + r() * 140, r() * 1.1); g.fill(); }
  grain(g, .16);
});

/* 05 Dither Painting: the hour, not the thing. A sky in banded light, the valley as one dark shape, everything in four crisp dithered tones. */
set('ditherp', (g) => {
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], pal = ['#5a2316', '#a23f22', '#e8742a', '#f6b04a', '#fbe3b0'].map(hex), res = 120;
  const near = P.ridge({ base: 190, depth: 90, power: 1.4, rough: 10, freq: .05, seed: 51 }), far = P.ridge({ base: 160, depth: 60, power: .9, rough: 12, seed: 53 });
  blit(g, pixels(res, (x, y) => { const sx = x * SZ / res, sy = y * SZ / res; let v;
    if (sy > near(sx)) v = .08 + (sy - near(sx)) / 900; else if (sy > far(sx)) v = .3 + .1 * (1 - (sy - far(sx)) / 60);
    else { const d = Math.hypot(sx - 150, (sy - 175) * 1.4); v = clamp(1 - d / 260) * .85 + .1; if (d < 34) v = 1; }
    const t = clamp(v) * 4, i = Math.floor(t), th = (B[(y & 3) * 4 + (x & 3)] + .5) / 16; return pal[Math.min(4, i + (t - i > th ? 1 : 0))]; }));
});

/* 06 Warm Film: an actual photograph of a valley at golden hour. Five ridges fading into haze, halation round the sun, grain and a soft vignette. */
set('film', (g) => {
  const r = mulberry(61), ridges = [0, 1, 2, 3, 4].map(k => P.ridge({ base: 135 + k * 24, depth: 40 + k * 18, power: .8 + k * .25, rough: 12 - k, freq: .035 + k * .005, seed: 60 + k * 3 }));
  const tone = ['#e9c08c', '#d49a68', '#b4764e', '#7f4f33', '#43291b'].map(hex), sky = y => { const t = y / 200; return [255 - t * 20, 214 - t * 30 + 20, 160 - t * 60 + 20]; };
  blit(g, pixels(SZ, (x, y) => { let c = null; for (let k = 4; k >= 0; k--) if (y >= ridges[k](x)) { c = tone[k].slice(); const haze = .25 - k * .05; c = c.map((v, i) => v + ([255, 220, 170][i] - v) * haze); break; }
    if (!c) c = sky(y); const d = Math.hypot(x - 150, y - 140), hal = Math.exp(-Math.max(0, d - 26) / 16); if (d < 26 && y < ridges[0](x)) c = [255, 246, 224];
    c = [c[0] + hal * 60, c[1] + hal * 24, c[2] + hal * 4]; const e = Math.hypot(x - 150, y - 150) / 212, vig = 1 - .45 * e * e, n = (r() - .5) * 26;
    return [Math.max(30, c[0] * vig + n), Math.max(22, c[1] * vig + n), Math.max(18, c[2] * vig + n * .8)]; }), true);
});

/* 07 Colorway: the valley rebuilt from five flat colours, with the colour chips laid out like a paint card. */
set('colorway', (g) => {
  const C = ['#f2c230', '#d64f3c', '#4c9a6a', '#2f6db0', '#f0e6d6'];
  g.fillStyle = C[4]; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = C[0]; g.fillRect(22, 22, 256, 190);
  g.fillStyle = C[1]; circ(g, 150, 150, 40); g.fill();
  const a = P.ridge({ base: 120, depth: 70, power: 1, rough: 0, seed: 1 }), b = P.ridge({ base: 160, depth: 70, power: 1.5, rough: 0, seed: 2 });
  P.clip(g, rectPts(22, 22, 278, 212), () => { g.fillStyle = C[2]; poly(g, P.under(a)); g.fill(); g.fillStyle = C[3]; poly(g, P.under(b)); g.fill(); });
  C.slice(0, 4).forEach((c, i) => { g.fillStyle = c; g.fillRect(22 + i * 66, 232, 58, 46); });
  g.strokeStyle = 'rgba(31,43,102,.25)'; g.lineWidth = .8; g.strokeRect(22, 22, 256, 190);
});

/* 08 Pigment Wall: a painted wall, terraced like a hillside, every field one historic pigment on chalky plaster. */
set('pigment', (g) => {
  g.fillStyle = '#f3efe6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(81);
  const fields = [['#26468f', 0, 96], ['#c9a33a', 96, 128], ['#2f8a63', 128, 176], ['#c93a24', 176, 196], ['#2f8a63', 196, 232], ['#8b5a2b', 232, 300]];
  const v = P.ridge({ base: 0, depth: 40, power: 1.2, rough: 0, seed: 1 });
  fields.forEach(([c, y0, y1], i) => { const top = x => y0 + (i ? v(x) * (i / 3) : 0), bot = x => y1 + v(x) * ((i + 1) / 3); const pts = [...P.line(top, -10, 310, 6), ...P.line(bot, -10, 310, 6).reverse()];
    g.fillStyle = c; poly(g, jitter(pts, 80 + i, 1.6, 8)); g.fill(); });
  g.fillStyle = '#c9a33a'; poly(g, jitter(circlePts(150, 70, 22, 30), 5, 1.4)); g.fill();
  for (let i = 0; i < 3200; i++) { g.globalAlpha = r() * .3; g.fillStyle = r() < .65 ? '#fbf8f0' : '#5b4a33'; g.fillRect(r() * SZ, r() * SZ, r() < .9 ? .8 : 1.6, .8); }
  g.globalAlpha = .18; g.strokeStyle = '#4a3c2a'; g.lineWidth = .5; for (let k = 0; k < 4; k++) { let x = r() * SZ, y = r() * SZ, a = r() * 6.3; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 22; s++) { a += (r() - .5) * .9; x += Math.cos(a) * 3; y += Math.sin(a) * 3; g.lineTo(x, y); } g.stroke(); }
  g.globalAlpha = 1; grain(g, .2);
});

/* 10 Light Leak: a quiet green valley on film, with a warm leak burning in from the right edge. */
set('leak', (g) => {
  const r = mulberry(91), ridges = [0, 1, 2].map(k => P.ridge({ base: 150 + k * 30, depth: 50 + k * 20, power: .9 + k * .35, rough: 10, seed: 90 + k * 4 })), tone = ['#a9b48a', '#6f8f5a', '#3f5a3a'].map(hex);
  blit(g, pixels(SZ, (x, y) => { let c = [239, 230, 212].map((v, i) => v - y * [0.1, 0.05, 0][i]); for (let k = 2; k >= 0; k--) if (y >= ridges[k](x)) { c = tone[k].slice(); break; } const n = (r() - .5) * 18; return [c[0] + n, c[1] + n, c[2] + n]; }), true);
  g.globalCompositeOperation = 'screen';
  const blob = (x, y, rr, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, P.rgba(c, a)); gr.addColorStop(1, P.rgba(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, SZ, SZ); };
  blob(330, 90, 200, '#f08a3c', .95); blob(320, 250, 120, '#f7c67a', .7); blob(290, 20, 70, '#e8553a', .6);
  g.globalCompositeOperation = 'source-over'; grain(g, .2);
});

/* 11 Cut Paper: five layers of scissor-cut green ridges and a cut orange sun, flat on the page. */
set('cutpaper', (g) => {
  g.fillStyle = '#f4ecdc'; g.fillRect(0, 0, SZ, SZ);
  const piece = (pts, col, seed) => { g.fillStyle = col; poly(g, jitter(pts, seed, 1.4, 7)); g.fill(); g.strokeStyle = 'rgba(60,40,20,.12)'; g.lineWidth = .8; g.stroke(); };
  piece(rectPts(18, 18, 282, 282), '#a7cfdc', 1);
  piece(circlePts(150, 128, 40, 48), '#f29a38', 2);
  [['#bcd59a', 130, 60, .8], ['#77a565', 160, 70, 1], ['#4f8a5a', 190, 80, 1.3], ['#2d6b5f', 222, 90, 1.7], ['#214a44', 250, 95, 2.3]].forEach(([c, b, d, p], i) => { const f = P.ridge({ base: b, depth: d, power: p, rough: 6, seed: 110 + i }); piece(P.under(x => Math.min(272, f(x)), 282, 18, 282, 6), c, 20 + i); });
  [[70, 60, 26], [214, 46, 20]].forEach(([x, y, w], i) => piece([[x - w, y + 6], [x - w * .4, y - 4], [x + w * .2, y - 2], [x + w, y + 6]], '#f4ecdc', 40 + i));
  grain(g, .22);
});

/* 12 Woodcut: every line follows the form. Sky lines ring the sun, hill lines run along the slopes, swelling in the shade. */
set('woodcut', (g) => {
  const ink = '#1a1613', paper = '#efe7d4', r = mulberry(44); g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 150, depth: 55, power: .9, rough: 10, seed: 121 }), near = P.ridge({ base: 200, depth: 85, power: 1.5, rough: 6, seed: 123 });
  P.clip(g, P.under(far, -400).reverse().concat([[310, -10], [-10, -10]]), () => { g.strokeStyle = ink; g.lineCap = 'round';
    for (let rr = 44; rr < 280; rr += 5.2) { g.lineWidth = clamp((rr - 40) / 170) * 3 + .3; g.beginPath(); g.arc(150, 150, rr + (r() - .5), PI, TAU); g.stroke(); } });
  g.fillStyle = paper; circ(g, 150, 150, 36); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; poly(g, jitter(circlePts(150, 150, 36, 40), 8, .8)); g.stroke();
  P.clip(g, P.under(far), () => { g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ); g.fillStyle = ink; for (let k = 0; k < 18; k++) { const top = [], bot = []; for (let x = -10; x <= 310; x += 3) { const y = far(x) + 6 + k * 4.6, w = clamp(.6 + k * .12 + (x > 150 ? .5 : 0)) * 2.6; top.push([x, y - w / 2]); bot.push([x, y + w / 2]); } poly(g, top.concat(bot.reverse())); g.fill(); } });
  P.clip(g, P.under(near), () => { g.fillStyle = ink; g.fillRect(0, 0, SZ, SZ); g.fillStyle = paper; for (let k = 0; k < 22; k++) { const top = [], bot = []; for (let x = -10; x <= 310; x += 3) { const y = near(x) + 5 + k * 5, w = clamp(1.2 - k * .07) * 2.2; top.push([x, y - w / 2]); bot.push([x, y + w / 2]); } poly(g, top.concat(bot.reverse())); g.fill(); } });
  g.strokeStyle = ink; g.lineWidth = 7; poly(g, jitter(rectPts(4, 4, 296, 296), 9, 1.4, 10)); g.stroke();
  grain(g, .28);
});

/* 13 Darkroom: a photobooth strip. Three frames of the valley as the sun goes down, warm black and white. */
set('darkroom', (g) => {
  g.fillStyle = '#e9e3d6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(131);
  g.fillStyle = '#f7f3ea'; g.fillRect(84, 6, 132, 288);
  const far = P.ridge({ base: 40, depth: 22, power: .9, rough: 4, seed: 133 }), near = P.ridge({ base: 56, depth: 30, power: 1.5, rough: 3, seed: 135 });
  [0, 1, 2].forEach(i => { const ox = 94, oy = 16 + i * 92, w = 112, h = 82, sunY = 26 + i * 14;
    const img = pixels(112, (x, y) => { const X = x / w * 300, ry = y; let v = .72 - y / 260 - i * .12;
      if (Math.hypot(x - 56, y - sunY) < 10) v = .95 - i * .1; if (ry > far(X)) v = .42 - i * .06; if (ry > near(X)) v = .14; const n = (r() - .5) * .09, c = clamp(v + n);
      return [c * 238 + 12, c * 228 + 10, c * 212 + 8]; });
    g.save(); g.beginPath(); g.roundRect(ox, oy, w, h, 3); g.clip(); g.drawImage(img, 0, 0, 112, 82, ox, oy, w, h); g.restore(); });
  grain(g, .15);
});
})();
