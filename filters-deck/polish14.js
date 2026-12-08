/* Round six, part two: Pattern Repeat, Impasto, Art Nouveau, Fauve, Constructivist, Art Deco, Mid-century from references;
   Stained Glass after a copper-foil panel; Charcoal's sun; Colorway; App Icon; Neon; Holo Sticker. */
(() => {
const { SZ, poly, circ, grain, circlePts, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post, ramp = P.ramp, dab = P.dab, jit = P.jit;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const put = (d, i, [R, G, B], a = 1) => { d[i] = d[i] * (1 - a) + R * a; d[i + 1] = d[i + 1] * (1 - a) + G * a; d[i + 2] = d[i + 2] * (1 - a) + B * a; };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mirror = pts => pts.map(([x, y]) => [300 - x, y]);
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);

/* ---------- Pattern Repeat: after Morris's Acanthus and Strawberry Thief. Dense, mirrored, nothing left empty: scrolling leaves, a marigold sun in each notch, small flowers and dotted stems between. ---------- */
set('morris', (g, S) => {
  const r = mulberry(4101), GND = '#18233f', L1 = '#5f9186', L2 = '#a3c4a8', DK = '#274a4a', RED = '#c2453a', PNK = '#e7a59a', YEL = '#e8bd55', PB = '#8fb4d0', W = '#f1ead6';
  g.fillStyle = GND; g.fillRect(0, 0, SZ, SZ);
  const leaf = (x0, y0, ang, len, w, bend, c1 = L1, c2 = L2) => { const ca = Math.cos(ang), sa = Math.sin(ang);
    const sp = t => { const s = len * t, b = bend * len * Math.sin(PI * t * .95); return [x0 + ca * s - sa * b, y0 + sa * s + ca * b]; };
    const side = sgn => { const pts = []; for (let t = 0; t <= 1.0001; t += .0125) { const [x, y] = sp(t), [x2, y2] = sp(Math.min(1, t + .01)), nx = -(y2 - y), ny = x2 - x, nl = Math.hypot(nx, ny) || 1, lobe = .62 + .38 * Math.abs(Math.sin(PI * (t * 5 + (sgn > 0 ? .25 : 0)))), ww = w * Math.sin(PI * t) ** .6 * (1 - .3 * t) * lobe; pts.push([x + nx / nl * ww * sgn, y + ny / nl * ww * sgn]); } return pts; };
    const A = side(1), B = side(-1), mid = []; for (let t = 0; t <= 1.0001; t += .0125) mid.push(sp(t));
    g.fillStyle = DK; g.strokeStyle = DK; g.lineWidth = 2; g.lineJoin = 'round'; poly(g, [...A, ...B.slice().reverse()]); g.fill(); g.stroke();
    g.fillStyle = c1; poly(g, [...A, ...mid.slice().reverse()]); g.fill(); g.fillStyle = c2; poly(g, [...B, ...mid.slice().reverse()]); g.fill();
    g.strokeStyle = DK; g.lineWidth = .7; for (let k = 8; k < 76; k += 8) { g.beginPath(); g.moveTo(mid[k - 5][0], mid[k - 5][1]); g.lineTo(A[k][0], A[k][1]); g.moveTo(mid[k - 5][0], mid[k - 5][1]); g.lineTo(B[k][0], B[k][1]); g.stroke(); }
    g.lineWidth = 1.2; stroke(g, mid); g.fillStyle = W; for (let k = 4; k < 78; k += 5) { circ(g, mid[k][0], mid[k][1], .7); g.fill(); } };
  const flower = (x, y, R, c1, c2, n = 14) => { g.fillStyle = DK; circ(g, x, y, R * 1.06); g.fill(); for (let k = 0; k < n; k++) { const a = k / n * TAU; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c1; g.beginPath(); g.ellipse(R * .62, 0, R * .42, R * .2, 0, 0, TAU); g.fill(); g.restore(); }
    for (let k = 0; k < n - 4; k++) { const a = k / (n - 4) * TAU + .2; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c2; g.beginPath(); g.ellipse(R * .36, 0, R * .25, R * .13, 0, 0, TAU); g.fill(); g.restore(); }
    g.fillStyle = '#6e2a22'; circ(g, x, y, R * .2); g.fill(); g.fillStyle = W; for (let k = 0; k < 6; k++) { circ(g, x + Math.cos(k) * R * .1, y + Math.sin(k) * R * .1, .6); g.fill(); } };
  const small = (x, y, c) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU - PI / 2; g.fillStyle = c; circ(g, x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4, 2.6); g.fill(); } g.fillStyle = YEL; circ(g, x, y, 1.6); g.fill(); };
  const dots = (x0, y0, x1, y1, bend) => { g.fillStyle = PB; for (let t = 0; t <= 1; t += .08) { const x = x0 + (x1 - x0) * t + Math.sin(t * PI) * bend, y = y0 + (y1 - y0) * t; circ(g, x, y, .8); g.fill(); } };
  const motif = (ox, oy) => { g.save(); g.translate(ox, oy);
    [-1, 1].forEach(s => { g.save(); g.translate(75, 0); g.scale(s, 1); g.translate(-75, 0);
      dots(75, 150, 44, 96, -10); dots(75, 60, 40, 10, 8);
      leaf(75, 146, -PI + .2, 62, 15, -.34, '#3f6f78', '#7fa9a6');
      leaf(73, 122, -PI + .72, 96, 23, .3);
      leaf(70, 70, -PI + 1.25, 46, 11, -.3, '#3f6f78', '#7fa9a6');
      small(22, 142, PNK); small(14, 60, PB); small(46, 18, PNK);
      g.fillStyle = RED; g.beginPath(); g.ellipse(52, 48, 3, 5, -.5, 0, TAU); g.fill(); g.fillStyle = L2; g.beginPath(); g.ellipse(53, 52, 3.4, 2, -.5, 0, PI); g.fill();
      g.restore(); });
    g.strokeStyle = DK; g.lineWidth = 3.4; g.beginPath(); g.moveTo(75, 150); g.lineTo(75, 96); g.stroke(); g.strokeStyle = L1; g.lineWidth = 1.6; g.stroke();
    flower(75, 84, 24, RED, YEL); small(75, 30, W); small(75, 132, YEL);
    g.restore(); };
  // a quieter layer underneath, as Morris printed: tone-on-tone sprays so no ground is left bare
  const spray = (x0, y0, x1, y1, bend) => { const pt = t => { const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend, u = 1 - t; return [u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1]; };
    g.strokeStyle = '#2c4670'; g.lineWidth = 1; g.beginPath(); for (let t = 0; t <= 1.001; t += .05) g.lineTo(...pt(t)); g.stroke();
    for (let k = 1; k < 9; k++) { const t = k / 9, [x, y] = pt(t), [x2, y2] = pt(t + .02), a = Math.atan2(y2 - y, x2 - x) + (k % 2 ? .9 : -.9); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = k % 2 ? '#24406a' : '#2c4f78'; g.beginPath(); g.ellipse(6, 0, 6.4, 2.5, 0, 0, TAU); g.fill(); g.restore(); }
    const [ex, ey] = pt(1); g.fillStyle = '#3f6490'; [[0, 0], [3, -2], [1, 3]].forEach(([dx, dy]) => { circ(g, ex + dx, ey + dy, 1.5); g.fill(); }); };
  const under = (ox, oy) => { g.save(); g.translate(ox, oy); [-1, 1].forEach(s => { g.save(); g.translate(75, 0); g.scale(s, 1); g.translate(-75, 0);
    spray(4, 6, 62, 36, .3); spray(6, 96, 50, 60, -.3); spray(36, 148, 66, 104, .25); spray(2, 44, 30, 84, .35); spray(60, 2, 30, 24, -.3); spray(8, 128, 40, 118, .3); g.restore(); }); g.restore(); };
  for (let c = -1; c < 3; c++) for (let rr = -1; rr < 3; rr++) under(c * 150, rr * 150 + (((c % 2) + 2) % 2) * 75);
  for (let c = -1; c < 3; c++) for (let rr = -1; rr < 3; rr++) motif(c * 150, rr * 150 + (((c % 2) + 2) % 2) * 75);
  grain(g, .13);
});

/* ---------- Impasto: after Van Gogh's Wheatfield with Cypresses. Turquoise sky in rolling cloud, blue hills, a cypress, wheat bending into the valley, every stroke with a lit edge. ---------- */
set('impasto', (g, S) => {
  const r = mulberry(4201), n = vn2(4202);
  g.fillStyle = '#3f7fa8'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 150, depth: 52, power: 1, rough: 12, seed: 4203 }), near = P.ridge({ base: 196, depth: 74, power: 1.5, rough: 7, seed: 4205 });
  const imp = (x, y, a, len, w, col, amt = 26) => { dab(g, x, y, a, len, w, col, r, { amt, alpha: .95, curve: (r() - .5) * 3 }); const ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
    g.globalAlpha = .45; g.lineWidth = .7; g.strokeStyle = '#fffbe8'; g.beginPath(); g.moveTo(x - nx * w * .5, y - ny * w * .5); g.lineTo(x + ca * len * .9 - nx * w * .5, y + sa * len * .9 - ny * w * .5); g.stroke();
    g.strokeStyle = '#141c38'; g.globalAlpha = .4; g.beginPath(); g.moveTo(x + nx * w * .55, y + ny * w * .55); g.lineTo(x + ca * len + nx * w * .55, y + sa * len + ny * w * .55); g.stroke(); g.globalAlpha = 1; };
  // sky: strokes follow a rolling field; clouds where the noise is high
  const sx = 150, sy = 104;
  for (let j = 0; j < 30; j++) for (let i = 0; i < 26; i++) { const x = i * 12 + r() * 10 - 6, y = j * 7 + r() * 6 - 4; if (y > far(x) + 4) continue; const ds = Math.hypot(x - sx, y - sy);
    const e = 2, ang = Math.atan2(fbm(n, x / 44, (y + e) / 30, 3) - fbm(n, x / 44, (y - e) / 30, 3), -(fbm(n, (x + e) / 44, y / 30, 3) - fbm(n, (x - e) / 44, y / 30, 3))), cl = fbm(n, x / 44, y / 30, 3);
    if (ds < 46) { const a = Math.atan2(y - sy, x - sx) + PI / 2; imp(x, y, a, 10 + r() * 6, 4.4, ds < 18 ? '#f6d23a' : ds < 32 ? (r() < .6 ? '#f3dc7a' : '#f1b83a') : (r() < .5 ? '#e9e4b8' : '#9fd0cf'), 20); continue; }
    const col = cl > .6 ? (r() < .7 ? '#eef0e6' : '#c9dcdf') : cl > .5 ? (r() < .5 ? '#8fc3cc' : '#bcd9d6') : ['#2f77b0', '#3c8fc0', '#2a5f9c', '#4fa4c4'][Math.floor(r() * 4)];
    imp(x, y, ang, 11 + r() * 8, 4.6, col); }
  // far hills: blues and violets along the slope
  for (let j = 0; j < 12; j++) for (let x = -6; x < 306; x += 9) { const y = far(x) + 3 + j * 6 + r() * 4; if (y > near(x) + 3) continue; imp(x + r() * 5, y, slope(far, x) + (r() - .5) * .3, 10 + r() * 6, 4.4, ['#2c4fa0', '#3a64b4', '#5a6fc0', '#274088', '#4f8fb8'][Math.floor(r() * 5)]); }
  for (let x = -6; x < 306; x += 7) imp(x, far(x), slope(far, x), 9, 2.4, '#14204f', 10);
  // wheat: ochre and yellow, bending toward the notch
  for (let j = 0; j < 22; j++) for (let x = -6; x < 306; x += 8) { const y = near(x) + 3 + j * 5.4 + r() * 4; if (y > 304) continue; const lean = (x < 150 ? 1 : -1) * (.5 + r() * .5), d = (y - near(x)) / 100;
    imp(x + r() * 5, y, -PI / 2 + lean + (r() - .5) * .4, 9 + r() * 7, 3.6, d > .5 && r() < .35 ? ['#5f8a3a', '#3f6f3a'][Math.floor(r() * 2)] : ['#e8b83a', '#f3d45a', '#d99a2e', '#c98a2a', '#f1e08a'][Math.floor(r() * 5)]); }
  for (let x = -6; x < 306; x += 7) imp(x, near(x), slope(near, x), 9, 2.2, '#3a4a1f', 10);
  // the cypress
  for (let i = 0; i < 90; i++) { const t = r(), y = near(52) + 8 - t * 118, hw = 13 * Math.sin(PI * Math.min(1, t * 1.05)) ** .7 + 1, x = 52 + (r() - .5) * 2 * hw; imp(x, y, -PI / 2 + (x - 52) * .04 + (r() - .5) * .5, 10 + r() * 7, 3.4, ['#12301f', '#1c4a2c', '#0e2418', '#2f6a3a', '#152a3a'][Math.floor(r() * 5)], 16); }
  grain(g, .05);
});

/* ---------- Art Nouveau: after Mucha's Zodiac. The same halo and combed hills, with medallions round the ring and ornament in the corners. ---------- */
const nouveauBase = FC.CARDS[FC.byId('nouveau')].draw;
set('nouveau', (g, S) => {
  nouveauBase(g, S);
  const OUT = '#4a3122', cx = 150, cy = 122;
  // twelve medallions round the ring, each a small sign of the sky
  for (let k = 0; k < 12; k++) { const a = -PI / 2 + k / 12 * TAU, x = cx + Math.cos(a) * 91, y = cy + Math.sin(a) * 91; if (y > 196) continue;
    g.fillStyle = '#f1e2bf'; circ(g, x, y, 8.4); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = '#b8955c'; g.lineWidth = .6; circ(g, x, y, 6.4); g.stroke();
    g.fillStyle = k % 3 === 0 ? '#d4683c' : k % 3 === 1 ? '#7f8f5a' : '#c9a24a'; g.strokeStyle = OUT; g.lineWidth = .6;
    if (k % 3 === 0) { circ(g, x, y, 2.6); g.fill(); g.stroke(); for (let j = 0; j < 8; j++) { const b = j / 8 * TAU; g.beginPath(); g.moveTo(x + Math.cos(b) * 3.4, y + Math.sin(b) * 3.4); g.lineTo(x + Math.cos(b) * 5, y + Math.sin(b) * 5); g.stroke(); } }
    else if (k % 3 === 1) { g.beginPath(); g.arc(x, y, 3.8, .6, PI * 1.7); g.arc(x + 1.6, y - .6, 3, PI * 1.6, .7, true); g.closePath(); g.fill(); g.stroke(); }
    else { g.beginPath(); for (let j = 0; j < 10; j++) { const b = -PI / 2 + j * PI / 5, rr = j % 2 ? 1.7 : 4.2; g.lineTo(x + Math.cos(b) * rr, y + Math.sin(b) * rr); } g.closePath(); g.fill(); g.stroke(); } }
  // corner ornament: a whiplash stem and a stylised bloom
  [1, -1].forEach(s => { g.save(); g.translate(150, 0); g.scale(s, 1); g.translate(-150, 0);
    g.strokeStyle = OUT; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(-4, 8); g.bezierCurveTo(30, 4, 50, 26, 30, 40); g.bezierCurveTo(16, 50, 6, 36, 16, 30); g.bezierCurveTo(22, 27, 27, 32, 23, 36); g.stroke();
    g.lineWidth = 1.3; g.beginPath(); g.moveTo(-4, 20); g.bezierCurveTo(6, 30, 2, 52, 10, 66); g.stroke();
    [[10, 70, 0], [38, 12, -.9]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); [-.7, 0, .7].forEach(b => { g.save(); g.rotate(b); g.fillStyle = b ? '#d98a6a' : '#e8a888'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-4, 4, -3, 11, 0, 13); g.bezierCurveTo(3, 11, 4, 4, 0, 0); g.fill(); g.strokeStyle = OUT; g.lineWidth = .9; g.stroke(); g.restore(); }); g.fillStyle = '#c9a24a'; circ(g, 0, 0, 1.8); g.fill(); g.restore(); });
    g.restore(); });
});

/* ---------- Fauve: after Derain at Collioure. Short blocks of pure colour, the canvas left bare between them, mountains drawn in dark blue line, trees with red trunks. ---------- */
set('fauve', (g, S) => {
  const r = mulberry(4401), n = vn2(4402);
  g.fillStyle = '#efe6d0'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2, y / 2, 2) - .5) * 14 + Math.sin(x * 2.4) * Math.sin(y * 2.4) * 3; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
  const far = P.ridge({ base: 132, depth: 66, power: 1, rough: 14, seed: 4403 }), mid = P.ridge({ base: 176, depth: 66, power: 1.3, rough: 9, seed: 4405 }), near = P.ridge({ base: 226, depth: 56, power: 1.8, rough: 6, seed: 4407 });
  const pick = a => a[Math.floor(r() * a.length)];
  g.fillStyle = '#e8472a'; circ(g, 150, 96, 24); g.fill();
  const block = (x, y, a, len, w, c) => dab(g, x, y, a, len * 1.35, w * 1.25, c, r, { amt: 14, alpha: .97 });
  for (let j = 0; j < 36; j++) for (let i = 0; i < 24; i++) { const x = i * 14 + (j % 2) * 7 + r() * 4 - 10, y = j * 8.6 + r() * 3; if (r() < .06) continue; const ds = Math.hypot(x + 7 - 150, y - 96);
    if (y < far(x) - 3) { if (ds < 27) block(x, y, Math.atan2(y - 96, x + 7 - 150) + PI / 2, 9, 7, pick(['#e3342a', '#ee5a2a', '#e3342a', '#f08a2e'])); else if (ds < 34) continue; else block(x, y, (r() - .5) * .3, 10, 6, y < 50 ? pick(['#f2a23a', '#ee7f3a', '#f3b0a8', '#f6cf5a']) : pick(['#f6cf5a', '#f8dd7a', '#f2a23a', '#f6c0a0'])); }
    else if (y < mid(x) - 2) block(x, y, slope(far, x) + (r() - .5) * .3, 10, 6, pick(['#2c58c4', '#4f46b4', '#2c9ab8', '#7a5ed0', '#2c58c4', '#3a7ad8']));
    else if (y < near(x) - 2) block(x, y, slope(mid, x) + (r() - .5) * .3, 10, 6, pick(['#ee7f3a', '#e5482e', '#f2c53c', '#e96a8e', '#f6a23a', '#c8d048']));
    else block(x, y, slope(near, x) + (r() - .5) * .5, 10, 6, pick(['#2f9a5a', '#1f7a6a', '#84c44a', '#2c6cc4', '#3fb07a', '#e8d048'])); }
  // contour lines, broken, in dark blue
  g.lineCap = 'round'; [[far, '#1c2a86', 2.6], [mid, '#1c2a86', 2.2], [near, '#123a52', 2.2]].forEach(([f, c, w]) => { for (let x = -6; x < 306; x += 13) { if (r() < .15) continue; g.strokeStyle = c; g.lineWidth = w * (.8 + r() * .4); g.beginPath(); g.moveTo(x, f(x) + (r() - .5)); g.quadraticCurveTo(x + 5, f(x + 5) + (r() - .5) * 2, x + 10, f(x + 10)); g.stroke(); } });
  g.strokeStyle = '#1f7a4a'; g.lineWidth = 2.2; for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; g.beginPath(); g.arc(150, 96, 31, a, a + .5); g.stroke(); }
  // trees: red trunks, blue-green heads
  [[44, 0], [92, 1], [214, 1], [262, 0], [150, 2]].forEach(([x, k]) => { const y = near(x) + 16 + k * 6, h = 34 + k * 4; g.strokeStyle = '#d8342a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 26); g.bezierCurveTo(x + 5, y + 10, x - 6, y - 4, x + 2, y - h * .5); g.stroke(); g.lineWidth = 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9, y - 12); g.moveTo(x + 1, y - 6); g.lineTo(x + 10, y - 16); g.stroke();
    for (let i = 0; i < 16; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 15; block(x + Math.cos(a) * d - 4, y - h * .6 + Math.sin(a) * d * .7, (r() - .5) * 1.2, 8, 5, pick(['#1f6f8a', '#2c9a7a', '#2c58c4', '#1f8a5a', '#58b06a'])); } });
});

/* ---------- Constructivist: after Lissitzky's Red Wedge. Flat planes on cream, black land, a red sun, a wedge driven into it, bars and scattered type. ---------- */
set('construct', (g, S) => {
  const n = vn2(4501), K = '#191817', RED = '#d2322a', CR = '#ebe1cb';
  g.fillStyle = CR; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.translate(150, 150); g.rotate(-.16); g.translate(-150, -150);
  g.fillStyle = K; poly(g, [[-80, 70], [156, 232], [380, 96], [380, 420], [-80, 420]]); g.fill();
  g.fillStyle = RED; circ(g, 156, 132, 50); g.fill();
  g.fillStyle = CR; poly(g, [[332, -40], [372, 4], [156, 132]]); g.fill();
  g.fillStyle = K; poly(g, [[318, -30], [334, -12], [200, 106]]); g.fill();
  const bar = (x, y, w, h, c, a = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(0, 0, w, h); g.restore(); };
  bar(20, 26, 46, 3, K); bar(20, 33, 30, 3, K); bar(20, 40, 14, 3, RED); bar(236, 40, 3, 34, K, .5); bar(246, 44, 3, 22, K, .5); bar(84, 62, 9, 9, RED, .3);
  bar(196, 262, 70, 2.2, CR, -.56); bar(206, 270, 44, 2.2, CR, -.56); bar(70, 250, 12, 12, RED, .6); g.fillStyle = CR; circ(g, 236, 214, 5); g.fill();
  g.save(); g.translate(14, 150); g.rotate(Math.atan2(162, 236)); g.fillStyle = CR; g.font = '800 19px Archivo, sans-serif'; g.textBaseline = 'middle'; g.fillText('VALLEY', 0, 0); g.restore();
  g.save(); g.translate(22, 96); g.rotate(-.5); g.fillStyle = RED; g.font = '800 26px Archivo, sans-serif'; g.fillText('SKY', 0, 0); g.restore();
  g.restore();
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.2, y / 2.2, 2) - .5) * 16; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Art Deco: after Cassandre. Airbrushed gradients, a sunburst that fades as it climbs, terraces shaded like metal, gold lines running to one point. ---------- */
set('deco', (g, S) => {
  const BK = '#0e1617', CR = '#efe3c4', cx = 150, cy = 224;
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#0a1011'], [.7, '#12292a'], [1, '#0e1a1b']]); g.fillRect(0, 0, SZ, SZ);
  // sunburst
  for (let k = 0; k < 21; k++) { const a = PI + (k + .5) / 21 * PI, wide = k % 2 === 0, hw = wide ? .052 : .01; const gr = g.createRadialGradient(cx, cy, 60, cx, cy, 330); if (wide) { gr.addColorStop(0, '#f7e3a4'); gr.addColorStop(.35, '#d1a245'); gr.addColorStop(1, 'rgba(160,112,40,.25)'); } else { gr.addColorStop(0, 'rgba(239,227,196,.95)'); gr.addColorStop(1, 'rgba(239,227,196,.2)'); }
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx + Math.cos(a - hw) * 62, cy + Math.sin(a - hw) * 62); g.lineTo(cx + Math.cos(a - hw * 1.5) * 420, cy + Math.sin(a - hw * 1.5) * 420); g.lineTo(cx + Math.cos(a + hw * 1.5) * 420, cy + Math.sin(a + hw * 1.5) * 420); g.lineTo(cx + Math.cos(a + hw) * 62, cy + Math.sin(a + hw) * 62); g.closePath(); g.fill(); }
  g.fillStyle = rg(g, cx, cy, 20, 130, [[0, 'rgba(255,236,170,.5)'], [1, 'rgba(255,236,170,0)']]); g.fillRect(0, 0, 300, 300);
  [[60, ['#f7e3a4', '#b98a34']], [53, [BK, BK]], [50, ['#fff0be', '#d9ab4c']], [40, ['#efe3c4', '#d8c594']], [36, ['#f7e3a4', '#c4943a']], [24, ['#fff6d6', '#f0cf78']]].forEach(([rr, [c0, c1]]) => { g.fillStyle = lg(g, 0, cy - rr, 0, cy, [[0, c0], [1, c1]]); circ(g, cx, cy, rr); g.fill(); });
  // bar clouds with an airbrushed underside
  const cloud = (x, y, ws, dir) => ws.forEach((w, i) => { const yy = y + i * 9, xx = dir > 0 ? x : x - w; g.fillStyle = lg(g, 0, yy, 0, yy + 7, [[0, '#fbf3dc'], [1, '#cdbf9a']]); g.beginPath(); g.moveTo(xx + 3.5, yy); g.lineTo(xx + w - 3.5, yy); g.arc(xx + w - 3.5, yy + 3.5, 3.5, -PI / 2, PI / 2); g.lineTo(xx + 3.5, yy + 7); g.arc(xx + 3.5, yy + 3.5, 3.5, PI / 2, PI * 1.5); g.fill(); });
  cloud(12, 50, [72, 96, 56], 1); cloud(288, 72, [66, 90, 50], -1);
  // terraces, each shaded from its lit edge
  const step = (k, flip) => { const top = 106 + k * 18, tip = 8 + k * 20; const x0 = flip ? 300 - tip : -10, x1 = flip ? 310 : tip;
    g.fillStyle = lg(g, flip ? 300 - tip : tip, 0, flip ? 300 - tip + 90 : tip - 90, 0, [[0, ['#2f7f72', '#2b776b', '#286f64', '#24675d', '#215f56', '#1d574f', '#1a4f48'][6 - k]], [1, '#0f2f2c']]); g.fillRect(x0, top, x1 - x0, 320 - top);
    g.fillStyle = lg(g, 0, top, 0, top + 16, [[0, 'rgba(255,240,190,.28)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(x0, top, x1 - x0, 16);
    g.strokeStyle = lg(g, 0, top, 0, top + 80, [[0, '#f7e3a4'], [1, '#a8792c']]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(flip ? 310 : -10, top); g.lineTo(flip ? 300 - tip : tip, top); g.lineTo(flip ? 300 - tip : tip, 320); g.stroke(); };
  for (let k = 0; k < 7; k++) { step(k, false); step(k, true); }
  // the valley floor: lines to the vanishing point
  g.fillStyle = lg(g, 0, 232, 0, 300, [[0, '#0b1213'], [1, '#143432']]); poly(g, [[128, 232], [172, 232], [172, 320], [128, 320]]); g.fill();
  P.clip(g, [[128, 232], [172, 232], [172, 320], [128, 320]], () => { for (let k = -5; k <= 5; k++) { g.strokeStyle = k % 2 ? 'rgba(239,227,196,.8)' : '#d9ab4c'; g.lineWidth = k === 0 ? 1.6 : 1; g.beginPath(); g.moveTo(150, 226); g.lineTo(150 + k * 9, 320); g.stroke(); } });
  g.strokeStyle = '#d9ab4c'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(128, 232); g.lineTo(128, 320); g.moveTo(172, 232); g.lineTo(172, 320); g.stroke();
  grain(g, .1);
});

/* ---------- Mid-century: a 1950s print. Flat overlapping shapes that mix where they cross, a starburst sun, stylised trees, ink grain and a plate printed slightly off. ---------- */
set('midcentury', (g, S) => {
  const r = mulberry(4701), n = vn2(4702), CR = '#f0e6cf';
  g.fillStyle = CR; g.fillRect(0, 0, SZ, SZ);
  g.globalCompositeOperation = 'multiply';
  // sun: rings and a starburst
  [[44, '#f3c66a'], [33, '#f0a24a'], [21, '#e8663a']].forEach(([rr, c]) => { g.fillStyle = c; circ(g, 152, 108, rr); g.fill(); });
  g.strokeStyle = '#2a2a26'; g.lineWidth = .8; for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r0 = 50, r1 = k % 2 ? 62 : 74; g.beginPath(); g.moveTo(150 + Math.cos(a) * r0, 106 + Math.sin(a) * r0); g.lineTo(150 + Math.cos(a) * r1, 106 + Math.sin(a) * r1); g.stroke(); if (k % 2 === 0) { g.fillStyle = '#2a2a26'; circ(g, 150 + Math.cos(a) * r1, 106 + Math.sin(a) * r1, 1.3); g.fill(); } }
  // mountains: overlapping triangles
  const tri = (pts, c) => { g.fillStyle = c; poly(g, pts); g.fill(); };
  tri([[-20, 310], [70, 110], [170, 310]], '#9fb38a'); tri([[130, 310], [234, 124], [330, 310]], '#8fb0a8'); tri([[-40, 310], [10, 170], [150, 310]], '#c9a84a'); tri([[150, 310], [296, 178], [340, 310]], '#c9a84a');
  tri([[30, 310], [118, 196], [204, 310]], '#5f8f86'); tri([[100, 310], [186, 206], [276, 310]], '#7f9a52');
  g.globalCompositeOperation = 'source-over';
  // snow caps as paper
  tri([[70, 110], [58, 136], [68, 130], [74, 140], [82, 132], [88, 142], [82, 126]], CR); tri([[234, 124], [222, 146], [232, 140], [238, 150], [246, 142], [250, 148]], CR);
  // trees
  const pine = (x, y, s, c) => { g.fillStyle = '#3a2f24'; g.fillRect(x - .8 * s, y - 4 * s, 1.6 * s, 6 * s); g.fillStyle = c; for (let k = 0; k < 3; k++) poly(g, [[x - (7 - k * 1.6) * s, y - (4 + k * 7) * s], [x + (7 - k * 1.6) * s, y - (4 + k * 7) * s], [x, y - (15 + k * 7) * s]]), g.fill(); };
  const lolly = (x, y, s, c) => { g.strokeStyle = '#3a2f24'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 14 * s); g.moveTo(x, y - 8 * s); g.lineTo(x - 4 * s, y - 13 * s); g.moveTo(x, y - 6 * s); g.lineTo(x + 4 * s, y - 11 * s); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(x, y - 19 * s, 7 * s, 9 * s, 0, 0, TAU); g.fill(); };
  pine(40, 286, 1.4, '#2f5a4a'); pine(64, 292, 1, '#3f6f52'); pine(258, 288, 1.5, '#2f5a4a'); pine(236, 294, 1, '#3f6f52'); lolly(104, 294, 1.1, '#d9663a'); lolly(196, 292, 1.2, '#e0a23a'); lolly(150, 298, .9, '#2f5a4a');
  // birds
  [[92, 60, 1], [212, 46, .8], [228, 66, .6]].forEach(([x, y, s]) => { g.fillStyle = '#2a2a26'; g.beginPath(); g.moveTo(x - 9 * s, y - 3 * s); g.quadraticCurveTo(x - 3 * s, y - 5 * s, x, y); g.quadraticCurveTo(x + 3 * s, y - 5 * s, x + 9 * s, y - 3 * s); g.quadraticCurveTo(x + 3 * s, y - 2 * s, x, y + 3 * s); g.quadraticCurveTo(x - 3 * s, y - 2 * s, x - 9 * s, y - 3 * s); g.fill(); });
  // ink: dry patches and tooth
  post(g, (d, i, x, y) => { const t = fbm(n, x / 2, y / 2, 3), lum = (d[i] + d[i + 1] + d[i + 2]) / 765; if (lum < .86 && t > .66) put(d, i, [240, 230, 207], clamp((t - .66) * 5) * .7); const k = (n(x * 2.1, y * 2.1) - .5) * 12; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Stained Glass: a copper-foil panel in a window. Hammered clear glass with the garden behind it, feather-cut blues for the far hills, leaf-cut greens in front, glass nuggets round the sun, a bevelled border. ---------- */
set('glass', (g, S) => {
  const r = mulberry(4801), n = vn2(4802), CU = '#7a4a22';
  // the garden through the window
  g.fillStyle = '#9fb86a'; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.filter = `blur(${9 * S}px)`; for (let i = 0; i < 70; i++) { g.fillStyle = ['#5f8a3a', '#b9cf6a', '#3f6a2c', '#e6e08a', '#86a84a', '#f4eeb0'][Math.floor(r() * 6)]; circ(g, r() * 300, r() * 300, 14 + r() * 26); g.fill(); } g.restore();
  const pieces = [];   // [pts, kind, colour]
  const B = 22, far = x => 150 + 50 * Math.max(0, 1 - Math.abs(x - 150) / 128) ** 1.05, near = x => 204 + 60 * Math.max(0, 1 - Math.abs(x - 150) / 128) ** 1.5;
  // clear sky: an irregular grid of hammered pieces
  const gx = [B, 72, 118, 182, 228, 300 - B], gy = [B, 62, 104, 150]; const jx = gx.map(() => gy.map(() => [(r() - .5) * 16, (r() - .5) * 12]));
  const node = (i, j) => [gx[i] + (i === 0 || i === gx.length - 1 ? 0 : jx[i][j][0]), gy[j] + (j === 0 ? 0 : jx[i][j][1]) + (j === gy.length - 1 ? 60 : 0)];
  for (let i = 0; i < gx.length - 1; i++) for (let j = 0; j < gy.length - 1; j++) pieces.push([[node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)], 'clear']);
  // far hills: long feather cuts following the slope
  const feather = (flip) => { const cols = ['#1f5fd0', '#2a78e0', '#1a4fb8', '#e8822a', '#2a78e0', '#27a59a', '#1f5fd0']; for (let k = 0; k < 4; k++) { const o0 = k * 13, o1 = o0 + 13; const segs = [[B, 70], [70, 112], [112, 150]];
      segs.forEach(([a, b], s) => { const top = [], bot = []; for (let x = a; x <= b; x += 4) { top.push([x, far(x) + o0]); bot.push([x, Math.min(far(x) + o1, 300)]); } let pts = [...top, ...bot.reverse()]; if (flip) pts = mirror(pts); pieces.push([pts, 'col', cols[(k * 2 + s + (flip ? 3 : 0)) % cols.length]]); }); } };
  feather(false); feather(true);
  // near hills: dark ground, then leaves
  [[false], [true]].forEach(([flip]) => { let pts = []; for (let x = B; x <= 150; x += 4) pts.push([x, near(x)]); pts.push([150, 300 - B], [B, 300 - B]); if (flip) pts = mirror(pts); pieces.push([pts, 'col', '#1c5a2c']); });
  const leafPts = (x, y, a, l, w) => { const pts = []; for (let t = 0; t <= 1.001; t += .1) pts.push([t * l, Math.sin(PI * t) ** .8 * w]); for (let t = 1; t >= -.001; t -= .1) pts.push([t * l, -(Math.sin(PI * t) ** .8) * w]); const ca = Math.cos(a), sa = Math.sin(a); return pts.map(([u, v]) => [x + u * ca - v * sa, y + u * sa + v * ca]); };
  const greens = ['#2f8a2c', '#86d02a', '#1f6a2a', '#f2d21a', '#57b030', '#b6e03a', '#2f8a2c'];
  [[40, 262, -1.1, 46, 11], [70, 270, -.9, 44, 10], [96, 276, -1.3, 38, 10], [124, 278, -1, 34, 9], [34, 226, -.5, 36, 9], [64, 240, -.3, 34, 8], [100, 252, -.5, 30, 8], [150, 280, -PI / 2, 30, 9]].forEach(([x, y, a, l0, w0], k) => { const l = l0 * 1.4, w = w0 * 1.5; pieces.push([leafPts(x, y, a, l, w), 'col', greens[k % greens.length]]); if (x !== 150) pieces.push([leafPts(300 - x, y, PI - a, l, w), 'col', greens[(k + 3) % greens.length]]); });
  // the sun: wedges of amber round a clear bevel, nuggets for rays
  const sx = 150, sy = 108; for (let k = 0; k < 8; k++) { const a0 = k / 8 * TAU, a1 = (k + 1) / 8 * TAU, pts = [[sx + Math.cos(a0) * 12, sy + Math.sin(a0) * 12]]; for (let a = a0; a <= a1 + .001; a += (a1 - a0) / 6) pts.push([sx + Math.cos(a) * 31, sy + Math.sin(a) * 31]); pts.push([sx + Math.cos(a1) * 12, sy + Math.sin(a1) * 12]); pieces.push([pts, 'col', k % 2 ? '#f6c21a' : '#f39a1a']); }
  pieces.push([circlePts(sx, sy, 12, 20), 'col', '#fbe27a']);
  // paint the pieces
  const drawPiece = ([pts, kind, c]) => { g.lineJoin = 'round';
    if (kind === 'clear') { g.fillStyle = 'rgba(238,238,228,.62)'; poly(g, pts); g.fill(); }
    else { const [R, G, Bc] = hex(c), bx = pts.reduce((s, p) => s + p[0], 0) / pts.length, by = pts.reduce((s, p) => s + p[1], 0) / pts.length; g.fillStyle = rg(g, bx - 4, by - 6, 2, 60, [[0, `rgb(${Math.min(255, R + 50)},${Math.min(255, G + 50)},${Math.min(255, Bc + 40)})`], [1, c]]); poly(g, pts); g.fill(); } };
  const lead = (pts, close = true) => { g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = '#4a2a10'; g.lineWidth = 2.8; poly(g, pts, close); g.stroke(); g.strokeStyle = CU; g.lineWidth = 2; poly(g, pts, close); g.stroke(); g.strokeStyle = 'rgba(236,170,104,.7)'; g.lineWidth = .6; g.save(); g.translate(-.4, -.4); poly(g, pts, close); g.stroke(); g.restore(); };
  pieces.forEach(p => { drawPiece(p); lead(p[0]); });
  // hammered texture over all the glass, stronger on the clear
  post(g, (d, i, x, y) => { const h = n(x * .9, y * .9), h2 = n(x * .9 + 1.2, y * .9 + .9), e = (h - h2) * 150, sp = h > .93 ? 60 : 0; const clear = y < far(x) && Math.hypot(x - sx, y - sy) > 46; const k = e * (clear ? 1 : .45) + sp * (clear ? 1 : .5); d[i] += k; d[i + 1] += k; d[i + 2] += k; });
  // nuggets
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + .26, x = sx + Math.cos(a) * 40, y = sy + Math.sin(a) * 40, c = k % 2 ? '#e3261c' : '#f07a1a'; g.fillStyle = rg(g, x - 2, y - 2.4, .5, 8, [[0, '#ffd9b0'], [.35, c], [1, P.mix(c, '#3a0a06', .55)]]); circ(g, x, y, 6.6); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; circ(g, x - 2.2, y - 2.6, 1.3); g.fill(); g.strokeStyle = CU; g.lineWidth = 1.5; circ(g, x, y, 6.6); g.stroke(); }
  // copper foil lines
  // bevelled border
  const bevel = (x, y, w, h) => { g.fillStyle = 'rgba(244,246,240,.78)'; g.fillRect(x, y, w, h); const m = Math.min(w, h) * .32; g.fillStyle = 'rgba(255,255,255,.75)'; poly(g, [[x, y], [x + w, y], [x + w - m, y + m], [x + m, y + m]]); g.fill(); g.fillStyle = 'rgba(150,160,150,.4)'; poly(g, [[x, y + h], [x + w, y + h], [x + w - m, y + h - m], [x + m, y + h - m]]); g.fill(); g.fillStyle = 'rgba(200,206,196,.45)'; poly(g, [[x + w, y], [x + w, y + h], [x + w - m, y + h - m], [x + w - m, y + m]]); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; poly(g, [[x, y], [x, y + h], [x + m, y + h - m], [x + m, y + m]]); g.fill(); lead(rectPts(x, y, x + w, y + h)); };
  const W = 300 - 2 * B; [[0, 0, B, B], [300 - B, 0, B, B], [0, 300 - B, B, B], [300 - B, 300 - B, B, B]].forEach(a => bevel(...a));
  [[B, 0, W * .22, B], [B + W * .22, 0, W * .56, B], [B + W * .78, 0, W * .22, B], [B, 300 - B, W * .22, B], [B + W * .22, 300 - B, W * .56, B], [B + W * .78, 300 - B, W * .22, B], [0, B, B, W * .22], [0, B + W * .22, B, W * .56], [0, B + W * .78, B, W * .22], [300 - B, B, B, W * .22], [300 - B, B + W * .22, B, W * .56], [300 - B, B + W * .78, B, W * .22]].forEach(a => bevel(...a));
});

/* ---------- Charcoal: the sun is the paper. Dark cloud is smudged in around it and the disc is left clean. No rays. ---------- */
const charcoalBase = FC.CARDS[FC.byId('charcoal')].draw;
set('charcoal', (g, S) => {
  charcoalBase(g, S);
  const n = vn2(4901), q = mulberry(4902), far = P.ridge({ base: 128, depth: 70, power: 1.05, rough: 12, freq: .04, seed: 293 }), sx = 150, sy = 96, R = 23, ink = [34, 30, 27], paper = [236, 228, 212];
  post(g, (d, i, x, y) => { if (y > far(x) - 2) return; const ds = Math.hypot(x - sx, y - sy), tooth = q();
    if (ds < R - .6) { put(d, i, paper.map(v => v + (tooth - .5) * 8), .96); return; }
    const cloud = fbm(n, x / 46, y / 22, 4), ring = Math.exp(-(((ds - R - 16) / 26) ** 2)), band = Math.exp(-(((y - sy) / 46) ** 2)) * (.35 + cloud * .9);
    let dark = clamp(ring * (.1 + cloud * 1.5) + band * .7 - .42) * smooth(far(x), far(x) - 26, y); if (ds < R + 2.2) dark = Math.max(dark, .5 * smooth(R + 2.2, R - .6, ds) + dark);
    const a = clamp((dark - tooth * .5 + .1) * 1.5); if (a > 0) put(d, i, ink, a * .92); });
});

/* ---------- Colorway: plain blocks of colour, nothing else. Thirty-six squares, each the average of the view behind it. ---------- */
set('colorway', (g) => {
  g.fillStyle = '#f3ede0'; g.fillRect(0, 0, SZ, SZ);
  const N = 6, gap = 4, w = (300 - gap * (N + 1)) / N, far = x => 150 + 56 * Math.max(0, 1 - Math.abs(x - 150) / 150), near = x => 200 + 74 * Math.max(0, 1 - Math.abs(x - 150) / 150) ** 1.5;
  const sky = ['#6f9fd6', '#93b8e2', '#bcd2ea', '#f3d9b8'], sunC = ['#f39a2e', '#f6b24a'], land = ['#a9bf7a', '#7fa860', '#4f8a50', '#2f6a44', '#1f4a36'];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = gap + i * (w + gap), y = gap + j * (w + gap), cx = x + w / 2, cy = y + w / 2; let c;
    if (Math.hypot(cx - 150, cy - 118) < 34) c = sunC[(i + j) % 2]; else if (cy < far(cx)) c = sky[Math.min(3, j)]; else if (cy < near(cx)) c = land[Math.min(1, Math.floor((cy - far(cx)) / 30))]; else c = land[Math.min(4, 2 + Math.floor((cy - near(cx)) / 34))];
    g.fillStyle = c; g.fillRect(x, y, w, w); }
});

/* ---------- App Icon: one icon, made properly. A superellipse, a lit sky, three hills with depth, a soft gloss, a red badge, its name underneath. ---------- */
set('appicon', (g, S) => {
  const n = vn2(5001);
  g.fillStyle = lg(g, 0, 0, 300, 300, [[0, '#f6cdb8'], [.5, '#e8b9c8'], [1, '#b9b4dc']]); g.fillRect(0, 0, SZ, SZ);
  g.save(); g.filter = `blur(${26 * S}px)`; [[60, 70, 70, '#ffe3c4'], [250, 230, 90, '#a9a6e0'], [230, 50, 60, '#f3b0c4'], [50, 260, 70, '#f0c0a8']].forEach(([x, y, R, c]) => { g.fillStyle = c; circ(g, x, y, R); g.fill(); }); g.restore();
  const X = 68, Y = 52, W = 164, sq = () => { g.beginPath(); for (let a = 0; a <= TAU + .01; a += .02) { const c = Math.cos(a), s = Math.sin(a), x = X + W / 2 + Math.sign(c) * Math.abs(c) ** .42 * W / 2, y = Y + W / 2 + Math.sign(s) * Math.abs(s) ** .42 * W / 2; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
  g.save(); g.shadowColor = 'rgba(60,30,70,.38)'; g.shadowBlur = 22 * S; g.shadowOffsetY = 10 * S; g.fillStyle = '#3f6fb0'; sq(); g.fill(); g.restore();
  g.save(); sq(); g.clip();
  g.fillStyle = lg(g, 0, Y, 0, Y + W, [[0, '#2f5fb4'], [.38, '#6f9fdc'], [.6, '#f6c9a0'], [.72, '#ffe2b0']]); g.fillRect(X, Y, W, W);
  const sx = 150, sy = Y + 88; g.fillStyle = rg(g, sx, sy, 6, 80, [[0, 'rgba(255,244,200,.95)'], [.3, 'rgba(255,214,150,.55)'], [1, 'rgba(255,214,150,0)']]); g.fillRect(X, Y, W, W);
  g.fillStyle = rg(g, sx - 5, sy - 6, 2, 24, [[0, '#fffbe6'], [1, '#ffd98a']]); circ(g, sx, sy, 21); g.fill();
  const hill = (base, depth, p, c0, c1) => { const f = x => Y + base + depth * Math.max(0, 1 - Math.abs(x - 150) / (W / 2)) ** p; g.fillStyle = lg(g, 0, Y + base, 0, Y + W, [[0, c0], [1, c1]]); poly(g, P.under(f, 320, X - 4, X + W + 4, 2)); g.fill(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1; stroke(g, P.line(f, X - 4, X + W + 4, 2)); };
  hill(84, 34, 1, '#8fc08a', '#5f9f78'); hill(100, 42, 1.4, '#4fa070', '#2f7f5c'); hill(120, 40, 2, '#2a7a56', '#16523c');
  g.fillStyle = lg(g, 0, Y, 0, Y + W * .5, [[0, 'rgba(255,255,255,.26)'], [1, 'rgba(255,255,255,0)']]); g.beginPath(); g.ellipse(150, Y - 10, W * .7, W * .42, 0, 0, TAU); g.fill();
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.2; sq(); g.stroke();
  // badge
  g.save(); g.shadowColor = 'rgba(120,10,10,.4)'; g.shadowBlur = 5 * S; g.shadowOffsetY = 2 * S; g.fillStyle = lg(g, 0, Y - 14, 0, Y + 22, [[0, '#ff5a4e'], [1, '#e8281e']]); circ(g, X + W - 8, Y + 8, 18); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.font = '800 22px Archivo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', X + W - 8, Y + 9.5);
  g.fillStyle = 'rgba(48,34,60,.9)'; g.font = '500 15px Archivo, sans-serif'; g.fillText('Sky Valley', 150, Y + W + 22);
  // page dots
  [-12, 0, 12].forEach((dx, k) => { g.fillStyle = k === 1 ? 'rgba(48,34,60,.8)' : 'rgba(48,34,60,.28)'; circ(g, 150 + dx, 276, 2.6); g.fill(); });
  post(g, (d, i, x, y) => { const k = (n(x * 1.6, y * 1.6) - .5) * 5; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Neon: drawn like a sign-maker's drawing. One circle inside another, an even fan of rays, two chevrons for the valley, every tube the same width with a tight glow. ---------- */
set('neon', (g, S) => {
  const n = vn2(5101);
  g.fillStyle = '#0c0b12'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = rg(g, 150, 150, 20, 220, [[0, '#191626'], [1, '#08070c']]); g.fillRect(0, 0, 300, 300);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 3, y / 3, 2) - .5) * 7; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
  const tube = (pts, c, closed = false) => { g.lineCap = 'round'; g.lineJoin = 'round'; const path = () => poly(g, pts, closed);
    g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${12 * S}px)`; g.strokeStyle = P.rgba(c, .32); g.lineWidth = 12; path(); g.stroke(); g.filter = `blur(${4 * S}px)`; g.strokeStyle = P.rgba(c, .6); g.lineWidth = 6; path(); g.stroke(); g.filter = `blur(${1.2 * S}px)`; g.strokeStyle = P.rgba(c, .9); g.lineWidth = 3.6; path(); g.stroke(); g.restore();
    g.strokeStyle = P.mix(c, '#ffffff', .25); g.lineWidth = 3; path(); g.stroke(); g.strokeStyle = P.mix(c, '#ffffff', .82); g.lineWidth = 1.3; path(); g.stroke(); };
  const arc = (cx, cy, R, a0, a1) => { const p = []; for (let a = a0; a <= a1 + 1e-6; a += .03) p.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); return p; };
  const round = (pts, rad) => { const out = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx2, cy2] = pts[i + 1], d1 = Math.hypot(bx - ax, by - ay), d2 = Math.hypot(cx2 - bx, cy2 - by), p1 = [bx + (ax - bx) / d1 * rad, by + (ay - by) / d1 * rad], p2 = [bx + (cx2 - bx) / d2 * rad, by + (cy2 - by) / d2 * rad]; for (let t = 0; t <= 1; t += .1) out.push([(1 - t) ** 2 * p1[0] + 2 * t * (1 - t) * bx + t * t * p2[0], (1 - t) ** 2 * p1[1] + 2 * t * (1 - t) * by + t * t * p2[1]]); } out.push(pts[pts.length - 1]); return out; };
  const cx = 150, cy = 118;
  // back supports
  g.strokeStyle = '#1d1a26'; g.lineWidth = 1; [[cx, cy - 44, cx, 30], [60, 170, 60, 280], [240, 170, 240, 280]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
  for (let k = 0; k < 11; k++) { const a = PI + (k + .5) / 11 * PI; tube([[cx + Math.cos(a) * 56, cy + Math.sin(a) * 56], [cx + Math.cos(a) * (k % 2 ? 70 : 80), cy + Math.sin(a) * (k % 2 ? 70 : 80)]], '#ffb21f'); }
  tube(arc(cx, cy, 42, -PI * 1.5 + .16, PI * .5 - .16), '#ff3f86'); tube(arc(cx, cy, 30, -PI * 1.5 + .22, PI * .5 - .22), '#ffd23f');
  tube(round([[22, 150], [150, 236], [278, 150]], 12), '#27d3ff'); tube(round([[22, 178], [150, 264], [278, 178]], 12), '#5a7dff');
  tube(round([[60, 232], [150, 292], [240, 232]], 10), '#b45cff');
  // clips
  [[22, 150], [278, 150], [22, 178], [278, 178], [86, 193], [214, 193], [86, 221], [214, 221], [60, 232], [240, 232], [cx - 42, cy], [cx + 42, cy]].forEach(([x, y]) => { g.fillStyle = '#3a3642'; g.fillRect(x - 2.2, y + 3, 4.4, 3); g.fillStyle = '#77717f'; g.fillRect(x - 2.2, y + 3, 4.4, .9); });
});

/* ---------- Holo Sticker: clean shapes, smooth foil. A round-cornered die-cut with a white edge; the sky, the sun and each hill catch a different part of one rainbow sweep. ---------- */
set('holo', (g, S) => {
  const n = vn2(5201), r = mulberry(5202);
  g.fillStyle = '#d6d8de'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.4, y / 2.4, 2) - .5) * 9 + (150 - y) / 30; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
  const rr = (x, y, w, h, rad) => { g.beginPath(); g.roundRect(x, y, w, h, rad); };
  const peel = [[256, 212], [212, 256]];
  // white die-cut edge with its shadow
  g.save(); g.shadowColor = 'rgba(40,44,70,.35)'; g.shadowBlur = 10 * S; g.shadowOffsetY = 4 * S; g.fillStyle = '#fbfbf8'; rr(40, 40, 220, 220, 34); g.fill(); g.restore();
  const foil = (ang, shift) => { const dx = Math.cos(ang) * 190, dy = Math.sin(ang) * 190, gr = g.createLinearGradient(150 - dx, 150 - dy, 150 + dx, 150 + dy); const cols = ['#ff9ec7', '#ffd59e', '#f6f7a8', '#a8f0c0', '#9edcff', '#b9a8ff', '#ff9ee0', '#ffd59e', '#a8f0c0', '#9edcff']; cols.forEach((c, k) => gr.addColorStop(clamp((k / (cols.length - 1) + shift) % 1.0001, 0, 1), c)); return gr; };
  const stops = (ang, shift) => { const dx = Math.cos(ang) * 190, dy = Math.sin(ang) * 190, gr = g.createLinearGradient(150 - dx, 150 - dy, 150 + dx, 150 + dy), cols = ['#ff9ec7', '#ffd59e', '#f6f7a8', '#a8f0c0', '#9edcff', '#b9a8ff', '#ff9ee0']; for (let k = 0; k <= 14; k++) gr.addColorStop(k / 14, cols[(k + shift) % cols.length]); return gr; };
  g.save(); rr(50, 50, 200, 200, 26); g.clip();
  g.fillStyle = stops(.6, 0); g.fillRect(0, 0, 300, 300);
  const far = x => 162 + 44 * Math.max(0, 1 - Math.abs(x - 150) / 100), near = x => 196 + 50 * Math.max(0, 1 - Math.abs(x - 150) / 100) ** 1.6;
  // sun: rings of the same rainbow
  const gs = g.createRadialGradient(150, 122, 0, 150, 122, 36); ['#fffbe0', '#ffd59e', '#ff9ec7', '#b9a8ff', '#9edcff', '#a8f0c0', '#f6f7a8'].forEach((c, k) => gs.addColorStop(k / 6, c)); g.fillStyle = gs; circ(g, 150, 122, 36); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = stops(-.5, 3); poly(g, P.under(far, 320, 40, 260, 2)); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.6; stroke(g, P.line(far, 40, 260, 2));
  g.fillStyle = stops(1.9, 5); poly(g, P.under(near, 320, 40, 260, 2)); g.fill(); stroke(g, P.line(near, 40, 260, 2));
  // fine grating lines and a single sweep of light
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = .5; for (let k = -300; k < 300; k += 3) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 300, 300); g.stroke(); }
  g.fillStyle = lg(g, 40, 260, 260, 40, [[.3, 'rgba(255,255,255,0)'], [.46, 'rgba(255,255,255,.5)'], [.56, 'rgba(255,255,255,0)']]); g.fillRect(0, 0, 300, 300);
  g.restore();
  // sparkles
  [[84, 86, 5], [214, 78, 3.4], [226, 150, 2.6], [78, 160, 2.4], [112, 226, 3], [186, 232, 2.2], [150, 68, 2.2]].forEach(([x, y, s]) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y - s * 2); g.quadraticCurveTo(x, y, x + s * 2, y); g.quadraticCurveTo(x, y, x, y + s * 2); g.quadraticCurveTo(x, y, x - s * 2, y); g.quadraticCurveTo(x, y, x, y - s * 2); g.fill(); });
  // lifted corner
  g.fillStyle = '#d0d2d9'; poly(g, [[peel[0][0] - 4, peel[0][1]], [264, peel[0][1] - 2], [264, 264], [peel[1][0], 264], [peel[1][0], peel[1][1] - 4]]); g.fill();
  post(g, (d, i, x, y) => { if (x > 206 && y > 206 && x + y > 468) { const k = (fbm(n, x / 2.4, y / 2.4, 2) - .5) * 9; d[i] += k * .6; d[i + 1] += k * .6; d[i + 2] += k * .6; } });
  g.save(); g.shadowColor = 'rgba(40,44,70,.4)'; g.shadowBlur = 7 * S; g.shadowOffsetX = 2 * S; g.shadowOffsetY = 3 * S; g.fillStyle = lg(g, 212, 212, 246, 246, [[0, '#ffffff'], [1, '#dcdcd6']]); poly(g, [[peel[0][0], peel[0][1]], [peel[1][0], peel[1][1]], [226, 226]]); g.fill(); g.restore();
});
})();

/* ---------- Intro card: the painting and the code that paints it, side by side. ---------- */
(() => {
  const { SZ, poly } = FC.H, base = () => FC.CARDS[FC.byId('gouache')].draw;
  FC.CARDS.push({ id: 'intro', draw(g, S) {
    base()(g, S);
    const edge = [[0, 0], [176, 0], [136, 300], [0, 300]];
    g.fillStyle = '#17181d'; poly(g, edge); g.fill();
    g.strokeStyle = '#f3ede0'; g.lineWidth = 2; g.beginPath(); g.moveTo(176, 0); g.lineTo(136, 300); g.stroke();
    g.save(); poly(g, edge); g.clip();
    const lines = [['// sky valley', '#6b7280'], ['const ridge = x =>', '#e6e1d4'], ['  150 + 70 * v(x)', '#f0b24a'], ['', ''], ["sky('#9cc3e6')", '#8fc7ee'], ['sun(150, 112, 30)', '#f28a4a'], ['', ''], ['for (x of width)', '#e6e1d4'], ['  line(x, ridge(x))', '#8fc48a'], ['', ''], ['grain(0.2)', '#c7a6e8'], ['', ''], ['// change a number,', '#6b7280'], ['// change the', '#6b7280'], ['// painting', '#6b7280']];
    g.font = '500 11.5px "DM Mono", monospace'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    lines.forEach(([t, c], i) => { g.fillStyle = '#3a3d46'; g.fillText(String(i + 1).padStart(2, ' '), 8, 34 + i * 17); g.fillStyle = c || '#fff'; g.fillText(t, 28, 34 + i * 17); });
    g.restore();
  } });
})();
