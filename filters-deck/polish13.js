/* Round six: repainted from reference works. Tomb (Sennedjem's Fields of Iaru), Fresco (Giotto, Joachim among the Shepherds),
   Gold Leaf (Klimt, The Kiss and the Stoclet frieze), Illuminated (Très Riches Heures), Turner (Norham Castle, Sunrise), Impression (Impression, Sunrise). */
(() => {
const { SZ, poly, circ, grain, circlePts, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post, ramp = P.ramp;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const put = (d, i, [R, G, B], a = 1) => { d[i] = d[i] * (1 - a) + R * a; d[i + 1] = d[i + 1] * (1 - a) + G * a; d[i + 2] = d[i + 2] * (1 - a) + B * a; };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mirror = pts => pts.map(([x, y]) => [300 - x, y]);
const jit = (c, amt, r) => { const [R, G, B] = hex(c), d = (r() - .5) * amt; return `rgb(${clamp(R + d, 0, 255) | 0},${clamp(G + d, 0, 255) | 0},${clamp(B + d, 0, 255) | 0})`; };
// a loaded-brush dab: parallel bristle streaks, each a little different
const dab = (g, x, y, a, len, w, col, r, { amt = 24, alpha = .9, curve = 0 } = {}) => { const n = Math.max(3, Math.round(w * 1.5)), ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const o = (i / (n - 1) - .5) * w, l0 = r() * .2 * len, l1 = len * (.8 + r() * .2); g.strokeStyle = jit(col, amt, r); g.globalAlpha = alpha * (.65 + r() * .35); g.lineWidth = w / n * 1.9;
    g.beginPath(); g.moveTo(x + ca * l0 + nx * o, y + sa * l0 + ny * o); g.quadraticCurveTo(x + ca * len / 2 + nx * (o + curve), y + sa * len / 2 + ny * (o + curve), x + ca * l1 + nx * o, y + sa * l1 + ny * o); g.stroke(); } g.globalAlpha = 1; };
P.dab = dab; P.jit = jit;

/* ---------- Tomb Painting: after the Fields of Iaru in Sennedjem's tomb. Registers ringed by a canal: the horizon sign on top, wheat, flax, a row of trees. ---------- */
set('tomb', (g, S) => {
  const r = mulberry(3101), n = vn2(3102), K = '#2a1c14', OCH = '#e3b85a', RED = '#b8442c', BLU = '#3f7f9a', GRN = '#4f8a52', CRM = '#f1e2bc';
  g.fillStyle = OCH; g.fillRect(0, 0, SZ, SZ);
  const canal = (x, y, w, h) => { g.fillStyle = BLU; g.fillRect(x, y, w, h); g.strokeStyle = '#1f4a60'; g.lineWidth = .8; const hz = w > h;
    for (let o = 2.5; o < (hz ? h : w); o += 3.6) { g.beginPath(); for (let t = 0; t <= (hz ? w : h); t += 3) { const z = o + ((t / 3) % 2 ? -1.1 : 1.1); hz ? g.lineTo(x + t, y + z) : g.lineTo(x + z, y + t); } g.stroke(); }
    g.strokeStyle = K; g.lineWidth = 1.1; g.strokeRect(x, y, w, h); };
  // register grounds
  g.fillStyle = CRM; g.fillRect(18, 18, 264, 96);
  // horizon sign: two sand hills, the sun between
  const hill = (cx) => { const path = () => { g.beginPath(); g.moveTo(cx - 62, 114); g.bezierCurveTo(cx - 60, 64, cx - 34, 44, cx - 6, 46); g.bezierCurveTo(cx + 26, 48, cx + 46, 78, cx + 50, 114); g.closePath(); };
    g.fillStyle = '#e7ab86'; path(); g.fill(); g.save(); path(); g.clip(); g.fillStyle = RED; for (let y = 50; y < 114; y += 5.5) for (let x = cx - 62 + ((y / 5.5 | 0) % 2) * 2.75; x < cx + 52; x += 5.5) { circ(g, x, y, .75); g.fill(); } g.restore();
    g.strokeStyle = K; g.lineWidth = 1.5; path(); g.stroke(); };
  hill(88); g.save(); g.translate(300, 0); g.scale(-1, 1); hill(88); g.restore();
  g.fillStyle = RED; circ(g, 150, 82, 23); g.fill(); g.strokeStyle = K; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#e8c35e'; g.lineWidth = 2; circ(g, 150, 82, 19.5); g.stroke();
  // sky sign above, with stars
  g.fillStyle = '#2b4f86'; g.beginPath(); g.moveTo(22, 34); g.lineTo(22, 22); g.lineTo(278, 22); g.lineTo(278, 34); g.lineTo(271, 34); g.lineTo(271, 29); g.lineTo(29, 29); g.lineTo(29, 34); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = 1; g.stroke();
  const star = (x, y, s) => { g.strokeStyle = '#f1d27a'; g.lineWidth = .9; for (let k = 0; k < 5; k++) { const a = -PI / 2 + k * TAU / 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.stroke(); } };
  for (let x = 38; x < 268; x += 14) star(x, 25.6, 2.6);
  // wheat register
  g.fillStyle = '#edc968'; g.fillRect(18, 124, 264, 48);
  for (let x = 20; x < 282; x += 2.6) { const h = 30 + r() * 10, sw = (r() - .5) * 2; g.strokeStyle = jit('#b98a2e', 30, r); g.lineWidth = .7; g.beginPath(); g.moveTo(x, 172); g.lineTo(x + sw, 172 - h); g.stroke();
    g.fillStyle = jit('#c9962f', 30, r); g.beginPath(); g.ellipse(x + sw, 172 - h - 3, 1, 3.6, sw * .1, 0, TAU); g.fill(); }
  // flax register: green stalks with blue flower heads
  g.fillStyle = '#d9c06a'; g.fillRect(18, 182, 264, 38);
  for (let x = 20; x < 282; x += 3.2) { const h = 24 + r() * 8; g.strokeStyle = jit('#4a7a44', 26, r); g.lineWidth = .9; g.beginPath(); g.moveTo(x, 220); g.lineTo(x + (r() - .5), 220 - h); g.stroke(); g.fillStyle = r() < .5 ? '#3f6fa0' : '#5a8fb8'; circ(g, x, 220 - h - 1, 1.1); g.fill(); }
  // tree register: date palms and sycomores
  g.fillStyle = CRM; g.fillRect(18, 230, 264, 52);
  for (let k = 0; k < 9; k++) { const x = 34 + k * 29, by = 280;
    if (k % 2) { g.strokeStyle = '#7a4a26'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, by); g.lineTo(x, by - 30); g.stroke(); g.strokeStyle = K; g.lineWidth = .5; for (let y = by - 3; y > by - 29; y -= 3.4) { g.beginPath(); g.moveTo(x - 1.4, y); g.lineTo(x + 1.4, y - 1.2); g.stroke(); }
      for (let j = 0; j < 9; j++) { const a = -PI + j * PI / 8; g.strokeStyle = '#3f7a48'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, by - 30); g.quadraticCurveTo(x + Math.cos(a) * 9, by - 36 + Math.sin(a) * 9, x + Math.cos(a) * 14, by - 28 + Math.sin(a) * 9); g.stroke(); }
      g.fillStyle = RED; [[-3, -27], [3, -27], [0, -25]].forEach(([dx, dy]) => { circ(g, x + dx, by + dy, 1.5); g.fill(); }); }
    else { g.strokeStyle = '#7a4a26'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, by); g.lineTo(x, by - 20); g.stroke(); g.fillStyle = GRN; g.beginPath(); g.ellipse(x, by - 30, 10.5, 14, 0, 0, TAU); g.fill(); g.strokeStyle = K; g.lineWidth = .9; g.stroke();
      g.fillStyle = '#2f5f38'; for (let j = 0; j < 26; j++) { const a = r() * TAU, d = Math.sqrt(r()); circ(g, x + Math.cos(a) * d * 8.5, by - 30 + Math.sin(a) * d * 12, .8); g.fill(); } g.fillStyle = RED; for (let j = 0; j < 5; j++) { const a = r() * TAU; circ(g, x + Math.cos(a) * 6, by - 30 + Math.sin(a) * 9, 1.1); g.fill(); } } }
  // canals: ring and dividers
  canal(6, 6, 288, 12); canal(6, 282, 288, 12); canal(6, 6, 12, 288); canal(282, 6, 12, 288); canal(18, 114, 264, 10); canal(18, 172, 264, 10); canal(18, 220, 264, 10);
  // plaster
  post(g, (d, i, x, y) => { const t = fbm(n, x / 16, y / 16, 4), k = (t - .5) * 30 + (fbm(n, x / 2, y / 2, 2) - .5) * 14; d[i] += k; d[i + 1] += k; d[i + 2] += k * .8; const l = fbm(n, x / 9 + 40, y / 9, 3); if (l > .8) put(d, i, [226, 204, 160], clamp((l - .8) * 20)); });
  g.strokeStyle = 'rgba(60,40,25,.3)'; g.lineWidth = .5; for (let i = 0; i < 6; i++) { let x = r() * 300, y = r() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - .5) * 14; y += (r() - .3) * 9; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Fresco: after Giotto's Joachim among the Shepherds. Dark ultramarine sky worn in patches, pale crags in stepped blocks, round-crowned trees, a hut, sheep. ---------- */
set('fresco', (g, S) => {
  const r = mulberry(3201), n = vn2(3202);
  g.fillStyle = '#27457f'; g.fillRect(0, 0, SZ, SZ);
  // sun: gilded disc with a tooled rim
  g.fillStyle = rg(g, 150, 108, 10, 70, [[0, 'rgba(240,215,140,.35)'], [1, 'rgba(240,215,140,0)']]); g.fillRect(0, 0, 300, 300);
  g.fillStyle = '#d8b560'; circ(g, 150, 108, 22); g.fill(); g.strokeStyle = '#8c6a2a'; g.lineWidth = 1; g.stroke(); g.strokeStyle = 'rgba(120,85,30,.6)'; g.lineWidth = .6; circ(g, 150, 108, 18); g.stroke();
  for (let a = 0; a < TAU; a += TAU / 28) { g.beginPath(); g.moveTo(150 + Math.cos(a) * 18, 108 + Math.sin(a) * 18); g.lineTo(150 + Math.cos(a) * 22, 108 + Math.sin(a) * 22); g.stroke(); }
  const tree = (x, y, s) => { g.strokeStyle = '#5a4630'; g.lineWidth = 1.3 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2 * s, y - 10 * s, x, y - 20 * s); g.stroke(); g.lineWidth = .8 * s; [[-5, -22], [5, -24], [0, -28]].forEach(([dx, dy]) => { g.beginPath(); g.moveTo(x, y - 14 * s); g.lineTo(x + dx * s, y + dy * s); g.stroke(); });
    [[-6, -25, 6], [6, -27, 6.5], [0, -33, 7], [-3, -29, 5]].forEach(([dx, dy, rr]) => { g.fillStyle = '#2f4a34'; circ(g, x + dx * s, y + dy * s, rr * s); g.fill(); for (let j = 0; j < 14; j++) { const a = r() * TAU, d = Math.sqrt(r()) * rr * s; g.fillStyle = r() < .5 ? '#6f8f5a' : '#49683f'; g.beginPath(); g.ellipse(x + dx * s + Math.cos(a) * d, y + dy * s + Math.sin(a) * d, 1.1 * s, .6 * s, a, 0, TAU); g.fill(); } }); };
  // crags: blocks rising toward the edges, drawn back to front
  const blocks = [[-10, 52, 58], [22, 84, 60], [52, 118, 52], [80, 152, 44], [104, 186, 40], [122, 214, 34]];
  const crag = (flip, seed) => { const q = mulberry(seed);
    blocks.forEach(([x0, top, w], k) => { const x1 = x0 + w, lean = 8 + q() * 6; let pts = [[x0 - 16, top + 16 + q() * 6], [x0 + w * .22, top + 2], [x0 + w * .5, top - 5 - q() * 4], [x1 - 6, top + 1], [x1 + 2, top + 12], [x1 + lean, top + 60], [x1 + lean + 6, 320], [x0 - 30, 320]];
      let plane = [[x0 + w * .22, top + 2], [x0 + w * .5, top - 5], [x1 - 6, top + 1], [x1 - 14, top + 9], [x0 + w * .34, top + 10]]; if (flip) { pts = mirror(pts); plane = mirror(plane); }
      g.fillStyle = lg(g, 0, top - 6, 0, top + 110, [[0, '#ebe2cb'], [.5, '#cdbf9f'], [1, '#a89a7c']]); poly(g, pts); g.fill();
      P.clip(g, pts, () => { g.save(); g.filter = `blur(${5 * S}px)`; g.fillStyle = 'rgba(96,80,56,.5)'; const sx = flip ? 300 - (x1 + 2) : x1 + 2, d = flip ? 1 : -1; poly(g, [[sx, top + 6], [sx + d * 16, top + 14], [sx + d * 4, top + 130], [sx - d * 20, top + 130]]); g.fill(); g.restore();
        g.strokeStyle = 'rgba(104,88,62,.55)'; g.lineWidth = .7; for (let j = 0; j < 3; j++) { let x = (flip ? 300 - x0 : x0) + (flip ? -1 : 1) * (w * (.2 + j * .28)), y = top + 16 + q() * 10; g.beginPath(); g.moveTo(x, y); for (let t = 0; t < 5; t++) { x += (q() - .5) * 7; y += 9 + q() * 8; g.lineTo(x, y); } g.stroke(); } });
      g.fillStyle = '#f6f0de'; poly(g, plane); g.fill();
      g.strokeStyle = '#7b6a4c'; g.lineWidth = .9; stroke(g, pts.slice(0, 6));
      if (k === 0 || k === 2 || k === 3) tree(flip ? 300 - (x0 + w * .45) : x0 + w * .45, top - 3, k === 0 ? 1 : .8); }); };
  crag(false, 3203); crag(true, 3204);
  // ground, hut, sheep
  g.fillStyle = '#b7a57c'; poly(g, P.under(x => 266 + 5 * Math.sin(x / 37))); g.fill();
  g.fillStyle = '#d9cba6'; poly(g, [[216, 268], [216, 244], [246, 244], [246, 268]]); g.fill(); g.fillStyle = '#b89a5e'; poly(g, [[212, 245], [231, 232], [250, 245]]); g.fill(); g.fillStyle = '#3a2c20'; g.fillRect(226, 252, 9, 16);
  g.strokeStyle = '#8a7446'; g.lineWidth = .5; for (let y = 235; y < 245; y += 2.4) { g.beginPath(); g.moveTo(231 - (y - 232) * 1.4, y); g.lineTo(231 + (y - 232) * 1.4, y); g.stroke(); }
  [[70, 276, 1], [90, 282, -1], [108, 274, 1], [176, 280, -1], [154, 286, 1]].forEach(([x, y, d]) => { g.fillStyle = '#f2ecdc'; g.beginPath(); g.ellipse(x, y, 6.5, 4, 0, 0, TAU); g.fill(); g.fillStyle = '#e4dcc6'; circ(g, x + d * 6, y - 2.5, 2.4); g.fill(); g.strokeStyle = '#6e5f48'; g.lineWidth = .8; g.beginPath(); g.moveTo(x - 3, y + 3.5); g.lineTo(x - 3, y + 7); g.moveTo(x + 3, y + 3.5); g.lineTo(x + 3, y + 7); g.stroke(); g.fillStyle = '#3a2c20'; circ(g, x + d * 7, y - 2.8, .5); g.fill(); });
  // surface: plaster grain, worn azurite, day-joins, cracks
  const top = x => { const u = x < 150 ? x : 300 - x; let y = 320; blocks.forEach(([x0, t, w]) => { if (u > x0 - 16 && u < x0 + w + 4) y = Math.min(y, t - 4); }); return y; };
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 5, y / 5, 4) - .5) * 26; d[i] += k; d[i + 1] += k; d[i + 2] += k;
    if (y < top(x) && Math.hypot(x - 150, y - 108) > 26) { const dk = (fbm(n, x / 30 + 9, y / 30, 3) - .5) * 40; d[i] += dk * .6; d[i + 1] += dk * .7; d[i + 2] += dk; const l = fbm(n, x / 22 + 70, y / 22, 4); if (l > .62) put(d, i, ramp(['#6f6a78', '#8d8690'], fbm(n, x / 3, y / 3, 2)), clamp((l - .62) * 22) * .9); }
    if (fbm(n, x / 2 + 300, y / 2, 2) > .8) put(d, i, [238, 230, 212], .3); });
  g.lineWidth = .8; [[[-10, 44], [90, 40], [180, 47], [310, 42]], [[226, -10], [229, 70], [221, 130]]].forEach(s => { g.strokeStyle = 'rgba(20,14,8,.3)'; stroke(g, P.jopen(s, 3205, 2, 5)); g.save(); g.translate(.8, .8); g.strokeStyle = 'rgba(255,250,235,.25)'; stroke(g, P.jopen(s, 3205, 2, 5)); g.restore(); });
  g.strokeStyle = 'rgba(40,28,16,.22)'; g.lineWidth = .4; for (let i = 0; i < 22; i++) { let x = r() * 300, y = r() * 300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - .5) * 16; y += (r() - .5) * 16; g.lineTo(x, y); } g.stroke(); }
});

/* ---------- Gold Leaf: after Klimt. A bronze ground flecked with gold, spiral branches from the Stoclet frieze, one hill in black-and-white blocks, one in coloured discs, a flower meadow. ---------- */
set('goldleaf', (g, S) => {
  const r = mulberry(3301), n = vn2(3302);
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const t = fbm(n, x / 26, y / 26, 4), f = n(x * 1.7, y * 1.7); let c = ramp(['#6a4a1c', '#8f6a26', '#b08834', '#c9a244'], .15 + t * .8); if (f > .8) c = ramp(['#e2bf5e', '#fbe9a4'], (f - .8) * 5); else if (f < .1) c = [84, 58, 22]; put(d, i, c); });
  const goldFill = (pts, lo = 0) => { P.clip(g, pts, () => { const c = g.canvas, s = c.width / SZ; const id = g.getImageData(0, 0, c.width, c.height), d = id.data; }); };
  const GOLD = lg(g, 0, 0, 300, 300, [[0, '#f6de8c'], [.3, '#d2a646'], [.55, '#f3d57c'], [.8, '#c1933a'], [1, '#ecd07a']]);
  // spiral branches in the sky
  const spiral = (x, y, R, dir, w) => { const pts = []; for (let t = 0; t <= 3.4 * TAU; t += .12) { const rr = R * (1 - t / (3.6 * TAU)); pts.push([x + Math.cos(t * dir + 1) * rr, y + Math.sin(t * dir + 1) * rr]); }
    g.lineCap = 'round'; g.strokeStyle = '#4a3212'; g.lineWidth = w + 1.2; stroke(g, pts); g.strokeStyle = GOLD; g.lineWidth = w; stroke(g, pts); };
  const branch = (pts, w) => { g.lineCap = 'round'; g.strokeStyle = '#4a3212'; g.lineWidth = w + 1.2; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = w; g.stroke(); };
  [[40, 44, 26, 1], [96, 26, 18, -1], [28, 104, 18, -1], [260, 44, 26, -1], [204, 26, 18, 1], [272, 104, 18, 1], [70, 84, 13, 1], [230, 84, 13, -1], [150, 30, 12, 1]].forEach(([x, y, R, d]) => spiral(x, y, R, d, R > 20 ? 3 : 2.2));
  branch([[-6, 150], [10, 90], [40, 70]], 3.4); branch([[306, 150], [290, 90], [260, 70]], 3.4); branch([[60, 62], [80, 40], [96, 44]], 2.4); branch([[240, 62], [220, 40], [204, 44]], 2.4);
  // sun: rings of gold, black and white
  const cx = 150, cy = 112;
  g.fillStyle = GOLD; circ(g, cx, cy, 40); g.fill(); g.strokeStyle = '#3a2810'; g.lineWidth = 1.4; g.stroke();
  for (let k = 0; k < 30; k++) { const a = k / 30 * TAU; g.fillStyle = k % 2 ? '#17130f' : '#f4eedc'; g.save(); g.translate(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); g.rotate(a); g.fillRect(-2.6, -3, 5.2, 6); g.restore(); }
  g.strokeStyle = '#3a2810'; g.lineWidth = .8; circ(g, cx, cy, 29); g.stroke(); circ(g, cx, cy, 20); g.stroke();
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + .1, x = cx + Math.cos(a) * 24.5, y = cy + Math.sin(a) * 24.5; g.fillStyle = ['#b9432e', '#2f5d8a', '#f4eedc'][k % 3]; circ(g, x, y, 2.6); g.fill(); g.strokeStyle = '#3a2810'; g.lineWidth = .5; g.stroke(); }
  { const pts = []; for (let t = 0; t <= 3 * TAU; t += .12) { const rr = 17 * (1 - t / (3.2 * TAU)); pts.push([cx + Math.cos(t) * rr, cy + Math.sin(t) * rr]); } g.strokeStyle = '#6a4816'; g.lineWidth = 1.6; stroke(g, pts); }
  // the two hills as robes
  const L = P.ridge({ base: 142, depth: 78, power: 1.1, rough: 5, seed: 3303 }), left = [...P.line(L, -10, 150, 3), [150, 320], [-10, 320]], right = [...P.line(L, 150, 310, 3), [310, 320], [150, 320]];
  g.fillStyle = GOLD; poly(g, left); g.fill(); poly(g, right); g.fill();
  P.clip(g, left, () => { for (let i = 0; i < 120; i++) { const x = r() * 160 - 10, y = L(x) + 4 + r() * 150, w = 5 + r() * 9, h = 9 + r() * 20, c = r(); g.fillStyle = c < .5 ? '#17130f' : c < .8 ? '#f4eedc' : '#8d8a84'; g.fillRect(x, y, w, h); if (c < .5 && w > 8) { g.fillStyle = '#f4eedc'; g.fillRect(x + w * .3, y + 2, w * .4, h - 4); } g.strokeStyle = 'rgba(58,40,16,.8)'; g.lineWidth = .5; g.strokeRect(x, y, w, h); } });
  P.clip(g, right, () => { const cols = ['#b9432e', '#2f5d8a', '#6f4a8a', '#f4eedc', '#3f7a52', '#d98a2e']; for (let i = 0; i < 90; i++) { const x = 150 + r() * 160, y = L(x) + 6 + r() * 150, R = 3 + r() * 7, c = cols[Math.floor(r() * cols.length)]; g.fillStyle = c; circ(g, x, y, R); g.fill(); g.strokeStyle = '#3a2810'; g.lineWidth = .6; g.stroke(); g.fillStyle = cols[Math.floor(r() * cols.length)]; circ(g, x, y, R * .55); g.fill(); g.fillStyle = '#f3d57c'; circ(g, x, y, R * .22); g.fill(); }
    g.strokeStyle = 'rgba(74,50,18,.8)'; g.lineWidth = .9; for (let i = 0; i < 12; i++) { const x = 160 + r() * 140, y = L(x) + 12 + r() * 120; g.beginPath(); for (let t = 0; t < 2.4 * TAU; t += .2) g.lineTo(x + Math.cos(t) * t * .5, y + Math.sin(t) * t * .5); g.stroke(); } });
  g.strokeStyle = '#3a2810'; g.lineWidth = 1.6; stroke(g, P.line(L)); g.beginPath(); g.moveTo(150, L(150)); g.lineTo(150, 320); g.stroke();
  // meadow
  const M = x => 246 + 10 * Math.sin(x / 40 + 1) + Math.abs(x - 150) * -.06;
  g.fillStyle = '#3d5a34'; poly(g, P.under(M)); g.fill();
  P.clip(g, P.under(M), () => { for (let i = 0; i < 420; i++) { const x = r() * 300, y = M(x) + r() * 60; g.fillStyle = jit(r() < .5 ? '#4f7340' : '#2f4a2c', 20, r); circ(g, x, y, 1 + r() * 2); g.fill(); }
    const cols = ['#c8413a', '#e9879a', '#f4eedc', '#3f6fa8', '#f0c84a', '#8a5aa8', '#e9879a']; for (let i = 0; i < 170; i++) { const x = r() * 300, y = M(x) + 3 + r() * 56, s = 1.6 + r() * 2.8, c = cols[Math.floor(r() * cols.length)]; g.fillStyle = c; circ(g, x, y, s); g.fill(); g.fillStyle = c === '#f0c84a' ? '#c8413a' : '#f0c84a'; circ(g, x, y, s * .4); g.fill(); } });
  for (let i = 0; i < 16; i++) { const x = r() * 300, y0 = M(x) + 2; g.strokeStyle = '#d2a646'; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + (r() - .5) * 6, y0 + 18 + r() * 20); g.stroke(); g.fillStyle = '#e8c860'; for (let k = 0; k < 4; k++) { const yy = y0 + 4 + k * 6; g.beginPath(); g.moveTo(x - 2.4, yy); g.lineTo(x + 2.4, yy); g.lineTo(x, yy + 4); g.closePath(); g.fill(); } }
  grain(g, .07);
});

/* ---------- Illuminated: after the Très Riches Heures. The calendar arch with the sun in its chariot's place, starry bands of lapis, a miniature of the valley below. ---------- */
set('illuminated', (g, S) => {
  const r = mulberry(3401), n = vn2(3402), cx = 150, cy = 112, LAP = '#1f3f9c', GOLD = '#d8ae48';
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const t = fbm(n, x / 40, y / 40, 4); put(d, i, ramp(['#dcc99e', '#efe3c5', '#f6eed8'], .3 + t * .8)); });
  const M = [26, cy, 274, 286];
  // the miniature
  const far = P.ridge({ base: 168, depth: 44, power: 1.1, rough: 5, seed: 3403 }), mid = P.ridge({ base: 192, depth: 60, power: 1.4, rough: 4, seed: 3405 }), near = P.ridge({ base: 226, depth: 62, power: 1.9, rough: 3, seed: 3407 });
  P.clip(g, rectPts(M[0], M[1], M[2], M[3]), () => {
    g.fillStyle = lg(g, 0, cy, 0, 200, [[0, '#1f3f9c'], [.55, '#4f76c8'], [1, '#c9d6ea']]); g.fillRect(0, 0, 300, 300);
    g.fillStyle = '#7f95b8'; poly(g, P.under(x => 160 + 8 * Math.sin(x / 30) + (x > 150 ? -6 : 0))); g.fill();
    g.fillStyle = '#8fae6a'; poly(g, P.under(far)); g.fill();
    // castle on the left shoulder
    const bx = 62, by = far(70) + 2; g.fillStyle = '#f1ebdc'; g.fillRect(bx, by - 16, 40, 16); [[bx - 3, 26], [bx + 12, 34], [bx + 26, 28], [bx + 38, 22]].forEach(([x, h]) => { g.fillStyle = '#f6f1e4'; g.fillRect(x, by - h, 7, h); g.fillStyle = '#3a5a9c'; poly(g, [[x - 1, by - h], [x + 3.5, by - h - 9], [x + 8, by - h]]); g.fill(); g.fillStyle = '#5a5246'; g.fillRect(x + 2.6, by - h + 4, 1.4, 3); });
    g.strokeStyle = 'rgba(90,80,60,.6)'; g.lineWidth = .4; for (let x = bx; x < bx + 40; x += 3) { g.beginPath(); g.moveTo(x, by - 16); g.lineTo(x, by - 14); g.stroke(); }
    // fields: mid slopes in strips
    g.fillStyle = '#6f9a54'; poly(g, P.under(mid)); g.fill();
    P.clip(g, P.under(mid), () => { [[20, '#b79a66'], [78, '#8a7a4c'], [196, '#b79a66'], [252, '#7a8a48']].forEach(([x0, c], k) => { const w = 44; g.fillStyle = c; poly(g, [[x0, 150], [x0 + w, 150], [x0 + w + (x0 < 150 ? 22 : -22), 300], [x0 + (x0 < 150 ? 22 : -22), 300]]); g.fill(); g.strokeStyle = 'rgba(70,50,30,.45)'; g.lineWidth = .4; for (let s = 2; s < w; s += 2.6) { g.beginPath(); g.moveTo(x0 + s, 150); g.lineTo(x0 + s + (x0 < 150 ? 22 : -22), 300); g.stroke(); } });
      for (let i = 0; i < 60; i++) { const x = 130 + r() * 44, y = mid(x) + 6 + r() * 30; g.fillStyle = '#3f5a34'; circ(g, x, y, .9); g.fill(); } });
    g.fillStyle = '#4f7f46'; poly(g, P.under(near)); g.fill();
    P.clip(g, P.under(near), () => { g.strokeStyle = 'rgba(190,215,150,.5)'; g.lineWidth = .4; for (let i = 0; i < 500; i++) { const x = r() * 300, y = near(x) + r() * 80; g.beginPath(); g.moveTo(x, y); g.lineTo(x + .6, y - 2.2); g.stroke(); } });
    // white road down the notch
    const road = []; for (let y = far(150) + 4; y <= 290; y += 3) { const t = (y - far(150)) / (290 - far(150)), w = 1 + t * t * 13, x = 150 + Math.sin(t * 5) * 12 * t; road.push([x - w, y]); } const rr = road.map(([x, y]) => y).map((y, i) => { const t = (y - far(150)) / (290 - far(150)), w = 1 + t * t * 13, x = 150 + Math.sin(t * 5) * 12 * t; return [x + w, y]; }).reverse();
    g.fillStyle = '#efe6cf'; poly(g, [...road, ...rr]); g.fill();
    // trees
    [[36, 0], [118, 0], [210, 0], [262, 0], [186, 1], [100, 1], [236, 1]].forEach(([x, k]) => { const y = (k ? near : mid)(x) + 2, s = k ? 1.3 : 1; g.strokeStyle = '#4a3a22'; g.lineWidth = .9 * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 7 * s); g.stroke(); g.fillStyle = '#2f5230'; circ(g, x, y - 10 * s, 4.2 * s); g.fill(); g.fillStyle = '#5f8a4a'; circ(g, x - 1 * s, y - 11 * s, 2 * s); g.fill(); });
  });
  // the arch
  const band = (r0, r1, c) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, r1, PI, TAU); g.arc(cx, cy, r0, TAU, PI, true); g.closePath(); g.fill(); g.strokeStyle = '#8a6a20'; g.lineWidth = .7; g.stroke(); };
  band(0, 100, '#f3ead2'); band(72, 92, LAP); band(0, 60, LAP);
  g.fillStyle = lg(g, 0, cy - 60, 0, cy, [[0, '#17307e'], [1, '#3a62bd']]); g.beginPath(); g.arc(cx, cy, 59, PI, TAU); g.closePath(); g.fill();
  const tick = (rad, n, col, len) => { g.strokeStyle = col; g.lineWidth = .6; for (let k = 0; k <= n; k++) { const a = PI + k / n * PI; g.beginPath(); g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); g.lineTo(cx + Math.cos(a) * (rad + len), cy + Math.sin(a) * (rad + len)); g.stroke(); } };
  tick(93.5, 60, '#a8342a', 4.5); tick(62, 44, '#3a2a18', 3); tick(66.5, 22, '#a8342a', 3.5);
  g.strokeStyle = '#3a2a18'; g.lineWidth = .5; [66, 71, 98.5].forEach(rad => { g.beginPath(); g.arc(cx, cy, rad, PI, TAU); g.stroke(); });
  const star = (x, y, s) => { g.fillStyle = GOLD; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * PI / 4, rr = k % 2 ? s * .35 : s; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  for (let k = 0; k < 26; k++) { const a = PI + (k + .5) / 26 * PI, rad = 77 + (k % 3) * 5; star(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 1.5 + (k % 2) * .5); }
  for (let i = 0; i < 46; i++) { const a = PI + r() * PI, rad = 30 + r() * 26; star(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad - 0, .9 + r() * .7); }
  [1 / 3, 2 / 3].forEach(t => { const a = PI + t * PI; g.strokeStyle = GOLD; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + Math.cos(a) * 72, cy + Math.sin(a) * 72); g.lineTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92); g.stroke(); });
  // the sun, low in the arch, straight above the notch
  const sy = cy - 22; g.strokeStyle = GOLD; g.lineWidth = .7; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU, l = k % 2 ? 22 : 30; g.beginPath(); g.moveTo(cx + Math.cos(a) * 11, sy + Math.sin(a) * 11); g.lineTo(cx + Math.cos(a) * l, sy + Math.sin(a) * l * .8); g.stroke(); }
  g.fillStyle = rg(g, cx - 3, sy - 3, 1, 12, [[0, '#fff3c0'], [1, '#d8a838']]); circ(g, cx, sy, 10.5); g.fill(); g.strokeStyle = '#8a6218'; g.lineWidth = .7; g.stroke();
  // gold rules
  g.strokeStyle = GOLD; g.lineWidth = 2; g.strokeRect(M[0], M[1], M[2] - M[0], M[3] - M[1]); g.beginPath(); g.arc(cx, cy, 100, PI, TAU); g.stroke();
  g.strokeStyle = '#6a4a14'; g.lineWidth = .5; g.strokeRect(M[0] - 1.2, M[1] - 1.2, M[2] - M[0] + 2.4, M[3] - M[1] + 2.4); g.strokeRect(M[0] + 1.2, M[1] + 1.2, M[2] - M[0] - 2.4, M[3] - M[1] - 2.4);
  grain(g, .07);
});

/* ---------- Turner Haze: after Norham Castle, Sunrise. Thin washes of lemon, pale blue and ochre; the hills a blue stain; nothing has an edge. ---------- */
set('turner', (g, S) => {
  const n = vn2(3501), r = mulberry(3502);
  g.fillStyle = '#ece5d0'; g.fillRect(0, 0, SZ, SZ);
  const L = x => 150 + 62 * Math.max(0, 1 - Math.abs(x - 150) / 150) ** 1.1;
  post(g, (d, i, x, y) => { const w1 = fbm(n, x / 70, y / 50, 4), w2 = fbm(n, x / 34 + 20, y / 26 + 7, 4), w3 = fbm(n, x / 9, y / 9 + 40, 3);
    let c = ramp(['#e9e0c6', '#f1ead6', '#f6f1e2'], w1);
    // pale blue high in the sky, lemon light round the sun, falling down the notch
    c = c.map((v, k) => v + ([150, 178, 214][k] - v) * clamp((1 - y / 150) * (.25 + w2 * .7) * (1 - Math.exp(-((x - 150) ** 2 + (y - 104) ** 2) / 9000))));
    const ds = Math.hypot(x - 150, (y - 104) * 1.1), glow = Math.exp(-(ds * ds) / 5200), col = Math.exp(-((x - 150) ** 2) / 1500) * smooth(104, 300, y) * .7;
    c = c.map((v, k) => v + ([250, 236, 150][k] - v) * clamp(glow * .9 + col * (.5 + w2 * .5)));
    c = c.map((v, k) => v + ([255, 252, 228][k] - v) * clamp(Math.exp(-(ds * ds) / 420)));
    // the hills: a blue-violet stain, strongest at the shoulders
    const yy = y + (w2 - .5) * 34, m = smooth(L(x) - 16, L(x) + 22, yy) * (1 - smooth(L(x) + 30, L(x) + 120, yy)) * clamp(Math.abs(x - 150) / 70) * (.45 + w1 * .6);
    c = c.map((v, k) => v + ([104, 120, 186][k] - v) * clamp(m * 1.35));
    // ochre and brown low down, left warmer
    const low = smooth(200, 300, y + (w2 - .5) * 40) * (.3 + w1 * .5); c = c.map((v, k) => v + ((x < 150 ? [196, 150, 78] : [150, 150, 150])[k] - v) * clamp(low * (1 - col)));
    const sc = (w3 - .5) * 16 + (n(x * 1.4, y * 6) - .5) * 5; put(d, i, c.map(v => v + sc)); });
  // a few dry scumbles and one small dark animal
  for (let i = 0; i < 30; i++) { const x = r() * 300, y = 60 + r() * 220; P.dab(g, x, y, (r() - .5) * .5, 16 + r() * 26, 3 + r() * 4, r() < .5 ? '#fff6d8' : '#c9d2e6', r, { alpha: .1, amt: 8 }); }
  g.save(); g.filter = `blur(${.8 * S}px)`; g.fillStyle = 'rgba(120,62,36,.7)'; g.beginPath(); g.ellipse(196, 246, 5, 2.6, 0, 0, TAU); g.fill(); g.fillRect(192, 247, 1.3, 5); g.fillRect(198.5, 247, 1.3, 5); circ(g, 201.5, 244, 1.8); g.fill(); g.restore();
  post(g, (d, i, x, y) => { const wv = (Math.sin(x * 2.6) * Math.sin(y * 2.6)) * 3; d[i] += wv; d[i + 1] += wv; d[i + 2] += wv; });
});

/* ---------- Impression: after Impression, Sunrise. Blue-grey mist, the hills barely darker than the air, a small hard orange sun, loose dabs laid over a thin ground. ---------- */
set('impression', (g, S) => {
  const n = vn2(3601), r = mulberry(3602);
  g.fillStyle = '#8fa3a8'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 10, seed: 3603 }), near = P.ridge({ base: 196, depth: 80, power: 1.6, rough: 8, seed: 3605 });
  post(g, (d, i, x, y) => { const w = fbm(n, x / 50, y / 30, 4); let c = ramp(['#7f97a2', '#93a8ad', '#a9b6b2'], w);
    const o = Math.exp(-(((y - 96) / 34) ** 2)) * (.35 + fbm(n, x / 60 + 5, y / 14, 3) * .6) * smooth(40, 150, x); c = c.map((v, k) => v + ([222, 150, 112][k] - v) * clamp(o * .75));
    if (y > far(x)) c = c.map((v, k) => v + ([96, 122, 140][k] - v) * .55); if (y > near(x)) c = c.map((v, k) => v + ([62, 88, 104][k] - v) * .6);
    const k = (fbm(n, x / 3, y / 3, 2) - .5) * 14; put(d, i, c.map(v => v + k)); });
  const dab = P.dab;
  // sky: long thin horizontal drags, orange near the sun
  for (let i = 0; i < 230; i++) { const x = r() * 300, y = r() * 150, o = Math.exp(-(((y - 96) / 30) ** 2)) * (x > 60 ? 1 : .3); const c = r() < o * .7 ? (r() < .5 ? '#e39a72' : '#d9b08e') : (r() < .5 ? '#8ea4ad' : '#a3b3b2'); dab(g, x - 14, y, (r() - .5) * .16, 18 + r() * 26, 2.5 + r() * 3.5, c, r, { alpha: .5, amt: 18 }); }
  // far hills: soft blue-grey, strokes follow the slope
  for (let i = 0; i < 260; i++) { const x = r() * 300, y = far(x) + r() * (near(x) - far(x) + 10), a = Math.atan2(far(x + 4) - far(x - 4), 8) + (r() - .5) * .3; dab(g, x - 8, y, a, 12 + r() * 14, 3 + r() * 3, r() < .5 ? '#6f8c9e' : '#7f9aa6', r, { alpha: .6, amt: 16 }); }
  for (let i = 0; i < 300; i++) { const x = r() * 300, y = near(x) + 2 + r() * (300 - near(x)), a = Math.atan2(near(x + 4) - near(x - 4), 8) + (r() - .5) * .4; dab(g, x - 8, y, a, 12 + r() * 16, 3.5 + r() * 3.5, ['#4d6f84', '#3f5f76', '#5a7d8a', '#48707a'][Math.floor(r() * 4)], r, { alpha: .7, amt: 18 }); }
  // the sun: one thick orange touch
  g.fillStyle = '#e8562a'; circ(g, 150, 100, 8.5); g.fill(); for (let i = 0; i < 6; i++) dab(g, 143 + r() * 3, 95 + i * 2, (r() - .5) * .3, 12, 2.4, '#ee5e2c', r, { alpha: .9, amt: 16 });
  g.fillStyle = 'rgba(255,180,130,.5)'; circ(g, 148, 98, 3); g.fill();
  post(g, (d, i, x, y) => { const wv = (Math.sin(x * 2.4) * Math.sin(y * 2.4)) * 4; d[i] += wv; d[i + 1] += wv; d[i + 2] += wv; });
});
})();
