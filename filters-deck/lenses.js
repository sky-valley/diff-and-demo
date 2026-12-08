/* Rough sketches of the eight filters the app hasn't shipped yet, drawn on the shared scene.
   They're placeholders for print proofs. The real filters come from the Software session. */
(() => {
const { SZ, HZ, SUN, farY, nearY, hill, edge, poly, circ, lum, grain, jitter, circlePts, rectPts, pixels, blit, mulberry, clamp, hex } = FC.H;
const PI = Math.PI;
const REF = [];
const isRef = (x, y) => REF.some(([hw, ry]) => y >= ry && y < ry + 3 && Math.abs(x - SUN.x) < hw / 2);
const region = (x, y) => y >= HZ ? (isRef(x, y) ? 'ref' : 'water') : y >= nearY(x) ? 'near' : y >= farY(x) ? 'far' : Math.hypot(x - SUN.x, y - SUN.y) < SUN.r ? 'sun' : 'sky';
const ramp = (v, stops) => { const s = stops.map(hex), t = clamp(v) * (s.length - 1), i = Math.min(s.length - 2, Math.floor(t)), f = t - i; return s[i].map((c, k) => c + (s[i + 1][k] - c) * f); };
// Blurred fill that works in every browser: draw far off-canvas and bring only the shadow back.
function soft(g, S, path, color, blur, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.shadowColor = color; g.shadowBlur = blur * S; g.shadowOffsetX = 2000 * S;
  g.translate(-2000, 0); g.fillStyle = color; path(); g.fill(); g.restore();
}
// Flat scene in five colours, used by Colorway, Pigment Wall and Washi Sticker.
function flat(g, c, amp = 0, seed = 1) {
  const J = (p, s) => amp ? jitter(p, seed + s, amp) : p;
  g.fillStyle = c.sky; g.fillRect(0, 0, SZ, HZ);
  g.fillStyle = c.sun; poly(g, J(circlePts(SUN.x, SUN.y, SUN.r, 60), 1)); g.fill();
  g.fillStyle = c.far; poly(g, J(hill(farY), 2)); g.fill();
  g.fillStyle = c.near; poly(g, J(hill(nearY), 3)); g.fill();
  g.fillStyle = c.water; g.fillRect(0, HZ, SZ, SZ - HZ);
  g.fillStyle = c.ref; REF.forEach(([hw, y], i) => { poly(g, J(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 10 + i)); g.fill(); });
}

const NEW = [
{ id: 'pencil', draw(g) {
  g.fillStyle = '#3a281e'; g.fillRect(0, 0, SZ, SZ);
  const r = mulberry(31); g.lineCap = 'round';
  for (let n = 0; n < 26000; n++) {
    const x = r() * SZ, y = r() * SZ, rg = region(x, y), v = lum(x, y);
    if (r() > (rg === 'ref' ? .9 : v * v * 1.05)) continue;
    const col = rg === 'sun' || rg === 'ref' ? '#f2b84b' : rg === 'sky' ? (r() < (y - 40) / 220 ? '#f2b84b' : '#f0806a') : rg === 'far' ? '#f0806a' : '#8fbf7a';
    const a = -.55 + (r() - .5) * .35, l = 2.5 + r() * 4.5;
    g.globalAlpha = .45 + r() * .45; g.strokeStyle = col; g.lineWidth = .7 + r() * .4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  g.globalAlpha = 1; grain(g, .25);
} },
{ id: 'wash', draw(g, S) {
  g.fillStyle = '#efe8da'; g.fillRect(0, 0, SZ, SZ); g.globalCompositeOperation = 'multiply';
  const sk = g.createLinearGradient(0, 0, 0, HZ); sk.addColorStop(0, 'rgba(157,179,196,.75)'); sk.addColorStop(.7, 'rgba(157,179,196,.15)'); sk.addColorStop(1, 'rgba(217,183,126,.35)');
  soft(g, S, () => poly(g, jitter(rectPts(-10, -10, 310, HZ + 4), 2, 5, 10)), 'rgba(157,179,196,.5)', 6);
  g.fillStyle = sk; g.fillRect(0, 0, SZ, HZ);
  const rim = (pts, c, closed = true) => { g.save(); g.strokeStyle = c; g.lineWidth = 1.3; g.globalAlpha = .45; poly(g, pts, closed); g.stroke(); g.restore(); };
  const sun = jitter(circlePts(SUN.x, SUN.y, SUN.r, 50), 4, 2.2);
  soft(g, S, () => poly(g, sun), '#d9b77e', 3); rim(sun, '#b8904e');
  const far = jitter(hill(farY), 5, 2.4);
  soft(g, S, () => poly(g, far), '#a9b89a', 2.5); rim(jitter(edge(farY), 6, 1.6), '#7f9070', false);
  const near = jitter(hill(nearY), 7, 2.4);
  soft(g, S, () => poly(g, near), '#8a9d7c', 2.5, .95); rim(jitter(edge(nearY), 8, 1.6), '#5f7356', false);
  soft(g, S, () => poly(g, jitter(rectPts(-10, HZ, 310, 310), 9, 3, 10)), '#9db3c4', 4, .8);
  g.globalCompositeOperation = 'source-over';
  REF.forEach(([hw, y], i) => soft(g, S, () => poly(g, jitter(rectPts(SUN.x - hw / 2, y, SUN.x + hw / 2, y + 3), 20 + i, 1.2, 4)), '#efe8da', 1.2, .9));
  grain(g, .3);
} },
{ id: 'ditherp', draw(g) {
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], pal = ['#7a2f1c', '#e8742a', '#f6b04a', '#fbe3b0'].map(hex), res = 150;
  blit(g, pixels(res, (x, y) => {
    const sx = x * SZ / res, sy = y * SZ / res; let v = lum(sx, sy);
    if (sy < HZ) v += .28 * Math.exp(-Math.hypot(sx - SUN.x, sy - SUN.y) / 70);
    const t = clamp(v) * 3, i = Math.floor(t), th = (B[(y & 3) * 4 + (x & 3)] + .5) / 16;
    return pal[Math.min(3, i + (t - i > th ? 1 : 0))];
  }));
} },
{ id: 'film', draw(g) {
  const r = mulberry(12), stops = ['#3b2418', '#c8794a', '#e9c48d', '#f5ead6'];
  blit(g, pixels(SZ, (x, y) => {
    const v = .1 + lum(x, y) * .84, d = Math.hypot(x - SUN.x, y - SUN.y), hal = Math.exp(-Math.max(0, d - SUN.r) / 12) * .55;
    const e = Math.hypot(x - 150, y - 150) / 212, vig = 1 - .5 * e * e, n = (r() - .5) * 30;
    const c = ramp(v, stops);
    return [c[0] * vig + hal * 70 + n, c[1] * vig + hal * 18 + n, c[2] * vig + n * .9];
  }), true);
} },
{ id: 'colorway', draw(g) {
  const A = { sky: '#f2c230', sun: '#d64f3c', far: '#4c9a6a', near: '#2f6db0', water: '#f0e6d6', ref: '#d64f3c' };
  const B = { sky: '#2f6db0', sun: '#f2c230', far: '#d64f3c', near: '#4c9a6a', water: '#f0e6d6', ref: '#f2c230' };
  [[A, 0, 150], [B, 150, 300]].forEach(([c, x0, x1]) => { g.save(); g.beginPath(); g.rect(x0, 0, x1 - x0, SZ); g.clip(); flat(g, c); g.restore(); });
  g.fillStyle = '#f0e6d6'; g.fillRect(149.2, 0, 1.6, SZ);
} },
{ id: 'pigment', draw(g) {
  g.fillStyle = '#f3efe6'; g.fillRect(0, 0, SZ, SZ);
  flat(g, { sky: 'rgba(201,163,58,.38)', sun: '#c93a24', far: '#2f8a63', near: '#26468f', water: 'rgba(38,70,143,.72)', ref: '#f3efe6' }, 1.8, 40);
  const r = mulberry(77);
  for (let i = 0; i < 70; i++) { g.globalAlpha = .05; g.fillStyle = '#f3efe6'; g.fillRect(0, r() * SZ, SZ, .6 + r()); }
  for (let i = 0; i < 2600; i++) { g.globalAlpha = r() * .35; g.fillStyle = r() < .6 ? '#fbf8f0' : '#5b4a33'; g.fillRect(r() * SZ, r() * SZ, r() < .9 ? .8 : 1.6, .8); }
  g.globalAlpha = .22; g.strokeStyle = '#4a3c2a'; g.lineWidth = .5;
  for (let k = 0; k < 3; k++) { let x = r() * SZ, y = r() * SZ, a = r() * 6.3; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 22; s++) { a += (r() - .5) * .9; x += Math.cos(a) * 3; y += Math.sin(a) * 3; g.lineTo(x, y); } g.stroke(); }
  g.globalAlpha = 1; grain(g, .2);
} },
{ id: 'washi', draw(g) {
  g.fillStyle = '#f3ead8'; g.fillRect(0, 0, SZ, SZ);
  const arch = (i = 0) => { g.beginPath(); g.moveTo(80 - i, 258 + i); g.lineTo(80 - i, 150); g.arc(150, 150, 70 + i, PI, 0); g.lineTo(220 + i, 258 + i); g.closePath(); };
  g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.lineJoin = 'round'; arch(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(160,140,110,.35)'; g.lineWidth = .6; arch(8); g.stroke();
  g.save(); arch(); g.clip();
  flat(g, { sky: '#f6d9cf', sun: '#d2433a', far: '#9fb7a8', near: '#6f8f80', water: '#9fb7a8', ref: '#ffffff' });
  g.restore();
  g.save(); g.translate(104, 86); g.rotate(-.42);
  const tw = 86, th = 20, zig = (x, dir) => { for (let y = 0; y <= th; y += 4) g.lineTo(x + ((y / 4) % 2 ? 2 : 0) * dir, y - th / 2); };
  g.beginPath(); g.moveTo(-tw / 2, -th / 2); g.lineTo(tw / 2, -th / 2); zig(tw / 2, 1); g.lineTo(-tw / 2, th / 2); for (let y = th; y >= 0; y -= 4) g.lineTo(-tw / 2 - ((y / 4) % 2 ? 2 : 0), y - th / 2); g.closePath();
  g.fillStyle = 'rgba(210,67,58,.5)'; g.fill(); g.clip();
  g.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -tw / 2; x < tw / 2; x += 8) for (let y = -th / 2 + 4; y < th / 2; y += 8) { circ(g, x + ((y + 20) % 16 ? 4 : 0), y, 1.6); g.fill(); }
  g.restore(); grain(g, .2);
} },
{ id: 'leak', draw(g) {
  const r = mulberry(5), stops = ['#28331f', '#6f8f5a', '#c7c69a', '#efe6d4'];
  blit(g, pixels(SZ, (x, y) => { const c = ramp(.08 + lum(x, y) * .9, stops), n = (r() - .5) * 16; return [c[0] + n, c[1] + n, c[2] + n]; }), true);
  g.globalCompositeOperation = 'screen';
  const blob = (x, y, rr, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, c.replace(')', `,${a})`).replace('rgb', 'rgba')); gr.addColorStop(1, c.replace(')', ',0)').replace('rgb', 'rgba')); g.fillStyle = gr; g.fillRect(0, 0, SZ, SZ); };
  blob(340, 70, 210, 'rgb(240,138,60)', .95); blob(318, 240, 110, 'rgb(247,198,122)', .75); blob(260, 20, 80, 'rgb(240,90,50)', .5);
  const st = g.createLinearGradient(300, 0, 205, 0); st.addColorStop(0, 'rgba(247,198,122,.55)'); st.addColorStop(1, 'rgba(247,198,122,0)'); g.fillStyle = st; g.fillRect(0, 0, SZ, SZ);
  g.globalCompositeOperation = 'source-over'; grain(g, .22);
} }
];
NEW.forEach(c => FC.CARDS.push(c));
})();
