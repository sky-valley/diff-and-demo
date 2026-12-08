/* Round seven, part two: Art Deco and Art Nouveau redrawn, an Ottoman miniature (after Matrakçı Nasuh's town views and the Siyer-i Nebi) in place of the tomb painting,
   and a bento-box interface in place of the app icon. */
(() => {
const { SZ, poly, circ, grain, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post;
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const mirrored = (g, fn) => [1, -1].forEach(s => { g.save(); g.translate(150, 0); g.scale(s, 1); g.translate(-150, 0); fn(s); g.restore(); });
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

/* ---------- Art Deco: a 1930s travel poster. A fan of rays, a sun of stepped rings, faceted peaks lit on the side that faces it, a road of gold lines. ---------- */
set('deco', (g, S) => {
  const n = vn2(6101), cx = 150, cy = 198, NAVY = '#0b1626', GOLD = '#e2bd62';
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#0b1626'], [.4, '#16384a'], [.6, '#8f7340'], [.7, '#f1cf84']]); g.fillRect(0, 0, SZ, SZ);
  for (let k = 0; k < 30; k++) { if (k % 2) continue; const a0 = PI + k / 30 * PI, a1 = PI + (k + 1) / 30 * PI; g.fillStyle = rg(g, cx, cy, 50, 330, [[0, 'rgba(250,228,160,.95)'], [.4, 'rgba(226,176,84,.5)'], [1, 'rgba(226,176,84,0)']]); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 340, a0, a1); g.closePath(); g.fill(); }
  // stars
  g.fillStyle = '#f6e7b8'; [[34, 26, 3], [92, 44, 2], [214, 30, 2.4], [270, 54, 3], [150, 20, 2.2], [246, 96, 1.8], [52, 84, 1.8]].forEach(([x, y, s]) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, d = k % 2 ? s * .32 : s * 1.5; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.fill(); });
  // clouds: stacked bars
  mirrored(g, () => { [[18, 64, 70], [30, 73, 80], [10, 82, 58]].forEach(([x, y, w]) => { g.fillStyle = lg(g, 0, y, 0, y + 7, [[0, '#fbf1d2'], [1, '#c9a868']]); rr(g, x, y, w, 7, 3.5); g.fill(); }); });
  // the sun: stepped rings
  [[64, '#f6dfa0'], [56, '#b9853a'], [53, '#f8e9b8'], [44, '#d9a441'], [41, '#fbf0c8'], [31, '#e9b550']].forEach(([rad, c]) => { g.fillStyle = c; circ(g, cx, cy, rad); g.fill(); });
  g.fillStyle = rg(g, cx, cy - 8, 2, 30, [[0, '#fffbe6'], [1, '#f3cd6e']]); circ(g, cx, cy, 28); g.fill();
  // faceted peaks
  const peak = (ax, ay, hw, by, lit, sh) => mirrored(g, () => { const mid = ax + hw * .18;
    g.fillStyle = sh; poly(g, [[ax, ay], [ax - hw, by], [mid, by]]); g.fill();
    g.fillStyle = lg(g, 0, ay, 0, by, [[0, lit[0]], [1, lit[1]]]); poly(g, [[ax, ay], [mid, by], [ax + hw, by]]); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1; for (let t = .28; t < .9; t += .22) { g.beginPath(); g.moveTo(ax + (mid - ax) * t, ay + (by - ay) * t); g.lineTo(ax + hw * t, ay + (by - ay) * t); g.stroke(); }
    g.strokeStyle = GOLD; g.lineWidth = .9; g.beginPath(); g.moveTo(ax - hw, by); g.lineTo(ax, ay); g.lineTo(ax + hw, by); g.moveTo(ax, ay); g.lineTo(mid, by); g.stroke(); });
  peak(36, 90, 66, 236, ['#a9cfc2', '#4f8a88'], '#2c5c66'); peak(92, 126, 50, 236, ['#96c2b6', '#4a8482'], '#2a5660');
  peak(6, 132, 62, 254, ['#5fa898', '#1f5a5c'], '#123a44'); peak(64, 152, 50, 254, ['#58a090', '#1c5456'], '#113640'); peak(110, 174, 46, 254, ['#4f988a', '#1a4e52'], '#10323c');
  // valley floor and road
  g.fillStyle = lg(g, 0, 236, 0, 300, [[0, '#10323c'], [1, '#081c22']]); g.fillRect(0, 240, SZ, 60);
  g.fillStyle = lg(g, 0, 226, 0, 300, [[0, '#fbeab4'], [1, '#c99a44']]); poly(g, [[150, 224], [120, 300], [180, 300]]); g.fill();
  g.strokeStyle = NAVY; g.lineWidth = 1; [-.5, 0, .5].forEach(t => { g.beginPath(); g.moveTo(150, 224); g.lineTo(150 + t * 60, 300); g.stroke(); });
  g.strokeStyle = GOLD; g.lineWidth = .8; mirrored(g, () => { [96, 60, 20, -30, -90].forEach(x => { g.beginPath(); g.moveTo(150, 224); g.lineTo(x, 300); g.stroke(); }); });
  peak(28, 196, 74, 300, ['#1f5a5c', '#0f3238'], '#07181e'); peak(100, 232, 44, 300, ['#1a4e52', '#0c2a30'], '#061418');
  post(g, (d, i, x, y) => { const k = (n(x * 2.6, y * 2.6) - .5) * 16; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Art Nouveau: after Mucha's Zodiac and Moon and Stars panels. One heavy contour round everything, flat muted colour, a mosaic halo, clouds drawn like hair, irises. ---------- */
set('nouveau', (g, S) => {
  const OUT = '#3f2a1c', cx = 150, cy = 124;
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#f1e3c2'], [1, '#ecd0ae']]); g.fillRect(0, 0, SZ, SZ);
  // clouds as ribbons of hair
  const ribbon = (y0, amp, ph, th, col) => { const top = [], bot = []; for (let x = -10; x <= 310; x += 4) { const t = y0 + amp * Math.sin(x / 46 + ph) + .45 * amp * Math.sin(x / 21 + ph * 2.3); top.push([x, t]); bot.push([x, t + th * (.55 + .45 * Math.sin(x / 58 + ph * 1.7))]); }
    g.fillStyle = col; poly(g, [...top, ...bot.slice().reverse()]); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.2; stroke(g, top); stroke(g, bot); g.lineWidth = .45; g.globalAlpha = .6; for (let k = 1; k < 4; k++) stroke(g, top.map(([x, y], i) => [x, y + (bot[i][1] - y) * k / 4])); g.globalAlpha = 1; };
  ribbon(26, 9, .4, 15, '#d6dccb'); ribbon(58, 11, 2.1, 17, '#e6cdb6'); ribbon(92, 10, 4.0, 15, '#cdd6cc'); ribbon(128, 9, 5.4, 14, '#e2c7ae'); ribbon(160, 8, 1.2, 13, '#d6dccb');
  // halo
  g.fillStyle = '#e7cf9a'; circ(g, cx, cy, 94); g.fill();
  const TES = ['#c9744a', '#7f9a6a', '#d9b25a', '#5f7f8a', '#f1e2bf'];
  for (let k = 0; k < 44; k++) { const a0 = k / 44 * TAU, a1 = (k + 1) / 44 * TAU; g.fillStyle = TES[(k * 3) % 5]; g.beginPath(); g.arc(cx, cy, 92, a0, a1); g.arc(cx, cy, 80, a1, a0, true); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = .6; g.stroke();
    if (k % 2 === 0) { const am = (a0 + a1) / 2; g.fillStyle = '#f6ecd0'; circ(g, cx + Math.cos(am) * 86, cy + Math.sin(am) * 86, 1.7); g.fill(); } }
  g.fillStyle = '#f4e7c4'; circ(g, cx, cy, 80); g.fill();
  g.strokeStyle = '#c9a86a'; g.lineWidth = .5; for (let k = 0; k < 96; k++) { const a = k / 96 * TAU, r1 = k % 2 ? 66 : 76; g.beginPath(); g.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke(); }
  for (let k = 0; k < 12; k++) { const a = -PI / 2 + k / 12 * TAU, x = cx + Math.cos(a) * 58, y = cy + Math.sin(a) * 58; g.save(); g.translate(x, y); g.rotate(a + PI / 2); g.fillStyle = k % 2 ? '#c9744a' : '#7f9a6a'; g.strokeStyle = OUT; g.lineWidth = .8;
    g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(5, -4, 5, 4, 0, 9); g.bezierCurveTo(-5, 4, -5, -4, 0, -9); g.fill(); g.stroke(); g.fillStyle = '#f6ecd0'; circ(g, 0, 0, 1.5); g.fill(); g.restore(); }
  g.strokeStyle = OUT; g.lineWidth = 2.6; circ(g, cx, cy, 94); g.stroke(); g.lineWidth = 1.6; circ(g, cx, cy, 80); g.stroke(); g.lineWidth = .8; circ(g, cx, cy, 44); g.stroke();
  g.fillStyle = rg(g, cx - 8, cy - 10, 4, 40, [[0, '#f3b070'], [1, '#d4603a']]); circ(g, cx, cy, 36); g.fill(); g.strokeStyle = OUT; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#f6dcae'; g.lineWidth = .9; circ(g, cx, cy, 30); g.stroke();
  // hills in flowing bands
  const band = (base, depth, col, seed, comb) => { const f = P.ridge({ base, depth, power: 1.6, rough: 5, freq: .02, seed }), pts = P.under(f); g.fillStyle = col; poly(g, pts); g.fill();
    P.clip(g, pts, () => { g.strokeStyle = comb; g.lineWidth = .7; for (let k = 1; k < 9; k++) stroke(g, P.line(x => f(x) + k * 7 + 3 * Math.sin(x / 26 + k))); }); g.strokeStyle = OUT; g.lineWidth = 2.6; g.lineJoin = 'round'; stroke(g, P.line(f)); };
  band(176, 44, '#c2ad74', 6201, '#9c8650'); band(200, 50, '#93a46c', 6202, '#6f8250'); band(228, 48, '#718c5c', 6203, '#55704a'); band(258, 40, '#4f7050', 6204, '#3c5a40');
  // irises
  const petal = (x, y, a, len, w, fill) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = fill; g.strokeStyle = OUT; g.lineWidth = 1.3; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(w, -len * .3, w * 1.1, -len * .8, 0, -len); g.bezierCurveTo(-w * 1.1, -len * .8, -w, -len * .3, 0, 0); g.fill(); g.stroke(); g.lineWidth = .5; g.beginPath(); g.moveTo(0, -2); g.lineTo(0, -len * .8); g.stroke(); g.restore(); };
  const blade = (x, y, tipx, tipy, w) => { g.fillStyle = '#6f8a4a'; g.strokeStyle = OUT; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w + (tipx - x) * .2, (y + tipy) / 2, tipx, tipy); g.quadraticCurveTo(x + w + (tipx - x) * .5, (y + tipy) / 2, x + w, y); g.closePath(); g.fill(); g.stroke(); };
  const iris = (x, top, lean) => { blade(x - 6, 306, x - 22 + lean, top + 50, 5); blade(x + 8, 306, x + 24 + lean, top + 34, 5); blade(x, 306, x + lean * .3 - 4, top + 70, 4);
    g.strokeStyle = OUT; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 306); g.quadraticCurveTo(x + lean, (306 + top) / 2, x + lean * .6, top + 14); g.stroke(); g.strokeStyle = '#7f9a52'; g.lineWidth = 1.8; g.stroke();
    const fx = x + lean * .6, fy = top + 16; petal(fx, fy, 2.2, 22, 8, '#6f5fa8'); petal(fx, fy, -2.2, 22, 8, '#6f5fa8'); petal(fx, fy, PI, 20, 7, '#8272ba'); petal(fx, fy, .5, 20, 7, '#a898d4'); petal(fx, fy, -.5, 20, 7, '#a898d4'); petal(fx, fy, 0, 24, 7.5, '#bcaee0');
    g.fillStyle = '#e8bd55'; g.beginPath(); g.ellipse(fx, fy + 6, 1.8, 5, 0, 0, TAU); g.fill(); };
  mirrored(g, () => { iris(30, 138, -8); iris(62, 190, 8); });
  // corner ornament
  mirrored(g, () => { g.fillStyle = '#5f7f8a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(52, 0); g.arc(0, 0, 52, 0, PI / 2); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 52, 0, PI / 2); g.stroke(); g.strokeStyle = '#e7cf9a'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 46, 0, PI / 2); g.stroke();
    g.fillStyle = '#f1e2bf'; [[14, 14, 2.6], [30, 12, 1.6], [12, 31, 1.6], [28, 28, 2], [40, 20, 1.2], [20, 40, 1.2]].forEach(([x, y, s]) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, d = k % 2 ? s * .4 : s * 1.6; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.fill(); }); });
  grain(g, .06);
});

/* ---------- Ottoman Miniature: after Matrakçı Nasuh's town views (no people, only the place) and the Siyer-i Nebi. A gold sky with curled clouds, pastel rocks piled like scales, a domed town in the valley, cypresses, blossom trees, tulips. ---------- */
FC.CARDS.push({ id: 'miniature', draw(g, S) {
  const r = mulberry(6301), n = vn2(6302), OUT = '#3a2618';
  g.fillStyle = '#d6a63a'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 60, y / 40, 3) - .5) * 40 + (n(x * 2.2, y * 2.2) - .5) * 12; d[i] += k; d[i + 1] += k * .9; d[i + 2] += k * .4; });
  // curled clouds
  const cloud = (x, y, s, dir) => { const bumps = [[0, 0, 9], [11, -5, 10], [24, -3, 9], [35, 2, 7], [-10, 4, 7]]; g.save(); g.translate(x, y); g.scale(s * dir, s);
    g.strokeStyle = '#2f4f8a'; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(40, 6); g.bezierCurveTo(58, 10, 70, 2, 84, 10); g.stroke(); g.strokeStyle = '#f4efe2'; g.lineWidth = 1.8; g.stroke();
    g.fillStyle = '#2f4f8a'; bumps.forEach(([bx, by, br]) => { circ(g, bx, by, br + 1.1); g.fill(); }); g.fillStyle = '#f4efe2'; bumps.forEach(([bx, by, br]) => { circ(g, bx, by, br); g.fill(); }); g.fillRect(-12, 2, 50, 7);
    bumps.forEach(([bx, by, br]) => { g.strokeStyle = '#d98a8a'; g.lineWidth = .9; g.beginPath(); for (let t = 0; t < 4.6; t += .2) { const rad = br * .7 * (1 - t / 5.4); g.lineTo(bx + Math.cos(t + 2.6) * rad, by + Math.sin(t + 2.6) * rad); } g.stroke(); });
    g.strokeStyle = '#2f4f8a'; g.lineWidth = 1; g.beginPath(); g.moveTo(-17, 10); g.lineTo(42, 10); g.stroke(); g.restore(); };
  cloud(34, 40, 1, 1); cloud(262, 30, .9, -1); cloud(214, 74, .7, 1); cloud(92, 78, .62, -1);
  // the sun, with straight and flaming rays by turns
  const sx = 150, sy = 112;
  for (let k = 0; k < 24; k++) { const a = k / 24 * TAU; g.save(); g.translate(sx, sy); g.rotate(a); if (k % 2) { g.fillStyle = '#f6d878'; g.strokeStyle = OUT; g.lineWidth = .6; g.beginPath(); g.moveTo(22, -2.6); g.lineTo(37, 0); g.lineTo(22, 2.6); g.closePath(); g.fill(); g.stroke(); }
    else { g.fillStyle = '#c8442a'; g.strokeStyle = OUT; g.lineWidth = .6; g.beginPath(); g.moveTo(22, -3); g.bezierCurveTo(30, -6, 30, 4, 42, -1); g.bezierCurveTo(32, 7, 30, -1, 22, 3); g.closePath(); g.fill(); g.stroke(); } g.restore(); }
  g.fillStyle = rg(g, sx - 5, sy - 6, 2, 24, [[0, '#fbe7a0'], [1, '#eaa52e']]); circ(g, sx, sy, 23); g.fill(); g.strokeStyle = '#a8381f'; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = OUT; g.lineWidth = .6; circ(g, sx, sy, 19); g.stroke();
  // rocks: lobed, flat colour, a darker rim, tufts and flowers
  const rock = (cx, by, w, h, col, dark, seed) => { const rs = mulberry(seed), pts = [], ph = rs() * 6; for (let t = 0; t <= 1.001; t += .01) { const env = h * Math.pow(Math.sin(PI * t), .62), lobe = .9 + .14 * Math.abs(Math.sin(t * PI * 5.5 + ph)) + .03 * Math.sin(t * PI * 13 + ph * 2); pts.push([cx - w / 2 + w * t, by - env * lobe]); }
    const full = [...pts, [cx + w / 2, 320], [cx - w / 2, 320]]; g.fillStyle = col; poly(g, full); g.fill();
    P.clip(g, full, () => { g.strokeStyle = dark; g.lineJoin = 'round'; g.globalAlpha = .4; g.lineWidth = 16; stroke(g, pts); g.globalAlpha = .55; g.lineWidth = 6; stroke(g, pts); g.globalAlpha = 1;
      g.strokeStyle = dark; g.lineWidth = .7; for (let k = 0; k < 34; k++) { const t = .06 + rs() * .88, i = Math.floor(t * 100), [x, y] = pts[i], d = 4 + rs() * 10; g.beginPath(); g.moveTo(x, y + d); g.lineTo(x + (rs() - .5) * 3, y + d + 5 + rs() * 5); g.stroke(); } });
    g.strokeStyle = OUT; g.lineWidth = 1; stroke(g, pts);
    for (let k = 0; k < 9; k++) { const t = .12 + rs() * .76, i = Math.floor(t * 100), x = pts[i][0], y = pts[i][1] + 16 + rs() * (h * .5); g.strokeStyle = '#3f6a3a'; g.lineWidth = .8; [-.5, 0, .5].forEach(a => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * 5, y - Math.cos(a) * 5); g.stroke(); }); if (k % 3 === 0) { g.fillStyle = k % 2 ? '#c8322a' : '#f4efe2'; circ(g, x, y - 6, 1.3); g.fill(); } } };
  const cypress = (x, y, h) => { g.fillStyle = '#5a3a22'; g.fillRect(x - .8, y - 4, 1.6, 6); g.fillStyle = '#1f4a36'; g.strokeStyle = OUT; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y - h); g.bezierCurveTo(x + h * .2, y - h * .5, x + h * .16, y - 6, x, y - 3); g.bezierCurveTo(x - h * .16, y - 6, x - h * .2, y - h * .5, x, y - h); g.fill(); g.stroke();
    g.strokeStyle = '#3f7a56'; g.lineWidth = .5; for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(x - h * .08, y - h * k / 5.4); g.quadraticCurveTo(x, y - h * k / 5.4 + 3, x + h * .08, y - h * k / 5.4); g.stroke(); } };
  const blossom = (x, y, rad, seed) => { const rs = mulberry(seed); g.strokeStyle = OUT; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - rad, x - 1, y - rad * 1.7); g.stroke(); g.strokeStyle = '#7a5230'; g.lineWidth = 1.4; g.stroke();
    g.fillStyle = '#5f8f5a'; g.strokeStyle = OUT; g.lineWidth = .8; g.beginPath(); for (let k = 0; k <= 40; k++) { const a = k / 40 * TAU, d = rad * (1 + .09 * Math.sin(a * 8)); g.lineTo(x - 1 + Math.cos(a) * d, y - rad * 2.1 + Math.sin(a) * d * .9); } g.fill(); g.stroke();
    for (let k = 0; k < 22; k++) { const a = rs() * TAU, d = Math.sqrt(rs()) * rad * .82; g.fillStyle = k % 3 ? '#f4b0be' : '#fbf3e6'; circ(g, x - 1 + Math.cos(a) * d, y - rad * 2.1 + Math.sin(a) * d * .9, 1.5); g.fill(); } };
  rock(34, 214, 168, 128, '#b9a3cf', '#7a62a0', 11); rock(268, 214, 168, 124, '#9fc0d6', '#5a86a8', 12);
  cypress(52, 104, 26); cypress(246, 108, 24);
  rock(84, 238, 132, 86, '#e8a9a0', '#b8605a', 13); rock(218, 238, 132, 90, '#e6cf9a', '#b08e4a', 14);
  cypress(96, 168, 22); cypress(204, 166, 22); cypress(226, 172, 17);
  // valley ground
  g.fillStyle = '#b6c88a'; g.beginPath(); g.moveTo(-5, 250); g.quadraticCurveTo(150, 216, 305, 250); g.lineTo(305, 305); g.lineTo(-5, 305); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = .9; g.beginPath(); g.moveTo(-5, 250); g.quadraticCurveTo(150, 216, 305, 250); g.stroke();
  // the town
  const wall = (x, y, w, h, c) => { g.fillStyle = c; g.strokeStyle = OUT; g.lineWidth = .8; g.fillRect(x, y - h, w, h); g.strokeRect(x, y - h, w, h); };
  const dome = (x, y, rad, c = '#2f9a9a') => { g.fillStyle = c; g.strokeStyle = OUT; g.lineWidth = .8; g.beginPath(); g.moveTo(x - rad, y); g.bezierCurveTo(x - rad, y - rad * 1.3, x + rad, y - rad * 1.3, x + rad, y); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#d6a63a'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - rad); g.lineTo(x, y - rad - 4); g.stroke(); g.fillStyle = '#d6a63a'; circ(g, x, y - rad - 4.6, 1); g.fill(); };
  const minaret = (x, y, h) => { wall(x - 1.6, y, 3.2, h, '#f6eedc'); g.fillStyle = '#f6eedc'; g.fillRect(x - 2.6, y - h * .68, 5.2, 1.8); g.strokeRect(x - 2.6, y - h * .68, 5.2, 1.8); g.fillStyle = '#2f5f9a'; g.beginPath(); g.moveTo(x - 2.2, y - h); g.lineTo(x, y - h - 9); g.lineTo(x + 2.2, y - h); g.closePath(); g.fill(); g.stroke(); };
  const door = (x, y, w, h) => { g.fillStyle = '#4a2f2a'; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); };
  minaret(124, 240, 36); minaret(176, 240, 36);
  wall(104, 242, 18, 13, '#e9b8a8'); dome(113, 229, 7, '#3f7fb0'); wall(178, 242, 18, 12, '#f1e2c4'); dome(187, 230, 6.4, '#3f7fb0');
  wall(130, 243, 40, 20, '#f1d6c0'); wall(138, 223, 24, 8, '#e9b8a8'); dome(150, 215, 12); dome(134, 223, 4.6); dome(166, 223, 4.6);
  door(150, 243, 7, 11); door(113, 242, 4, 7); door(187, 242, 4, 6.5); g.fillStyle = '#4a2f2a'; [136, 164].forEach(x => g.fillRect(x - 1.2, 229, 2.4, 4.4)); g.fillStyle = '#c8442a'; g.fillRect(130, 240.4, 40, 1.4);
  rock(26, 268, 124, 64, '#a9cfae', '#5f946a', 15); rock(276, 268, 124, 60, '#eab59a', '#b8704a', 16);
  blossom(40, 222, 13, 21); blossom(262, 226, 12, 22); cypress(74, 236, 18); cypress(230, 238, 18);
  // tulips along the bottom
  [86, 112, 138, 164, 190, 216].forEach((x, k) => { const y = 296, top = 270 + (k % 2) * 5; g.strokeStyle = '#2f6a3a'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, y + 6); g.quadraticCurveTo(x + (k % 2 ? 3 : -3), (y + top) / 2, x, top + 6); g.stroke();
    g.fillStyle = '#3f7a46'; g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + 9, y - 8, x + 7, y - 16); g.quadraticCurveTo(x + 3, y - 6, x, y + 4); g.fill(); g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x - 9, y - 6, x - 6, y - 13); g.quadraticCurveTo(x - 3, y - 5, x, y + 4); g.fill();
    g.fillStyle = k % 3 === 1 ? '#f4efe2' : '#c8322a'; g.strokeStyle = OUT; g.lineWidth = .6; g.beginPath(); g.moveTo(x, top + 8); g.bezierCurveTo(x - 6, top + 6, x - 5, top - 2, x - 4, top - 5); g.lineTo(x - 1.4, top); g.lineTo(x, top - 6); g.lineTo(x + 1.4, top); g.lineTo(x + 4, top - 5); g.bezierCurveTo(x + 5, top - 2, x + 6, top + 6, x, top + 8); g.fill(); g.stroke(); });
  for (let k = 0; k < 26; k++) { const x = 70 + r() * 160, y = 252 + r() * 22; if (x > 100 && x < 200 && y < 246) continue; g.strokeStyle = '#4f7a46'; g.lineWidth = .7; [-.5, 0, .5].forEach(a => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * 4, y - Math.cos(a) * 4); g.stroke(); }); }
  grain(g, .07);
} });

/* ---------- Bento: an interface laid out like a lunch box. Rounded tiles on one grid, each holding one thing. ---------- */
FC.CARDS.push({ id: 'bento', draw(g, S) {
  const pad = 13, gap = 8, u = (300 - pad * 2 - gap * 2) / 3, at = k => pad + k * (u + gap), R = 15, F = 'Archivo, "Helvetica Neue", Arial, sans-serif', M = '"DM Mono", monospace';
  g.fillStyle = lg(g, 0, 0, 300, 300, [[0, '#f0f0f3'], [1, '#e3e4ea']]); g.fillRect(0, 0, SZ, SZ);
  const tile = (c, r0, cw, rh, fill, body) => { const x = at(c), y = at(r0), w = cw * u + (cw - 1) * gap, h = rh * u + (rh - 1) * gap;
    g.save(); g.shadowColor = 'rgba(30,34,60,.16)'; g.shadowBlur = 9 * S; g.shadowOffsetY = 3 * S; g.fillStyle = typeof fill === 'function' ? fill(x, y, w, h) : fill; rr(g, x, y, w, h, R); g.fill(); g.restore();
    g.save(); rr(g, x, y, w, h, R); g.clip(); body(x, y, w, h); g.restore(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = .8; rr(g, x + .4, y + .4, w - .8, h - .8, R); g.stroke(); };
  const text = (t, x, y, font, col, al = 'left') => { g.font = font; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(t, x, y); };
  // the scene
  tile(0, 0, 2, 2, (x, y, w, h) => lg(g, 0, y, 0, y + h, [[0, '#3b4a9e'], [.45, '#e58a8a'], [.72, '#fbc874']]), (x, y, w, h) => { const mx = x + w / 2, sy = y + h * .56;
    g.fillStyle = rg(g, mx, sy, 4, 70, [[0, 'rgba(255,240,190,.9)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(x, y, w, h); g.fillStyle = '#fff3c4'; circ(g, mx, sy, 20); g.fill();
    [['#7a5aa0', .58, .2], ['#4a3f8a', .68, .16], ['#2a2a5e', .8, .12]].forEach(([c, t, d]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h * (t - d)); g.bezierCurveTo(x + w * .3, y + h * (t - d), mx - 14, y + h * (t + .1), mx, y + h * (t + .1)); g.bezierCurveTo(mx + 14, y + h * (t + .1), x + w * .7, y + h * (t - d), x + w, y + h * (t - d)); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); g.fill(); });
    text('Sky Valley', x + 14, y + 26, `800 15px ${F}`, '#fff'); text('GOLDEN HOUR', x + 14, y + 39, `500 7px ${M}`, 'rgba(255,255,255,.8)');
    g.fillStyle = 'rgba(255,255,255,.22)'; rr(g, x + w - 58, y + 13, 44, 17, 8.5); g.fill(); text('LIVE', x + w - 31, y + 24.6, `500 7px ${M}`, '#fff', 'center'); g.fillStyle = '#7dffb0'; circ(g, x + w - 48, y + 21.5, 2.2); g.fill(); });
  // temperature
  tile(2, 0, 1, 1, '#17181d', (x, y, w, h) => { g.fillStyle = '#fbc874'; circ(g, x + 19, y + 20, 6); g.fill(); g.strokeStyle = '#fbc874'; g.lineWidth = 1.4; g.lineCap = 'round'; for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.beginPath(); g.moveTo(x + 19 + Math.cos(a) * 8.6, y + 20 + Math.sin(a) * 8.6); g.lineTo(x + 19 + Math.cos(a) * 11, y + 20 + Math.sin(a) * 11); g.stroke(); }
    text('18\u00b0', x + 12, y + h - 24, `800 30px ${F}`, '#fff'); text('CLEAR', x + 13, y + h - 12, `500 7px ${M}`, '#8a8d99'); });
  // sunrise to sunset
  tile(2, 1, 1, 1, '#fbd774', (x, y, w, h) => { const mx = x + w / 2, by = y + h - 30; g.strokeStyle = '#17181d'; g.lineWidth = 1.4; g.setLineDash([2, 3.4]); g.beginPath(); g.arc(mx, by, 29, PI, 0); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(x + 10, by); g.lineTo(x + w - 10, by); g.stroke();
    const a = PI + PI * .68; g.fillStyle = '#17181d'; circ(g, mx + Math.cos(a) * 29, by + Math.sin(a) * 29, 5.4); g.fill(); text('06:12', x + 11, y + h - 12, `500 7.5px ${M}`, '#17181d'); text('17:48', x + w - 11, y + h - 12, `500 7.5px ${M}`, '#17181d', 'right'); });
  // palette
  tile(0, 2, 1, 1, '#ffffff', (x, y, w, h) => { text('PALETTE', x + 12, y + 20, `500 7px ${M}`, '#8a8d99'); ['#3b4a9e', '#e58a8a', '#fbc874', '#2a2a5e'].forEach((c, k) => { g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 2; circ(g, x + 22 + k * 14.5, y + 46, 11.5); g.fill(); g.stroke(); }); text('4 inks', x + 12, y + h - 12, `800 11px ${F}`, '#17181d'); });
  // the ridge as bars
  tile(1, 2, 1, 1, '#2f6f5a', (x, y, w, h) => { text('RIDGE', x + 12, y + 20, `500 7px ${M}`, 'rgba(255,255,255,.7)'); for (let k = 0; k < 9; k++) { const d = Math.abs(k - 4) / 4, bh = 10 + 34 * Math.pow(d, .8); g.fillStyle = k === 4 ? '#fbd774' : '#bfe6c8'; rr(g, x + 11 + k * 7.4, y + h - 12 - bh, 5, bh, 2.5); g.fill(); } });
  // count
  tile(2, 2, 1, 1, '#c9b8f0', (x, y, w, h) => { text('68', x + 11, y + 48, `800 34px ${F}`, '#17181d'); text('FILTERS', x + 12, y + 61, `500 7px ${M}`, '#4a3f8a'); g.fillStyle = '#17181d'; rr(g, x + w - 38, y + h - 23, 27, 14, 7); g.fill(); g.fillStyle = '#fff'; circ(g, x + w - 18, y + h - 16, 5); g.fill(); });
} });
/* ---------- Constructivist: after Lissitzky's Beat the Whites with the Red Wedge and Rodchenko's posters. Three inks, ruler and compass only, everything on two diagonals, type used as a shape. ---------- */
set('construct', (g, S) => {
  const n = vn2(6501), K = '#191817', RED = '#d2322a', CR = '#ebe1cb', sx = 150, sy = 126, aL = Math.atan2(118, 160), aR = -Math.atan2(88, 160);
  g.fillStyle = CR; g.fillRect(0, 0, SZ, SZ);
  // drafting lines
  g.strokeStyle = K; g.lineWidth = .6; g.beginPath(); g.moveTo(0, sy); g.lineTo(300, sy); g.moveTo(sx, 0); g.lineTo(sx, 300); g.stroke(); circ(g, sx, sy, 74); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.arc(sx, sy, 60, PI * .98, PI * 1.72); g.stroke();
  // the sun and the wedge that enters it
  g.fillStyle = RED; circ(g, sx, sy, 47); g.fill();
  g.fillStyle = CR; poly(g, [[312, -22], [312, 40], [sx - 6, sy + 4]]); g.fill(); g.fillStyle = K; poly(g, [[312, -10], [312, 26], [sx + 8, sy - 2]]); g.fill();
  // rays as bars
  const bar = (x, y, w, h, c, a = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(0, -h / 2, w, h); g.restore(); };
  [[-2.2, 62, 44, 5, K], [-2.5, 62, 70, 2.4, RED], [-1.9, 62, 30, 2.4, K], [-2.85, 62, 52, 5, RED], [-1.62, 62, 22, 5, K]].forEach(([a, d, w, h, c]) => bar(sx + Math.cos(a) * d, sy + Math.sin(a) * d, w, h, c, a));
  // the valley: black ground, a red band down the far slope
  g.fillStyle = K; poly(g, [[-10, 140], [150, 258], [310, 170], [310, 310], [-10, 310]]); g.fill();
  g.fillStyle = RED; poly(g, [[150, 258], [310, 170], [310, 190], [150, 278]]); g.fill();
  g.strokeStyle = CR; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-10, 160); g.lineTo(150, 278); g.moveTo(-10, 168); g.lineTo(120, 264); g.stroke();
  g.fillStyle = CR; circ(g, 60, 262, 7); g.fill(); g.fillStyle = K; circ(g, 60, 262, 3); g.fill(); bar(22, 284, 16, 16, RED, .64);
  // type as shape
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.save(); g.translate(8, 124); g.rotate(aL); g.fillStyle = K; g.font = '800 46px Archivo, "Arial Black", sans-serif'; g.fillText('SKY', 0, 0); g.restore();
  g.save(); g.translate(176, 290); g.rotate(aR); g.fillStyle = CR; g.font = '800 25px Archivo, "Arial Black", sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '2px'; g.fillText('VALLEY', 0, 0); g.restore(); if ('letterSpacing' in g) g.letterSpacing = '0px';
  bar(14, 22, 52, 4, K); bar(14, 31, 34, 4, K); bar(14, 40, 16, 4, RED); bar(232, 108, 12, 12, RED, .5);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.2, y / 2.2, 2) - .5) * 18 + (fbm(n, x / 40, y / 40, 2) - .5) * 10; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});
})();

/* ---------- Intro card, told in three steps: the code, what the code describes, and the painting it becomes. ---------- */
(() => {
  const { SZ, poly, circ } = FC.H, P = window.FCP, paint = FC.CARDS[FC.byId('gouache')].draw;
  P.set('intro', (g, S) => {
    paint(g, S);
    const A = [[0, 0], [112, 0], [86, 300], [0, 300]], B = [[112, 0], [214, 0], [188, 300], [86, 300]];
    // step two: the geometry the code describes, drawn as a blueprint
    g.save(); poly(g, B); g.clip(); g.fillStyle = '#1d3a66'; g.fillRect(0, 0, SZ, SZ);
    g.fillStyle = 'rgba(255,255,255,.16)'; for (let y = 10; y < 300; y += 14) for (let x = 6; x < 300; x += 14) { circ(g, x, y, .6); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .5; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(0, 168); g.lineTo(300, 168); g.moveTo(150, 0); g.lineTo(150, 300); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#f6f1e4'; g.lineWidth = 1.1; circ(g, 150, 168, 30); g.stroke(); g.fillStyle = '#f6f1e4'; circ(g, 150, 168, 1.6); g.fill();
    [[150, 60, 1], [178, 80, 1.3], [210, 90, 1.7], [240, 95, 2.4]].forEach(([b, d, p], i) => { g.strokeStyle = '#f6f1e4'; g.lineWidth = 1.1; g.beginPath(); P.line(P.ridge({ base: b, depth: d, power: p, rough: 8, seed: 200 + i })).forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); });
    g.font = '500 6.4px "DM Mono", monospace'; g.fillStyle = '#9fc0ee'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('r = 30', 154, 134); g.fillText('x 150', 153, 34); g.fillText('y 168', 104, 164);
    g.restore();
    // step one: the code
    g.save(); poly(g, A); g.clip(); g.fillStyle = '#17181d'; g.fillRect(0, 0, SZ, SZ);
    const lines = [['// sky valley', '#6b7280'], ["sky('#e7b48c')", '#8fc7ee'], ['sun(150,168,30)', '#f28a4a'], ['', ''], ['for (k of 4) {', '#e6e1d4'], [' r = ridge(k)', '#f0b24a'], [' coat(r, k)', '#8fc48a'], ['}', '#e6e1d4'], ['', ''], ['grain(0.12)', '#c7a6e8'], ['', ''], ['// change one', '#6b7280'], ['// number and', '#6b7280'], ['// repaints', '#6b7280']];
    g.font = '500 8.4px "DM Mono", monospace'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    lines.forEach(([t, c], i) => { g.fillStyle = '#3f424c'; g.fillText(String(i + 1).padStart(2, ' '), 6, 40 + i * 16.5); g.fillStyle = c || '#fff'; g.fillText(t, 21, 40 + i * 16.5); });
    g.restore();
    g.strokeStyle = '#f6f1e4'; g.lineWidth = 2; g.beginPath(); g.moveTo(112, 0); g.lineTo(86, 300); g.moveTo(214, 0); g.lineTo(188, 300); g.stroke();
    // 1, 2, 3
    g.font = '500 7px "DM Mono", monospace'; g.textAlign = 'left'; [['1 CODE', 8, '#8a8d99'], ['2 SHAPES', 116, '#9fc0ee'], ['3 PAINT', 222, '#5a3a2a']].forEach(([t, x, c]) => { g.fillStyle = c; g.fillText(t, x, 16); });
  });
})();
