/* Round five, part two: Holo Sticker, Neon, Barcode, Constructivist, Duotone Record, Prism, Pop Repeat, and more charm for Stitched. */
(() => {
const { SZ, poly, circ, grain, circlePts, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post, ramp = P.ramp;
const stroke = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const put = (d, i, [R, G, B], a = 1) => { d[i] = d[i] * (1 - a) + R * a; d[i + 1] = d[i + 1] * (1 - a) + G * a; d[i + 2] = d[i + 2] * (1 - a) + B * a; };
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const hsl = (h, s, l) => { h = ((h % 1) + 1) % 1; const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h * 12) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return [f(0), f(8), f(4)]; };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// a synthetic black-and-white photograph of the valley, shared by Duotone Record and Pop Repeat
const photo = (() => { const n = vn2(2101), L = [[138, 56, 1, 26], [168, 70, 1.2, 22], [200, 80, 1.5, 18], [236, 70, 1.9, 14]];
  const ridge = (k, x) => { const [b, d, p, ro] = L[k]; return b + d * Math.max(0, 1 - Math.abs(x - 150) / 150) ** p + (fbm(n, x / 38, k * 9.3, 5) - .5) * ro; };
  return { ridge, lum(x, y) { for (let k = 3; k >= 0; k--) { const t = ridge(k, x); if (y > t) { const tex = fbm(n, x / 5, y / 5 + k * 40, 4) - .5, sl = (n(x / 9 + .4, y / 9 + k * 7) - n(x / 9 - .4, y / 9 + k * 7));
          const fine = fbm(n, x / 1.3, y / 1.3 + k * 60, 2) - .5; return clamp([.62, .46, .3, .14][k] + .2 * Math.exp(-(y - t) / 16) + tex * .05 + fine * (.06 + .03 * k) + sl * .08); } }
      const dd = Math.hypot(x - 150, y - 112); if (dd < 19) return 1; return clamp(.74 - y / 1000 + .3 * Math.exp(-((dd - 19) * (dd - 19)) / 900) + (fbm(n, x / 60, y / 25 + 90, 3) - .5) * .12); } }; })();
P.photo = photo;

/* ---------- Holo Sticker: a die-cut sun-and-mountains sticker on a laptop lid. Rainbow diffraction rings in the sun, grating bands on the hills, glitter, a lifted corner. ---------- */
set('holo', (g, S) => {
  const r = mulberry(2201), n = vn2(2202);
  g.fillStyle = '#34373d'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 3, y / 3, 2) - .5) * 14 + (1 - y / 300) * 10; d[i] += k; d[i + 1] += k; d[i + 2] += k + 2; });
  const sun = [150, 116, 54], land = [[36, 248], [36, 206], [92, 134], [124, 160], [150, 178], [176, 160], [208, 134], [264, 206], [264, 248]], near = [[36, 248], [36, 232], [96, 196], [150, 232], [204, 196], [264, 232], [264, 248]];
  const shape = () => { g.beginPath(); g.arc(sun[0], sun[1], sun[2], 0, TAU); poly(g, land); };
  // white border with shadow
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8 * S; g.shadowOffsetY = 3 * S; g.lineJoin = 'round'; g.strokeStyle = '#f7f7f4'; g.lineWidth = 22; g.fillStyle = '#f7f7f4';
  g.beginPath(); g.arc(sun[0], sun[1], sun[2], 0, TAU); g.fill(); g.stroke(); poly(g, land); g.fill(); g.stroke(); g.restore();
  g.lineJoin = 'round'; g.strokeStyle = '#f7f7f4'; g.lineWidth = 22; g.beginPath(); g.arc(sun[0], sun[1], sun[2], 0, TAU); g.stroke(); poly(g, land); g.stroke();
  // holographic foil, per pixel
  const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'), id = o.createImageData(px, px), d = id.data;
  for (let Y = 0; Y < px; Y++) for (let X = 0; X < px; X++) { const x = X / S, y = Y / S, ds = Math.hypot(x - sun[0], y - sun[1]), inS = ds < sun[2], inN = inPoly(near, x, y), inL = inPoly(land, x, y); if (!inS && !inL) continue;
    const w = fbm(n, x / 30, y / 30, 3), spec = Math.exp(-Math.pow(((x - y * .7) - 70) / 46, 2));
    let h, s = .75, l = .7;
    if (inL && inN) { h = (x * .9 - y * 1.6) / 150 + w * .35; l = .66; }
    else if (inL) { h = (x * 1.1 + y * .8) / 170 + w * .35 + .3; l = .72; }
    else { h = ds / 40 + w * .15; l = .76; }
    l = l + spec * .2 + Math.sin((x + y) * 1.9) * .02; const [R, G, B] = hsl(h, s, clamp(l, 0, .95)), i = (Y * px + X) * 4; d[i] = R; d[i + 1] = G; d[i + 2] = B; d[i + 3] = 255; }
  o.putImageData(id, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
  // embossed seams and glitter
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.1; P.clip(g, land, () => { g.beginPath(); g.arc(sun[0], sun[1], sun[2], 0, TAU); g.stroke(); poly(g, near); g.stroke(); });
  g.strokeStyle = 'rgba(80,60,110,.35)'; g.lineWidth = .8; P.clip(g, land, () => { g.save(); g.translate(.8, .8); poly(g, near); g.stroke(); g.restore(); });
  for (let i = 0; i < 70; i++) { const x = 40 + r() * 220, y = 56 + r() * 190; if (!(Math.hypot(x - sun[0], y - sun[1]) < sun[2] - 2 || inPoly(land, x, y))) continue; const s = .6 + r() * 1.8;
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.moveTo(x, y - s * 2.4); g.lineTo(x + s * .4, y - s * .4); g.lineTo(x + s * 2.4, y); g.lineTo(x + s * .4, y + s * .4); g.lineTo(x, y + s * 2.4); g.lineTo(x - s * .4, y + s * .4); g.lineTo(x - s * 2.4, y); g.lineTo(x - s * .4, y - s * .4); g.closePath(); g.fill(); }
  // lifted corner, bottom right
  const fx = 252, fy = 236; g.fillStyle = '#34373d'; poly(g, [[fx - 6, 262], [278, 262], [278, fy - 6]]); g.fill();
  g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 5 * S; g.shadowOffsetX = -2 * S; g.shadowOffsetY = -2 * S; g.fillStyle = lg(g, fx, fy, 270, 256, [[0, '#ffffff'], [1, '#d9d9d3']]); poly(g, [[fx - 6, 259], [275, fy - 3], [262, 252]]); g.fill(); g.restore();
  g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = .5; poly(g, [[fx - 6, 259], [275, fy - 3], [262, 252]]); g.stroke();
});

/* ---------- Neon: a whole sign. Sun in three rings with rays, ridges bent from glass in three colours, stars, the clips and the blacked-out jumpers that real signs have. ---------- */
set('neon', (g, S) => {
  const r = mulberry(2301), n = vn2(2302);
  g.fillStyle = '#0f0d15'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 4, y / 4, 3) - .5) * 12; d[i] += k; d[i + 1] += k; d[i + 2] += k * 1.2; });
  const glowWash = (x, y, R, c, a) => { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rg(g, x, y, 0, R, [[0, P.rgba(c, a)], [1, P.rgba(c, 0)]]); g.fillRect(0, 0, 300, 300); g.restore(); };
  glowWash(150, 110, 150, '#ff3d8b', .18); glowWash(150, 230, 170, '#28d6ff', .12);
  const tube = (pts, c, closed = false) => { g.lineCap = 'round'; g.lineJoin = 'round'; const path = () => poly(g, pts, closed);
    g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${9 * S}px)`; g.strokeStyle = P.rgba(c, .55); g.lineWidth = 9; path(); g.stroke(); g.filter = `blur(${3 * S}px)`; g.strokeStyle = P.rgba(c, .8); g.lineWidth = 5; path(); g.stroke(); g.restore();
    g.strokeStyle = c; g.lineWidth = 2.8; path(); g.stroke(); g.strokeStyle = P.mix(c, '#ffffff', .7); g.lineWidth = 1.1; path(); g.stroke(); };
  const dead = (pts) => { g.lineCap = 'round'; g.strokeStyle = '#2a2630'; g.lineWidth = 2.8; stroke(g, pts); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = .6; stroke(g, pts.map(([x, y]) => [x - .6, y - .6])); };
  const clip = (x, y) => { g.fillStyle = '#4a4650'; circ(g, x, y + 3.6, 1.8); g.fill(); g.fillStyle = '#8d8794'; circ(g, x - .4, y + 3.2, .7); g.fill(); };
  const arc = (cx, cy, R, a0, a1) => { const p = []; for (let a = a0; a <= a1 + 1e-6; a += .04) p.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); return p; };
  const cx = 150, cy = 112;
  // jumpers painted out
  dead([[cx - 26, cy + 18], [cx - 40, cy + 62]]); dead([[cx + 44, cy + 8], [cx + 60, cy + 42]]);
  tube(arc(cx, cy, 24, -PI * .95, PI * .95), '#ffd23f'); tube(arc(cx, cy, 34, -PI + .25, PI - .25).concat([]), '#ff9a3c'); tube(arc(cx, cy, 44, -PI + .1, PI * .62), '#ff3d8b');
  for (let k = 0; k < 9; k++) { const a = -PI + (k + .5) / 9 * PI; tube([[cx + Math.cos(a) * 54, cy + Math.sin(a) * 54], [cx + Math.cos(a) * (66 + (k % 2) * 8), cy + Math.sin(a) * (66 + (k % 2) * 8)]], '#ff3d8b'); }
  const ridgeL = (dy, j) => [[-6, 150 + dy], [34, 122 + dy], [60, 146 + dy], [88, 128 + dy + j], [150, 198 + dy * .9]], ridge = (dy, j) => { const L = ridgeL(dy, j); return [...L, ...L.slice(0, -1).reverse().map(([x, y]) => [300 - x, y + (j ? 4 : 0)])]; };
  tube(ridge(0, 0), '#28d6ff'); tube(ridge(22, 3).slice(1, -1), '#4f7bff'); tube(ridge(44, 6).slice(2, -2), '#b45cff');
  [[40, 40], [258, 52], [88, 66], [218, 28], [24, 92], [280, 104]].forEach(([x, y], k) => { const s = k % 2 ? 4 : 6; tube([[x - s, y], [x + s, y]], '#f4f1ff'); tube([[x, y - s], [x, y + s]], '#f4f1ff'); });
  [[34, 125], [92, 133], [208, 133], [266, 125], [150, 199], [118, 186], [182, 186], [cx, cy - 44], [cx - 44, cy], [cx + 44, cy]].forEach(([x, y]) => clip(x, y));
  grain(g, .05);
});

/* ---------- Barcode: a true EAN-13, its bars cut to the valley, the sun set into the gap. ---------- */
set('barcode', (g, S) => {
  const paper = '#f6f3ec', K = '#141414';
  g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ);
  const Lc = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], Rc = Lc.map(s => s.replace(/./g, c => c === '1' ? '0' : '1')), Gc = Rc.map(s => s.split('').reverse().join(''));
  const par = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
  let ds = '501357924680'; const sum = ds.split('').reduce((s, c, i) => s + (+c) * (i % 2 ? 3 : 1), 0); ds += (10 - sum % 10) % 10;
  const first = +ds[0], left = ds.slice(1, 7), right = ds.slice(7); let bits = '101'; left.split('').forEach((c, i) => bits += (par[first][i] === 'L' ? Lc : Gc)[+c]); bits += '01010'; right.split('').forEach(c => bits += Rc[+c]); bits += '101';
  const x0 = 46, m = 208 / 95, bottom = 230, guard = i => i < 3 || (i >= 45 && i < 50) || i >= 92;
  const top = x => 206 - 150 * (Math.abs(x - 150) / 104) ** 1.15;
  const sun = [150, 132, 30];
  g.fillStyle = K; for (let i = 0; i < 95; i++) if (bits[i] === '1') { const xa = x0 + i * m, xc = xa + m / 2, t = top(xc), b = bottom + (guard(i) ? 11 : 0);
      let y0 = t; const dx = Math.abs(xc - sun[0]); if (dx < sun[2] + 5) { const h = Math.sqrt((sun[2] + 5) ** 2 - dx * dx); y0 = Math.max(t, sun[1] + h); } g.fillRect(xa, y0, m + .02, b - y0); }
  g.fillStyle = '#e8542e'; circ(g, sun[0], sun[1], sun[2]); g.fill();
  g.fillStyle = K; g.font = '500 15px "DM Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillText(ds[0], x0 - 9, bottom + 16); left.split('').forEach((c, i) => g.fillText(c, x0 + (3 + i * 7 + 3.5) * m, bottom + 15)); right.split('').forEach((c, i) => g.fillText(c, x0 + (50 + i * 7 + 3.5) * m, bottom + 15));
  g.font = '500 8px "DM Mono", monospace'; g.textAlign = 'left'; g.fillText('SKY VALLEY', x0, 40); g.textAlign = 'right'; g.fillText('1 SUN / 2 HILLS', x0 + 208, 40);
});

/* ---------- Constructivist: tilted planes, a red sun caught in a black V, a wedge, rules and type. ---------- */
set('construct', (g, S) => {
  const r = mulberry(2501), n = vn2(2502), K = '#1b1a18', RED = '#d4352a', CR = '#ece2cc', GR = '#9b968a';
  g.fillStyle = CR; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.translate(150, 150); g.rotate(-.21); g.translate(-150, -150);
  g.fillStyle = GR; g.fillRect(-60, 236, 420, 140);
  g.fillStyle = RED; circ(g, 158, 128, 50); g.fill();
  const bar = (x0, y0, x1, y1, w, c) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2; g.fillStyle = c; poly(g, [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]); g.fill(); };
  bar(-40, 70, 166, 232, 34, K); bar(340, 96, 150, 238, 16, K);
  g.fillStyle = K; poly(g, [[150, 238], [166, 232], [176, 360], [120, 360]]); g.fill();
  g.fillStyle = K; poly(g, [[300, -20], [330, 20], [196, 112]]); g.fill();
  bar(-40, 262, 360, 262, 2, K); bar(-40, 270, 360, 270, 6, K); bar(24, 30, 24, 120, 2.2, K);
  g.fillStyle = RED; g.fillRect(214, 196, 18, 18); g.fillStyle = K; circ(g, 238, 178, 4); g.fill();
  g.save(); g.translate(44, 128); g.rotate(Math.atan2(162, 206)); g.fillStyle = CR; g.font = '800 17px Archivo, sans-serif'; g.textBaseline = 'middle'; g.fillText('SKY VALLEY', 0, 1); g.restore();
  g.save(); g.translate(250, 290); g.fillStyle = K; g.font = '800 30px Archivo, sans-serif'; g.textAlign = 'right'; g.fillText('1', 0, 0); g.restore();
  g.restore();
  post(g, (d, i, x, y) => { const k = (fbm(n, x / 2.5, y / 2.5, 2) - .5) * 22; d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Duotone Record: a grainy photograph pulled in black and one blue, Blue Note style, with a flat orange block and thin rules. ---------- */
set('duotone', (g, S) => {
  const n = vn2(2601), r = mulberry(2602), INK = hex('#1f86c9'), H = 206;
  g.fillStyle = '#f08c22'; g.fillRect(0, 0, SZ, SZ);
  post(g, (d, i, x, y) => { if (y > H) { const k = (fbm(n, x / 2, y / 2, 2) - .5) * 14; d[i] += k; d[i + 1] += k; d[i + 2] += k; return; }
    let l = photo.lum(x * .8 + 30, 70 + y * 230 / H); l = clamp((l - .5) * 1.25 + .44 + (r() - .5) * .08);
    const t1 = smooth(.08, .62, l), t2 = smooth(.72, 1, l); const c = [0, 1, 2].map(k => (14 * (1 - t1) + INK[k] * t1) * (1 - t2) + 246 * t2); put(d, i, c); });
  g.fillStyle = '#141414'; g.fillRect(0, H, 300, 3); g.fillRect(24, 266, 120, 1.4); g.fillRect(24, 272, 80, 1.4); g.fillRect(250, 236, 26, 26);
  g.fillStyle = '#f6f2e8'; g.fillRect(256, 242, 14, 14);
});

/* ---------- Prism: light falls straight down from the sun into the notch and comes out the bottom as a spectrum. ---------- */
set('prism', (g, S) => {
  g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, SZ, SZ);
  const f = P.ridge({ base: 118, depth: 86, power: 1, rough: 5, seed: 2701 }), f2 = P.ridge({ base: 168, depth: 64, power: 1.2, rough: 4, seed: 2703 }), nx = 150, ny = f(150);
  const glowLine = (pts, c, w, a) => { g.save(); g.filter = `blur(${4 * S}px)`; g.strokeStyle = P.rgba(c, a * .7); g.lineWidth = w * 3; stroke(g, pts); g.restore(); g.strokeStyle = P.rgba(c, a); g.lineWidth = w; stroke(g, pts); };
  glowLine(P.line(f2), '#8a8a90', 1.2, .6);
  const cols = ['#e5332a', '#f28a1e', '#f7d21c', '#3fae49', '#2f7fd0', '#7d4cc2'], W = 300 - ny;
  cols.forEach((c, k) => { const a0 = -1 + k / 3, a1 = -1 + (k + 1) / 3; g.fillStyle = c; poly(g, [[nx + a0 * 2, ny], [nx + a1 * 2, ny], [nx + a1 * 82, 310], [nx + a0 * 82, 310]]); g.fill(); });
  g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${5 * S}px)`; cols.forEach((c, k) => { const a0 = -1 + k / 3, a1 = -1 + (k + 1) / 3; g.fillStyle = P.rgba(c, .35); poly(g, [[nx + a0 * 2, ny], [nx + a1 * 2, ny], [nx + a1 * 82, 310], [nx + a0 * 82, 310]]); g.fill(); }); g.restore();
  glowLine(P.line(f), '#ffffff', 1.6, .95);
  g.save(); g.filter = `blur(${6 * S}px)`; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 5; circ(g, 150, 72, 24); g.stroke(); g.restore();
  g.strokeStyle = '#ffffff'; g.lineWidth = 1.8; circ(g, 150, 72, 24); g.stroke();
  grain(g, .05);
});

/* ---------- Pop Repeat: four silkscreen panels. Flat colour blocks cut by hand and laid down slightly off, then a black photo stencil printed over them, ink gaps and all. ---------- */
set('pop', (g, S) => {
  const n = vn2(2801), r = mulberry(2802);
  const pals = [['#f6d02f', '#e8432e', '#2a9d5c', '#2b6cc4'], ['#f29ac1', '#f6d02f', '#2b6cc4', '#1a1a2e'], ['#5bc3dd', '#f2662a', '#7b3fa0', '#f6d02f'], ['#f2662a', '#f8f4e8', '#e8432e', '#2a9d5c']];
  g.fillStyle = '#fff'; g.fillRect(0, 0, SZ, SZ);
  const off = [[2.5, -1.5], [-2, 2], [1.5, 2.5], [-2.5, -1]], so = [[3, 2], [-3, 1], [2, -3], [-1, 3]];
  post(g, (d, i, x, y) => { const p = (x >= 150 ? 1 : 0) + (y >= 150 ? 2 : 0), u = (x - (p % 2) * 150) * 2, v = (y - (p > 1 ? 150 : 0)) * 2, [sky, sunC, far, near] = pals[p], [ox, oy] = off[p], [sx, sy] = so[p];
    let c = sky; const fr = photo.ridge(1, u + ox), nr = photo.ridge(3, u + ox);
    if (v + oy > fr + 6) c = far; if (v + oy > nr + 8) c = near; if (Math.hypot(u + sx - 150, v + sy - 112) < 30) c = sunC;
    put(d, i, hex(c));
    const l = photo.lum(u, v) + (fbm(n, x * 1.4, y * 1.4, 2) - .5) * .12, ink = l < .43 + (p === 3 ? .03 : 0) - (fbm(n, x * .25 + p * 30, y * 4, 2) - .5) * .12 && n(x * 3.1 + p * 40, y * 3.1) > .12; const edge = Math.abs(v - photo.ridge(1, u)) < 1.6 || Math.abs(v - photo.ridge(3, u)) < 2 || Math.abs(Math.hypot(u - 150, v - 112) - 20) < 1.4; if ((ink || edge) && n(x * 2.3 + 7, y * 2.3 + p * 9) > .08) put(d, i, [18, 16, 20], .94); });
  g.strokeStyle = 'rgba(20,20,20,.25)'; g.lineWidth = .6; g.beginPath(); g.moveTo(150, 0); g.lineTo(150, 300); g.moveTo(0, 150); g.lineTo(300, 150); g.stroke();
  grain(g, .08);
});

/* ---------- Stitched: the same embroidery with more to find. Back-stitched rays, a cottage with smoke, sheep in french knots, a running-stitch path, a fence, fly-stitch birds, lazy-daisy flowers, the needle left in. ---------- */
const stitchedBase = FC.CARDS[FC.byId('stitched')].draw;
set('stitched', (g, S) => {
  stitchedBase(g, S);
  const r = mulberry(2901), far = P.ridge({ base: 148, depth: 58, power: 1, rough: 8, seed: 171 }), mid = P.ridge({ base: 176, depth: 72, power: 1.3, rough: 6, seed: 173 }), near = P.ridge({ base: 210, depth: 86, power: 1.8, rough: 4, seed: 175 });
  g.lineCap = 'round';
  const st = (x0, y0, x1, y1, col, w = 1.6) => { g.strokeStyle = 'rgba(60,40,20,.3)'; g.lineWidth = w + .7; g.beginPath(); g.moveTo(x0, y0 + .5); g.lineTo(x1, y1 + .5); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = w * .3; g.beginPath(); g.moveTo(x0, y0 - w * .2); g.lineTo(x1, y1 - w * .2); g.stroke(); };
  const knot = (x, y, c, s = 1.5) => { g.fillStyle = 'rgba(60,40,20,.35)'; circ(g, x, y + .5, s + .2); g.fill(); g.fillStyle = c; circ(g, x, y, s); g.fill(); g.fillStyle = 'rgba(255,255,255,.45)'; circ(g, x - s * .3, y - s * .3, s * .4); g.fill(); };
  // back-stitched rays
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; if (Math.sin(a) > .55) continue; const r0 = 35, r1 = 35 + (k % 2 ? 9 : 15); for (let s = r0; s < r1; s += 4) st(118 + 32 + Math.cos(a) * s, 118 + Math.sin(a) * s, 150 + Math.cos(a) * Math.min(r1, s + 3.4), 118 + Math.sin(a) * Math.min(r1, s + 3.4), '#e9b54a', 1.3); }
  // fly-stitch birds
  [[96, 82], [108, 74], [196, 92], [232, 76]].forEach(([x, y]) => { st(x - 5, y - 2, x, y + 1.5, '#3a4a6a', 1.2); st(x, y + 1.5, x + 5, y - 2, '#3a4a6a', 1.2); });
  // cottage on the middle slope
  g.save(); g.translate(74, mid(74) + 10); g.scale(1.7, 1.7); g.translate(-74, -mid(74) - 10); const hx = 74, hy = mid(74) + 10; for (let y = hy - 10; y < hy; y += 1.6) st(hx - 9, y, hx + 9, y, '#f3ead6', 1.6);
  for (let k = 0; k < 9; k++) { const t = k / 8; st(hx - 11 + t * 11, hy - 10 - t * 9, hx - 11 + t * 11, hy - 10, '#b8452f', 1.7); st(hx + 11 - t * 11, hy - 10 - t * 9, hx + 11 - t * 11, hy - 10, '#b8452f', 1.7); }
  st(hx - 1.5, hy - .5, hx - 1.5, hy - 6, '#5a3a24', 2.4); st(hx + 4.5, hy - 7, hx + 4.5, hy - 4, '#e9b54a', 2.4); st(hx + 6, hy - 22, hx + 6, hy - 16, '#7a5a44', 2);
  for (let k = 0; k < 7; k++) { const t = k / 6; knot(hx + 7 + Math.sin(t * 5) * 4 + t * 6, hy - 25 - t * 18, P.mix('#c9c3b8', '#ece6da', t), 1.1 + t * .4); } g.restore();
  // trees on the far ridge in seed stitch
  [[118, far(118)], [184, far(184)], [44, far(44)], [254, far(254)]].forEach(([x, y]) => { st(x, y + 1, x, y - 7, '#6a4a2a', 1.3); for (let k = 0; k < 14; k++) { const a = r() * TAU, d = r() * 5; st(x + Math.cos(a) * d, y - 12 + Math.sin(a) * d * 1.2, x + Math.cos(a) * d + 1.4, y - 12 + Math.sin(a) * d * 1.2 + .6, r() < .5 ? '#3f5f3a' : '#56784a', 1.2); } });
  // fence
  for (let x = 196; x < 276; x += 9) { const y = mid(x) + 6; st(x, y, x, y - 8, '#8a6a46', 1.3); } for (let x = 196; x < 267; x += 4) st(x, mid(x) + 1, x + 4, mid(x + 4) + 1, '#8a6a46', 1);
  // sheep
  [[226, near(226) + 14], [244, near(244) + 22], [208, near(208) + 26]].forEach(([x, y]) => { for (let k = 0; k < 9; k++) knot(x + (k % 3) * 3.2 - 3.2 + (r() - .5), y + Math.floor(k / 3) * 2.8 - 2.8, '#fbf8f0', 1.9); knot(x - 6.6, y - 1.5, '#2a2622', 1.7); st(x - 1.5, y + 3.5, x - 1.5, y + 6, '#2a2622', 1); st(x + 2, y + 3.5, x + 2, y + 6, '#2a2622', 1); });
  // running-stitch path from the front to the notch
  const path = []; for (let t = 0; t <= 1; t += .02) { const y = 300 - t * (300 - near(150) - 4), x = 120 + Math.sin(t * 4.2) * 26 * (1 - t) + t * 30; path.push([x, y]); }
  for (let i = 0; i < path.length - 1; i += 2) { const [a, b] = path[i], [c, d] = path[i + 1]; st(a, b, c, d, '#f8eed4', 2.6); }
  // lazy-daisy flowers in the foreground
  [[40, 282, '#e9b54a'], [74, 262, '#f7f2e8'], [258, 284, '#d9637a'], [196, 290, '#8fa6c8']].forEach(([x, y, c]) => { st(x, y + 3, x, y + 14, '#3f5f3a', 1.3); st(x, y + 9, x - 5, y + 6, '#56784a', 1.6);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.strokeStyle = c; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x + Math.cos(a) * 3.5, y + Math.sin(a) * 3.5, 3.2, 1.4, a, 0, TAU); g.stroke(); } knot(x, y, '#e9b54a', 1.4); });
  // the needle, left in the linen with its thread
  g.save(); g.translate(270, 236); g.rotate(-.7); g.fillStyle = lg(g, -20, -1, 22, 1, [[0, '#9aa0a6'], [.5, '#eef1f3'], [1, '#8a9096']]); g.beginPath(); g.moveTo(-22, 0); g.lineTo(18, -1.2); g.lineTo(22, 0); g.lineTo(18, 1.2); g.closePath(); g.fill();
  g.fillStyle = '#ece3cf'; g.beginPath(); g.ellipse(14, 0, 2.6, .5, 0, 0, TAU); g.fill(); g.restore();
  g.strokeStyle = '#c8452f'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(281, 228); g.bezierCurveTo(292, 240, 270, 262, 286, 276); g.stroke();
});
})();
