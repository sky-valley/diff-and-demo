/* Cards 13-24: more of Erica's own styles from the Completed Diffy catalogue, drawn on the shared Sky Valley scene.
   Placeholders for print proofs, like lenses.js. */
(() => {
const { SZ, HZ, SUN, farY, nearY, hill, edge, poly, circ, lum, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const PI = Math.PI;
const REF = [];
const isRef = (x, y) => REF.some(([hw, ry]) => y >= ry && y < ry + 3 && Math.abs(x - SUN.x) < hw / 2);
const region = (x, y) => y >= HZ ? (isRef(x, y) ? 'ref' : 'water') : y >= nearY(x) ? 'near' : y >= farY(x) ? 'far' : Math.hypot(x - SUN.x, y - SUN.y) < SUN.r ? 'sun' : 'sky';
const ramp = (v, stops) => { const s = stops.map(hex), t = clamp(v) * (s.length - 1), i = Math.min(s.length - 2, Math.floor(t)), f = t - i; return s[i].map((c, k) => c + (s[i + 1][k] - c) * f); };
const shapes = (amp = 0, seed = 1) => {
  const J = (p, s) => amp ? jitter(p, seed + s, amp) : p;
  return {
    sky: rectPts(-10, -10, 310, HZ + 2), sun: J(circlePts(SUN.x, SUN.y, SUN.r, 60), 1), far: J(hill(farY), 2), near: J(hill(nearY), 3),
    water: rectPts(-10, HZ, 310, 310), ref: REF.map(([hw, y], i) => J(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 10 + i))
  };
};
function flat(g, c, amp = 0, seed = 1) {
  const s = shapes(amp, seed);
  ['sky', 'sun', 'far', 'near', 'water'].forEach(k => { if (c[k]) { g.fillStyle = c[k]; poly(g, s[k]); g.fill(); } });
  if (c.ref) { g.fillStyle = c.ref; s.ref.forEach(p => { poly(g, p); g.fill(); }); }
}
const clipTo = (g, pts, fn) => { g.save(); poly(g, pts); g.clip(); fn(); g.restore(); };

const MORE = [
// 13 Darkroom: the Photobooth strip print, warm black and white
{ id: 'darkroom', draw(g) {
  const r = mulberry(3), stops = ['#1d1916', '#5b5148', '#b9ae9f', '#f2ece0'];
  g.fillStyle = '#f4efe5'; g.fillRect(0, 0, SZ, SZ);
  const img = pixels(SZ, (x, y) => { const e = Math.hypot(x - 150, y - 150) / 200, c = ramp(.06 + lum(x, y) * .9 - e * e * .25, stops), n = (r() - .5) * 22; return [c[0] + n, c[1] + n, c[2] + n]; });
  g.save(); g.beginPath(); g.roundRect(18, 18, 264, 264, 6); g.clip(); g.drawImage(img, 0, 0); g.restore();
  g.strokeStyle = '#1d1916'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(18, 18, 264, 264, 6); g.stroke();
  grain(g, .18);
} },
// 14 Blackout: flecked book page, rough black marker over everything but the light
{ id: 'blackout', draw(g) {
  const r = mulberry(14); g.fillStyle = '#f1e8d6'; g.fillRect(0, 0, SZ, SZ);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,90,50,${(r() * .35).toFixed(2)})`; g.fillRect(r() * SZ, r() * SZ, r() * 1.4 + .4, r() * 1.4 + .4); }
  const rows = []; for (let y = 10; y < SZ; y += 9) rows.push(y);
  g.fillStyle = 'rgba(60,50,40,.55)';
  rows.forEach(y => { let x = 8; while (x < 292) { const w = 6 + r() * 22; g.fillRect(x, y, Math.min(w, 292 - x), 2.4); x += w + 3 + r() * 3; } });
  g.fillStyle = '#141210'; g.lineCap = 'round';
  rows.forEach(y => {
    let run = null;
    for (let x = 4; x <= 296; x += 2) {
      const rg = region(x, y + 1), dark = rg === 'near' || rg === 'water' || (rg === 'far' && (x + y) % 3) || (rg === 'sky' && y < 34);
      if (dark && run === null) run = x; if ((!dark || x >= 296) && run !== null) {
        const pts = jitter(rectPts(run - 1, y - 2.6, x + 1, y + 5), y * 7 + run, 1.3, 5); poly(g, pts); g.fill(); run = null;
      }
    }
  });
  grain(g, .15);
} },
// 15 Screen Print: Cookbook's muted contrasting colour blocks, slightly off-register
{ id: 'screen', draw(g) {
  g.fillStyle = '#f2e9da'; g.fillRect(0, 0, SZ, SZ);
  g.globalCompositeOperation = 'multiply';
  g.save(); g.translate(1.6, -1); flat(g, { sky: '#ecd2ad', far: '#c97a55' }, 1, 4); g.restore();
  g.save(); g.translate(-1, .8); flat(g, { near: '#4f6f82', water: '#8fa8b8' }, 1, 9); g.restore();
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#f2e9da'; poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r + 3, 60), 2, 1)); g.fill();
  g.fillStyle = '#d98b3a'; poly(g, jitter(circlePts(SUN.x + 1, SUN.y - 1, SUN.r, 60), 5, 1)); g.fill();
  g.fillStyle = '#f2e9da'; REF.forEach(([hw, y], i) => { poly(g, jitter(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 30 + i, .8)); g.fill(); });
  grain(g, .14);
} },
// 16 Pencil Doodle: the Cookbook coloured-pencil doodles, loose outlines on light paper
{ id: 'doodle', draw(g) {
  g.fillStyle = '#f6f0e4'; g.fillRect(0, 0, SZ, SZ); g.lineCap = 'round'; g.lineJoin = 'round';
  const pen = (pts, col, seed, closed = true, w = 1.6) => { for (let k = 0; k < 2; k++) { g.strokeStyle = col; g.globalAlpha = .75; g.lineWidth = w; poly(g, jitter(pts, seed + k * 50, 2.2, 8), closed); g.stroke(); } g.globalAlpha = 1; };
  const scrib = (pts, col, seed, step = 5, ang = -.6) => clipTo(g, pts, () => { const r = mulberry(seed); g.strokeStyle = col; g.lineWidth = 1.1; g.globalAlpha = .55; g.beginPath(); for (let u = -320; u < 640; u += step) { g.moveTo(u, -10 + r() * 6); g.lineTo(u + Math.tan(ang) * -320, 320 + r() * 6); } g.stroke(); g.globalAlpha = 1; });
  scrib(circlePts(SUN.x, SUN.y, SUN.r - 2), '#f2a03d', 1, 3.2);
  scrib(hill(nearY), '#6f9a5c', 2, 6, .5);
  pen(circlePts(SUN.x, SUN.y, SUN.r, 40), '#e2683c', 3);
  pen(edge(farY, -10, 310), '#5d8a7a', 4, false); pen(edge(nearY, -10, 310), '#3f6e4e', 5, false, 2);
  pen([[-10, HZ], [310, HZ]], '#4d79a8', 6, false);
  REF.forEach(([hw, y], i) => pen([[SUN.x - hw / 2, y + 1], [SUN.x + hw / 2, y + 1]], '#f2a03d', 7 + i, false, 1.4));
  for (let i = 0; i < 3; i++) { const x = 60 + i * 30 + (i % 2) * 140, y = 50 + i * 12; pen([[x - 7, y + 2], [x, y - 3], [x + 7, y + 2]], '#4d79a8', 20 + i, false, 1.2); }
  grain(g, .12);
} },
// 17 Seed Sea: the Saplings porcelain seed field, each seed a tone
{ id: 'seeds', draw(g) {
  g.fillStyle = '#33261c'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(17);
  for (let y = 2; y < SZ + 4; y += 5.2) for (let x = (y / 5.2 % 2) * 3; x < SZ + 4; x += 6.2) {
    const xx = x + (r() - .5) * 1.6, yy = y + (r() - .5) * 1.6, v = lum(xx, yy), rg = region(xx, yy);
    const base = rg === 'sun' || rg === 'ref' ? [248, 214, 150] : [240, 224, 200], dk = .28 + v * .72;
    g.save(); g.translate(xx, yy); g.rotate(-.5 + (r() - .5) * .9);
    g.fillStyle = `rgb(${base.map(c => Math.round(c * dk)).join(',')})`; g.beginPath(); g.ellipse(0, 0, 2.9, 1.7, 0, 0, 2 * PI); g.fill();
    g.strokeStyle = `rgba(40,34,30,${.25 + (1 - v) * .3})`; g.lineWidth = .5; g.beginPath(); g.moveTo(-1.8, 0); g.lineTo(1.8, 0); g.stroke();
    g.restore();
  }
} },
// 18 Stitched: the Bayeux session, wool stitches on linen
{ id: 'stitched', draw(g) {
  g.fillStyle = '#ebe1cb'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(18);
  g.strokeStyle = 'rgba(150,130,95,.18)'; g.lineWidth = .5; for (let i = 0; i < SZ; i += 2.2) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, SZ); g.moveTo(0, i); g.lineTo(SZ, i); g.stroke(); }
  const fill = (pts, col, ang, gap = 2.2, seed = 1) => clipTo(g, pts, () => { const rr = mulberry(seed), ca = Math.cos(ang), sa = Math.sin(ang); g.strokeStyle = col; g.lineWidth = 1.8; g.lineCap = 'round';
    for (let u = -430; u < 430; u += gap) { g.beginPath(); g.moveTo(150 + ca * -430 - sa * u + rr() * 2, 150 + sa * -430 + ca * u); g.lineTo(150 + ca * 430 - sa * u, 150 + sa * 430 + ca * u + rr() * 2); g.stroke(); } });
  const s = shapes(.8, 3);
  fill(s.sun, '#d4a440', .2, 2, 1); fill(s.far, '#7f8a4e', 1.1, 2.4, 2); fill(s.near, '#4d6a45', -1.1, 2.2, 3); fill(s.water, '#3d5378', 0, 2.6, 4);
  g.fillStyle = '#ebe1cb'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  const stem = (pts, col, closed = false) => { g.strokeStyle = col; g.lineWidth = 1.7; g.lineCap = 'round'; for (let i = 0; i < pts.length - 1 + (closed ? 1 : 0); i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; g.beginPath(); g.moveTo(x1, y1 + .5); g.lineTo(x2 + (x2 - x1) * .3, y2 + (y2 - y1) * .3 - .5); g.stroke(); } };
  stem(circlePts(SUN.x, SUN.y, SUN.r, 34), '#a8442e', true); stem(edge(farY, -10, 310), '#5a2f22'); stem(edge(nearY, -10, 310), '#2c2a3d');
  for (let i = 0; i < 4; i++) { const x = 50 + i * 62 + r() * 10, y = 40 + (i % 2) * 22; g.strokeStyle = '#3d5378'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - 6, y + 3); g.lineTo(x, y); g.lineTo(x + 6, y + 3); g.stroke(); }
} },
// 19 Cyanotype: a historical process plate, Prussian blue on brushed paper
{ id: 'cyano', draw(g) {
  g.fillStyle = '#f3ede0'; g.fillRect(0, 0, SZ, SZ); const r = mulberry(19), stops = ['#10294f', '#1f4b85', '#7f9fc4', '#e9ecea'];
  const img = pixels(SZ, (x, y) => { const c = ramp(lum(x, y) * 1.02, stops), n = (r() - .5) * 14; return [c[0] + n, c[1] + n, c[2] + n]; });
  g.save(); poly(g, jitter(rectPts(20, 18, 282, 284), 7, 7, 4)); g.clip(); g.drawImage(img, 0, 0); g.restore();
  g.globalAlpha = .35; g.strokeStyle = '#1f4b85'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { const y = 12 + r() * 10 + (i > 6 ? 266 : 0), x = 20 + r() * 250; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - .5) * 2); g.stroke(); }
  g.globalAlpha = 1; grain(g, .14);
} },
// 20 Albumen: a historical process plate, warm sepia with a soft faded edge
{ id: 'albumen', draw(g) {
  const r = mulberry(20), stops = ['#3b2414', '#83552f', '#cfa877', '#f2e2c4'];
  blit(g, pixels(SZ, (x, y) => { const e = Math.max(Math.abs(x - 150), Math.abs(y - 150)) / 150, f = clamp((e - .72) / .28), c = ramp(lum(x, y) * .92 + .04, stops), n = (r() - .5) * 12;
    return [c[0] + (243 - c[0]) * f + n, c[1] + (232 - c[1]) * f + n, c[2] + (210 - c[2]) * f + n]; }), true);
  grain(g, .16);
} },
// 21 Gouache: the Cosmic Ladder paint, opaque matte shapes with dry-brush edges
{ id: 'gouache', draw(g) {
  const s = shapes(1.6, 21), r = mulberry(21);
  const coat = (pts, col, dry) => { g.fillStyle = col; poly(g, pts); g.fill(); clipTo(g, pts, () => { g.strokeStyle = dry; g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const y = r() * SZ, x = r() * SZ; g.globalAlpha = .18 + r() * .2; g.lineWidth = .6 + r() * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + r() * 40, y + (r() - .5) * 3); g.stroke(); } g.globalAlpha = 1; }); };
  coat(s.sky, '#e7b48c', '#f3d4b4'); coat(rectPts(-10, -10, 310, 70), '#cf8467', '#e7a787'); coat(s.sun, '#f4d27a', '#fbe8b0');
  coat(s.far, '#8c8f5d', '#a6a874'); coat(s.near, '#47604a', '#5c7a5d'); coat(s.water, '#5f7f8c', '#83a1a9');
  g.fillStyle = '#f4d27a'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  grain(g, .12);
} },
// 22 Sketchbook Ink: the $2T draft, wobbly ink outline with one orange accent
{ id: 'inkline', draw(g) {
  g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, SZ, SZ);
  g.fillStyle = 'rgba(60,60,80,.12)'; for (let y = 10; y < SZ; y += 12) for (let x = 10; x < SZ; x += 12) { circ(g, x, y, .6); g.fill(); }
  g.fillStyle = '#d97757'; poly(g, jitter(circlePts(SUN.x + 3, SUN.y + 2, SUN.r - 3, 40), 4, 2.5, 8)); g.fill();
  g.strokeStyle = '#2a2824'; g.lineWidth = 1.5; g.lineCap = 'round'; g.lineJoin = 'round';
  poly(g, jitter(circlePts(SUN.x, SUN.y, SUN.r, 44), 3, 1.6, 8)); g.stroke();
  [farY, nearY].forEach((f, i) => { poly(g, jitter(edge(f, 0, 300), 5 + i, 1.4, 8), false); g.stroke(); });
  g.lineWidth = 1.1; [[0, HZ + 1, 300], [40, 258, 180], [80, 276, 120]].forEach(([x, y, w], i) => { poly(g, jitter([[x, y], [x + w, y]], 9 + i, 1.4, 10), false); g.stroke(); });
} },
// 23 Overprint: the Celine riso trio, navy, coral and lilac
{ id: 'overprint', draw(g) {
  g.fillStyle = '#f4eee3'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  const s = shapes(.6, 23);
  g.globalAlpha = .45; g.fillStyle = '#b9a3d6'; poly(g, s.sky); g.fill(); g.globalAlpha = 1;
  g.fillStyle = '#f0745a'; poly(g, s.sun); g.fill();
  g.save(); g.translate(2, 1); g.fillStyle = '#f0745a'; g.globalAlpha = .8; poly(g, s.far); g.fill(); g.restore();
  g.fillStyle = '#b9a3d6'; poly(g, s.far); g.fill();
  g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f4eee3'; poly(g, s.near); g.fill(); g.globalCompositeOperation = 'multiply';
  g.fillStyle = '#1f2a5a'; g.globalAlpha = .85; poly(g, s.near); g.fill(); g.globalAlpha = .7; poly(g, s.water); g.fill();
  g.globalAlpha = .35; g.fillStyle = '#f0745a'; g.save(); g.translate(-2, 1.5); poly(g, s.water); g.fill(); g.restore();
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f4eee3'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  grain(g, .22);
} },
// 24 Gingham: the Curious Gifter picnic world, every shape a checked cloth
{ id: 'gingham', draw(g) {
  const s = shapes(0, 24), check = (pts, col, sz) => clipTo(g, pts, () => { g.fillStyle = '#fbf5ea'; g.fillRect(0, 0, SZ, SZ); g.fillStyle = col; g.globalAlpha = .45;
    for (let x = 0; x < SZ; x += sz * 2) g.fillRect(x, 0, sz, SZ); for (let y = 0; y < SZ; y += sz * 2) g.fillRect(0, y, SZ, sz); g.globalAlpha = 1; });
  check(s.sky, '#e8a7a0', 10); check(s.sun, '#e0a03a', 6); check(s.far, '#8fb07a', 8); check(s.near, '#4f7f5a', 8); check(s.water, '#5c86b8', 7);
  g.fillStyle = '#fbf5ea'; s.ref.forEach(p => { poly(g, p); g.fill(); });
  g.strokeStyle = 'rgba(90,60,40,.5)'; g.lineWidth = 1; g.setLineDash([3, 2.4]);
  poly(g, s.sun); g.stroke(); poly(g, edge(farY), false); g.stroke(); poly(g, edge(nearY), false); g.stroke(); g.setLineDash([]);
  grain(g, .12);
} }
];
MORE.forEach(c => FC.CARDS.push(c));
})();
