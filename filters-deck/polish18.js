/* Round ten, 3 Dec: a games section. Seven ways a game console would draw the valley: 8-bit tiles, 16-bit parallax,
   a four-grey handheld, a vector monitor, early 3D polygons, isometric blocks and a text-mode roguelike. */
(() => {
const { SZ, mulberry, clamp } = FC.H;
const P = window.FCP, vn2 = P.vn2, PI = Math.PI, TAU = PI * 2;
const C = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bayer = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + .5) / 16;
// a small square pixel buffer, blown up without smoothing
const PB = n => { const a = new Uint8ClampedArray(n * n * 4).fill(255); const o = { n, a,
  px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= n || y >= n) return; const i = (y * n + x) * 4; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; },
  rect(x, y, w, h, c) { for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) o.px(xx, yy, c); },
  disc(cx, cy, r, c) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) o.px(x, y, c); },
  bmp(rows, x, y, pal) { rows.forEach((row, j) => [...row].forEach((ch, i) => { if (pal[ch]) o.px(x + i, y + j, pal[ch]); })); },
  to(g) { const cv = document.createElement('canvas'); cv.width = cv.height = n; cv.getContext('2d').putImageData(new ImageData(a, n, n), 0, 0); g.imageSmoothingEnabled = false; g.drawImage(cv, 0, 0, SZ, SZ); g.imageSmoothingEnabled = true; } }; return o; };
const F35 = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001010010', 8: '111101111101111', 9: '111101111001111',
  S: '111100111001111', K: '101101110101101', Y: '101101010010010', V: '101101101101010', A: '010101111101101', L: '100100100100111', E: '111100110100111' };
const text35 = (put, s, x, y) => [...s].forEach((ch, k) => { const f = F35[ch]; if (f) for (let i = 0; i < 15; i++) if (f[i] === '1') put(x + k * 4 + i % 3, y + (i / 3 | 0)); });
const add = id => FC.CARDS.push({ id, draw: null }) && FC.CARDS[FC.CARDS.length - 1];

/* ---------- 8-Bit: 72 x 72 pixels, a dozen flat colours, black outlines, stepped hills and a brick floor. ---------- */
add('bit8').draw = (g) => {
  const N = 72, b = PB(N), K = C('#000000'), SKY = C('#6b8cff'), W = C('#fcfcfc');
  b.rect(0, 0, N, N, SKY);
  const outline = (mask, fill, edge = K) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (!mask(x, y)) continue; const e = !mask(x - 1, y) || !mask(x + 1, y) || !mask(x, y - 1) || !mask(x, y + 1); b.px(x, y, e ? edge : fill(x, y)); } };
  // clouds
  const cloud = (cx, cy, s) => outline((x, y) => y <= cy + 2 && [[-5, 1, 3], [0, -1, 4.2], [5, 1, 3]].some(([dx, dy, r]) => (x - cx - dx * s) ** 2 + (y - cy - dy) ** 2 <= (r * s) ** 2), (x, y) => y >= cy + 1 ? C('#bcd8fc') : W);
  cloud(15, 19, 1); cloud(56, 14, 1.15);
  // sun
  b.disc(36, 38, 10.4, K); b.disc(36, 38, 9.3, C('#f8b800')); b.disc(33, 35, 3.2, C('#fce4a0')); b.disc(32.5, 34.5, 1.3, W);
  // far hills, stepped
  const crest = x => { const xs = Math.floor(x / 3) * 3 + 1; return Math.round((.665 - .40 * Math.pow(Math.abs(xs / N - .5) * 2, .85)) * N / 2) * 2; };
  outline((x, y) => x >= 0 && x < N && y >= crest(x) && y < N, (x, y) => (x + y * 3) % 7 === 0 && y - crest(x) > 2 ? C('#b8f818') : C('#58d854'));
  // near hills: two round shoulders
  const near = x => 63 - Math.round(Math.max(13 * Math.sqrt(Math.max(0, 1 - ((x - 8) / 23) ** 2)), 15 * Math.sqrt(Math.max(0, 1 - ((x - 66) / 21) ** 2))));
  outline((x, y) => x >= 0 && x < N && y >= near(x) && y < 63 && near(x) < 62, (x, y) => (x * 2 + y) % 5 === 0 && y - near(x) > 2 ? C('#58d854') : C('#00a800'));
  // floor: grass lip and bricks
  b.rect(0, 62, N, 1, K); b.rect(0, 63, N, 1, C('#58d854')); b.rect(0, 64, N, 1, K);
  for (let y = 65; y < N; y++) for (let x = 0; x < N; x++) { const r = (y - 65) >> 2, yy = (y - 65) & 3, xx = (x + (r & 1) * 4) & 7; b.px(x, y, yy === 3 || xx === 7 ? K : yy === 0 ? C('#fca044') : C('#c84c0c')); }
  // hero
  b.bmp(['.rrrr.', 'rrrrrr', '.ssks.', '.ssss.', 'bbbbbb', 'sbbbbs', '.bbbb.', '.k..k.'], 33, 54, { r: C('#f83800'), s: C('#fca044'), k: K, b: C('#0058f8') });
  // score and hearts
  const H = ['.kk.kk.', 'krrkrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'];
  [3, 11, 19].forEach((x, i) => b.bmp(H, x, 3, { k: K, r: i < 2 ? C('#f83800') : SKY }));
  text35((x, y) => b.px(x, y, W), '004200', N - 27, 4);
  b.to(g);
};

/* ---------- 16-Bit: 180 x 180, a dithered sunset, four layers of parallax mountains with rim light, pines in front. ---------- */
add('bit16').draw = (g) => {
  const N = 180, b = PB(N), n = vn2(8101), r = mulberry(8102);
  const SK = ['#1b1642', '#2a1c5a', '#44236e', '#6a2c7c', '#96397f', '#c44d78', '#e56a6a', '#f58d5c', '#fbb35e', '#fdd67c', '#feeaa6'].map(C);
  const dth = (x, y, f) => bayer(x, y) < clamp((f - .3) / .4, 0, 1);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const f = clamp(y / 138, 0, .999) * (SK.length - 1), k = f | 0; b.px(x, y, SK[Math.min(SK.length - 1, k + (dth(x, y, f - k) ? 1 : 0))]); }
  for (let i = 0; i < 46; i++) { const x = r() * N | 0, y = r() * 52 | 0; b.px(x, y, C(r() < .3 ? '#ffffff' : '#c9b6ea')); if (r() < .12) { b.px(x - 1, y, C('#8f78c8')); b.px(x + 1, y, C('#8f78c8')); b.px(x, y - 1, C('#8f78c8')); b.px(x, y + 1, C('#8f78c8')); } }
  // sun
  const SU = ['#fff8d6', '#ffe894', '#ffcb62'].map(C);
  for (let y = 70; y < 140; y++) for (let x = 55; x < 125; x++) { const d = Math.hypot(x - 90, y - 106); if (d > 31) continue; const f = d < 20 ? 0 : d < 27 ? (d - 20) / 7 : 1 + (d - 27) / 4; const k = Math.min(2, (f | 0) + (dth(x, y, f - (f | 0)) ? 1 : 0)); b.px(x, y, SU[k]); }
  // streak clouds
  [[40, 58, 34, 3, '#c9608a', '#8a3c84'], [132, 44, 26, 2.4, '#a8468a', '#6a2c7c'], [112, 86, 40, 3.4, '#ffb48c', '#e0707a'], [54, 96, 24, 2.4, '#ffc49a', '#ea8478'], [150, 70, 22, 2, '#e8727a', '#b04a84']].forEach(([cx, cy, L, T, a, c]) => {
    for (let x = cx - L; x <= cx + L; x++) { const h = Math.round(T * Math.sqrt(1 - ((x - cx) / L) ** 2) + n(x * .2, cy) * 1.4 - .4); for (let y = cy - h; y <= cy + (h >> 1); y++) b.px(x, y, C(y < cy ? a : c)); } });
  // mountains
  const LAY = [[128, 64, .5, '#b56a9c', '#8c4c8c', 0], [141, 52, .46, '#7c4088', '#5b2f74', 1], [153, 46, .55, '#482a66', '#33204f', 2], [168, 38, .5, '#21173c', '#150f28', 3]];
  LAY.forEach(([notch, A, c, li, dk, k]) => { const L = C(li), D = C(dk), RIM = C(k === 0 ? '#ffd6a0' : k === 1 ? '#f39a7c' : '#b05a8c');
    const crest = x => { const u = Math.abs(x / N - c) * 2; return Math.round(notch - A * Math.pow(u, .9) + (n(x * .07 + k * 31, k * 7) - .5) * 26 * Math.min(1, u * 1.6) + (n(x * .3, k * 3 + 50) - .5) * 5 * Math.min(1, u * 3)); };
    for (let x = 0; x < N; x++) { const c0 = crest(x), lit = (x / N < c) === (crest(x + 2) > crest(x - 2)); for (let y = c0; y < N; y++) { const d = y - c0, s = n(x * .055 + k * 17 + d * .03, d * .07 + k * 5) + (lit ? .1 : -.08);
      b.px(x, y, k < 3 && d < 2 && Math.abs(x / N - .5) < .36 - k * .05 ? RIM : Math.abs(s - .5) < .05 ? (bayer(x, y) < .5 ? L : D) : s > .5 ? L : D); } } });
  // pines
  const INK = C('#0b0918');
  const pine = (x0, H, Wd) => { const top = N - H; for (let y = top; y < N; y++) { const t = (y - top) / H, tier = ((y - top) % 9) / 9, hw = Math.round(1 + tier * Wd * (.35 + .65 * t)); b.rect(x0 - hw, y, hw * 2 + 1, 1, INK); } };
  [[8, 66, 11], [22, 50, 9], [35, 58, 10], [49, 34, 7], [60, 22, 5], [172, 70, 12], [158, 52, 9], [144, 60, 10], [131, 36, 7], [120, 20, 5]].forEach(a => pine(...a));
  for (let x = 0; x < N; x++) b.rect(x, N - 3 - (n(x * .5, 9) * 4 | 0), 1, 8, INK);
  b.to(g);
};

/* ---------- Handheld: 60 x 60 dots, four greens, a visible dot grid and a dialogue box. ---------- */
add('handheld').draw = (g) => {
  const N = 60, L = new Uint8Array(N * N).fill(3), G = ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'];
  const put = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) L[y * N + x] = v; };
  for (let y = 0; y < 12; y++) for (let x = 0; x < N; x++) if (bayer(x, y) < (1 - y / 12) * .6) put(x, y, 2);
  for (let y = 12; y < 44; y++) for (let x = 14; x < 46; x++) { const d = Math.hypot(x - 29.5, y - 28.5); if (d <= 10) put(x, y, d > 8.8 ? 0 : 3); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + .26; for (let q = 12.5; q < 15.5; q += .5) put(Math.round(29.5 + Math.cos(a) * q), Math.round(28.5 + Math.sin(a) * q), 0); }
  const hill = (crest, fill) => { for (let x = 0; x < N; x++) { const c = crest(x); for (let y = c; y < N; y++) put(x, y, y === c || crest(x - 1) > y || crest(x + 1) > y ? 0 : fill(x, y, y - c)); } };
  hill(x => Math.round(38 - 25 * Math.pow(Math.abs((x + .5) / N - .5) * 2, .9)), (x, y, d) => d < 3 ? 2 : (x + y) % 2 ? 1 : 2);
  hill(x => 60 - Math.round(Math.max(22 * Math.sqrt(Math.max(0, 1 - ((x + 2) / 22) ** 2)), 25 * Math.sqrt(Math.max(0, 1 - ((x - 62) / 20) ** 2)))), (x, y, d) => d > 3 && (x + y * 2) % 4 === 0 ? 0 : 1);
  // dialogue box
  for (let y = 45; y < 58; y++) for (let x = 2; x < 58; x++) { const ex = x === 2 || x === 57, ey = y === 45 || y === 57; if (ex && ey) continue; put(x, y, ex || ey || ((x === 3 || x === 56) && (y === 46 || y === 56)) ? 0 : 3); }
  text35((x, y) => put(x, y, 0), 'SKY VALLEY', 7, 49);
  [[50, 53], [51, 53], [52, 53], [53, 53], [54, 53], [51, 54], [52, 54], [53, 54], [52, 55]].forEach(([x, y]) => put(x, y, 0));
  g.fillStyle = '#a3c312'; g.fillRect(0, 0, SZ, SZ);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = G[L[y * N + x]]; g.fillRect(x * 5 + .3, y * 5 + .3, 4.4, 4.4); }
};

/* shared: a valley as a height field seen from its mouth */
const field = (seed, rough) => { const n = vn2(seed); return (x, z) => Math.max(0, Math.abs(x) - .09) * .62 * (.28 + .72 * z) + (n(x * 2.3 + 9, z * 4) - .5) * rough * Math.min(1, Math.abs(x) * 1.6) * (.4 + .6 * z); };
const proj = (x, h, z, s = 1) => { const d = .6 + z * 1.6; return [(150 + x * 170 / d) * s, (150 + (.45 - h) * 150 / d) * s]; };

/* ---------- Vector Arcade: a black tube and one beam. Nothing is filled, the valley is a mesh of glowing lines. ---------- */
add('vector').draw = (g) => {
  const r = mulberry(8301), h = field(8302, .34), NX = 26, NZ = 9, GR = '#4dff8a', AM = '#ffb84a';
  g.fillStyle = '#030605'; g.fillRect(0, 0, SZ, SZ); g.lineJoin = g.lineCap = 'round';
  const beam = (pts, col, w = 1, close = false) => { g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 7; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); g.stroke(); g.shadowBlur = 0; g.globalAlpha = .55; g.strokeStyle = '#ffffff'; g.lineWidth = w * .35; g.stroke(); g.globalAlpha = 1; };
  for (let i = 0; i < 40; i++) { g.fillStyle = '#cfeee0'; g.globalAlpha = .4 + r() * .6; g.fillRect(r() * SZ, r() * 120, 1, 1); } g.globalAlpha = 1;
  // sun: two polygons and spokes
  const ring = (R, k, a0 = 0) => Array.from({ length: k }, (_, i) => [150 + Math.cos(a0 + i / k * TAU) * R, 152 + Math.sin(a0 + i / k * TAU) * R]);
  beam(ring(36, 16), AM, 1.2, true); beam(ring(22, 8, PI / 8), AM, 1, true);
  ring(36, 16).forEach((p, i) => { if (i % 2 === 0) beam([ring(22, 8, PI / 8)[i / 2], p], AM, .8); });
  // mesh, far rows first; each quad is blanked so the hill hides what is behind it
  const V = (i, j) => { const x = -2.1 + i / NX * 4.2, z = 1 - j / NZ; return proj(x, h(x, z), z); };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
    g.fillStyle = '#030605'; g.beginPath(); q.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
    beam([q[3], q[0], q[1]], GR, .8); if (j === NZ - 1) beam([q[2], q[3]], GR, .8); if (i === NX - 1) beam([q[1], q[2]], GR, .8); }
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const [x, y] = V(i, j); g.fillStyle = '#eafff0'; g.globalAlpha = .8; g.fillRect(x - .6, y - .6, 1.2, 1.2); } g.globalAlpha = 1;
  // score in strokes, three ships
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 4: 'fgbc', 7: 'abc' }, sg = { a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
  [...'0042'].forEach((ch, k) => [...SEG[ch]].forEach(s => { const [x0, y0, x1, y1] = sg[s]; beam([[16 + k * 12 + x0 * 7, 16 + y0 * 7], [16 + k * 12 + x1 * 7, 16 + y1 * 7]], GR, .9); }));
  [0, 1, 2].forEach(k => beam([[262 + k * 12, 30], [266 + k * 12, 16], [270 + k * 12, 30], [266 + k * 12, 26]], GR, .9, true));
};

/* ---------- Low Poly: early 3D. A few hundred flat triangles, no textures, 15-bit colour dithered on a 180-line screen. ---------- */
add('lowpoly').draw = (g) => {
  const N = 180, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), r = mulberry(8401), h = field(8402, .42), NX = 22, NZ = 12, s = N / 300;
  [['#3b4fa0', 0], ['#5f74c0', 34], ['#8f9fd8', 62], ['#c9c2e0', 86], ['#f3cfb8', 104]].forEach(([col, y]) => { c.fillStyle = col; c.fillRect(0, y, N, N); });
  const ngon = (cx, cy, R, k, col, a0 = 0) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < k; i++) c.lineTo(cx + Math.cos(a0 + i / k * TAU) * R, cy + Math.sin(a0 + i / k * TAU) * R); c.fill(); };
  ngon(90, 94, 23, 8, '#fff3c4', PI / 8); ngon(90, 94, 16, 8, '#ffffff', PI / 8);
  [[38, 40, 17, 5], [58, 44, 12, 4], [140, 30, 15, 4.5], [124, 33, 9, 3.5]].forEach(([x, y, w, hh]) => { c.fillStyle = '#f4f1fa'; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x - w * .5, y - hh); c.lineTo(x + w * .4, y - hh * 1.2); c.lineTo(x + w, y); c.lineTo(x + w * .5, y + hh * .6); c.lineTo(x - w * .6, y + hh * .5); c.fill(); });
  const pts = []; for (let j = 0; j <= NZ; j++) { pts.push([]); for (let i = 0; i <= NX; i++) { const edge = i === 0 || i === NX || j === 0 || j === NZ, x = -2.2 + (i + (edge ? 0 : (r() - .5) * .6)) / NX * 4.4, z = clamp(1 - (j + (edge ? 0 : (r() - .5) * .6)) / NZ * 1.3, -.3, 1), y = Math.abs(x) < .12 ? 0 : h(x, z); pts[j].push([x, y, z]); } }
  const Lx = -.5, Ly = .78, Lz = -.38;
  const tri = (A, B, Cc) => { const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [Cc[0] - A[0], Cc[1] - A[1], Cc[2] - A[2]]; let nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0]; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; } const l = Math.hypot(nx, ny, nz) || 1;
    const sh = clamp(.5 + .62 * (nx * Lx + ny * Ly + nz * Lz) / l + (r() - .5) * .06, .34, 1.12), hm = (A[1] + B[1] + Cc[1]) / 3, xm = Math.abs(A[0] + B[0] + Cc[0]) / 3;
    const base = xm < .12 ? [86, 150, 214] : hm > .78 ? [244, 244, 250] : hm > .5 ? [146, 132, 138] : hm > .26 ? [112, 138, 96] : [108, 172, 92], haze = (A[2] + B[2] + Cc[2]) / 3 * .28;
    c.fillStyle = c.strokeStyle = `rgb(${base.map((q, k) => Math.round(q * sh * (1 - haze) + [201, 194, 224][k] * haze)).join(',')})`; c.lineWidth = .6; c.beginPath(); [A, B, Cc].forEach(p => { const [x, y] = proj(p[0], p[1], p[2], s); c.lineTo(x, y); }); c.closePath(); c.fill(); c.stroke(); };
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = pts[j][i], b2 = pts[j][i + 1], d = pts[j + 1][i], e = pts[j + 1][i + 1]; if ((i + j) % 2) { tri(a, b2, d); tri(b2, e, d); } else { tri(a, b2, e); tri(a, e, d); } }
  // 15-bit colour with an ordered dither
  const im = c.getImageData(0, 0, N, N), d = im.data; for (let i = 0; i < d.length; i += 4) { const x = (i / 4) % N, y = (i / 4 / N) | 0, t = (bayer(x, y) - .5) * 9; for (let k = 0; k < 3; k++) d[i + k] = clamp(Math.round((d[i + k] + t) / 16) * 16, 0, 255); d[i + 3] = 255; } c.putImageData(im, 0, 0);
  g.imageSmoothingEnabled = false; g.drawImage(cv, 0, 0, SZ, SZ); g.imageSmoothingEnabled = true;
};

/* ---------- Isometric: the valley as stacked blocks on a diamond grid. Three faces per block, lit from the left. ---------- */
add('iso').draw = (g) => {
  const N = 180, b = PB(N), n = vn2(8501), r = mulberry(8502), M = 14, TW = 6, TH = 3, U = 4, Y0 = 82;
  for (let y = 0; y < N; y++) b.rect(0, y, N, 1, C(y < 40 ? '#a9d8ee' : y < 78 ? '#bfe4f2' : y < 120 ? '#d4eef5' : '#e4f5f7'));
  b.disc(90, 60, 23, C('#ffe9a0')); b.disc(90, 60, 18, C('#ffd45e'));
  [[30, 26, 12], [52, 30, 8], [144, 20, 13], [126, 24, 7]].forEach(([x, y, w]) => { b.rect(x - w, y, w * 2, 3, C('#ffffff')); b.rect(x - w + 3, y - 3, w * 2 - 7, 3, C('#ffffff')); b.rect(x - w + 2, y + 3, w * 2 - 5, 1, C('#d5ecf6')); });
  const ht = (i, j) => { const d = Math.abs(i - j); return d === 0 ? 0 : Math.max(1, Math.round(1 + d * 1.55 + (n(i * .7, j * .7) - .5) * 2.4 - (i + j) * .05)); };
  const shade = (c, f) => c.map(v => clamp(Math.round(v * f), 0, 255));
  const colOf = (hh, i, j) => hh === 0 ? [74, 160, 220] : hh >= 15 ? [246, 248, 252] : hh >= 9 ? [150, 146, 152] : hh >= 5 ? [84, 150, 84] : [122, 190, 96];
  for (let sum = 0; sum <= (M - 1) * 2; sum++) for (let i = 0; i < M; i++) { const j = sum - i; if (j < 0 || j >= M) continue; const hh = ht(i, j), top = colOf(hh, i, j), cx = 90 + (i - j) * TW, cy = Y0 + (i + j) * TH - hh * U, tall = hh * U + 10;
    for (let x = -TW; x < TW; x++) { const yy = cy + TH - Math.abs(x + .5) / 2 + .5 | 0, f = x < 0 ? .88 : .64, y1 = Y0 + (i + j) * TH + TH - Math.abs(x + .5) / 2 + 16 | 0; for (let y = yy; y < y1; y++) { const lv = (y1 - y) / U | 0, st = lv >= 17 ? [226, 232, 242] : lv >= 11 ? (lv % 2 ? [150, 146, 154] : [136, 132, 142]) : lv % 2 ? [150, 110, 78] : [134, 96, 68]; b.px(cx + x, y, shade(y - yy < 2 && hh > 0 && hh < 9 ? top : st, f)); } }
    for (let dy = -TH; dy <= TH; dy++) { const hw = Math.round(TW * (1 - Math.abs(dy) / TH)); for (let x = -hw; x < hw; x++) b.px(cx + x, cy + dy, dy === -TH && hh < 15 ? shade(top, 1.08) : top); }
    if (hh === 0 && (i * 7 + j * 3) % 4 === 0) { b.px(cx - 2, cy, [200, 232, 250]); b.px(cx - 1, cy, [200, 232, 250]); }
    if (hh >= 2 && hh < 9 && r() < .42) { const tx = cx + (r() * 4 - 2 | 0), ty = cy - 1; b.rect(tx, ty - 1, 1, 2, [96, 66, 44]); b.rect(tx - 1, ty - 4, 3, 3, [40, 110, 62]); b.px(tx, ty - 5, [40, 110, 62]); b.px(tx - 1, ty - 4, [70, 140, 80]); }
  }
  b.to(g);
};

/* ---------- Roguelike: a terminal, sixteen colours, one character per square. You are the @. ---------- */
add('rogue').draw = (g) => {
  const COLS = 30, ROWS = 25, cw = SZ / COLS, ch = SZ / ROWS, n = vn2(8601), r = mulberry(8602);
  g.fillStyle = '#0b0c10'; g.fillRect(0, 0, SZ, SZ); g.font = '500 11.5px "DM Mono", ui-monospace, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = (c, rr, t, col) => { g.fillStyle = col; g.fillText(t, (c + .5) * cw, (rr + .55) * ch); };
  const crest = c => 15.2 - 9.5 * Math.pow(Math.abs((c + .5) / COLS - .5) * 2, .9);
  const path = rr => 14.5 + Math.sin(rr * .9) * 1.6;
  for (let rr = 2; rr < ROWS - 2; rr++) for (let c = 0; c < COLS; c++) { const d = rr - crest(c), ds = Math.hypot((c + .5 - 15) * cw, (rr + .5 - 11.2) * ch) / ch;
    if (d < 0) { if (ds < 3.6) put(c, rr, ds < 1.2 ? 'O' : ds < 2.7 ? 'o' : '*', ds < 2.7 ? '#ffd75f' : '#d7875f'); else if (r() < .05) put(c, rr, '.', '#5f6b8a'); continue; }
    const river = Math.abs(c - path(rr)) < (rr > 17 ? 1.1 : .7) && rr > crest(14);
    if (river) put(c, rr, '~', r() < .3 ? '#87d7ff' : '#5f87d7');
    else if (d < 1.2) put(c, rr, '^', '#eeeeee');
    else if (d < 4 + n(c * .5, rr * .5) * 3) put(c, rr, '^', r() < .5 ? '#8a8a8a' : '#a8a8a8');
    else if (n(c * .35 + 4, rr * .35) > .56) put(c, rr, r() < .7 ? '&' : 'T', r() < .5 ? '#5faf5f' : '#008700');
    else put(c, rr, r() < .5 ? '"' : r() < .5 ? '.' : ',', r() < .6 ? '#87af5f' : '#5f875f'); }
  const cell = (c, rr, t, col) => { g.fillStyle = '#0b0c10'; g.fillRect(c * cw, rr * ch, cw, ch); put(c, rr, t, col); };
  cell(16, 19, '@', '#ffffff'); cell(13, 21, '=', '#d7af87'); cell(14, 21, '=', '#d7af87'); cell(15, 21, '=', '#d7af87');
  cell(8, 12, 'D', '#ff5f5f'); cell(22, 17, 'g', '#afff5f'); cell(19, 20, '$', '#ffd75f'); cell(11, 18, '!', '#d787ff'); cell(24, 20, '>', '#ffffff');
  g.textAlign = 'left'; const line = (rr, t, col) => { g.fillStyle = col; [...t].forEach((q, i) => g.fillText(q, (i + .5) * cw - cw / 2 + cw * .5 - 3, (rr + .55) * ch)); };
  g.textAlign = 'center'; const row = (rr, t, col) => [...t].forEach((q, i) => put(i, rr, q, col));
  row(0, 'You enter Sky Valley.', '#d0d0d0'); row(ROWS - 1, 'HP 12(12)  Lv 1  Sun 1  T:0', '#9e9e9e');
};

/* ---------- Holo Sticker again: the same sticker, with the peeled corner redrawn as a clean fold. ---------- */
const { poly, circ } = FC.H, post = P.post, fbm = P.fbm, set = P.set;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
set('holo', (g, S) => {
  const n = vn2(5201), r = mulberry(5202);
  g.fillStyle = '#d6d8de'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.4, y / 2.4, 2) - .5) * 9 + (150 - y) / 30; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
  const rr = (x, y, w, h, rad) => { g.beginPath(); g.roundRect(x, y, w, h, rad); };
  // white die-cut edge with its shadow; the bottom right corner is folded back along a diagonal
  g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 0); g.lineTo(300, 166); g.lineTo(166, 300); g.lineTo(0, 300); g.closePath(); g.clip();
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
  g.restore();
  // the folded corner: the cut-off corner mirrored across the fold, silver backing up
  const flap = () => { g.beginPath(); g.moveTo(260, 206); g.lineTo(240, 206); g.arc(240, 240, 34, -PI / 2, PI, true); g.lineTo(206, 260); g.closePath(); };
  g.save(); g.shadowColor = 'rgba(40,44,70,.38)'; g.shadowBlur = 9 * S; g.shadowOffsetX = -2.5 * S; g.shadowOffsetY = -2.5 * S; g.fillStyle = '#e9eaee'; flap(); g.fill(); g.restore();
  g.fillStyle = lg(g, 233, 233, 211, 211, [[0, '#c3c6cf'], [.16, '#dfe1e7'], [.42, '#ffffff'], [.7, '#f1f2f5'], [1, '#e2e4ea']]); flap(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .8; g.beginPath(); g.moveTo(240, 206); g.arc(240, 240, 34, -PI / 2, PI, true); g.stroke();
});
})();

/* ---------- Cover card: the code panel introduces the deck, and the other two panels are two of the deck's own paintings. ---------- */
(() => {
  const { SZ, poly } = FC.H, P = window.FCP;
  window.FC_COVER = window.FC_COVER || ['cutpaper', 'bit16'];
  P.set('intro', (g, S) => {
    const A = [[0, 0], [112, 0], [86, 300], [0, 300]], B = [[112, 0], [214, 0], [188, 300], [86, 300]], C = [[214, 0], [300, 0], [300, 300], [188, 300]];
    const panel = (id, shape) => { const c = FC.render(FC.byId(id), Math.round(SZ * (S || 1))); g.save(); poly(g, shape); g.clip(); g.drawImage(c, 0, 0, SZ, SZ); g.restore(); };
    panel(window.FC_COVER[1], C); panel(window.FC_COVER[0], B);
    g.save(); poly(g, A); g.clip(); g.fillStyle = '#17181d'; g.fillRect(0, 0, SZ, SZ);
    const lines = [['// filter deck', '#6b7280'], ['v = valley()', '#8fc7ee'], ['', ''], ['for (f of 72) {', '#e6e1d4'], [' f.paint(v)', '#f0b24a'], ['}', '#e6e1d4'], ['', ''], ['// one valley.', '#8fc48a'], ['// 72 filters.', '#8fc48a'], ['', ''], ['// pick one.', '#6b7280'], ['// flip it.', '#6b7280'], ['// make it.', '#6b7280']];
    g.font = '500 8.4px "DM Mono", monospace'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    lines.forEach(([t, c], i) => { g.fillStyle = '#3f424c'; g.fillText(String(i + 1).padStart(2, ' '), 6, 54 + i * 16.5); g.fillStyle = c || '#fff'; g.fillText(t, 21, 54 + i * 16.5); });
    g.restore();
    g.strokeStyle = '#f6f1e4'; g.lineWidth = 2; g.beginPath(); g.moveTo(112, 0); g.lineTo(86, 300); g.moveTo(214, 0); g.lineTo(188, 300); g.stroke();
  });
})();

/* ---------- Cut Paper without its border: the same cut layers, run off the edge of the card. ---------- */
(() => {
  const card = FC.CARDS[FC.byId('cutpaper')], old = card.draw;
  card.draw = (g, S) => { g.save(); g.translate(150, 150); g.scale(1.165, 1.165); g.translate(-150, -150); old(g, S); g.restore(); };
})();
