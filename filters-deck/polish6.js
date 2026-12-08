/* Consumer culture and modern life (61-72): the valley as a barcode, toy bricks, a transit map, a QR code, a neon sign,
   a scratch card, an app icon, a 90s paint window, a till receipt, a matchbox, a holo sticker and a shipping box. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, mulberry, clamp, hex } = FC.H;
const P = window.FCP, PI = Math.PI, TAU = PI * 2;
const add = (id, draw) => FC.CARDS.push({ id, draw });
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const FAR = P.ridge({ base: 140, depth: 62, power: 1.1, rough: 6, seed: 801 }), NEAR = P.ridge({ base: 186, depth: 92, power: 1.6, rough: 4, seed: 803 });
// scene colour lookup shared by the mosaic cards
const scene = (x, y, pal) => { if (Math.hypot(x - 150, y - 118) < 30) return pal.sun; if (y > NEAR(x)) return pal.near; if (y > FAR(x)) return pal.far; return y < 70 ? pal.sky0 : y < 130 ? pal.sky1 : pal.sky2; };

/* Barcode: bar heights trace the valley. Tall at the edges, short in the dip, a sun sticker in the gap. */
add('barcode', (g) => {
  const r = mulberry(811); g.fillStyle = '#c9a77a'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,60,30,${(r() * .08).toFixed(3)})`; g.fillRect(r() * 300, r() * 300, 1 + r() * 6, 1); }
  g.save(); g.shadowColor = 'rgba(60,40,20,.3)'; g.shadowBlur = 4; g.shadowOffsetY = 2; g.fillStyle = '#fbf8f1'; rr(g, 26, 30, 248, 244, 10); g.fill(); g.restore();
  const top = x => { const d = Math.abs(x - 150) / 112; return 236 - (32 + 158 * Math.pow(d, 1.15)) + Math.sin(x * .9) * 1.5; };
  g.fillStyle = '#f0643a'; circ(g, 150, 122, 26); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; circ(g, 142, 114, 8); g.fill();
  g.fillStyle = '#1d1d1f'; let x = 40; const guards = [40, 149, 257];
  while (x < 262) { const w = [1.3, 1.3, 2.6, 3.9][Math.floor(r() * 4)], gd = guards.some(v => Math.abs(v - x) < 4); g.fillRect(x, top(x), w, 236 - top(x) + (gd ? 8 : 0)); x += w + [1.3, 2.6, 1.3, 3.9][Math.floor(r() * 4)]; }
  g.fillStyle = '#1d1d1f'; for (let k = 0; k < 12; k++) { const cx = 54 + k * 17 + (k > 5 ? 6 : 0); g.fillRect(cx, 250, 6, 9); }
  g.fillStyle = '#fbf8f1'; for (let k = 0; k < 12; k++) { const cx = 54 + k * 17 + (k > 5 ? 6 : 0); g.fillRect(cx + 1.2, 251.2, 3.6, 6.6); }
  grain(g, .08);
});

/* Toy Bricks: a stud mosaic. The view built from 1x1 to 1x4 plates, every stud catching the light. */
add('bricks', (g) => {
  const N = 20, C = 15, r = mulberry(821), pal = { sky0: '#5b9bd5', sky1: '#9cc7e6', sky2: '#f4c58a', sun: '#f5b82e', far: '#58a14a', near: '#2f6b35' };
  const grid = []; for (let j = 0; j < N; j++) { grid.push([]); for (let i = 0; i < N; i++) { const x = i * C + C / 2, y = j * C + C / 2; let c = scene(x, y, pal); if (Math.hypot(x - 150, y - 118) < 22) c = '#f7d84a'; if (y > NEAR(x) && Math.abs(x - 150 - Math.sin((y - 250) * .06) * 10) < 6 + (y - 250) * .12) c = '#2e6fb3'; grid[j].push(c); } }
  for (let j = 0; j < N; j++) { let i = 0; while (i < N) { let L = 1; const max = 1 + Math.floor(r() * 4); while (i + L < N && L < max && grid[j][i + L] === grid[j][i]) L++; const c = grid[j][i], x = i * C, y = j * C;
      g.fillStyle = c; g.fillRect(x, y, L * C, C); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, y, L * C, 1.2); g.fillRect(x, y, 1.2, C); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y + C - 1.2, L * C, 1.2); g.fillRect(x + L * C - 1.2, y, 1.2, C);
      for (let k = 0; k < L; k++) { const sx = x + k * C + C / 2, sy = y + C / 2; g.fillStyle = 'rgba(0,0,0,.28)'; circ(g, sx + .9, sy + 1.2, 4.6); g.fill(); g.fillStyle = c; circ(g, sx, sy, 4.6); g.fill();
        const hl = g.createLinearGradient(sx - 4, sy - 4, sx + 4, sy + 4); hl.addColorStop(0, 'rgba(255,255,255,.55)'); hl.addColorStop(.5, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = hl; circ(g, sx, sy, 4.6); g.fill(); }
      i += L; } }
});

/* Transit Map: lines at 0, 45 and 90 degrees. The ridges are two lines, the river runs south, the sun is a loop line. */
add('metro', (g) => {
  g.fillStyle = '#f5f1e8'; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = 'rgba(80,110,160,.12)'; g.lineWidth = 16; g.lineJoin = 'round'; g.lineCap = 'round'; strokeLine(g, [[150, 186], [150, 228], [176, 254], [176, 300]]);
  const line = (pts, col, w = 7) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'butt'; strokeLine(g, pts); };
  const loop = []; for (let k = 0; k <= 8; k++) { const a = k / 8 * TAU + PI / 8; loop.push([150 + Math.cos(a) * 40, 110 + Math.sin(a) * 40]); }
  line([[150, 36], [150, 186], [150, 228], [176, 254], [176, 300]], '#2f6fb3');
  line(loop, '#f08a24', 7);
  line([[0, 92], [56, 92], [150, 186], [244, 92], [300, 92]], '#5aa04a');
  line([[0, 150], [40, 150], [128, 238], [172, 238], [260, 150], [300, 150]], '#1f5a3a');
  line([[0, 268], [80, 268], [110, 238]], '#c64a8a', 6);
  const tick = (x, y, a) => { g.strokeStyle = '#2b2b2b'; g.lineWidth = 0; g.fillStyle = g.strokeStyle; g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-1.2, 0, 2.4, 7); g.restore(); };
  [[28, 92, PI], [92, 128, -PI / 4 * 3], [208, 128, PI / 4 * 3], [272, 92, PI], [20, 150, 0], [84, 194, PI / 4], [216, 194, -PI / 4], [280, 150, 0], [40, 268, 0], [150, 52, -PI / 2], [176, 280, PI / 2]].forEach(([x, y, a]) => tick(x, y, a));
  const ic = (x, y, rad = 7) => { g.fillStyle = '#fff'; circ(g, x, y, rad); g.fill(); g.strokeStyle = '#1d1d1f'; g.lineWidth = 2.4; g.stroke(); };
  ic(150, 186); ic(150, 238, 7); ic(150, 70); ic(150, 150); ic(110, 238, 6);
  g.fillStyle = '#1d1d1f'; [[0, 92], [0, 150], [0, 268]].forEach(([x, y]) => g.fillRect(x, y - 6, 3, 12));
});

/* QR Mosaic: a scannable-looking grid. Finder squares in three corners, module density following light and shade. */
add('qr', (g) => {
  const N = 29, M = 9.3, O = (300 - N * M) / 2, r = mulberry(841), pal = { sky0: '#1f3b6b', sky1: '#2f5a8f', sky2: '#c46a3a', sun: '#e8572e', far: '#4f7a3a', near: '#23402a' };
  g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, SZ, SZ);
  const finder = (i, j) => i < 8 && j < 8 || i > N - 9 && j < 8 || i < 8 && j > N - 9;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { if (finder(i, j)) continue; const x = O + i * M + M / 2, y = O + j * M + M / 2, c = scene(x, y, pal), dens = c === pal.sky0 ? .3 : c === pal.sky1 ? .22 : c === pal.sky2 ? .35 : c === pal.sun ? .95 : c === pal.far ? .62 : .85;
    if (r() < dens) { g.fillStyle = c; g.fillRect(O + i * M, O + j * M, M + .2, M + .2); } }
  [[0, 0], [N - 7, 0], [0, N - 7]].forEach(([i, j]) => { const x = O + i * M, y = O + j * M; g.fillStyle = '#1d1d1f'; g.fillRect(x, y, 7 * M, 7 * M); g.fillStyle = '#f6f2ea'; g.fillRect(x + M, y + M, 5 * M, 5 * M); g.fillStyle = '#e8572e'; g.fillRect(x + 2 * M, y + 2 * M, 3 * M, 3 * M); });
  const ax = O + (N - 9) * M, ay = O + (N - 9) * M; g.fillStyle = '#1d1d1f'; g.fillRect(ax, ay, 5 * M, 5 * M); g.fillStyle = '#f6f2ea'; g.fillRect(ax + M, ay + M, 3 * M, 3 * M); g.fillStyle = '#1d1d1f'; g.fillRect(ax + 2 * M, ay + 2 * M, M, M);
});

/* Neon Sign: bent glass tubes on a brick wall at night. A pink sun, two amber ridges, glow spilling onto the bricks. */
add('neon', (g) => {
  const r = mulberry(851); g.fillStyle = '#221a1d'; g.fillRect(0, 0, SZ, SZ);
  for (let y = 0; y < 300; y += 12) for (let x = -(y / 12 % 2) * 13; x < 300; x += 26) { g.fillStyle = `rgba(${90 + r() * 30},${50 + r() * 15},${50 + r() * 15},${(.25 + r() * .15).toFixed(2)})`; g.fillRect(x + 1, y + 1, 24, 10); }
  const glow = g.createRadialGradient(150, 150, 10, 150, 150, 170); glow.addColorStop(0, 'rgba(255,110,120,.28)'); glow.addColorStop(1, 'rgba(255,110,120,0)'); g.fillStyle = glow; g.fillRect(0, 0, 300, 300);
  const tube = (pts, col, closed = false) => { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; [[22, .25, 14], [10, .5, 8], [4, 1, 3]].forEach(([blur, a, w]) => { g.shadowColor = col; g.shadowBlur = blur; g.strokeStyle = col; g.globalAlpha = a; g.lineWidth = w; poly(g, pts, closed); g.stroke(); });
    g.shadowBlur = 0; g.globalAlpha = .9; g.strokeStyle = '#fff3ea'; g.lineWidth = 1.2; poly(g, pts, closed); g.stroke(); g.restore(); };
  const far = P.ridge({ base: 120, depth: 92, power: 1.5, rough: 0, seed: 1 }), near = P.ridge({ base: 170, depth: 100, power: 2.2, rough: 0, seed: 1 });
  tube(circlePts(150, 128, 32, 60).concat([[182, 128]]), '#ff5c8a');
  tube(P.line(far, 30, 270, 4), '#ffb347'); tube(P.line(near, 44, 256, 4), '#ff8a3d');
  [[64, 98], [236, 98]].forEach(([x, y]) => tube([[x - 8, y], [x, y - 5], [x + 8, y]], '#ffd27a'));
  g.fillStyle = '#16100f'; [[30, far(30)], [270, far(270)], [44, near(44)], [256, near(256)]].forEach(([x, y]) => { g.fillRect(x - 3, y - 3, 6, 6); });
  g.strokeStyle = 'rgba(160,160,160,.5)'; g.lineWidth = .8; [[118, 128], [182, 128], [100, far(100)], [200, far(200)]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y + 3); g.lineTo(x, y + 9); g.stroke(); });
  g.strokeStyle = 'rgba(30,30,30,.9)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(256, near(256)); g.quadraticCurveTo(275, 270, 300, 290); g.stroke();
});

/* Scratch Card: silver foil, half scratched off with a coin, the valley underneath. */
add('scratch', (g, S) => {
  const r = mulberry(861);
  g.fillStyle = '#e24b5b'; g.fillRect(0, 0, SZ, SZ); for (let k = -300; k < 300; k += 18) { g.fillStyle = '#f2c94c'; g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 9, 0); g.lineTo(k + 309, 300); g.lineTo(k + 300, 300); g.fill(); }
  g.fillStyle = '#fbf6ea'; rr(g, 26, 26, 248, 248, 12); g.fill();
  g.save(); rr(g, 40, 40, 220, 220, 6); g.clip();
  g.fillStyle = lg(g, 0, 40, 0, 200, [[0, '#7fb6e0'], [1, '#f7d2a0']]); g.fillRect(0, 0, 300, 300); g.fillStyle = '#f0643a'; circ(g, 150, 124, 26); g.fill();
  g.fillStyle = '#6aa654'; poly(g, P.under(FAR)); g.fill(); g.fillStyle = '#2f6b3f'; poly(g, P.under(NEAR)); g.fill();
  const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S);
  o.fillStyle = lg(o, 40, 40, 260, 260, [[0, '#b9bcc2'], [.35, '#e6e8eb'], [.5, '#a9adb4'], [.7, '#dcdfe3'], [1, '#9ea2a9']]); o.fillRect(40, 40, 220, 220);
  o.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 50; y < 260; y += 22) for (let x = 50 + (y / 22 % 2) * 11; x < 260; x += 22) { o.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - PI / 2, rad = k % 2 ? 2 : 5; o.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } o.fill(); }
  o.globalCompositeOperation = 'destination-out'; o.lineCap = 'round'; o.lineJoin = 'round';
  for (let s = 0; s < 9; s++) { o.lineWidth = 14 + r() * 6; o.beginPath(); let x = 60 + r() * 30, y = 70 + s * 17 + r() * 6; o.moveTo(x, y); for (let k = 0; k < 7; k++) { x += 18 + r() * 14; y += (k % 2 ? -1 : 1) * (8 + r() * 10); o.lineTo(Math.min(250, x), y); } o.stroke(); }
  for (let i = 0; i < 160; i++) { o.globalCompositeOperation = r() < .5 ? 'destination-out' : 'source-over'; o.fillStyle = '#c4c7cc'; circ(o, 60 + r() * 190, 60 + r() * 170, .6 + r() * 1.6); o.fill(); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
  g.strokeStyle = '#e24b5b'; g.lineWidth = 2; rr(g, 40, 40, 220, 220, 6); g.stroke();
  g.save(); g.translate(236, 250); g.rotate(-.5); g.fillStyle = 'rgba(0,0,0,.25)'; circ(g, 3, 4, 20); g.fill(); g.fillStyle = lg(g, -20, -20, 20, 20, [[0, '#f0d89a'], [.5, '#c9a24a'], [1, '#a5802e']]); circ(g, 0, 0, 20); g.fill(); g.strokeStyle = '#8a6a22'; g.lineWidth = 1; circ(g, 0, 0, 16); g.stroke();
  for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 18.5, Math.sin(a) * 18.5); g.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); g.stroke(); } g.restore();
  grain(g, .06);
});

/* App Icon: a home screen. The valley as one glossy rounded-square icon with a notification dot, among blank neighbours. */
add('appicon', (g) => {
  g.fillStyle = lg(g, 0, 0, 300, 300, [[0, '#f2c7a6'], [.5, '#e7a7a0'], [1, '#9e8fc0']]); g.fillRect(0, 0, SZ, SZ);
  const icon = (x, y, s, fill, glyph) => { g.save(); g.shadowColor = 'rgba(60,30,40,.25)'; g.shadowBlur = 8; g.shadowOffsetY = 3; rr(g, x, y, s, s, s * .23); g.fillStyle = fill; g.fill(); g.restore(); if (glyph) { g.save(); rr(g, x, y, s, s, s * .23); g.clip(); glyph(x, y, s); g.restore(); } };
  const small = [['#fbf7ef', (x, y, s) => { g.fillStyle = '#e8572e'; circ(g, x + s / 2, y + s / 2, s * .22); g.fill(); }], ['#3a3f58', (x, y, s) => { g.strokeStyle = '#f2c94c'; g.lineWidth = 3; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .25, -PI / 2, PI); g.stroke(); }], ['#5aa04a', (x, y, s) => { g.fillStyle = '#fff'; g.fillRect(x + s * .3, y + s * .3, s * .4, s * .4); }],
    ['#f2c94c', (x, y, s) => { g.strokeStyle = '#3a3f58'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 20; k++) g.lineTo(x + s * .2 + k * s * .03, y + s / 2 + Math.sin(k * .6) * s * .1); g.stroke(); }], ['#2f6fb3', (x, y, s) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x + s * .3, y + s * .7); g.lineTo(x + s / 2, y + s * .3); g.lineTo(x + s * .7, y + s * .7); g.fill(); }], ['#fbf7ef', (x, y, s) => { g.fillStyle = '#5aa04a'; for (let k = 0; k < 3; k++) g.fillRect(x + s * (.25 + k * .18), y + s * (.6 - k * .12), s * .12, s * (.15 + k * .12)); }],
    ['#e8572e', (x, y, s) => { g.strokeStyle = '#fff'; g.lineWidth = 3; circ(g, x + s / 2, y + s / 2, s * .2); g.stroke(); }], ['#9e8fc0', (x, y, s) => { g.fillStyle = '#fff'; circ(g, x + s * .4, y + s / 2, s * .12); g.fill(); circ(g, x + s * .6, y + s / 2, s * .12); g.fill(); }]];
  let k = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if (i > 0 && i < 3 && j > 0 && j < 3) continue; const [f, gl] = small[k++ % small.length]; icon(22 + i * 68, 22 + j * 68, 52, f, gl); }
  icon(90, 90, 120, '#000', (x, y, s) => { g.fillStyle = lg(g, 0, y, 0, y + s, [[0, '#6fa8dc'], [.55, '#f7c59f'], [1, '#f08a5d']]); g.fillRect(x, y, s, s); g.fillStyle = '#fff4d6'; circ(g, x + s / 2, y + s * .48, s * .16); g.fill();
    const f1 = xx => y + s * (.45 + .3 * Math.max(0, 1 - Math.abs(xx - x - s / 2) / (s / 2)) ** 1.1), f2 = xx => y + s * (.62 + .36 * Math.max(0, 1 - Math.abs(xx - x - s / 2) / (s / 2)) ** 1.6);
    g.fillStyle = '#4f9a5a'; poly(g, [...Array.from({ length: 41 }, (_, q) => [x + q * s / 40, f1(x + q * s / 40)]), [x + s, y + s], [x, y + s]]); g.fill();
    g.fillStyle = '#245c3a'; poly(g, [...Array.from({ length: 41 }, (_, q) => [x + q * s / 40, f2(x + q * s / 40)]), [x + s, y + s], [x, y + s]]); g.fill();
    g.fillStyle = lg(g, 0, y, 0, y + s * .5, [[0, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(x, y, s, s * .5); });
  g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 3; g.fillStyle = '#ff3b30'; circ(g, 204, 96, 13); g.fill(); g.restore(); g.fillStyle = '#fff'; g.fillRect(202.6, 89, 2.8, 14);
});

/* Desktop Window: a 90s paint program. Bevelled grey window, gradient title bar, tool palette, a pixel valley being drawn. */
add('desktop', (g) => {
  g.fillStyle = '#2f8a87'; g.fillRect(0, 0, SZ, SZ);
  const bevel = (x, y, w, h, inset) => { g.fillStyle = '#c3c3c3'; g.fillRect(x, y, w, h); g.fillStyle = inset ? '#808080' : '#fff'; g.fillRect(x, y, w, 1.5); g.fillRect(x, y, 1.5, h); g.fillStyle = inset ? '#fff' : '#404040'; g.fillRect(x, y + h - 1.5, w, 1.5); g.fillRect(x + w - 1.5, y, 1.5, h); };
  bevel(18, 26, 266, 252); g.fillStyle = lg(g, 22, 0, 280, 0, [[0, '#0a1f7a'], [1, '#4f7ad0']]); g.fillRect(22, 30, 258, 16);
  [0, 1, 2].forEach(k => { bevel(232 + k * 15, 32, 13, 12); }); g.fillStyle = '#000'; g.fillRect(235, 40, 6, 1.6); g.fillRect(250, 34.5, 7, 6); g.fillStyle = '#c3c3c3'; g.fillRect(251.5, 36.5, 4, 3); g.strokeStyle = '#000'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(266, 35); g.lineTo(273, 41); g.moveTo(273, 35); g.lineTo(266, 41); g.stroke();
  g.fillStyle = '#fff'; g.fillRect(28, 34, 9, 9); g.fillStyle = '#f0643a'; g.fillRect(30, 36, 5, 5);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 2; i++) { bevel(24 + i * 15, 52 + j * 15, 14, 14, i === 0 && j === 2); g.fillStyle = '#222'; g.fillRect(29 + i * 15, 57 + j * 15, 4, 4); }
  const W = 54, img = pixels(W, (x, y) => { const X = x / W * 300, Y = y / W * 300; if (X > 210 && Y > 150) return [255, 255, 255]; if (Math.hypot(X - 150, Y - 112) < 26) return [247, 196, 58]; if (Y > NEAR(X)) return [46, 112, 64]; if (Y > FAR(X)) return [96, 170, 84]; return Y < 100 ? [90, 150, 220] : [160, 200, 236]; });
  g.fillStyle = '#808080'; g.fillRect(56, 52, 222, 186); g.imageSmoothingEnabled = false; g.drawImage(img, 60, 56, 214, 178); g.imageSmoothingEnabled = true;
  const pal = ['#000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#fff', '#c0c0c0', '#f00', '#ff0', '#0f0', '#0ff', '#00f', '#f0f'];
  bevel(24, 244, 254, 28, true); g.fillStyle = '#000'; g.fillRect(30, 249, 18, 18); g.fillStyle = '#5aa04a'; g.fillRect(34, 253, 10, 10);
  pal.forEach((c, i) => { const x = 56 + (i % 8) * 13, y = 248 + Math.floor(i / 8) * 10; g.fillStyle = c; g.fillRect(x, y, 11, 9); g.strokeStyle = '#808080'; g.lineWidth = .8; g.strokeRect(x, y, 11, 9); });
  g.save(); g.translate(210, 176); g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 17); g.lineTo(4, 13); g.lineTo(7, 20); g.lineTo(10, 19); g.lineTo(7, 12); g.lineTo(12, 12); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1.4, 3); g.lineTo(1.4, 13.5); g.lineTo(4.3, 10.6); g.lineTo(7.2, 17.5); g.lineTo(8.3, 17); g.lineTo(5.4, 10.4); g.lineTo(9, 10.4); g.closePath(); g.fill(); g.restore();
});

/* Till Receipt: thermal paper. The valley printed in grainy grey dots above rows of line items, torn off at the bottom. */
add('receipt', (g, S) => {
  const r = mulberry(881); g.fillStyle = '#2f3a45'; g.fillRect(0, 0, SZ, SZ);
  const edge = []; edge.push([72, 10]); edge.push([228, 10]); for (let y = 10; y <= 284; y += 6) edge.push([228 + Math.sin(y * .3) * .6, y]); for (let x = 228; x >= 72; x -= 5) edge.push([x, 288 + ((x / 5) % 2 ? 4 : 0)]); for (let y = 284; y >= 10; y -= 6) edge.push([72, y]);
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetX = 3; g.shadowOffsetY = 4; g.fillStyle = '#f7f5ef'; poly(g, edge); g.fill(); g.restore();
  g.fillStyle = lg(g, 72, 0, 228, 0, [[0, 'rgba(0,0,0,.05)'], [.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.07)']]); poly(g, edge); g.fill();
  const ink = a => `rgba(40,40,46,${a})`;
  g.fillStyle = ink(.85); g.fillRect(118, 22, 64, 5); g.fillRect(104, 32, 92, 2.4); g.fillStyle = ink(.5); g.fillRect(126, 38, 48, 2);
  g.setLineDash([2, 2]); g.strokeStyle = ink(.6); g.lineWidth = 1; g.beginPath(); g.moveTo(82, 48); g.lineTo(218, 48); g.stroke(); g.setLineDash([]);
  const far = P.ridge({ base: 40, depth: 30, power: 1.1, rough: 4, seed: 883 }), near = P.ridge({ base: 62, depth: 42, power: 1.6, rough: 3, seed: 885 });
  P.grainFill(g, S, rectPts(84, 56, 216, 150), '#2a2a30', (x, y) => { const X = (x - 84) / 132 * 300, Y = y - 56; if (Math.hypot(X - 150, Y * 2.27 - 80) < 46) return .04; if (Y > near(X)) return .8; if (Y > far(X)) return .45; return .1 + Y / 500; }, 887);
  g.fillStyle = 'rgba(247,245,239,.5)'; g.fillRect(140, 56, 10, 94);
  g.setLineDash([2, 2]); g.beginPath(); g.moveTo(82, 160); g.lineTo(218, 160); g.stroke(); g.setLineDash([]);
  for (let k = 0; k < 5; k++) { const y = 170 + k * 11; g.fillStyle = ink(.75); g.fillRect(84, y, 30 + r() * 40, 3.2); g.fillRect(196 - 4, y, 20, 3.2); for (let d = 0; d < 3; d++) { g.fillStyle = ink(.35); g.fillRect(170 + d * 6 - 12, y + 1, 1.5, 1.5); } }
  g.setLineDash([2, 2]); g.beginPath(); g.moveTo(82, 228); g.lineTo(218, 228); g.stroke(); g.setLineDash([]);
  g.fillStyle = ink(.9); g.fillRect(84, 234, 40, 5); g.fillRect(176, 234, 36, 5);
  let x = 104; while (x < 196) { const w = [1, 1, 2, 3][Math.floor(r() * 4)]; g.fillStyle = ink(.85); g.fillRect(x, 250, w, 22); x += w + [1, 2, 1, 3][Math.floor(r() * 4)]; }
  grain(g, .06);
});

/* Matchbox Label: a cheap lithograph. Three flat inks slightly off register, a rayed sun, a double border, the striker on both sides. */
add('matchbox', (g) => {
  const r = mulberry(891); g.fillStyle = '#e9dcc2'; g.fillRect(0, 0, SZ, SZ);
  [[0, 22], [278, 22]].forEach(([x, w]) => { g.fillStyle = '#6b3b2a'; g.fillRect(x, 0, w, 300); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${20 + r() * 40},10,5,${(r() * .5).toFixed(2)})`; g.fillRect(x + r() * w, r() * 300, 1.5, 1.5); } });
  g.fillStyle = '#f1e4c6'; g.fillRect(30, 18, 240, 264);
  const off = (dx, dy, fn) => { g.save(); g.translate(dx, dy); fn(); g.restore(); };
  off(1.5, -1, () => { g.fillStyle = '#d93b2b'; for (let k = 0; k < 24; k++) { if (k % 2) continue; const a0 = k / 24 * TAU, a1 = (k + 1) / 24 * TAU; g.beginPath(); g.moveTo(150, 132); g.arc(150, 132, 160, a0, a1); g.closePath(); g.fill(); } });
  g.save(); g.beginPath(); g.rect(30, 18, 240, 264); g.clip(); g.restore();
  g.fillStyle = '#f1e4c6'; g.fillRect(0, 0, 30, 300); g.fillRect(270, 0, 30, 300); g.fillRect(0, 0, 300, 18); g.fillRect(0, 282, 300, 18);
  [[0, 22], [278, 22]].forEach(([x, w]) => { g.fillStyle = '#6b3b2a'; g.fillRect(x, 0, w, 300); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${20 + r() * 40},10,5,${(r() * .5).toFixed(2)})`; g.fillRect(x + r() * w, r() * 300, 1.5, 1.5); } });
  g.fillStyle = '#f2b632'; circ(g, 150, 132, 34); g.fill(); off(-1, 1, () => { g.strokeStyle = '#1f2a44'; g.lineWidth = 2; circ(g, 150, 132, 34); g.stroke(); });
  const far = P.ridge({ base: 150, depth: 56, power: 1.1, rough: 0, seed: 1 }), near = P.ridge({ base: 196, depth: 74, power: 1.6, rough: 0, seed: 1 });
  g.save(); g.beginPath(); g.rect(30, 18, 240, 264); g.clip();
  g.fillStyle = '#2f7a5a'; poly(g, P.under(far)); g.fill(); g.fillStyle = '#1f2a44'; poly(g, P.under(near)); g.fill();
  off(-1.5, 1, () => { g.strokeStyle = '#f1e4c6'; g.lineWidth = 2; strokeLine(g, P.line(far)); });
  g.fillStyle = '#d93b2b'; for (let x = 60; x < 250; x += 22) { if (Math.abs(x - 150) < 14) continue; const y = near(x) + 22; g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x - 5, y + 2); g.lineTo(x + 5, y + 2); g.fill(); }
  g.restore();
  g.strokeStyle = '#1f2a44'; g.lineWidth = 3; g.strokeRect(38, 26, 224, 248); g.lineWidth = 1; g.strokeRect(44, 32, 212, 236);
  g.fillStyle = '#1f2a44'; [[38, 26], [262, 26], [38, 274], [262, 274]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.rotate(PI / 4); g.fillRect(-5, -5, 10, 10); g.restore(); });
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(241,228,198,${(r() * .5).toFixed(2)})`; g.fillRect(30 + r() * 240, 18 + r() * 264, 1 + r() * 2, 1); }
  grain(g, .14);
});

/* Holo Sticker: a die-cut sticker in rainbow foil, the valley pressed into it, one corner peeling. */
add('holo', (g) => {
  const r = mulberry(901); g.fillStyle = '#ece8f0'; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = 'rgba(120,110,140,.15)'; g.lineWidth = 1; for (let y = 10; y < 300; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(300, y); g.stroke(); }
  const shape = () => { g.beginPath(); g.moveTo(150, 30); g.bezierCurveTo(240, 30, 272, 90, 272, 150); g.lineTo(272, 232); g.quadraticCurveTo(272, 268, 236, 268); g.lineTo(64, 268); g.quadraticCurveTo(28, 268, 28, 232); g.lineTo(28, 150); g.bezierCurveTo(28, 90, 60, 30, 150, 30); };
  g.save(); g.shadowColor = 'rgba(60,40,90,.3)'; g.shadowBlur = 8; g.shadowOffsetY = 3; shape(); g.fillStyle = '#fff'; g.fill(); g.restore();
  g.save(); g.translate(150, 150); g.scale(.92, .92); g.translate(-150, -150); shape(); g.clip();
  const foil = (shift, a) => { const cg = g.createConicGradient(shift, 150, 170); ['#ffd1e8', '#c9f0ff', '#d9ffd1', '#fff4c2', '#ffd6c2', '#e3d1ff', '#ffd1e8'].forEach((c, i) => cg.addColorStop(i / 6, c)); g.globalAlpha = a; g.fillStyle = cg; g.fillRect(0, 0, 300, 300); g.globalAlpha = 1; };
  foil(0, 1); P.clip(g, circlePts(150, 128, 30, 60), () => foil(2.2, 1)); P.clip(g, P.under(FAR), () => foil(1.2, 1)); P.clip(g, P.under(NEAR), () => foil(3.6, 1));
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.6; circ(g, 150, 128, 30); g.stroke(); strokeLine(g, P.line(FAR)); strokeLine(g, P.line(NEAR));
  g.strokeStyle = 'rgba(120,100,160,.35)'; g.lineWidth = 1; g.save(); g.translate(1, 1.2); circ(g, 150, 128, 30); g.stroke(); strokeLine(g, P.line(FAR)); strokeLine(g, P.line(NEAR)); g.restore();
  g.globalCompositeOperation = 'soft-light'; for (let k = 0; k < 8; k++) { g.fillStyle = `rgba(255,255,255,${(.25 + r() * .2).toFixed(2)})`; const x = -100 + k * 60; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, 0); g.lineTo(x + 118, 300); g.lineTo(x + 100, 300); g.fill(); } g.globalCompositeOperation = 'source-over';
  const star = (x, y, s) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fill(); };
  [[90, 70, 7], [214, 84, 5], [70, 120, 4], [236, 128, 6], [120, 92, 3]].forEach(a => star(...a));
  g.restore();
  g.save(); g.beginPath(); g.moveTo(236, 268); g.lineTo(272, 268); g.lineTo(272, 222); g.closePath(); g.fillStyle = '#ece8f0'; g.fill(); g.fillStyle = 'rgba(60,40,90,.18)'; g.beginPath(); g.moveTo(272, 222); g.lineTo(236, 268); g.lineTo(244, 264); g.fill();
  g.fillStyle = lg(g, 236, 222, 272, 268, [[0, '#ffffff'], [1, '#d8d2e4']]); g.beginPath(); g.moveTo(272, 222); g.lineTo(236, 268); g.lineTo(240, 230); g.closePath(); g.fill(); g.restore();
});

/* Shipping Box: corrugated cardboard, the valley as a rubber stamp in one ink, handling marks, a strip of brown tape. */
add('cardboard', (g, S) => {
  const r = mulberry(911); g.fillStyle = '#c79a62'; g.fillRect(0, 0, SZ, SZ);
  for (let x = 0; x < 300; x += 5) { g.fillStyle = 'rgba(120,80,40,.10)'; g.fillRect(x, 0, 2.5, 300); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,60,30' : '230,200,150'},${(r() * .12).toFixed(3)})`; g.fillRect(r() * 300, r() * 300, 1 + r() * 4, 1); }
  g.fillStyle = 'rgba(150,110,60,.5)'; g.fillRect(0, 279, 300, 1.2);
  const stampInk = '#2b3f6b';
  const stamp = (fn) => { const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S); fn(o); o.globalCompositeOperation = 'destination-out'; const rr2 = mulberry(913); for (let i = 0; i < 2600; i++) { o.fillStyle = `rgba(0,0,0,${(rr2() * .8).toFixed(2)})`; o.fillRect(rr2() * 300, rr2() * 300, 1 + rr2() * 2.4, 1 + rr2() * 1.5); } g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .85; g.globalCompositeOperation = 'multiply'; g.drawImage(c, 0, 0); g.restore(); };
  stamp(o => { o.translate(150, 178); o.rotate(-.04); o.translate(-150, -192); o.strokeStyle = stampInk; o.fillStyle = stampInk; o.lineWidth = 4; o.beginPath(); o.roundRect(70, 96, 160, 160, 18); o.stroke(); o.lineWidth = 1.5; o.beginPath(); o.roundRect(78, 104, 144, 144, 12); o.stroke();
    circ(o, 150, 150, 20); o.fill(); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; o.lineWidth = 3; o.beginPath(); o.moveTo(150 + Math.cos(a) * 25, 150 + Math.sin(a) * 25); o.lineTo(150 + Math.cos(a) * 33, 150 + Math.sin(a) * 33); o.stroke(); }
    o.beginPath(); o.moveTo(86, 170); o.lineTo(150, 226); o.lineTo(214, 170); o.lineTo(214, 240); o.lineTo(86, 240); o.closePath(); o.fill(); o.globalCompositeOperation = 'destination-out'; o.lineWidth = 3; o.beginPath(); o.moveTo(86, 196); o.lineTo(150, 240); o.lineTo(214, 196); o.stroke(); o.globalCompositeOperation = 'source-over'; });
  stamp(o => { o.fillStyle = '#b8342a'; o.strokeStyle = '#b8342a'; o.lineWidth = 2.6; o.save(); o.translate(236, 46); o.rotate(.06);
    o.beginPath(); o.moveTo(-14, 10); o.lineTo(-14, -6); o.moveTo(-20, -2); o.lineTo(-14, -12); o.lineTo(-8, -2); o.moveTo(2, 10); o.lineTo(2, -6); o.moveTo(-4, -2); o.lineTo(2, -12); o.lineTo(8, -2); o.stroke(); o.strokeRect(-26, -18, 40, 34); o.restore();
    o.save(); o.translate(56, 46); o.rotate(-.05); o.beginPath(); o.moveTo(-10, -12); o.lineTo(10, -12); o.lineTo(6, 2); o.quadraticCurveTo(0, 6, -6, 2); o.closePath(); o.stroke(); o.beginPath(); o.moveTo(0, 4); o.lineTo(0, 12); o.moveTo(-6, 12); o.lineTo(6, 12); o.stroke(); o.strokeRect(-18, -18, 36, 36); o.restore(); });
  g.save(); g.translate(0, 0); g.fillStyle = 'rgba(160,110,50,.82)'; g.fillRect(-10, 264, 320, 30); g.fillStyle = 'rgba(255,240,210,.18)'; g.fillRect(-10, 268, 320, 5); g.strokeStyle = 'rgba(120,80,30,.35)'; g.lineWidth = .6; for (let x = 0; x < 300; x += 7) { g.beginPath(); g.moveTo(x, 264); g.lineTo(x + 3, 294); g.stroke(); } g.restore();
  grain(g, .1);
});
})();
