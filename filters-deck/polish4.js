/* Polished cards 37-48, plus the album-cover and type page (49-60). */
(() => {
const { SZ, poly, circ, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const P = window.FCP, set = P.set, PI = Math.PI, TAU = PI * 2;
const strokeLine = (g, pts) => { poly(g, pts, false); g.stroke(); };
const slope = (f, x) => Math.atan2(f(x + 3) - f(x - 3), 6);
const add = (id, draw) => FC.CARDS.push({ id, draw });

/* Impression: fog over a valley at sunrise. Everything cool and dissolved in horizontal dabs; the sun the only hot note. */
set('impression', (g) => {
  g.fillStyle = '#a9b8ba'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(37); g.lineCap = 'round';
  const far = P.ridge({ base: 150, depth: 50, power: 1, rough: 14, seed: 381 }), near = P.ridge({ base: 190, depth: 80, power: 1.6, rough: 10, seed: 383 });
  const pal = (x, y) => y > near(x) ? ['#5f7478', '#6e8285', '#566a70'] : y > far(x) ? ['#8a9b9c', '#95a5a4', '#8496a0'] : Math.hypot(x - 150, y - 120) < 60 ? ['#e8c4a4', '#d9b8a0', '#c9b9a6'] : ['#b7c3c0', '#c3c7bc', '#a9b9bb', '#cdbfa8'];
  for (let i = 0; i < 7000; i++) { const x = r() * SZ, y = r() * SZ, p = pal(x, y), a = y > far(x) ? slope(y > near(x) ? near : far, x) * .6 + (r() - .5) * .2 : (r() - .5) * .15;
    g.strokeStyle = p[Math.floor(r() * p.length)]; g.globalAlpha = .55 + r() * .4; g.lineWidth = 2 + r() * 1.6; const l = 5 + r() * 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = '#f06a2e'; circ(g, 150, 118, 15); g.fill();
  for (let i = 0; i < 40; i++) { g.strokeStyle = r() < .5 ? '#f06a2e' : '#f39a5c'; g.globalAlpha = .7; g.lineWidth = 2; const x = 150 + (r() - .5) * 34, y = 118 + (r() - .5) * 30; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y); g.stroke(); }
  g.globalAlpha = 1; grain(g, .08);
});

/* Fauve: colour set free. A violet shadow slope, an orange path, a green sun, a red sky. */
set('fauve', (g) => {
  const far = P.ridge({ base: 140, depth: 70, power: 1, rough: 10, seed: 391 }), near = P.ridge({ base: 185, depth: 100, power: 1.6, rough: 6, seed: 393 });
  g.fillStyle = '#e8442e'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = '#f29ab8'; g.fillRect(0, 0, SZ, 60);
  g.fillStyle = '#4fb36b'; poly(g, jitter(circlePts(150, 128, 32, 40), 2, 2)); g.fill();
  g.fillStyle = '#2f6db5'; poly(g, jitter(P.under(far), 3, 2)); g.fill();
  const L = P.under(near).filter(([x]) => x <= 150).concat([[150, 310]]), R = P.under(near).filter(([x]) => x >= 150);
  g.fillStyle = '#7b3fa0'; poly(g, jitter([...P.line(near, -10, 150, 3), [150, 310], [-10, 310]], 4, 2)); g.fill();
  g.fillStyle = '#1f8a5c'; poly(g, jitter([...P.line(near, 150, 310, 3), [310, 310], [150, 310]], 5, 2)); g.fill();
  g.fillStyle = '#f7a23e'; const path = []; for (let y = near(150); y <= 305; y += 4) { const t = (y - near(150)) / 60; path.push([150 + Math.sin(t * 2) * 10 - t * 18, y]); } for (let y = 305; y >= near(150); y -= 4) { const t = (y - near(150)) / 60; path.push([150 + Math.sin(t * 2) * 10 + t * 18, y]); } poly(g, path); g.fill();
  g.strokeStyle = '#1b2a6b'; g.lineWidth = 2.6; g.lineJoin = 'round'; strokeLine(g, P.jopen(P.line(far), 6, 2, 8)); strokeLine(g, P.jopen(P.line(near), 7, 2, 8)); poly(g, jitter(circlePts(150, 128, 32, 40), 2, 2)); g.stroke();
  grain(g, .12);
});

/* Tomb Painting: a painted register on plaster. The sun disk with wings spread over a stylised valley, water as zigzags, a striped band above and below. */
set('tomb', (g) => {
  g.fillStyle = '#e8d6b0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(43);
  [[14, 14], [SZ - 28, 14]].forEach(([y, h]) => { g.fillStyle = '#2f5f8a'; g.fillRect(14, y, 272, h); for (let x = 14; x < 286; x += 10) { g.fillStyle = ['#c8442c', '#e8d6b0', '#5f7f5a'][((x - 14) / 10) % 3]; g.fillRect(x + 2, y + 3, 6, h - 6); } });
  g.fillStyle = '#c8442c'; circ(g, 150, 78, 20); g.fill(); g.strokeStyle = '#2b1f17'; g.lineWidth = 1.4; g.stroke();
  [-1, 1].forEach(d => { for (let k = 0; k < 5; k++) { g.fillStyle = ['#2f5f8a', '#5f7f5a', '#c9923f', '#2f5f8a', '#5f7f5a'][k]; g.beginPath(); g.moveTo(150 + d * 22, 72 + k * 3); g.lineTo(150 + d * (100 - k * 10), 66 + k * 6); g.lineTo(150 + d * (96 - k * 10), 72 + k * 6); g.lineTo(150 + d * 22, 76 + k * 3); g.fill(); } });
  g.fillStyle = '#c9923f'; poly(g, [[28, 120], [150, 220], [272, 120], [272, 240], [28, 240]]); g.fill(); g.fillStyle = '#5f7f5a'; poly(g, [[28, 170], [150, 240], [272, 170], [272, 240], [28, 240]]); g.fill();
  g.strokeStyle = '#2b1f17'; g.lineWidth = 1.5; strokeLine(g, [[28, 120], [150, 220], [272, 120]]); strokeLine(g, [[28, 170], [150, 240], [272, 170]]);
  g.fillStyle = '#4f86a6'; g.fillRect(28, 240, 244, 30); g.strokeStyle = '#1f4f6f'; g.lineWidth = 1.3; for (let y = 246; y < 268; y += 7) { g.beginPath(); for (let x = 28; x <= 272; x += 7) g.lineTo(x, y + ((x - 28) / 7 % 2 ? 3 : 0)); g.stroke(); }
  for (let x = 40; x < 270; x += 26) { if (Math.abs(x - 150) < 20) continue; g.strokeStyle = '#2b1f17'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, 240); g.lineTo(x, 214); g.stroke(); g.fillStyle = '#5f7f5a'; g.beginPath(); g.moveTo(x, 210); g.lineTo(x - 6, 220); g.lineTo(x + 6, 220); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,90,50,${(r() * .16).toFixed(2)})`; g.fillRect(r() * SZ, r() * SZ, 1 + r() * 2, 1); }
});

/* Blue and White: one Delft tile. A painted valley in a medallion, ox-head corner motifs, the glaze crazed at the edges. */
set('delft', (g) => {
  g.fillStyle = '#e9e4d6'; g.fillRect(0, 0, SZ, SZ); const blue = a => `rgba(38,66,140,${a})`;
  g.fillStyle = '#f6f2e8'; g.beginPath(); g.roundRect(14, 14, 272, 272, 8); g.fill();
  P.clip(g, circlePts(150, 150, 104, 120), () => {
    const far = P.ridge({ base: 150, depth: 50, power: 1, rough: 10, seed: 451 }), near = P.ridge({ base: 185, depth: 75, power: 1.6, rough: 6, seed: 453 });
    g.fillStyle = blue(.12); g.fillRect(0, 0, SZ, 120); g.fillStyle = blue(.25); poly(g, P.under(far)); g.fill(); g.fillStyle = blue(.6); poly(g, P.under(near)); g.fill();
    g.strokeStyle = blue(.9); g.lineWidth = 1.5; strokeLine(g, P.jopen(P.line(far), 3, 1.2, 6)); strokeLine(g, P.jopen(P.line(near), 4, 1.2, 6));
    g.lineWidth = 1.1; circ(g, 150, 118, 18); g.stroke(); circ(g, 150, 118, 11); g.stroke();
    [[96, 82], [200, 74]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 8, PI, 0); g.arc(x + 11, y, 6, PI, 0); g.stroke(); });
    for (let x = 70; x < 240; x += 14) { const y = near(x) + 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 7); g.lineTo(x + 8, y); g.stroke(); }
  });
  g.strokeStyle = blue(.9); g.lineWidth = 2.4; circ(g, 150, 150, 104); g.stroke(); g.lineWidth = 1; circ(g, 150, 150, 110); g.stroke();
  [[14, 14, 1, 1], [286, 14, -1, 1], [14, 286, 1, -1], [286, 286, -1, -1]].forEach(([x, y, dx, dy]) => { g.save(); g.translate(x, y); g.scale(dx, dy); g.fillStyle = blue(.85);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(34, 6, 38, 38); g.quadraticCurveTo(6, 34, 0, 0); g.fill(); g.strokeStyle = '#f6f2e8'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(6, 6); g.lineTo(28, 28); g.stroke(); g.restore(); });
  g.strokeStyle = 'rgba(120,110,90,.22)'; g.lineWidth = .5; const r = mulberry(45); for (let i = 0; i < 30; i++) { let x = r() < .5 ? 14 + r() * 20 : 266 + r() * 20, y = r() * 300, a = r() * TAU; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { a += (r() - .5); x += Math.cos(a) * 6; y += Math.sin(a) * 6; g.lineTo(x, y); } g.stroke(); }
});

/* Pattern Repeat: a printed textile. An ogee lattice of vines on indigo, each cell holding a tiny valley with its sun. */
set('morris', (g) => {
  g.fillStyle = '#25304a'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(46), W = 75, H = 100;
  const motif = (cx, cy) => { g.save(); g.translate(cx, cy); g.fillStyle = '#c9472f'; circ(g, 0, -8, 9); g.fill();
    g.fillStyle = '#8fae7a'; g.beginPath(); g.moveTo(-20, 0); g.lineTo(0, 16); g.lineTo(20, 0); g.lineTo(20, 18); g.lineTo(-20, 18); g.fill();
    g.fillStyle = '#4f7a52'; g.beginPath(); g.moveTo(-20, 8); g.lineTo(0, 22); g.lineTo(20, 8); g.lineTo(20, 24); g.lineTo(-20, 24); g.fill(); g.restore(); };
  g.strokeStyle = '#e7d3a6'; g.lineWidth = 2.6;
  for (let col = -1; col < 6; col++) { const x0 = col * W; [1, -1].forEach(d => { g.beginPath(); for (let y = -10; y <= 310; y += 3) { const x = x0 + W / 2 + d * Math.sin(y / H * PI) * W / 2; y < -9 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }); }
  for (let col = -1; col < 6; col++) for (let row = -1; row < 4; row++) { const cx = col * W + W / 2, cy = row * H * 2 + H; motif(cx, cy); motif(cx + W / 2, cy + H); }
  g.fillStyle = '#e7d3a6'; for (let col = -1; col < 6; col++) for (let y = 0; y < 300; y += 25) { const x = col * W + W / 2 + Math.sin(y / H * PI) * W / 2; g.save(); g.translate(x, y); g.rotate((y / 25 % 2 ? 1 : -1) * .8); g.beginPath(); g.ellipse(6, 0, 7, 2.6, 0, 0, TAU); g.fill(); g.restore(); }
  grain(g, .14);
});

/* ---------------- album covers and type ---------------- */

/* Pulsar Lines: the valley as stacked line plots, white on black, each line hiding the ones behind. */
add('pulsar', (g) => {
  g.fillStyle = '#0f0f10'; g.fillRect(0, 0, SZ, SZ); const n = P.noise1(501), n2 = P.noise1(503);
  for (let k = 0; k < 46; k++) { const y0 = 46 + k * 4.9, pts = [];
    for (let x = 60; x <= 240; x += 1.5) { const d = Math.abs(x - 150) / 90, env = Math.max(0, 1 - d) ** 1.4, valley = (1 - Math.max(0, 1 - Math.abs(x - 150) / 60)) * 1;
      const h = env * (10 + 26 * valley * (n(k * .7 + x * .05) * .7 + n2(x * .13 + k) * .5)); pts.push([x, y0 - h]); }
    g.fillStyle = '#0f0f10'; poly(g, [...pts, [240, y0 + 2], [60, y0 + 2]]); g.fill(); g.strokeStyle = '#f2efe8'; g.lineWidth = 1.1; strokeLine(g, pts); }
});

/* Prism: one beam of white light enters the valley and leaves as a spectrum, running down the slope toward you. */
add('prism', (g) => {
  g.fillStyle = '#121214'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 130, depth: 60, power: 1, rough: 0, seed: 1 }), near = P.ridge({ base: 170, depth: 90, power: 1.6, rough: 0, seed: 1 });
  g.strokeStyle = '#e8e6e0'; g.lineWidth = 1.4; strokeLine(g, P.line(far, 0, 300, 4)); strokeLine(g, P.line(near, 0, 300, 4));
  g.strokeStyle = '#f2efe8'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(10, 40); g.lineTo(150, near(150)); g.stroke();
  const cols = ['#e24b3b', '#f2913a', '#f5d547', '#5bb36a', '#3f7fd0', '#7a55b8'];
  cols.forEach((c, i) => { g.fillStyle = c; const o = i * 7; poly(g, [[150, near(150)], [150 + 3, near(150)], [240 + o * 1.2, 300], [230 + o * 1.2, 300]]); g.fill(); });
});

/* Pop Repeat: the same view screen-printed four times, each in a different set of loud flat colours. */
add('pop', (g) => {
  const sets = [['#f7d23e', '#e8442e', '#1f8a5c', '#2f6db5'], ['#f29ab8', '#f7d23e', '#2f6db5', '#1b1b2a'], ['#5bc0d8', '#f06a2e', '#7b3fa0', '#f7d23e'], ['#f06a2e', '#f2efe8', '#e8442e', '#1f8a5c']];
  sets.forEach(([sky, sun, far, near], i) => { const ox = (i % 2) * 150, oy = Math.floor(i / 2) * 150; g.save(); g.beginPath(); g.rect(ox, oy, 150, 150); g.clip(); g.translate(ox, oy); g.scale(.5, .5);
    g.fillStyle = sky; g.fillRect(0, 0, 300, 300); g.fillStyle = sun; circ(g, 152 + i, 120, 46); g.fill();
    g.fillStyle = far; poly(g, P.under(P.ridge({ base: 140, depth: 70, power: 1, rough: 0, seed: 1 }))); g.fill(); g.fillStyle = near; poly(g, P.under(P.ridge({ base: 185, depth: 100, power: 1.6, rough: 0, seed: 1 }))); g.fill();
    g.strokeStyle = '#141414'; g.lineWidth = 3; g.globalAlpha = .7; g.translate(3, 2); strokeLine(g, P.line(P.ridge({ base: 185, depth: 100, power: 1.6, rough: 0, seed: 1 }))); g.restore(); });
  grain(g, .14);
});

/* Duotone: a jazz-record photograph in two inks, cropped hard, with a big solid colour block. */
add('duotone', (g) => {
  const r = mulberry(531), far = P.ridge({ base: 150, depth: 55, power: 1, rough: 14, seed: 533 }), near = P.ridge({ base: 185, depth: 80, power: 1.5, rough: 9, seed: 535 }), n = P.noise1(537);
  const A = hex('#0e3b5c'), B = hex('#f2efe8');
  blit(g, pixels(SZ, (x, y) => { let v = .78 - y / 600 + (n(x * .03 + y * .01) - .5) * .1; if (Math.hypot(x - 150, y - 120) < 22) v = 1; if (y > far(x)) v = .45 + (n(x * .08) - .5) * .15; if (y > near(x)) v = .14 + (n(x * .1 + y * .03) - .5) * .1;
    const t = clamp(v + (r() - .5) * .08); return A.map((a, k) => a + (B[k] - a) * t); }), true);
  g.fillStyle = '#e8a33c'; g.fillRect(0, 0, 300, 74); g.fillStyle = '#0e3b5c'; g.fillRect(0, 74, 300, 4);
});

/* Nested Squares: colour against colour. Four squares stepping down toward the bottom edge, each a colour of the valley. */
add('squares', (g) => {
  const C = ['#e9b98a', '#c9643c', '#5f7f4b', '#f4d27a'];
  [[0, 0, 300], [30, 45, 240], [60, 90, 180], [96, 144, 108]].forEach(([x, y, s], i) => { g.fillStyle = C[i]; g.fillRect(x, y, s, s); });
  grain(g, .1);
});

/* Made of Words: the picture is written. "sky" fills the sky, "sun" the sun, "valley" the slopes, each word set in a different weight. */
add('words', (g) => {
  g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, SZ, SZ);
  const far = P.ridge({ base: 140, depth: 70, power: 1.1, rough: 0, seed: 1 }), near = P.ridge({ base: 185, depth: 100, power: 1.6, rough: 0, seed: 1 });
  const fillWords = (pts, word, font, col, size, lead) => P.clip(g, pts, () => { g.font = font.replace('$', size + 'px'); g.fillStyle = col; let o = 0; for (let y = size; y < 320; y += lead) { let line = ''; while (g.measureText(line).width < 340) line += word + ' '; g.fillText(line, -((o * 13) % 40), y); o++; } });
  fillWords(rectPts(0, 0, 300, 300), 'sky', 'italic 400 $ "Cormorant Garamond", Georgia, serif', '#8fa6c6', 13, 12);
  g.fillStyle = '#f6f1e6'; circ(g, 150, 122, 30); g.fill(); fillWords(circlePts(150, 122, 30, 50), 'sun', '800 $ Archivo, "Arial Black", sans-serif', '#e8742a', 10, 9);
  g.fillStyle = '#f6f1e6'; poly(g, P.under(far)); g.fill(); fillWords(P.under(far), 'valley', '500 $ "DM Mono", monospace', '#8a9a5f', 9, 9);
  g.fillStyle = '#f6f1e6'; poly(g, P.under(near)); g.fill(); fillWords(P.under(near), 'valley', '800 $ Archivo, "Arial Black", sans-serif', '#3f5a40', 11, 10);
});

/* Typewriter: the valley typed character by character, dense letters for dark, full stops for light. */
add('typewriter', (g) => {
  g.fillStyle = '#f4efe4'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(561), ramp = ' .,:;-=+*#%@';
  const far = P.ridge({ base: 150, depth: 55, power: 1, rough: 10, seed: 563 }), near = P.ridge({ base: 185, depth: 85, power: 1.6, rough: 6, seed: 565 });
  const lum = (x, y) => y > near(x) ? .15 : y > far(x) ? .45 : Math.hypot(x - 150, y - 122) < 24 ? 1 : .72 + y / 1200;
  g.font = '500 8px "DM Mono", "Courier New", monospace'; g.textBaseline = 'top';
  for (let y = 10; y < 290; y += 8) for (let x = 12; x < 288; x += 5.6) { const v = lum(x, y), ch = ramp[Math.min(ramp.length - 1, Math.floor((1 - v) * ramp.length))]; g.fillStyle = `rgba(30,28,40,${(.75 + r() * .25).toFixed(2)})`; g.fillText(ch, x + (r() - .5) * .6, y + (r() - .5) * .6); }
});

/* Psychedelic: a sixties concert poster. The valley warped into flowing stripes of hot colour radiating from the sun. */
add('psych', (g) => {
  const C = ['#e8442e', '#f7a23e', '#f7d23e', '#f29ab8', '#7b3fa0', '#2f6db5'].map(hex), far = P.ridge({ base: 150, depth: 70, power: 1.2, rough: 0, seed: 1 });
  blit(g, pixels(SZ, (x, y) => { const d = Math.hypot(x - 150, (y - 130) * 1.1), a = Math.atan2(y - 130, x - 150); let v;
    if (y > far(x)) v = (y - far(x)) / 10 + Math.sin(x * .04) * 2 + 20; else v = d / 12 + Math.sin(a * 6 + d * .04) * .8; const i = ((Math.floor(v) % 6) + 6) % 6; return d < 26 && y < far(x) ? [255, 240, 190] : C[i]; }));
  grain(g, .1);
});

/* Constructivist: a poster in red and black. Two hard diagonals make the valley, a red circle drops between them. */
add('construct', (g) => {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#d23a2a'; circ(g, 150, 150, 52); g.fill();
  g.fillStyle = '#1b1a1a'; poly(g, [[-10, 90], [160, 300], [-10, 300]]); g.fill(); poly(g, [[310, 70], [130, 300], [310, 300]]); g.fill();
  g.fillStyle = '#d23a2a'; poly(g, [[0, 40], [300, 18], [300, 30], [0, 52]]); g.fill();
  g.fillStyle = '#1b1a1a'; g.fillRect(36, 70, 6, 36); g.fillRect(48, 70, 6, 24);
  grain(g, .14);
});

/* Polaroid: an instant photo of the valley, slightly faded, in its white frame on the table. */
add('polaroid', (g) => {
  g.fillStyle = '#d9cdb6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(591);
  g.save(); g.translate(150, 150); g.rotate(-.05); g.fillStyle = 'rgba(60,40,20,.2)'; g.fillRect(-104, -116, 212, 248); g.fillStyle = '#fbf9f4'; g.fillRect(-108, -122, 212, 248);
  const far = P.ridge({ base: 70, depth: 45, power: 1, rough: 8, seed: 593 }), near = P.ridge({ base: 100, depth: 70, power: 1.6, rough: 5, seed: 595 }), W = 188;
  const img = pixels(W, (x, y) => { const X = x / W * 300; let c = [168 + y * .2, 196 - y * .1, 214 - y * .4]; if (Math.hypot(x - 94, y - 60) < 14) c = [255, 238, 200]; if (y > far(X) * .62) c = [150, 160, 112]; if (y > near(X) * .62) c = [78, 98, 64];
    const n = (r() - .5) * 14; return [c[0] * .9 + 22 + n, c[1] * .9 + 18 + n, c[2] * .85 + 20 + n]; });
  g.drawImage(img, -96, -110, W, W); g.restore();
  grain(g, .1);
});

/* Collage: torn paper. Scraps of sky from one magazine, a sun from another, hills ripped from a third, glued down slightly crooked. */
add('collage', (g) => {
  g.fillStyle = '#f2ebde'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(601);
  const torn = (pts, fill, pattern) => { const p = jitter(pts, (r() * 1e4) | 0, 3.2, 5); g.fillStyle = '#fbf8f1'; poly(g, p.map(([x, y]) => [x + 1.5, y + 1.5])); g.fill(); g.fillStyle = fill; poly(g, p); g.fill(); if (pattern) P.clip(g, p, pattern); };
  torn(rectPts(16, 14, 290, 150), '#9cc0d8', () => { g.fillStyle = 'rgba(255,255,255,.5)'; for (let y = 20; y < 150; y += 9) for (let x = 20; x < 290; x += 22) g.fillRect(x + (y % 2) * 8, y, 12, 2); });
  torn(rectPts(30, 120, 280, 210), '#f0c9a0');
  torn(circlePts(152, 130, 34, 30), '#e8572e');
  torn(P.under(P.ridge({ base: 150, depth: 70, power: 1, rough: 6, seed: 603 }), 292, 10, 292, 8), '#8faa6a', () => { g.strokeStyle = 'rgba(60,80,40,.3)'; g.lineWidth = .6; for (let y = 100; y < 300; y += 3) { g.beginPath(); g.moveTo(0, y); g.lineTo(300, y + 6); g.stroke(); } });
  torn(P.under(P.ridge({ base: 190, depth: 95, power: 1.7, rough: 4, seed: 605 }), 290, 12, 290, 8), '#2f4f3f', () => { g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 300; i++) { circ(g, r() * 300, 180 + r() * 120, 1.2); g.fill(); } });
  g.fillStyle = 'rgba(230,214,170,.75)'; g.save(); g.translate(250, 30); g.rotate(.5); g.fillRect(-20, -6, 40, 12); g.restore();
  grain(g, .14);
});

/* Mid-century: a modernist illustration. Faceted hills in flat tones, a sun of concentric rings, a bird on a wire of a horizon. */
add('midcentury', (g) => {
  g.fillStyle = '#efe2c8'; g.fillRect(0, 0, SZ, SZ);
  [['#e9a25a', 60], ['#ef8f4a', 46], ['#e46d3a', 32]].forEach(([c, rr]) => { g.fillStyle = c; circ(g, 150, 120, rr); g.fill(); });
  const facets = [[[0, 120], [80, 200], [0, 300]], [[80, 200], [150, 230], [0, 300]], [[300, 110], [210, 190], [300, 300]], [[210, 190], [150, 230], [300, 300]], [[150, 230], [0, 300], [300, 300]], [[0, 120], [40, 140], [80, 200]], [[300, 110], [250, 150], [210, 190]]];
  ['#5f7f5a', '#3f5f4a', '#6f8f62', '#4a6a50', '#2f4a3a', '#86a072', '#86a072'].forEach((c, i) => { g.fillStyle = c; poly(g, facets[i]); g.fill(); });
  g.fillStyle = '#2f2a26'; g.beginPath(); g.ellipse(64, 70, 7, 4, -.2, 0, TAU); g.fill(); g.beginPath(); g.moveTo(58, 70); g.lineTo(48, 66); g.lineTo(58, 74); g.fill(); circ(g, 70, 67, 3); g.fill();
  g.fillStyle = '#e46d3a'; g.beginPath(); g.moveTo(73, 67); g.lineTo(78, 68); g.lineTo(73, 69); g.fill();
  grain(g, .12);
});
})();
