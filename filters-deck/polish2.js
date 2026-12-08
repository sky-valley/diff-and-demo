/* Polished cards 13-24. Each style reads "Sky Valley" in its own way. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };

/* Blackout: a printed page. Everything that is land is blacked out with marker; the sky survives as words, and the sun is a few words circled in pencil. */
set('blackout', (g) => {
  const r = mulberry(14); g.fillStyle = '#f1e8d6'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(120,90,50,${(r() * .3).toFixed(2)})`; g.fillRect(r() * SZ, r() * SZ, r() * 1.4 + .4, r() * 1.4 + .4); }
  const land = P.ridge({ base: 150, depth: 100, power: 1.4, rough: 8, seed: 141 });
  const words = []; for (let y = 16; y < 292; y += 10) { let x = 14; while (x < 286) { const w = 5 + Math.floor(r() * 6) * 4; if (x + w > 286) break; words.push([x, y, w]); x += w + 4; } }
  g.fillStyle = 'rgba(60,50,40,.62)'; words.forEach(([x, y, w]) => { for (let k = 0; k < w; k += 3.2) g.fillRect(x + k, y - 3 + (r() < .3 ? -1 : 0), 2.4, 4 + (r() < .25 ? 2 : 0)); });
  g.fillStyle = '#141210';
  for (let y = 16; y < 292; y += 10) { let run = null; for (let x = 10; x <= 290; x += 2) { const dark = y + 2 > land(x); if (dark && run === null) run = x; if ((!dark || x >= 290) && run !== null) { poly(g, jitter(rectPts(run - 2, y - 6, x + 2, y + 4), y * 7 + run, 1.4, 5)); g.fill(); run = null; } } }
  g.strokeStyle = '#3a3632'; g.lineWidth = 2; g.lineCap = 'round'; const ring = []; for (let a = 0; a < TAU * 1.08; a += .15) ring.push([150 + Math.cos(a) * (30 + Math.sin(a * 3) * 2), 92 + Math.sin(a) * 18]); strokeLine(g, ring);
  grain(g, .14);
});

/* Screen Print: a bold two-screen poster. One huge terracotta sun, two slate slopes meeting in a V, a darker overprint where they cross. */
set('screen', (g) => {
  g.fillStyle = '#f2e9da'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  g.fillStyle = '#e9c9a1'; g.fillRect(0, 0, SZ, 200);
  g.fillStyle = '#d0703f'; poly(g, jitter(circlePts(150, 160, 86, 80), 2, 1)); g.fill();
  g.save(); g.translate(-1.5, 1); g.fillStyle = 'rgba(63,95,116,.9)'; poly(g, jitter([[-10, 110], [165, 310], [-10, 310]], 3, 1)); g.fill(); poly(g, jitter([[310, 130], [135, 310], [310, 310]], 4, 1)); g.fill(); g.restore();
  g.globalCompositeOperation = 'source-over';
  grain(g, .16);
});

/* Pencil Doodle: how you'd draw it as a kid. Sun with rays, a zigzag of mountains, a winding path, two birds, scribble colour. */
set('doodle', (g) => {
  g.fillStyle = '#f7f1e4'; g.fillRect(0, 0, SZ, SZ); g.lineCap = 'round'; g.lineJoin = 'round'; const r = mulberry(16);
  const pen = (pts, col, seed, w = 1.6, closed = false) => { for (let k = 0; k < 2; k++) { g.strokeStyle = col; g.globalAlpha = .8; g.lineWidth = w; poly(g, closed ? jitter(pts, seed + k * 50, 2.2, 8) : P.jopen(pts, seed + k * 50, 2.2, 8), closed); g.stroke(); } g.globalAlpha = 1; };
  const scrib = (pts, col, seed, step = 4, ang = -.6) => P.clip(g, pts, () => { const rr = mulberry(seed); g.strokeStyle = col; g.lineWidth = 1.2; g.globalAlpha = .6; g.beginPath(); for (let u = -320; u < 640; u += step) { g.moveTo(u, -10 + rr() * 6); g.lineTo(u + Math.tan(ang) * -320, 320 + rr() * 6); } g.stroke(); g.globalAlpha = 1; });
  const zig = [[-10, 150], [40, 110], [80, 160], [120, 120], [150, 210], [185, 115], [225, 165], [262, 105], [310, 150]];
  scrib([...zig, [310, 310], [-10, 310]], '#6f9a5c', 2, 5, .5);
  g.fillStyle = '#f7f1e4'; const path = []; for (let y = 210; y <= 300; y += 5) { const t = (y - 210) / 90; path.push([150 + Math.sin(t * 5) * 22 * t - (2 + t * 18), y]); } for (let y = 300; y >= 210; y -= 5) { const t = (y - 210) / 90; path.push([150 + Math.sin(t * 5) * 22 * t + (2 + t * 18), y]); }
  poly(g, path); g.fill(); scrib(path, '#e3b36a', 5, 3.5, -.2);
  scrib(circlePts(60, 62, 26), '#f2a03d', 1, 3); pen(circlePts(60, 62, 28, 30), '#e2683c', 3, 1.8, true);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; pen([[60 + Math.cos(a) * 36, 62 + Math.sin(a) * 36], [60 + Math.cos(a) * 46, 62 + Math.sin(a) * 46]], '#e2683c', 30 + i, 1.5); }
  pen(zig, '#3f6e4e', 4, 2); pen(path.slice(0, 19), '#a0703a', 6, 1.2); pen(path.slice(19), '#a0703a', 7, 1.2);
  [[200, 58], [232, 74]].forEach(([x, y], i) => pen([[x - 9, y + 3], [x - 3, y - 3], [x, y], [x + 3, y - 3], [x + 9, y + 3]], '#4d79a8', 20 + i, 1.4));
  pen([[160, 46], [178, 40], [196, 44], [210, 36], [226, 42]], '#9cb7d8', 25, 1.2);
  grain(g, .1);
});

/* Seed Sea: thousands of porcelain seeds laid by hand. Their tone draws the valley; their direction follows the slopes. */
set('seeds', (g) => {
  g.fillStyle = '#33261c'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(17);
  const far = P.ridge({ base: 140, depth: 60, power: 1, rough: 10, seed: 161 }), near = P.ridge({ base: 190, depth: 90, power: 1.5, rough: 6, seed: 163 });
  for (let y = 2; y < SZ + 4; y += 4.8) for (let x = (y / 4.8 % 2) * 3; x < SZ + 4; x += 5.8) {
    const xx = x + (r() - .5) * 1.4, yy = y + (r() - .5) * 1.4, ds = Math.hypot(xx - 150, yy - 120);
    let v, ang, base = [240, 224, 200];
    if (yy > near(xx)) { v = .22 + r() * .08; ang = Math.atan2(near(xx + 3) - near(xx - 3), 6); }
    else if (yy > far(xx)) { v = .5 + r() * .08; ang = Math.atan2(far(xx + 3) - far(xx - 3), 6); }
    else { v = ds < 28 ? 1 : .62 + clamp(1 - ds / 220) * .35; ang = Math.atan2(yy - 120, xx - 150) + PI / 2; if (ds < 28) base = [248, 210, 140]; }
    g.save(); g.translate(xx, yy); g.rotate(ang + (r() - .5) * .5);
    g.fillStyle = `rgb(${base.map(c => Math.round(c * v)).join(',')})`; g.beginPath(); g.ellipse(0, 0, 2.7, 1.6, 0, 0, TAU); g.fill();
    g.strokeStyle = `rgba(40,30,24,${.2 + (1 - v) * .3})`; g.lineWidth = .5; g.beginPath(); g.moveTo(-1.7, 0); g.lineTo(1.7, 0); g.stroke(); g.restore();
  }
});

/* Stitched: an embroidery hoop on linen. Satin-stitch hills, a padded sun, running-stitch clouds. */
set('stitched', (g) => {
  g.fillStyle = '#e7dcc4'; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = 'rgba(150,130,95,.2)'; g.lineWidth = .5; for (let i = 0; i < SZ; i += 2.2) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
  const R = 118, hoop = circlePts(150, 150, R, 120);
  P.clip(g, hoop, () => {
    g.fillStyle = '#f1e9d6'; g.fillRect(0, 0, SZ, SZ);
    const fill = (pts, col, ang, gap, seed) => P.clip(g, pts, () => { const rr = mulberry(seed), ca = Math.cos(ang), sa = Math.sin(ang); g.strokeStyle = col; g.lineWidth = 1.9; g.lineCap = 'round'; for (let u = -430; u < 430; u += gap) { g.beginPath(); g.moveTo(150 + ca * -430 - sa * u + rr() * 2, 150 + sa * -430 + ca * u); g.lineTo(150 + ca * 430 - sa * u, 150 + sa * 430 + ca * u + rr() * 2); g.stroke(); } });
    const far = P.ridge({ base: 140, depth: 55, power: 1, rough: 8, seed: 171 }), mid = P.ridge({ base: 170, depth: 70, power: 1.3, rough: 6, seed: 173 }), near = P.ridge({ base: 205, depth: 90, power: 1.8, rough: 4, seed: 175 });
    fill(circlePts(150, 118, 26, 40), '#d9a640', .3, 1.9, 1); fill(P.under(far), '#9aa66a', 1.1, 2.3, 2); fill(P.under(mid), '#6f8a52', -1.1, 2.2, 3); fill(P.under(near), '#3f5f42', .9, 2.1, 4);
    g.strokeStyle = '#8a3b26'; g.lineWidth = 1.6; g.setLineDash([3, 1.5]); poly(g, circlePts(150, 118, 27, 40)); g.stroke();
    g.strokeStyle = '#2c2a3d'; [far, mid, near].forEach(f => strokeLine(g, P.line(f, 30, 270, 4)));
    g.strokeStyle = '#8fa8c0'; g.lineWidth = 1.4; g.setLineDash([4, 3]); [[80, 74, 40], [190, 60, 34]].forEach(([x, y, w]) => { g.beginPath(); g.moveTo(x - w / 2, y); g.bezierCurveTo(x - w / 4, y - 12, x + w / 4, y - 12, x + w / 2, y); g.stroke(); }); g.setLineDash([]);
  });
  g.strokeStyle = '#b8895a'; g.lineWidth = 9; circ(g, 150, 150, R + 4); g.stroke(); g.strokeStyle = '#9a6e44'; g.lineWidth = 2; circ(g, 150, 150, R + 9); g.stroke();
  g.fillStyle = '#9a6e44'; g.fillRect(140, 18, 20, 14); g.fillStyle = '#c9a06a'; g.fillRect(143, 14, 14, 6);
});

/* Cyanotype: a sun print. Grasses laid on the paper come out white against Prussian blue, the valley beyond in softer blues. */
set('cyano', (g) => {
  g.fillStyle = '#f3ede0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(19);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 12, seed: 181 }), near = P.ridge({ base: 185, depth: 70, power: 1.4, rough: 8, seed: 183 });
  const img = pixels(SZ, (x, y) => { let c = [18, 44, 92]; if (y > far(x)) c = [42, 82, 140]; if (y > near(x)) c = [28, 62, 116]; if (Math.hypot(x - 150, y - 120) < 30) c = [190, 208, 222]; const n = (r() - .5) * 16; return [c[0] + n, c[1] + n, c[2] + n]; });
  g.save(); poly(g, jitter(rectPts(18, 16, 282, 284), 7, 7, 4)); g.clip(); g.drawImage(img, 0, 0);
  g.strokeStyle = 'rgba(240,244,246,.9)'; g.lineCap = 'round';
  for (let i = 0; i < 26; i++) { let x = 10 + r() * 280, y = 300, a = -PI / 2 + (r() - .5) * .5, len = 60 + r() * 90; g.lineWidth = 1.1 + r() * .8; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < len; s += 4) { a += (r() - .5) * .08; x += Math.cos(a) * 4; y += Math.sin(a) * 4; g.lineTo(x, y); if (r() < .12) { const side = r() < .5 ? -1 : 1; g.moveTo(x, y); g.lineTo(x + side * 9, y - 7); g.moveTo(x, y); } } g.stroke(); }
  g.restore();
  g.globalAlpha = .35; g.strokeStyle = '#1f4b85'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { const y = 10 + r() * 10 + (i > 6 ? 266 : 0), x = 20 + r() * 250; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - .5) * 2); g.stroke(); }
  g.globalAlpha = 1; grain(g, .14);
});

/* Albumen: a Victorian cabinet card. An oval sepia view of the valley, mounted on card with a gilt edge. */
set('albumen', (g) => {
  g.fillStyle = '#e4d3b4'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(20);
  g.fillStyle = '#5a3b22'; g.fillRect(26, 18, 248, 264); g.fillStyle = '#efe1c4'; g.fillRect(30, 22, 240, 256); g.strokeStyle = '#b8924a'; g.lineWidth = 1.2; g.strokeRect(36, 28, 228, 244);
  const far = P.ridge({ base: 70, depth: 45, power: 1, rough: 6, seed: 191 }), near = P.ridge({ base: 100, depth: 70, power: 1.6, rough: 4, seed: 193 });
  const W = 180, H = 200, stops = ['#3b2414', '#83552f', '#cfa877', '#f2e2c4'].map(hex);
  const ramp = v => { const t = clamp(v) * 3, i = Math.min(2, Math.floor(t)), f = t - i; return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f); };
  const img = pixels(W, (x, y0) => { const y = y0 * H / W, X = x / W * 300; let v = .78 - y / 500; if (Math.hypot(x - 90, y - 60) < 16) v = .97; if (y > far(X) * .9 + 40) v = .5; if (y > near(X) * .9 + 40) v = .2;
    const e = Math.hypot((x - 90) / 90, (y - 100) / 100), f = clamp((e - .75) / .25), c = ramp(v + (r() - .5) * .04); return c.map((cc, k) => cc + ([239, 225, 196][k] - cc) * f); });
  g.save(); g.beginPath(); g.ellipse(150, 140, 90, 100, 0, 0, TAU); g.clip(); g.drawImage(img, 0, 0, W, W, 60, 40, 180, 200); g.restore();
  g.strokeStyle = '#b8924a'; g.lineWidth = 1; g.beginPath(); g.ellipse(150, 140, 92, 102, 0, 0, TAU); g.stroke();
  g.fillStyle = '#9a7a4a'; g.fillRect(118, 256, 64, 1);
  grain(g, .14);
});

/* Gouache: a matte poster painting. Stacked ridges in flat opaque paint, a big sky of painted cloud banks, the sun low in the notch. */
set('gouache', (g) => {
  const r = mulberry(21);
  const coat = (pts, col, dry) => { g.fillStyle = col; poly(g, pts); g.fill(); P.clip(g, pts, () => { g.strokeStyle = dry; g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const y = r() * SZ, x = r() * SZ; g.globalAlpha = .15 + r() * .2; g.lineWidth = .6 + r() * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + r() * 40, y + (r() - .5) * 3); g.stroke(); } g.globalAlpha = 1; }); };
  coat(rectPts(-10, -10, 310, 320), '#e7b48c', '#f3d4b4'); coat(rectPts(-10, -10, 310, 60), '#c77d63', '#dc9c80'); coat(rectPts(-10, 60, 310, 110), '#d99778', '#eab496');
  [[60, 84, 70], [210, 70, 90], [130, 104, 60]].forEach(([x, y, w], i) => { const pts = []; for (let a = PI; a <= TAU; a += .2) pts.push([x + Math.cos(a) * w / 2, y + Math.sin(a) * 14 + Math.sin(a * 5 + i) * 3]); coat(pts, '#f1d8bd', '#fbe9d4'); });
  coat(circlePts(150, 168, 30, 40), '#f6d36f', '#fbe6a6');
  [['#b07a5a', 150, 60, 1], ['#8c8f5d', 178, 80, 1.3], ['#5f7552', 210, 90, 1.7], ['#3e5444', 240, 95, 2.4]].forEach(([c, b, d, p], i) => coat(jitter(P.under(P.ridge({ base: b, depth: d, power: p, rough: 8, seed: 200 + i })), 210 + i, 1.4, 8), c, P.mix(c, '#ffffff', .2)));
  grain(g, .12);
});

/* Sketchbook Ink: an open sketchbook. One wobbly ink line runs across both pages; only the sun gets colour. */
set('inkline', (g) => {
  g.fillStyle = '#e2d9c6'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#f7f3ea'; g.fillRect(14, 40, 272, 220); const gut = g.createLinearGradient(140, 0, 160, 0); gut.addColorStop(0, 'rgba(0,0,0,0)'); gut.addColorStop(.5, 'rgba(90,70,40,.18)'); gut.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gut; g.fillRect(130, 40, 40, 220);
  g.fillStyle = 'rgba(60,60,80,.12)'; for (let y = 50; y < 255; y += 10) for (let x = 22; x < 282; x += 10) { circ(g, x, y, .5); g.fill(); }
  g.fillStyle = '#d97757'; poly(g, jitter(circlePts(188, 112, 20, 30), 4, 2.5, 7)); g.fill();
  g.strokeStyle = '#2a2824'; g.lineWidth = 1.4; g.lineCap = 'round'; g.lineJoin = 'round';
  poly(g, jitter(circlePts(185, 110, 21, 34), 3, 1.4, 7)); g.stroke();
  const a = P.ridge({ base: 120, depth: 60, power: 1.1, rough: 14, freq: .05, seed: 211, cx: 160 }), b = P.ridge({ base: 160, depth: 80, power: 1.6, rough: 8, seed: 213, cx: 160 });
  strokeLine(g, P.jopen(P.line(a, 26, 274, 4), 5, 1.2, 6)); strokeLine(g, P.jopen(P.line(b, 26, 274, 4), 6, 1.2, 6));
  g.lineWidth = 1; for (let i = 0; i < 9; i++) { const x = 40 + i * 26, y = b(x) + 8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y + 9); g.stroke(); }
});

/* Overprint: three inks, three shapes. A navy V, a coral sun, a lilac sky, and the new colours where they cross. */
set('overprint', (g) => {
  g.fillStyle = '#f4eee3'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  g.fillStyle = '#c3b0de'; poly(g, jitter(rectPts(24, 24, 276, 200), 1, .8)); g.fill();
  g.fillStyle = '#f0745a'; poly(g, jitter(circlePts(150, 170, 64, 70), 2, .8)); g.fill();
  g.save(); g.translate(2, -1); g.fillStyle = '#1f2a5a'; g.globalAlpha = .88; poly(g, jitter([[24, 120], [150, 240], [276, 120], [276, 276], [24, 276]], 3, .8)); g.fill(); g.restore();
  g.globalCompositeOperation = 'source-over'; grain(g, .22);
});

/* Gingham: an appliqué patch. The valley cut from felt and stitched onto a picnic cloth. */
set('gingham', (g) => {
  g.fillStyle = '#fbf5ea'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = 'rgba(214,82,70,.45)'; for (let x = 0; x < SZ; x += 24) g.fillRect(x, 0, 12, SZ); for (let y = 0; y < SZ; y += 24) g.fillRect(0, y, SZ, 12);
  const patch = []; for (let a = 0; a < TAU; a += .05) { const rr = 96 + Math.sin(a * 2) * 4; patch.push([150 + Math.cos(a) * rr * 1.05, 152 + Math.sin(a) * rr]); }
  g.fillStyle = 'rgba(60,40,30,.18)'; g.save(); g.translate(2, 3); poly(g, patch); g.fill(); g.restore();
  g.fillStyle = '#f6e7cf'; poly(g, patch); g.fill();
  P.clip(g, patch, () => { g.fillStyle = '#f2c35a'; circ(g, 150, 120, 26); g.fill();
    g.fillStyle = '#8fb07a'; poly(g, P.under(P.ridge({ base: 130, depth: 50, power: 1, rough: 0, seed: 1 }))); g.fill();
    g.fillStyle = '#4f7f5a'; poly(g, P.under(P.ridge({ base: 165, depth: 75, power: 1.6, rough: 0, seed: 1 }))); g.fill(); });
  g.strokeStyle = '#7a3b2e'; g.lineWidth = 1.4; g.setLineDash([4, 3]); const inner = patch.map(([x, y]) => [150 + (x - 150) * .93, 152 + (y - 152) * .93]); poly(g, inner); g.stroke();
  poly(g, circlePts(150, 120, 22, 40)); g.stroke(); g.setLineDash([]);
  grain(g, .12);
});

/* Linocut: a three-colour reduction print. Carved sunbeams, gouged hills, a dark river valley. */
set('lino', (g) => {
  g.fillStyle = '#f2e8d5'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(25);
  g.fillStyle = '#e9a24a'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#f2e8d5'; for (let i = 0; i < 22; i++) { const a = PI + .08 + i * (PI - .16) / 21, w = .025; g.beginPath(); g.moveTo(150, 160); g.lineTo(150 + Math.cos(a - w) * 320, 160 + Math.sin(a - w) * 320); g.lineTo(150 + Math.cos(a + w) * 320, 160 + Math.sin(a + w) * 320); g.fill(); }
  g.fillStyle = '#e9a24a'; circ(g, 150, 160, 44); g.fill(); g.fillStyle = '#f2e8d5'; circ(g, 150, 160, 36); g.fill(); g.fillStyle = '#e9a24a'; circ(g, 150, 160, 30); g.fill();
  const far = P.ridge({ base: 140, depth: 70, power: 1.1, rough: 10, seed: 241 }), near = P.ridge({ base: 190, depth: 100, power: 1.7, rough: 6, seed: 243 });
  g.fillStyle = '#c4532f'; poly(g, jitter(P.under(far), 3, 1.2)); g.fill(); g.fillStyle = '#2f3b3a'; poly(g, jitter(P.under(near), 4, 1.2)); g.fill();
  const gouge = (pts, col, n, angFn) => P.clip(g, pts, () => { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * SZ, y = r() * SZ, l = 5 + r() * 12; g.save(); g.translate(x, y); g.rotate(angFn(x) + (r() - .5) * .3); g.beginPath(); g.moveTo(-l / 2, 0); g.quadraticCurveTo(0, -1.3, l / 2, 0); g.quadraticCurveTo(0, 1.3, -l / 2, 0); g.fill(); g.restore(); } });
  gouge(P.under(far), '#e9a24a', 90, x => Math.atan2(far(x + 3) - far(x - 3), 6)); gouge(P.under(near), '#c4532f', 110, x => Math.atan2(near(x + 3) - near(x - 3), 6));
  grain(g, .14);
});
})();
