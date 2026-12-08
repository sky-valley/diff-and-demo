/* Round three, fixes after review: Painted Wash, Thermal Paper (was Till Receipt), Stained Glass as real cut pieces,
   plus corrections to Charcoal, Pulsar Lines, Tomb Painting, Art Nouveau and Albumen. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);
const offscreen = (S) => { const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S); return [c, o, px]; };
const blitRaw = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };
const replace = (oldId, id, draw) => { const c = FC.CARDS.find(c => c.id === oldId); if (c) { c.id = id; c.draw = draw; } };

/* Painted Wash: real watercolour on cold-press paper. A wet sky dropped in around a reserved white sun, a bloom where it dried back, granulating hills with hard dried edges. */
set('wash', (g) => {
  const r = mulberry(41); g.fillStyle = '#f7f2e6'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 1400; i++) { g.fillStyle = r() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(160,140,110,.07)'; circ(g, r() * 300, r() * 300, .6 + r() * 1.8); g.fill(); }
  const far = P.ridge({ base: 146, depth: 60, power: 1, rough: 14, freq: .04, seed: 43 }), near = P.ridge({ base: 192, depth: 88, power: 1.5, rough: 9, seed: 45 });
  const sun = [150, 116, 25];
  // wet sky: soft blurred glazes, the sun left as bare paper
  g.save(); poly(g, rectPts(0, 0, 300, 300)); g.arc(sun[0], sun[1], sun[2], 0, TAU, true); g.clip('evenodd');
  g.save(); g.filter = 'blur(6px)';
  for (let k = 0; k < 14; k++) { const y = -20 + k * 14 + r() * 8, c = k < 5 ? `rgba(70,100,170,${(.12 + r() * .06).toFixed(2)})` : k < 9 ? `rgba(150,130,180,${(.1 + r() * .05).toFixed(2)})` : `rgba(235,150,120,${(.12 + r() * .06).toFixed(2)})`; g.fillStyle = c; poly(g, P.deform(rectPts(-30, y, 330, y + 40 + r() * 20), 4, .25, r)); g.fill(); }
  g.restore();
  // a bloom (backrun) where water crept back into drying paint
  const bloom = P.deform(circlePts(0, 0, 30, 18).map(([x, y]) => [226 + x * 1.8, 58 + y * .7]), 3, .45, r); g.fillStyle = 'rgba(247,242,230,.35)'; poly(g, bloom); g.fill(); g.strokeStyle = 'rgba(70,90,150,.2)'; g.lineWidth = 1; poly(g, bloom); g.stroke();
  g.restore();
  g.strokeStyle = 'rgba(230,140,100,.35)'; g.lineWidth = 1.2; circ(g, sun[0], sun[1], sun[2] + .5); g.stroke();
  // hills: layered washes with a darker dried edge, then granulation
  const hill = (f, cols, gran, seed) => { const pts = P.under(f), rr = mulberry(seed); for (let k = 0; k < 3; k++) { g.fillStyle = cols[k]; poly(g, P.deform(pts, 2, .06, rr)); g.globalAlpha = .55; g.fill(); } g.globalAlpha = 1;
    g.strokeStyle = cols[3]; g.lineWidth = 1.8; g.globalAlpha = .55; strokeLine(g, P.jopen(P.line(f), seed, 1.2, 5)); g.globalAlpha = 1;
    P.clip(g, pts, () => { for (let i = 0; i < gran; i++) { const x = rr() * 300, y = f(x) + rr() * 140; g.fillStyle = `rgba(${cols[4]},${(.15 + rr() * .3).toFixed(2)})`; circ(g, x, y, .3 + rr() * .5); g.fill(); }
      g.save(); g.filter = 'blur(5px)'; g.fillStyle = cols[5]; for (let i = 0; i < 6; i++) { const x = 20 + rr() * 260; circ(g, x, f(x) + 30 + rr() * 50, 14 + rr() * 16); g.fill(); } g.restore(); }); };
  hill(far, ['rgba(120,110,160,.5)', 'rgba(140,120,160,.4)', 'rgba(110,120,150,.35)', 'rgba(70,60,110,.9)', '60,50,100', 'rgba(120,110,160,.12)'], 260, 47);
  hill(near, ['rgba(70,110,70,.6)', 'rgba(90,120,60,.5)', 'rgba(60,90,70,.5)', 'rgba(30,60,40,.9)', '40,50,30', 'rgba(60,90,60,.15)'], 500, 49);
  g.save(); g.filter = 'blur(3px)'; g.fillStyle = 'rgba(30,50,40,.35)'; poly(g, P.under(x => near(x) + 80 + Math.sin(x * .05) * 6)); g.fill(); g.restore();
});

/* Thermal Paper (was Till Receipt): a wide strip of thermal paper, the valley printed big. Grainy greys, print-head banding, a faded edge. */
replace('receipt', 'thermal', (g, S) => {
  const r = mulberry(881); g.fillStyle = '#3a3f46'; g.fillRect(0, 0, SZ, SZ);
  const X0 = 26, X1 = 274; const edge = [[X0, -5], [X1, -5]]; for (let y = 0; y <= 280; y += 8) edge.push([X1 + Math.sin(y * .05) * 1.2, y]); for (let x = X1; x >= X0; x -= 6) edge.push([x, 284 + ((x / 6) % 2 ? 5 : 0)]); for (let y = 280; y >= 0; y -= 8) edge.push([X0 + Math.sin(y * .05 + 1) * 1.2, y]);
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 4; g.fillStyle = '#f8f7f2'; poly(g, edge); g.fill(); g.restore();
  const far = P.ridge({ base: 118, depth: 62, power: 1.05, rough: 10, seed: 883 }), near = P.ridge({ base: 160, depth: 86, power: 1.6, rough: 6, seed: 885 }), n = P.noise1(887);
  const tone = (x, y) => { const d = Math.hypot(x - 150, y - 96); if (d < 22) return .02; if (d < 26) return .75; if (y > near(x)) return clamp(.86 + (n(x * .1 + y * .05) - .5) * .4 + (y - near(x)) / 300); if (y > far(x)) return clamp(.42 + (n(x * .08 + 4) - .5) * .3 + (y - far(x)) / 260); return clamp(.02 + y / 1400); };
  P.grainFill(g, S, rectPts(X0 + 10, 14, X1 - 10, 232), '#1e1e24', (x, y) => tone(x, y) * (Math.floor(y / 3) % 7 === 0 ? .55 : 1), 889);
  g.strokeStyle = '#1e1e24'; g.lineWidth = 1; g.strokeRect(X0 + 10, 14, X1 - X0 - 20, 218);
  g.fillStyle = 'rgba(30,30,36,.8)'; g.fillRect(X0 + 10, 242, 70, 4); g.fillRect(X1 - 60, 242, 50, 4); g.setLineDash([2, 2]); g.strokeStyle = 'rgba(30,30,36,.6)'; g.beginPath(); g.moveTo(X0 + 10, 254); g.lineTo(X1 - 10, 254); g.stroke(); g.setLineDash([]);
  let x = X0 + 10; while (x < X1 - 10) { const w = [1, 1, 2, 3][Math.floor(r() * 4)]; g.fillStyle = 'rgba(30,30,36,.85)'; g.fillRect(x, 262, w, 14); x += w + [1, 2, 1, 3][Math.floor(r() * 4)]; }
  g.fillStyle = lg(g, X0, 0, X1, 0, [[0, 'rgba(230,220,180,.35)'], [.12, 'rgba(255,255,255,0)'], [.85, 'rgba(255,255,255,0)'], [1, 'rgba(230,220,180,.3)']]); poly(g, edge); g.fill();
  g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(196, 14, 6, 218);
  grain(g, .05);
});

/* Stained Glass: cut pieces, not bricks. Irregular cells of glass, each a slightly different pot of colour, leaded along every boundary. */
set('glass', (g, S) => {
  const [c, o, px] = offscreen(S), r = mulberry(27);
  const far = P.ridge({ base: 160, depth: 50, power: 1, rough: 6, seed: 271 }), near = P.ridge({ base: 200, depth: 70, power: 1.6, rough: 4, seed: 273 });
  const seeds = []; for (let i = 0; i < 190; i++) seeds.push([r() * 320 - 10, r() * 320 - 10, r()]);
  const region = (x, y) => Math.hypot(x - 150, y - 128) < 30 ? 0 : y > near(x) ? 3 : y > far(x) ? 2 : y < 16 + 90 * (Math.abs(x - 150) / 150) ** 2 ? 4 : 1;
  const pal = [['#fff2b8', '#fbe39a', '#fde9a8'], ['#f2c27a', '#eeb46a', '#f6d496', '#f0a860', '#e9a050'], ['#c9643c', '#b9573a', '#d9784c', '#a84a32'], ['#5f7f4b', '#4f6f42', '#6e8f56', '#3f6a4a'], ['#2f4f8a', '#3a5a9a', '#4a6aa8', '#5a3a7a']].map(p => p.map(hex));
  const id = o.getImageData(0, 0, px, px), d = id.data;
  for (let py = 0; py < px; py++) for (let qx = 0; qx < px; qx++) { const x = qx / S, y = py / S; let b1 = 1e9, b2 = 1e9, bi = 0; for (let i = 0; i < seeds.length; i++) { const dx = seeds[i][0] - x, dy = seeds[i][1] - y, dd = dx * dx + dy * dy; if (dd < b1) { b2 = b1; b1 = dd; bi = i; } else if (dd < b2) b2 = dd; }
    const k = (py * px + qx) * 4, edgeD = Math.sqrt(b2) - Math.sqrt(b1); let col;
    if (edgeD < 1.3) col = [42, 35, 32]; else { const p = pal[region(x, y)], base = p[Math.floor(seeds[bi][2] * p.length)], sh = 1 + (Math.sqrt(b1) / 30) * -.18 + Math.sin(x * .3 + y * .1 + seeds[bi][2] * 9) * .03; col = base.map(v => clamp(v * sh, 0, 255)); }
    d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; }
  o.putImageData(id, 0, 0); blitRaw(g, c);
  g.strokeStyle = '#2a2320'; g.lineWidth = 3; g.lineJoin = 'round'; strokeLine(g, P.line(far)); strokeLine(g, P.line(near)); circ(g, 150, 128, 30); g.stroke();
  g.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,255,255,${(r() * .3).toFixed(2)})`; circ(g, r() * SZ, r() * SZ, 6 + r() * 18); g.fill(); } g.globalCompositeOperation = 'source-over';
});

/* Pulsar Lines fix: every line is the valley (high shoulders, low middle); the first lines bulge into a striped sun behind. */
set('pulsar', (g) => {
  g.fillStyle = '#0f0f10'; g.fillRect(0, 0, SZ, SZ); const N = 38;
  for (let k = 0; k < N; k++) { const y0 = 104 + k * 5, n1 = P.noise1(700 + k), n2 = P.noise1(900 + k), pts = [];
    for (let x = 46; x <= 254; x += 1) { const d = Math.abs(x - 150) / 104, env = Math.exp(-((d / .92) ** 10)), v = .18 + .82 * Math.min(1, Math.pow(d * 1.25, 1.2));
      let h = env * (34 * v * (.7 + .6 * n1(x * .05 + k * .4)) + 7 * env * (n2(x * .35) - .5) + 2.5 * (n2(x * 1.3 + 3) - .5));
      if (k < 9) h = Math.max(h, Math.sqrt(Math.max(0, 28 ** 2 - (x - 150) ** 2)) + 22 - k * 1.5);
      pts.push([x, y0 - Math.max(h, -1)]); }
    g.fillStyle = '#0f0f10'; poly(g, [...pts, [254, y0 + 3], [46, y0 + 3]]); g.fill(); g.strokeStyle = '#f2efe8'; g.lineWidth = 1.1; g.lineJoin = 'round'; strokeLine(g, pts); }
});

/* Tomb Painting fix: smaller hills so the sun disk sits clearly between them, like the hieroglyph. */
const tombDraw = FC.CARDS.find(c => c.id === 'tomb').draw;
set('tomb', (g) => { tombDraw(g); const ink = '#2b1f17', r = mulberry(452);
  g.fillStyle = '#e6d3ac'; g.fillRect(0, 68, 300, 121);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(150,120,80,${(r() * .12).toFixed(2)})`; g.fillRect(r() * 300, 68 + r() * 120, 1 + r() * 2, 1); }
  const hill = (cx) => { g.beginPath(); g.moveTo(cx - 46, 189); g.bezierCurveTo(cx - 46, 128, cx - 18, 110, cx, 110); g.bezierCurveTo(cx + 18, 110, cx + 46, 128, cx + 46, 189); g.closePath(); };
  g.fillStyle = '#c8442c'; circ(g, 150, 134, 24); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = '#e9c24a'; g.lineWidth = 3; g.beginPath(); g.arc(150, 134, 29, PI * 1.05, PI * 1.95); g.stroke();
  [104, 196].forEach(cx => { hill(cx); g.fillStyle = '#c9923f'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke(); g.save(); hill(cx); g.clip(); g.fillStyle = '#a4562c'; for (let i = 0; i < 50; i++) { circ(g, cx - 42 + r() * 84, 116 + r() * 72, 1.3); g.fill(); } g.restore(); });
  g.fillStyle = ink; g.fillRect(20, 189, 260, 2);
  [[40, 182], [260, 182]].forEach(([x, y]) => { g.fillStyle = '#6b4a2a'; g.fillRect(x - 1.5, y - 20, 3, 22); g.fillStyle = '#3f7a5a'; g.beginPath(); g.moveTo(x, y - 46); g.lineTo(x - 10, y - 18); g.lineTo(x + 10, y - 18); g.closePath(); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke(); });
  grain(g, .06); });

/* Art Nouveau fix: the halo gets fine straight rays and a beaded ring instead of tangled curls. */
set('nouveau', (g) => {
  const r = mulberry(481), ink = '#4a3524'; g.fillStyle = '#efe0c2'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#e8c9a0'; circ(g, 150, 124, 104); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
  g.strokeStyle = '#c9a24a'; g.lineWidth = 7; circ(g, 150, 124, 92); g.stroke(); g.strokeStyle = ink; g.lineWidth = 1.1; circ(g, 150, 124, 96); g.stroke(); circ(g, 150, 124, 88); g.stroke();
  g.fillStyle = '#efe0c2'; for (let a = 0; a < TAU; a += TAU / 40) { circ(g, 150 + Math.cos(a) * 92, 124 + Math.sin(a) * 92, 1.6); g.fill(); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.fillStyle = '#d9a86a'; g.save(); g.translate(150 + Math.cos(a) * 75, 124 + Math.sin(a) * 75); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 7, 3.4, 0, 0, TAU); g.fill(); g.strokeStyle = ink; g.lineWidth = .8; g.stroke(); g.restore(); }
  g.strokeStyle = 'rgba(168,106,58,.75)'; g.lineWidth = .8; for (let k = 0; k < 72; k++) { const a = k / 72 * TAU; g.beginPath(); g.moveTo(150 + Math.cos(a) * 36, 124 + Math.sin(a) * 36); g.lineTo(150 + Math.cos(a) * (k % 2 ? 60 : 66), 124 + Math.sin(a) * (k % 2 ? 60 : 66)); g.stroke(); }
  g.strokeStyle = ink; g.lineWidth = 1.1; circ(g, 150, 124, 66); g.stroke();
  g.fillStyle = '#e07a44'; circ(g, 150, 124, 32); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
  const bands = [[150, 62, 1, '#b9a36a'], [176, 82, 1.3, '#8f9a66'], [206, 92, 1.7, '#6f805a'], [236, 90, 2.4, '#4f6048']];
  bands.forEach(([b, d, p, c], i) => { const f = x => b + d * Math.max(0, 1 - Math.abs(x - 150) / 150) ** p + Math.sin(x * .03 + i) * 4; g.fillStyle = c; poly(g, P.under(f)); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; strokeLine(g, P.line(f)); g.strokeStyle = 'rgba(74,53,36,.35)'; g.lineWidth = .7; strokeLine(g, P.line(x => f(x) + 5)); });
  const poppy = (x, y, s) => { g.strokeStyle = '#4f6048'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, 300); g.bezierCurveTo(x - 10 * s, 280, x + 12 * s, y + 30, x, y); g.stroke();
    g.fillStyle = '#c8452f'; for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + .4; g.beginPath(); g.ellipse(x + Math.cos(a) * 6 * s, y + Math.sin(a) * 5 * s, 8 * s, 6 * s, a, 0, TAU); g.fill(); } g.strokeStyle = ink; g.lineWidth = 1; circ(g, x, y, 11 * s); g.stroke(); g.fillStyle = '#2b2018'; circ(g, x, y, 3 * s); g.fill(); };
  poppy(36, 238, 1); poppy(64, 262, .8); poppy(264, 244, 1); poppy(238, 268, .75);
  grain(g, .1);
});

/* Albumen fix: deeper shadows so the land reads, the sky still blown out white as in the real prints. */
set('albumen', (g) => {
  const r = mulberry(191), far = P.ridge({ base: 150, depth: 58, power: 1, rough: 12, seed: 193 }), mid = P.ridge({ base: 182, depth: 74, power: 1.3, rough: 9, seed: 195 }), near = P.ridge({ base: 214, depth: 86, power: 1.8, rough: 6, seed: 197 });
  const n = P.noise1(199), stops = ['#24140a', '#5e3a20', '#a8784a', '#e4cfa8', '#f6ecd6'].map(hex);
  const ramp = v => { const t = clamp(v) * 4, i = Math.min(3, Math.floor(t)), f = t - i; return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f); };
  const img = pixels(300, (x, y) => { let v = .96 - Math.max(0, y - 100) / 2000; if (Math.hypot(x - 150, y - 118) < 22) v = 1;
    if (y > far(x)) v = .46 + (n(x * .07 + y * .02) - .5) * .1; if (y > mid(x)) v = .28 + (n(x * .09 + y * .05 + 3) - .5) * .16 - (y - mid(x)) / 700; if (y > near(x)) v = .08 + (n(x * .12 + y * .08 + 7) - .5) * .16;
    const e = Math.hypot(x - 150, y - 150) / 190; v = v + clamp((e - .6) * 2) * (1 - v) * .55; return ramp(v + (r() - .5) * .035); });
  g.drawImage(img, 0, 0, 300, 300);
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(150,90,40,${(.1 + r() * .2).toFixed(2)})`; circ(g, r() * 300, r() * 300, .8 + r() * 2.2); g.fill(); }
  g.fillStyle = 'rgba(30,18,10,.85)'; g.fillRect(96, near(96) - 9, 1.4, 9); circ(g, 96.7, near(96) - 10.5, 1.4); g.fill();
  grain(g, .1);
});

/* Charcoal fix: random tooth (no stripes), lighter sky, softer sun. */
const charcoalWrap = (g, S) => {
  const [c, o, px] = offscreen(S), r = mulberry(291);
  const far = P.ridge({ base: 128, depth: 70, power: 1.05, rough: 12, freq: .04, seed: 293 }), near = P.ridge({ base: 178, depth: 96, power: 1.6, rough: 8, seed: 295 });
  o.fillStyle = '#fff'; o.fillRect(0, 0, 300, 300); o.lineCap = 'round';
  o.save(); o.filter = `blur(${6 * S}px)`; o.fillStyle = rg(o, 150, 118, 30, 230, [[0, 'rgba(0,0,0,0)'], [.7, 'rgba(0,0,0,.12)'], [1, 'rgba(0,0,0,.35)']]); o.fillRect(0, 0, 300, 300);
  for (let i = 0; i < 8; i++) { o.strokeStyle = `rgba(0,0,0,${(.06 + r() * .08).toFixed(2)})`; o.lineWidth = 14 + r() * 14; const y = 24 + r() * 80, x = r() * 160 - 40; o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo(x + 70, y - 8 + r() * 16, x + 160, y + (r() - .5) * 16); o.stroke(); }
  o.fillStyle = 'rgba(0,0,0,.35)'; poly(o, P.under(far)); o.fill(); o.fillStyle = 'rgba(0,0,0,.5)'; poly(o, P.under(near)); o.fill(); o.restore();
  P.clip(o, P.under(far), () => { for (let i = 0; i < 220; i++) { const x = r() * 320 - 10, y = far(x) + r() * 60, a = slope(far, x) + (x < 150 ? 1 : -1) * 1.1; o.strokeStyle = `rgba(0,0,0,${(.12 + r() * .2).toFixed(2)})`; o.lineWidth = 2 + r() * 3; o.beginPath(); o.moveTo(x, y); o.lineTo(x + Math.cos(a) * (8 + r() * 14), y + Math.sin(a) * (8 + r() * 14)); o.stroke(); } });
  P.clip(o, P.under(near), () => { for (let i = 0; i < 300; i++) { const x = r() * 320 - 10, y = near(x) + r() * 120, a = PI / 2 + (x < 150 ? -.5 : .5) + (r() - .5) * .3; o.strokeStyle = `rgba(0,0,0,${(.2 + r() * .3).toFixed(2)})`; o.lineWidth = 2.5 + r() * 3; o.beginPath(); o.moveTo(x, y); o.lineTo(x + Math.cos(a) * (10 + r() * 20), y + Math.sin(a) * (10 + r() * 20)); o.stroke(); } });
  o.save(); o.filter = `blur(${2 * S}px)`; o.fillStyle = 'rgba(255,255,255,1)'; circ(o, 150, 118, 25); o.fill(); o.restore();
  o.strokeStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .38; o.lineWidth = 3 + r() * 2; o.beginPath(); o.moveTo(150 + Math.cos(a) * 30, 118 + Math.sin(a) * 30); o.lineTo(150 + Math.cos(a) * (42 + r() * 14), 118 + Math.sin(a) * (42 + r() * 14)); o.stroke(); }
  o.lineWidth = 3; o.strokeStyle = 'rgba(255,255,255,.65)'; o.beginPath(); for (let x = 84; x <= 216; x += 3) o.lineTo(x, far(x) + 4); o.stroke();
  for (let k = 0; k < 2; k++) { o.strokeStyle = 'rgba(0,0,0,.85)'; o.lineWidth = 2.2 - k * .8; strokeLine(o, P.jopen(P.line(far), 300 + k, 1.4, 7)); o.lineWidth = 2.8 - k; strokeLine(o, P.jopen(P.line(near), 310 + k, 1.6, 7)); }
  const id = o.getImageData(0, 0, px, px), d = id.data, paper = hex('#ece4d4'), ink = hex('#221e1b'), n1 = mulberry(297), nb = P.noise1(299);
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const i = (y * px + x) * 4, dark = 1 - d[i] / 255, tooth = .75 * n1() + .25 * nb(x / S * .4 + Math.floor(y / S * .4) * 13.7), a = clamp((dark - tooth * .45 + .08) * 1.6);
    d[i] = paper[0] + (ink[0] - paper[0]) * a; d[i + 1] = paper[1] + (ink[1] - paper[1]) * a; d[i + 2] = paper[2] + (ink[2] - paper[2]) * a; d[i + 3] = 255; }
  o.putImageData(id, 0, 0); blitRaw(g, c);
};
set('charcoal', charcoalWrap);

/* App Icon: fill the empty slot in the top row. */
const appDraw = FC.CARDS.find(c => c.id === 'appicon').draw;
set('appicon', (g, S) => { appDraw(g, S); g.save(); g.shadowColor = 'rgba(70,40,50,.22)'; g.shadowBlur = 6; g.shadowOffsetY = 2; g.beginPath(); g.roundRect(158, 40, 52, 52, 12.5); g.fillStyle = '#6f9f78'; g.fill(); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(173, 75); g.lineTo(184, 56); g.lineTo(195, 75); g.fill(); });

/* Glitch: tear harder. */
const glitchDraw = FC.CARDS.find(c => c.id === 'glitch').draw;
set('glitch', (g, S) => { glitchDraw(g, S); const r = mulberry(509);
  for (let k = 0; k < 10; k++) { const y = r() * 300, h = 2 + r() * 10, s = (r() - .5) * 80; g.save(); g.beginPath(); g.rect(0, y, 300, h); g.clip(); g.globalAlpha = .9; g.setTransform(1, 0, 0, 1, s * S, 0); g.drawImage(g.canvas, 0, 0); g.restore(); }
  g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,0,80,.18)'; g.fillRect(0, 60 + r() * 40, 300, 3); g.fillStyle = 'rgba(0,200,255,.2)'; g.fillRect(0, 200 + r() * 40, 300, 2); g.globalCompositeOperation = 'source-over'; });
})();
