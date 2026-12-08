/* Round seven, part one: the painted styles get their own brushes.
   Impression (Monet, Valley of the Creuse at sunset; San Giorgio Maggiore at Dusk), Impasto (Van Gogh, The Starry Night; Wheatfield with Cypresses),
   Fauve (Derain, Mountains at Collioure). Each paints from a colour study: the code first works out what colour belongs at every point,
   then lays strokes that sample it. */
(() => {
const { SZ, poly, circ, grain, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2, vn2 = P.vn2, fbm = P.fbm, post = P.post;
const H = c => typeof c === 'string' ? hex(c) : c;
const rgbs = c => `rgb(${clamp(c[0], 0, 255) | 0},${clamp(c[1], 0, 255) | 0},${clamp(c[2], 0, 255) | 0})`;
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const shade = (c, d) => [c[0] + d, c[1] + d, c[2] + d];
const rampc = (stops, t) => { t = clamp(t, 0, 1) * (stops.length - 1); const i = Math.min(stops.length - 2, Math.floor(t)); return mixc(stops[i], stops[i + 1], t - i); };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gridPts = (r, step, pad = 6) => { const a = []; for (let y = -pad; y < SZ + pad; y += step) for (let x = -pad; x < SZ + pad; x += step) a.push([x + (r() - .5) * step, y + (r() - .5) * step]); return shuffle(a, r); };
// one brush for all three, set up differently each time: bristle count, taper, ragged ends, cap
const brush = (g, x, y, a, len, w, c, r, { n = 0, amt = 14, alpha = 1, cap = 'round', curve = 0, taper = 0, rag = .2 } = {}) => {
  n = n || Math.max(3, Math.round(w * 1.3)); const ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca; g.lineCap = cap; g.lineWidth = w / n * 1.7;
  for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - .5 : 0, o = u * w, tp = 1 - taper * 4 * u * u, l0 = len * (-.5 * tp + r() * rag * .5), l1 = len * (.5 * tp - r() * rag * .5);
    g.strokeStyle = rgbs(shade(c, (r() - .5) * amt)); g.globalAlpha = alpha * (.8 + r() * .2);
    g.beginPath(); g.moveTo(x + ca * l0 + nx * o, y + sa * l0 + ny * o); g.quadraticCurveTo(x + nx * (o + curve), y + ny * (o + curve), x + ca * l1 + nx * o, y + sa * l1 + ny * o); g.stroke(); }
  g.globalAlpha = 1; };
P.brush = brush;

/* ---------- Impression: after Monet's Valley of the Creuse at sunset. A glowing sky that runs violet to rose to gold, dark hills flecked with every colour but black, short comma strokes of broken colour. ---------- */
set('impression', (g, S) => {
  const r = mulberry(5101), n = vn2(5102), n1 = P.noise1(5106);
  const far = P.ridge({ base: 146, depth: 46, power: 1, rough: 9, seed: 5103 }), near = P.ridge({ base: 170, depth: 86, power: 1.25, rough: 10, seed: 5104 }), fg = x => 264 + (n1(x / 46) - .5) * 9;
  const sun = [150, 156], SKY = ['#44589c', '#6a68a8', '#a878a2', '#e58c80', '#f5ae66', '#fbe094'].map(H);
  const zone = (x, y) => y > fg(x) ? 3 : y > near(x) ? 2 : y > far(x) ? 1 : 0;
  const ref = (x, y) => { const z = zone(x, y);
    if (z === 0) { const d = Math.hypot(x - sun[0], y - sun[1]); return mixc(rampc(SKY, y / 190 + (fbm(n, x / 70, y / 12, 3) - .5) * .34), [255, 242, 186], .8 * Math.exp(-d / 36)); }
    if (z === 1) { const d = y - far(x); return mixc(rampc(['#8c6ca4', '#6c64a4', '#565c98'].map(H), d / 50 + (fbm(n, x / 30, y / 30, 2) - .5) * .5), [244, 152, 108], .65 * Math.exp(-d / 7)); }
    if (z === 2) { const d = y - near(x), k = fbm(n, x / 26 + 9, y / 26, 3), face = Math.exp(-d / 13) * (1 - Math.abs(x - 150) / 200); return mixc(rampc(['#2a3460', '#3e2a52', '#5c2c40', '#2c4c48', '#483064'].map(H), k * 1.4 - .2), [204, 98, 54], .75 * face); }
    return rampc(['#58764a', '#8a9a54', '#d0a85e', '#e4a088'].map(H), fbm(n, x / 30, y / 8, 2) * 1.2 - .1 + .3 * Math.exp(-Math.abs(x - 150) / 60)); };
  const ACC = [['#f6a0b0', '#a092d6', '#ffeea0', '#8cc4c8'], ['#6e78c8', '#dc8296', '#78a0aa'], ['#3446aa', '#962846', '#24785a', '#dc783c'], ['#dc4632', '#f0c85a', '#5a8c5a', '#c88cbe']].map(a => a.map(H));
  const ang = (x, y) => { const z = zone(x, y); if (z === 0) { const d = Math.hypot(x - sun[0], y - sun[1]), w = Math.exp(-d * d / 2600), t = Math.atan2(y - sun[1], x - sun[0]) + PI / 2, b = .14 * Math.sin(x / 50 + y / 30); return Math.atan2(Math.sin(b) * (1 - w) + Math.sin(t) * w * (Math.cos(t) < 0 ? -1 : 1), Math.cos(b) * (1 - w) + Math.abs(Math.cos(t)) * w); }
    if (z === 1) return slope(far, x); if (z === 2) return slope(near, x) + (x < 150 ? .38 : -.38); return 0; };
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ); post(g, (d, i, x, y) => { const c = ref(x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; });
  const layer = (step, len, w, alpha, acc, keep = 1) => gridPts(r, step).forEach(([x, y]) => { if (r() > keep) return; const z = zone(x, y); let c = ref(x, y); if (r() < acc) { const A = ACC[z]; c = mixc(c, A[Math.floor(r() * A.length)], .3 + r() * .3); }
    brush(g, x, y, ang(x, y) + (r() - .5) * .5, len * (.8 + r() * .4), w, c, r, { alpha, taper: .7, curve: (r() - .5) * 3, amt: 12 }); });
  layer(8, 15, 7, .95, .15); layer(5.5, 10, 4.4, .9, .4);
  // the sun: a small disc of thick pale paint with a hot rim
  for (let k = 0; k < 26; k++) { const a = r() * TAU, d = 10 + r() * 6; brush(g, sun[0] + Math.cos(a) * d, sun[1] + Math.sin(a) * d, a + PI / 2, 8, 3.6, H(r() < .5 ? '#f8a04c' : '#fbc86a'), r, { taper: .7, alpha: .9 }); }
  for (let k = 0; k < 16; k++) { const a = r() * TAU, d = r() * 7; brush(g, sun[0] + Math.cos(a) * d, sun[1] + Math.sin(a) * d, a + PI / 2, 7, 4, H(r() < .6 ? '#fff6cc' : '#ffe890'), r, { taper: .7 }); }
  // last touches: small bright accents, kept off the sun
  gridPts(r, 7).forEach(([x, y]) => { const z = zone(x, y), A = ACC[z]; if (r() > (z === 0 ? .2 : .42) || Math.hypot(x - sun[0], y - sun[1]) < 17) return; brush(g, x, y, ang(x, y) + (r() - .5) * .5, 7 + r() * 4, 2.8, mixc(ref(x, y), A[Math.floor(r() * A.length)], z === 0 ? .3 + r() * .2 : .5 + r() * .3), r, { alpha: .88, taper: .7, amt: 10 }); });
  post(g, (d, i, x, y) => { const k = (n(x * 1.9, y * 1.9) - .5) * 10 + ((Math.floor(x * 1.6) + Math.floor(y * 1.6)) % 2 ? 1.5 : -1.5); d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});

/* ---------- Impasto: after Van Gogh's Starry Night and Wheatfield with Cypresses. Ropes of thick paint laid end to end along the currents of the sky; each dash has its own shadow and its own shine. ---------- */
set('impasto', (g, S) => {
  const r = mulberry(5201), n = vn2(5202);
  const far = P.ridge({ base: 156, depth: 46, power: 1, rough: 11, seed: 5203 }), near = P.ridge({ base: 204, depth: 62, power: 1.5, rough: 6, seed: 5205 });
  const sun = [150, 98], VORT = [[150, 98, 54, 1], [50, 60, 36, -1], [252, 64, 34, 1]];
  const zone = (x, y) => y > near(x) ? 2 : y > far(x) ? 1 : 0;
  g.fillStyle = '#000'; g.fillRect(0, 0, SZ, SZ); post(g, (d, i, x, y) => { const z = zone(x, y), c = z === 0 ? [20, 50, 112] : z === 1 ? [30, 40, 104] : [150, 100, 30]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; });
  const skyAng = (x, y) => { const b = .38 * Math.sin(x / 38 + y / 22); let vx = Math.cos(b), vy = Math.sin(b); VORT.forEach(([cx, cy, R, s]) => { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1, w = Math.exp(-d * d / (R * R) * 1.1); vx = vx * (1 - w) + (-dy / d) * s * w; vy = vy * (1 - w) + (dx / d) * s * w; }); return Math.atan2(vy, vx); };
  const occ = new Uint8Array(84 * 84), oi = (x, y) => { const i = Math.floor((x + 16) / 4), j = Math.floor((y + 16) / 4); return i < 0 || j < 0 || i > 83 || j > 83 ? -1 : j * 84 + i; };
  const free = (x, y) => { const k = oi(x, y); return k >= 0 && !occ[k]; }, mark = (x, y) => { const k = oi(x, y); if (k >= 0) occ[k] = 1; };
  const dash = (x, y, a, len, w, c) => { const ca = Math.cos(a), sa = Math.sin(a), x1 = x + ca * len, y1 = y + sa * len, bend = (r() - .5) * 2.4, s = ca >= 0 ? 1 : -1;
    const path = () => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x1) / 2 - sa * bend, (y + y1) / 2 + ca * bend, x1, y1); };
    g.lineCap = 'round'; g.globalAlpha = .55; g.strokeStyle = '#0a1030'; g.lineWidth = w; g.save(); g.translate(.8, 1.1); path(); g.stroke(); g.restore();
    g.globalAlpha = 1; g.strokeStyle = rgbs(c); path(); g.stroke();
    [-1, 0, 1].forEach(k => { g.strokeStyle = rgbs(shade(c, (r() - .5) * 40)); g.lineWidth = w * .2; g.globalAlpha = .7; g.save(); g.translate(-sa * k * w * .27, ca * k * w * .27); path(); g.stroke(); g.restore(); });
    g.globalAlpha = .5; g.strokeStyle = '#fffdf0'; g.lineWidth = .6; g.save(); g.translate(sa * s * w * .36, -ca * s * w * .36); path(); g.stroke(); g.restore(); g.globalAlpha = 1; };
  const run = (inZone, ang, pal, { step = 6, len = 11, w = 4.4, maxN = 5 } = {}) => gridPts(r, step, 10).forEach(([x, y]) => { if (!inZone(x, y) || !free(x, y)) return; const c = pal(x, y), N = 1 + Math.floor(r() * maxN);
    for (let k = 0; k < N; k++) { if (!inZone(x, y)) break; const a = ang(x, y), ca = Math.cos(a), sa = Math.sin(a); if (k > 0 && !free(x + ca * len / 2, y + sa * len / 2)) break;
      dash(x, y, a, len, w, shade(c, (r() - .5) * 22)); for (let t = 0; t <= 1; t += .25) mark(x + ca * len * t, y + sa * len * t); x += ca * (len + 2.4); y += sa * (len + 2.4); } });
  const pick = a => H(a[Math.floor(r() * a.length)]);
  const skyPal = (x, y) => { const d = Math.hypot(x - sun[0], y - sun[1]); if (d < 15) return pick(['#f7c21e', '#f29a1a', '#f9d040']); if (d < 30) return pick(['#f6dc5a', '#fbeea0', '#f4c838']); if (d < 47) return pick(['#e8e6b0', '#b6dcd0', '#f6dc5a', '#d8ecd8']);
    for (const [cx, cy, R] of VORT.slice(1)) { const dv = Math.hypot(x - cx, y - cy); if (dv < R * .3) return pick(['#f6dc5a', '#fbeea0']); if (dv < R * .62) return pick(['#e9f0e0', '#bfe0e0', '#f1e8b0']); }
    return fbm(n, x / 46, y / 24, 3) > .55 ? pick(['#e9f0e0', '#bfe0e0', '#9fd0d8', '#d8e4c0']) : pick(['#1f4f9a', '#2a66b4', '#3a84c8', '#173a7a', '#4a9ad0']); };
  run((x, y) => zone(x, y) === 0, skyAng, skyPal); run((x, y) => zone(x, y) === 0, skyAng, skyPal, { step: 4, len: 7, w: 3.6, maxN: 1 });
  const hillAng = (x, y) => slope(far, x) + .12 * Math.sin(y / 9);
  run((x, y) => zone(x, y) === 1, hillAng, () => r() < .08 ? pick(['#c86a8a', '#7fc0b0']) : pick(['#3b4fa8', '#5a5fc0', '#2f3f88', '#4a7fb8', '#6f6fd0']), { len: 10 }); run((x, y) => zone(x, y) === 1, hillAng, () => pick(['#3b4fa8', '#2f3f88', '#5a5fc0']), { step: 4, len: 6, w: 3.4, maxN: 1 });
  // a village in the notch
  [[124, 8, 7], [136, 9, 8], [149, 8, 10], [161, 10, 7], [173, 8, 8]].forEach(([x, w, h], k) => { const y = far(x) + 26 + (k % 2) * 5; g.fillStyle = k === 2 ? '#32488a' : '#3f5ea8'; g.strokeStyle = '#0c1230'; g.lineWidth = 1.2; g.fillRect(x - w / 2, y - h, w, h); g.strokeRect(x - w / 2, y - h, w, h);
    g.fillStyle = '#16204e'; g.beginPath(); g.moveTo(x - w / 2 - 1, y - h); g.lineTo(x, y - h - (k === 2 ? 16 : 5)); g.lineTo(x + w / 2 + 1, y - h); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#f6d23a'; g.fillRect(x - 1.2, y - h + 2.2, 2.4, 2.4); });
  const wheatAng = (x, y) => slope(near, x) + .5 * Math.sin(x / 17 + y / 9);
  const wheatPal = () => r() < .1 ? pick(['#6a8f3a', '#4f7a3a']) : pick(['#e8b83a', '#f3d45a', '#d99a2e', '#c98a2a', '#f1e08a']);
  run((x, y) => zone(x, y) === 2, wheatAng, wheatPal, { len: 10, w: 4.2 }); run((x, y) => zone(x, y) === 2, wheatAng, wheatPal, { step: 4, len: 6, w: 3.4, maxN: 1 });
  // dark contours along both ridges
  for (let x = -8; x < 308; x += 10.5) { dash(x, far(x), slope(far, x), 9, 2.8, H('#10183f')); dash(x + 3, near(x + 3), slope(near, x + 3), 9, 2.8, H('#2a2f1c')); }
  // the cypress: a dark flame
  const bx = 56, by = near(56) + 12; for (let i = 0; i < 150; i++) { const t = r(), y = by - t * 132, hw = 15 * Math.pow(Math.sin(PI * Math.min(1, t * 1.04 + .02)), .7) * (1 - t * .25) + 1, u = (r() - .5) * 2, x = bx + u * hw + Math.sin(y / 14) * 3;
    dash(x, y, -PI / 2 + u * .5 + Math.sin(y / 11 + u * 2) * .45, 9 + r() * 5, 3.6, pick(['#12301f', '#1c4a2c', '#0e2418', '#2f6a3a', '#152a3a', '#0b1a14', '#6a5a22'])); }
  grain(g, .04);
});

/* ---------- Fauve: after Derain's Mountains at Collioure. Wide flat bricks of pure colour with bare canvas between them: red hills, a green and blue valley, Prussian-blue contours, trees with crimson trunks. ---------- */
set('fauve', (g, S) => {
  const r = mulberry(5301), n = vn2(5302), n1 = P.noise1(5306);
  const far = P.ridge({ base: 112, depth: 82, power: 1, rough: 8, seed: 5303 }), near = P.ridge({ base: 178, depth: 78, power: 1.3, rough: 5, seed: 5305 }), fg = x => 268 + (n1(x / 50) - .5) * 10;
  const sun = [150, 132], CAN = '#f1e9d6';
  g.fillStyle = CAN; g.fillRect(0, 0, SZ, SZ);
  const zone = (x, y) => y > fg(x) ? 3 : y > near(x) ? 2 : y > far(x) ? 1 : 0;
  const patch = (arr, x, y, f = 64) => r() < .07 ? H(arr[Math.floor(r() * arr.length)]) : H(arr[Math.floor(clamp(fbm(n, x / f, y / f, 2) * 1.7 - .35, 0, .999) * arr.length)]);
  const pal = (x, y) => { const z = zone(x, y), d = Math.hypot(x - sun[0], y - sun[1]);
    if (z === 0) return d < 58 ? patch(['#f9e46a', '#f6b83a', '#fbd04a', '#f59a3a'], x, y, 34) : y < 50 ? patch(['#1f8f9a', '#2aa6a0', '#3f8fd0', '#2f7fc0'], x, y) : y < 96 ? patch(['#3fb8a8', '#f29ab0', '#8fd0c0', '#f6d24a', '#2aa6a0'], x, y, 50) : patch(['#f29ab0', '#f6b83a', '#f9e46a', '#f59a3a'], x, y, 44);
    if (z === 1) return x < 150 ? patch(['#e8402a', '#f0603a', '#f29ab0', '#f59a3a', '#d8243a'], x, y, 52) : patch(['#d8243a', '#e83a6a', '#8a4fc0', '#f0603a', '#f29ab0'], x, y, 52);
    if (z === 2) return x < 150 ? patch(['#0f7a6a', '#1f9a5a', '#a8d040', '#2aa66a', '#177a9a'], x, y, 48) : patch(['#2a3fc0', '#3f6fe0', '#7a3fb0', '#1f8fb0', '#2a3fc0'], x, y, 48);
    return patch(['#f6d24a', '#f6b83a', '#a8d040', '#f9e46a', '#f0603a'], x, y, 40); };
  const ang = (x, y) => { const z = zone(x, y); if (z === 0) { const d = Math.hypot(x - sun[0], y - sun[1]); return d < 58 ? Math.atan2(y - sun[1], x - sun[0]) + PI / 2 : .25 * Math.sin(x / 40 + y / 25); } if (z === 1) return slope(far, x); if (z === 2) return slope(near, x) * .8; return -PI / 2 + (x - 150) / 400; };
  const brick = (x, y, a, len, w, c) => brush(g, x, y, a, len, w, c, r, { n: Math.round(w * .8), amt: 9, cap: 'butt', rag: .18, alpha: 1 });
  gridPts(r, 11).forEach(([x, y]) => { if (Math.hypot(x - sun[0], y - sun[1]) < 31) return; brick(x, y, ang(x, y) + (r() - .5) * .22, 15 + r() * 4, 8 + r() * 1.4, pal(x, y)); });
  // the sun: solid vermilion, brushed round and round, ringed in its complement
  g.fillStyle = '#e8402a'; circ(g, sun[0], sun[1], 25); g.fill();
  for (let k = 0; k < 40; k++) { const a = r() * TAU, d = 4 + r() * 18; brick(sun[0] + Math.cos(a) * d, sun[1] + Math.sin(a) * d, a + PI / 2, 11, 5.4, H(['#e8402a', '#f0603a', '#d8243a', '#f26a2a'][Math.floor(r() * 4)])); }
  for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + .2; if (k % 3 === 2) continue; brick(sun[0] + Math.cos(a) * 30, sun[1] + Math.sin(a) * 30, a + PI / 2, 15, 3.6, H('#0f7a6a')); }
  // Prussian-blue contours, broken
  const line = (f, x0, x1) => { for (let x = x0; x < x1; x += 15) { if (r() < .12) continue; brick(x + r() * 3, f(x) + (r() - .5) * 2, slope(f, x), 12.5, 3.4, H('#1a2a7a')); } };
  line(far, -6, 306); line(near, -6, 306); line(fg, -6, 306);
  // trees with crimson trunks
  [[44, 1], [98, .8], [212, .85], [262, 1.05]].forEach(([tx, s]) => { const ty = fg(tx) + 16, lean = (r() - .5) * 14, top = ty - 54 * s;
    g.lineCap = 'round'; g.strokeStyle = '#1a2a7a'; g.lineWidth = 6.4 * s; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + lean, ty - 26 * s, tx + lean * .4, top + 6); g.stroke(); g.strokeStyle = '#d8243a'; g.lineWidth = 4 * s; g.stroke();
    [[-1, -.9], [1, -.7]].forEach(([sd, a]) => { g.strokeStyle = '#d8243a'; g.lineWidth = 2.6 * s; g.beginPath(); g.moveTo(tx + lean * .5, ty - 30 * s); g.lineTo(tx + lean * .5 + sd * 13 * s, ty - 44 * s); g.stroke(); });
    for (let k = 0; k < 16; k++) { const a = r() * TAU, d = Math.sqrt(r()) * 20 * s, x = tx + lean * .4 + Math.cos(a) * d * 1.25, y = top + Math.sin(a) * d * .8; brick(x, y, a + PI / 2 + (r() - .5), 11 * s, 6 * s, H(['#1f4fb0', '#0f7a6a', '#2aa66a', '#173a8a', '#1f8f9a', '#a8d040'][Math.floor(r() * 6)])); } });
  post(g, (d, i, x, y) => { const k = (n(x * 1.7, y * 1.7) - .5) * 9 + ((Math.floor(x * 1.5) + Math.floor(y * 1.5)) % 2 ? 1.6 : -1.6); d[i] += k; d[i + 1] += k; d[i + 2] += k; });
});
})();
