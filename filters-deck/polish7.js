/* Round three: Charcoal and the painters (Impression, Impasto, Turner) repainted with a bristle-brush engine,
   Pulsar Lines and Prism brought back to Sky Valley, App Icon tidied. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const jit = (c, amt, r) => { const [R, G, B] = hex(c), d = (r() - .5) * amt; return `rgb(${clamp(R + d + (r() - .5) * amt * .4, 0, 255) | 0},${clamp(G + d + (r() - .5) * amt * .4, 0, 255) | 0},${clamp(B + d + (r() - .5) * amt * .4, 0, 255) | 0})`; };
// a bristle brush stroke: many thin parallel hairs, each a little lighter or darker, lengths ragged at the ends
const brush = (g, x, y, a, len, w, col, r, { amt = 26, alpha = .85, ridge = 0, curve = 0 } = {}) => {
  const n = Math.max(3, Math.round(w * 1.6)), ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
  g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const o = (i / (n - 1) - .5) * w, l0 = (r() * .18) * len, l1 = len * (.82 + r() * .18); g.strokeStyle = jit(col, amt, r); g.globalAlpha = alpha * (.6 + r() * .4); g.lineWidth = w / n * 1.9;
    g.beginPath(); g.moveTo(x + ca * l0 + nx * o, y + sa * l0 + ny * o); g.quadraticCurveTo(x + ca * len / 2 + nx * (o + curve), y + sa * len / 2 + ny * (o + curve), x + ca * l1 + nx * o, y + sa * l1 + ny * o); g.stroke(); }
  if (ridge) { g.globalAlpha = ridge; g.lineWidth = .8; g.strokeStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(x + nx * -w * .45, y + ny * -w * .45); g.quadraticCurveTo(x + ca * len / 2 + nx * (curve - w * .45), y + sa * len / 2 + ny * (curve - w * .45), x + ca * len * .9 + nx * -w * .45, y + sa * len * .9 + ny * -w * .45); g.stroke();
    g.strokeStyle = 'rgba(20,20,40,.9)'; g.beginPath(); g.moveTo(x + nx * w * .5, y + ny * w * .5); g.quadraticCurveTo(x + ca * len / 2 + nx * (curve + w * .5), y + sa * len / 2 + ny * (curve + w * .5), x + ca * len + nx * w * .5, y + sa * len + ny * w * .5); g.stroke(); }
  g.globalAlpha = 1; };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);

/* Charcoal: a real drawing on toothy paper. Big smudged tones, the sun lifted out with an eraser, hard lines last. */
set('charcoal', (g, S) => {
  const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S); const r = mulberry(291);
  const far = P.ridge({ base: 128, depth: 70, power: 1.05, rough: 12, freq: .04, seed: 293 }), near = P.ridge({ base: 178, depth: 96, power: 1.6, rough: 8, seed: 295 });
  o.fillStyle = '#fff'; o.fillRect(0, 0, 300, 300);
  const smudge = (fn, blur) => { o.save(); o.filter = `blur(${blur * S}px)`; fn(); o.restore(); };
  smudge(() => { o.fillStyle = rg(o, 150, 120, 30, 220, [[0, 'rgba(0,0,0,0)'], [.6, 'rgba(0,0,0,.18)'], [1, 'rgba(0,0,0,.5)']]); o.fillRect(0, 0, 300, 300);
    o.lineCap = 'round'; for (let i = 0; i < 14; i++) { o.strokeStyle = `rgba(0,0,0,${(.08 + r() * .12).toFixed(2)})`; o.lineWidth = 10 + r() * 16; const y = 20 + r() * 100, x = r() * 200 - 40; o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo(x + 60, y - 10 + r() * 20, x + 120 + r() * 80, y + (r() - .5) * 20); o.stroke(); }
    o.fillStyle = 'rgba(0,0,0,.42)'; poly(o, P.under(far)); o.fill(); o.fillStyle = 'rgba(0,0,0,.45)'; poly(o, P.under(near)); o.fill(); }, 5);
  // directional hatching with the side of the stick
  P.clip(o, P.under(far), () => { o.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = r() * 320 - 10, y = far(x) + r() * 60, a = slope(far, x) + PI / 2 * .7 * (x < 150 ? 1 : -1); o.strokeStyle = `rgba(0,0,0,${(.15 + r() * .25).toFixed(2)})`; o.lineWidth = 1.5 + r() * 2.5; o.beginPath(); o.moveTo(x, y); o.lineTo(x + Math.cos(a) * (8 + r() * 14), y + Math.sin(a) * (8 + r() * 14)); o.stroke(); } });
  P.clip(o, P.under(near), () => { for (let i = 0; i < 340; i++) { const x = r() * 320 - 10, y = near(x) + r() * 120, a = PI / 2 + (x < 150 ? -.5 : .5) + (r() - .5) * .3; o.strokeStyle = `rgba(0,0,0,${(.25 + r() * .35).toFixed(2)})`; o.lineWidth = 2 + r() * 3; o.beginPath(); o.moveTo(x, y); o.lineTo(x + Math.cos(a) * (10 + r() * 20), y + Math.sin(a) * (10 + r() * 20)); o.stroke(); } });
  // eraser: the sun and a rim of light on the far ridge
  smudge(() => { o.fillStyle = 'rgba(255,255,255,.95)'; circ(o, 150, 118, 26); o.fill(); }, 1.2);
  o.strokeStyle = 'rgba(255,255,255,.85)'; o.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * .32; o.lineWidth = 3 + r() * 2; o.beginPath(); o.moveTo(150 + Math.cos(a) * 32, 118 + Math.sin(a) * 32); o.lineTo(150 + Math.cos(a) * (46 + r() * 16), 118 + Math.sin(a) * (46 + r() * 16)); o.stroke(); }
  o.lineWidth = 3; o.strokeStyle = 'rgba(255,255,255,.7)'; o.beginPath(); for (let x = 80; x <= 220; x += 3) o.lineTo(x, far(x) + 4); o.stroke();
  // hard dark lines, drawn twice
  for (let k = 0; k < 2; k++) { o.strokeStyle = 'rgba(0,0,0,.9)'; o.lineWidth = 2.2 - k * .8; strokeLine(o, P.jopen(P.line(far), 300 + k, 1.4, 7)); o.lineWidth = 2.8 - k; strokeLine(o, P.jopen(P.line(near), 310 + k, 1.6, 7)); }
  o.lineWidth = 1.6; o.strokeStyle = 'rgba(0,0,0,.8)'; poly(o, jitter(circlePts(150, 118, 27, 30), 9, 1.2, 6)); o.stroke();
  // tooth: charcoal only catches the raised grain of the paper
  const id = o.getImageData(0, 0, px, px), d = id.data, paper = hex('#ece4d4'), ink = hex('#1e1b19'), n1 = mulberry(297);
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const i = (y * px + x) * 4, dark = 1 - d[i] / 255, tooth = .55 * n1() + .45 * (.5 + .5 * Math.sin(x / S * 1.7 + Math.sin(y / S * .3) * 2)), a = clamp((dark * 1.25 - tooth * .75 + .05) * 2.2);
    d[i] = paper[0] + (ink[0] - paper[0]) * a; d[i + 1] = paper[1] + (ink[1] - paper[1]) * a; d[i + 2] = paper[2] + (ink[2] - paper[2]) * a; d[i + 3] = 255; }
  o.putImageData(id, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
  g.fillStyle = 'rgba(30,27,25,.5)'; for (let i = 0; i < 30; i++) { circ(g, r() * 300, 200 + r() * 100, .4 + r()); g.fill(); }
});

/* Impression: Monet at dawn. A soft blue-grey underpainting, then broken dabs: cool everywhere, warm only round the sun. */
set('impression', (g) => {
  const r = mulberry(371), far = P.ridge({ base: 138, depth: 58, power: 1, rough: 12, seed: 373 }), near = P.ridge({ base: 182, depth: 86, power: 1.5, rough: 8, seed: 375 });
  const field = (x, y) => { const sd = Math.hypot(x - 150, y - 112); if (y > near(x)) return ['#4f6670', '#5f7478', '#3f5866', '#6c7e74']; if (y > far(x)) return ['#7f9498', '#8a9b9c', '#71888f', '#9aa49a'];
    if (sd < 70) return sd < 34 ? ['#e8b490', '#f0c4a0', '#d9a690', '#e7cfa8'] : ['#c9b6a6', '#d8bca6', '#b9b8b0', '#cfc2ad']; return y < 70 ? ['#8fa3b0', '#9ab0b8', '#a5b5b4', '#8b9fb2'] : ['#b3bfbd', '#bec6bc', '#a9b9bb', '#c6c2b2']; };
  g.save(); g.filter = 'blur(6px)'; for (let y = -10; y < 310; y += 10) for (let x = -10; x < 310; x += 10) { g.fillStyle = field(x, y)[0]; g.fillRect(x, y, 11, 11); } g.restore();
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < [700, 1400, 1600][pass]; i++) { const x = r() * 320 - 10, y = r() * 320 - 10, p = field(x, y), col = p[Math.floor(r() * p.length)];
    let a = (r() - .5) * .25; if (y > far(x)) a = slope(y > near(x) ? near : far, x) * .8 + (r() - .5) * .3; const sz = [1.6, 1, .7][pass];
    brush(g, x, y, a, (10 + r() * 10) * sz, (4 + r() * 3) * sz, col, r, { amt: 18, alpha: .75 }); }
  for (let i = 0; i < 70; i++) { const a = r() * TAU, d = r() * 15; brush(g, 150 + Math.cos(a) * d - 5, 112 + Math.sin(a) * d, (r() - .5) * .4, 8 + r() * 6, 3.5, r() < .6 ? '#ee6a2c' : '#f39a52', r, { amt: 14, alpha: .9 }); }
  grain(g, .06);
});

/* Impasto: Van Gogh. Thick separate strokes with a lit edge and a shadow edge, the sky swirling round the sun, wheat-field slopes, one cypress. */
set('impasto', (g) => {
  const r = mulberry(381), far = P.ridge({ base: 150, depth: 52, power: 1, rough: 14, freq: .04, seed: 383 }), near = P.ridge({ base: 192, depth: 78, power: 1.4, rough: 10, seed: 385 });
  g.fillStyle = '#2f4f8f'; g.fillRect(0, 0, 300, 300);
  const sun = [150, 118];
  for (let i = 0; i < 1700; i++) { const x = r() * 320 - 10, y = r() * 230 - 10; if (y > far(x) + 4) continue; const dx = x - sun[0], dy = y - sun[1], d = Math.hypot(dx, dy);
    const a = Math.atan2(dy, dx) + PI / 2 + Math.sin(d * .045) * .5 + (r() - .5) * .25, swirl = Math.sin(d * .09 + Math.atan2(dy, dx) * 2);
    const col = d < 36 ? (r() < .5 ? '#f6d34a' : '#f8e58a') : d < 54 ? (r() < .5 ? '#f3e7a6' : '#cfe0e6') : swirl > .55 ? (r() < .5 ? '#a9c2e4' : '#dbe6ef') : r() < .5 ? '#3a5b98' : r() < .5 ? '#2c4a88' : '#4d72b0';
    brush(g, x, y, a, 9 + r() * 7, 4 + r() * 1.5, col, r, { amt: 20, alpha: 1, ridge: .35, curve: (r() - .5) * 3 }); }
  for (let k = 0; k < 4; k++) for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + k; const rr = 6 + k * 7; brush(g, sun[0] + Math.cos(a) * rr, sun[1] + Math.sin(a) * rr, a + PI / 2, 8, 3.6, k % 2 ? '#f6c63a' : '#fbe68a', r, { amt: 16, alpha: 1, ridge: .3 }); }
  P.clip(g, P.under(far), () => { for (let i = 0; i < 1500; i++) { const x = r() * 320 - 10, y = far(x) + r() * 150; const band = Math.floor((y - far(x)) / 9) % 3, col = y > near(x) ? (r() < .5 ? '#2f5530' : r() < .5 ? '#3f6b38' : '#1f3d28') : band === 0 ? '#d9b548' : band === 1 ? '#7f9a45' : '#5f8a45';
      brush(g, x, y, slope(y > near(x) ? near : far, x) + (r() - .5) * .35, 9 + r() * 6, 3.8 + r(), col, r, { amt: 22, alpha: 1, ridge: .3 }); } });
  const cy = (t) => [44 + Math.sin(t * 9) * 3, 300 - t * 170];
  for (let i = 0; i < 260; i++) { const t = Math.pow(r(), .8), [x0, y0] = cy(t), w = (1 - t) * 17 + 3, x = x0 + (r() - .5) * 2 * w, y = y0 + (r() - .5) * 8; brush(g, x, y, -PI / 2 + (x - x0) / w * .6 + (r() - .5) * .3, 10 + r() * 6, 3.5, r() < .6 ? '#1c3424' : '#2f5530', r, { amt: 16, alpha: 1, ridge: .2 }); }
  grain(g, .06);
});

/* Turner: light eats the land. A white-hot sun, a vortex of thin glazes round it, the hills only half there, scratched highlights. */
set('turner', (g) => {
  const r = mulberry(391); g.fillStyle = rg(g, 150, 128, 6, 230, [[0, '#fffbe8'], [.12, '#fbefb8'], [.35, '#f0cf78'], [.7, '#c98d48'], [1, '#6e4a2e']]); g.fillRect(0, 0, 300, 300);
  g.save(); g.filter = 'blur(7px)';
  for (let i = 0; i < 60; i++) { const a = r() * TAU, rr = 40 + r() * 150; g.strokeStyle = r() < .6 ? `rgba(255,244,200,${(.15 + r() * .2).toFixed(2)})` : `rgba(150,90,40,${(.1 + r() * .15).toFixed(2)})`; g.lineWidth = 8 + r() * 22; g.beginPath(); g.ellipse(150, 128, rr, rr * .7, (r() - .5) * .3, a, a + .8 + r() * 1.2); g.stroke(); }
  const far = P.ridge({ base: 150, depth: 56, power: 1, rough: 16, freq: .05, seed: 393 }), near = P.ridge({ base: 196, depth: 80, power: 1.5, rough: 10, seed: 395 });
  g.fillStyle = 'rgba(120,120,130,.35)'; poly(g, P.under(far)); g.fill(); g.fillStyle = 'rgba(110,70,40,.55)'; poly(g, P.under(near)); g.fill();
  g.fillStyle = rg(g, 150, 128, 0, 60, [[0, 'rgba(255,255,250,1)'], [1, 'rgba(255,250,220,0)']]); circ(g, 150, 128, 60); g.fill();
  g.restore();
  g.fillStyle = rg(g, 150, 128, 0, 24, [[0, '#ffffff'], [.7, '#fffbe6'], [1, 'rgba(255,248,220,0)']]); circ(g, 150, 128, 24); g.fill();
  for (let i = 0; i < 600; i++) { const x = r() * 300, y = 150 + r() * 150, a = r() * .4 - .2; g.strokeStyle = `rgba(${r() < .5 ? '255,236,180' : '120,80,45'},${(r() * .25).toFixed(2)})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); g.stroke(); }
  g.strokeStyle = 'rgba(255,252,235,.8)'; g.lineWidth = .7; for (let i = 0; i < 26; i++) { const a = r() * TAU, d0 = 30 + r() * 30; g.beginPath(); g.moveTo(150 + Math.cos(a) * d0, 128 + Math.sin(a) * d0 * .7); g.lineTo(150 + Math.cos(a + .2) * (d0 + 30), 128 + Math.sin(a + .2) * (d0 + 30) * .7); g.stroke(); }
  g.fillStyle = 'rgba(50,30,20,.85)'; g.beginPath(); g.moveTo(206, 226); g.lineTo(212, 206); g.lineTo(214, 226); g.fill(); g.fillRect(200, 226, 22, 2.4);
  g.fillStyle = 'rgba(40,30,25,.6)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(60 + k * 4, 70 + k); g.quadraticCurveTo(63 + k * 4, 67 + k, 66 + k * 4, 70 + k); g.lineTo(63 + k * 4, 69 + k); g.fill(); }
  grain(g, .08);
});

/* Pulsar Lines, Sky Valley edition: the same stacked plots, but the land is a V and the sun rises out of the notch behind it. */
set('pulsar', (g) => {
  g.fillStyle = '#0f0f10'; g.fillRect(0, 0, SZ, SZ); const N = 42, n0 = P.noise1(951);
  for (let k = 0; k < N; k++) { const y0 = 70 + k * 5, n1 = P.noise1(700 + k), n2 = P.noise1(900 + k), t = k / (N - 1), pts = [];
    for (let x = 40; x <= 260; x += 1) { const d = Math.abs(x - 150) / 110, env = Math.exp(-((d / .95) ** 8));
      const valley = Math.pow(Math.min(1, d * 1.15), 1.3) * (1 - Math.max(0, d - .85) * 3), land = env * (12 + 70 * (1 - t) ** 1.5) * Math.max(0, valley) * (.75 + .5 * n1(x * .06 + k * .3)) + env * 5 * (n2(x * .4) - .5) + 2.4 * env * (n2(x * 1.4 + 3) - .5);
      const sunH = k < 16 ? Math.sqrt(Math.max(0, 30 ** 2 - (x - 150) ** 2)) * 1.05 + 46 : 0;
      pts.push([x, y0 - Math.max(land, sunH, -1)]); }
    g.fillStyle = '#0f0f10'; poly(g, [...pts, [260, y0 + 3], [40, y0 + 3]]); g.fill(); g.strokeStyle = '#f2efe8'; g.lineWidth = 1.1; g.lineJoin = 'round'; strokeLine(g, pts); }
});

/* Prism, Sky Valley edition: white sunlight falls into the notch of the valley and comes out as a spectrum river running toward you. */
set('prism', (g) => {
  g.fillStyle = '#111113'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 96, depth: 96, power: 1.05, rough: 8, freq: .04, seed: 961 }), near = P.ridge({ base: 150, depth: 104, power: 1.5, rough: 5, seed: 963 });
  const notch = [150, far(150)];
  g.strokeStyle = '#f2efe8'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(232, 34); g.lineTo(notch[0], notch[1]); g.stroke();
  g.save(); g.shadowColor = 'rgba(242,239,232,.7)'; g.shadowBlur = 10; g.strokeStyle = '#f2efe8'; g.lineWidth = 1.6; circ(g, 238, 30, 12); g.stroke(); g.restore();
  const cols = ['#e24b3b', '#f2913a', '#f5d547', '#5bb36a', '#3f7fd0', '#7a55b8'], spread = x => x;
  for (let i = 0; i < 6; i++) { const band = []; for (let y = notch[1]; y <= 302; y += 2) { const t = (y - notch[1]) / (302 - notch[1]), cx = 150 + Math.sin(t * 2.6) * 18 * t, w = 2 + t * t * 120, a = cx - w / 2 + w * i / 6, b = cx - w / 2 + w * (i + 1) / 6; band.push([a, y, b]); }
    g.fillStyle = cols[i]; poly(g, [...band.map(([a, y]) => [a, y]), ...band.reverse().map(([, y, b]) => [b, y])]); g.fill(); }
  g.save(); g.shadowColor = 'rgba(242,239,232,.6)'; g.shadowBlur = 8; g.strokeStyle = '#e9e6de'; g.lineWidth = 2; g.lineJoin = 'round'; strokeLine(g, P.line(far, -10, 310, 3)); g.globalAlpha = .55; g.lineWidth = 1.4; strokeLine(g, P.line(near, -10, 310, 3)); g.restore();
});

/* App Icon: a calmer home screen. A wallpaper of the valley, frosted dock, one big icon with a plain red dot. */
set('appicon', (g) => {
  g.fillStyle = lg(g, 0, 0, 0, 300, [[0, '#f4cdb0'], [.55, '#eab6a8'], [1, '#b7a3cc']]); g.fillRect(0, 0, SZ, SZ);
  g.save(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(255,240,200,.8)'; circ(g, 150, 150, 50); g.fill(); g.fillStyle = 'rgba(120,150,120,.5)'; poly(g, P.under(P.ridge({ base: 180, depth: 70, power: 1.2, rough: 0, seed: 1 }))); g.fill(); g.restore();
  g.fillStyle = 'rgba(60,40,50,.55)'; g.fillRect(24, 14, 22, 5); [0, 1, 2].forEach(k => g.fillRect(246 + k * 5, 18 - k * 2, 3, 3 + k * 2)); g.beginPath(); g.roundRect(266, 13, 12, 6, 1.5); g.fill();
  const icon = (x, y, s, bg, glyph) => { g.save(); g.shadowColor = 'rgba(70,40,50,.22)'; g.shadowBlur = 6; g.shadowOffsetY = 2; g.beginPath(); g.roundRect(x, y, s, s, s * .24); g.fillStyle = bg; g.fill(); g.restore(); g.save(); g.beginPath(); g.roundRect(x, y, s, s, s * .24); g.clip(); glyph(x, y, s); g.fillStyle = lg(g, 0, y, 0, y + s, [[0, 'rgba(255,255,255,.22)'], [.5, 'rgba(255,255,255,0)']]); g.fillRect(x, y, s, s); g.restore(); };
  const glyphs = [(x, y, s) => { g.fillStyle = '#f08a5d'; circ(g, x + s / 2, y + s / 2, s * .2); g.fill(); }, (x, y, s) => { g.strokeStyle = '#fff'; g.lineWidth = s * .07; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .22, -PI / 2, PI * .9); g.stroke(); }, (x, y, s) => { g.fillStyle = '#fff'; for (let k = 0; k < 3; k++) g.fillRect(x + s * (.28 + k * .17), y + s * (.62 - k * .1), s * .1, s * (.12 + k * .1)); }, (x, y, s) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x + s * .3, y + s * .68); g.lineTo(x + s * .5, y + s * .32); g.lineTo(x + s * .7, y + s * .68); g.fill(); }];
  const bgs = ['#fbf3e8', '#5a6d9a', '#e0855e', '#6f9f78'];
  [[34, 40], [102, 40], [214, 40], [34, 108], [214, 108], [34, 176], [214, 176]].forEach(([x, y], i) => icon(x, y, 52, bgs[i % 4], glyphs[i % 4]));
  icon(96, 102, 108, '#000', (x, y, s) => { g.fillStyle = lg(g, 0, y, 0, y + s, [[0, '#5f9fd6'], [.5, '#f6c9a2'], [1, '#f08a5d']]); g.fillRect(x, y, s, s); g.fillStyle = rg(g, x + s / 2, y + s * .5, 0, s * .3, [[0, 'rgba(255,246,215,1)'], [.5, 'rgba(255,240,200,.9)'], [1, 'rgba(255,240,200,0)']]); g.fillRect(x, y, s, s); g.fillStyle = '#fff6dc'; circ(g, x + s / 2, y + s * .5, s * .14); g.fill();
    const f = (b, dpt, p) => xx => y + s * (b + dpt * Math.max(0, 1 - Math.abs(xx - x - s / 2) / (s / 2)) ** p);
    [[.46, .26, 1.1, '#5aa36a'], [.62, .34, 1.6, '#2f6e48']].forEach(([b, d, p, c]) => { const fn = f(b, d, p); g.fillStyle = c; poly(g, [...Array.from({ length: 41 }, (_, q) => [x + q * s / 40, fn(x + q * s / 40)]), [x + s, y + s], [x, y + s]]); g.fill(); }); });
  g.save(); g.shadowColor = 'rgba(0,0,0,.2)'; g.shadowBlur = 3; g.fillStyle = '#ff3b30'; circ(g, 200, 106, 9); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(20, 238, 260, 50, 18); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.stroke(); g.restore();
  [0, 1, 2, 3].forEach(k => icon(34 + k * 60, 245, 36, bgs[(k + 1) % 4], (x, y, s) => glyphs[(k + 1) % 4](x, y, s)));
});
})();
