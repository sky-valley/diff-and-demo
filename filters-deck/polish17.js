/* Round eight, from Erica's notes of 3 Dec: Constructivist without type, Bento without words, Pulsar untangled, a London transit map,
   Gold Leaf closer to Klimt's Stoclet tree, Fresco crags modelled like Giotto's, Illuminated swapped for Persian tilework
   (the dome of Sheikh Lotfollah, Isfahan), a more natural Cyanotype, a tighter Mosaic. */
(() => {
const { SZ, poly, circ, grain, jitter, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post, ramp = P.ramp, jit = P.jit;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const put = (d, i, [R, G, B], a = 1) => { d[i] = d[i] * (1 - a) + R * a; d[i + 1] = d[i + 1] * (1 - a) + G * a; d[i + 2] = d[i + 2] * (1 - a) + B * a; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const hash = (a, b, s) => { const v = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const slopeOf = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);

/* Spirals packed into a region, then joined into one tree: each spiral hangs off the nearest one that is closer to the root. */
const packSpirals = ({ r, ok, radii, tries = 260, gap = 3, box = [-8, -8, 308, 308] }) => { const out = [];
  radii.forEach(R => { for (let t = 0; t < tries; t++) { const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]); if (!ok(x, y, R)) continue; if (out.some(o => Math.hypot(o.x - x, o.y - y) < o.R + R + gap)) continue; out.push({ x, y, R }); } }); return out; };
const growTree = (nodes, root, turns = 2.6) => { const d0 = n => Math.hypot(n.x - root.x, n.y - root.y); const done = [root], stems = [];
  [...nodes].sort((a, b) => d0(a) - d0(b)).forEach(n => { let best = root, bd = 1e9; done.forEach(p => { const d = Math.hypot(p.x - n.x, p.y - n.y) - p.R; if (d < bd && (p === root || d0(p) < d0(n))) { bd = d; best = p; } });
    const u = Math.atan2(n.y - best.y, n.x - best.x), dir = n.x < root.x ? 1 : -1, f0 = u - dir * PI / 2; n.dir = dir; n.f0 = f0; n.turns = turns;
    const sx = n.x + Math.cos(f0) * n.R, sy = n.y + Math.sin(f0) * n.R, ax = best.x + Math.cos(u) * best.R * (best === root ? 1 : .96), ay = best.y + Math.sin(u) * best.R * (best === root ? 1 : .96);
    const mx = (ax + sx) / 2 - Math.sin(u) * dir * -6, my = (ay + sy) / 2 + Math.cos(u) * dir * -6; stems.push({ a: [ax, ay], m: [mx, my], b: [sx, sy], R: n.R }); done.push(n); });
  return stems; };
const spiralPts = n => { const T = n.turns * TAU, pts = []; for (let t = 0; t <= T; t += .1) { const rad = n.R * (1 - t / (T * 1.06)); pts.push([n.x + Math.cos(n.f0 + n.dir * t) * rad, n.y + Math.sin(n.f0 + n.dir * t) * rad]); } return pts; };
const stemPath = (g, s) => { g.beginPath(); g.moveTo(s.a[0], s.a[1]); g.quadraticCurveTo(s.m[0], s.m[1], s.b[0], s.b[1]); };

/* ---------- Constructivist: the same poster with the type taken out. Bars stand where the words were. ---------- */
set('construct', (g, S) => {
  const n = vn2(6501), K = '#191817', RED = '#d2322a', CR = '#ebe1cb', sx = 150, sy = 126, aL = Math.atan2(118, 160), aR = -Math.atan2(88, 160);
  g.fillStyle = CR; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = K; g.lineWidth = .6; g.beginPath(); g.moveTo(0, sy); g.lineTo(300, sy); g.moveTo(sx, 0); g.lineTo(sx, 300); g.stroke(); circ(g, sx, sy, 74); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.arc(sx, sy, 60, PI * .98, PI * 1.72); g.stroke();
  g.fillStyle = RED; circ(g, sx, sy, 47); g.fill();
  g.fillStyle = CR; poly(g, [[312, -22], [312, 40], [sx - 6, sy + 4]]); g.fill(); g.fillStyle = K; poly(g, [[312, -10], [312, 26], [sx + 8, sy - 2]]); g.fill();
  const bar = (x, y, w, h, c, a = 0) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(0, -h / 2, w, h); g.restore(); };
  [[-2.2, 62, 44, 5, K], [-2.5, 62, 70, 2.4, RED], [-1.9, 62, 30, 2.4, K], [-2.85, 62, 52, 5, RED], [-1.62, 62, 22, 5, K]].forEach(([a, d, w, h, c]) => bar(sx + Math.cos(a) * d, sy + Math.sin(a) * d, w, h, c, a));
  g.fillStyle = K; poly(g, [[-10, 140], [150, 258], [310, 170], [310, 310], [-10, 310]]); g.fill();
  g.fillStyle = RED; poly(g, [[150, 258], [310, 170], [310, 190], [150, 278]]); g.fill();
  g.strokeStyle = CR; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-10, 160); g.lineTo(150, 278); g.moveTo(-10, 168); g.lineTo(120, 264); g.stroke();
  g.fillStyle = CR; circ(g, 60, 262, 7); g.fill(); g.fillStyle = K; circ(g, 60, 262, 3); g.fill(); bar(22, 284, 16, 16, RED, .64);
  // bars where the words were
  bar(182, 286, 86, 5, CR, aR); bar(196, 296, 50, 2, CR, aR);
  bar(14, 22, 52, 4, K); bar(14, 31, 34, 4, K); bar(14, 40, 16, 4, RED); bar(232, 108, 12, 12, RED, .5);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.2, y / 2.2, 2) - .5) * 18 + (fbm(n, x / 40, y / 40, 2) - .5) * 10; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Bento: no words. Six tiles, one thing in each; the only characters are the temperature. ---------- */
set('bento', (g, S) => {
  const pad = 13, gap = 8, u = (300 - pad * 2 - gap * 2) / 3, at = k => pad + k * (u + gap), R = 17, F = 'Archivo, "Helvetica Neue", Arial, sans-serif', INK = '#17181d';
  g.fillStyle = lg(g, 0, 0, 300, 300, [[0, '#f1f1f4'], [1, '#e4e5eb']]); g.fillRect(0, 0, SZ, SZ);
  const tile = (c, r0, cw, rh, fill, body) => { const x = at(c), y = at(r0), w = cw * u + (cw - 1) * gap, h = rh * u + (rh - 1) * gap;
    g.save(); g.shadowColor = 'rgba(30,34,60,.14)'; g.shadowBlur = 9 * S; g.shadowOffsetY = 3 * S; g.fillStyle = typeof fill === 'function' ? fill(x, y, w, h) : fill; rr(g, x, y, w, h, R); g.fill(); g.restore();
    g.save(); rr(g, x, y, w, h, R); g.clip(); body(x, y, w, h); g.restore(); };
  tile(0, 0, 2, 2, (x, y, w, h) => lg(g, 0, y, 0, y + h, [[0, '#3b4a9e'], [.45, '#e58a8a'], [.72, '#fbc874']]), (x, y, w, h) => { const mx = x + w / 2, sy = y + h * .52;
    g.fillStyle = rg(g, mx, sy, 4, 76, [[0, 'rgba(255,240,190,.9)'], [1, 'rgba(255,240,190,0)']]); g.fillRect(x, y, w, h); g.fillStyle = '#fff3c4'; circ(g, mx, sy, 22); g.fill();
    [['#7a5aa0', .56, .2], ['#4a3f8a', .67, .16], ['#2a2a5e', .8, .12]].forEach(([c, t, d]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h * (t - d)); g.bezierCurveTo(x + w * .3, y + h * (t - d), mx - 14, y + h * (t + .1), mx, y + h * (t + .1)); g.bezierCurveTo(mx + 14, y + h * (t + .1), x + w * .7, y + h * (t - d), x + w, y + h * (t - d)); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); g.fill(); }); });
  // temperature: a small sun and a number
  tile(2, 0, 1, 1, INK, (x, y, w, h) => { g.fillStyle = '#fbc874'; circ(g, x + 20, y + 21, 5.5); g.fill(); g.strokeStyle = '#fbc874'; g.lineWidth = 1.4; g.lineCap = 'round'; for (let k = 0; k < 8; k++) { const a = k * PI / 4; g.beginPath(); g.moveTo(x + 20 + Math.cos(a) * 8.4, y + 21 + Math.sin(a) * 8.4); g.lineTo(x + 20 + Math.cos(a) * 10.8, y + 21 + Math.sin(a) * 10.8); g.stroke(); }
    g.font = `800 34px ${F}`; g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = `800 31px ${F}`; g.fillText('18', x + 13, y + h - 14); const tw = g.measureText('18').width; g.strokeStyle = '#fff'; g.lineWidth = 2.6; circ(g, x + 13 + tw + 6, y + h - 33, 3.6); g.stroke(); });
  // the day's arc
  tile(2, 1, 1, 1, '#fbd774', (x, y, w, h) => { const mx = x + w / 2, by = y + h * .66; g.strokeStyle = INK; g.lineWidth = 1.5; g.lineCap = 'round'; g.setLineDash([.1, 4.4]); g.beginPath(); g.arc(mx, by, 28, PI, 0); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(x + 14, by); g.lineTo(x + w - 14, by); g.stroke();
    const a = PI + PI * .68; g.fillStyle = INK; circ(g, mx + Math.cos(a) * 28, by + Math.sin(a) * 28, 5.6); g.fill(); });
  // four inks
  tile(0, 2, 1, 1, '#ffffff', (x, y, w, h) => { ['#3b4a9e', '#e58a8a', '#fbc874', '#2a2a5e'].forEach((c, k) => { g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 2.4; circ(g, x + w / 2 - 22.5 + k * 15, y + h / 2, 12.5); g.fill(); g.stroke(); }); });
  // the ridge as bars
  tile(1, 2, 1, 1, '#2f6f5a', (x, y, w, h) => { for (let k = 0; k < 9; k++) { const d = Math.abs(k - 4) / 4, bh = 12 + 40 * Math.pow(d, .8); g.fillStyle = k === 4 ? '#fbd774' : '#bfe6c8'; rr(g, x + w / 2 - 32.1 + k * 7.4, y + h - 16 - bh, 5, bh, 2.5); g.fill(); } });
  // how far through the day
  tile(2, 2, 1, 1, '#c9b8f0', (x, y, w, h) => { const cx = x + w / 2, cy = y + h / 2; g.lineCap = 'round'; g.lineWidth = 7; g.strokeStyle = 'rgba(255,255,255,.55)'; circ(g, cx, cy, 24); g.stroke(); g.strokeStyle = INK; g.beginPath(); g.arc(cx, cy, 24, -PI / 2, -PI / 2 + TAU * .68); g.stroke(); g.fillStyle = INK; circ(g, cx, cy, 4); g.fill(); });
});

/* ---------- Pulsar Lines, untangled: neighbouring lines share one field of noise, so they rise together and never knot. ---------- */
set('pulsar', (g) => {
  g.fillStyle = '#0f0f10'; g.fillRect(0, 0, SZ, SZ); const N = 30, n = vn2(701);
  for (let k = 0; k < N; k++) { const y0 = 106 + k * 6.3, pts = [];
    for (let x = 46; x <= 254; x += 1) { const d = Math.abs(x - 150) / 104, env = Math.exp(-((d / .9) ** 10)), v = .12 + .88 * Math.min(1, Math.pow(d * 1.25, 1.3));
      let h = env * (40 * v * (.55 + .9 * fbm(n, x * .028, k * .16, 2)) + 5 * v * (n(x * .16, k * .9) - .5) + 1.2 * (n(x * .7, k * 3.1) - .5));
      if (k < 8) { const R = 31 - k * 3.6, dx = Math.abs(x - 150); if (dx < R) h = Math.max(h, Math.sqrt(R * R - dx * dx) + (7 - k) * 1.2); }
      pts.push([x, y0 - Math.max(h, 0)]); }
    g.fillStyle = '#0f0f10'; poly(g, [...pts, [254, y0 + 7], [46, y0 + 7]]); g.fill(); g.strokeStyle = '#f2efe8'; g.lineWidth = 1.1; g.lineJoin = 'round'; stroke(g, pts); }
});

/* ---------- Transit Map, London: Beck's rules (0, 45, 90 degrees, even spacing) in the Underground's colours. The ridges are the red and green lines, the sun is the yellow loop, the river is the pale blue ribbon. ---------- */
set('metro', (g) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, SZ, SZ);
  const path = (pts, rad = 9) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.arcTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], rad); const l = pts[pts.length - 1]; g.lineTo(l[0], l[1]); };
  // fare zone
  g.fillStyle = '#f0f0ee'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = '#ffffff'; path([[150, 8], [234, 8], [292, 66], [292, 222], [234, 280], [66, 280], [8, 222], [8, 66], [66, 8], [150, 8]], 12); g.fill();
  // the Thames
  const river = [[-8, 290], [40, 290], [64, 266], [110, 266], [134, 290], [188, 290], [212, 266], [250, 266], [274, 290], [308, 290]];
  g.lineJoin = 'round'; g.lineCap = 'butt'; g.strokeStyle = '#8fcdea'; g.lineWidth = 12.5; path(river, 12); g.stroke(); g.strokeStyle = '#d6edf9'; g.lineWidth = 9.5; path(river, 12); g.stroke();
  const line = (pts, col, w = 6.4, rad = 9) => { g.strokeStyle = col; g.lineWidth = w; path(pts, rad); g.stroke(); };
  const RED = '#dc241f', GRN = '#007d32', YEL = '#ffd329', BLU = '#0098d8', BRN = '#b26300', PNK = '#f4a9be', NAVY = '#003688';
  line([[30, 300], [30, 228], [70, 188]], BRN); line([[270, 300], [270, 228], [230, 188]], PNK);
  line([[150, 22], [150, 300]], BLU);
  line([[0, 154], [36, 154], [124, 242], [176, 242], [264, 154], [300, 154]], GRN);
  line([[0, 96], [52, 96], [150, 194], [248, 96], [300, 96]], RED);
  const loop = []; for (let k = 0; k <= 9; k++) { const a = k / 8 * TAU + PI / 8; loop.push([150 + Math.cos(a) * 41, 110 + Math.sin(a) * 41]); }
  g.strokeStyle = YEL; g.lineWidth = 6.4; g.beginPath(); loop.slice(0, 8).forEach(([x, y], i) => { const nx = loop[i + 1]; if (!i) g.moveTo((x + nx[0]) / 2, (y + nx[1]) / 2); const n2 = loop[(i + 2) % 8]; g.arcTo(nx[0], nx[1], (nx[0] + n2[0]) / 2, (nx[1] + n2[1]) / 2, 9); }); g.closePath(); g.stroke();
  // stations: a tick on one side of the line, in the line's colour
  const tick = (x, y, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(-2.2, 0, 4.4, 7.4); g.restore(); };
  [[24, 96, PI, RED], [84, 128, -PI * .75, RED], [117, 161, -PI * .75, RED], [183, 161, PI * .75, RED], [216, 128, PI * .75, RED], [276, 96, PI, RED],
   [16, 154, 0, GRN], [98, 216, PI / 4, GRN], [202, 216, -PI / 4, GRN], [247, 171, -PI / 4, GRN], [284, 154, 0, GRN], [53, 171, PI / 4, GRN],
   [150, 44, -PI / 2, BLU], [150, 218, PI / 2, BLU], [150, 268, -PI / 2, BLU], [30, 254, PI / 2, BRN], [50, 208, PI * .75, BRN], [270, 254, -PI / 2, PNK], [250, 208, -PI * .75, PNK],
   [112, 94, PI * .75 + PI / 2, YEL], [188, 94, -PI * .75 - PI / 2, YEL], [109, 118, PI / 2, YEL], [191, 118, -PI / 2, YEL]].forEach(t => tick(...t));
  // termini
  [[0, 96, RED], [0, 154, GRN], [297, 96, RED], [297, 154, GRN]].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y - 6, 3, 12); }); g.fillStyle = BLU; g.fillRect(144, 20, 12, 3);
  // interchanges
  const ic = (x, y, rad = 5.6) => { g.fillStyle = '#fff'; circ(g, x, y, rad); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 2.1; g.stroke(); };
  const link = (x0, y0, x1, y1) => { g.lineCap = 'round'; g.strokeStyle = '#111'; g.lineWidth = 6.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); ic(x0, y0); ic(x1, y1); g.strokeStyle = '#fff'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineCap = 'butt'; };
  ic(150, 69); ic(150, 151); ic(150, 194); ic(150, 242); ic(70, 188); ic(230, 188); link(124, 242, 124, 258); void NAVY;
});

/* ---------- Gold Leaf: after Klimt's Stoclet frieze and The Kiss. The sun is the heart of a tree of life whose branches coil through a sky of leaf gold; one hill wears the man's robe of upright blocks, the other the woman's of ringed discs. ---------- */
set('goldleaf', (g, S) => {
  const r = mulberry(3311), n = vn2(3302), cx = 150, cy = 112, DK = '#3a2710';
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
  // leaf gold laid in squares, burnished unevenly, with seams and specks
  post(g, (d, i, x, y) => { const qx = Math.floor((x + 9) / 37), qy = Math.floor((y + 5) / 37), fx = (x + 9) / 37 - qx, fy = (y + 5) / 37 - qy, sq = hash(qx, qy, 3) - .5;
    const t = fbm(n, x / 30, y / 30, 4), f = n(x * 1.9, y * 1.9); let c = ramp(['#8a6420', '#b88c34', '#d3a947', '#e6c462'], clamp(.2 + t * .7 + sq * .22));
    if (Math.min(fx, fy) < .035) c = c.map(v => v * .86); if (f > .82) c = ramp(['#ecd07a', '#fff0b4'], (f - .82) * 5.5); else if (f < .07) c = [112, 80, 30]; put(d, i, c); });
  const L = P.ridge({ base: 142, depth: 78, power: 1.1, rough: 5, seed: 3303 });
  const GOLD = lg(g, 0, 0, 300, 300, [[0, '#fbe7a0'], [.3, '#e0b653'], [.55, '#f8dd88'], [.8, '#d4a443'], [1, '#f3d782']]);
  // the tree: spirals packed into the sky and hung from the sun
  const nodes = packSpirals({ r, radii: [25, 25, 22, 19, 19, 16, 16, 13, 13, 11, 11, 9, 9, 7.5], gap: 3.2, ok: (x, y, R) => Math.hypot(x - cx, y - cy) > 47 + R && [0, -R, R].every(dx => y + R * .9 < L(x + dx) - 5) });
  const root = { x: cx, y: cy, R: 41 }, stems = growTree(nodes, root, 2.7), W = R => 1.5 + R * .095;
  g.lineCap = 'round'; g.lineJoin = 'round';
  // trunk rising out of the notch
  const trunk = [[141, L(150) + 6], [146, 190], [147, cy + 30], [153, cy + 30], [154, 190], [160, L(150) + 6]]; g.fillStyle = DK; poly(g, trunk); g.fill(); g.strokeStyle = DK; g.lineWidth = 1.6; g.stroke(); g.fillStyle = '#7a5318'; poly(g, trunk); g.fill();
  for (let y = cy + 46; y < L(150); y += 9) { g.fillStyle = y % 18 < 9 ? '#17130f' : '#f3d57c'; g.beginPath(); g.moveTo(150, y); g.lineTo(153.4, y + 6); g.lineTo(146.6, y + 6); g.closePath(); g.fill(); }
  [[DK, 1.5], [null, 0]].forEach(([c, extra]) => { stems.forEach(s => { g.strokeStyle = c || '#b98632'; g.lineWidth = W(s.R) + extra; stemPath(g, s); g.stroke(); }); nodes.forEach(nd => { g.strokeStyle = c || '#b98632'; g.lineWidth = W(nd.R) + extra; stroke(g, spiralPts(nd)); }); });
  stems.forEach(s => { g.strokeStyle = GOLD; g.lineWidth = W(s.R) * .45; stemPath(g, s); g.stroke(); }); nodes.forEach(nd => { g.strokeStyle = GOLD; g.lineWidth = W(nd.R) * .45; stroke(g, spiralPts(nd)); });
  // what hangs in the branches: eyes, triangles, small discs
  stems.forEach((s, k) => { if (s.R < 12) return; const [x, y] = s.m; if (k % 3 === 0) { const a = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#f4eedc'; g.strokeStyle = DK; g.lineWidth = .8; g.beginPath(); g.moveTo(-6.5, 0); g.quadraticCurveTo(0, -5.4, 6.5, 0); g.quadraticCurveTo(0, 5.4, -6.5, 0); g.fill(); g.stroke(); g.fillStyle = '#2f5d8a'; circ(g, 0, 0, 2.5); g.fill(); g.fillStyle = '#17130f'; circ(g, 0, 0, 1.1); g.fill(); g.restore(); }
    else if (k % 3 === 1) { g.fillStyle = '#17130f'; g.beginPath(); g.moveTo(x, y - 4.4); g.lineTo(x + 3.6, y + 2.6); g.lineTo(x - 3.6, y + 2.6); g.closePath(); g.fill(); g.fillStyle = '#f3d57c'; g.beginPath(); g.moveTo(x, y - 1.6); g.lineTo(x + 1.5, y + 1.4); g.lineTo(x - 1.5, y + 1.4); g.closePath(); g.fill(); } });
  for (let i = 0; i < 150; i++) { const x = r() * 300, y = r() * 240, s = 1 + r() * 1.9; if (y > L(x) - 5 || Math.hypot(x - cx, y - cy) < 46 || nodes.some(o => Math.hypot(o.x - x, o.y - y) < o.R + 2.5)) continue; g.fillStyle = r() < .2 ? '#f4eedc' : r() < .3 ? '#17130f' : '#fbe59a'; circ(g, x, y, s); g.fill(); g.strokeStyle = 'rgba(58,39,16,.7)'; g.lineWidth = .45; g.stroke(); }
  // sun: rings of gold, black and white
  g.fillStyle = GOLD; circ(g, cx, cy, 42); g.fill(); g.strokeStyle = DK; g.lineWidth = 1.5; g.stroke();
  for (let k = 0; k < 32; k++) { const a = k / 32 * TAU; g.fillStyle = k % 2 ? '#17130f' : '#f4eedc'; g.save(); g.translate(cx + Math.cos(a) * 36, cy + Math.sin(a) * 36); g.rotate(a); g.fillRect(-2.7, -3.1, 5.4, 6.2); g.restore(); }
  g.strokeStyle = DK; g.lineWidth = .8; circ(g, cx, cy, 31); g.stroke(); circ(g, cx, cy, 21); g.stroke();
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + .1, x = cx + Math.cos(a) * 26, y = cy + Math.sin(a) * 26; g.fillStyle = ['#b9432e', '#2f5d8a', '#f4eedc', '#3f7a52'][k % 4]; circ(g, x, y, 2.8); g.fill(); g.strokeStyle = DK; g.lineWidth = .5; g.stroke(); }
  { const pts = []; for (let t = 0; t <= 3 * TAU; t += .12) { const q = 18 * (1 - t / (3.2 * TAU)); pts.push([cx + Math.cos(t) * q, cy + Math.sin(t) * q]); } g.strokeStyle = DK; g.lineWidth = 2.6; stroke(g, pts); g.strokeStyle = '#8a5c1a'; g.lineWidth = 1.5; stroke(g, pts); }
  // the two hills as robes
  const left = [...P.line(L, -10, 150, 3), [150, 320], [-10, 320]], right = [...P.line(L, 150, 310, 3), [310, 320], [150, 320]];
  g.fillStyle = lg(g, 0, 140, 0, 300, [[0, '#e9c867'], [1, '#c79a3c']]); poly(g, left); g.fill(); poly(g, right); g.fill();
  P.clip(g, left, () => { let x = -10; while (x < 152) { const w = 6 + r() * 7; let y = L(x + w / 2) + 3 + r() * 5; while (y < 262) { const h = 5 + r() * r() * 26, c = r(); if (c < .72) { g.fillStyle = c < .4 ? '#17130f' : c < .62 ? '#f4eedc' : '#8f8b84'; g.fillRect(x, y, w - 1.4, h); g.strokeStyle = 'rgba(58,39,16,.85)'; g.lineWidth = .5; g.strokeRect(x, y, w - 1.4, h); if (c < .4 && w > 8.5 && h > 10) { g.fillStyle = '#f4eedc'; g.fillRect(x + (w - 1.4) * .32, y + 2.4, (w - 1.4) * .36, h - 4.8); } } y += h + 1.2 + (r() < .2 ? 6 : 0); } x += w; } });
  P.clip(g, right, () => { const cols = ['#b9432e', '#2f5d8a', '#6f4a8a', '#f4eedc', '#3f7a52', '#d98a2e', '#17130f'];
    const discs = packSpirals({ r, radii: [12, 11, 10, 9, 9, 8, 7, 7, 6, 5, 5, 4, 3.4, 2.6], tries: 220, gap: 1, box: [146, 60, 312, 266], ok: (x, y, R) => y - R > L(x) + 2 && x - R > 151 });
    discs.forEach(o => { const k = Math.floor(r() * 6); [1, .68, .4, .16].forEach((f, q) => { if (o.R * f < 1) return; g.fillStyle = q === 3 ? '#fbe59a' : cols[(k + q * 2) % cols.length]; circ(g, o.x, o.y, o.R * f); g.fill(); if (!q) { g.strokeStyle = DK; g.lineWidth = .7; g.stroke(); } }); });
    g.strokeStyle = 'rgba(74,50,18,.75)'; g.lineWidth = .8; for (let i = 0; i < 60; i++) { const x = 152 + r() * 150, y = L(x) + 6 + r() * 110; if (discs.some(o => Math.hypot(o.x - x, o.y - y) < o.R + 3.4)) continue; g.beginPath(); for (let t = 0; t < 2 * TAU; t += .25) g.lineTo(x + Math.cos(t) * t * .26, y + Math.sin(t) * t * .26); g.stroke(); } });
  g.strokeStyle = DK; g.lineWidth = 1.6; stroke(g, P.line(L)); g.beginPath(); g.moveTo(150, L(150)); g.lineTo(150, 320); g.stroke();
  // meadow
  const M = x => 246 + 10 * Math.sin(x / 40 + 1) + Math.abs(x - 150) * -.06;
  g.fillStyle = '#3d5a34'; poly(g, P.under(M)); g.fill();
  P.clip(g, P.under(M), () => { for (let i = 0; i < 420; i++) { const x = r() * 300, y = M(x) + r() * 60; g.fillStyle = jit(r() < .5 ? '#4f7340' : '#2f4a2c', 20, r); circ(g, x, y, 1 + r() * 2); g.fill(); }
    const cols = ['#c8413a', '#e9879a', '#f4eedc', '#3f6fa8', '#f0c84a', '#8a5aa8', '#e9879a']; for (let i = 0; i < 190; i++) { const x = r() * 300, y = M(x) + 3 + r() * 56, s = 1.6 + r() * 2.8, c = cols[Math.floor(r() * cols.length)]; g.fillStyle = c; circ(g, x, y, s); g.fill(); g.fillStyle = c === '#f0c84a' ? '#c8413a' : '#f0c84a'; circ(g, x, y, s * .4); g.fill(); } });
  for (let i = 0; i < 16; i++) { const x = r() * 300, y0 = M(x) + 2; g.strokeStyle = '#d2a646'; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (r() - .5) * 6, y0 + 18 + r() * 20); g.stroke(); g.fillStyle = '#e8c860'; for (let k = 0; k < 4; k++) { const yy = y0 + 4 + k * 6; g.beginPath(); g.moveTo(x - 2.4, yy); g.lineTo(x + 2.4, yy); g.lineTo(x, yy + 4); g.closePath(); g.fill(); } }
  grain(g, .06);
});

/* ---------- Fresco: after Giotto, Joachim among the Shepherds and the Flight into Egypt. The crags are modelled, not outlined: stepped ledges with pale tops, split into facets that are light above and shadowed below. ---------- */
set('fresco', (g, S) => {
  const r = mulberry(3201), n = vn2(3202);
  g.fillStyle = '#27457f'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = rg(g, 150, 108, 10, 70, [[0, 'rgba(240,215,140,.35)'], [1, 'rgba(240,215,140,0)']]); g.fillRect(0, 0, 300, 300);
  g.fillStyle = '#d8b560'; circ(g, 150, 108, 22); g.fill(); g.strokeStyle = '#8c6a2a'; g.lineWidth = 1; g.stroke(); g.strokeStyle = 'rgba(120,85,30,.6)'; g.lineWidth = .6; circ(g, 150, 108, 18); g.stroke();
  for (let a = 0; a < TAU; a += TAU / 28) { g.beginPath(); g.moveTo(150 + Math.cos(a) * 18, 108 + Math.sin(a) * 18); g.lineTo(150 + Math.cos(a) * 22, 108 + Math.sin(a) * 22); g.stroke(); }
  // a stepped profile: sloping treads and steep risers, different on each side
  const steps = (seed, rise, u0, tw0) => { const q = mulberry(seed), pts = [[0, 0]], treads = []; let u = u0, h = 0; pts.push([u0, 0]); while (u < 175) { const rw = 5 + q() * 6, rh = rise * (.7 + q() * .7), tw = tw0 * (.7 + q() * .8), ts = 2 + q() * 7; u += rw; h += rh; pts.push([u, h]); treads.push([u + tw * .5, h + ts * .5]); u += tw; h += ts; pts.push([u, h]); }
    const f = v => { for (let i = 1; i < pts.length; i++) if (v <= pts[i][0]) { const [a, b] = pts[i - 1], [c, d] = pts[i], t = (v - a) / (c - a || 1); return b + (d - b) * t * t * (3 - 2 * t) * .5 + (d - b) * t * .5; } return pts[pts.length - 1][1]; }; f.treads = treads; return f; };
  const mk = (base, rise, u0, tw0, seed) => { const A = steps(seed, rise, u0, tw0), B = steps(seed + 7, rise, u0, tw0); const f = x => base - (x < 150 ? A(150 - x) : B(x - 150)) + (n(x * .21, seed) - .5) * 3; f.A = A; f.B = B; f.base = base; return f; };
  const back = mk(232, 33, 2, 21, 3211), front = mk(268, 24, 34, 24, 3231);
  const ROCK = ['#6e5f47', '#9d8d70', '#c9bb9a', '#e6dcc2', '#f7f1df'];
  const facet = (x, y, wx, wy, seed) => { const gx = x / wx, gy = y / wy + Math.floor(gx) * .37 * 0, ix = Math.floor(gx), iy = Math.floor(gy); let f1 = 9, f2 = 9, bx = 0, by = 0, bt = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const sx = ix + a + .15 + .7 * hash(ix + a, iy + b, seed), sy = iy + b + .15 + .7 * hash(ix + a, iy + b, seed + 1), d = Math.max(Math.abs(gx - sx + (gy - sy) * .45), Math.abs(gy - sy)) * .8 + Math.hypot(gx - sx, gy - sy) * .2; if (d < f1) { f2 = f1; f1 = d; bx = gx - sx; by = gy - sy; bt = hash(ix + a, iy + b, seed + 2); } else if (d < f2) f2 = d; }
    return [bx, by, bt, f2 - f1]; };
  post(g, (d, i, x, y) => { const yb = back(x), yf = front(x); if (y < yb && y < yf) return; const isF = y >= yf, top = isF ? yf : yb, dy = y - top, sd = x < 150 ? 1 : -1;
    const w = (fbm(n, x / 20, y / 20, 2) - .5) * 5, [bx, by, bt, e] = facet(x + w, y + w * .6 + (isF ? 400 : 0), isF ? 25 : 21, isF ? 40 : 34, isF ? 11 : 5);
    let Lm = .6 + (bt - .5) * .2 - by * .62 - bx * sd * .3 + .34 * Math.exp(-dy / 7) - Math.min(.2, dy / 520) + (isF ? .07 : 0);
    if (e < .06) Lm -= .16 * (1 - e / .06); Lm += (fbm(n, x / 3, y / 3, 2) - .5) * .1; if (!isF && yf - y < 12 && yf - y > 0) Lm -= .16 * (1 - (yf - y) / 12);
    const c = ramp(ROCK, clamp(Lm)), warm = fbm(n, x / 50 + 20, y / 50, 2) - .5; c[0] += warm * 22; c[2] -= warm * 14; put(d, i, c); });
  // a dry-brush line along the skyline and the ledges
  g.lineJoin = 'round'; [back, front].forEach(f => { g.strokeStyle = 'rgba(92,74,48,.55)'; g.lineWidth = .7; stroke(g, P.line(f, -10, 310, 1.5)); });
  const tree = (x, y, s) => { g.strokeStyle = '#5a4630'; g.lineWidth = 1.4 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2.4 * s, y - 10 * s, x, y - 20 * s); g.stroke(); g.lineWidth = .8 * s; [[-6, -23], [6, -25], [0, -29]].forEach(([dx, dy]) => { g.beginPath(); g.moveTo(x, y - 14 * s); g.lineTo(x + dx * s, y + dy * s); g.stroke(); });
    [[-7, -25, 6], [7, -27, 6.5], [0, -34, 7.5], [-3, -29, 5.5], [4, -31, 5]].forEach(([dx, dy, q]) => { g.fillStyle = '#2f4a34'; circ(g, x + dx * s, y + dy * s, q * s); g.fill(); for (let j = 0; j < 22; j++) { const a = r() * TAU, d = Math.sqrt(r()) * q * s, up = Math.sin(a) < 0; g.fillStyle = up ? (r() < .5 ? '#8aa66c' : '#6f8f5a') : '#49683f'; g.beginPath(); g.ellipse(x + dx * s + Math.cos(a) * d, y + dy * s + Math.sin(a) * d, 1.2 * s, .65 * s, a, 0, TAU); g.fill(); } }); };
  [[back.A.treads[1], -1, .9], [back.A.treads[3], -1, 1], [back.B.treads[2], 1, .9], [back.B.treads[4], 1, 1], [front.A.treads[1], -1, .8]].forEach(([t, sd, s]) => { if (!t) return; const x = 150 + sd * t[0]; tree(x, (s === .8 ? front : back)(x) + 1, s); });
  // ground, hut, sheep
  g.fillStyle = lg(g, 0, 262, 0, 300, [[0, '#c3b28a'], [1, '#a8966e']]); poly(g, P.under(x => 270 + 4 * Math.sin(x / 37))); g.fill();
  g.fillStyle = '#d9cba6'; poly(g, [[216, 272], [216, 248], [246, 248], [246, 272]]); g.fill(); g.fillStyle = '#b89a5e'; poly(g, [[212, 249], [231, 236], [250, 249]]); g.fill(); g.fillStyle = '#3a2c20'; g.fillRect(226, 256, 9, 16);
  g.strokeStyle = '#8a7446'; g.lineWidth = .5; for (let y = 239; y < 249; y += 2.4) { g.beginPath(); g.moveTo(231 - (y - 236) * 1.4, y); g.lineTo(231 + (y - 236) * 1.4, y); g.stroke(); }
  [[78, 280, 1], [98, 286, -1], [118, 279, 1], [178, 284, -1], [156, 290, 1]].forEach(([x, y, d]) => { g.fillStyle = '#f2ecdc'; g.beginPath(); g.ellipse(x, y, 6.5, 4, 0, 0, TAU); g.fill(); g.fillStyle = '#e4dcc6'; circ(g, x + d * 6, y - 2.5, 2.4); g.fill(); g.strokeStyle = '#6e5f48'; g.lineWidth = .8; g.beginPath(); g.moveTo(x - 3, y + 3.5); g.lineTo(x - 3, y + 7); g.moveTo(x + 3, y + 3.5); g.lineTo(x + 3, y + 7); g.stroke(); g.fillStyle = '#3a2c20'; circ(g, x + d * 7, y - 2.8, .5); g.fill(); });
  // surface: plaster grain, worn azurite, day-joins, cracks
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 5, y / 5, 4) - .5) * 22; d[i] += k; d[i + 1] += k; d[i + 2] += k;
    if (y < Math.min(back(x), front(x)) - 2 && Math.hypot(x - 150, y - 108) > 26) { const dk = (fbm(n, x / 30 + 9, y / 30, 3) - .5) * 40; d[i] += dk * .6; d[i + 1] += dk * .7; d[i + 2] += dk; const l = fbm(n, x / 22 + 70, y / 22, 4); if (l > .64) put(d, i, ramp(['#6f6a78', '#8d8690'], fbm(n, x / 3, y / 3, 2)), clamp((l - .64) * 22) * .85); }
    if (fbm(n, x / 2 + 300, y / 2, 2) > .8) put(d, i, [238, 230, 212], .28); });
  g.lineWidth = .8; [[[-10, 40], [90, 36], [180, 43], [310, 38]], [[226, -10], [229, 70], [221, 130]]].forEach(s => { g.strokeStyle = 'rgba(20,14,8,.28)'; stroke(g, P.jopen(s, 3205, 2, 5)); g.save(); g.translate(.8, .8); g.strokeStyle = 'rgba(255,250,235,.22)'; stroke(g, P.jopen(s, 3205, 2, 5)); g.restore(); });
  g.strokeStyle = 'rgba(40,28,16,.2)'; g.lineWidth = .4; for (let i = 0; i < 18; i++) { let x = r() * 300, y = r() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - .5) * 16; y += (r() - .5) * 16; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Persian Tile (replaces Illuminated): after the dome of the Sheikh Lotfollah Mosque, Isfahan. The sky is the dome: a sunburst at the centre and rings of lemon medallions that grow as they leave it. The hills are haft-rang tile with scrolling vines. ---------- */
set('illuminated', (g, S) => {
  const r = mulberry(3411), n = vn2(3412), cx = 150, cy = 112, N = 24, q = Math.exp(PI / N * 1.06), r0 = 31;
  const NAVY = '#16224f', COB = '#1f3f9c', TURQ = '#35a39c', CRM = '#f6f1e4', OCH = '#d2a44a';
  g.fillStyle = NAVY; g.fillRect(0, 0, SZ, SZ);
  const lp = (k, j, a, b) => { const th = (j + (k % 2) / 2) * TAU / N + a * PI / N - PI / 2, rad = r0 * Math.pow(q, k + b); return [cx + Math.cos(th) * rad, cy + Math.sin(th) * rad]; };
  const lemon = (k, j, s, p = 1.45) => { const pts = []; for (let t = 0; t < TAU; t += TAU / 40) { const c = Math.cos(t), sn = Math.sin(t); pts.push(lp(k, j, s * Math.sign(c) * Math.pow(Math.abs(c), 2 / p), s * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / p))); } return pts; };
  for (let k = 0; k < 17; k++) { const rad = r0 * Math.pow(q, k), size = rad * PI / N; if (rad - size * 1.2 > 235) break; for (let j = 0; j < N; j++) { const [mx, my] = lp(k, j, 0, 0); if (mx < -size * 1.3 || mx > 300 + size * 1.3 || my < -size * 1.3 || my > 300) continue;
      const glow = clamp(1.05 - rad / 250); g.fillStyle = P.mix('#a8792c', '#f0cf78', glow * (.75 + .25 * hash(k, j, 5))); poly(g, lemon(k, j, .86)); g.fill(); g.strokeStyle = CRM; g.lineWidth = Math.min(1, .35 + size * .04); g.stroke();
      if (size > 4.4) { g.strokeStyle = NAVY; g.lineWidth = Math.min(.9, size * .07); poly(g, lemon(k, j, .66)); g.stroke();
        // a small flower in each medallion
        const pr = size * .15; g.fillStyle = NAVY; [[0, .3], [0, -.3], [.3, 0], [-.3, 0]].forEach(([a, b]) => { const [px, py] = lp(k, j, a, b); circ(g, px, py, pr); g.fill(); }); g.fillStyle = (k + j) % 2 ? TURQ : CRM; circ(g, mx, my, pr * .9); g.fill();
        if (size > 8) { g.fillStyle = COB; [[0, .52], [0, -.52]].forEach(([a, b]) => { const [px, py] = lp(k, j, a, b); circ(g, px, py, pr * .6); g.fill(); }); } }
      else { g.fillStyle = NAVY; circ(g, mx, my, size * .22); g.fill(); } } }
  // the sunburst
  g.fillStyle = rg(g, cx, cy, 0, 120, [[0, 'rgba(255,236,160,.55)'], [1, 'rgba(255,236,160,0)']]); g.fillRect(0, 0, 300, 300);
  g.fillStyle = NAVY; circ(g, cx, cy, r0 / Math.sqrt(q) + .5); g.fill(); g.fillStyle = rg(g, cx, cy, 2, 27, [[0, '#fff3c0'], [.6, '#f0cf78'], [1, '#d2a44a']]); circ(g, cx, cy, 26.5); g.fill();
  g.strokeStyle = 'rgba(110,70,20,.7)'; g.lineWidth = .5; for (let k = 0; k < 48; k++) { const a = k / 48 * TAU; g.beginPath(); g.moveTo(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11); g.lineTo(cx + Math.cos(a) * (k % 2 ? 22 : 25.5), cy + Math.sin(a) * (k % 2 ? 22 : 25.5)); g.stroke(); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.fillStyle = k % 2 ? COB : TURQ; g.beginPath(); g.ellipse(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 3.6, 1.5, a, 0, TAU); g.fill(); } g.fillStyle = NAVY; circ(g, cx, cy, 3.2); g.fill(); g.fillStyle = CRM; circ(g, cx, cy, 1.5); g.fill();
  g.strokeStyle = NAVY; g.lineWidth = .8; circ(g, cx, cy, 11); g.stroke(); circ(g, cx, cy, 26.5); g.stroke();
  // the hills: glazed tile with scrolling vines (islimi)
  const far = P.ridge({ base: 150, depth: 66, power: 1.1, rough: 2, seed: 3413 }), near = P.ridge({ base: 208, depth: 84, power: 1.7, rough: 2, seed: 3415 });
  const hill = (f, lower, ground, vine, leaf, bud, band, bead, seed) => { const q2 = mulberry(seed), region = P.under(f);
    P.clip(g, region, () => { g.fillStyle = ground; g.fillRect(0, 0, 300, 300);
      const nodes = packSpirals({ r: q2, radii: [17, 17, 15, 15, 13, 13, 11, 11, 9, 9, 7], gap: 2.4, tries: 200, ok: (x, y, R) => y - R > f(x) + 7 && (!lower || y - R * .3 < lower(x) + 8) && y < 306 });
      const root = { x: 150, y: f(150) + 6, R: 2 }, stems = growTree(nodes, root, 1.9); g.lineCap = 'round';
      g.strokeStyle = vine; g.lineWidth = 1; stems.forEach(s => { stemPath(g, s); g.stroke(); });
      nodes.forEach(nd => { const pts = spiralPts(nd); g.strokeStyle = vine; g.lineWidth = 1; stroke(g, pts);
        for (let i = 4; i < pts.length - 6; i += 7) { const [x, y] = pts[i], [x2, y2] = pts[i + 1], a = Math.atan2(y2 - y, x2 - x), side = (i / 7) % 2 ? 1 : -1, la = a + side * 1.0, L2 = 3 + nd.R * .16; g.fillStyle = leaf; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(la + .6) * L2 * .7, y + Math.sin(la + .6) * L2 * .7, x + Math.cos(la) * L2 * 1.5, y + Math.sin(la) * L2 * 1.5); g.quadraticCurveTo(x + Math.cos(la - .6) * L2 * .7, y + Math.sin(la - .6) * L2 * .7, x, y); g.fill(); }
        const [ex, ey] = pts[pts.length - 1], pr = 1.6 + nd.R * .12; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.fillStyle = bud; circ(g, ex + Math.cos(a) * pr * 1.25, ey + Math.sin(a) * pr * 1.25, pr * .78); g.fill(); } g.fillStyle = OCH; circ(g, ex, ey, pr * .75); g.fill(); g.strokeStyle = NAVY; g.lineWidth = .4; g.stroke(); });
      // tile joints
      for (let v = 0; v <= 300; v += 30) { g.fillStyle = 'rgba(8,14,40,.28)'; g.fillRect(v - .4, 0, .8, 300); g.fillRect(0, v - .4, 300, .8); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(v + .5, 0, .5, 300); g.fillRect(0, v + .5, 300, .5); } });
    // the border course along the ridge
    const ln = P.line(f, -10, 310, 2); g.lineJoin = 'round'; g.lineCap = 'butt'; g.strokeStyle = NAVY; g.lineWidth = 9; stroke(g, ln); g.strokeStyle = band; g.lineWidth = 6.4; stroke(g, ln); g.strokeStyle = CRM; g.lineWidth = .6; g.save(); g.translate(0, -2.6); stroke(g, ln); g.translate(0, 5.2); stroke(g, ln); g.restore();
    g.lineCap = 'round'; g.strokeStyle = bead; g.lineWidth = 2.6; g.setLineDash([.1, 6.5]); stroke(g, ln); g.setLineDash([]); };
  hill(far, near, COB, CRM, TURQ, CRM, TURQ, CRM, 3421); hill(near, null, '#2b8f8c', CRM, NAVY, '#f3d58a', OCH, NAVY, 3423);
  // glaze: small tone shifts and a soft sheen
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 18, y / 18, 3) - .5) * 20 + (hash(Math.floor(x / 30), Math.floor(y / 30), 9) - .5) * (y > far(x) ? 12 : 0) + (n(x * 1.6, y * 1.6) - .5) * 7; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Cyanotype: a photogram after Anna Atkins. Real plant structure: fronds with pinnae and pinnules, grasses with blades and panicles, umbels on forked stems, leaves that let light through. Some lie flat and print sharp; some lift off the paper and print soft. ---------- */
set('cyano', (g, S) => {
  g.fillStyle = '#f3ede0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(19);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 12, seed: 181 }), near = P.ridge({ base: 188, depth: 72, power: 1.4, rough: 8, seed: 183 });
  const edge = jitter(rectPts(16, 14, 284, 286), 7, 7, 4);
  g.save(); poly(g, edge); g.clip();
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#0f2a5c'], [1, '#1a3f7a']]); g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#25528f'; poly(g, P.under(far)); g.fill(); g.fillStyle = '#1b4380'; poly(g, P.under(near)); g.fill();
  g.lineCap = 'round'; for (let i = 0; i < 260; i++) { g.strokeStyle = r() < .5 ? 'rgba(10,30,70,.10)' : 'rgba(80,120,180,.07)'; g.lineWidth = 6 + r() * 14; const x = r() * 320 - 10, y = r() * 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + r() * 40, y + (r() - .5) * 6); g.stroke(); }
  const sg = g.createRadialGradient(150, 112, 4, 150, 112, 30); sg.addColorStop(0, 'rgba(226,236,244,.95)'); sg.addColorStop(.85, 'rgba(206,222,236,.9)'); sg.addColorStop(1, 'rgba(206,222,236,0)'); g.fillStyle = sg; circ(g, 150, 112, 30); g.fill();
  let A = 1; const W = a => `rgba(236,243,248,${(a * A).toFixed(3)})`;
  const walk = (x, y, a, len, bend, wob = 0) => { const p = []; for (let s = 0; s <= len; s += 2) { p.push([x, y, a, s / len]); a += bend * 2 + (r() - .5) * wob; x += Math.cos(a) * 2; y += Math.sin(a) * 2; } return p; };
  const strokePts = (p, w, a) => { g.strokeStyle = W(a); g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const leafShape = (x, y, a, L, wd) => { const tx = x + Math.cos(a) * L, ty = y + Math.sin(a) * L, nx = -Math.sin(a) * wd, ny = Math.cos(a) * wd, mx = x + Math.cos(a) * L * .42, my = y + Math.sin(a) * L * .42; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx + nx, my + ny, tx, ty); g.quadraticCurveTo(mx - nx, my - ny, x, y); };
  // a fern frond: rachis, pinnae in pairs, pinnules along each pinna
  const fern = (x, y, a, len, bend, sc) => { const sp = walk(x, y, a, len, bend, .012);
    sp.forEach(([px, py, pa, t], i) => { if (t < .1 || i % 3) return; const Lp = sc * 36 * Math.pow(Math.sin(PI * (.06 + .94 * t)), .75) * (1 - t * .3); [1, -1].forEach(side => { const pin = walk(px, py, pa + side * (1.32 - .5 * t), Lp, -side * .012, 0);
        pin.forEach(([qx, qy, qa, u], k) => { if (!k) return; const pl = (4.4 * (1 - u) + .9) * sc * (1 - t * .35); [1, -1].forEach(s2 => { g.fillStyle = W(.62 + r() * .2); leafShape(qx, qy, qa + s2 * 1.05, pl, pl * .34); g.fill(); }); });
        strokePts(pin, .5, .85); }); });
    strokePts(sp, 1.3 * sc, .95); };
  // a grass: a thin culm, one or two long blades, a loose panicle of spikelets
  const grass = (x, y, a, h, bend) => { const st = walk(x, y, a, h, bend, .008); strokePts(st, .8, .9);
    [[.12, 1], [.3, -1]].forEach(([t0, side]) => { const [bx, by, ba] = st[Math.floor(st.length * t0)], bl = walk(bx, by, ba + side * .28, h * (.42 + r() * .2), side * .011, 0); g.fillStyle = W(.6); g.beginPath(); bl.forEach(([px, py, pa, u]) => { const w = 1.5 * Math.sin(PI * Math.min(1, u * 1.15 + .08)); g.lineTo(px - Math.sin(pa) * w, py + Math.cos(pa) * w); }); [...bl].reverse().forEach(([px, py, pa, u]) => { const w = 1.5 * Math.sin(PI * Math.min(1, u * 1.15 + .08)); g.lineTo(px + Math.sin(pa) * w, py - Math.cos(pa) * w); }); g.closePath(); g.fill(); });
    st.forEach(([px, py, pa, t], i) => { if (t < .58 || i % 2) return; const side = (i / 2) % 2 ? 1 : -1, bl = walk(px, py, pa + side * (.5 + r() * .3), (1.05 - t) * 34 + 4, side * .022, 0); strokePts(bl, .35, .8); bl.forEach(([qx, qy, qa], k) => { if (k < 2 || k % 2) return; g.fillStyle = W(.85); g.beginPath(); g.ellipse(qx + Math.cos(qa + side * .8) * 1.6, qy + Math.sin(qa + side * .8) * 1.6, 2.1, .7, qa + side * .5, 0, TAU); g.fill(); }); }); };
  // cow parsley: a forked stem, each fork ending in an umbel of umbels
  const umbelHead = (x, y, a, R) => { for (let k = 0; k < 13; k++) { const ra = a + (k / 12 - .5) * 2.2, rl = R * (.82 + .18 * Math.cos((k / 12 - .5) * 2.4)) * (.94 + r() * .12), ex = x + Math.cos(ra) * rl, ey = y + Math.sin(ra) * rl; g.strokeStyle = W(.78); g.lineWidth = .45; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * rl * .4 + Math.cos(ra) * rl * .2, y + Math.sin(a) * rl * .4 + Math.sin(ra) * rl * .2, ex, ey); g.stroke();
      for (let m = 0; m < 9; m++) { const ma = ra + (m / 8 - .5) * 2.6, ml = R * .2 * (.8 + r() * .4), fx = ex + Math.cos(ma) * ml, fy = ey + Math.sin(ma) * ml; g.lineWidth = .3; g.beginPath(); g.moveTo(ex, ey); g.lineTo(fx, fy); g.stroke(); g.fillStyle = W(.92); circ(g, fx, fy, .65 + r() * .5); g.fill(); } } };
  const umbel = (x, y, a, h, R) => { const st = walk(x, y, a, h, (r() - .5) * .004, .01); strokePts(st, 1.1, .92); const [tx, ty, ta] = st[st.length - 1]; umbelHead(tx, ty, ta, R);
    const [fx, fy, fa] = st[Math.floor(st.length * .55)], side = r() < .5 ? 1 : -1, br = walk(fx, fy, fa + side * .5, h * .34, -side * .006, .01); strokePts(br, .7, .9); const [bx, by, ba] = br[br.length - 1]; umbelHead(bx, by, ba, R * .62);
    const [lx, ly, la] = st[Math.floor(st.length * .3)]; [1, -1].forEach(s2 => { const lf = walk(lx, ly, la + s2 * .9, 16, -s2 * .02, 0); strokePts(lf, .4, .8); lf.forEach(([qx, qy, qa], k) => { if (k < 2) return; [1, -1].forEach(s3 => { g.fillStyle = W(.6); leafShape(qx, qy, qa + s3 * .9, 4.5 - k * .3, 1); g.fill(); }); }); }); };
  // a leafy sprig: opposite ovate leaves, thin enough to show their veins
  const sprig = (x, y, a, h, bend) => { const st = walk(x, y, a, h, bend, .01); strokePts(st, .9, .92);
    const leaf = (px, py, la, L) => { g.fillStyle = W(.42); leafShape(px, py, la, L, L * .34); g.fill(); g.strokeStyle = W(.7); g.lineWidth = .35; leafShape(px, py, la, L, L * .34); g.stroke(); g.strokeStyle = W(.85); g.lineWidth = .45; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(la) * L * .94, py + Math.sin(la) * L * .94); g.stroke(); g.lineWidth = .28; for (let v = .2; v < .8; v += .16) { const vx = px + Math.cos(la) * L * v, vy = py + Math.sin(la) * L * v, vl = L * .26 * Math.sin(PI * (v + .08)); [.75, -.75].forEach(o => { g.beginPath(); g.moveTo(vx, vy); g.lineTo(vx + Math.cos(la + o) * vl, vy + Math.sin(la + o) * vl); g.stroke(); }); } };
    st.forEach(([px, py, pa, t], i) => { if (t < .2 || i % 6) return; const L = 15 * (1.08 - t * .6); leaf(px, py, pa + .85, L); leaf(px, py, pa - .85, L); }); const [tx, ty, ta] = st[st.length - 1]; leaf(tx, ty, ta, 9); };
  const UP = -PI / 2;
  // lifted off the paper: paler and soft
  A = .5; g.filter = `blur(${1.1 * S}px)`; fern(232, 300, UP + .2, 120, .0026, .8); grass(70, 300, UP - .12, 120, -.002); grass(178, 300, UP + .1, 100, .003); sprig(120, 300, UP + .05, 74, .002); g.filter = 'none';
  // pressed flat: sharp and bright
  A = 1; grass(44, 300, UP - .2, 150, -.0035); grass(262, 300, UP + .24, 136, .004); grass(204, 300, UP - .04, 92, -.002);
  fern(14, 300, UP + .28, 190, .0034, 1); fern(290, 300, UP - .42, 150, -.003, .86);
  umbel(96, 300, UP - .06, 116, 22); umbel(218, 300, UP + .1, 88, 18);
  sprig(152, 300, UP - .22, 62, -.003);
  g.restore();
  g.globalAlpha = .35; g.strokeStyle = '#1f4b85'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { const y = 8 + r() * 10 + (i > 6 ? 270 : 0), x = 20 + r() * 250; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - .5) * 2); g.stroke(); }
  g.globalAlpha = 1; grain(g, .12);
});

/* ---------- Mosaic: the same Roman floor, laid more carefully. Even joints, rings round the sun, courses along each slope, a dark outline course on every edge, stone that varies from piece to piece. ---------- */
set('tesserae', (g) => {
  const r = mulberry(26), GROUT = '#b3a68e'; g.fillStyle = GROUT; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 8, seed: 251 }), near = P.ridge({ base: 190, depth: 80, power: 1.6, rough: 5, seed: 253 });
  const sx = 150, sy = 138, T = 6.3, IN = 23, OUT = 277;
  const piece = (x, y, a, w, h, col, amt = 16) => { g.save(); g.translate(x, y); g.rotate(a); const p = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([px, py]) => [px + (r() - .5) * .9, py + (r() - .5) * .9]);
    g.fillStyle = jit(col, amt, r); poly(g, p); g.fill(); g.restore();
    g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = .5; g.beginPath(); g.moveTo(p[3][0] + .4, p[3][1] - .4); g.lineTo(p[0][0] + .4, p[0][1] + .4); g.lineTo(p[1][0] - .4, p[1][1] + .4); g.stroke(); g.strokeStyle = 'rgba(40,25,10,.2)'; g.beginPath(); g.moveTo(p[1][0] - .4, p[1][1] + .4); g.lineTo(p[2][0] - .4, p[2][1] - .4); g.lineTo(p[3][0] + .4, p[3][1] - .4); g.stroke(); g.restore(); };
  const pick = a => a[Math.floor(r() * a.length)], inside = (x, y) => x > IN && x < OUT && y > IN && y < OUT;
  // sky and sun: rings from the sun outward
  P.clip(g, rectPts(IN - 3, IN - 3, OUT + 3, OUT + 3), () => {
    for (let k = 0, rad = 0; rad < 250; k++, rad = k * T) { const n = k ? Math.round(TAU * rad / T) : 1, off = r() * TAU, tw = k ? TAU * rad / n - .9 : T - .9;
      for (let i = 0; i < n; i++) { const a = off + i / n * TAU, x = sx + Math.cos(a) * rad, y = sy + Math.sin(a) * rad; if (!inside(x, y) && (x < IN - 4 || x > OUT + 4 || y < IN - 4 || y > OUT + 4)) continue; if (y > far(x) - T * .62) continue;
        let col; if (k <= 1) col = '#f6cf6a'; else if (k <= 3) col = pick(['#f2b44a', '#eea63e', '#f5c05c']); else if (k === 4) col = pick(['#e0892e', '#d97a28']); else if (k === 5) col = '#8a4a22';
        else { const t = clamp((rad - 36) / 150); const A = hex(pick(['#f3d9a6', '#efcf98', '#f6e0b4'])), B = hex(pick(['#e9dcc4', '#e3d6c0', '#efe6d2'])); col = r() < .06 ? '#c9d0cc' : '#' + A.map((v, q) => Math.round(v + (B[q] - v) * t).toString(16).padStart(2, '0')).join(''); }
        piece(x, y, a + PI / 2, tw, T - .9, col, k === 5 ? 10 : 14); } }
    // hills: an outline course on the ridge, then courses that follow it down
    const courses = (f, lower, cols, outline) => { for (let c = 0; c < 44; c++) { const off = c * T; let x = IN - 6 + (c % 2) * T / 2; while (x < OUT + 6) { const a = slopeOf(f, x), y = f(x) + off / Math.cos(a) * .98; if (y < 305 && (!lower || y < lower(x) - T * .62)) piece(x, y, a, T - .9, T - .9, c === 0 ? outline : c < 3 ? cols[0] : pick(cols.slice(1)), c === 0 ? 8 : 16); x += T * Math.cos(a); } } };
    courses(far, near, ['#d08a62', '#b9643c', '#c27350', '#a9562f', '#c98058'], '#6b3220');
    courses(near, null, ['#7c9a72', '#4f6e55', '#5d7c60', '#46634c', '#587a52', '#3d5a44'], '#22382a');
  });
  // border: a black band with a line of white stones, all tesserae
  g.fillStyle = GROUT; g.fillRect(0, 0, 300, IN - 3); g.fillRect(0, OUT + 3, 300, 300); g.fillRect(0, 0, IN - 3, 300); g.fillRect(OUT + 3, 0, 300, 300);
  const bs = 4.8, nB = Math.round((300 - 10) / bs), stp = 290 / nB;
  for (let row = 0; row < 3; row++) for (let i = 0; i < nB; i++) { const u = 5 + stp / 2 + i * stp, v = 5 + stp / 2 + row * stp, white = row === 1 && i % 2 === 0 && i > 2 && i < nB - 3, col = white ? '#efe6d2' : '#221f1c';
    piece(u, v, 0, stp - .8, stp - .8, col, 8); piece(u, 300 - v, 0, stp - .8, stp - .8, col, 8); if (i > 2 && i < nB - 3) { piece(v, u, 0, stp - .8, stp - .8, col, 8); piece(300 - v, u, 0, stp - .8, stp - .8, col, 8); } }
  grain(g, .1);
});

/* ---------- Ink Wash: the same scroll without the flat band. Each rock mass now falls away below the frame, so nothing runs level behind the front peaks. ---------- */
set('inkwash', (g) => {
  const r = mulberry(341), INK = (a) => `rgba(28,26,24,${a})`;
  g.fillStyle = '#f1ead9'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(150,130,100,${(r() * .12).toFixed(3)})`; g.lineWidth = .4; const x = r() * 300, y = r() * 300, a = r() * TAU; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); g.stroke(); }
  g.fillStyle = 'rgba(205,90,64,.72)'; circ(g, 150, 112, 15); g.fill();
  const mountain = (peaks, tone, fadeTo, base, seed, texture) => { const n = P.noise1(seed), f = x => { let y = 340; peaks.forEach(([cx, top, w]) => { y = Math.min(y, top + (340 - top) * (1 - Math.exp(-(((x - cx) / (w * 1.22)) ** 2)))); }); return y + (n(x * .08) - .5) * 6 + (n(x * .3 + 5) - .5) * 2; };
    const pts = P.under(f, 320, -10, 310, 2); let minY = Math.min(...peaks.map(p => p[1]));
    g.fillStyle = lg(g, 0, minY, 0, fadeTo, [[0, INK(tone)], [.55, INK(tone * .55)], [1, INK(0)]]); poly(g, pts); g.fill();
    for (let pass = 0; pass < 3; pass++) { g.strokeStyle = INK(.28 + tone * .5); g.lineWidth = .8 + r() * 1.2; g.beginPath(); for (let x = -10; x <= 310; x += 3) { const y = f(x) + (r() - .5) * 1.2; if (y > fadeTo - 26) { g.stroke(); g.beginPath(); continue; } if (r() < .04) { g.stroke(); g.beginPath(); } g.lineTo(x, y); } g.stroke(); }
    if (texture) { P.clip(g, pts, () => { for (let i = 0; i < texture; i++) { const x = r() * 320 - 10, top = f(x), y = top + Math.pow(r(), 1.6) * (base - top) * .7, s = Math.atan2(f(x + 3) - f(x - 3), 6), a = PI / 2 + s * .9 + (r() - .5) * .3, l = 5 + r() * 11; if (top > base - 8) continue; g.strokeStyle = INK(.12 + r() * .3 * tone); g.lineWidth = .5 + r() * .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } });
      for (let x = -10; x < 310; x += 2) if (r() < .22 && f(x) < fadeTo - 30) { g.fillStyle = INK(.55 + r() * .35); circ(g, x + (r() - .5) * 3, f(x) + r() * 5, .6 + r() * 1.3); g.fill(); } }
    return f; };
  mountain([[150, 132, 26], [128, 146, 18], [174, 142, 20]], .2, 220, 190, 343, 0);
  const mist = (y, h, a) => { g.fillStyle = lg(g, 0, y - h, 0, y + h, [[0, 'rgba(241,234,217,0)'], [.5, `rgba(241,234,217,${a})`], [1, 'rgba(241,234,217,0)']]); g.fillRect(0, y - h, 300, h * 2); };
  mist(184, 24, .92);
  mountain([[52, 58, 30], [18, 96, 26], [92, 120, 22]], .78, 300, 250, 345, 520);
  mountain([[250, 74, 28], [286, 104, 24], [208, 132, 20]], .72, 300, 250, 347, 480);
  mountain([[30, 198, 34], [104, 222, 20]], .95, 316, 286, 349, 260); mountain([[272, 206, 32], [206, 228, 18]], .9, 316, 286, 351, 240);
  mist(296, 16, .9);
  const pine = (x, y, h, lean) => { g.strokeStyle = INK(.9); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * .6, y - h * .5, x + lean, y - h); g.stroke();
    for (let k = 0; k < 5; k++) { const t = .35 + k * .15, bx = x + lean * t * t, by = y - h * t, side = k % 2 ? 1 : -1, ex = bx + side * (14 - k * 2), ey = by - 2; g.lineWidth = .8; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
      for (let m = 0; m < 12; m++) { const px = bx + (ex - bx) * (m / 12), a = -PI / 2 + (r() - .5) * 1.8; g.strokeStyle = INK(.6 + r() * .3); g.lineWidth = .6; g.beginPath(); g.moveTo(px, ey + 1); g.lineTo(px + Math.cos(a) * 4, ey + 1 + Math.sin(a) * 4); g.stroke(); } } };
  pine(56, 196, 44, 8); pine(74, 200, 34, -6); pine(244, 200, 40, -7);
  g.fillStyle = INK(.85); g.beginPath(); g.moveTo(136, 262); g.quadraticCurveTo(150, 270, 166, 261); g.quadraticCurveTo(152, 265, 136, 262); g.fill(); g.fillRect(151, 252, 1.6, 9); circ(g, 152, 251, 1.8); g.fill();
  g.strokeStyle = INK(.25); g.lineWidth = .6; [[118, 268, 16], [168, 270, 20], [140, 276, 26]].forEach(([x, y, l]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + .5); g.stroke(); });
  g.fillStyle = '#b8402e'; g.fillRect(262, 252, 16, 16); g.fillStyle = '#f1ead9'; g.fillRect(265, 255, 4, 10); g.fillRect(271, 255, 4, 4); g.fillRect(271, 261, 4, 4);
  grain(g, .08);
});

/* ---------- Blueprint: the middle panel of the intro card as its own filter. The geometry the code describes, before any paint: white line on blue, a dot grid, centre lines, every dimension written beside its shape. ---------- */
set('blueprint', (g) => {
  const INK = '#f6f1e4', DIM = '#9fc0ee', cx = 150, cy = 112, R = 30, M = '"DM Mono", monospace';
  g.fillStyle = '#1d3a66'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = 'rgba(255,255,255,.16)'; for (let y = 10; y < 300; y += 14) for (let x = 10; x < 300; x += 14) { circ(g, x, y, .6); g.fill(); }
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .5; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(0, cy); g.lineTo(300, cy); g.moveTo(cx, 0); g.lineTo(cx, 300); g.stroke(); g.setLineDash([]);
  const ridges = [[150, 60, 1], [178, 80, 1.3], [210, 90, 1.7], [240, 95, 2.4]].map(([b, d, p], i) => P.ridge({ base: b, depth: d, power: p, rough: 8, seed: 200 + i }));
  g.fillStyle = '#1d3a66'; ridges.forEach((f, i) => { poly(g, P.under(f)); g.fill(); g.fillStyle = 'rgba(255,255,255,.16)'; P.clip(g, P.under(f), () => { for (let y = 10; y < 300; y += 14) for (let x = 10; x < 300; x += 14) { circ(g, x, y, .6); g.fill(); } }); g.fillStyle = '#1d3a66';
    g.strokeStyle = INK; g.lineWidth = 1.1; g.lineJoin = 'round'; stroke(g, P.line(f)); });
  // the sun, hidden where the first ridge covers it
  P.clip(g, [...P.line(ridges[0]).reverse(), [-10, -10], [310, -10]], () => { g.strokeStyle = INK; g.lineWidth = 1.1; circ(g, cx, cy, R); g.stroke(); });
  g.setLineDash([1.5, 2.5]); g.strokeStyle = 'rgba(246,241,228,.5)'; g.lineWidth = .7; circ(g, cx, cy, R); g.stroke(); g.setLineDash([]); g.fillStyle = INK; circ(g, cx, cy, 1.6); g.fill();
  // dimensions
  g.strokeStyle = DIM; g.fillStyle = DIM; g.lineWidth = .6; const arrow = (x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); [[x0, y0, x1, y1], [x1, y1, x0, y0]].forEach(([ax, ay, bx, by]) => { const a = Math.atan2(by - ay, bx - ax); g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + Math.cos(a + .4) * 4, ay + Math.sin(a + .4) * 4); g.lineTo(ax + Math.cos(a - .4) * 4, ay + Math.sin(a - .4) * 4); g.closePath(); g.fill(); }); };
  arrow(cx, cy, cx + R * Math.cos(-.7), cy + R * Math.sin(-.7)); arrow(20, 20, 20, ridges[0](20)); arrow(8, 284, 292, 284);
  g.beginPath(); [8, 292].forEach(x => { g.moveTo(x, 279); g.lineTo(x, 289); }); [20].forEach(x => { g.moveTo(15, 20); g.lineTo(25, 20); }); g.stroke();
  g.font = `500 6.6px ${M}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText('r = 30', cx + 28, cy - 24); g.fillText('x 150', cx + 4, 14); g.fillText('y 112', 262, cy - 4); g.fillText('300', 142, 280); g.fillText(Math.round(ridges[0](20)) + '', 25, 60);
  ridges.forEach((f, i) => g.fillText('ridge(' + i + ')', 246, f(262) - 4));
  grain(g, .05);
});

/* ---------- Porcelain (replaces the Delft tiles): after Kangxi blue-and-white landscape painting from Jingdezhen. One cobalt under a clear glaze. Each peak is a wash that is darkest at its crest and runs out to bare white, with a darker line drawn on top; mist is porcelain left unpainted. ---------- */
set('delft', (g, S) => {
  const r = mulberry(3501), n = vn2(3502), CO = a => `rgba(24,44,124,${a})`;
  g.fillStyle = '#f3f6f5'; g.fillRect(0, 0, SZ, SZ);
  const mass = peaks => x => { let y = 340; peaks.forEach(([cx, top, w]) => { y = Math.min(y, top + (340 - top) * (1 - Math.exp(-(((x - cx) / (w * 1.22)) ** 2)))); }); return y + (n(x * .07, top0(peaks)) - .5) * 7 + (n(x * .3, 9) - .5) * 2; }, top0 = p => p[0][1];
  const L = [
    { f: mass([[150, 152, 30], [120, 164, 20], [184, 160, 22]]), s: .34, k: 22, fade: 214 },
    { f: mass([[46, 60, 30], [14, 102, 26], [90, 128, 22], [252, 74, 28], [288, 106, 24], [208, 134, 20]]), s: .72, k: 34, fade: 268 },
    { f: mass([[28, 198, 36], [100, 226, 22], [274, 204, 34], [204, 230, 20]]), s: 1, k: 30, fade: 322 } ];
  const RAMP = ['#f3f6f5', '#cdd8ee', '#8fa4d8', '#4764b6', '#1f3890', '#11215f'];
  post(g, (d, i, x, y) => { let t = 0;
    const ds = Math.hypot(x - 150, y - 112); if (ds < 21) t = .1 + .1 * fbm(n, x / 9, y / 9, 2) + (ds > 15 ? (ds - 15) * .03 : 0);
    for (let q = 0; q < 3; q++) { const l = L[q], top = l.f(x); if (y < top) continue; const dy = y - top, fd = clamp((l.fade - y) / 46);
      let v = l.s * (.1 + .9 * Math.exp(-dy / l.k)) * (.72 + .56 * fbm(n, x / 16 + q * 30, y / 22, 3)); v += l.s * .22 * Math.max(0, fbm(n, x / 5 + 50, y / 9 + q * 9, 2) - .56) * 4; t = t * (1 - fd) + v * fd; }
    t += (n(x * 2.3, y * 2.3) - .5) * .05 * (t > .05 ? 1 : 0); put(d, i, ramp(RAMP, clamp(t))); });
  g.lineCap = 'round'; g.lineJoin = 'round';
  // contour lines and texture strokes, darker cobalt over the wash
  L.forEach((l, q) => { for (let pass = 0; pass < 2; pass++) { g.strokeStyle = CO(.5 + l.s * .4); g.lineWidth = .7 + l.s * .6 + r() * .5; g.beginPath(); let pen = false; for (let x = -10; x <= 310; x += 2.5) { const y = l.f(x) + (r() - .5) * .9; if (y > l.fade - 30 || r() < .03) { pen = false; continue; } pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true; } g.stroke(); }
    if (!q) return; P.clip(g, P.under(l.f, 320, -10, 310, 2), () => { for (let i = 0; i < 380; i++) { const x = r() * 320 - 10, top = l.f(x); if (top > l.fade - 40) continue; const y = top + 3 + Math.pow(r(), 1.5) * 70, sl = Math.atan2(l.f(x + 3) - l.f(x - 3), 6), a = PI / 2 + sl * .85 + (r() - .5) * .25, len = 5 + r() * 12; g.strokeStyle = CO(.12 + r() * .3 * l.s); g.lineWidth = .5 + r() * .7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * len * .5 + 1.5, y + Math.sin(a) * len * .5, x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke(); } });
    for (let x = -10; x < 310; x += 2) if (r() < .2 && l.f(x) < l.fade - 40) { g.fillStyle = CO(.6 + r() * .35); circ(g, x + (r() - .5) * 3, l.f(x) + r() * 4, .6 + r() * 1.2); g.fill(); } });
  // sun: two rings
  g.strokeStyle = CO(.9); g.lineWidth = 1.3; circ(g, 150, 112, 21); g.stroke(); g.lineWidth = .6; g.strokeStyle = CO(.6); circ(g, 150, 112, 17.5); g.stroke();
  // ruyi clouds: three curled heads and a trailing tail
  const cloud = (x, y, s, dir) => { g.strokeStyle = CO(.85); g.lineWidth = 1.05; [[0, 0, 7], [-9.5, 3.5, 5.2], [9.5, 3.5, 5.2]].forEach(([dx, dy, q], k) => { const pts = []; const d2 = k === 1 ? -1 : 1; for (let t = 0; t <= 1.55 * TAU; t += .14) { const rad = q * s * (1 - t / (1.75 * TAU)); pts.push([x + dx * s + Math.cos(PI / 2 + d2 * t) * rad, y + dy * s + Math.sin(PI / 2 + d2 * t) * rad]); } stroke(g, pts); });
    g.lineWidth = .9; [0, 3.4].forEach(o => { g.beginPath(); g.moveTo(x - dir * 13 * s, y + (8.4 + o) * s); g.bezierCurveTo(x + dir * 6 * s, y + (9 + o) * s, x + dir * 16 * s, y + (13 + o) * s, x + dir * (34 - o * 2) * s, y + (10.5 + o * .6) * s); g.stroke(); });
    g.fillStyle = CO(.16); g.beginPath(); g.ellipse(x, y + 4 * s, 15 * s, 6 * s, 0, 0, TAU); g.fill(); };
  cloud(62, 40, 1.1, 1); cloud(236, 30, .95, -1); cloud(196, 70, .7, 1); cloud(108, 84, .62, -1);
  // birds
  [[128, 46], [140, 38], [170, 50]].forEach(([x, y]) => { g.strokeStyle = CO(.8); g.lineWidth = .8; g.beginPath(); g.moveTo(x - 4, y - 1.6); g.quadraticCurveTo(x - 1.4, y - 2.4, x, y); g.quadraticCurveTo(x + 1.4, y - 2.4, x + 4, y - 1.6); g.stroke(); });
  // pines, a pavilion, a boat on the unpainted water
  const pine = (x, y, h, lean) => { g.strokeStyle = CO(.95); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * .6, y - h * .5, x + lean, y - h); g.stroke();
    for (let k = 0; k < 5; k++) { const t = .35 + k * .15, bx = x + lean * t * t, by = y - h * t, side = k % 2 ? 1 : -1, ex = bx + side * (13 - k * 2), ey = by - 2; g.lineWidth = .7; g.strokeStyle = CO(.9); g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
      for (let m = 0; m < 4; m++) { const px = bx + (ex - bx) * ((m + .6) / 4); g.fillStyle = CO(.5 + r() * .3); g.beginPath(); g.ellipse(px, ey - 1.6, 3.4, 1.7, 0, 0, TAU); g.fill(); } } };
  pine(58, 198, 42, 7); pine(76, 204, 30, -5); pine(242, 204, 38, -7);
  { const x = 262, y = 176; g.strokeStyle = CO(.92); g.fillStyle = '#f3f6f5'; g.lineWidth = .9; g.fillRect(x - 8, y - 9, 16, 9); g.strokeRect(x - 8, y - 9, 16, 9); g.beginPath(); g.moveTo(x - 13, y - 8.4); g.quadraticCurveTo(x - 7, y - 10, x, y - 17); g.quadraticCurveTo(x + 7, y - 10, x + 13, y - 8.4); g.closePath(); g.fillStyle = CO(.7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 3, y - 6); g.lineTo(x + 3, y - 6); g.lineTo(x + 3, y); g.stroke(); }
  g.fillStyle = CO(.9); g.beginPath(); g.moveTo(134, 266); g.quadraticCurveTo(150, 274, 168, 265); g.quadraticCurveTo(152, 269, 134, 266); g.fill(); g.fillRect(151, 255, 1.4, 10); circ(g, 151.7, 254, 1.8); g.fill();
  g.strokeStyle = CO(.4); g.lineWidth = .7; [[112, 274, 20], [170, 277, 24], [132, 284, 34], [96, 290, 18], [182, 292, 22]].forEach(([x, y, l]) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .5, y - 1.6, x + l, y + .4); g.stroke(); });
  // glaze: cobalt bleeds a little, the surface has a soft sheen and a few pinholes
  post(g, (d, i, x, y) => { const sh = Math.exp(-(((x + y * .6 - 150) / 60) ** 2)) * 7 + (fbm(n, x / 60, y / 60, 2) - .5) * 6; d[i] += sh - 2; d[i + 1] += sh; d[i + 2] += sh + 2; });
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(60,80,130,${.12 + r() * .2})`; circ(g, r() * 300, r() * 300, .3 + r() * .5); g.fill(); }
});

/* ---------- Futurist Poetry: after Marinetti's parole in liberta (1915 to 1919). One black ink on pink paper. No sentences: the words themselves are the picture, set at every size and angle, with fat brushed swooshes between them. ---------- */
FC.CARDS.push({ id: 'futurist', draw(g, S) {
  const r = mulberry(7101), n = vn2(7102), K = '#1c1a18', SANS = 'Archivo, "Arial Black", sans-serif', SER = '"Cormorant Garamond", Georgia, serif', MONO = '"DM Mono", monospace';
  g.fillStyle = '#e9b99c'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = K; g.strokeStyle = K; g.textBaseline = 'alphabetic';
  const txt = (t, x, y, size, font, a = 0, al = 'left') => { g.save(); g.translate(x, y); g.rotate(a); g.font = font.replace('$', size); g.textAlign = al; g.fillText(t, 0, 0); g.restore(); };
  // letters set one by one along a line, changing size as they go
  const run = (t, x0, y0, x1, y1, s0, s1, font, wob = .12) => { const a = Math.atan2(y1 - y0, x1 - x0); let x = x0, y = y0; const sizes = [...t].map((_, i) => s0 + (s1 - s0) * i / (t.length - 1)); g.font = font.replace('$', 10); const tot = [...t].reduce((q, ch, i) => q + g.measureText(ch).width * sizes[i] / 10, 0), k = Math.hypot(x1 - x0, y1 - y0) / tot;
    [...t].forEach((ch, i) => { const w = g.measureText(ch).width * sizes[i] / 10 * k; g.font = font.replace('$', 10); txt(ch, x, y, sizes[i] * Math.min(1.15, k), font, a + (r() - .5) * wob); x += Math.cos(a) * w; y += Math.sin(a) * w; g.font = font.replace('$', 10); }); };
  // a fat brushed hook, thick in the belly and sharp at both ends
  const hook = (cx, cy, R, a0, a1, wMax) => { const out = [], inn = []; for (let t = 0; t <= 1.001; t += .04) { const a = a0 + (a1 - a0) * t, w = wMax * Math.pow(Math.sin(PI * Math.min(1, t * 1.25)), .8) * (1 - t * .25); out.push([cx + Math.cos(a) * (R + w / 2), cy + Math.sin(a) * (R + w / 2)]); inn.push([cx + Math.cos(a) * (R - w / 2), cy + Math.sin(a) * (R - w / 2)]); } poly(g, [...out, ...inn.reverse()]); g.fill(); };
  const SB = `800 $px ${SANS}`, SR = `500 $px ${SER}`, SI = `italic 500 $px ${SER}`, MM = `500 $px ${MONO}`;
  // sky
  run('SKYYYYyyyyy', 10, 34, 210, 30, 30, 11, SR, .1);
  txt('aria aperta', 214, 22, 8.5, SI, .12); txt('open open open', 222, 46, 5.4, MM, .3); txt('1 sun', 250, 66, 7, SB, .5);
  // the sun: a black swoosh round a hollow, with rays made of letters
  hook(150, 112, 25, PI * .55, PI * 2.35, 26); g.fillStyle = '#e9b99c'; txt('sole', 124, 112, 8, SI, -1.2); g.fillStyle = K;
  ['rrrrrrrrrrrrr', 'sssssssss', 'zzzzzzzzzzz', 'rrrrrrr', 'aaaaaaaaaa', 'ssssssssssss', 'rrrrrrrrr'].forEach((t, k) => { const a = -PI + .22 + k * (PI - .44) / 6, d = 46 + (k % 2) * 6; txt(t, 150 + Math.cos(a) * d, 112 + Math.sin(a) * d, 5.6 + (k % 3), MM, a); });
  txt('SUUUN', 196, 142, 15, SB, .42);
  // the valley: one word falls down the left slope, its echo climbs the right
  run('VAAAAALLEY', 4, 150, 146, 258, 46, 15, SB, .1);
  run('eeechoOOO', 158, 262, 296, 172, 12, 40, `800 $px ${SER}`, .14);
  txt('down down down down', 20, 196, 5.6, MM, Math.atan2(108, 142)); txt('giu', 70, 262, 13, SI, .64);
  txt('up', 232, 250, 11, SB, -.58); txt('su su su su su', 222, 284, 5.6, MM, -.58);
  // wedges, hooks and grass
  hook(60, 300, 46, -PI * .95, -PI * .2, 15); hook(262, 318, 40, -PI * .9, -PI * .35, 11);
  [[108, 78, .5, 13], [244, 108, 2.2, 10], [38, 96, 1.2, 9], [186, 226, -.6, 8]].forEach(([x, y, a, s]) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(-s, s * .4); g.lineTo(s * 1.2, 0); g.lineTo(-s, -s * .4); g.closePath(); g.fill(); g.restore(); });
  txt('vvvvvvvVVVvvvvvvv', 150, 292, 7, MM, 0, 'center'); txt('erba', 150, 281, 7.5, SI, 0, 'center');
  txt('HUSH', 128, 178, 10, SB, -.2); txt('wind', 30, 66, 12, SI, -.2); txt('wind', 52, 78, 8, SI, -.1); txt('wind', 70, 86, 5.5, SI, 0);
  g.lineWidth = .7; g.lineCap = 'round'; for (let k = 0; k < 16; k++) { const x = 136 + r() * 34, y = 196 + r() * 22, a = -1 + r() * .5, l = 6 + r() * 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  // letterpress: uneven ink, soft paper
  post(g, (d, i, x, y) => { const dark = d[i] < 110, k = (fbm(n, x / 3, y / 3, 2) - .5) * (dark ? 46 : 12) + (fbm(n, x / 40, y / 40, 2) - .5) * 12; d[i] += k + (dark ? 10 : 0); d[i + 1] += k + (dark ? 8 : 0); d[i + 2] += k + (dark ? 6 : 0); });
} });

/* ---------- Transit Map, second pass: white ground, more of the Underground. Lines run in bundles the way they share track in London; the ridges are three nested Vs, the sun is the Circle line, the Thames runs along the bottom. ---------- */
set('metro', (g) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, SZ, SZ); g.lineJoin = 'round'; g.lineCap = 'butt';
  const path = (pts, rad = 10) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.arcTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], rad); const l = pts[pts.length - 1]; g.lineTo(l[0], l[1]); };
  const line = (pts, col, w = 5.6, rad = 10) => { g.strokeStyle = col; g.lineWidth = w; path(pts, rad); g.stroke(); };
  const RED = '#dc241f', GRN = '#007d32', YEL = '#ffd329', BLK = '#111111', BRN = '#b26300', PNK = '#f4a9be', GRY = '#a1a5a7', PUR = '#6950a1', LBL = '#0098d8', k = 8 * (Math.SQRT2 - 1);
  // the Thames
  const river = [[-8, 289], [66, 289], [82, 273], [218, 273], [234, 289], [308, 289]];
  g.strokeStyle = '#8fcdea'; g.lineWidth = 12.5; path(river, 12); g.stroke(); g.strokeStyle = '#d6edf9'; g.lineWidth = 9.5; path(river, 12); g.stroke();
  // third ridge: Jubilee and Bakerloo
  line([[0, 212], [52, 212], [104, 264], [104, 300]], GRY); line([[300, 212], [248, 212], [196, 264], [196, 300]], BRN);
  // second ridge: District with Hammersmith & City alongside
  line([[0, 158], [34 - k, 158], [124 - k, 248], [176 + k, 248], [266 + k, 158], [300, 158]], PNK, 5.6, 8);
  line([[0, 150], [34, 150], [124, 240], [176, 240], [266, 150], [300, 150]], GRN);
  // first ridge: Central with the Elizabeth line alongside
  line([[0, 100], [50 - k, 100], [150, 200 + k * 1.4], [250 + k, 100], [300, 100]], PUR, 5.6, 6); line([[0, 100], [50 - k, 100], [150, 200 + k * 1.4], [250 + k, 100], [300, 100]], '#fff', 2, 6);
  line([[0, 92], [50, 92], [150, 192], [250, 92], [300, 92]], RED, 5.6, 6);
  // Victoria crosses the sky; Northern runs straight down the valley
  line([[300, 34], [246, 34], [226, 54]], LBL); line([[0, 34], [54, 34], [74, 54]], LBL);
  line([[150, 16], [150, 300]], BLK);
  // the sun: Circle line
  const L8 = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + PI / 8; L8.push([150 + Math.cos(a) * 43, 110 + Math.sin(a) * 43]); }
  g.strokeStyle = YEL; g.lineWidth = 5.6; g.beginPath(); L8.forEach((p, i) => { const q = L8[(i + 1) % 8], q2 = L8[(i + 2) % 8]; if (!i) g.moveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); g.arcTo(q[0], q[1], (q[0] + q2[0]) / 2, (q[1] + q2[1]) / 2, 10); }); g.closePath(); g.stroke();
  // stations
  const tick = (x, y, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(-2, 0, 4, 6.4); g.restore(); };
  [[22, 92, PI, RED], [84, 126, -PI * .75, RED], [118, 160, -PI * .75, RED], [182, 160, PI * .75, RED], [216, 126, PI * .75, RED], [278, 92, PI, RED],
   [16, 150, PI, GRN], [64, 180, -PI * .75, GRN], [100, 216, -PI * .75, GRN], [200, 216, PI * .75, GRN], [236, 180, PI * .75, GRN], [284, 150, PI, GRN],
   [24, 212, 0, GRY], [78, 238, PI / 4, GRY], [104, 282, PI / 2, GRY], [276, 212, 0, BRN], [222, 238, -PI / 4, BRN], [196, 282, -PI / 2, BRN],
   [150, 40, -PI / 2, BLK], [150, 222, PI / 2, BLK], [150, 264, -PI / 2, BLK], [26, 34, PI, LBL], [274, 34, PI, LBL],
   [110.3, 93.5, PI / 2 + PI / 4 * 3.5, YEL], [189.7, 93.5, -PI / 2 - PI / 4 * 3.5, YEL], [107, 118, PI / 2, YEL], [193, 118, -PI / 2, YEL]].forEach(t => tick(...t));
  [[0, 92, RED], [0, 150, GRN], [297, 92, RED], [297, 150, GRN], [0, 212, GRY], [297, 212, BRN], [0, 34, LBL], [297, 34, LBL]].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y - 5.5, 3, 11); }); g.fillStyle = BLK; g.fillRect(144.5, 14, 11, 3);
  // interchanges, linked where two lines stop side by side
  const ic = (x, y, rad = 5.2) => { g.fillStyle = '#fff'; circ(g, x, y, rad); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 2; g.stroke(); };
  const link = (x0, y0, x1, y1) => { g.lineCap = 'round'; g.strokeStyle = '#111'; g.lineWidth = 5.6; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); ic(x0, y0); ic(x1, y1); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineCap = 'butt'; };
  const top = 110 - 43 * Math.cos(PI / 8), bot = 110 + 43 * Math.cos(PI / 8);
  ic(150, top); ic(150, bot); link(150, 192, 150, 200 + k * 1.4); link(150, 240, 150, 248);
  ic(74, 54); ic(226, 54);
  ic(104, 264); ic(196, 264);
});

/* ---------- Blue and White Tile: after Talavera and azulejo pattern tiles. A 6 by 6 wall of hand-painted tiles, every motif built from one petal turned round a centre. Sky tiles are blue on cream, hill tiles are cream on blue, the tiles on the slope are cut corner to corner, and the sun is one rosette shared by four tiles. ---------- */
set('delft', (g, S) => {
  const r = mulberry(3601), n = vn2(3602), N = 6, T = 50, CR = '#f5f1e3', B1 = '#1f3fa8', B2 = '#17308a', GROUT = '#bdb6a6';
  g.fillStyle = GROUT; g.fillRect(0, 0, SZ, SZ);
  const petal = (a, r0, r1, w) => { g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, -r0); g.bezierCurveTo(w, -r0 - (r1 - r0) * .35, w, -r1, 0, -r1); g.bezierCurveTo(-w, -r1, -w, -r0 - (r1 - r0) * .35, 0, -r0); g.fill(); g.restore(); };
  const dot = (x, y, q) => { circ(g, x, y, q); g.fill(); };
  const corners = fn => [[-25, -25, PI * .75], [25, -25, -PI * .75], [25, 25, -PI * .25], [-25, 25, PI * .25]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); fn(a); g.restore(); });
  const M = [
    (fg, bg) => { g.fillStyle = fg; for (let k = 0; k < 8; k++) petal(k * PI / 4, 4.5, 19.5, 5.2); g.fillStyle = bg; dot(0, 0, 4); g.fillStyle = fg; dot(0, 0, 2.2); corners(() => { g.fillStyle = fg; dot(0, 0, 8); g.fillStyle = bg; dot(0, 0, 4.4); }); },
    (fg, bg) => { g.fillStyle = fg; [[10, 0], [-10, 0], [0, 10], [0, -10]].forEach(([x, y]) => dot(x, y, 11.5)); g.fillStyle = bg; [[10, 0], [-10, 0], [0, 10], [0, -10]].forEach(([x, y]) => dot(x, y, 8)); dot(0, 0, 6); g.fillStyle = fg; [[11, 0], [-11, 0], [0, 11], [0, -11]].forEach(([x, y]) => dot(x, y, 3)); for (let k = 0; k < 4; k++) petal(k * PI / 2 + PI / 4, 1, 6, 2.6); corners(a => { g.fillStyle = fg; petal(a + PI, 2, 11, 3.6); }); },
    (fg, bg) => { g.fillStyle = fg; corners(a => { [-.5, 0, .5].forEach(o => petal(a + PI + o, 3, o ? 15 : 19, 3.6)); dot(0, 0, 3.2); }); for (let k = 0; k < 4; k++) petal(k * PI / 2, 2, 9.5, 3.4); g.fillStyle = bg; dot(0, 0, 2.2); },
    (fg, bg) => { g.fillStyle = fg; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k * PI / 8, q = k % 2 ? 9.5 : 21; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.fillStyle = bg; dot(0, 0, 6); g.fillStyle = fg; dot(0, 0, 3); corners(() => { g.fillStyle = fg; g.beginPath(); g.moveTo(0, -7); g.lineTo(7, 0); g.lineTo(0, 7); g.lineTo(-7, 0); g.closePath(); g.fill(); }); },
    (fg, bg) => { g.fillStyle = fg; for (let k = 0; k < 6; k++) petal(k * PI / 3, 3, 22, 8); g.strokeStyle = bg; g.lineWidth = .9; for (let k = 0; k < 6; k++) { const a = k * PI / 3 - PI / 2; g.beginPath(); g.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); g.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); g.stroke(); } g.fillStyle = bg; dot(0, 0, 4.2); g.fillStyle = fg; dot(0, 0, 2.2); corners(a => { g.fillStyle = fg; petal(a + PI, 1, 8, 3.2); }); },
    (fg, bg) => { g.strokeStyle = fg; g.lineWidth = 2.4; g.strokeRect(-21, -21, 42, 42); g.fillStyle = fg; for (let k = 0; k < 4; k++) { petal(k * PI / 2, 3, 15, 4.6); petal(k * PI / 2 + PI / 4, 3, 10, 2.6); } g.fillStyle = bg; dot(0, 0, 3.6); g.fillStyle = fg; dot(0, 0, 1.8); [[-15, -15], [15, -15], [15, 15], [-15, 15]].forEach(([x, y]) => dot(x, y, 2.6)); } ];
  const sunQuarter = (qx, qy) => { // the rosette's centre sits on this tile's corner (qx, qy)
    g.save(); g.translate(qx, qy); g.fillStyle = B1; dot(0, 0, 46); g.fillStyle = CR; dot(0, 0, 42); g.fillStyle = B1; for (let k = 0; k < 24; k++) { const a = k * PI / 12; dot(Math.cos(a) * 38.5, Math.sin(a) * 38.5, 1.9); }
    for (let k = 0; k < 16; k++) petal(k * PI / 8 + PI / 16, 12, 34, 5.4); g.fillStyle = B2; dot(0, 0, 10.5); g.fillStyle = CR; dot(0, 0, 7); g.fillStyle = B1; for (let k = 0; k < 8; k++) petal(k * PI / 4, 1.5, 6, 1.9); g.restore(); };
  for (let row = 0; row < N; row++) for (let col = 0; col < N; col++) { const cx = col * T + 25, cy = row * T + 25, u = col < 3 ? col : 5 - col, ridgeRow = 2 + u, onRidge = row === ridgeRow, hill = row > ridgeRow, sun = (col === 2 || col === 3) && (row === 1 || row === 2) ;
    const blue = (row + col) % 2 ? B1 : B2, k = Math.floor(hash(col, row, 3) * M.length), k2 = (k + 1 + Math.floor(hash(col, row, 5) * (M.length - 1))) % M.length;
    g.save(); g.translate(cx + (r() - .5) * .7, cy + (r() - .5) * .7); g.rotate((r() - .5) * .012); rr(g, -24.2, -24.2, 48.4, 48.4, 1.6); g.clip();
    g.fillStyle = hill ? blue : CR; g.fillRect(-26, -26, 52, 52);
    if (sun) { sunQuarter(col === 2 ? 25 : -25, row === 1 ? 25 : -25); if (row === 2 && onRidge) { /* never: the sun sits above the notch */ } }
    else if (hill) M[k](CR, blue);
    else if (onRidge) { M[k](B1, CR); g.beginPath(); if (col < 3) { g.moveTo(-26, -26); g.lineTo(26, 26); g.lineTo(-26, 26); } else { g.moveTo(26, -26); g.lineTo(-26, 26); g.lineTo(26, 26); } g.closePath(); g.save(); g.clip(); g.fillStyle = blue; g.fillRect(-26, -26, 52, 52); M[k2](CR, blue); g.restore(); g.strokeStyle = CR; g.lineWidth = 1.6; g.beginPath(); if (col < 3) { g.moveTo(-26, -26); g.lineTo(26, 26); } else { g.moveTo(26, -26); g.lineTo(-26, 26); } g.stroke(); }
    else M[k](B1, CR);
    // the glazed edge
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-23.6, 23.6); g.lineTo(-23.6, -23.6); g.lineTo(23.6, -23.6); g.stroke(); g.strokeStyle = 'rgba(20,30,70,.16)'; g.beginPath(); g.moveTo(23.6, -23.6); g.lineTo(23.6, 23.6); g.lineTo(-23.6, 23.6); g.stroke();
    g.restore(); }
  // hand-painted cobalt: the blue pools and thins; the glaze has a soft sheen
  post(g, (d, i, x, y) => { const blueish = d[i + 2] - d[i] > 50, k = blueish ? (fbm(n, x / 7, y / 7, 3) - .5) * 44 : (fbm(n, x / 30, y / 30, 2) - .5) * 8, sh = Math.exp(-(((x - y * .4 - 90) / 70) ** 2)) * 6; d[i] += k + sh; d[i + 1] += k + sh; d[i + 2] += k * .6 + sh; });
});

/* ---------- Pattern Repeat, rebuilt: one motif and one rule. The motif is the valley itself, a marigold sun resting in a V of two leafy branches; it repeats on a 75 by 100 grid with every other column dropped by half. A quieter sprig fills the gaps on the same grid. ---------- */
set('morris', (g) => {
  const NAVY = '#16223f', CW = 75, RH = 100;
  g.fillStyle = NAVY; g.fillRect(0, 0, SZ, SZ);
  const leaf = (x, y, a, L, w, c) => { const tx = x + Math.cos(a) * L, ty = y + Math.sin(a) * L, nx = -Math.sin(a) * w, ny = Math.cos(a) * w, mx = x + Math.cos(a) * L * .45, my = y + Math.sin(a) * L * .45; g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx + nx, my + ny, tx, ty); g.quadraticCurveTo(mx - nx, my - ny, x, y); g.fill(); };
  const branch = (sd, cols, vein) => { // from the notch up and out, leaflets on both sides, largest in the middle
    const pts = []; for (let t = 0; t <= 1.001; t += .05) { const x = sd * (2 + 31 * t + 3 * Math.sin(t * PI)), y = 26 - 50 * t + 7 * Math.sin(t * PI); pts.push([x, y]); }
    for (let i = 2; i < pts.length; i += 2) { const [x, y] = pts[i], [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px), t = i / (pts.length - 1), L = 5 + 9 * Math.sin(PI * Math.min(1, t * 1.1)); leaf(x, y, a - sd * 1.05, L, L * .36, cols[0]); leaf(x, y, a + sd * 1.0, L * .92, L * .34, cols[1]); }
    { const [x, y] = pts[pts.length - 1], [px, py] = pts[pts.length - 2]; leaf(x, y, Math.atan2(y - py, x - px), 9, 3, cols[0]); }
    g.strokeStyle = vein; g.lineWidth = 1.3; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const motif = (cx, cy) => { g.save(); g.translate(cx, cy);
    // stem to the next repeat, with two buds
    g.strokeStyle = '#5f8f6a'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(0, 26); g.lineTo(0, 62); g.stroke(); [-1, 1].forEach(sd => { g.beginPath(); g.moveTo(0, 46); g.quadraticCurveTo(sd * 6, 45, sd * 9, 39); g.stroke(); g.fillStyle = '#f0a6a0'; circ(g, sd * 9.6, 37.4, 3); g.fill(); g.fillStyle = '#f7d9c8'; circ(g, sd * 9.6, 37.4, 1.2); g.fill(); });
    branch(-1, ['#7fb089', '#4f8a66'], '#2f5f48'); branch(1, ['#7fb089', '#4f8a66'], '#2f5f48');
    // the sun: a marigold in the notch
    const sy = -2; for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; leaf(Math.cos(a) * 4, sy + Math.sin(a) * 4, a, 11.5, 3.6, k % 2 ? '#e2553a' : '#ee7a45'); }
    g.fillStyle = '#f4c95a'; circ(g, 0, sy, 6.2); g.fill(); g.fillStyle = '#b8472e'; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; circ(g, Math.cos(a) * 3.2, sy + Math.sin(a) * 3.2, .9); g.fill(); } circ(g, 0, sy, 1.1); g.fill();
    g.fillStyle = '#f3ead2'; for (let k = 0; k < 9; k++) { const a = -PI + k / 8 * PI; circ(g, Math.cos(a) * 21, sy + Math.sin(a) * 21, k % 2 ? .9 : 1.4); g.fill(); }
    g.restore(); };
  const sprig = (cx, cy) => { g.save(); g.translate(cx, cy); const c = '#20315a'; g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 12); g.lineTo(0, -8); g.stroke(); [[0, -8, -PI / 2, 9], [0, 0, -PI / 2 - .9, 8], [0, 0, -PI / 2 + .9, 8], [0, 7, -PI / 2 - 1.1, 7], [0, 7, -PI / 2 + 1.1, 7]].forEach(([x, y, a, L]) => leaf(x, y, a, L, 2.6, c)); g.restore(); };
  for (let col = -1; col <= 5; col++) for (let row = -1; row <= 4; row++) { const x = col * CW, y = row * RH + (((col % 2) + 2) % 2) * RH / 2 + 30; sprig(x + CW / 2, y + 6); sprig(x + CW / 2, y + 56); }
  for (let col = -1; col <= 5; col++) for (let row = -1; row <= 4; row++) motif(col * CW, row * RH + (((col % 2) + 2) % 2) * RH / 2 + 30);
  grain(g, .07);
});
})();
