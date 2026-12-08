/* Round two of polish, from Erica's notes: cyanotype, pencil bloom, sketchbook, patchwork, ukiyo-e, silhouette, ink wash,
   plus reworked Pulsar Lines, Prism and Made of Words. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const sym = (n, f) => x => f(Math.abs(x - 150) / 150, n(Math.abs(x - 150) * .05));

/* ---------- Cyanotype: a real photogram. Fern, cow parsley, grasses and leafy sprigs laid on the paper; thin parts let some light through. ---------- */
set('cyano', (g) => {
  g.fillStyle = '#f3ede0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(19);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 12, seed: 181 }), near = P.ridge({ base: 188, depth: 72, power: 1.4, rough: 8, seed: 183 });
  const edge = jitter(rectPts(16, 14, 284, 286), 7, 7, 4);
  g.save(); poly(g, edge); g.clip();
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#0f2a5c'], [1, '#1a3f7a']]); g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#25528f'; poly(g, P.under(far)); g.fill(); g.fillStyle = '#1b4380'; poly(g, P.under(near)); g.fill();
  // uneven brushed sensitiser
  g.lineCap = 'round'; for (let i = 0; i < 260; i++) { g.strokeStyle = r() < .5 ? 'rgba(10,30,70,.10)' : 'rgba(80,120,180,.07)'; g.lineWidth = 6 + r() * 14; const x = r() * 320 - 10, y = r() * 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + r() * 40, y + (r() - .5) * 6); g.stroke(); }
  // sun: light leaked through a round of tissue
  const sg = g.createRadialGradient(150, 112, 4, 150, 112, 30); sg.addColorStop(0, 'rgba(226,236,244,.95)'); sg.addColorStop(.85, 'rgba(206,222,236,.9)'); sg.addColorStop(1, 'rgba(206,222,236,0)'); g.fillStyle = sg; circ(g, 150, 112, 30); g.fill();
  const W = a => `rgba(236,243,248,${a})`;
  const fern = (x, y, len, a, curl, sc) => { const spine = []; for (let s = 0; s < len; s += 2.5) { a += curl; x += Math.cos(a) * 2.5; y += Math.sin(a) * 2.5; spine.push([x, y, a, s / len]); }
    spine.forEach(([px, py, pa, t], i) => { if (t < .12 || i % 3) return; const side = (i / 3) % 2 ? 1 : -1, L = sc * 26 * Math.sin(PI * (.18 + .82 * t)) * (1 - t * .55); let qa = pa + side * 1.05, qx = px, qy = py;
      for (let k = 0; k < L; k += 3) { const rl = 2.4 * (1 - k / L) + .7; g.fillStyle = W(.55 + r() * .2); g.beginPath(); g.ellipse(qx, qy, rl * 1.5, rl * .8, qa + side * .5, 0, TAU); g.fill(); qa -= side * .025; qx += Math.cos(qa) * 3; qy += Math.sin(qa) * 3; }
      g.strokeStyle = W(.8); g.lineWidth = .6; g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); });
    g.strokeStyle = W(.95); g.lineWidth = 1.5; g.beginPath(); spine.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.stroke(); };
  const umbel = (x, y, h, a) => { g.strokeStyle = W(.92); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < h; s += 3) { a += (r() - .5) * .03; x += Math.cos(a) * 3; y += Math.sin(a) * 3; g.lineTo(x, y); } g.stroke();
    for (let k = 0; k < 11; k++) { const ra = -PI / 2 + (k / 10 - .5) * 2.1, rl = 16 + r() * 9, ex = x + Math.cos(ra) * rl, ey = y + Math.sin(ra) * rl * .8; g.strokeStyle = W(.75); g.lineWidth = .55; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
      for (let m = 0; m < 9; m++) { const ma = -PI / 2 + (m / 8 - .5) * 2.4, ml = 4 + r() * 3, fx = ex + Math.cos(ma) * ml, fy = ey + Math.sin(ma) * ml * .8; g.lineWidth = .4; g.beginPath(); g.moveTo(ex, ey); g.lineTo(fx, fy); g.stroke(); g.fillStyle = W(.9); circ(g, fx, fy, .9 + r() * .5); g.fill(); } } };
  const grass = (x, y, h, a) => { const pts = []; for (let s = 0; s < h; s += 3) { a += .004 + (r() - .5) * .02; x += Math.cos(a) * 3; y += Math.sin(a) * 3; pts.push([x, y, a]); }
    g.strokeStyle = W(.85); g.lineWidth = .9; g.beginPath(); pts.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.stroke();
    pts.slice(-Math.floor(pts.length * .4)).forEach(([px, py, pa], i) => { const side = i % 2 ? 1 : -1; g.fillStyle = W(.7); g.beginPath(); g.ellipse(px + Math.cos(pa + side * .5) * 3, py + Math.sin(pa + side * .5) * 3, 3.4, 1.2, pa + side * .45, 0, TAU); g.fill(); }); };
  const sprig = (x, y, h, a) => { g.strokeStyle = W(.9); g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); const nodes = []; for (let s = 0; s < h; s += 3) { a += (r() - .5) * .05; x += Math.cos(a) * 3; y += Math.sin(a) * 3; g.lineTo(x, y); if (s % 15 < 3 && s > 8) nodes.push([x, y, a]); } g.stroke();
    nodes.forEach(([px, py, pa], i) => { const side = i % 2 ? 1 : -1, la = pa + side * .8, cx = px + Math.cos(la) * 7, cy = py + Math.sin(la) * 7; g.fillStyle = W(.5); g.beginPath(); g.ellipse(cx, cy, 7.5, 3.4, la, 0, TAU); g.fill();
      g.strokeStyle = W(.85); g.lineWidth = .5; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(la) * 14, py + Math.sin(la) * 14); g.stroke(); for (let v = 3; v < 12; v += 3) { const vx = px + Math.cos(la) * v, vy = py + Math.sin(la) * v; g.beginPath(); g.moveTo(vx, vy); g.lineTo(vx + Math.cos(la + .7) * 3, vy + Math.sin(la + .7) * 3); g.moveTo(vx, vy); g.lineTo(vx + Math.cos(la - .7) * 3, vy + Math.sin(la - .7) * 3); g.stroke(); } }); };
  for (let i = 0; i < 9; i++) grass(20 + r() * 260, 300, 70 + r() * 70, -PI / 2 + (r() - .5) * .5);
  fern(6, 300, 175, -1.2, .006, 1); fern(296, 300, 160, -1.95, -.005, .95);
  umbel(92, 300, 112, -PI / 2 - .1); umbel(214, 300, 96, -PI / 2 + .12);
  sprig(130, 300, 70, -PI / 2 - .3); sprig(176, 300, 58, -PI / 2 + .35);
  g.restore();
  g.globalAlpha = .35; g.strokeStyle = '#1f4b85'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { const y = 8 + r() * 10 + (i > 6 ? 270 : 0), x = 20 + r() * 250; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - .5) * 2); g.stroke(); }
  g.globalAlpha = 1; grain(g, .12);
});

/* ---------- Pencil Bloom: the bloom now reaches right down into the notch, and the slopes catch the light. ---------- */
set('pencil', (g) => {
  g.fillStyle = '#3a281e'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(31); g.lineCap = 'round';
  const ridges = [P.ridge({ base: 150, depth: 60, power: .9, rough: 10, seed: 31 }), P.ridge({ base: 185, depth: 75, power: 1.2, rough: 8, seed: 33 }), P.ridge({ base: 222, depth: 80, power: 1.7, rough: 6, seed: 35 })];
  const sx = 150, sy = 206;
  const core = g.createRadialGradient(sx, sy, 2, sx, sy, 70); core.addColorStop(0, 'rgba(250,226,150,.75)'); core.addColorStop(1, 'rgba(250,200,120,0)');
  P.clip(g, P.under(ridges[0], -10).reverse().concat([[310, -10], [-10, -10]]), () => { g.fillStyle = core; g.fillRect(0, 0, SZ, SZ); });
  for (let n = 0; n < 17000; n++) { const a = -PI - .45 + r() * (PI + .9), d = Math.pow(r(), .6) * 205, x = sx + Math.cos(a) * d, y = sy + Math.sin(a) * d * .82;
    if (y > ridges[0](x) - 1) continue; const t = d / 205; if (r() < t * 1.05) continue;
    g.strokeStyle = t < .25 ? '#f6d27a' : t < .55 ? '#f2b84b' : '#f0806a'; g.globalAlpha = .35 + (1 - t) * .5; g.lineWidth = .7 + r() * .5;
    const l = 3 + r() * 5, aa = a + (r() - .5) * .25; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(aa) * l, y + Math.sin(aa) * l); g.stroke(); }
  // light spilling down the slopes from the notch
  for (let k = 0; k < 2; k++) for (let n = 0; n < 1600; n++) { const x = 150 + (r() - .5) * 2 * 150 * Math.pow(r(), 1.4), top = ridges[k](x), bot = ridges[k + 1](x); if (bot <= top) continue; const y = top + r() * r() * (bot - top), near = 1 - Math.min(1, Math.abs(x - 150) / 150);
    g.strokeStyle = k ? '#f2b84b' : '#f0806a'; g.globalAlpha = (.12 + near * .4) * (1 - (y - top) / (bot - top + 1)); g.lineWidth = .7; const s = Math.atan2(ridges[k](x + 3) - ridges[k](x - 3), 6); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(s) * 5, y + Math.sin(s) * 5); g.stroke(); }
  ridges.forEach((f, k) => { const col = ['#f0806a', '#f2b84b', '#8fbf7a'][k]; for (let pass = 0; pass < 3; pass++) { g.strokeStyle = col; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath(); for (let x = -10; x <= 310; x += 4) { const y = f(x) + (r() - .5) * 1.4; x < -9 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    for (let n = 0; n < 700 - k * 150; n++) { const x = r() * 320 - 10, y = f(x) + r() * r() * 30; g.strokeStyle = col; g.globalAlpha = .25 + r() * .3; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 2); g.stroke(); } });
  g.globalAlpha = 1; for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(246,210,122,.6)'; circ(g, r() * 300, r() * 110, .7 + r() * .6); g.fill(); }
  grain(g, .2);
});

/* ---------- Sketchbook Ink: a spiral-bound page. One study of the valley, two thumbnails, paint swatches, a pencil left on the page. ---------- */
set('inkline', (g) => {
  const r = mulberry(212), ink = '#25231f';
  g.fillStyle = '#cbbfa8'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(120,96,64,${(r() * .08).toFixed(3)})`; g.lineWidth = 1 + r() * 2; const y = r() * 300; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(100, y + (r() - .5) * 8, 200, y + (r() - .5) * 8, 300, y); g.stroke(); }
  g.save(); g.translate(150, 156); g.rotate(-.025); g.translate(-150, -156);
  g.fillStyle = 'rgba(60,40,20,.25)'; g.fillRect(28, 34, 250, 256);
  ['#e9e2d2', '#efe9dc'].forEach((c, i) => { g.fillStyle = c; g.fillRect(25 - i, 30 - i, 248 - i * 2, 254 - i * 2); });
  g.fillStyle = '#f8f4ea'; g.fillRect(22, 28, 246, 252);
  for (let x = 34; x < 262; x += 14) { g.fillStyle = '#cbbfa8'; circ(g, x, 36, 2.4); g.fill(); g.strokeStyle = '#4a4a4a'; g.lineWidth = 1.8; g.beginPath(); g.ellipse(x - 2, 30, 4, 9, .25, PI * .55, PI * 1.6); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = .6; g.beginPath(); g.ellipse(x - 2.5, 30, 3.4, 8, .25, PI * .9, PI * 1.3); g.stroke(); }
  const frame = (x0, y0, x1, y1, w = 1) => { g.strokeStyle = ink; g.lineWidth = w; [[x0 - 4, y0, x1 + 3, y0], [x1, y0 - 3, x1, y1 + 4], [x1 + 4, y1, x0 - 3, y1], [x0, y1 + 3, x0, y0 - 4]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a + (r() - .5), b + (r() - .5)); g.quadraticCurveTo((a + c) / 2 + (r() - .5) * 2, (b + d) / 2 + (r() - .5) * 2, c, d); g.stroke(); }); };
  // main study
  const X0 = 44, Y0 = 56, X1 = 246, Y1 = 196, sx = x => X0 + (x / 300) * (X1 - X0);
  const a = P.ridge({ base: 40, depth: 46, power: 1.1, rough: 9, freq: .05, seed: 211 }), b = P.ridge({ base: 70, depth: 62, power: 1.6, rough: 6, seed: 213 });
  const A = x => Y0 + a((x - X0) / (X1 - X0) * 300), B = x => Y0 + b((x - X0) / (X1 - X0) * 300);
  g.save(); g.beginPath(); g.rect(X0, Y0, X1 - X0, Y1 - Y0); g.clip();
  P.wash(g, circlePts(sx(160), Y0 + 48, 17, 24), '#d97757', r, 14, .07);
  g.strokeStyle = 'rgba(80,80,90,.25)'; g.lineWidth = .5; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = X0; x <= X1; x += 6) g.lineTo(x, A(x) + (r() - .5) * 4 - 3 + k * 2); g.stroke(); g.beginPath(); for (let x = X0; x <= X1; x += 6) g.lineTo(x, B(x) + (r() - .5) * 4 - 2 + k * 2); g.stroke(); }
  g.strokeStyle = ink; g.lineWidth = .7; for (let x = X0; x < X1; x += 3.2) { const side = x < sx(150) ? 1 : -1, top = A(x) + 3, bot = Math.min(B(x) - 3, top + 22 * (side > 0 ? 1 : .45)); if (bot > top + 2) { g.beginPath(); g.moveTo(x, top); g.lineTo(x + side * -2, bot); g.stroke(); } }
  for (let x = X0; x < X1; x += 2.6) { const top = B(x) + 3; if (x > sx(150)) { g.beginPath(); g.moveTo(x, top); g.lineTo(x - 3, Math.min(Y1, top + 26)); g.stroke(); } else if ((x | 0) % 2) { g.beginPath(); g.moveTo(x, top); g.lineTo(x + 2, top + 10); g.stroke(); } }
  for (let x = sx(160); x < X1; x += 3.2) { const top = B(x) + 6; g.beginPath(); g.moveTo(x, top); g.lineTo(x + 6, top + 14); g.stroke(); }
  g.lineWidth = 1.5; g.lineCap = 'round'; strokeLine(g, P.jopen(Array.from({ length: 70 }, (_, i) => { const x = X0 - 2 + i * (X1 - X0 + 4) / 69; return [x, A(x)]; }), 5, 1, 5)); strokeLine(g, P.jopen(Array.from({ length: 70 }, (_, i) => { const x = X0 - 2 + i * (X1 - X0 + 4) / 69; return [x, B(x)]; }), 6, 1, 5));
  g.lineWidth = 1.2; poly(g, jitter(circlePts(sx(158), Y0 + 46, 16, 26), 3, 1.2, 6)); g.stroke();
  g.lineWidth = 1; [[70, 76], [84, 70]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 5, y + 2); g.quadraticCurveTo(x - 2, y - 2, x, y); g.quadraticCurveTo(x + 2, y - 2, x + 5, y + 2); g.stroke(); });
  g.restore(); frame(X0, Y0, X1, Y1, 1.3);
  // thumbnails
  [[44, 212, 0], [110, 212, 1]].forEach(([x, y, v]) => { frame(x, y, x + 54, y + 36, .9); g.strokeStyle = ink; g.lineWidth = .9; g.beginPath(); g.moveTo(x, y + 12 + v * 4); g.lineTo(x + 27, y + 28 - v * 3); g.lineTo(x + 54, y + 10); g.stroke(); g.beginPath(); g.moveTo(x, y + 24); g.lineTo(x + 27, y + 34); g.lineTo(x + 54, y + 22); g.stroke();
    g.fillStyle = 'rgba(217,119,87,.7)'; circ(g, x + (v ? 34 : 27), y + 10 + v * 4, 5 + v * 2); g.fill(); for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(x + 4 + k * 3, y + 26 + k * .7); g.lineTo(x + 2 + k * 3, y + 32); g.stroke(); } });
  // swatches
  ['#d97757', '#e9b46a', '#8fa06a', '#5b7aa0'].forEach((c, i) => P.wash(g, circlePts(190 + (i % 2) * 22, 220 + Math.floor(i / 2) * 20, 8, 14), c, r, 10, .12));
  g.restore();
  // pencil
  g.save(); g.translate(206, 268); g.rotate(-.42); g.fillStyle = 'rgba(40,30,20,.25)'; g.fillRect(-60, 5, 130, 9);
  g.fillStyle = '#e1a93f'; g.fillRect(-60, -5, 112, 10); g.fillStyle = '#c98f2c'; g.fillRect(-60, 1.5, 112, 3.5); g.fillStyle = '#efc062'; g.fillRect(-60, -5, 112, 2.5);
  g.fillStyle = '#e8cfa4'; g.beginPath(); g.moveTo(52, -5); g.lineTo(74, 0); g.lineTo(52, 5); g.fill(); g.fillStyle = '#2b2b2b'; g.beginPath(); g.moveTo(67, -1.6); g.lineTo(74, 0); g.lineTo(67, 1.6); g.fill();
  g.fillStyle = '#b8b8b0'; g.fillRect(-72, -5, 12, 10); g.fillStyle = '#d98a8a'; g.fillRect(-84, -5, 12, 10); g.restore();
  grain(g, .1);
});

/* ---------- Patchwork: a pieced quilt. Half-square triangles make the V, a Dresden-plate sun is appliquéd on, echo quilting follows the valley. ---------- */
set('quilt', (g) => {
  const r = mulberry(313), B = 37.5;
  const far = x => 225 - Math.abs(x - 150), near = x => 300 - Math.abs(x - 150);
  const region = (x, y) => y < far(x) ? (y < 100 ? 0 : 1) : y < near(x) ? 2 : 3;
  const pools = [
    [['#cfdcd6', 'gingham', '#7f9fa0'], ['#e4e6da', 'dots', '#7f9fa0'], ['#d6e0dc', 'floral', '#b07a6a'], ['#e9e2cf', 'stripe', '#93a9ad']],
    [['#f2d3b8', 'floral', '#c4644a'], ['#f4e2c8', 'dots', '#d0845a'], ['#ecc8a8', 'gingham', '#c4644a'], ['#f6e9d6', 'cross', '#c98a5a']],
    [['#a9b98a', 'dots', '#5f7448'], ['#9cae7c', 'stripe', '#6b8050'], ['#b8c49a', 'floral', '#7a5a4a'], ['#93a873', 'gingham', '#5f7448']],
    [['#4f6b4a', 'floral', '#c9b98a'], ['#3f5a40', 'dots', '#a9bb8a'], ['#5b7550', 'gingham', '#2f4532'], ['#465f45', 'cross', '#c9b98a']]];
  const pattern = (pts, [base, kind, ink]) => { g.fillStyle = base; poly(g, pts); g.fill(); P.clip(g, pts, () => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys); g.fillStyle = ink; g.strokeStyle = ink;
    if (kind === 'dots') for (let y = y0 + 3; y < y1; y += 6) for (let x = x0 + 3 + (y / 6 % 2) * 3; x < x1; x += 6) { circ(g, x, y, .9); g.fill(); }
    if (kind === 'gingham') { g.globalAlpha = .28; for (let x = x0; x < x1; x += 8) g.fillRect(x, y0, 4, y1 - y0); for (let y = y0; y < y1; y += 8) g.fillRect(x0, y, x1 - x0, 4); g.globalAlpha = 1; }
    if (kind === 'stripe') { g.lineWidth = 1; g.globalAlpha = .6; for (let k = -40; k < 80; k += 5) { g.beginPath(); g.moveTo(x0 + k, y0); g.lineTo(x0 + k + 40, y1); g.stroke(); } g.globalAlpha = 1; }
    if (kind === 'floral') for (let y = y0 + 5; y < y1; y += 11) for (let x = x0 + 5 + (y / 11 % 2) * 5; x < x1; x += 11) { for (let p = 0; p < 5; p++) { circ(g, x + Math.cos(p * 1.26) * 1.6, y + Math.sin(p * 1.26) * 1.6, 1); g.fill(); } }
    if (kind === 'cross') { g.lineWidth = .9; for (let y = y0 + 4; y < y1; y += 8) for (let x = x0 + 4; x < x1; x += 8) { g.beginPath(); g.moveTo(x - 1.6, y); g.lineTo(x + 1.6, y); g.moveTo(x, y - 1.6); g.lineTo(x, y + 1.6); g.stroke(); } } }); };
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const x0 = i * B, y0 = j * B, x1 = x0 + B, y1 = y0 + B, left = x0 + B / 2 < 150;
    const T = left ? [[[x0, y0], [x1, y1], [x1, y0]], [[x0, y0], [x0, y1], [x1, y1]]] : [[[x0, y1], [x1, y0], [x0, y0]], [[x0, y1], [x1, y1], [x1, y0]]];
    const regs = T.map(t => region((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3));
    const fab = regs.map(k => pools[k][Math.floor(r() * 4)]); if (regs[0] === regs[1]) fab[1] = fab[0];
    T.forEach((t, k) => pattern(t, fab[k]));
    g.strokeStyle = 'rgba(60,40,20,.28)'; g.lineWidth = .8; g.strokeRect(x0, y0, B, B); if (regs[0] !== regs[1]) { strokeLine(g, left ? [[x0, y0], [x1, y1]] : [[x0, y1], [x1, y0]]); }
    const pf = g.createLinearGradient(x0, y0, x1, y1); pf.addColorStop(0, 'rgba(255,255,255,.10)'); pf.addColorStop(1, 'rgba(60,40,20,.10)'); g.fillStyle = pf; g.fillRect(x0, y0, B, B); }
  g.strokeStyle = 'rgba(250,244,230,.75)'; g.lineWidth = .9; g.setLineDash([3, 2.5]);
  for (let off = -150; off < 160; off += 13) { if (Math.abs(off) < 4 || Math.abs(off - 75) < 4) continue; strokeLine(g, [[0, 75 + off], [150, 225 + off], [300, 75 + off]]); }
  g.setLineDash([]);
  // Dresden plate sun
  const cx = 150, cy = 112, N = 16; g.save(); g.shadowColor = 'rgba(60,30,10,.3)'; g.shadowBlur = 3; g.shadowOffsetY = 1.5;
  for (let k = 0; k < N; k++) { const a0 = k / N * TAU, a1 = (k + 1) / N * TAU, am = (a0 + a1) / 2, pts = [[cx + Math.cos(a0) * 12, cy + Math.sin(a0) * 12], [cx + Math.cos(a0) * 38, cy + Math.sin(a0) * 38], [cx + Math.cos(am) * 45, cy + Math.sin(am) * 45], [cx + Math.cos(a1) * 38, cy + Math.sin(a1) * 38], [cx + Math.cos(a1) * 12, cy + Math.sin(a1) * 12]];
    g.shadowColor = k ? 'transparent' : 'rgba(60,30,10,.3)'; pattern(pts, k % 2 ? ['#e9a83a', 'dots', '#b86a1e'] : k % 4 ? ['#d8682f', 'floral', '#f2c070'] : ['#f0c25a', 'stripe', '#c47a2a']); g.strokeStyle = 'rgba(70,30,10,.35)'; g.lineWidth = .7; poly(g, pts); g.stroke(); }
  g.restore(); pattern(circlePts(cx, cy, 12, 30), ['#f6ead0', 'dots', '#d8682f']);
  g.strokeStyle = '#5a2e14'; g.lineWidth = .6; for (let k = 0; k < 64; k++) { const a = k / 64 * TAU, rr = 12; g.beginPath(); g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); g.lineTo(cx + Math.cos(a) * (rr + 2.4), cy + Math.sin(a) * (rr + 2.4)); g.stroke(); }
  // binding
  g.fillStyle = '#9c4a32'; [[0, 0, 300, 7], [0, 293, 300, 7], [0, 0, 7, 300], [293, 0, 7, 300]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h)); g.fillStyle = 'rgba(246,230,200,.5)'; for (let k = 3; k < 300; k += 6) { [[k, 3.5], [k, 296.5], [3.5, k], [296.5, k]].forEach(([x, y]) => { circ(g, x, y, .7); g.fill(); }); }
  grain(g, .1);
});

/* ---------- Ukiyo-e: after Hiroshige's Hundred Views. Indigo and red bokashi, a river in Prussian blue, sand shoals, a crane, a blossoming tree in fine keyblock line. ---------- */
set('ukiyoe', (g) => {
  const r = mulberry(318), key = '#2a2522';
  g.fillStyle = '#ece2c9'; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.beginPath(); g.rect(14, 14, 272, 272); g.clip();
  g.fillStyle = lg(g, 0, 14, 0, 190, [[0, '#2c3d5e'], [.13, '#5f7f93'], [.3, '#a9c4c4'], [.55, '#eae3cf'], [.82, '#f0c3a2'], [1, '#d9553b']]); g.fillRect(0, 0, 300, 200);
  g.strokeStyle = 'rgba(80,70,50,.06)'; g.lineWidth = .7; for (let y = 16; y < 190; y += 3) { g.beginPath(); for (let x = 14; x <= 286; x += 8) g.lineTo(x, y + Math.sin(x * .05 + y * .3) * 1.2); g.stroke(); }
  g.fillStyle = '#d43d2a'; circ(g, 150, 158, 17); g.fill();
  [[64, 40], [80, 46], [96, 38]].forEach(([x, y]) => { g.strokeStyle = key; g.lineWidth = .9; g.beginPath(); g.moveTo(x - 6, y + 2); g.quadraticCurveTo(x - 2, y - 2, x, y); g.quadraticCurveTo(x + 2, y - 2, x + 6, y + 2); g.stroke(); });
  const far = P.ridge({ base: 132, depth: 46, power: 1, rough: 5, seed: 321 }), mid = P.ridge({ base: 168, depth: 52, power: 1.3, rough: 4, seed: 323 });
  g.fillStyle = lg(g, 0, 130, 0, 200, [[0, '#2f5c58'], [.35, '#6f9585'], [1, '#88a98d']]); poly(g, P.under(far)); g.fill();
  g.fillStyle = '#2f4a3c'; for (let x = 14; x < 286; x += 2.2) { if (Math.abs(x - 150) < 10) continue; const y = far(x); if (r() < .6) { circ(g, x, y - .5, 1 + r() * 1.6); g.fill(); } if (r() < .06) { g.fillRect(x - .5, y - 7, 1, 7); circ(g, x, y - 8, 3); g.fill(); } }
  g.fillStyle = lg(g, 0, 165, 0, 280, [[0, '#55804e'], [.5, '#79a05e'], [1, '#93b46a']]); poly(g, P.under(mid)); g.fill();
  g.fillStyle = lg(g, 0, 165, 0, 185, [[0, 'rgba(40,70,50,.55)'], [1, 'rgba(40,70,50,0)']]); poly(g, P.under(mid)); g.fill();
  g.strokeStyle = 'rgba(40,70,40,.35)'; g.lineWidth = .6; for (let i = 0; i < 260; i++) { const x = 14 + r() * 272, y = mid(x) + 4 + r() * 90; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 + r() * 5, y); g.stroke(); }
  [[60, 1], [92, 1], [214, 1], [246, 1], [76, 1]].forEach(([x]) => { const y = mid(x) + 10 + r() * 14; g.fillStyle = '#e1c66a'; g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x, y - 6); g.lineTo(x + 4, y); g.fill(); g.strokeStyle = key; g.lineWidth = .5; g.stroke(); });
  g.strokeStyle = key; g.lineWidth = .8; strokeLine(g, P.line(far, 14, 286, 3)); strokeLine(g, P.line(mid, 14, 286, 3));
  // river and sand
  const rv = (y, s) => { const t = (y - 222) / 68; return 150 + Math.sin(t * 3.2 + .4) * 26 * t + s * (.5 + t * t * 62); };
  const sand = []; for (let y = 222; y <= 290; y += 2) sand.push([rv(y, -1) - (y - 222) * .32, y]); for (let y = 290; y >= 222; y -= 2) sand.push([rv(y, 1) + (y - 222) * .36, y]);
  g.fillStyle = '#e8d27c'; poly(g, sand); g.fill(); g.strokeStyle = 'rgba(90,120,60,.6)'; g.lineWidth = 1.6; poly(g, sand); g.stroke();
  const river = []; for (let y = 222; y <= 290; y += 2) river.push([rv(y, -1), y]); for (let y = 290; y >= 222; y -= 2) river.push([rv(y, 1), y]);
  g.fillStyle = lg(g, 0, 222, 0, 290, [[0, '#8fb2c4'], [.3, '#3f6fae'], [1, '#1c3c80']]); poly(g, river); g.fill();
  P.clip(g, river, () => { g.strokeStyle = 'rgba(230,240,245,.5)'; g.lineWidth = 2.4; poly(g, river); g.stroke(); g.strokeStyle = 'rgba(20,40,90,.35)'; g.lineWidth = .6; for (let i = 0; i < 40; i++) { const y = 215 + r() * 75, x = rv(y, 0) + (r() - .5) * 60; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 1.5, x + 8, y); g.stroke(); } });
  g.strokeStyle = key; g.lineWidth = .7; poly(g, river); g.stroke();
  for (let i = 0; i < 18; i++) { const y = 240 + r() * 45, x = rv(y, r() < .5 ? -1 : 1) + (r() - .5) * 6; g.strokeStyle = '#3d5a34'; g.lineWidth = .5; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + k * 2, y - 5 - r() * 4); g.stroke(); } }
  // crane by the water
  g.save(); g.translate(86, 258); g.strokeStyle = key; g.lineWidth = .7; g.beginPath(); g.moveTo(-2, 0); g.lineTo(-3, 20); g.moveTo(3, 0); g.lineTo(4, 20); g.stroke();
  g.fillStyle = '#f7f4ec'; g.beginPath(); g.ellipse(0, -6, 11, 7, -.2, 0, TAU); g.fill(); g.stroke(); g.fillStyle = key; g.beginPath(); g.moveTo(-8, -7); g.quadraticCurveTo(-18, -4, -16, 2); g.quadraticCurveTo(-11, -2, -6, -2); g.fill();
  g.strokeStyle = key; g.lineWidth = 2.4; g.beginPath(); g.moveTo(7, -9); g.quadraticCurveTo(14, -18, 9, -26); g.quadraticCurveTo(6, -32, 12, -36); g.stroke(); g.strokeStyle = '#f7f4ec'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(8, -10); g.quadraticCurveTo(13, -16, 10, -22); g.stroke();
  g.fillStyle = '#d43d2a'; circ(g, 12.5, -37, 1.8); g.fill(); g.strokeStyle = '#7a7a56'; g.lineWidth = 1; g.beginPath(); g.moveTo(13, -36); g.lineTo(24, -38); g.stroke(); g.restore();
  // blossoming tree
  const branch = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; g.strokeStyle = d > 3 ? '#5c5a52' : key; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (r() - .5) * len * .3, (y + y2) / 2 + (r() - .5) * len * .3, x2, y2); g.stroke();
    if (d === 0) { for (let k = 0; k < 4; k++) { g.fillStyle = r() < .55 ? '#e9a3a0' : r() < .5 ? '#c8413a' : '#6e8f4e'; circ(g, x2 + (r() - .5) * 8, y2 + (r() - .5) * 8, .9 + r() * .8); g.fill(); } return; }
    const n = d > 4 ? 2 : 3; for (let k = 0; k < n; k++) branch(x2, y2, a + (r() - .5) * 1.3 - .15, len * (.62 + r() * .15), w * .62, d - 1); };
  branch(252, 290, -PI / 2 - .05, 50, 5, 6);
  g.restore();
  // cartouches
  g.fillStyle = '#c8402e'; g.fillRect(250, 24, 14, 54); g.strokeStyle = key; g.lineWidth = .8; g.strokeRect(250, 24, 14, 54);
  g.fillStyle = lg(g, 0, 24, 0, 60, [[0, '#f1d27a'], [1, '#f0a98a']]); g.fillRect(222, 24, 26, 34); g.strokeRect(222, 24, 26, 34);
  g.fillStyle = '#c8402e'; g.fillRect(22, 230, 10, 40); g.strokeRect(22, 230, 10, 40);
  g.strokeStyle = key; g.lineWidth = 1.2; g.strokeRect(14, 14, 272, 272);
  grain(g, .1);
});

/* ---------- Silhouette: Scherenschnitte. One sheet of black paper, cut with scissors and a knife, mirrored down the middle, laid on cream. ---------- */
set('silhouette', (g, S) => {
  const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S);
  const n = P.noise1(331), far = x => { const d = Math.abs(x - 150) / 150; return 118 + 92 * Math.max(0, 1 - d) ** 1.25 + (n(Math.abs(x - 150) * .06) - .5) * 8; }, near = x => { const d = Math.abs(x - 150) / 150; return 176 + 92 * Math.max(0, 1 - d) ** 1.9 + (n(Math.abs(x - 150) * .05 + 9) - .5) * 5; };
  const mirror = fn => { fn(1); o.save(); o.translate(300, 0); o.scale(-1, 1); fn(-1); o.restore(); };
  const ink = '#1c1a1a'; o.fillStyle = ink; o.fillRect(12, 12, 276, 276);
  for (let k = 12; k <= 288; k += 9.2) [[k, 12], [k, 288], [12, k], [288, k]].forEach(([x, y]) => { o.beginPath(); o.arc(x, y, 4.6, 0, TAU); o.fill(); });
  o.globalCompositeOperation = 'destination-out';
  const win = [[36, far(36)]]; for (let x = 36; x <= 264; x += 2) win.push([x, 96 - 64 * Math.sqrt(Math.max(0, 1 - ((x - 150) / 114) ** 2))]); for (let x = 264; x >= 36; x -= 2) win.push([x, far(x)]); poly(o, win); o.fill();
  o.globalCompositeOperation = 'source-over'; o.fillStyle = ink;
  o.save(); o.beginPath(); o.rect(14, 14, 272, 272); o.clip(); const cx = 150, cy = 122; circ(o, cx, cy, 30); o.fill();
  for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, L = k % 2 ? 46 : 140, w = k % 2 ? 2.6 : 1.8; o.beginPath(); o.moveTo(cx + Math.cos(a - .06) * 30, cy + Math.sin(a - .06) * 30); o.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); o.lineTo(cx + Math.cos(a + .06) * 30, cy + Math.sin(a + .06) * 30); o.lineWidth = w; o.fill(); if (k % 2) { o.beginPath(); o.ellipse(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48, 4, 2.4, a, 0, TAU); o.fill(); } } o.restore();
  mirror(() => { [[78, 62], [96, 54]].forEach(([x, y]) => { o.beginPath(); o.moveTo(x - 7, y + 2); o.quadraticCurveTo(x - 3, y - 3, x, y + 1); o.quadraticCurveTo(x + 3, y - 3, x + 7, y + 2); o.quadraticCurveTo(x + 3, y, x, y + 3); o.quadraticCurveTo(x - 3, y, x - 7, y + 2); o.fill(); }); });
  o.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + .26; o.beginPath(); o.ellipse(cx + Math.cos(a) * 21, cy + Math.sin(a) * 21, 6, 2.6, a, 0, TAU); o.fill(); }
  circ(o, cx, cy, 6); o.fill(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; circ(o, cx + Math.cos(a) * 11.5, cy + Math.sin(a) * 11.5, 1.6); o.fill(); }
  o.lineWidth = 2.2; o.strokeStyle = '#000'; o.beginPath(); for (let x = 14; x <= 286; x += 2) o.lineTo(x, near(x)); o.stroke();
  const pine = (x, y, h) => { o.beginPath(); for (let t = 0; t < 3; t++) { const yy = y - t * h * .3, w = h * (.5 - t * .12); o.moveTo(x - w, yy); o.lineTo(x, yy - h * .45); o.lineTo(x + w, yy); } o.fill(); o.fillRect(x - .8, y, 1.6, 3); };
  mirror(() => { for (let x = 24; x < 136; x += 12.5) pine(x, far(x) + 19, 13 + (x % 3)); });
  const tulip = (x, y, s) => { o.beginPath(); o.moveTo(x, y + 7 * s); o.quadraticCurveTo(x - 6 * s, y, x - 4 * s, y - 6 * s); o.lineTo(x - 1.5 * s, y - 2 * s); o.lineTo(x, y - 7 * s); o.lineTo(x + 1.5 * s, y - 2 * s); o.lineTo(x + 4 * s, y - 6 * s); o.quadraticCurveTo(x + 6 * s, y, x, y + 7 * s); o.fill(); o.fillRect(x - .7, y + 7 * s, 1.4, 6 * s); };
  mirror(() => { [[46, 196, 1], [86, 214, 1], [120, 236, .8]].forEach(([x, y, s]) => tulip(x, y, s)); });
  const path = []; for (let y = near(150) + 4; y <= 284; y += 3) { const t = (y - near(150)) / (284 - near(150)); path.push([150 + Math.sin(t * PI * 1.5) * 10 - 2 - t * 8, y]); } for (let y = 284; y >= near(150) + 4; y -= 3) { const t = (y - near(150)) / (284 - near(150)); path.push([150 + Math.sin(t * PI * 1.5) * 10 + 2 + t * 8, y]); } poly(o, path); o.fill();
  mirror(() => { const heart = (x, y, s) => { o.beginPath(); o.moveTo(x, y + 5 * s); o.bezierCurveTo(x - 8 * s, y - 1 * s, x - 4 * s, y - 7 * s, x, y - 3 * s); o.bezierCurveTo(x + 4 * s, y - 7 * s, x + 8 * s, y - 1 * s, x, y + 5 * s); o.fill(); }; heart(60, 262, 1.2); heart(100, 270, .8); for (let x = 24; x < 132; x += 8) { circ(o, x, 280, 1.3); o.fill(); } });
  for (let k = 20; k <= 280; k += 9.2) [[k, 17.5], [k, 282.5], [17.5, k], [282.5, k]].forEach(([x, y]) => { if (y > 20 && y < 280 && x > 20 && x < 280) return; circ(o, x, y, 1.5); o.fill(); });
  o.globalCompositeOperation = 'source-over';
  g.fillStyle = '#efe5cf'; g.fillRect(0, 0, SZ, SZ); grain(g, .1);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.shadowColor = 'rgba(60,40,20,.45)'; g.shadowBlur = 3 * S; g.shadowOffsetX = 1.4 * S; g.shadowOffsetY = 2 * S; g.drawImage(c, 0, 0); g.restore();
});

/* ---------- Ink Wash: shan shui. Two masses of rock make the valley, textured with dry-brush strokes and moss dots, mist between, a boat on the empty water. ---------- */
set('inkwash', (g) => {
  const r = mulberry(341), INK = (a) => `rgba(28,26,24,${a})`;
  g.fillStyle = '#f1ead9'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(150,130,100,${(r() * .12).toFixed(3)})`; g.lineWidth = .4; const x = r() * 300, y = r() * 300, a = r() * TAU; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); g.stroke(); }
  g.fillStyle = 'rgba(205,90,64,.72)'; circ(g, 150, 112, 15); g.fill();
  const mountain = (peaks, tone, fade, base, seed, texture) => { const n = P.noise1(seed), f = x => { let y = base; peaks.forEach(([cx, top, w]) => { y = Math.min(y, top + (base - top) * (1 - Math.exp(-(((x - cx) / w) ** 2)))); }); return y + (n(x * .08) - .5) * 6 + (n(x * .3 + 5) - .5) * 2; };
    const pts = P.under(f, base + fade, -10, 310, 2); let minY = Math.min(...peaks.map(p => p[1]));
    g.fillStyle = lg(g, 0, minY, 0, base + fade, [[0, INK(tone)], [.55, INK(tone * .55)], [1, INK(0)]]); poly(g, pts); g.fill();
    for (let pass = 0; pass < 3; pass++) { g.strokeStyle = INK(.28 + tone * .5); g.lineWidth = .8 + r() * 1.2; g.beginPath(); for (let x = -10; x <= 310; x += 3) { const y = f(x) + (r() - .5) * 1.2; if (r() < .04) { g.stroke(); g.beginPath(); } g.lineTo(x, y); } g.stroke(); }
    if (texture) { P.clip(g, pts, () => { for (let i = 0; i < texture; i++) { const x = r() * 320 - 10, top = f(x), y = top + Math.pow(r(), 1.6) * (base - top) * .7, s = Math.atan2(f(x + 3) - f(x - 3), 6), a = PI / 2 + s * .9 + (r() - .5) * .3, l = 5 + r() * 11; g.strokeStyle = INK(.12 + r() * .3 * tone); g.lineWidth = .5 + r() * .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } });
      for (let x = -10; x < 310; x += 2) if (r() < .22) { g.fillStyle = INK(.55 + r() * .35); circ(g, x + (r() - .5) * 3, f(x) + r() * 5, .6 + r() * 1.3); g.fill(); } }
    return f; };
  mountain([[150, 132, 26], [128, 146, 18], [174, 142, 20]], .2, 30, 190, 343, 0);
  const mist = (y, h, a) => { g.fillStyle = lg(g, 0, y - h, 0, y + h, [[0, 'rgba(241,234,217,0)'], [.5, `rgba(241,234,217,${a})`], [1, 'rgba(241,234,217,0)']]); g.fillRect(0, y - h, 300, h * 2); };
  mist(178, 20, .9);
  mountain([[52, 58, 30], [18, 96, 26], [92, 120, 22]], .78, 70, 250, 345, 520);
  mountain([[250, 74, 28], [286, 104, 24], [208, 132, 20]], .72, 70, 250, 347, 480);
  mist(232, 22, .95);
  mountain([[30, 198, 34], [104, 222, 20]], .95, 30, 286, 349, 260); mountain([[272, 206, 32], [206, 228, 18]], .9, 30, 286, 351, 240);
  mist(290, 14, .9);
  const pine = (x, y, h, lean) => { g.strokeStyle = INK(.9); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * .6, y - h * .5, x + lean, y - h); g.stroke();
    for (let k = 0; k < 5; k++) { const t = .35 + k * .15, bx = x + lean * t * t, by = y - h * t, side = k % 2 ? 1 : -1, ex = bx + side * (14 - k * 2), ey = by - 2; g.lineWidth = .8; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
      for (let m = 0; m < 12; m++) { const px = bx + (ex - bx) * (m / 12), a = -PI / 2 + (r() - .5) * 1.8; g.strokeStyle = INK(.6 + r() * .3); g.lineWidth = .6; g.beginPath(); g.moveTo(px, ey + 1); g.lineTo(px + Math.cos(a) * 4, ey + 1 + Math.sin(a) * 4); g.stroke(); } } };
  pine(56, 210, 44, 8); pine(74, 214, 34, -6); pine(244, 216, 40, -7);
  g.fillStyle = INK(.85); g.beginPath(); g.moveTo(136, 262); g.quadraticCurveTo(150, 270, 166, 261); g.quadraticCurveTo(152, 265, 136, 262); g.fill(); g.fillRect(151, 252, 1.6, 9); circ(g, 152, 251, 1.8); g.fill();
  g.strokeStyle = INK(.25); g.lineWidth = .6; [[118, 268, 16], [168, 270, 20], [140, 276, 26]].forEach(([x, y, l]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + .5); g.stroke(); });
  g.fillStyle = '#b8402e'; g.fillRect(262, 252, 16, 16); g.fillStyle = '#f1ead9'; g.fillRect(265, 255, 4, 10); g.fillRect(271, 255, 4, 4); g.fillRect(271, 261, 4, 4);
  grain(g, .08);
});

/* ---------- Pulsar Lines, reworked: the valley drawn as stacked plots. Two shoulders, a dip in the middle, flat on either side. ---------- */
set('pulsar', (g) => {
  g.fillStyle = '#0f0f10'; g.fillRect(0, 0, SZ, SZ); const N = 44;
  for (let k = 0; k < N; k++) { const y0 = 52 + k * 5.1, n1 = P.noise1(700 + k), n2 = P.noise1(900 + k), amp = 8 + 30 * Math.sin(PI * (k + 4) / (N + 8)), pts = [];
    for (let x = 52; x <= 248; x += 1) { const shoulders = Math.exp(-(((x - 112) / 24) ** 2)) + Math.exp(-(((x - 188) / 24) ** 2)) + .35 * Math.exp(-(((x - 150) / 10) ** 2)), env = Math.exp(-(((x - 150) / 62) ** 6));
      const h = env * (amp * shoulders * (.55 + .7 * n1(x * .09)) + 6 * (n2(x * .45) - .5) * env + 2.2 * (n2(x * 1.3 + 7) - .5)); pts.push([x, y0 - Math.max(-1.5, h)]); }
    g.fillStyle = '#0f0f10'; poly(g, [...pts, [248, y0 + 3], [52, y0 + 3]]); g.fill(); g.strokeStyle = '#f2efe8'; g.lineWidth = 1.15; g.lineJoin = 'round'; strokeLine(g, pts); }
});

/* ---------- Prism, reworked: the valley closed by the horizon makes a triangle of glass. A beam goes in white and comes out as colour. ---------- */
set('prism', (g) => {
  g.fillStyle = '#111113'; g.fillRect(0, 0, SZ, SZ);
  const A = [80, 104], Bp = [220, 104], C = [150, 222];
  const hit = [115, 163], ex = [185, 163];
  g.strokeStyle = '#f2efe8'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, 196); g.lineTo(...hit); g.stroke();
  g.fillStyle = 'rgba(242,239,232,.07)'; g.beginPath(); g.moveTo(...hit); g.lineTo(ex[0], ex[1] - 5); g.lineTo(ex[0], ex[1] + 5); g.fill();
  const cols = ['#e24b3b', '#f2913a', '#f5d547', '#5bb36a', '#3f7fd0', '#7a55b8'];
  cols.forEach((c, i) => { g.fillStyle = c; const y0 = ex[1] - 6 + i * 2.2, y1 = ex[1] - 6 + (i + 1) * 2.2, Y0 = 150 + i * 10, Y1 = 150 + (i + 1) * 10; poly(g, [[ex[0], y0], [300, Y0], [300, Y1], [ex[0], y1]]); g.fill(); });
  g.save(); g.shadowColor = 'rgba(242,239,232,.6)'; g.shadowBlur = 8; g.strokeStyle = '#e9e6de'; g.lineWidth = 2.4; g.lineJoin = 'round'; poly(g, [A, Bp, C]); g.stroke(); g.restore();
});

/* ---------- Made of Words, reworked: concrete poetry. The words follow the land: "valley" runs along each contour, "sun" circles itself, "sky" fills the air. ---------- */
set('words', (g) => {
  g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 128, depth: 72, power: 1.1, rough: 0, seed: 1 }), near = P.ridge({ base: 176, depth: 100, power: 1.6, rough: 0, seed: 1 });
  const sun = [150, 118, 30];
  const along = (f, off, word, font, col, clipPts) => P.clip(g, clipPts, () => { g.font = font; g.fillStyle = col; g.textBaseline = 'alphabetic'; let x = -6, i = 0; const s = word + ' ';
    while (x < 310) { const ch = s[i % s.length], w = g.measureText(ch).width, xm = x + w / 2, a = Math.atan2(f(xm + 2) - f(xm - 2), 4); g.save(); g.translate(x, f(x) + off); g.rotate(a); g.fillText(ch, 0, 0); g.restore(); x += w * Math.cos(a) + .2; i++; } });
  const skyPts = P.line(far, -10, 310, 3).concat([[310, -10], [-10, -10]]);
  P.clip(g, skyPts, () => { g.font = 'italic 400 12px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#9fb3d1'; let o = 0; for (let y = 16; y < 230; y += 15) { let line = ''; while (g.measureText(line).width < 360) line += 'sky   '; g.fillText(line, -((o * 13) % 30), y); o++; } });
  g.fillStyle = '#f6f1e6'; circ(g, sun[0], sun[1], sun[2] + 3); g.fill();
  g.font = '800 7.4px Archivo, "Arial Black", sans-serif'; g.fillStyle = '#e0662a'; g.textBaseline = 'middle';
  for (const rr of [28, 19.5, 11]) { const circum = TAU * rr; let a = -PI / 2, i = 0; const s = 'sun '; while (a < -PI / 2 + TAU - .05) { const ch = s[i % 4], w = g.measureText(ch).width; g.save(); g.translate(sun[0] + Math.cos(a) * rr, sun[1] + Math.sin(a) * rr); g.rotate(a + PI / 2); g.fillText(ch, -w / 2, 0); g.restore(); a += (w + .6) / rr; i++; if (i > 400) break; } }
  g.fillStyle = '#e0662a'; circ(g, sun[0], sun[1], 2.4); g.fill();
  for (let k = 0; k * 9 < 140; k++) along(far, 9 + k * 9, 'valley', `500 ${8 - k * .12}px "DM Mono", monospace`, P.mix('#9aa86a', '#5f7346', Math.min(1, k / 8)), P.line(far, -10, 310, 3).concat(P.line(near, -10, 310, 3).reverse()));
  for (let k = 0; k * 10 < 140; k++) along(near, 11 + k * 10, 'valley', `800 ${9 + k * .5}px Archivo, "Arial Black", sans-serif`, P.mix('#4f6a44', '#2b3d2c', Math.min(1, k / 8)), P.under(near));
});
})();
