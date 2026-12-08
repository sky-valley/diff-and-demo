/* Round thirteen, 7 Dec; repainted 8 Dec from Erica's references. City Pop, after Hiroshi Nagai's record sleeves:
   an airbrushed dusk sky with visible grain, a flat sea, a sun in the notch, a city drawn as dots of light. */
(() => {
const { SZ, mulberry } = FC.H, PI = Math.PI, TAU = PI * 2;
FC.CARDS.push({ id: 'citypop', draw: (g) => {
  const r = mulberry(1983), H = 178;
  const fill = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); };
  const dot = (x, y, rad, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, rad, 0, TAU); g.fill(); };
  // sky: one airbrushed sweep from indigo overhead to pink on the horizon
  const sky = g.createLinearGradient(0, 0, 0, H); [[0, '#1a1466'], [.3, '#4a28a6'], [.58, '#a03cc2'], [.82, '#ee62ae'], [1, '#ffb4c6']].forEach(([t, c]) => sky.addColorStop(t, c)); g.fillStyle = sky; g.fillRect(0, 0, SZ, H);
  for (let i = 0; i < 46; i++) { const y = r() * 120; dot(r() * SZ, y, .5 + r() * .7, r() < .6 ? '#ffe27a' : '#f4f0ff'); }
  // sun, half set, flat yellow with an orange foot
  g.save(); g.beginPath(); g.rect(0, 0, SZ, H); g.clip(); const sg = g.createLinearGradient(0, H - 16, 0, H); sg.addColorStop(0, '#ffd81e'); sg.addColorStop(1, '#ff7a2a'); g.fillStyle = sg; g.beginPath(); g.arc(150, H - 14, 33, 0, TAU); g.fill(); g.restore();
  // a small red plane
  g.save(); g.translate(214, 78); g.rotate(-.05); fill([[-15, 0], [-12, -2.2], [10, -2.2], [15, 0], [10, 1.8], [-13, 1.8]], '#e0342c'); fill([[-14, -1], [-17, -7], [-13, -7], [-9, -2]], '#f4f0ff'); fill([[-2, 0], [4, 0], [-3, 5.5], [-6, 5.5]], '#3a2f9a'); g.restore();
  // sea: one flat band
  g.fillStyle = '#2b52cf'; g.fillRect(0, H, SZ, 40);
  // the valley: two dark headlands closing on the sun, then the city floor
  const night = '#0e1040';
  fill([[0, 116], [34, 124], [70, 150], [112, H], [150, 214], [0, 214]], night); fill([[300, 106], [262, 122], [226, 152], [188, H], [150, 214], [300, 214]], night);
  g.fillStyle = night; g.fillRect(0, 212, SZ, 90);
  // lights: yellow mostly, some white, red and blue; sparse on the hills, dense on the floor
  const light = () => { const q = r(); return q < .62 ? '#ffd648' : q < .8 ? '#eef2ff' : q < .9 ? '#ff5a48' : '#7cc6ff'; };
  const inHill = (x, y) => { const e = x < 150 ? (x < 34 ? 116 + x * .24 : x < 70 ? 124 + (x - 34) * .72 : 150 + (x - 70) * .67) : (x > 262 ? 106 + (300 - x) * .42 : x > 226 ? 122 + (262 - x) * .83 : 152 + (226 - x) * .68); return y > e + 4; };
  for (let i = 0; i < 520; i++) { const x = r() * SZ, y = 122 + r() * 92; if (Math.abs(x - 150) > 14 + (214 - y) * .2 && inHill(x, y)) dot(x, y, .55 + r() * .5, light()); }
  for (let i = 0; i < 1500; i++) { const y = 214 + Math.pow(r(), 1.2) * 86; dot(r() * SZ, y, .7 + (y - 214) / 86 * .9 + r() * .4, light()); }
  // roads: strings of lights curving away
  [[20, 300, 120, 250, 150, 216], [290, 292, 200, 262, 152, 216], [0, 244, 80, 236, 140, 226], [300, 240, 230, 248, 170, 224]].forEach(([x0, y0, cx, cy, x1, y1]) => { for (let t = 0; t <= 1; t += .028) { const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1; dot(x, y, 1.5 - t * .8, t * 37 % 2 < 1 ? '#ffd648' : '#eef2ff'); } });
  // towers: dark slabs with a grid of lit windows, some dark
  [[122, 204, 28, 96], [160, 232, 32, 68], [204, 194, 26, 106], [244, 226, 36, 74]].forEach(([x, y, w, h]) => { g.fillStyle = '#080a2c'; g.fillRect(x, y, w, h); const cw = 3.4; for (let yy = y + 3; yy < y + h - 2; yy += 4) for (let xx = x + 3; xx < x + w - 3; xx += cw + 1) if (r() < .74) { g.fillStyle = r() < .9 ? '#ffd648' : '#fff3b8'; g.fillRect(xx, yy, cw, 2.6); } });
  // two tall palms, crisp against the sky
  const palm = (bx, tx, ty, s) => {
    fill([[bx - 2.2 * s, 300], [bx + 2.2 * s, 300], [tx + 1.3 * s, ty], [tx - 1.3 * s, ty]], '#0a0c22');
    for (let pass = 0; pass < 2; pass++) for (let k = 0; k < 26; k++) { const kk = k % 13, a = -PI / 2 + (kk - 6) * .46 + (r() - .5) * .3, L = (k < 13 ? 20 : 13) * (1 + r() * .3) * s, dr = (5 + Math.abs(kk - 6) * 3.6) * s * (k < 13 ? 1 : .7), ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .55 + dr, mx = tx + Math.cos(a) * L * .6, my = ty + Math.sin(a) * L * .8 - 5 * s, w = (pass ? 1.1 : 7.5) * s;
      g.fillStyle = pass ? '#2f7a5a' : '#0c2a26'; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my - w, ex, ey); g.quadraticCurveTo(mx + 1.5 * s, my + w, tx, ty); g.fill(); }
    dot(tx, ty + 3 * s, 6.5 * s, '#0c2a26');
  };
  palm(84, 86, 40, 1.2); palm(40, 42, 100, .92);
  // grain: the airbrush speckle of a printed sleeve, coarser in the sky
  const cv = g.canvas, W = cv.width, Hh = cv.height, im = g.getImageData(0, 0, W, Hh), d = im.data, n = mulberry(77), G = 560, cell = new Float32Array(G * G); for (let i = 0; i < cell.length; i++) cell[i] = n() + n() - 1;
  for (let y = 0; y < Hh; y++) { const gy = Math.min(G - 1, y * G / Hh | 0), amp = y < Hh * H / SZ ? 30 : 12; for (let x = 0; x < W; x++) { const v = cell[gy * G + Math.min(G - 1, x * G / W | 0)] * amp, i = (y * W + x) * 4; d[i] += v; d[i + 1] += v * .9; d[i + 2] += v * 1.05; } }
  g.putImageData(im, 0, 0);
} });
})();
