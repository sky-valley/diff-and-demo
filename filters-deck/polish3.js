/* Polished cards 25-36. Each style reads "Sky Valley" in its own way. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);

/* Mosaic: a Roman floor. Tesserae follow the forms, ringing the sun and running along the slopes, inside a black and white border. */
set('tesserae', (g) => {
  g.fillStyle = '#d8ccb6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(26);
  const far = P.ridge({ base: 150, depth: 60, power: 1, rough: 8, seed: 251 }), near = P.ridge({ base: 190, depth: 80, power: 1.6, rough: 5, seed: 253 });
  const C = { sky: ['#e9cfa4', '#efd9b4', '#e3c393'], sun: ['#e08a2e', '#eda246', '#f2b860'], far: ['#b5643c', '#c27350'], near: ['#4f6e55', '#5d7c60', '#46634c'] };
  const reg = (x, y) => y > near(x) ? 'near' : y > far(x) ? 'far' : Math.hypot(x - 150, y - 140) < 30 ? 'sun' : 'sky';
  const tile = (x, y, a, s) => { if (x < 22 || x > 278 || y < 22 || y > 278) return; const pal = C[reg(x, y)]; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = pal[Math.floor(r() * pal.length)]; poly(g, jitter(rectPts(-s / 2, -s / 2, s / 2, s / 2), (x * 13 + y) | 0, 1.1, 9)); g.fill(); g.restore(); };
  for (let rr = 4; rr < 260; rr += 7.4) { const n = Math.max(6, Math.floor(TAU * rr / 7.4)); for (let i = 0; i < n; i++) { const a = PI + i / n * TAU; const x = 150 + Math.cos(a) * rr, y = 140 + Math.sin(a) * rr; if (y < far(x)) tile(x, y, a, 5.8); } }
  [far, near].forEach((f, k) => { for (let off = 3; off < 160; off += 7.2) for (let x = 20; x < 282; x += 7.2) { const y = f(x) + off; if (k === 0 && y > near(x)) continue; tile(x + (off % 2) * 3, y, slope(f, x), 5.8); } });
  g.fillStyle = '#1f1d1b'; g.fillRect(6, 6, 288, 14); g.fillRect(6, 280, 288, 14); g.fillRect(6, 6, 14, 288); g.fillRect(280, 6, 14, 288);
  g.fillStyle = '#efe4cf'; for (let i = 8; i < 292; i += 10) { [[i, 11], [i, 285], [11, i], [285, i]].forEach(([x, y]) => g.fillRect(x, y, 4, 4)); }
  grain(g, .12);
});

/* Stained Glass: a gothic lancet window. The valley seen through panes of warm glass, held by lead. */
set('glass', (g) => {
  g.fillStyle = '#2a2320'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(27);
  const win = [[62, 292]]; for (let a = PI; a <= PI * 4 / 3 + .001; a += .03) win.push([238 + Math.cos(a) * 176, 170 + Math.sin(a) * 176]); for (let a = PI * 5 / 3; a <= TAU + .001; a += .03) win.push([62 + Math.cos(a) * 176, 170 + Math.sin(a) * 176]); win.push([238, 292]);
  const far = P.ridge({ base: 160, depth: 50, power: 1, rough: 6, seed: 271 }), near = P.ridge({ base: 200, depth: 70, power: 1.6, rough: 4, seed: 273 });
  P.clip(g, win, () => {
    const panes = []; for (let y = 0; y < 300; y += 26) for (let x = 40; x < 260; x += 30) panes.push(jitter(rectPts(x, y, x + 30, y + 26), (x * 7 + y) | 0, 5, 30));
    panes.forEach(p => { const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length; let pal = ['#f2c27a', '#eeb46a', '#f6d496'];
      if (cy > far(cx)) pal = ['#c9643c', '#b9573a', '#d9784c']; if (cy > near(cx)) pal = ['#5f7f4b', '#4f6f42', '#6e8f56']; if (Math.hypot(cx - 150, cy - 130) < 34) pal = ['#fbe6a2', '#f8dc8a'];
      g.fillStyle = pal[Math.floor(r() * pal.length)]; poly(g, p); g.fill(); });
    g.strokeStyle = '#2a2320'; g.lineWidth = 2.6; panes.forEach(p => { poly(g, p); g.stroke(); });
    g.lineWidth = 3.4; strokeLine(g, P.line(far)); strokeLine(g, P.line(near)); circ(g, 150, 130, 34); g.stroke();
    g.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${(r() * .3).toFixed(2)})`; circ(g, r() * SZ, r() * SZ, 6 + r() * 18); g.fill(); } g.globalCompositeOperation = 'source-over';
  });
  g.strokeStyle = '#6a5a4a'; g.lineWidth = 5; poly(g, win); g.stroke();
});

/* Soft Pastel: dusk on toned paper. Broad side strokes, layered bands of sky, the paper tooth showing through everything. */
set('pastel', (g) => {
  g.fillStyle = '#c9b293'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(28); g.lineCap = 'round';
  const far = P.ridge({ base: 150, depth: 55, power: 1, rough: 10, seed: 281 }), near = P.ridge({ base: 190, depth: 85, power: 1.6, rough: 7, seed: 283 });
  const pick = (x, y) => { if (y > near(x)) return ['#4f6650', '#5f7a5c', '#3f5446']; if (y > far(x)) return ['#9a6f6a', '#a87a70', '#8a6a6a']; const d = Math.hypot(x - 150, y - 140); if (d < 26) return ['#fff0c4', '#fbe2a0'];
    return y < 50 ? ['#6f7fa6', '#8090b4'] : y < 95 ? ['#c79ab0', '#d6a8b8', '#b88aa6'] : ['#f0b48c', '#f4c49c', '#e9a07a']; };
  for (let n = 0; n < 7000; n++) { const x = r() * SZ, y = r() * SZ, pal = pick(x, y), above = y < far(x), a = above ? (r() - .5) * .25 : slope(y > near(x) ? near : far, x) + (r() - .5) * .3, l = 8 + r() * 12;
    g.strokeStyle = pal[Math.floor(r() * pal.length)]; g.globalAlpha = .4 + r() * .35; g.lineWidth = 2.2 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(201,178,147,.75)'; for (let i = 0; i < 2600; i++) g.fillRect(r() * SZ, r() * SZ, 1, 1);
});

/* Silhouette: a folk paper-cut. Pines along both slopes, a sun with cut rays, birds, and a lace edge, all from one black sheet. */
set('silhouette', (g) => {
  const ink = '#1c1a1a', paper = '#f3ead8'; g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ); const r = mulberry(29);
  const near = P.ridge({ base: 150, depth: 100, power: 1.5, rough: 4, seed: 291 });
  g.fillStyle = ink; poly(g, P.under(near)); g.fill();
  for (let x = 4; x < 296; x += 9 + r() * 5) { if (Math.abs(x - 150) < 20) continue; const y = near(x) + 2, h = 14 + r() * 14; g.beginPath(); g.moveTo(x, y - h); for (let k = 0; k < 4; k++) { const t = (k + 1) / 4; g.lineTo(x - 2 - t * 6, y - h + t * h); g.lineTo(x - 1, y - h + t * h - 2); } g.lineTo(x + 1, y); for (let k = 3; k >= 0; k--) { const t = (k + 1) / 4; g.lineTo(x + 1, y - h + t * h - 2); g.lineTo(x + 2 + t * 6, y - h + t * h); } g.closePath(); g.fill(); }
  g.beginPath(); g.arc(150, 130, 30, 0, TAU); g.arc(150, 130, 25, 0, TAU, true); g.fill();
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; g.save(); g.translate(150 + Math.cos(a) * 38, 130 + Math.sin(a) * 38); g.rotate(a); g.beginPath(); g.moveTo(0, -2.4); g.lineTo(9, 0); g.lineTo(0, 2.4); g.fill(); g.restore(); }
  g.fillStyle = paper; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; circ(g, 150 + Math.cos(a) * 32, 250 + Math.sin(a) * 14, 3); g.fill(); } circ(g, 150, 250, 7); g.fill();
  g.strokeStyle = ink; g.lineWidth = 1.8; [[70, 60], [90, 48], [216, 72]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 7, y); g.quadraticCurveTo(x - 3, y - 4, x, y); g.quadraticCurveTo(x + 3, y - 4, x + 7, y); g.stroke(); });
  g.fillStyle = ink; for (let i = 0; i < 300; i += 12) { [[i, 0], [i, 294]].forEach(([x, y]) => { g.beginPath(); g.arc(x + 6, y + 3, 6, 0, PI, y > 0); g.fill(); }); }
});

/* Charcoal: a dramatic sky dragged across the paper, the sun lifted out with an eraser, hills smudged dark. */
set('charcoal', (g) => {
  const r = mulberry(30), n1 = P.noise1(301), n2 = P.noise1(303), far = P.ridge({ base: 160, depth: 55, power: 1, rough: 12, seed: 305 }), near = P.ridge({ base: 200, depth: 80, power: 1.5, rough: 8, seed: 307 });
  blit(g, pixels(SZ, (x, y) => { let v = .55 + (n1(x * .02 + y * .05) - .5) * .5 + (n2(x * .06 - y * .01) - .5) * .2 - y / 900; const d = Math.hypot(x - 150, y - 130); v += Math.exp(-d / 40) * .5;
    if (y > far(x)) v = .32 + (n1(x * .05) - .5) * .15; if (y > near(x)) v = .1 + (n2(x * .04 + y * .02) - .5) * .1; const nn = (r() - .5) * .14, c = clamp(v + nn); return [c * 230 + 20, c * 222 + 18, c * 208 + 16]; }), true);
  g.strokeStyle = 'rgba(244,238,226,.85)'; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { g.lineWidth = 4 + r() * 4; g.beginPath(); g.arc(150, 130, 6 + i * 2.4, r() * TAU, r() * TAU + 4); g.stroke(); }
  g.strokeStyle = 'rgba(20,18,16,.8)'; [far, near].forEach((f, k) => { g.lineWidth = 1.6 + k; strokeLine(g, P.jopen(P.line(f), 30 + k, 1.6, 7)); });
  grain(g, .3);
});

/* Ink Wash: a hanging scroll. Tall peaks rising on both sides, mist filling the valley, a lone sun, a red seal. */
set('inkwash', (g, S) => {
  g.fillStyle = '#f2ecdf'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(31);
  const soft = (pts, a, blur) => { g.save(); g.globalAlpha = a; g.shadowColor = '#1f1d1c'; g.shadowBlur = blur * S; g.shadowOffsetX = 2000 * S; g.translate(-2000, 0); g.fillStyle = '#1f1d1c'; poly(g, pts); g.fill(); g.restore(); };
  const peak = (cx, top, w, seed) => { const rr = mulberry(seed), p = [[cx - w, 310]]; for (let t = 0; t <= 1; t += .05) { const x = cx - w + t * 2 * w, h = Math.pow(Math.sin(t * PI), 1.6); p.push([x + (rr() - .5) * 6, 310 - (310 - top) * h + (rr() - .5) * 10]); } p.push([cx + w, 310]); return p; };
  soft(peak(60, 70, 90, 1), .16, 4); soft(peak(250, 90, 90, 2), .16, 4);
  soft(peak(20, 120, 80, 3), .45, 2); soft(peak(290, 110, 70, 4), .45, 2);
  soft(peak(70, 190, 70, 5), .8, 1.2); soft(peak(240, 200, 60, 6), .8, 1.2);
  g.fillStyle = 'rgba(242,236,223,.85)'; g.fillRect(0, 230, SZ, 80); soft(rectPts(-10, 268, 310, 320), .1, 8);
  g.fillStyle = 'rgba(31,29,28,.0)'; g.strokeStyle = 'rgba(31,29,28,.75)'; g.lineWidth = 1.2; circ(g, 150, 92, 16); g.stroke();
  g.fillStyle = '#b8402e'; g.fillRect(268, 20, 14, 18); g.fillStyle = '#f2ecdf'; g.fillRect(271, 23, 3, 12); g.fillRect(276, 23, 3, 5); g.fillRect(276, 30, 3, 5);
  grain(g, .18);
});

/* Cross-stitch: a sampler. The valley in X stitches inside a stitched border of little hearts. */
set('crossstitch', (g) => {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, SZ, SZ); const t = 7.5;
  g.strokeStyle = 'rgba(160,140,110,.22)'; g.lineWidth = .5; for (let i = 0; i < SZ; i += t) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
  const far = P.ridge({ base: 150, depth: 45, power: 1, rough: 0, seed: 1 }), near = P.ridge({ base: 180, depth: 70, power: 1.5, rough: 0, seed: 1 });
  const X = (x, y, c) => { g.strokeStyle = c; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 1.5, y + 1.5); g.lineTo(x + t - 1.5, y + t - 1.5); g.moveTo(x + t - 1.5, y + 1.5); g.lineTo(x + 1.5, y + t - 1.5); g.stroke(); };
  for (let y = 45; y < 255; y += t) for (let x = 45; x < 255; x += t) { const cx = x + t / 2, cy = y + t / 2; let c = null;
    if (Math.hypot(cx - 150, cy - 125) < 24) c = '#e9a136'; else if (cy > near(cx)) c = '#557a4c'; else if (cy > far(cx)) c = '#b05a3a'; else if (cy > 90 && (Math.floor(cx / t) + Math.floor(cy / t)) % 2) c = '#e8b9a0'; if (c) X(x, y, c); }
  const heart = (x, y) => { [[0, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [1, 3]].forEach(([i, j]) => X(x + i * t, y + j * t, '#c0392b')); };
  for (let i = 0; i < 6; i++) { heart(30 + i * 42, 15); heart(30 + i * 42, 262); }
});

/* Red Planet: the valley on Mars. Butterscotch sky, a small blue sunset, two tiny moons, rust slopes, a dusty plain with rover tracks. */
set('mars', (g) => {
  const r = mulberry(33), far = P.ridge({ base: 150, depth: 55, power: 1.1, rough: 10, seed: 331 }), near = P.ridge({ base: 190, depth: 70, power: 1.6, rough: 6, seed: 333 });
  const sk = g.createLinearGradient(0, 0, 0, 220); sk.addColorStop(0, '#c98a66'); sk.addColorStop(1, '#f0cfa8'); g.fillStyle = sk; g.fillRect(0, 0, SZ, SZ);
  const glow = g.createRadialGradient(150, 175, 0, 150, 175, 70); glow.addColorStop(0, 'rgba(170,200,220,.9)'); glow.addColorStop(1, 'rgba(170,200,220,0)'); g.fillStyle = glow; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#f1f5f6'; circ(g, 150, 175, 9); g.fill();
  g.fillStyle = '#efe1cc'; circ(g, 64, 46, 3.2); g.fill(); circ(g, 228, 70, 1.8); g.fill();
  g.fillStyle = '#b4563a'; poly(g, P.under(far)); g.fill(); g.fillStyle = '#7d3524'; poly(g, P.under(near)); g.fill();
  g.fillStyle = 'rgba(200,120,80,.35)'; for (let i = 0; i < 60; i++) { const x = r() * SZ, y = near(x) + 4 + r() * 60; g.beginPath(); g.ellipse(x, y, 2 + r() * 5, 1 + r() * 2, 0, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(60,24,16,.5)'; g.lineWidth = 1; g.setLineDash([2, 2]); [-4, 4].forEach(o => { g.beginPath(); for (let y = 300; y > 236; y -= 4) { const t = (300 - y) / 64; g.lineTo(150 + o * (1 - t * .7) + Math.sin(t * 3) * 20, y); } g.stroke(); }); g.setLineDash([]);
  grain(g, .18);
});

/* Patchwork: a chevron quilt. Rows of V-shaped patches step down like the valley, with an appliquéd sun and a quilting stitch. */
set('quilt', (g) => {
  g.fillStyle = '#f2e8d6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(34), h = 24;
  const rows = ['#e7b8a6', '#f0d2b8', '#e7b8a6', '#f0d2b8', '#e9c4a0', '#c66a4a', '#d98468', '#79966b', '#5f7f55', '#79966b', '#4a6a48', '#5f7f55', '#4a6a48', '#3e5a40'];
  rows.forEach((c, i) => { const y = -40 + i * h; const pts = []; for (let x = -10; x <= 310; x += 30) pts.push([x, y + (Math.abs(((x + 10) % 60) - 30)) * .8]); for (let x = 310; x >= -10; x -= 30) pts.push([x, y + h + (Math.abs(((x + 10) % 60) - 30)) * .8]);
    g.fillStyle = c; poly(g, pts); g.fill(); if (i % 3 === 1) P.clip(g, pts, () => { g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 0; x < SZ; x += 6) for (let yy = y - 10; yy < y + h + 30; yy += 6) { circ(g, x + 3, yy + 3, .8); g.fill(); } }); });
  g.fillStyle = '#e8a33c'; circ(g, 150, 110, 30); g.fill(); g.strokeStyle = '#7a3b2e'; g.lineWidth = 1.2; g.setLineDash([3, 2]); circ(g, 150, 110, 26); g.stroke();
  g.strokeStyle = 'rgba(242,232,214,.8)'; g.lineWidth = .8; rows.forEach((c, i) => { const y = -40 + i * h + h / 2; g.beginPath(); for (let x = -10; x <= 310; x += 30) g.lineTo(x, y + (Math.abs(((x + 10) % 60) - 30)) * .8); g.stroke(); }); g.setLineDash([]);
  grain(g, .12);
});

/* Blind Emboss: no ink at all. Ridge after ridge pressed into the paper, a debossed sun with fine rays. */
set('emboss', (g) => {
  g.fillStyle = '#f5efe4'; g.fillRect(0, 0, SZ, SZ);
  const press = (pts, d = 1.6, w = 2) => { g.save(); g.translate(d, d); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = w; poly(g, pts, false); g.stroke(); g.restore(); g.save(); g.translate(-d * .6, -d * .6); g.strokeStyle = 'rgba(120,100,75,.42)'; g.lineWidth = w * .8; poly(g, pts, false); g.stroke(); g.restore(); };
  const sun = circlePts(150, 112, 30, 90); sun.push(sun[0]); press(sun, 1.8, 2.4);
  for (let i = 0; i < 24; i++) { const a = PI + .1 + i * (PI - .2) / 23; press([[150 + Math.cos(a) * 38, 112 + Math.sin(a) * 38], [150 + Math.cos(a) * 52, 112 + Math.sin(a) * 52]], 1, 1.2); }
  for (let k = 0; k < 7; k++) press(P.line(P.ridge({ base: 130 + k * 20, depth: 50 + k * 10, power: 1 + k * .15, rough: 5, seed: 350 + k }), 0, 300, 3), 1.2 + k * .15, 1.6 + k * .2);
  grain(g, .1);
});

/* Postage Stamp: a perforated stamp. A finely engraved valley in one ink, a value in the corner, a postmark wave over one edge. */
set('stamp', (g) => {
  g.fillStyle = '#e9dfcc'; g.fillRect(0, 0, SZ, SZ); const ink = '#a3392b';
  g.save(); g.translate(4, 5); g.fillStyle = 'rgba(80,60,40,.15)'; g.fillRect(40, 30, 220, 240); g.restore();
  g.fillStyle = '#fbf6ec'; g.fillRect(40, 30, 220, 240); g.fillStyle = '#e9dfcc'; for (let i = 46; i < 262; i += 11) { [[i, 30], [i, 270]].forEach(([x, y]) => { circ(g, x, y, 4); g.fill(); }); } for (let i = 36; i < 270; i += 11) { [[40, i], [260, i]].forEach(([x, y]) => { circ(g, x, y, 4); g.fill(); }); }
  const far = P.ridge({ base: 140, depth: 50, power: 1, rough: 6, seed: 361 }), near = P.ridge({ base: 175, depth: 75, power: 1.6, rough: 4, seed: 363 });
  const lum = (x, y) => y > near(x) ? .15 : y > far(x) ? .45 : Math.hypot(x - 150, y - 125) < 26 ? 1 : .6 + y / 900;
  g.save(); g.beginPath(); g.rect(56, 46, 188, 196); g.clip(); g.translate(56, 46); g.scale(188 / 300, 196 / 300); g.fillStyle = ink;
  for (let y0 = 2; y0 < SZ; y0 += 3.6) { const top = [], bot = []; for (let x = -2; x <= 302; x += 3) { const w = clamp((1 - lum(x, y0)) * 1.15 - .05) * 3; top.push([x, y0 - w / 2]); bot.push([x, y0 + w / 2]); } poly(g, top.concat(bot.reverse())); g.fill(); }
  g.restore(); g.strokeStyle = ink; g.lineWidth = 1.2; g.strokeRect(56, 46, 188, 196);
  g.fillStyle = ink; g.font = '800 18px Archivo, "Arial Black", sans-serif'; g.textAlign = 'right'; g.fillText('2', 240, 262);
  g.strokeStyle = 'rgba(40,40,60,.45)'; g.lineWidth = 1.4; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 180; x < 300; x += 3) g.lineTo(x, 40 + k * 7 + Math.sin(x * .12) * 3); g.stroke(); } circ(g, 214, 62, 22); g.stroke();
});

/* Ukiyo-e: a Hiroshige view. Prussian blue fading down from the top, a red mist band, pines on the ridge, the sun in the gap. */
set('ukiyoe', (g) => {
  g.fillStyle = '#f1e6cf'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(36);
  const b = g.createLinearGradient(0, 0, 0, 80); b.addColorStop(0, '#24406a'); b.addColorStop(1, 'rgba(36,64,106,0)'); g.fillStyle = b; g.fillRect(0, 0, SZ, 80);
  const m = g.createLinearGradient(0, 120, 0, 190); m.addColorStop(0, 'rgba(214,96,64,0)'); m.addColorStop(.5, 'rgba(214,96,64,.55)'); m.addColorStop(1, 'rgba(214,96,64,0)'); g.fillStyle = m; g.fillRect(0, 120, SZ, 70);
  g.fillStyle = '#d9452f'; circ(g, 150, 150, 24); g.fill();
  const far = P.ridge({ base: 130, depth: 60, power: .9, rough: 10, seed: 371 }), near = P.ridge({ base: 175, depth: 90, power: 1.7, rough: 6, seed: 373 });
  g.fillStyle = '#7f9a86'; poly(g, P.under(far)); g.fill(); const fd = g.createLinearGradient(0, 150, 0, 260); fd.addColorStop(0, 'rgba(241,230,207,0)'); fd.addColorStop(1, 'rgba(241,230,207,.7)'); P.clip(g, P.under(far), () => { g.fillStyle = fd; g.fillRect(0, 0, SZ, SZ); });
  g.fillStyle = '#2f4a44'; poly(g, P.under(near)); g.fill();
  g.strokeStyle = '#1e2a2a'; g.lineWidth = 1.3; strokeLine(g, P.line(far)); strokeLine(g, P.line(near));
  g.fillStyle = '#1e2a2a'; for (let x = 10; x < 290; x += 22 + r() * 10) { if (Math.abs(x - 150) < 40) continue; const y = near(x); g.fillRect(x - .7, y - 16, 1.4, 16); [0, 1, 2].forEach(k => { g.beginPath(); g.ellipse(x + (k % 2 ? 4 : -4), y - 18 + k * 5, 7, 2.6, 0, 0, TAU); g.fill(); }); }
  g.fillStyle = '#c23a2b'; g.fillRect(16, 16, 12, 38); g.fillStyle = '#f1e6cf'; g.fillRect(18, 18, 8, 34);
  grain(g, .16);
});
})();
