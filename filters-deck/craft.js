/* Cards 25-36: real print and craft techniques that pass Erica's taste rules, drawn on the shared Sky Valley scene.
   Placeholders for print proofs, like lenses.js and more.js. */
(() => {
const { SZ, HZ, SUN, farY, nearY, hill, edge, poly, circ, lum, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const PI = Math.PI;
const REF = [];
const isRef = (x, y) => REF.some(([hw, ry]) => y >= ry && y < ry + 3 && Math.abs(x - SUN.x) < hw / 2);
const region = (x, y) => y >= HZ ? (isRef(x, y) ? 'ref' : 'water') : y >= nearY(x) ? 'near' : y >= farY(x) ? 'far' : Math.hypot(x - SUN.x, y - SUN.y) < SUN.r ? 'sun' : 'sky';
const ramp = (v, stops) => { const s = stops.map(hex), t = clamp(v) * (s.length - 1), i = Math.min(s.length - 2, Math.floor(t)), f = t - i; return s[i].map((c, k) => c + (s[i + 1][k] - c) * f); };
const shapes = (amp = 0, seed = 1) => {
  const J = (p, s) => amp ? jitter(p, seed + s, amp) : p;
  return { sky: rectPts(-10, -10, 310, HZ + 2), sun: J(circlePts(SUN.x, SUN.y, SUN.r, 60), 1), far: J(hill(farY), 2), near: J(hill(nearY), 3),
    water: rectPts(-10, HZ, 310, 310), ref: REF.map(([hw, y], i) => J(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 10 + i)) };
};
function flat(g, c, amp = 0, seed = 1) {
  const s = shapes(amp, seed);
  ['sky', 'sun', 'far', 'near', 'water'].forEach(k => { if (c[k]) { g.fillStyle = c[k]; poly(g, s[k]); g.fill(); } });
  if (c.ref) { g.fillStyle = c.ref; s.ref.forEach(p => { poly(g, p); g.fill(); }); }
}
const clipTo = (g, pts, fn) => { g.save(); poly(g, pts); g.clip(); fn(); g.restore(); };
const COL = (c, rg) => c[rg] || c.sky;

const CRAFT = [
// 25 Linocut: three-colour reduction print, carved marks left in each layer
{ id: 'lino', draw(g) {
  g.fillStyle = '#f2e8d5'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(25), s = shapes(1.2, 25);
  g.fillStyle = '#e9a24a'; poly(g, s.sky); g.fill(); poly(g, s.sun); g.fill();
  g.fillStyle = '#c4532f'; poly(g, s.far); g.fill(); g.fillStyle = '#2f3b3a'; poly(g, s.near); g.fill(); poly(g, s.water); g.fill();
  g.fillStyle = '#f2e8d5'; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r + 3, 60), 4, 1)); g.fill(); g.fillStyle = '#e9a24a'; poly(g, s.sun); g.fill();
  const gouge = (pts, col, n, ang) => clipTo(g, pts, () => { g.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * SZ, y = r() * SZ, l = 6 + r() * 14; g.save(); g.translate(x, y); g.rotate(ang + (r() - .5) * .3); g.beginPath(); g.moveTo(-l / 2, 0); g.quadraticCurveTo(0, -1.4, l / 2, 0); g.quadraticCurveTo(0, 1.4, -l / 2, 0); g.fill(); g.restore(); } });
  gouge(s.sky, '#f2e8d5', 70, 0); gouge(s.far, '#e9a24a', 50, -.5); gouge(s.near, '#c4532f', 60, .5);
  g.fillStyle = '#f2e8d5'; s.ref.forEach(p => { poly(g, p); g.fill(); }); grain(g, .14);
} },
// 26 Mosaic: hand-cut tesserae with grout lines
{ id: 'tesserae', draw(g) {
  g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(26);
  const C = { sky: ['#e7c89a', '#ecd3ac', '#dfb987'], sun: ['#e08a2e', '#eda246'], far: ['#b5643c', '#c47450'], near: ['#4f6e55', '#5b7b5f'], water: ['#3f6a86', '#4a7894'], ref: ['#f3e6cf'] };
  const t = 9;
  for (let y = 0; y < SZ; y += t) for (let x = (y / t % 2) * t / 2 - t; x < SZ; x += t) {
    const cx = x + t / 2, cy = y + t / 2, pal = C[region(cx, cy)];
    g.fillStyle = pal[Math.floor(r() * pal.length)]; poly(g, jitter(rectPts(x + 1, y + 1, x + t - 1, y + t - 1), (x * 31 + y) | 0, 1.4, 9)); g.fill();
  }
  grain(g, .12);
} },
// 27 Stained Glass: warm glass panes held by dark leading
{ id: 'glass', draw(g) {
  const s = shapes(0, 27), r = mulberry(27);
  flat(g, { sky: '#f0c27a', sun: '#f6e3a1', far: '#c9643c', near: '#5f7f4b', water: '#4c7891' });
  g.strokeStyle = '#2a2320'; g.lineWidth = 3; g.lineJoin = 'round';
  [s.far, s.near].forEach(p => { poly(g, p); g.stroke(); }); poly(g, s.sun); g.stroke(); g.beginPath(); g.moveTo(0, HZ); g.lineTo(SZ, HZ); g.stroke();
  for (let i = 0; i < 9; i++) { const a = PI + .15 + i * (PI - .3) / 8; g.beginPath(); g.moveTo(SUN.x + Math.cos(a) * SUN.r, SUN.y + Math.sin(a) * SUN.r); g.lineTo(SUN.x + Math.cos(a) * 260, SUN.y + Math.sin(a) * 260); g.stroke(); }
  for (let i = 0; i < 5; i++) { const x = 30 + i * 60 + r() * 20; g.beginPath(); g.moveTo(x, HZ); g.lineTo(x + (r() - .5) * 40, SZ); g.stroke(); }
  g.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${(r() * .25).toFixed(2)})`; circ(g, r() * SZ, r() * SZ, 6 + r() * 20); g.fill(); }
  g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f6e3a1'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  g.lineWidth = 6; g.strokeRect(3, 3, 294, 294);
} },
// 28 Soft Pastel: chalky strokes on toned paper
{ id: 'pastel', draw(g) {
  g.fillStyle = '#d8c3a5'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(28);
  const C = { sky: ['#f1c7a8', '#e9a88f', '#f4dcc0'], sun: ['#fbe6a8', '#fff1c9'], far: ['#b9806a', '#a8735f'], near: ['#6f8a63', '#5f7a56'], water: ['#7e9aa8', '#93adb6'], ref: ['#fff1c9'] };
  g.lineCap = 'round';
  for (let n = 0; n < 9000; n++) { const x = r() * SZ, y = r() * SZ, rg = region(x, y), pal = C[rg], a = rg === 'water' ? 0 : rg === 'sky' ? -.15 : -.7 + r() * .3, l = 5 + r() * 9;
    g.strokeStyle = pal[Math.floor(r() * pal.length)]; g.globalAlpha = .35 + r() * .35; g.lineWidth = 1.6 + r() * 1.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(216,195,165,.6)'; for (let i = 0; i < 1800; i++) g.fillRect(r() * SZ, r() * SZ, 1, 1);
} },
// 29 Paper Silhouette: one black paper cut on cream
{ id: 'silhouette', draw(g) {
  g.fillStyle = '#f3ead8'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(29);
  g.fillStyle = '#1c1a1a'; poly(g, hill(nearY, -10, 310, 310)); g.fill();
  g.strokeStyle = '#1c1a1a'; g.lineWidth = 2; circ(g, SUN.x, SUN.y, SUN.r); g.stroke();
  for (let i = 0; i < 16; i++) { const a = i * PI / 8; g.beginPath(); g.moveTo(SUN.x + Math.cos(a) * (SUN.r + 6), SUN.y + Math.sin(a) * (SUN.r + 6)); g.lineTo(SUN.x + Math.cos(a) * (SUN.r + 14), SUN.y + Math.sin(a) * (SUN.r + 14)); g.stroke(); }
  for (let x = 6; x < 296; x += 7 + r() * 6) { const y = nearY(x) + 1, h = 8 + r() * 12; if (Math.abs(x - 150) < 18) continue; g.beginPath(); g.moveTo(x - 4, y + 2); g.lineTo(x, y - h); g.lineTo(x + 4, y + 2); g.fill(); }
  g.fillStyle = '#f3ead8'; REF.forEach(([hw, y]) => g.fillRect(SUN.x - hw / 2, y, hw, 3));
  [[70, 70], [92, 60], [214, 84]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 7, y); g.quadraticCurveTo(x - 3, y - 4, x, y); g.quadraticCurveTo(x + 3, y - 4, x + 7, y); g.stroke(); });
  grain(g, .12);
} },
// 30 Charcoal: smudged tone and a few hard marks
{ id: 'charcoal', draw(g) {
  const r = mulberry(30);
  blit(g, pixels(SZ, (x, y) => { const v = lum(x + Math.sin(y * .05) * 3, y), n = (r() - .5) * 26, c = ramp(v * .95 + .03, ['#2a2622', '#6d655c', '#c8beb0', '#f2ece1']); return [c[0] + n, c[1] + n, c[2] + n]; }), true);
  g.strokeStyle = 'rgba(30,26,22,.75)'; g.lineCap = 'round';
  [farY, nearY].forEach((f, k) => { g.lineWidth = 2 + k; poly(g, jitter(edge(f, 0, 300), 30 + k, 1.6, 7), false); g.stroke(); });
  g.fillStyle = 'rgba(242,236,225,.9)'; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r - 6, 30), 9, 3)); g.fill();
  grain(g, .3);
} },
// 31 Ink Wash: monochrome brush ink in a few dilutions, paper for the light
{ id: 'inkwash', draw(g, S) {
  g.fillStyle = '#f4efe3'; g.fillRect(0, 0, SZ, SZ); const s = shapes(2, 31);
  const wash = (pts, a, blur) => { g.save(); g.globalAlpha = a; g.shadowColor = '#1f1d1c'; g.shadowBlur = blur * S; g.shadowOffsetX = 2000 * S; g.translate(-2000, 0); g.fillStyle = '#1f1d1c'; poly(g, pts); g.fill(); g.restore(); };
  wash(rectPts(-10, -10, 310, 60), .12, 14); wash(s.far, .32, 3); wash(s.near, .78, 1.5); wash(s.water, .2, 4);
  g.fillStyle = '#f4efe3'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  g.fillStyle = '#b8402e'; g.fillRect(262, 248, 18, 18); g.fillStyle = '#f4efe3'; g.fillRect(266, 252, 4, 10); g.fillRect(272, 252, 4, 4);
  grain(g, .18);
} },
// 32 Cross-stitch: an X on every square of the aida cloth
{ id: 'crossstitch', draw(g) {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, SZ, SZ);
  const C = { sky: '#e8b9a0', sun: '#e9a136', far: '#b05a3a', near: '#557a4c', water: '#4a6f95', ref: '#efe6d2' }, t = 7.5;
  g.strokeStyle = 'rgba(160,140,110,.25)'; g.lineWidth = .5; for (let i = 0; i < SZ; i += t) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
  g.lineWidth = 2; g.lineCap = 'round';
  for (let y = 0; y < SZ; y += t) for (let x = 0; x < SZ; x += t) { const rg = region(x + t / 2, y + t / 2); if (rg === 'ref' || (rg === 'sky' && y < 60)) continue;
    g.strokeStyle = C[rg]; g.beginPath(); g.moveTo(x + 1.5, y + 1.5); g.lineTo(x + t - 1.5, y + t - 1.5); g.moveTo(x + t - 1.5, y + 1.5); g.lineTo(x + 1.5, y + t - 1.5); g.stroke(); }
} },
// 33 Red Planet: from the My Place: Mars session, the valley in Martian dust colours
{ id: 'mars', draw(g) {
  const s = shapes(1, 33), r = mulberry(33);
  const sk = g.createLinearGradient(0, 0, 0, HZ); sk.addColorStop(0, '#d9a07a'); sk.addColorStop(1, '#f0cfa8'); g.fillStyle = sk; g.fillRect(0, 0, SZ, HZ);
  g.fillStyle = '#e9eef0'; circ(g, SUN.x, SUN.y, SUN.r * .55); g.fill(); g.fillStyle = 'rgba(160,190,210,.35)'; circ(g, SUN.x, SUN.y, SUN.r * .9); g.fill();
  g.fillStyle = '#b4563a'; poly(g, s.far); g.fill(); g.fillStyle = '#7d3524'; poly(g, s.near); g.fill(); g.fillStyle = '#c87850'; g.fillRect(0, HZ, SZ, SZ - HZ);
  for (let i = 0; i < 40; i++) { const x = r() * SZ, y = HZ + 6 + r() * 56; g.fillStyle = 'rgba(90,40,25,.5)'; g.beginPath(); g.ellipse(x, y, 2 + r() * 5, 1 + r() * 2, 0, 0, 2 * PI); g.fill(); }
  circ(g, 60, 40, 3); g.fillStyle = '#f0e2cc'; g.fill(); circ(g, 236, 70, 2); g.fill();
  grain(g, .18);
} },
// 34 Patchwork Quilt: triangle patches in a few prints, quilting stitch over the top
{ id: 'quilt', draw(g) {
  g.fillStyle = '#f2e8d6'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(34), t = 30;
  const C = { sky: ['#e7b8a6', '#f0d2b8'], sun: ['#e8a33c', '#f1c15e'], far: ['#c66a4a', '#d98468'], near: ['#5f7f55', '#79966b'], water: ['#5a7ea0', '#7a98b4'], ref: ['#f2e8d6'] };
  for (let y = 0; y < SZ; y += t) for (let x = 0; x < SZ; x += t) {
    [[[x, y], [x + t, y], [x, y + t]], [[x + t, y], [x + t, y + t], [x, y + t]]].forEach((tri, k) => {
      const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, pal = C[region(cx, cy)], col = pal[(x / t + y / t + k) % pal.length];
      g.fillStyle = col; poly(g, tri); g.fill();
      if (r() < .35) clipTo(g, tri, () => { g.fillStyle = 'rgba(255,255,255,.35)'; for (let u = x; u < x + t; u += 5) for (let v = y; v < y + t; v += 5) { circ(g, u + 2.5, v + 2.5, .8); g.fill(); } });
    });
  }
  g.strokeStyle = 'rgba(242,232,214,.85)'; g.lineWidth = .8; g.setLineDash([2.5, 2]);
  for (let i = 0; i <= SZ; i += t) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
  g.setLineDash([]); grain(g, .12);
} },
// 35 Blind Emboss: no ink at all, only the shadow of a pressed shape
{ id: 'emboss', draw(g) {
  g.fillStyle = '#f5efe4'; g.fillRect(0, 0, SZ, SZ); const s = shapes(0, 35);
  const press = (pts, d = 1.6) => { g.save(); g.translate(d, d); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.2; poly(g, pts, false); g.stroke(); g.restore();
    g.save(); g.translate(-d * .6, -d * .6); g.strokeStyle = 'rgba(120,100,75,.38)'; g.lineWidth = 1.8; poly(g, pts, false); g.stroke(); g.restore(); };
  press(circlePts(SUN.x, SUN.y, SUN.r, 80).concat([circlePts(SUN.x, SUN.y, SUN.r, 80)[0]]));
  press(edge(farY, 0, 300)); press(edge(nearY, 0, 300), 2); press([[0, HZ], [300, HZ]]);
  REF.forEach(([hw, y]) => press([[SUN.x - hw / 2, y + 1], [SUN.x + hw / 2, y + 1]], 1));
  grain(g, .1);
} },
// 36 Postage Stamp: perforated edge, a fine engraved line image in one ink
{ id: 'stamp', draw(g) {
  g.fillStyle = '#e9dfcc'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = '#fbf6ec'; g.fillRect(30, 30, 240, 240); g.fillStyle = '#e9dfcc'; for (let i = 36; i < 270; i += 12) { [[i, 30], [i, 270], [30, i], [270, i]].forEach(([x, y]) => { circ(g, x, y, 4); g.fill(); }); }
  const ink = '#a3392b';
  g.save(); g.beginPath(); g.rect(46, 46, 208, 190); g.clip(); g.translate(46, 46); g.scale(208 / 300, 190 / 300);
  g.fillStyle = '#fbf6ec'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = ink;
  for (let y0 = 2; y0 < SZ; y0 += 4) { const top = [], bot = []; for (let x = -2; x <= 302; x += 3) { const w = clamp((1 - lum(x, y0)) * 1.15 - .05) * 3.2; top.push([x, y0 - w / 2]); bot.push([x, y0 + w / 2]); } poly(g, top.concat(bot.reverse())); g.fill(); }
  g.restore();
  g.strokeStyle = ink; g.lineWidth = 1.2; g.strokeRect(46, 46, 208, 190);
  g.fillStyle = ink; g.font = '800 15px Archivo, "Arial Black", sans-serif'; g.textAlign = 'right'; g.fillText('2', 252, 260);
  g.font = '500 8px "DM Mono", monospace'; g.textAlign = 'left'; g.fillText('SKY VALLEY', 48, 258);
  grain(g, .12);
} }
];
CRAFT.forEach(c => FC.CARDS.push(c));
})();
