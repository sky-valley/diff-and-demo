/* Round four: the cards that still looked like the same scene restyled. Each now sees Sky Valley through its own idea. */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const rg = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const jit = (c, amt, r) => { const [R, G, B] = hex(c), d = (r() - .5) * amt; return `rgb(${clamp(R + d, 0, 255) | 0},${clamp(G + d, 0, 255) | 0},${clamp(B + d, 0, 255) | 0})`; };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);
const offscreen = (S) => { const px = Math.round(SZ * S), c = document.createElement('canvas'); c.width = c.height = px; const o = c.getContext('2d'); o.scale(S, S); return [c, o, px]; };
const blitRaw = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };
const FAR = P.ridge({ base: 146, depth: 62, power: 1.05, rough: 8, seed: 1101 }), NEAR = P.ridge({ base: 192, depth: 90, power: 1.6, rough: 5, seed: 1103 });

/* Colorway: the valley as a designer's swatch board. A grid of paint chips, each sampled from the scene where it sits. */
set('colorway', (g) => {
  const r = mulberry(71); g.fillStyle = '#ece6da'; g.fillRect(0, 0, SZ, SZ);
  const col = (x, y) => { const d = Math.hypot(x - 150, y - 112); if (d < 34) return d < 18 ? '#f6c453' : '#f0a04a'; if (y > NEAR(x)) return P.mix('#4f7a4e', '#24402e', clamp((y - NEAR(x)) / 90)); if (y > FAR(x)) return P.mix('#a9b878', '#6f8f58', clamp((y - FAR(x)) / 60)); return P.mix('#6f9fd0', '#f2c6a8', clamp(y / 170)); };
  const N = 6, C = 300 / N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * C + 5, y = j * C + 5, w = C - 10, cx = x + w / 2, cy = y + w * .38;
    g.save(); g.shadowColor = 'rgba(60,40,20,.25)'; g.shadowBlur = 3; g.shadowOffsetY = 1.5; g.fillStyle = '#fbf9f4'; g.fillRect(x, y, w, w); g.restore();
    g.fillStyle = col(cx, cy); g.fillRect(x, y, w, w * .72); g.fillStyle = 'rgba(40,40,40,.55)'; g.fillRect(x + 4, y + w * .78, w * .5, 2.2); g.fillStyle = 'rgba(40,40,40,.3)'; g.fillRect(x + 4, y + w * .86, w * .32, 1.6); }
  grain(g, .06);
});

/* Warm Film: a Portra photograph at golden hour. A road winds into the notch past telephone poles, the sun throws a chain of lens flares. */

/* Light Leak: a roll of film opened too early. The valley is there, but a red-orange burn floods in from the edge and eats it. */

/* Cut Paper: a tunnel book. Seven sheets of coloured paper cut and stacked, each throwing a real shadow on the one behind; no border. */

/* Darkroom: solarised. The print flashed with light halfway through developing: tones fold over, the sun goes dark, bright Mackie lines trace every edge. */

/* Seed Sea: the valley made of seeds. The sun is a sunflower head packed on the golden angle; sesame sky, lentil hills, pumpkin seeds in front. */
set('seeds', (g) => {
  const r = mulberry(141); g.fillStyle = '#efe6d2'; g.fillRect(0, 0, SZ, SZ);
  const seed = (x, y, a, l, w, col, line) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, l, w, 0, 0, TAU); g.fill(); if (line) { g.strokeStyle = line; g.lineWidth = .5; g.beginPath(); g.moveTo(-l * .7, 0); g.lineTo(l * .7, 0); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-l * .2, -w * .35, l * .45, w * .25, 0, 0, TAU); g.fill(); g.restore(); };
  for (let i = 0; i < 2600; i++) { const x = r() * 300, y = r() * 300; if (y > FAR(x) || Math.hypot(x - 150, y - 112) < 40) continue; seed(x, y, (r() - .5) * .8, 2.4, 1.2, jit(y < 80 ? '#e9e2cf' : '#f3e2c6', 18, r)); }
  for (let i = 0; i < 1400; i++) { const x = r() * 300, y = FAR(x) + r() * 120; if (y > NEAR(x)) continue; seed(x, y, slope(FAR, x) + (r() - .5) * .6, 2.6, 2.1, jit(r() < .5 ? '#c8743a' : '#a85a30', 20, r)); }
  for (let i = 0; i < 900; i++) { const x = r() * 300, y = NEAR(x) + r() * 140; if (y > 305) continue; seed(x, y, slope(NEAR, x) + (r() - .5) * .9, 4.6, 2.6, jit(r() < .6 ? '#6f8a4a' : '#56703c', 20, r), 'rgba(40,60,30,.5)'); }
  const GA = PI * (3 - Math.sqrt(5)); for (let k = 0; k < 520; k++) { const rr = Math.sqrt(k) * 1.55, a = k * GA, x = 150 + Math.cos(a) * rr, y = 112 + Math.sin(a) * rr; seed(x, y, a, 1.6 + rr * .02, .9 + rr * .012, k % 3 ? '#3a2a1e' : '#5a4430'); }
  for (let k = 0; k < 26; k++) { const a = k / 26 * TAU; seed(150 + Math.cos(a) * 42, 112 + Math.sin(a) * 42, a, 6, 2.4, jit('#f2b632', 20, r)); }
  grain(g, .08);
});

/* Overprint: three solid inks printed edge to edge and slightly off register. Where they cross, new colours appear. */
set('overprint', (g) => {
  const r = mulberry(221); g.fillStyle = '#f4eee3'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  const ink = (col, dx, dy, fn) => { g.save(); g.translate(dx, dy); g.fillStyle = col; fn(); g.restore(); };
  ink('#b9a6d8', 0, 0, () => { g.fillRect(-10, -10, 320, 320); });
  ink('#f08a6a', 2.5, -1.5, () => { circ(g, 150, 150, 92); g.fill(); });
  ink('#2f4f8a', -2, 2, () => { poly(g, [[-10, 110], [150, 250], [310, 110], [310, 310], [-10, 310]]); g.fill(); });
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(244,238,227,${(r() * .5).toFixed(2)})`; g.fillRect(r() * 300, r() * 300, 1, 1); }
  grain(g, .1);
});

/* Gingham: the whole valley woven in gingham. Square checks in the sky, a yellow check sun, and the hills' checks running away in perspective to the notch. */
set('gingham', (g) => {
  g.fillStyle = '#f8f3ea'; g.fillRect(0, 0, SZ, SZ);
  const check = (pts, col, size) => P.clip(g, pts, () => { g.fillStyle = col; g.globalAlpha = .45; for (let x = 0; x < 300; x += size * 2) g.fillRect(x, 0, size, 300); for (let y = 0; y < 300; y += size * 2) g.fillRect(0, y, 300, size); g.globalAlpha = 1; });
  check(rectPts(0, 0, 300, 300), '#7fa6d0', 10);
  g.fillStyle = '#f8f3ea'; circ(g, 150, 112, 32); g.fill(); check(circlePts(150, 112, 32, 50), '#f0b43a', 5);
  const vp = [150, FAR(150) - 2];
  const ground = (f, col, rows) => { const pts = P.under(f); g.fillStyle = '#f8f3ea'; poly(g, pts); g.fill(); P.clip(g, pts, () => { g.fillStyle = col; g.globalAlpha = .45;
      for (let k = -24; k < 24; k += 2) { g.beginPath(); g.moveTo(vp[0], vp[1]); g.lineTo(vp[0] + k * 26, 320); g.lineTo(vp[0] + (k + 1) * 26, 320); g.closePath(); g.fill(); }
      let y = vp[1] + 4, h = 2.4; for (let i = 0; i < rows; i++) { if (i % 2 === 0) g.fillRect(0, y, 300, h); y += h; h *= 1.22; } g.globalAlpha = 1; }); };
  const tilted = (f, col, size) => { const pts = P.under(f); g.fillStyle = '#f8f3ea'; poly(g, pts); g.fill(); [[-10, 150, -.55], [150, 310, .55]].forEach(([x0, x1, a]) => P.clip(g, P.line(f, x0, x1, 3).concat([[x1, 320], [x0, 320]]), () => { g.save(); g.translate(150, 300); g.rotate(a); g.fillStyle = col; g.globalAlpha = .5; for (let x = -400; x < 400; x += size * 2) g.fillRect(x, -400, size, 800); for (let y = -400; y < 400; y += size * 2) g.fillRect(-400, y, 800, size); g.restore(); g.globalAlpha = 1; })); };
  tilted(FAR, '#7aa05a', 7); tilted(NEAR, '#2f6b45', 11);
  g.strokeStyle = 'rgba(60,50,40,.25)'; g.lineWidth = 1; strokeLine(g, P.line(FAR)); strokeLine(g, P.line(NEAR)); circ(g, 150, 112, 32); g.stroke();
  grain(g, .06);
});

/* Mosaic: tesserae laid in andamento. Rows of stone follow the forms: flat in the sky, rings round the sun, contour lines along each hill. No border. */

/* Cross-stitch: every cell stitched, edge to edge on aida, with backstitched outlines. */
set('crossstitch', (g) => {
  const C = 10, N = 30; g.fillStyle = '#f1ead9'; g.fillRect(0, 0, SZ, SZ);
  const r = mulberry(311);
  const col = (x, y) => { const d = Math.hypot(x - 150, y - 112); if (d < 28) return d < 16 ? '#f6c84a' : '#f0a23a'; if (y > NEAR(x)) return y > NEAR(x) + 40 ? '#2f5a3a' : '#3f6c46'; if (y > FAR(x)) return '#8faa62'; return y < 60 ? '#7aa2c8' : y < 120 ? '#a6c4dc' : '#f0c8a8'; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * C, y = j * C, c = col(x + C / 2, y + C / 2);
    g.strokeStyle = 'rgba(60,40,20,.25)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + 1.2, y + 1.6); g.lineTo(x + C - 1.2, y + C - .8); g.moveTo(x + C - 1.2, y + 1.6); g.lineTo(x + 1.2, y + C - .8); g.stroke();
    g.strokeStyle = jit(c, 14, r); g.lineWidth = 2.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 1.2, y + 1.2); g.lineTo(x + C - 1.2, y + C - 1.2); g.stroke(); g.beginPath(); g.moveTo(x + C - 1.2, y + 1.2); g.lineTo(x + 1.2, y + C - 1.2); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .6; g.beginPath(); g.moveTo(x + C - 1.8, y + 1.6); g.lineTo(x + 1.8, y + C - 1.8); g.stroke(); }
  g.strokeStyle = '#1f2f24'; g.lineWidth = 1.4; const step = f => { const pts = []; for (let x = 0; x <= 300; x += C) pts.push([x, Math.round(f(x) / C) * C]); return pts; }; strokeLine(g, step(FAR)); strokeLine(g, step(NEAR));
});

/* Blind Emboss: no ink at all. The land is pressed up into thick cotton paper in steps, the sun pressed down; only raking light shows it. */

/* Blackout, black and white again: the land blacked out with a marker, the sky left as the printed poem, the sun circled in pencil, a few words kept. */
set('blackout', (g, S) => {
  const r = mulberry(131); g.fillStyle = '#f1eadb'; g.fillRect(0, 0, SZ, SZ);
  const words = window.FC_POEM.split(' '), boxes = []; g.font = '400 12.4px "Cormorant Garamond", Georgia, serif'; g.textBaseline = 'alphabetic'; g.fillStyle = '#2a2622';
  let x = 14, y = 22; const LH = 14.6, sp = g.measureText(' ').width;
  words.forEach((w, i) => { const wd = g.measureText(w).width; if (x + wd > 288) { x = 14; y += LH; } g.fillText(w, x, y); boxes.push([x, y - 10, wd, 13, i]); x += wd + sp; });
  const keep = new Set(); ['the bliss of solitude;', 'pleasure fills,'].forEach(ph => { const p = ph.split(' '); for (let i = 0; i <= words.length - p.length; i++) if (p.every((w, k) => words[i + k] === w)) { p.forEach((_, k) => keep.add(i + k)); break; } });
  const far = P.ridge({ base: 140, depth: 70, power: 1.1, rough: 10, seed: 133 });
  const [c, o] = offscreen(S); o.lineCap = 'round'; o.strokeStyle = '#141210';
  for (let yy = 12; yy < 310; yy += LH) for (let xx = 8; xx < 296; xx += 4) { const cy = yy + 6; if (Math.hypot(xx + 2 - 150, cy - 112) < 32) continue; const sky = cy < far(xx) - 4 + (r() - .5) * 6; o.globalAlpha = sky ? .85 : .92 + r() * .08; o.lineWidth = sky ? 2.2 : 12.5 + r() * 1.5; if (sky) { o.beginPath(); o.moveTo(xx, cy - 2 + (r() - .5) * .6); o.lineTo(xx + 5, cy - 2 + (r() - .5) * .6); o.stroke(); continue; } o.beginPath(); o.moveTo(xx, cy + (r() - .5)); o.lineTo(xx + 5, cy + (r() - .5)); o.stroke(); }
  o.globalAlpha = 1; o.globalCompositeOperation = 'destination-out'; boxes.forEach(([bx, by, bw, bh, i]) => { if (keep.has(i)) { o.beginPath(); o.roundRect(bx - 2, by - 1.5, bw + 4, bh + 3, 3); o.fill(); } });
  blitRaw(g, c);
  g.strokeStyle = 'rgba(40,36,32,.85)'; g.lineWidth = 1.6; for (let k = 0; k < 2; k++) { poly(g, jitter(circlePts(150, 112, 33 + k * 2, 30), 7 + k, 1.6, 6)); g.stroke(); }
  g.lineWidth = 1; boxes.forEach(([bx, by, bw, bh, i]) => { if (keep.has(i) && !keep.has(i - 1)) { let end = i; while (keep.has(end + 1) && boxes[end + 1][1] === by) end++; const x1 = boxes[end][0] + boxes[end][2]; g.strokeStyle = 'rgba(240,234,220,.9)'; g.beginPath(); g.ellipse((bx + x1) / 2, by + bh / 2, (x1 - bx) / 2 + 5, bh / 2 + 3, 0, 0, TAU); g.stroke(); } });
  grain(g, .08);
});
})();
