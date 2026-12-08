window.FC = (() => {
const PI = Math.PI, SZ = 300, PAPER = '#f2ecdf';
const INK = { pink: '#ef6fa3', blue: '#2f4fb5', yellow: '#ffd23f', red: '#e8463c' };
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const $ = id => document.getElementById(id);

/* ---------- paper + grain (from Small Attentions) ---------- */
(() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const id = g.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const v = 238 + Math.random() * 17; id.data[i] = v; id.data[i + 1] = v * .985; id.data[i + 2] = v * .955; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0);
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(60,70,120,${(Math.random() * .1).toFixed(3)})`; g.lineWidth = .5; g.beginPath(); const x = Math.random() * 256, y = Math.random() * 256, a = Math.random() * 6.3; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); g.stroke(); }
  document.documentElement.style.setProperty('--tex', `url(${c.toDataURL()})`);
})();
const GRAIN = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const r = mulberry(9);
  for (let i = 0; i < 3800; i++) { g.fillStyle = `rgba(30,25,60,${(r() * .18).toFixed(3)})`; g.fillRect(r() * 256, r() * 256, r() < .85 ? 1 : 2, 1); }
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,252,240,${(r() * .4).toFixed(3)})`; g.fillRect(r() * 256, r() * 256, 1, 1); }
  return c;
})();
function grain(g, a = .35) { g.save(); g.globalAlpha = a; g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.fillRect(0, 0, SZ, SZ); g.restore(); }

/* ---------- the shared scene: Sky Valley. A big sky, a sun resting in the notch of a V-shaped valley, a lake on the valley floor ---------- */
const HZ = 240, SUN = { x: 150, y: 146, r: 38 };
const farY = x => { const d = Math.min(1, Math.abs(x - 150) / 150); return 184 - 96 * d ** .85 + 3.5 * Math.sin(x * .07 + .8) * d; };
const nearY = x => { const d = Math.min(1, Math.abs(x - 150) / 150); return 238 - 112 * d ** 1.25 + 2.5 * Math.sin(x * .05 + 2) * d; };
const hill = (fn, x0 = -10, x1 = 310, bottom = HZ) => { const p = []; for (let x = x0; x <= x1; x += 5) p.push([x, fn(x)]); p.push([x1, bottom], [x0, bottom]); return p; };
const edge = (fn, x0 = -10, x1 = 310) => { const p = []; for (let x = x0; x <= x1; x += 4) p.push([x, fn(x)]); return p; };
function poly(g, pts, close = true) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); }
function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 2 * PI); }

// Brightness map (1 = light) that pixel and line filters sample from.
const L = (() => {
  const c = document.createElement('canvas'); c.width = c.height = SZ; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, HZ); gr.addColorStop(0, 'rgb(140,140,140)'); gr.addColorStop(1, 'rgb(204,204,204)');
  g.fillStyle = gr; g.fillRect(0, 0, SZ, HZ);
  g.fillStyle = '#fff'; circ(g, SUN.x, SUN.y, SUN.r); g.fill();
  g.fillStyle = 'rgb(107,107,107)'; poly(g, hill(farY)); g.fill();
  g.fillStyle = 'rgb(41,41,41)'; poly(g, hill(nearY)); g.fill();
  const w = g.createLinearGradient(0, HZ, 0, SZ); w.addColorStop(0, 'rgb(107,107,107)'); w.addColorStop(1, 'rgb(77,77,77)');
  g.fillStyle = w; g.fillRect(0, HZ, SZ, SZ - HZ);
  g.fillStyle = 'rgb(235,235,235)'; [].forEach(([hw, y]) => g.fillRect(SUN.x - hw / 2, y, hw, 3));
  const d = g.getImageData(0, 0, SZ, SZ).data, out = new Float32Array(SZ * SZ);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4] / 255;
  return out;
})();
const lum = (x, y) => L[clamp(Math.round(y), 0, SZ - 1) * SZ + clamp(Math.round(x), 0, SZ - 1)];

function dotPat(g, S, color, r, sp, ang) {
  const size = Math.max(2, Math.round(sp * S)), kk = size / sp, c = document.createElement('canvas'); c.width = c.height = size;
  const gg = c.getContext('2d'); gg.scale(kk, kk); gg.fillStyle = color;
  for (const [x, y] of [[0, 0], [sp, 0], [0, sp], [sp, sp], [sp / 2, sp / 2]]) { gg.beginPath(); gg.arc(x, y, r, 0, 7); gg.fill(); }
  const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().rotateSelf(ang).scaleSelf(1 / kk)); return p;
}
function jitter(pts, seed, amp, step = 6) {
  const r = mulberry(seed), out = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n], m = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let j = 0; j < m; j++) out.push([x1 + (x2 - x1) * j / m + (r() - .5) * amp, y1 + (y2 - y1) * j / m + (r() - .5) * amp]);
  }
  return out;
}
const circlePts = (x, y, r, n = 40) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * PI) * r, y + Math.sin(i / n * 2 * PI) * r]);
const rectPts = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function pixels(res, fn) {
  const c = document.createElement('canvas'); c.width = c.height = res; const g = c.getContext('2d'); const id = g.createImageData(res, res);
  for (let y = 0; y < res; y++) for (let x = 0; x < res; x++) { const [r, gg, b] = fn(x, y), i = (y * res + x) * 4; id.data[i] = r; id.data[i + 1] = gg; id.data[i + 2] = b; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0); return c;
}
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function blit(g, c, smooth = false) { g.save(); g.imageSmoothingEnabled = smooth; g.drawImage(c, 0, 0, SZ, SZ); g.restore(); }

/* ---------- the twelve filters ---------- */
const FAM = { Print: INK.pink, Screen: INK.blue, Structure: INK.red, Line: '#f3965a', Hand: '#3d9a6a' };

const CARDS = [
{ id: 'riso', name: 'Risograph', fam: 'Print',
  line: 'Two spot inks, slightly off-register, on uncoated paper.',
  keys: ['spot colour', 'misregistration', 'halftone screen', 'fluoro pink', 'federal blue', 'overprint', 'paper grain', 'no white ink'],
  prompt: 'Render it like a two-colour risograph: fluorescent pink and federal blue only, overprinting with multiply where they meet, each layer nudged 1–2px off-register. Build tones from a coarse halftone screen, never smooth gradients. Off-white uncoated paper with visible grain; highlights are unprinted paper, because riso has no white ink.',
  avoid: 'drop shadows, pure white, smooth gradients',
  draw(g, S) {
    g.fillStyle = PAPER; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
    let gr = g.createLinearGradient(0, 0, 0, HZ); gr.addColorStop(0, 'rgba(239,111,163,.55)'); gr.addColorStop(1, 'rgba(239,111,163,.1)'); g.fillStyle = gr; g.fillRect(0, 0, SZ, HZ);
    gr = g.createLinearGradient(0, 110, 0, HZ); gr.addColorStop(0, 'rgba(255,210,63,0)'); gr.addColorStop(1, 'rgba(255,210,63,.6)'); g.fillStyle = gr; g.fillRect(0, 110, SZ, HZ - 110);
    g.fillStyle = INK.yellow; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r), 3, .6)); g.fill();
    g.save(); g.translate(2.5, 1.5); g.globalAlpha = .5; g.fillStyle = INK.pink; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r - 2), 4, .6)); g.fill(); g.restore();
    g.fillStyle = dotPat(g, S, INK.blue, 1.05, 3, 15); poly(g, jitter(hill(farY), 5, .6)); g.fill();
    g.fillStyle = INK.blue; g.globalAlpha = .92; poly(g, jitter(hill(nearY), 6, .6)); g.fill();
    g.save(); g.translate(-2, 1.5); g.globalAlpha = .55; g.fillStyle = INK.pink; poly(g, jitter(hill(nearY), 7, .6)); g.fill(); g.restore();
    g.globalAlpha = .5; g.fillStyle = INK.blue; g.fillRect(0, HZ, SZ, SZ - HZ); g.globalAlpha = .22; g.fillStyle = INK.pink; g.fillRect(2, HZ + 1, SZ, SZ - HZ);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = PAPER;
    [].forEach(([hw, y], i) => { poly(g, jitter(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 20 + i, .5, 4)); g.fill(); });
    grain(g);
  } },
{ id: 'halftone', name: 'Ben-Day Halftone', fam: 'Print',
  line: 'Every tone built from dots you can see at arm’s length.',
  keys: ['ben-day dots', 'CMYK rosette', 'screen angle', 'dot gain', 'comic print', 'thick keyline', 'flat yellow', 'newsprint'],
  prompt: 'Build every tone from visible dots. Use cyan and magenta halftone screens at different angles (15° and 75°) so they form a rosette, with dot size following darkness. Flat yellow for the brightest area, a thick black keyline around the main shapes, cheap off-white newsprint behind. Make the dots big enough to read from arm’s length.',
  avoid: 'smooth gradients, thin hairlines',
  draw(g) {
    g.fillStyle = '#f3efe4'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
    g.fillStyle = '#ffd400'; circ(g, SUN.x, SUN.y, SUN.r); g.fill();
    const screen = (ang, sp, color, fn) => {
      const ca = Math.cos(ang * PI / 180), sa = Math.sin(ang * PI / 180); g.fillStyle = color; g.beginPath();
      for (let u = -230; u <= 230; u += sp) for (let v = -230; v <= 230; v += sp) {
        const x = 150 + u * ca - v * sa, y = 150 + u * sa + v * ca; if (x < -4 || y < -4 || x > 304 || y > 304) continue;
        const d = fn(x, y); if (d < .04) continue; const r = sp * .6 * Math.sqrt(d); g.moveTo(x + r, y); g.arc(x, y, r, 0, 2 * PI);
      }
      g.fill();
    };
    screen(15, 6, '#14a3d6', (x, y) => (1 - lum(x, y)) * .95);
    screen(75, 6, '#e8308a', (x, y) => (1 - lum(x, y)) * (y < HZ ? .25 + .75 * y / HZ : .35) * .95);
    screen(0, 6, '#ffd400', (x, y) => y < HZ && lum(x, y) < .99 ? .55 * y / HZ : 0);
    g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#181818'; g.lineWidth = 2.6; g.lineJoin = 'round';
    circ(g, SUN.x, SUN.y, SUN.r); g.stroke(); poly(g, edge(farY), false); g.stroke(); poly(g, edge(nearY), false); g.stroke();
    g.beginPath(); g.moveTo(0, HZ); g.lineTo(SZ, HZ); g.stroke();
    grain(g, .25);
  } },
{ id: 'dither', name: '1-bit Dither', fam: 'Screen',
  line: 'Two colours and a threshold matrix doing all the shading.',
  keys: ['1-bit', 'ordered dither', 'Bayer 8×8', 'two colours', 'pixel-crisp', 'early Mac', 'image-rendering: pixelated', 'bitmap type'],
  prompt: 'Reduce everything to two colours: an off-black and a warm grey-white. Make mid-tones with an ordered Bayer 8×8 dither at 2px pixels, scaled up with image-rendering: pixelated so nothing blurs. Set type in a bitmap or monospace face. It should feel like a 1987 Macintosh screen.',
  avoid: 'anti-aliasing, a third colour, soft blur',
  draw(g) {
    let B = [[0]]; for (let n = 1; n < 8; n *= 2) { const nb = []; for (let y = 0; y < n * 2; y++) { nb[y] = []; for (let x = 0; x < n * 2; x++) nb[y][x] = 4 * B[y % n][x % n] + [[0, 2], [3, 1]][Math.floor(y / n)][Math.floor(x / n)]; } B = nb; }
    const dk = hex('#26242c'), lt = hex('#e6e2d6');
    blit(g, pixels(150, (x, y) => { const l = clamp((lum(x * 2 + 1, y * 2 + 1) - .5) * 1.2 + .5); return l > (B[y % 8][x % 8] + .5) / 64 ? lt : dk; }));
  } },
{ id: 'mosaic', name: 'Low-res Mosaic', fam: 'Screen',
  line: 'Big square pixels snapped to a six-colour ramp.',
  keys: ['big pixels', 'posterize', 'limited palette', 'six colours', 'sunset ramp', 'nearest-neighbour', 'block grid', '25 × 25'],
  prompt: 'Down-sample to a coarse grid, about 25 cells across, and snap each cell to a fixed six-colour ramp from deep violet through magenta and coral to pale cream. Hard square edges, no outlines, nearest-neighbour scaling. Let the palette ramp carry all the depth.',
  avoid: 'dither noise, more than six colours',
  draw(g) {
    const P = ['#2a1b47', '#5a2f78', '#b23f7f', '#ef7a62', '#f8b86a', '#fff0d2'].map(hex), N = 25, cell = SZ / N;
    blit(g, pixels(N, (cx, cy) => { let s = 0, k = 0; for (let y = 1; y < cell; y += 3) for (let x = 1; x < cell; x += 3) { s += lum(cx * cell + x, cy * cell + y); k++; } return P[Math.min(5, Math.floor((s / k) * 6))]; }));
  } },
{ id: 'swiss', name: 'Swiss Grid', fam: 'Structure',
  line: 'A strict grid, one heavy grotesk, one red.',
  keys: ['international style', 'modular grid', 'flush left', 'ragged right', 'grotesk', 'one red', 'asymmetry', 'white space'],
  prompt: 'Lay it out on a strict six-column grid with generous margins. One heavy grotesk, flush left, ragged right; set one number or word very large and everything else small. Only black, off-white and a single signal red. Asymmetric balance, every edge on the grid, plenty of empty space.',
  avoid: 'centring everything, decorative fonts, a second accent',
  draw(g) {
    g.fillStyle = '#f3f2ed'; g.fillRect(0, 0, SZ, SZ);
    const m = 18, cw = (SZ - 2 * m - 5 * 8) / 6; g.strokeStyle = 'rgba(0,0,0,.07)'; g.lineWidth = .6;
    for (let i = 0; i < 6; i++) { const x = m + i * (cw + 8); g.strokeRect(x, m, cw, SZ - 2 * m); }
    g.fillStyle = '#e2231a'; circ(g, 196, 130, 58); g.fill();
    g.fillStyle = '#111'; g.fillRect(m, 196, SZ - 2 * m, 8);
    [[214, 5, 264], [226, 3.5, 222], [236, 2.4, 180], [244, 1.6, 136], [250, 1, 94]].forEach(([y, h, w]) => g.fillRect(m, y, w, h));
    g.font = '800 64px Archivo, "Helvetica Neue", Arial, sans-serif'; g.textBaseline = 'alphabetic'; g.fillText('18:42', m - 3, 80);
    g.font = '500 9.5px Archivo, "Helvetica Neue", Arial, sans-serif'; g.fillText('Sunset, west ridge', m, 98); g.fillText('Weather 05', m, 110);
    g.fillText('Position', m + 4 * (cw + 8), 270); g.fillText('52° 31′ N', m + 4 * (cw + 8), 282);
  } },
{ id: 'bauhaus', name: 'Bauhaus Primitives', fam: 'Structure',
  line: 'Circle, square, triangle, and the three primaries.',
  keys: ['circle square triangle', 'red yellow blue', 'black bars', 'compass and ruler', 'flat fills', 'interlocking', 'cream ground', 'construction'],
  prompt: 'Rebuild the image from circles, squares and triangles only, drawn as if with compass and ruler. Use red, yellow and blue plus black on a warm cream ground. Thick black bars carry the structure. Flat fills, no outlines, no texture; let overlapping shapes interlock.',
  avoid: 'organic curves, gradients, small details',
  draw(g) {
    g.fillStyle = '#ede3cc'; g.fillRect(0, 0, SZ, SZ);
    g.fillStyle = '#1f4aa8'; poly(g, [[0, 190], [96, 40], [176, 190]]); g.fill();
    g.fillStyle = '#d9342b'; circ(g, 196, 116, 62); g.fill();
    g.fillStyle = '#111'; g.fillRect(0, 188, SZ, 14); g.fillRect(150, 18, 10, 170);
    g.fillStyle = '#f2b705'; g.beginPath(); g.arc(92, 300, 96, PI, 2 * PI); g.fill();
    g.fillStyle = '#1f4aa8'; g.fillRect(206, 214, 74, 74);
    g.fillStyle = '#ede3cc'; circ(g, 243, 251, 20); g.fill();
    g.fillStyle = '#111'; circ(g, 243, 251, 8); g.fill();
    grain(g, .2);
  } },
{ id: 'cutpaper', name: 'Cut Paper', fam: 'Hand',
  line: 'Scissor-cut shapes layered with soft shadows.',
  keys: ['collage', 'scissor edges', 'layered paper', 'soft cast shadow', 'flat matte colour', 'slight rotation', 'tactile', 'Matisse'],
  prompt: 'Make each shape a separate piece of coloured paper cut by hand: slightly wobbly edges, a degree or two of rotation, flat matte colour. Layer the pieces with a short, soft shadow under each so they lift off the page. Warm paper background.',
  avoid: 'perfect vectors, gloss, outlines',
  draw(g, S) {
    g.fillStyle = '#f4ecdc'; g.fillRect(0, 0, SZ, SZ);
    const piece = (pts, color, seed, rot = 0) => {
      g.save(); g.translate(150, 150); g.rotate(rot * PI / 180); g.translate(-150, -150);
      g.shadowColor = 'rgba(70,45,20,.24)'; g.shadowBlur = 5 * S; g.shadowOffsetX = 1.5 * S; g.shadowOffsetY = 2.5 * S;
      g.fillStyle = color; poly(g, jitter(pts, seed, 1.6, 7)); g.fill(); g.restore();
    };
    piece(rectPts(16, 14, 286, 244), '#a7cfdc', 1, -1.2);
    piece(circlePts(SUN.x, SUN.y - 4, SUN.r), '#f29a38', 2, 2);
    piece(hill(farY, 18, 284, 244), '#77a565', 3, -.6);
    piece(hill(nearY, 18, 286, 244), '#2d6b5f', 4, .8);
    piece(rectPts(12, 236, 290, 290), '#3b6ea8', 5, .9);
    grain(g, .3);
  } },
{ id: 'blueprint', name: 'Blueprint', fam: 'Structure',
  line: 'White linework, dimensions and a title block on cyanotype blue.',
  keys: ['cyanotype blue', 'white linework', 'construction grid', 'dimension lines', 'annotations', 'title block', 'monospace labels', 'no fills'],
  prompt: 'Draw it as a technical blueprint: deep cyanotype blue ground, a faint 10px construction grid, everything in thin white line with nothing filled. Add dimension lines with arrowheads, measurements in a monospace face, and a small title block in one corner with a sheet number and scale.',
  avoid: 'filled shapes, colour accents, rounded friendly UI',
  draw(g) {
    g.fillStyle = '#1d4e95'; g.fillRect(0, 0, SZ, SZ);
    for (let i = 0; i <= SZ; i += 10) { g.strokeStyle = i % 50 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.17)'; g.lineWidth = .6; g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.92)'; g.fillStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 1.1;
    g.save(); circ(g, SUN.x, SUN.y, SUN.r); g.clip(); g.restore();
    g.save(); g.beginPath(); g.rect(0, 0, SZ, SZ); poly(g, hill(farY)); g.clip('evenodd'); circ(g, SUN.x, SUN.y, SUN.r); g.stroke(); g.restore();
    g.setLineDash([2, 3]); g.save(); poly(g, hill(farY)); g.clip(); circ(g, SUN.x, SUN.y, SUN.r); g.stroke(); g.restore(); g.setLineDash([]);
    g.beginPath(); g.moveTo(SUN.x - 6, SUN.y); g.lineTo(SUN.x + 6, SUN.y); g.moveTo(SUN.x, SUN.y - 6); g.lineTo(SUN.x, SUN.y + 6); g.stroke();
    const a = -2.4, ex = SUN.x + Math.cos(a) * SUN.r, ey = SUN.y + Math.sin(a) * SUN.r;
    g.beginPath(); g.moveTo(SUN.x, SUN.y); g.lineTo(ex, ey); g.stroke();
    g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 6 * Math.cos(a + 2.7), ey + 6 * Math.sin(a + 2.7)); g.lineTo(ex + 6 * Math.cos(a - 2.7), ey + 6 * Math.sin(a - 2.7)); g.closePath(); g.fill();
    g.font = '500 8px "DM Mono", ui-monospace, monospace'; g.fillText('R 46', SUN.x - 30, SUN.y - 26);
    poly(g, edge(farY), false); g.stroke(); poly(g, edge(nearY), false); g.stroke();
    g.beginPath(); g.moveTo(0, HZ); g.lineTo(SZ, HZ); g.stroke();
    g.setLineDash([6, 4]); [252, 264, 278].forEach(y => { g.beginPath(); g.moveTo(8, y); g.lineTo(180, y); g.stroke(); }); g.setLineDash([]);
    const dx = 14; g.beginPath(); g.moveTo(dx, SUN.y); g.lineTo(dx, HZ); g.moveTo(dx - 4, SUN.y); g.lineTo(dx + 4, SUN.y); g.moveTo(dx - 4, HZ); g.lineTo(dx + 4, HZ); g.stroke();
    g.save(); g.translate(dx + 9, (SUN.y + HZ) / 2); g.rotate(-PI / 2); g.textAlign = 'center'; g.fillText('94.0', 0, 0); g.restore();
    g.font = '500 7px "DM Mono", ui-monospace, monospace'; g.fillText('DATUM ±0.00', 222, HZ - 5);
    g.fillStyle = '#1d4e95'; g.fillRect(192, 252, 98, 40); g.strokeRect(192, 252, 98, 40);
    g.beginPath(); g.moveTo(192, 266); g.lineTo(290, 266); g.moveTo(240, 266); g.lineTo(240, 292); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText('SUNSET / WEST RIDGE', 197, 262); g.fillText('SHEET 08', 197, 282); g.fillText('SCALE 1:50', 245, 282);
  } },
{ id: 'woodcut', name: 'Woodcut', fam: 'Hand',
  line: 'Tone carved as line weight, in one black ink.',
  keys: ['relief print', 'carved lines', 'line weight as tone', 'black ink', 'gouge marks', 'rough border', 'high contrast', 'folk print'],
  prompt: 'Treat it as a relief print. Make tone from parallel carved lines whose thickness swells in the shadows and thins to nothing in the light. One black ink on warm paper, a rough hand-cut border, a little irregularity in every line. No greys, only line weight.',
  avoid: 'grey fills, smooth vector curves, colour',
  draw(g) {
    const ink = '#1a1613', paper = '#efe7d4', r = mulberry(44); g.fillStyle = paper; g.fillRect(0, 0, SZ, SZ); g.fillStyle = ink;
    for (let y0 = 3; y0 < SZ; y0 += 4.4) {
      const top = [], bot = [];
      for (let x = -2; x <= 302; x += 2) { const yy = y0 + Math.sin(x * .045 + y0 * .3) * .7, w = clamp((1 - lum(x, yy)) * 1.25 - .1) * 4.1 * (.9 + r() * .2); top.push([x, yy - w / 2]); bot.push([x, yy + w / 2]); }
      poly(g, top.concat(bot.reverse())); g.fill();
    }
    g.save(); poly(g, [...edge(farY, 0, 300), [300, 0], [0, 0]]); g.clip(); g.fillStyle = paper;
    for (let i = 0; i < 15; i++) { const a = PI + .12 + i * (PI - .24) / 14, w = .022; g.beginPath(); g.moveTo(SUN.x + Math.cos(a - w) * 54, SUN.y + Math.sin(a - w) * 54); g.lineTo(SUN.x + Math.cos(a) * 320, SUN.y + Math.sin(a) * 320); g.lineTo(SUN.x + Math.cos(a + w) * 54, SUN.y + Math.sin(a + w) * 54); g.fill(); }
    g.restore();
    g.strokeStyle = ink; g.lineWidth = 2.2; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r), 8, .8)); g.stroke();
    g.lineWidth = 7; poly(g, jitter(rectPts(4, 4, 296, 296), 9, 1.4, 10)); g.stroke();
    grain(g, .3);
  } },
{ id: 'plotter', name: 'Pen Plotter', fam: 'Line',
  line: 'Single-weight hatching, two pens, no fills.',
  keys: ['generative hatching', 'cross-hatch', 'single-weight line', 'two pens', 'ballpoint blue', 'SVG paths', 'density as tone', 'no fills'],
  prompt: 'Draw only with single-weight lines, as a pen plotter would. Shade with hatching: one direction for light tone, cross-hatching for mid tone, a third angle for the darkest. Two pens: blue for everything, red for one focal shape. White paper, no fills, no gradients.',
  avoid: 'fills, varying stroke widths, blur',
  draw(g) {
    g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, SZ, SZ);
    const hatch = (ang, sp, cond) => {
      const dx = Math.cos(ang), dy = Math.sin(ang); g.beginPath();
      for (let o = -230; o <= 230; o += sp) { let on = false;
        for (let t = -230; t <= 230; t += 1.5) { const x = 150 - dy * o + dx * t, y = 150 + dx * o + dy * t, ok = x >= 4 && y >= 4 && x <= 296 && y <= 296 && cond(1 - lum(x, y), y);
          if (ok && !on) { g.moveTo(x, y); on = true; } else if (ok) g.lineTo(x, y); else on = false; } }
      g.stroke();
    };
    g.strokeStyle = '#2847a8'; g.lineWidth = .55; g.lineCap = 'round';
    hatch(PI / 4, 3.6, d => d > .22); hatch(-PI / 4, 3.6, d => d > .5); hatch(0, 3.6, d => d > .72);
    g.lineWidth = .9; poly(g, edge(farY, 4, 296), false); g.stroke(); poly(g, edge(nearY, 4, 296), false); g.stroke();
    g.strokeStyle = '#d8452f'; g.lineWidth = .6;
    g.save(); g.beginPath(); g.rect(0, 0, SZ, SZ); poly(g, hill(farY)); g.clip('evenodd');
    g.beginPath(); for (let a = 0; a < 2 * PI * 9; a += .08) { const rr = SUN.r * a / (2 * PI * 9); const x = SUN.x + Math.cos(a) * rr, y = SUN.y + Math.sin(a) * rr; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  } },
{ id: 'contour', name: 'Contour Map', fam: 'Line',
  line: 'Brightness read as elevation, drawn as isolines.',
  keys: ['topographic', 'isolines', 'index contours', 'elevation', 'marching squares', 'earth brown', 'spot heights', 'cartographic'],
  prompt: 'Treat brightness as elevation and draw it as a topographic map: evenly spaced contour lines in earth brown, every fourth line heavier as an index contour, a few small spot-height numbers. Pale paper, no fills, nothing but lines and tiny labels.',
  avoid: 'fills, colour gradients, heavy labels',
  draw(g) {
    g.fillStyle = '#f0e9d6'; g.fillRect(0, 0, SZ, SZ);
    g.fillStyle = 'rgba(120,170,190,.28)'; g.fillRect(0, HZ, SZ, SZ - HZ);
    const N = 76, st = 4; let H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * st, y = j * st; H[j * N + i] = 1 - lum(x, y) + .05 * Math.sin(x * .07) * Math.cos(y * .05); }
    for (let pass = 0; pass < 3; pass++) { const o = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0, k = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const ii = i + a, jj = j + b; if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue; s += H[jj * N + ii]; k++; } o[j * N + i] = s / k; } H = o; }
    const T = { 1: [['L', 'B']], 2: [['B', 'R']], 3: [['L', 'R']], 4: [['T', 'R']], 5: [['L', 'T'], ['B', 'R']], 6: [['T', 'B']], 7: [['L', 'T']], 8: [['L', 'T']], 9: [['T', 'B']], 10: [['T', 'R'], ['L', 'B']], 11: [['T', 'R']], 12: [['L', 'R']], 13: [['B', 'R']], 14: [['L', 'B']] };
    g.lineCap = 'round';
    for (let k = 0, lv = .12; lv < .95; lv += .042, k++) {
      g.beginPath(); g.strokeStyle = '#7a4a22'; g.lineWidth = k % 4 ? .55 : 1.2;
      for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
        const a = H[j * N + i], b = H[j * N + i + 1], c = H[(j + 1) * N + i + 1], d = H[(j + 1) * N + i];
        const id = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0); if (!T[id]) continue;
        const x0 = i * st, y0 = j * st, t = (p, q) => (lv - p) / (q - p);
        const P = { T: [x0 + st * t(a, b), y0], R: [x0 + st, y0 + st * t(b, c)], B: [x0 + st * t(d, c), y0 + st], L: [x0, y0 + st * t(a, d)] };
        for (const [e1, e2] of T[id]) { g.moveTo(...P[e1]); g.lineTo(...P[e2]); }
      }
      g.stroke();
    }
    g.fillStyle = '#7a4a22'; g.font = '500 7.5px "DM Mono", ui-monospace, monospace';
    [[80, farY(80) + 16, '▲ 1204'], [215, nearY(215) + 18, '▲ 860'], [40, 30, '412']].forEach(([x, y, s]) => { g.fillStyle = '#f0e9d6'; const w = g.measureText(s).width; g.fillRect(x - w / 2 - 2, y - 7, w + 4, 10); g.fillStyle = '#7a4a22'; g.textAlign = 'center'; g.fillText(s, x, y); });
  } },
{ id: 'xerox', name: 'Photocopy Zine', fam: 'Print',
  line: 'Three generations of toner, pasted down crooked.',
  keys: ['xerox', 'toner', 'hard threshold', 'speckle', 'drum streak', 'masking tape', 'crooked paste-up', 'cut-and-paste type'],
  prompt: 'Make it look photocopied three generations deep: hard black-and-white threshold, toner speckle, a faint vertical streak where the drum is dirty, edges slightly crushed. Paste it down a little crooked with a strip of masking tape. Type looks typewritten or cut from a magazine.',
  avoid: 'mid-greys, clean vector edges, colour',
  draw(g) {
    g.fillStyle = '#cfcac0'; g.fillRect(0, 0, SZ, SZ);
    const r = mulberry(77), dk = hex('#161514'), lt = hex('#ecebe6');
    const c = pixels(SZ, (x, y) => { const e = Math.hypot(x - 150, y - 150) / 212, s = x > 58 && x < 66 ? -.22 : 0; const v = (lum(x, y) - .5) * 1.7 + .5 + (r() - .5) * .34 + s - e * e * .35; return v < .5 || r() < .004 ? dk : lt; });
    g.save(); g.translate(150, 150); g.rotate(-1.6 * PI / 180); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 4; g.drawImage(c, -138, -138, 276, 276); g.restore();
    g.save(); g.translate(150, 18); g.rotate(6 * PI / 180); g.fillStyle = 'rgba(234,220,160,.78)'; poly(g, jitter(rectPts(-40, -10, 40, 10), 5, 1.2, 4)); g.fill(); g.restore();
    g.save(); g.translate(26, 262); g.rotate(-3 * PI / 180); g.fillStyle = '#ecebe6'; g.fillRect(0, -12, 88, 16); g.fillStyle = '#161514'; g.font = '500 11px "Courier New", ui-monospace, monospace'; g.fillText('ISSUE 3: DUSK', 4, 0); g.restore();
  } }
];


/* ---------- the two proven filters, drawn on the shared scene ---------- */
CARDS.push(
{ id: 'place', name: 'Riso “My Place”', fam: 'Print',
  line: 'A two-ink poster of one place: bright blue, fluoro pink, nothing else.',
  keys: ['two inks', 'medium blue', 'fluorescent pink', 'overprint purple', 'poster scale', 'bold grotesk', 'one place', 'halftone sky'],
  prompt: 'Print it in exactly two riso inks, medium blue and fluorescent pink, on warm paper. Where they overlap they make a deep purple, so plan the overlaps. Solid blue for the land, a pink halftone for the sky, one lit pink window. Bold grotesk type with a pink shadow.',
  avoid: 'a third colour, grey, photographic detail',
  draw(g, S) {
    const BL = '#0078bf', PK = '#ff48b0';
    g.fillStyle = '#f4efe4'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
    g.save(); g.fillStyle = dotPat(g, S, PK, 1.15, 3, 75); g.fillRect(0, 0, SZ, HZ);
    const fade = g.createLinearGradient(0, 0, 0, HZ); fade.addColorStop(0, 'rgba(0,120,191,.42)'); fade.addColorStop(.7, 'rgba(0,120,191,0)'); g.fillStyle = fade; g.fillRect(0, 0, SZ, HZ); g.restore();
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f4efe4'; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r + 4), 31, .6)); g.fill(); g.globalCompositeOperation = 'multiply';
    g.fillStyle = PK; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r), 32, .6)); g.fill();
    g.fillStyle = dotPat(g, S, BL, 1.2, 3, 15); poly(g, jitter(hill(farY), 33, .6)); g.fill();
    g.fillStyle = BL; poly(g, jitter(hill(nearY), 34, .6)); g.fill();
    g.globalAlpha = .62; g.fillStyle = BL; g.fillRect(0, HZ, SZ, SZ - HZ); g.globalAlpha = .3; g.fillStyle = PK; g.fillRect(1.5, HZ + 1, SZ, SZ - HZ);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f4efe4';
    [].forEach(([hw, y], i) => { poly(g, jitter(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 40 + i, .5, 4)); g.fill(); });
    grain(g, .3);
  } },
{ id: 'sketch', name: 'Machine Sketch', fam: 'Hand',
  line: 'Wobbly ink outlines, clay hatching, dotted paper.',
  keys: ['hand-drawn', 'wobbly outline', 'clay orange', 'diagonal hatching', 'cross-hatch shadows', 'soft wash', 'dotted paper', 'explainer drawing'],
  prompt: 'Redraw it as a quick, confident hand sketch: a dark ink outline that wobbles a little, four tones only (paper, a pale clay wash, clay-orange diagonal hatching, cross-hatching for the darkest). Light dotted paper behind. It should look explained, as if drawn on a whiteboard for a friend.',
  avoid: 'gradients, perfect geometry, more than one hatch colour',
  draw(g) {
    const paper = [244, 241, 232], wash = [242, 214, 202], hat = [217, 119, 87], ink = [42, 40, 36], N = SZ;
    const band = new Uint8Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const wx = x + Math.sin(y * .09 + x * .021) * 2.4 + Math.sin(x * .051 + 1.3) * 1.4, wy = y + Math.cos(x * .083 + y * .017) * 2.4 + Math.sin(y * .047) * 1.2;
      const v = lum(wx, wy); band[y * N + x] = v > .9 ? 0 : v > .62 ? 1 : v > .32 ? 2 : 3;
    }
    const c = document.createElement('canvas'); c.width = c.height = N; const cx = c.getContext('2d'), id = cx.createImageData(N, N), o = id.data;
    const ca = Math.cos(-35 * PI / 180), sa = Math.sin(-35 * PI / 180), cb = Math.cos(35 * PI / 180), sb = Math.sin(35 * PI / 180);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, b = band[i]; let col;
      if (b === 0) col = (x & 3) === 1 && (y & 3) === 1 ? [222, 219, 210] : paper;
      else { col = wash; if (b >= 2) { const j = Math.sin(x * .3 + y * .2) * .6, f = (((x * ca + y * sa + j) % 7) + 7) % 7; let on = f < 1.6; if (b === 3) { const f2 = (((x * cb + y * sb + j) % 7) + 7) % 7; on = on || f2 < 1.4; } if (on) col = hat; } }
      const ed = x > 0 && y > 0 && x < N - 1 && y < N - 1 && (band[i + 1] !== b || band[i + N] !== b || band[i - 1] !== b || band[i - N] !== b);
      if (ed) col = ink;
      const k = i * 4; o[k] = col[0]; o[k + 1] = col[1]; o[k + 2] = col[2]; o[k + 3] = 255;
    }
    cx.putImageData(id, 0, 0); blit(g, c, true);
  } }
);

/* Oblique-style nudges for the fronts (draft copy). */
const NUDGE = {
  riso: 'Let the paper be the white.', place: 'Make it with only two inks.', sketch: 'Let the line wobble.',
  xerox: 'Copy the copy.', woodcut: 'Carve away the light.', cutpaper: 'Use scissors, not a pen.',
  dither: 'Only on, or off.', mosaic: 'Fewer, bigger pixels.', swiss: 'Make one thing very large.',
  bauhaus: 'Only circle, square, triangle.', blueprint: 'Measure everything. Fill nothing.', contour: 'Read brightness as height.',
  halftone: 'Show the dots.', plotter: 'One pen, many passes.'
};
function render(i, px) {
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'); const S = px / SZ;
  g.scale(S, S); CARDS[i].draw(g, S); return c;
}
const byId = id => CARDS.findIndex(c => c.id === id);
const H = { SZ, HZ, SUN, PAPER, INK, farY, nearY, hill, edge, poly, circ, lum, grain, jitter, circlePts, rectPts, pixels, blit, dotPat, mulberry, clamp, hex };
return { CARDS, FAM, NUDGE, render, byId, H };
})();
