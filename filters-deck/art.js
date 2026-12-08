/* Cards 36-48: styles from the history of art and design, picked from Erica's Palette Almanac bit, drawn on the shared Sky Valley scene.
   Placeholders for print proofs. */
(() => {
const { SZ, HZ, SUN, farY, nearY, hill, edge, poly, circ, lum, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const PI = Math.PI;
const REF = [];
const isRef = (x, y) => REF.some(([hw, ry]) => y >= ry && y < ry + 3 && Math.abs(x - SUN.x) < hw / 2);
const region = (x, y) => y >= HZ ? (isRef(x, y) ? 'ref' : 'water') : y >= nearY(x) ? 'near' : y >= farY(x) ? 'far' : Math.hypot(x - SUN.x, y - SUN.y) < SUN.r ? 'sun' : 'sky';
const shapes = (amp = 0, seed = 1) => {
  const J = (p, s) => amp ? jitter(p, seed + s, amp) : p;
  return { sky: rectPts(-10, -10, 310, HZ + 2), sun: J(circlePts(SUN.x, SUN.y, SUN.r, 60), 1), far: J(hill(farY), 2), near: J(hill(nearY), 3),
    water: rectPts(-10, HZ, 310, 310), ref: REF.map(([hw, y], i) => J(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 10 + i)) };
};
function flat(g, c, amp = 0, seed = 1) {
  const s = shapes(amp, seed);
  ['sky', 'sun', 'far', 'near', 'water'].forEach(k => { if (c[k]) { g.fillStyle = c[k]; poly(g, s[k]); g.fill(); } });
  if (c.ref) { g.fillStyle = c.ref; s.ref.forEach(p => { poly(g, p); g.fill(); }); }
  return s;
}
const clipTo = (g, pts, fn) => { g.save(); poly(g, pts); g.clip(); fn(); g.restore(); };
const dabs = (g, r, n, C, len, wid, angFn) => { g.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = r() * SZ, y = r() * SZ, rg = region(x, y), pal = C[rg], a = angFn(rg, x, y, r);
  g.strokeStyle = pal[Math.floor(r() * pal.length)]; g.lineWidth = wid * (.7 + r() * .6); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len * (.6 + r() * .8), y + Math.sin(a) * len * (.6 + r() * .8)); g.stroke(); } };

const ART = [
// Ukiyo-e: Hokusai and Hiroshige woodblock, bokashi sky, flat colour, key line
{ id: 'ukiyoe', draw(g) {
  g.fillStyle = '#f1e6cf'; g.fillRect(0, 0, SZ, SZ);
  const b = g.createLinearGradient(0, 0, 0, 90); b.addColorStop(0, '#2f4f7a'); b.addColorStop(1, 'rgba(47,79,122,0)'); g.fillStyle = b; g.fillRect(0, 0, SZ, 90);
  const lo = g.createLinearGradient(0, 120, 0, HZ); lo.addColorStop(0, 'rgba(226,120,80,0)'); lo.addColorStop(1, 'rgba(226,120,80,.55)'); g.fillStyle = lo; g.fillRect(0, 120, SZ, HZ - 120);
  const s = flat(g, { sun: '#d9452f', far: '#6f8f7a', near: '#33504a', water: '#3e6a93', ref: '#f1e6cf' });
  g.strokeStyle = '#1e2a2a'; g.lineWidth = 1.4; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); });
  g.strokeStyle = 'rgba(241,230,207,.8)'; g.lineWidth = 1.1; for (let y = HZ + 8; y < SZ; y += 10) { g.beginPath(); for (let x = 0; x <= SZ; x += 6) { const yy = y + Math.sin(x * .12 + y) * 1.6; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
  g.fillStyle = '#c23a2b'; g.fillRect(16, 16, 12, 34); g.fillStyle = '#f1e6cf'; g.fillRect(18, 18, 8, 30);
  grain(g, .16);
} },
// Impression, Sunrise: Monet, loose horizontal dabs of broken colour
{ id: 'impression', draw(g) {
  g.fillStyle = '#9fb0b4'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(37);
  const C = { sky: ['#b7c3c0', '#c9b9a6', '#a9b9bb', '#d8c2a0'], sun: ['#f06a2e', '#f3884a'], far: ['#8e9ea0', '#9aa5a0'], near: ['#6e8287', '#7c8c8c'], water: ['#8ea2a6', '#a3b3b2', '#7d9396'], ref: ['#f06a2e', '#f39a5c'] };
  dabs(g, r, 6500, C, 7, 2.4, (rg) => (rg === 'near' || rg === 'far') ? -.2 + r() * .4 : (r() - .5) * .2);
  g.fillStyle = '#f06a2e'; circ(g, SUN.x, SUN.y, SUN.r * .55); g.fill();
  grain(g, .1);
} },
// Impasto: Van Gogh, thick directional strokes that follow the form
{ id: 'impasto', draw(g) {
  g.fillStyle = '#3a4f7a'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(38);
  const C = { sky: ['#5276b2', '#7fa0d2', '#a9c2e4', '#3a5b98'], sun: ['#f6d34a', '#f2b632', '#fbe58a'], far: ['#7aa35a', '#5f8a45', '#a3bf6a'], near: ['#3f6b3a', '#2f5530', '#5c8a4a'], water: ['#4f78a8', '#7ea0c8', '#36598c'], ref: ['#f6d34a'] };
  dabs(g, r, 5200, C, 9, 3.2, (rg, x, y) => rg === 'sky' ? Math.atan2(y - SUN.y, x - SUN.x) + PI / 2 : rg === 'sun' ? Math.atan2(y - SUN.y, x - SUN.x) + PI / 2 : rg === 'water' ? (r() - .5) * .3 : Math.atan2(nearY(x + 4) - nearY(x - 4), 8));
  grain(g, .1);
} },
// Turner haze: light dissolving the landscape
{ id: 'turner', draw(g, S) {
  const r = mulberry(39);
  blit(g, pixels(SZ, (x, y) => { const d = Math.hypot(x - SUN.x, y - SUN.y), glow = Math.exp(-d / 95), v = lum(x, y) * .45 + .4 + glow * .35, n = (r() - .5) * 10;
    return [clamp(v + .08) * 248 + n, clamp(v) * 214 + n, clamp(v - .12) * 150 + n]; }), true);
  g.globalAlpha = .25; g.fillStyle = '#7a5a3a'; poly(g, jitter(hill(nearY), 3, 5, 10)); g.fill(); g.globalAlpha = 1;
  g.fillStyle = 'rgba(255,246,214,.7)'; circ(g, SUN.x, SUN.y, SUN.r * .8); g.fill();
  grain(g, .12);
} },
// Fauve: Matisse, flat unnatural colour, nothing as it should be
{ id: 'fauve', draw(g) {
  const s = flat(g, { sky: '#e8442e', sun: '#f7d23e', far: '#2f6db5', near: '#1f8a5c', water: '#e9a3c4', ref: '#f7d23e' }, 2, 40);
  g.strokeStyle = '#1b2a6b'; g.lineWidth = 2.4; g.lineJoin = 'round'; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); }); poly(g, s.sun); g.stroke();
  grain(g, .12);
} },
// Gold leaf: Klimt, gold ground with small mosaic ornaments
{ id: 'goldleaf', draw(g) {
  const r = mulberry(41); g.fillStyle = '#c9a03a'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 3000; i++) { g.fillStyle = r() < .5 ? 'rgba(240,205,110,.5)' : 'rgba(150,110,30,.35)'; g.fillRect(r() * SZ, r() * SZ, 2 + r() * 4, 1 + r() * 3); }
  const s = shapes(0, 41);
  clipTo(g, s.far, () => { g.fillStyle = '#5f7d52'; g.fillRect(0, 0, SZ, SZ); for (let i = 0; i < 160; i++) { const x = r() * SZ, y = 90 + r() * 160; g.fillStyle = ['#e9c75a', '#d9604a', '#f3ead2'][i % 3]; circ(g, x, y, 1.5 + r() * 2.5); g.fill(); } });
  clipTo(g, s.near, () => { g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, SZ, SZ); for (let i = 0; i < 120; i++) { const x = r() * SZ, y = 120 + r() * 130; g.fillStyle = ['#e9c75a', '#7aa07a', '#f3ead2'][i % 3]; g.fillRect(x, y, 4, 4); } });
  g.fillStyle = '#f3e3a6'; poly(g, s.sun); g.fill(); g.strokeStyle = '#9a7420'; g.lineWidth = 1; for (let k = 6; k < SUN.r; k += 7) { circ(g, SUN.x, SUN.y, k); g.stroke(); }
  clipTo(g, s.water, () => { g.fillStyle = '#2f5a78'; g.fillRect(0, 0, SZ, SZ); g.strokeStyle = '#e9c75a'; g.lineWidth = 1; for (let x = 6; x < SZ; x += 14) for (let y = HZ + 8; y < SZ; y += 14) { g.beginPath(); g.arc(x, y, 4, PI, 0); g.stroke(); } });
  g.fillStyle = '#f3e3a6'; s.ref.forEach(p => { poly(g, p); g.fill(); });
} },
// Illuminated manuscript: Book of Kells, flat pigments, gold sun, knotwork border
{ id: 'illuminated', draw(g) {
  g.fillStyle = '#f0e2c2'; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.beginPath(); g.rect(26, 26, 248, 248); g.clip();
  const s = flat(g, { sky: '#2f4c8a', far: '#b8432f', near: '#3f7a4e', water: '#2f4c8a', ref: '#e2b64a' });
  g.fillStyle = '#e2b64a'; poly(g, s.sun); g.fill(); g.strokeStyle = '#7a1f1a'; g.lineWidth = 1.6; poly(g, s.sun); g.stroke();
  g.fillStyle = '#f0e2c2'; for (let i = 0; i < 26; i++) { const x = 34 + (i * 47) % 230, y = 34 + (i * 29) % 90; circ(g, x, y, 1.4); g.fill(); }
  g.strokeStyle = '#1f1a16'; g.lineWidth = 1.4; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); });
  g.restore();
  g.fillStyle = '#7a1f1a'; g.fillRect(14, 14, 272, 12); g.fillRect(14, 274, 272, 12); g.fillRect(14, 14, 12, 272); g.fillRect(274, 14, 12, 272);
  g.strokeStyle = '#e2b64a'; g.lineWidth = 1.6; for (let i = 14; i < 286; i += 12) { [[i, 20, 1], [i, 280, 1]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 4); g.bezierCurveTo(x + 6, y - 4, x + 6, y + 4, x + 12, y + 4); g.stroke(); }); [[20, i], [280, i]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 4, y); g.bezierCurveTo(x - 4, y + 6, x + 4, y + 6, x + 4, y + 12); g.stroke(); }); }
  grain(g, .14);
} },
// Tomb painting: Nebamun, flat ochres on plaster, registers and a reed border
{ id: 'tomb', draw(g) {
  g.fillStyle = '#e8d6b0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(43);
  const s = flat(g, { sun: '#c8442c', far: '#c9923f', near: '#5f7f5a', water: '#4f86a6' }, .8, 43);
  g.strokeStyle = '#2b1f17'; g.lineWidth = 1.5; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); }); poly(g, s.sun); g.stroke();
  clipTo(g, s.water, () => { g.strokeStyle = '#1f4f6f'; g.lineWidth = 1.4; for (let y = HZ + 6; y < SZ; y += 8) { g.beginPath(); for (let x = 0; x <= SZ; x += 8) g.lineTo(x, y + (x / 8 % 2 ? 3 : 0)); g.stroke(); } });
  g.fillStyle = '#e8d6b0'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  [[0, 10], [SZ - 10, 10]].forEach(([y, h]) => { g.fillStyle = '#2f5f8a'; g.fillRect(0, y, SZ, h); for (let x = 0; x < SZ; x += 10) { g.fillStyle = ['#c8442c', '#e8d6b0', '#5f7f5a'][(x / 10) % 3]; g.fillRect(x + 2, y + 2, 6, h - 4); } });
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,90,50,${(r() * .18).toFixed(2)})`; g.fillRect(r() * SZ, r() * SZ, 1 + r() * 2, 1); }
} },
// Fresco: Pompeii, Pompeian red ground, painted panel, plaster cracks
{ id: 'fresco', draw(g) {
  g.fillStyle = '#a6342a'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(44);
  g.save(); g.beginPath(); g.rect(30, 30, 240, 240); g.clip();
  const s = flat(g, { sky: '#e9d6b4', sun: '#e8a23e', far: '#a3a56a', near: '#5c6e48', water: '#7a9a9a', ref: '#f2e6cc' }, 1.6, 44);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,248,230,${(r() * .2).toFixed(2)})`; g.fillRect(r() * SZ, r() * SZ, 2 + r() * 3, 1 + r() * 2); }
  g.restore();
  g.strokeStyle = '#1e1a16'; g.lineWidth = 3; g.strokeRect(30, 30, 240, 240); g.strokeStyle = '#e8c87a'; g.lineWidth = 1; g.strokeRect(22, 22, 256, 256);
  g.strokeStyle = 'rgba(60,40,30,.35)'; g.lineWidth = .6; for (let k = 0; k < 4; k++) { let x = r() * SZ, y = r() * SZ, a = r() * 6.3; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 18; i++) { a += (r() - .5) * 1; x += Math.cos(a) * 5; y += Math.sin(a) * 5; g.lineTo(x, y); } g.stroke(); }
  grain(g, .2);
} },
// Blue and white: Delft and Ming, cobalt brushwork on glazed white
{ id: 'delft', draw(g) {
  g.fillStyle = '#f5f1e6'; g.fillRect(0, 0, SZ, SZ); const s = shapes(1, 45), r = mulberry(45);
  const blue = a => `rgba(38,66,140,${a})`;
  g.fillStyle = blue(.2); poly(g, s.far); g.fill(); g.fillStyle = blue(.55); poly(g, s.near); g.fill();
  g.strokeStyle = blue(.9); g.lineWidth = 1.6; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); }); poly(g, s.sun); g.stroke();
  for (let k = 0; k < 3; k++) { g.lineWidth = 1; circ(g, SUN.x, SUN.y, SUN.r - 8 - k * 9); g.stroke(); }
  g.lineWidth = 1.2; for (let y = HZ + 8; y < SZ; y += 9) { g.beginPath(); for (let x = 0; x <= SZ; x += 5) { const yy = y + Math.sin(x * .2 + y) * 1.5; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
  [[60, 60], [230, 52]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, PI, 0); g.arc(x + 12, y, 7, PI, 0); g.stroke(); });
  g.strokeStyle = blue(.9); g.lineWidth = 3; g.strokeRect(8, 8, 284, 284); g.lineWidth = 1; g.strokeRect(14, 14, 272, 272);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(90, 70, 40, 14, -.4, 0, 2 * PI); g.fill();
} },
// Woodblock pattern: William Morris, the scene as a repeating printed textile
{ id: 'morris', draw(g) {
  g.fillStyle = '#25304a'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(46);
  const tile = (ox, oy, k) => { g.save(); g.translate(ox, oy); g.scale(.25, .25);
    g.fillStyle = '#e7d3a6'; poly(g, hill(farY, 0, 300, 300)); g.fill(); g.fillStyle = '#5c7f5a'; poly(g, hill(nearY, 0, 300, 300)); g.fill();
    g.fillStyle = '#c9472f'; circ(g, SUN.x, SUN.y, SUN.r); g.fill();
    g.strokeStyle = '#e7d3a6'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(20 + i * 60, 300); g.bezierCurveTo(40 + i * 60, 250, 0 + i * 60, 220, 30 + i * 60, 180); g.stroke(); }
    g.restore(); };
  for (let y = 0; y < SZ; y += 75) for (let x = (y / 75 % 2) * 37.5 - 37.5; x < SZ; x += 75) tile(x, y);
  g.fillStyle = '#e7d3a6'; for (let i = 0; i < 60; i++) { const x = r() * SZ, y = r() * SZ; g.save(); g.translate(x, y); g.rotate(r() * 6.3); g.beginPath(); g.ellipse(0, 0, 4, 1.6, 0, 0, 2 * PI); g.fill(); g.restore(); }
  grain(g, .14);
} },
// Art Nouveau: Mucha, whiplash outline, flat muted fills, an arched frame
{ id: 'nouveau', draw(g) {
  g.fillStyle = '#efe1c2'; g.fillRect(0, 0, SZ, SZ);
  g.save(); g.beginPath(); g.moveTo(40, 290); g.lineTo(40, 130); g.arc(150, 130, 110, PI, 0); g.lineTo(260, 290); g.closePath(); g.clip();
  const s = flat(g, { sky: '#e9c79a', sun: '#d98a4a', far: '#b9a36a', near: '#6f805a', water: '#8fa6a0', ref: '#efe1c2' });
  g.strokeStyle = '#d98a4a'; g.lineWidth = 1; for (let k = 0; k < 14; k++) { circ(g, SUN.x, SUN.y, SUN.r + 6 + k * 6); g.stroke(); }
  g.strokeStyle = '#3b2e22'; g.lineWidth = 2.4; g.lineJoin = 'round'; [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); }); poly(g, s.sun); g.stroke();
  g.restore();
  g.strokeStyle = '#3b2e22'; g.lineWidth = 3; g.beginPath(); g.moveTo(40, 290); g.lineTo(40, 130); g.arc(150, 130, 110, PI, 0); g.lineTo(260, 290); g.stroke();
  g.lineWidth = 1.6; [[40, 1], [260, -1]].forEach(([x, d]) => { g.beginPath(); g.moveTo(x, 290); g.bezierCurveTo(x - 24 * d, 240, x + 10 * d, 200, x - 20 * d, 150); g.stroke(); circ(g, x - 20 * d, 150, 4); g.stroke(); });
  grain(g, .14);
} },
// Art Deco: Paris 1925, sunburst, stepped hills, gold on black
{ id: 'deco', draw(g) {
  g.fillStyle = '#1d1c22'; g.fillRect(0, 0, SZ, SZ);
  g.strokeStyle = '#d6b25e'; g.lineWidth = 1.4; for (let i = 0; i <= 24; i++) { const a = PI + i * PI / 24; g.beginPath(); g.moveTo(SUN.x + Math.cos(a) * (SUN.r + 6), SUN.y + Math.sin(a) * (SUN.r + 6)); g.lineTo(SUN.x + Math.cos(a) * 300, SUN.y + Math.sin(a) * 300); g.stroke(); }
  g.fillStyle = '#d6b25e'; circ(g, SUN.x, SUN.y, SUN.r); g.fill(); g.fillStyle = '#1d1c22'; for (let k = 1; k < 4; k++) g.fillRect(SUN.x - SUN.r, SUN.y + k * 8 - 2, SUN.r * 2, 3);
  const step = (f, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(-10, HZ); for (let x = -10; x <= 310; x += 20) { const y = Math.round(f(x) / 10) * 10; g.lineTo(x, y); g.lineTo(x + 20, y); } g.lineTo(310, HZ); g.closePath(); g.fill(); };
  step(farY, '#3f6b62'); step(nearY, '#2b4a44');
  g.fillStyle = '#16353a'; g.fillRect(0, HZ, SZ, SZ - HZ);
  g.fillStyle = '#d6b25e'; REF.forEach(([hw, y]) => g.fillRect(SUN.x - hw / 2, y, hw, 2));
  g.strokeStyle = '#d6b25e'; g.lineWidth = 2; g.strokeRect(10, 10, 280, 280); g.lineWidth = .8; g.strokeRect(16, 16, 268, 268);
} }
];
ART.forEach(c => FC.CARDS.push(c));
})();
