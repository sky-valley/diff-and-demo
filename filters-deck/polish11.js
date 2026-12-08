/* Round five: the art-history run (Gold Leaf to Art Deco) rebuilt as the real media, plus the modern fixes. */
(() => {
const { SZ, poly, circ, grain, circlePts, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
// 2D value noise and fbm
const vn2 = (seed) => { const r = mulberry(seed), v = Float32Array.from({ length: 65536 }, r);
  return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), at = (i, j) => v[((j & 255) << 8) | (i & 255)];
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; }; };
const fbm = (n, x, y, o = 4) => { let s = 0, a = .5, f = 1, t = 0; for (let k = 0; k < o; k++) { s += a * n(x * f, y * f); t += a; a *= .5; f *= 2.03; } return s / t; };
// per-pixel pass over the finished canvas; fn(d, i, x, y) in card units
const post = (g, fn) => { const c = g.canvas, w = c.width, h = c.height, s = w / SZ, id = g.getImageData(0, 0, w, h), d = id.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) fn(d, (y * w + x) * 4, x / s, y / s); g.putImageData(id, 0, 0); };
const ramp = (stops, t) => { t = clamp(t, 0, 1) * (stops.length - 1); const i = Math.min(stops.length - 2, Math.floor(t)), f = t - i, a = hex(stops[i]), b = hex(stops[i + 1]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; };
const put = (d, i, [R, G, B], a = 1) => { d[i] = d[i] * (1 - a) + R * a; d[i + 1] = d[i + 1] * (1 - a) + G * a; d[i + 2] = d[i + 2] * (1 - a) + B * a; };
const mirror = pts => pts.map(([x, y]) => [300 - x, y]);
P.vn2 = vn2; P.fbm = fbm; P.post = post; P.ramp = ramp;

/* ---------- Gold Leaf: a Sienese gold-ground panel. Laid leaf with seams, a punched halo for a sun, Duccio's stepped rocks in tempera. ---------- */
set('goldleaf', (g, S) => {
  const r = mulberry(1101), n = vn2(1102), L = 46;
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
  const leafOff = Array.from({ length: 64 }, r);
  post(g, (d, i, x, y) => { const row = Math.floor(y / L), xs = x + (row % 2) * L / 2, col = Math.floor(xs / L), u = xs - col * L, v = y - row * L;
    const o = leafOff[((row * 7 + col * 13) % 64 + 64) % 64] - .5, sheen = .5 + .5 * Math.sin((x * .6 + y) / 70 + 1.2);
    let b = .48 + .22 * sheen + .1 * o + .16 * (fbm(n, x / 9, y / 9, 3) - .5) + .05 * (n(x * 1.3, y * .2) - .5);
    const seam = Math.min(u, v); let col3 = ramp(['#5e3d12', '#a87a2c', '#d8ad4e', '#f6df98', '#fff4cc'], b);
    if (seam < 1.1) col3 = ramp(['#6e3a1e', '#9a6a2a'], seam);
    put(d, i, col3); });
  const cx = 150, cy = 120;
  const punch = (x, y, s) => { g.fillStyle = 'rgba(70,40,8,.75)'; circ(g, x, y, s); g.fill(); g.fillStyle = 'rgba(255,245,200,.55)'; circ(g, x + s * .35, y + s * .35, s * .45); g.fill(); };
  const incise = (rad, w = .8) => { g.lineWidth = w; g.strokeStyle = 'rgba(80,45,10,.7)'; circ(g, cx, cy, rad); g.stroke(); g.strokeStyle = 'rgba(255,240,190,.6)'; circ(g, cx + .6, cy + .6, rad); g.stroke(); };
  // burnished disc
  g.fillStyle = rg(g, cx - 14, cy - 16, 4, 60, [[0, 'rgba(255,248,215,.55)'], [1, 'rgba(255,230,150,0)']]); circ(g, cx, cy, 52); g.fill();
  g.lineWidth = .5; for (let a = 0; a < TAU; a += TAU / 120) { g.strokeStyle = 'rgba(90,55,12,.45)'; g.beginPath(); g.moveTo(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10); g.lineTo(cx + Math.cos(a) * 49, cy + Math.sin(a) * 49); g.stroke(); }
  incise(52, 1); incise(56); for (let a = 0; a < TAU; a += TAU / 64) punch(cx + Math.cos(a) * 61, cy + Math.sin(a) * 61, 1.3);
  incise(66); for (let a = 0; a < TAU; a += TAU / 30) { const x = cx + Math.cos(a) * 73, y = cy + Math.sin(a) * 73; punch(x, y, 1.6); for (let k = 0; k < 6; k++) punch(x + Math.cos(k / 6 * TAU) * 4, y + Math.sin(k / 6 * TAU) * 4, .9); }
  incise(80); for (let a = 0; a < TAU; a += TAU / 110) punch(cx + Math.cos(a) * 84, cy + Math.sin(a) * 84, 1);
  incise(88, 1);
  // Duccio's rocks: stepped ledges falling to the notch, tempera hatching on the faces
  const massif = (flip, seed) => { const q = mulberry(seed);
    for (let k = 0; k < 7; k++) { const top = 112 + k * 20 + q() * 6, tip = 18 + k * 19 + q() * 6;
      let pts = [[-10, top + 8], [tip - 22, top - 2 - q() * 4], [tip - 6, top], [tip + 5, top + 12], [tip + 9, 320], [-10, 320]]; if (flip) pts = mirror(pts);
      const face = k % 2 ? '#8b845a' : '#7a7650', lit = '#d9cf9e';
      g.fillStyle = lg(g, 0, top, 0, top + 60, [[0, face], [1, '#4f4c34']]); poly(g, pts); g.fill();
      let plane = [[-10, top + 8], [tip - 22, top - 2], [tip - 6, top], [tip - 8, top + 6], [tip - 22, top + 4], [-10, top + 14]]; if (flip) plane = mirror(plane);
      g.fillStyle = lit; poly(g, plane); g.fill();
      P.clip(g, pts, () => { g.strokeStyle = 'rgba(236,228,190,.55)'; g.lineWidth = .45; for (let x = -10; x < tip + 8; x += 1.6) { const yy = top + 9 + q() * 3, len = 6 + q() * 9, xx = flip ? 300 - x : x; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + (flip ? -1 : 1) * 1.5, yy + len); g.stroke(); } });
      g.strokeStyle = '#33301f'; g.lineWidth = .8; stroke(g, pts.slice(0, 5));
      if (k % 3 === 1) { const tx = flip ? 300 - (tip - 30) : tip - 30, ty = top - 1; g.strokeStyle = '#3b2c1a'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty - 14); g.stroke();
        g.fillStyle = '#2f4628'; g.beginPath(); g.ellipse(tx, ty - 19, 5, 8, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(160,190,120,.6)'; g.lineWidth = .4; for (let j = 0; j < 6; j++) { g.beginPath(); g.moveTo(tx - 3 + j, ty - 24 + j * 1.5); g.lineTo(tx - 1 + j, ty - 20 + j * 1.5); g.stroke(); } } } };
  massif(false, 1103); massif(true, 1104);
  g.fillStyle = '#34402a'; poly(g, P.under(x => 266 + 4 * Math.sin(x / 23))); g.fill();
  g.strokeStyle = 'rgba(170,190,120,.5)'; g.lineWidth = .5; for (let i = 0; i < 160; i++) { const x = r() * 300, y = 270 + r() * 30; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 2, y - 3 - r() * 3); g.stroke(); }
  grain(g, .06);
});

/* ---------- Illuminated: the V of Valley as a historiated initial. Raised gold letter, white penwork, the scene in its counter, ivy in the margin. ---------- */
set('illuminated', (g, S) => {
  const r = mulberry(1201), n = vn2(1202);
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const t = fbm(n, x / 40, y / 40, 4); put(d, i, ramp(['#d9c59a', '#efe2c3', '#f6ecd4'], .3 + t * .8)); if (n(x / 3 + 99, y / 3) > .985) put(d, i, [190, 160, 110], .4); });
  const B = [32, 34, 268, 248], gold = lg(g, 0, 40, 300, 250, [[0, '#f3d98a'], [.45, '#c99a3c'], [.7, '#f0cf78'], [1, '#a9782a']]);
  // block ground: rose with white tracery
  g.fillStyle = '#9b3c55'; g.fillRect(B[0], B[1], B[2] - B[0], B[3] - B[1]);
  g.fillStyle = 'rgba(250,240,235,.85)'; for (let y = B[1] + 9; y < B[3]; y += 14) for (let x = B[0] + 9 + (Math.round(y / 14) % 2) * 7; x < B[2] - 4; x += 14) { [[0, -1.6], [-1.4, 1], [1.4, 1]].forEach(([dx, dy]) => { circ(g, x + dx, y + dy, .9); g.fill(); }); }
  g.strokeStyle = 'rgba(250,240,235,.9)'; g.lineWidth = .6; g.strokeRect(B[0] + 4, B[1] + 4, B[2] - B[0] - 8, B[3] - B[1] - 8);
  // the counter: lapis sky, sun in the notch of the letter
  const counter = [[98, 54], [198, 54], [150, 200]];
  P.clip(g, counter, () => {
    g.fillStyle = lg(g, 0, 54, 0, 200, [[0, '#1f3a84'], [1, '#4d74c4']]); g.fillRect(0, 0, 300, 300);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .5; for (let y = 60; y < 200; y += 6) { g.beginPath(); for (let x = 98; x < 200; x += 3) g.lineTo(x, y + Math.sin(x / 4 + y) * 1); g.stroke(); }
    g.fillStyle = '#e8c25a'; [[122, 68], [176, 66], [150, 62], [132, 86], [168, 84]].forEach(([x, y]) => { circ(g, x, y, 1.4); g.fill(); });
    g.strokeStyle = '#c4382c'; g.lineWidth = 1.6; for (let a = 0; a < TAU; a += TAU / 16) { g.beginPath(); g.moveTo(150 + Math.cos(a) * 19, 120 + Math.sin(a) * 19); g.lineTo(150 + Math.cos(a) * 26, 120 + Math.sin(a) * 26); g.stroke(); }
    g.fillStyle = gold; circ(g, 150, 120, 16); g.fill(); g.strokeStyle = '#2a1a10'; g.lineWidth = 1; g.stroke();
    g.fillStyle = 'rgba(255,250,220,.6)'; circ(g, 146, 116, 5); g.fill();
    const hill = (f, c) => { g.fillStyle = c; poly(g, P.under(f, 310, 90, 210, 2)); g.fill(); g.strokeStyle = '#1e2a14'; g.lineWidth = 1; stroke(g, P.line(f, 90, 210, 2)); };
    hill(x => 150 + Math.abs(x - 150) * -.45 + 36 * Math.cos((x - 150) / 30) * 0 + 8, '#5d8a4a');
    hill(x => 176 - Math.abs(x - 150) * .3 + 10, '#3f6b38');
    g.strokeStyle = 'rgba(240,250,230,.8)'; g.lineWidth = .6; for (let i = 0; i < 14; i++) { const x = 112 + r() * 76, y = 168 + r() * 22; g.beginPath(); g.arc(x, y, 2.5, PI * 1.1, PI * 1.9); g.stroke(); }
  });
  // the letter
  const V = [[44, 54], [98, 54], [150, 200], [198, 54], [222, 54], [158, 240], [142, 240]];
  const serifL = [[36, 46], [106, 46], [104, 56], [38, 56]], serifR = [[190, 46], [230, 46], [228, 56], [192, 56]];
  [V, serifL, serifR].forEach(s => { g.fillStyle = gold; poly(g, s); g.fill(); });
  P.clip(g, V, () => { g.lineJoin = 'round'; g.save(); g.translate(2.2, 2.2); g.strokeStyle = 'rgba(255,248,210,.85)'; g.lineWidth = 4; poly(g, V); g.stroke(); g.restore(); g.save(); g.translate(-2.2, -2.2); g.strokeStyle = 'rgba(110,70,15,.6)'; g.lineWidth = 4; poly(g, V); g.stroke(); g.restore();
    g.strokeStyle = '#c4382c'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(71, 60); g.lineTo(146, 232); g.stroke(); g.fillStyle = '#2a4592'; for (let t = .1; t < .95; t += .12) { const x = 71 + 75 * t, y = 60 + 172 * t; g.save(); g.translate(x, y); g.rotate(-.41); g.fillRect(-3, -3, 6, 6); g.restore(); } });
  g.strokeStyle = '#1e140c'; g.lineWidth = 1.3; [V, serifL, serifR].forEach(s => { poly(g, s); g.stroke(); });
  g.fillStyle = '#fbf6ea'; for (let t = .04; t < 1; t += .045) { const a = [44 + (142 - 44) * t, 54 + 186 * t]; circ(g, a[0] - 3, a[1], .8); g.fill(); const b = [222 + (158 - 222) * t, 54 + 186 * t]; circ(g, b[0] + 3, b[1], .8); g.fill(); }
  g.strokeStyle = '#d0a548'; g.lineWidth = 2.4; g.strokeRect(B[0], B[1], B[2] - B[0], B[3] - B[1]); g.strokeStyle = '#1e140c'; g.lineWidth = .8; g.strokeRect(B[0] - 1.2, B[1] - 1.2, B[2] - B[0] + 2.4, B[3] - B[1] + 2.4); g.strokeRect(B[0] + 1.2, B[1] + 1.2, B[2] - B[0] - 2.4, B[3] - B[1] - 2.4);
  // ivy in the margins
  const ivy = (x, y, a, s, c) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-5, -2, -6, -7, -3, -9); g.lineTo(0, -6); g.lineTo(3, -9); g.bezierCurveTo(6, -7, 5, -2, 0, 0); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#1e140c'; g.lineWidth = .7 / s; g.stroke(); g.restore(); };
  const spray = (pts, seed) => { const q = mulberry(seed); g.strokeStyle = '#2a1e14'; g.lineWidth = .9; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
    for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i], [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px) + (i % 2 ? 1.2 : -1.2);
      if (i % 2) ivy(x, y, a + PI / 2, 1, ['#d0a548', '#2a4592', '#9b3c55'][i % 3]); else { g.strokeStyle = '#2a1e14'; g.lineWidth = .4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6, x + Math.cos(a) * 9, y + Math.sin(a) * 3); g.stroke(); g.fillStyle = '#d0a548'; circ(g, x + Math.cos(a) * 9, y + Math.sin(a) * 3, 1.6); g.fill(); g.strokeStyle = '#1e140c'; g.lineWidth = .4; g.stroke(); } } };
  const path = (x0, y0, x1, y1, amp, k) => Array.from({ length: k + 1 }, (_, i) => { const t = i / k; return [x0 + (x1 - x0) * t + (y1 !== y0 ? Math.sin(t * PI * 3) * amp : 0), y0 + (y1 - y0) * t + (y1 === y0 ? Math.sin(t * PI * 3) * amp : 0)]; });
  spray(path(36, 22, 292, 22, 5, 16), 1203); spray(path(16, 40, 16, 250, 4, 13), 1204); spray(path(284, 40, 284, 250, 4, 13), 1205);
  // two lines of textura
  const minims = (y, x0, x1, red) => { let x = x0, w = 0, word = 3 + Math.floor(r() * 5);
    while (x < x1) { g.strokeStyle = red && w < 6 ? '#b0302a' : '#22180f'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 6.5); g.lineTo(x, y); g.stroke(); g.fillStyle = g.strokeStyle; g.fillRect(x - .9, y - 7.3, 1.8, 1.2); g.fillRect(x - .2, y - .2, 1.6, 1.2);
      x += 3.3; if (--word <= 0) { x += 4.5; word = 2 + Math.floor(r() * 6); w++; } } };
  minims(266, 34, 266, true); minims(281, 34, 266); minims(296, 34, 180);
  grain(g, .06);
});

/* ---------- Tomb Painting: the sky hieroglyph above, the horizon sign below, the sun riding its barque between two mountains. Mineral colour on plaster. ---------- */
set('tomb', (g, S) => {
  const r = mulberry(1301), n = vn2(1302), K = '#1c1612', RED = '#b5432c', BLU = '#2f6da0', GRN = '#3f8a68', YEL = '#e2b24a';
  g.fillStyle = '#dcbd86'; g.fillRect(0, 0, SZ, SZ);
  // starry ceiling
  g.fillStyle = '#20376a'; g.fillRect(0, 0, 300, 50);
  const star = (x, y, s) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + k * PI / 5, rr = k % 2 ? s * .32 : s; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  g.fillStyle = YEL; for (let row = 0; row < 3; row++) for (let x = 8 + (row % 2) * 12; x < 300; x += 24) star(x, 9 + row * 15, 5);
  const frieze = (y, h) => { const cs = [RED, BLU, GRN, BLU]; for (let x = 0, k = 0; x < 300; x += 12, k++) { g.fillStyle = cs[k % 4]; g.fillRect(x, y, 9, h); g.fillStyle = K; g.fillRect(x + 9, y, 3, h); } g.fillStyle = K; g.fillRect(0, y - 1.2, 300, 1.2); g.fillRect(0, y + h, 300, 1.2); };
  frieze(51, 8); frieze(270, 8);
  g.fillStyle = '#9a4a30'; g.fillRect(0, 280, 300, 20); g.fillStyle = K; g.fillRect(0, 286, 300, 1);
  // side columns of glyphs
  [[14, 42], [258, 286]].forEach(([x0, x1]) => { g.fillStyle = K; g.fillRect(x0 - 2, 62, 1.2, 206); g.fillRect(x1 + 1, 62, 1.2, 206); });
  const glyph = (k, x, y) => { g.lineWidth = 1.3; g.strokeStyle = K;
    if (k === 0) { g.fillStyle = RED; circ(g, x, y, 7); g.fill(); g.stroke(); g.fillStyle = K; circ(g, x, y, 1.4); g.fill(); }
    if (k === 1) { g.strokeStyle = BLU; g.lineWidth = 1.8; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(x - 10 + i * 2.5, y - 3 + j * 5 + (i % 2 ? -2 : 2)); g.stroke(); } }
    if (k === 2) { g.fillStyle = GRN; g.beginPath(); g.moveTo(x - 2, y + 9); g.quadraticCurveTo(x - 5, y - 2, x + 1, y - 10); g.quadraticCurveTo(x + 4, y - 1, x + 2, y + 9); g.closePath(); g.fill(); g.stroke(); }
    if (k === 3) { g.fillStyle = YEL; g.beginPath(); g.moveTo(x - 9, y + 4); g.arc(x, y + 4, 9, PI, 0); g.closePath(); g.fill(); g.stroke(); }
    if (k === 4) { g.fillStyle = '#d98d6a'; g.beginPath(); g.moveTo(x - 11, y + 6); g.arc(x - 6, y + 4, 5, PI, 0); g.arc(x, y, 5, PI, 0); g.arc(x + 6, y + 4, 5, PI, 0); g.lineTo(x + 11, y + 6); g.closePath(); g.fill(); g.stroke(); }
    if (k === 5) { g.fillStyle = BLU; g.beginPath(); g.ellipse(x, y - 4, 4, 5, 0, 0, TAU); g.stroke(); g.fillRect(x - 7, y + .5, 14, 2.2); g.fillRect(x - 1.2, y + .5, 2.4, 10); g.strokeRect(x - 7, y + .5, 14, 2.2); }
    if (k === 6) { g.fillStyle = '#f4ead2'; g.beginPath(); g.ellipse(x, y, 9, 4.5, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = K; circ(g, x, y, 2.6); g.fill(); g.beginPath(); g.moveTo(x - 2, y + 4); g.lineTo(x - 3, y + 10); g.stroke(); g.beginPath(); g.moveTo(x + 1, y + 4); g.quadraticCurveTo(x + 6, y + 10, x + 9, y + 7); g.stroke(); } };
  const order = [0, 5, 2, 6, 1, 3, 4, 0, 2]; order.forEach((k, j) => { glyph(k, 28, 76 + j * 23); glyph(order[(j + 4) % 9], 272, 76 + j * 23); });
  // the sky sign
  g.fillStyle = BLU; g.beginPath(); g.moveTo(52, 92); g.lineTo(52, 74); g.lineTo(248, 74); g.lineTo(248, 92); g.lineTo(240, 92); g.lineTo(240, 84); g.lineTo(60, 84); g.lineTo(60, 92); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = 1.4; g.stroke();
  g.fillStyle = YEL; for (let x = 70; x < 240; x += 22) star(x, 79, 3);
  // two mountains: the horizon sign
  const mound = (cx) => { g.fillStyle = '#e4a585'; g.beginPath(); g.moveTo(cx - 50, 236); g.bezierCurveTo(cx - 52, 150, cx - 30, 116, cx, 116); g.bezierCurveTo(cx + 30, 116, cx + 52, 150, cx + 50, 236); g.closePath(); g.fill();
    g.save(); g.clip(); g.fillStyle = RED; for (let y = 122; y < 236; y += 7) for (let x = cx - 50 + ((y / 7) % 2) * 3.5; x < cx + 50; x += 7) { circ(g, x + (r() - .5), y + (r() - .5), 1); g.fill(); } g.restore(); g.beginPath(); g.moveTo(cx - 50, 236); g.bezierCurveTo(cx - 52, 150, cx - 30, 116, cx, 116); g.bezierCurveTo(cx + 30, 116, cx + 52, 150, cx + 50, 236); g.strokeStyle = K; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = YEL; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx - 44, 236); g.bezierCurveTo(cx - 46, 156, cx - 26, 123, cx, 123); g.bezierCurveTo(cx + 26, 123, cx + 46, 156, cx + 44, 236); g.stroke(); };
  mound(100); mound(200);
  // water
  g.fillStyle = BLU; g.fillRect(46, 238, 208, 30); g.strokeStyle = K; g.lineWidth = 1; for (let y = 243; y < 268; y += 6) { g.beginPath(); for (let x = 46; x <= 254; x += 3) g.lineTo(x, y + ((x / 3) % 2 ? -1.6 : 1.6)); g.stroke(); }
  g.fillStyle = K; g.fillRect(46, 236, 208, 2);
  // the sun's barque
  g.fillStyle = YEL; g.beginPath(); g.moveTo(96, 204); g.quadraticCurveTo(104, 228, 124, 234); g.lineTo(176, 234); g.quadraticCurveTo(196, 228, 204, 206); g.quadraticCurveTo(194, 222, 176, 226); g.lineTo(124, 226); g.quadraticCurveTo(106, 222, 96, 204); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = 1.4; g.stroke();
  g.fillStyle = GRN; [[96, 204, -.6], [204, 206, .6]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 2); g.lineTo(-6, -8); g.quadraticCurveTo(0, -12, 6, -8); g.closePath(); g.fill(); g.stroke(); g.restore(); });
  g.strokeStyle = K; g.lineWidth = .9; for (let x = 130; x < 175; x += 9) { g.beginPath(); g.moveTo(x, 226); g.lineTo(x, 234); g.stroke(); }
  g.fillStyle = RED; circ(g, 150, 199, 26); g.fill(); g.strokeStyle = YEL; g.lineWidth = 3; circ(g, 150, 199, 24); g.stroke(); g.strokeStyle = K; g.lineWidth = 1.6; circ(g, 150, 199, 26); g.stroke();
  // plaster: mottling, losses, cracks
  post(g, (d, i, x, y) => { const t = fbm(n, x / 18, y / 18, 4), l = fbm(n, x / 7 + 40, y / 7, 3); const k = (t - .5) * 26; d[i] += k; d[i + 1] += k; d[i + 2] += k * .8;
    if (l > .78) put(d, i, [228, 206, 168], clamp((l - .78) * 25)); if (l > .82) put(d, i, [168, 128, 88], .5); });
  g.strokeStyle = 'rgba(60,40,25,.35)'; g.lineWidth = .5; for (let i = 0; i < 9; i++) { let x = r() * 300, y = r() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - .5) * 12; y += (r() - .3) * 8; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Fresco: Giotto's blue sky, pale faceted rocks, small trees. Painted into wet plaster, giornata seams, blue lost in patches. ---------- */
set('fresco', (g, S) => {
  const r = mulberry(1401), n = vn2(1402);
  const L = [[-10, 92], [28, 88], [54, 112], [80, 118], [102, 160], [126, 186], [150, 214]], R = [[310, 104], [270, 98], [244, 128], [220, 134], [196, 168], [172, 192], [150, 214]];
  g.fillStyle = '#2d4f8e'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = rg(g, 150, 110, 20, 100, [[0, 'rgba(255,230,160,.25)'], [1, 'rgba(255,230,160,0)']]); g.fillRect(0, 0, 300, 300);
  // sun with incised rays
  g.fillStyle = '#d9b65e'; circ(g, 150, 112, 23); g.fill(); g.strokeStyle = 'rgba(120,80,30,.6)'; g.lineWidth = .6; for (let a = 0; a < TAU; a += TAU / 40) { g.beginPath(); g.moveTo(150 + Math.cos(a) * 6, 112 + Math.sin(a) * 6); g.lineTo(150 + Math.cos(a) * 21, 112 + Math.sin(a) * 21); g.stroke(); }
  g.strokeStyle = '#8a6a2c'; g.lineWidth = 1; circ(g, 150, 112, 23); g.stroke();
  const rock = (ridge, flip, seed) => { const q = mulberry(seed), body = flip ? [...ridge, [150, 310], [310, 310]] : [...ridge, [150, 310], [-10, 310]], dx = flip ? -1 : 1;
    g.fillStyle = lg(g, 0, 90, 0, 300, [[0, '#e4dabf'], [1, '#b9ab8a']]); poly(g, body); g.fill();
    P.clip(g, body, () => {
      for (let k = 1; k < 9; k++) { const line = ridge.map(([x, y]) => [x + dx * k * 7 + (q() - .5) * 8, y + k * 21 + (q() - .5) * 10]);
        g.save(); g.filter = `blur(${3.5 * S}px)`; g.strokeStyle = 'rgba(105,88,60,.4)'; g.lineWidth = 9; stroke(g, line.map(([x, y]) => [x, y + 7])); g.restore();
        g.strokeStyle = 'rgba(252,247,232,.8)'; g.lineWidth = 1.8; stroke(g, line); g.strokeStyle = 'rgba(95,78,52,.6)'; g.lineWidth = .7; stroke(g, line.map(([x, y]) => [x, y + 1.8])); }
      for (let i = 1; i < ridge.length - 1; i++) { const [x, y] = ridge[i]; g.save(); g.filter = `blur(${2 * S}px)`; g.fillStyle = 'rgba(120,100,70,.3)'; poly(g, [[x, y], [x + dx * 10, y], [x + dx * 30, y + 90], [x + dx * 14, y + 90]]); g.fill(); g.restore(); }
      g.strokeStyle = 'rgba(255,250,235,.3)'; g.lineWidth = .5; for (let i = 0; i < 70; i++) { const x = (flip ? 150 : 0) + q() * 150, y = 120 + q() * 170; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 1); g.stroke(); } });
    g.strokeStyle = '#6e5f44'; g.lineWidth = 1.2; stroke(g, ridge);
    [2, 4].forEach(k => { const [x, y] = ridge[k]; const tx = x + (flip ? 4 : -4); g.strokeStyle = '#4a3a26'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(tx, y + 1); g.lineTo(tx, y - 18); g.stroke();
      g.fillStyle = '#34482e'; circ(g, tx, y - 24, 8); g.fill(); g.fillStyle = '#4c6640'; circ(g, tx - 2, y - 27, 4.5); g.fill(); g.fillStyle = 'rgba(190,210,150,.6)'; for (let j = 0; j < 8; j++) { circ(g, tx - 5 + q() * 9, y - 30 + q() * 10, .8); g.fill(); } }); };
  rock(L, false, 1403); rock(R, true, 1404);
  g.fillStyle = '#5d6b3c'; poly(g, P.under(x => 262 + 6 * Math.sin(x / 31) + Math.abs(x - 150) * .04)); g.fill();
  g.strokeStyle = 'rgba(200,210,150,.55)'; g.lineWidth = .6; for (let i = 0; i < 120; i++) { const x = r() * 300, y = 268 + r() * 32; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1, y - 4); g.stroke(); }
  // two figures as small as Giotto's shepherds
  [[136, 262], [144, 263]].forEach(([x, y], k) => { g.fillStyle = k ? '#a8432e' : '#e9e0c8'; g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 1.8, y - 11); g.lineTo(x + 1.8, y - 11); g.lineTo(x + 3, y); g.closePath(); g.fill(); g.fillStyle = '#d9b48c'; circ(g, x, y - 13, 2); g.fill(); });
  // plaster, lost azurite, giornata seams
  const sky = (x, y) => { const f = x < 150 ? L : R; for (let i = 0; i < f.length - 1; i++) { const [x0, y0] = f[i], [x1, y1] = f[i + 1]; if ((x - x0) * (x - x1) <= 0) return y < y0 + (y1 - y0) * (x - x0) / (x1 - x0 || 1); } return y < 100; };
  post(g, (d, i, x, y) => { const t = fbm(n, x / 6, y / 6, 4), k = (t - .5) * 30; d[i] += k; d[i + 1] += k; d[i + 2] += k;
    if (sky(x, y) && Math.hypot(x - 150, y - 112) > 25) { const l = fbm(n, x / 26 + 70, y / 26, 4); if (l > .6) put(d, i, ramp(['#8d7468', '#a8907e'], fbm(n, x / 3, y / 3, 2)), clamp((l - .6) * 30)); }
    const m = fbm(n, x / 2.2 + 300, y / 2.2, 2); if (m > .8) put(d, i, [240, 232, 214], .35); });
  g.lineWidth = .8; [[[-10, 58], [80, 54], [170, 62], [240, 56], [310, 60]], [[210, -10], [214, 60], [204, 120], [214, 170]]].forEach(s => { g.strokeStyle = 'rgba(30,20,10,.3)'; stroke(g, P.jopen(s, 1405, 2, 5)); g.save(); g.translate(.8, .8); g.strokeStyle = 'rgba(255,250,235,.3)'; stroke(g, P.jopen(s, 1405, 2, 5)); g.restore(); });
  g.strokeStyle = 'rgba(50,35,20,.25)'; g.lineWidth = .4; for (let i = 0; i < 26; i++) { let x = r() * 300, y = r() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - .5) * 16; y += (r() - .5) * 16; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Blue and White: nine Delft tiles, the scene painted across them in cobalt, ox-head corners, tin glaze. ---------- */
set('delft', (g, S) => {
  const r = mulberry(1501), CO = '#1f3f9a';
  const px = Math.round(SZ * S), sc = document.createElement('canvas'); sc.width = sc.height = px; const o = sc.getContext('2d'); o.scale(S, S);
  const brush = (pts, w, a = 1, seed = 1) => { const q = mulberry(seed); o.fillStyle = P.rgba(CO, a); for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], m = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / .6);
      for (let j = 0; j < m; j++) { const t = (i + j / m) / (pts.length - 1), ww = w * (.35 + .65 * Math.sin(PI * t) ** .5) * (.85 + q() * .3); circ(o, x0 + (x1 - x0) * j / m, y0 + (y1 - y0) * j / m, ww / 2); o.fill(); } } };
  const wash = (pts, a, seed) => P.wash(o, pts, CO, mulberry(seed), 10, a);
  const far = x => 150 + 52 * Math.max(0, 1 - Math.abs(x - 150) / 150) ** 1.1 + 6 * Math.sin(x / 19), near = x => 196 + 74 * Math.max(0, 1 - Math.abs(x - 150) / 150) ** 1.6 + 4 * Math.sin(x / 13 + 1);
  wash(P.under(far, 300, -10, 310, 8), .05, 1502); wash(P.under(near, 300, -10, 310, 8), .07, 1503);
  for (let x = -6; x < 306; x += 4.5) { const y0 = far(x) + 4, y1 = Math.min(near(x) - 3, y0 + 26); if (y1 > y0 + 3) brush([[x, y0], [x - 3, y1]], 1.1, .55, x | 0); }
  for (let x = -6; x < 306; x += 5) { const y0 = near(x) + 6; brush([[x, y0], [x - 4, y0 + 30]], 1.3, .6, (x | 0) + 9); }
  brush(P.line(far, -10, 310, 4), 3.2, 1, 1504); brush(P.line(near, -10, 310, 4), 3.6, 1, 1505);
  // windmill on the far hill, a church on the right
  const mx = 66, my = far(66); brush([[mx - 5, my], [mx - 3, my - 22], [mx + 3, my - 22], [mx + 5, my]], 2.2, 1, 1506);
  [0, 1, 2, 3].forEach(k => { const a = .5 + k * PI / 2; brush([[mx, my - 22], [mx + Math.cos(a) * 18, my - 22 + Math.sin(a) * 18]], 1.8, 1, 1510 + k); o.save(); o.translate(mx, my - 22); o.rotate(a); o.fillStyle = P.rgba(CO, .35); o.fillRect(5, -1, 13, 4); o.restore(); });
  const cx = 236, cy = far(236); brush([[cx - 8, cy], [cx - 8, cy - 9], [cx + 8, cy - 9], [cx + 8, cy]], 1.6, 1, 1520); brush([[cx + 2, cy - 9], [cx + 2, cy - 24], [cx + 4, cy - 30], [cx + 6, cy - 24], [cx + 6, cy - 9]], 1.6, 1, 1521);
  // sun with brushed rays, curled clouds, birds
  o.fillStyle = P.rgba(CO, .12); circ(o, 150, 120, 26); o.fill(); brush(circlePts(150, 120, 22, 40).concat([[150 + 22, 120]]), 2.4, 1, 1530);
  for (let k = 0; k < 18; k++) { const a = k / 18 * TAU; brush([[150 + Math.cos(a) * 30, 120 + Math.sin(a) * 30], [150 + Math.cos(a) * (40 + (k % 2) * 8), 120 + Math.sin(a) * (40 + (k % 2) * 8)]], 2, 1, 1540 + k); }
  [[40, 52], [250, 40], [212, 82]].forEach(([x, y], k) => { const pts = []; for (let t = 0; t <= 1; t += .04) pts.push([x - 26 + 52 * t, y + Math.sin(t * PI * 3) * 4 - (t > .7 ? (t - .7) * 20 : 0)]); brush(pts, 2.2, 1, 1550 + k); brush(pts.map(([a, b]) => [a + 6, b + 7]), 1.4, .7, 1560 + k); });
  [[96, 70], [110, 62], [186, 58]].forEach(([x, y], k) => { brush([[x - 6, y], [x - 2, y - 3], [x, y]], 1.3, 1, 1570 + k); brush([[x, y], [x + 2, y - 3], [x + 6, y]], 1.3, 1, 1580 + k); });
  for (let i = 0; i < 40; i++) { const x = r() * 300, y = 280 + r() * 18; brush([[x, y], [x + (r() - .5) * 3, y - 5]], 1, .8, 1600 + i); }
  // tiles
  g.fillStyle = '#c9c2b2'; g.fillRect(0, 0, SZ, SZ);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x0 = i * 100 + 1.8, y0 = j * 100 + 1.8, w = 96.4, a = (r() - .5) * .012, dx = (r() - .5) * 1.2, dy = (r() - .5) * 1.2;
    g.save(); g.translate(x0 + w / 2 + dx, y0 + w / 2 + dy); g.rotate(a); g.translate(-(x0 + w / 2), -(y0 + w / 2));
    g.fillStyle = P.mix('#f5f3ec', '#ebe8dc', r()); g.fillRect(x0, y0, w, w); g.save(); g.beginPath(); g.rect(x0, y0, w, w); g.clip();
    g.save(); g.setTransform(g.getTransform().multiply(new DOMMatrix().scale(1 / S, 1 / S))); g.drawImage(sc, (r() - .5) * 2 * S, (r() - .5) * 2 * S); g.restore();
    // ox-head corners
    [[x0, y0, 0], [x0 + w, y0, PI / 2], [x0 + w, y0 + w, PI], [x0, y0 + w, -PI / 2]].forEach(([cx, cy, ang]) => { g.save(); g.translate(cx, cy); g.rotate(ang); g.fillStyle = CO; g.beginPath(); g.moveTo(0, 0); g.lineTo(9, 0); g.quadraticCurveTo(9, 4, 5, 5); g.quadraticCurveTo(4, 9, 0, 9); g.closePath(); g.fill();
      g.strokeStyle = CO; g.lineWidth = 1; g.beginPath(); g.moveTo(9, 2); g.quadraticCurveTo(14, 3, 13, 7); g.stroke(); g.beginPath(); g.moveTo(2, 9); g.quadraticCurveTo(3, 14, 7, 13); g.stroke(); g.restore(); });
    g.fillStyle = lg(g, x0, y0, x0 + w, y0 + w, [[0, 'rgba(255,255,255,.28)'], [.5, 'rgba(255,255,255,0)'], [1, 'rgba(120,110,90,.08)']]); g.fillRect(x0, y0, w, w);
    g.restore(); g.strokeStyle = 'rgba(110,100,80,.35)'; g.lineWidth = .8; g.strokeRect(x0 + .4, y0 + .4, w - .8, w - .8); g.restore(); }
  post(g, (d, i, x, y) => { if (Math.abs(Math.sin(x * 127.1 + y * 311.7) * 43758.5453 % 1) < .0006) put(d, i, [150, 140, 120], .6); });
});

/* ---------- Pattern Repeat: a block-printed wallpaper in the Morris manner. Each repeat is two acanthus leaves making a valley, a marigold sun in the notch. ---------- */
set('morris', (g, S) => {
  const r = mulberry(1601), GND = '#1d2b4a', WIL = '#30496f', LEAF = '#7f9d6a', LEAF2 = '#a9bf8a', DARK = '#4e6b48', RED = '#c4553c', YEL = '#e6b64c';
  g.fillStyle = GND; g.fillRect(0, 0, SZ, SZ);
  // willow ground
  for (let i = 0; i < 260; i++) { const x = r() * 300, y = r() * 300, a = r() * TAU, l = 6 + r() * 6; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = WIL; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l / 2, -1.8, l, 0); g.quadraticCurveTo(l / 2, 1.8, 0, 0); g.fill(); g.restore(); }
  const leaf = (x0, y0, ang, len, w, bend, seed) => { const q = mulberry(seed), ca = Math.cos(ang), sa = Math.sin(ang);
    const spine = t => { const s = len * t, b = bend * len * Math.sin(PI * t * .9) ; return [x0 + ca * s - sa * b, y0 + sa * s + ca * b]; };
    const side = (sgn) => { const pts = []; for (let t = 0; t <= 1.0001; t += .02) { const [x, y] = spine(t), [x2, y2] = spine(Math.min(1, t + .01)), nx = -(y2 - y), ny = x2 - x, nl = Math.hypot(nx, ny) || 1;
        const tooth = 1 - .28 * ((t * 7 + (sgn > 0 ? .5 : 0)) % 1), ww = w * Math.sin(PI * t) ** .75 * (1 - .35 * t) * tooth; pts.push([x + nx / nl * ww * sgn, y + ny / nl * ww * sgn]); } return pts; };
    const A = side(1), B = side(-1), mid = []; for (let t = 0; t <= 1.0001; t += .02) mid.push(spine(t));
    g.fillStyle = LEAF; poly(g, [...A, ...mid.slice().reverse()]); g.fill(); g.fillStyle = LEAF2; poly(g, [...B, ...mid.slice().reverse()]); g.fill();
    g.strokeStyle = DARK; g.lineWidth = 1.4; stroke(g, mid); g.lineWidth = .8; for (let t = .15; t < .9; t += .12) { const [x, y] = spine(t), a = A[Math.round(t * 50 + 4)] || A[A.length - 1], b = B[Math.round(t * 50 + 4)] || B[B.length - 1]; g.beginPath(); g.moveTo(x, y); g.lineTo(a[0], a[1]); g.moveTo(x, y); g.lineTo(b[0], b[1]); g.stroke(); } };
  const flower = (x, y, R) => { for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = RED; g.beginPath(); g.ellipse(R * .62, 0, R * .42, R * .2, 0, 0, TAU); g.fill(); g.restore(); }
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + .13; g.save(); g.translate(x + .7, y - .6); g.rotate(a); g.fillStyle = YEL; g.beginPath(); g.ellipse(R * .38, 0, R * .26, R * .13, 0, 0, TAU); g.fill(); g.restore(); }
    g.fillStyle = '#7a2a20'; circ(g, x, y, R * .2); g.fill(); g.fillStyle = YEL; for (let k = 0; k < 7; k++) { circ(g, x + Math.cos(k) * R * .1, y + Math.sin(k) * R * .1, .7); g.fill(); } };
  const motif = (ox, oy, seed) => { g.save(); g.translate(ox, oy); const q = mulberry(seed);
    g.strokeStyle = DARK; g.lineWidth = 3; g.beginPath(); g.moveTo(75, 150); g.bezierCurveTo(70, 130, 82, 115, 75, 92); g.stroke();
    leaf(75, 132, PI + .35, 50, 11, .25, seed + 1); leaf(75, 132, -.35, 50, 11, -.25, seed + 2);
    leaf(74, 112, -PI + .62, 92, 24, .3, seed + 3); leaf(76, 112, -.62, 92, 24, -.3, seed + 4);
    [[-1, 0], [1, 0]].forEach(([s]) => { g.strokeStyle = DARK; g.lineWidth = 1.2; g.beginPath(); g.moveTo(75, 96); g.quadraticCurveTo(75 + s * 16, 70, 75 + s * 22, 58); g.stroke(); g.fillStyle = RED; g.beginPath(); g.ellipse(75 + s * 22, 55, 3, 5, s * .4, 0, TAU); g.fill(); g.fillStyle = LEAF; g.beginPath(); g.ellipse(75 + s * 21, 59, 3.4, 2, s * .4, 0, PI); g.fill(); });
    flower(75, 86, 25);
    // a small sprig in the gap beside each repeat
    g.save(); g.translate(150, 22); g.strokeStyle = DARK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 34); g.bezierCurveTo(-8, 18, 8, 6, 0, -14); g.stroke();
    leaf(0, 20, -PI + .9, 26, 6, .3, seed + 5); leaf(0, 20, -.9, 26, 6, -.3, seed + 6); leaf(0, 2, -PI + .7, 20, 5, .3, seed + 7); leaf(0, 2, -.7, 20, 5, -.3, seed + 8);
    g.fillStyle = YEL; g.beginPath(); g.ellipse(0, -18, 4, 6, 0, 0, TAU); g.fill(); g.fillStyle = RED; g.beginPath(); g.ellipse(0, -16, 4.5, 3.5, 0, 0, PI); g.fill(); g.restore();
    g.restore(); };
  for (let c = -1; c < 3; c++) for (let rr = -1; rr < 3; rr++) motif(c * 150, rr * 150 + (((c % 2) + 2) % 2) * 75, 1610 + c * 10 + rr);
  grain(g, .14);
});

/* ---------- Art Nouveau: a Mucha halo for a sun, hills as whiplash ribbons combed like hair, irises at the sides. ---------- */
set('nouveau', (g, S) => {
  const r = mulberry(1701), OUT = '#4a3122', cream = '#f1e4c6';
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#efe0bf'], [.6, '#f2d3b0'], [1, '#e8c6a0']]); g.fillRect(0, 0, SZ, SZ);
  const cx = 150, cy = 122;
  g.fillStyle = '#d9b77a'; circ(g, cx, cy, 98); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.6; g.stroke();
  for (let a = 0; a < TAU; a += TAU / 72) { g.fillStyle = Math.round(a / (TAU / 72)) % 2 ? '#8a9a6a' : '#c98a5a'; g.save(); g.translate(cx + Math.cos(a) * 91, cy + Math.sin(a) * 91); g.rotate(a); g.fillRect(-3, -2.8, 6, 5.6); g.restore(); }
  g.fillStyle = '#efdcb4'; circ(g, cx, cy, 84); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; g.stroke();
  g.strokeStyle = '#b8955c'; g.lineWidth = .7; for (let a = 0; a < TAU; a += TAU / 140) { g.beginPath(); g.moveTo(cx + Math.cos(a) * 36, cy + Math.sin(a) * 36); g.lineTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80); g.stroke(); }
  for (let a = 0; a < TAU; a += TAU / 12) { g.fillStyle = '#e8c27a'; g.save(); g.translate(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, TAU); g.fill(); g.strokeStyle = OUT; g.lineWidth = .9; g.stroke(); g.restore(); }
  g.fillStyle = '#d4683c'; circ(g, cx, cy, 32); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.8; g.stroke();
  g.strokeStyle = 'rgba(255,230,190,.6)'; g.lineWidth = .8; circ(g, cx, cy, 26); g.stroke();
  // whiplash hills
  const layers = [[156, 60, '#c7b07e', '#a8935e'], [184, 70, '#9fa56e', '#7f8752'], [214, 74, '#768a58', '#5c6d43'], [246, 64, '#556a42', '#3f5232']];
  layers.forEach(([base, depth, c, c2], k) => { const ph = k * 1.7, f = x => base + depth * Math.max(0, 1 - Math.abs(x - 150) / 150) ** (1 + k * .2) + 9 * Math.sin(x / 26 + ph) * Math.min(1, Math.abs(x - 150) / 60);
    g.fillStyle = c; poly(g, P.under(f, 310, -10, 310, 2)); g.fill();
    P.clip(g, P.under(f, 310, -10, 310, 2), () => { g.strokeStyle = c2; g.lineWidth = .9; for (let s = 4; s < 40; s += 4.5) stroke(g, P.line(x => f(x) + s + 1.5 * Math.sin(x / 9 + s), -10, 310, 2)); });
    g.strokeStyle = OUT; g.lineWidth = 2.4; stroke(g, P.line(f, -10, 310, 2));
  });
  // irises
  const iris = (x, s) => { g.strokeStyle = OUT; g.lineWidth = 1.5; g.fillStyle = '#6f8a4e'; [[-1, 0], [1, 1]].forEach(([d, j]) => { g.beginPath(); g.moveTo(x, 302); g.quadraticCurveTo(x + d * 14, 240, x + d * 6 + s * 4, 186 + j * 14); g.quadraticCurveTo(x + d * 4, 244, x + 4, 302); g.closePath(); g.fill(); g.stroke(); });
    g.lineWidth = 1.8; g.beginPath(); g.moveTo(x, 302); g.quadraticCurveTo(x - s * 6, 220, x, 158); g.stroke();
    const fx = x, fy = 150; [[-1, '#7f68a6'], [1, '#7f68a6'], [0, '#9a86c0']].forEach(([d, c]) => { g.fillStyle = c; g.beginPath(); if (d) { g.moveTo(fx, fy); g.bezierCurveTo(fx + d * 16, fy - 4, fx + d * 18, fy + 14, fx + d * 8, fy + 18); g.quadraticCurveTo(fx + d * 4, fy + 8, fx, fy); } else { g.moveTo(fx - 5, fy); g.bezierCurveTo(fx - 9, fy - 14, fx - 2, fy - 22, fx, fy - 24); g.bezierCurveTo(fx + 2, fy - 22, fx + 9, fy - 14, fx + 5, fy); } g.closePath(); g.fill(); g.lineWidth = 1.3; g.stroke(); });
    g.fillStyle = '#e2b24a'; g.beginPath(); g.ellipse(fx, fy + 2, 3, 5, 0, 0, TAU); g.fill(); };
  iris(26, 1); iris(274, -1);
  grain(g, .1);
});

/* ---------- Art Deco: sunburst, stepped terraces, stylised clouds, chevrons. Gold on black and jade, strictly symmetrical. ---------- */
set('deco', (g, S) => {
  const BK = '#101818', J = ['#163d38', '#1b4a43', '#215850', '#28665c', '#30746a', '#3a8277', '#468f83'], CR = '#efe3c4';
  const gold = (y0, y1) => lg(g, 0, y0, 0, y1, [[0, '#f5e0a0'], [.45, '#c4943a'], [.75, '#f0cf78'], [1, '#a8792c']]);
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#0b1213'], [1, '#14292a']]); g.fillRect(0, 0, SZ, SZ);
  const cx = 150, cy = 222;
  for (let k = 0; k < 19; k++) { const a = PI + (k + .5) / 19 * PI, wide = k % 2 === 0, hw = wide ? .05 : .012;
    g.fillStyle = wide ? gold(0, 220) : P.rgba(CR, .8); g.beginPath(); g.moveTo(cx + Math.cos(a - hw) * 66, cy + Math.sin(a - hw) * 66); g.lineTo(cx + Math.cos(a - hw * 1.6) * 420, cy + Math.sin(a - hw * 1.6) * 420); g.lineTo(cx + Math.cos(a + hw * 1.6) * 420, cy + Math.sin(a + hw * 1.6) * 420); g.lineTo(cx + Math.cos(a + hw) * 66, cy + Math.sin(a + hw) * 66); g.closePath(); g.fill(); }
  [[62, gold(160, 222)], [56, BK], [52, gold(170, 222)], [44, CR], [40, gold(180, 222)], [30, '#f6e7b8'], [22, gold(200, 222)]].forEach(([rr, c]) => { g.fillStyle = c; circ(g, cx, cy, rr); g.fill(); });
  // clouds
  const cloud = (x, y, ws, dir) => { ws.forEach((w, i) => { const yy = y + i * 9, xx = dir > 0 ? x : x - w; g.fillStyle = CR; g.beginPath(); g.moveTo(xx + 4, yy); g.lineTo(xx + w - 4, yy); g.arc(xx + w - 4, yy + 3.5, 3.5, -PI / 2, PI / 2); g.lineTo(xx + 4, yy + 7); g.arc(xx + 4, yy + 3.5, 3.5, PI / 2, PI * 1.5); g.fill(); g.strokeStyle = '#b8862e'; g.lineWidth = .8; g.stroke(); }); };
  cloud(14, 52, [70, 92, 54], 1); cloud(286, 72, [64, 88, 50], -1);
  // terraces
  const step = (k, flip) => { const top = 104 + k * 18, tip = 10 + k * 19.5; let pts = [[-10, top], [tip, top], [tip, 320], [-10, 320]]; if (flip) pts = mirror(pts);
    g.fillStyle = J[k]; poly(g, pts); g.fill();
    g.strokeStyle = gold(top, top + 4); g.lineWidth = 1.6; g.beginPath(); g.moveTo(flip ? 310 : -10, top); g.lineTo(flip ? 300 - tip : tip, top); g.lineTo(flip ? 300 - tip : tip, 320); g.stroke();
    g.strokeStyle = 'rgba(214,176,90,.45)'; g.lineWidth = .5; for (let s = 4; s < 14; s += 4) { g.beginPath(); g.moveTo(flip ? 310 : -10, top + s); g.lineTo(flip ? 300 - tip + s * 0 : tip, top + s); g.stroke(); } };
  for (let k = 0; k < 7; k++) { step(k, false); step(k, true); }
  // chevrons in the notch
  const cy0 = 232; g.fillStyle = BK; g.fillRect(146.5 - 10, cy0, 27, 80);
  for (let k = 0; k < 6; k++) { const y = cy0 + 8 + k * 11; g.strokeStyle = k % 2 ? P.rgba(CR, .9) : gold(y - 6, y + 6); g.lineWidth = 3; g.beginPath(); g.moveTo(138, y - 6); g.lineTo(150, y + 2); g.lineTo(162, y - 6); g.stroke(); }
  g.strokeStyle = gold(0, 300); g.lineWidth = 1.2; g.beginPath(); g.moveTo(137.5, cy0); g.lineTo(137.5, 300); g.moveTo(162.5, cy0); g.lineTo(162.5, 300); g.stroke();
  grain(g, .1);
});
})();
