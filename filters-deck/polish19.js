/* Round thirteen, 7 Dec: City Pop, after Hiroshi Nagai's record sleeves. An airbrushed blue sky, a pool with a white
   edge, palms, hard noon shadows and nobody there. */
(() => {
const { SZ, mulberry } = FC.H, PI = Math.PI, TAU = PI * 2;
FC.CARDS.push({ id: 'citypop', draw: (g) => {
  const r = mulberry(1979), H = 168;
  const grad = (x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => q.addColorStop(t, c)); return q; };
  const fill = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); };
  // sky: one airbrushed sweep, darkest overhead
  g.fillStyle = grad(0, 0, 0, H, [[0, '#0a2a9a'], [.38, '#1f5fd0'], [.72, '#5fb4ea'], [1, '#c8ecf4']]); g.fillRect(0, 0, SZ, H);
  // sun in the notch: a flat pale disc and one soft ring of glow
  const glow = g.createRadialGradient(150, 136, 14, 150, 136, 52); glow.addColorStop(0, 'rgba(255,250,214,.75)'); glow.addColorStop(1, 'rgba(255,250,214,0)'); g.fillStyle = glow; g.fillRect(0, 60, SZ, 120);
  g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(150, 136, 17, 0, TAU); g.fill();
  // cumulus sitting on the horizon, white on top, blue underneath
  const cloud = (cx, w, h) => { const n = 7; for (let pass = 0; pass < 2; pass++) { g.fillStyle = pass ? '#ffffff' : '#a9cdf0'; g.beginPath(); for (let i = 0; i < n; i++) { const t = i / (n - 1), x = cx - w / 2 + t * w, rr = h * (.42 + .58 * Math.sin(t * PI)) * (.8 + r() * .3); const cy = H - 26 - (pass ? rr * .5 : rr * .28); g.moveTo(x + rr, cy); g.arc(x, cy, rr * (pass ? .92 : 1), 0, TAU); } g.fill(); } };
  cloud(46, 120, 52); cloud(262, 104, 44);
  // the valley: two flat hazy slopes, far away
  fill([[0, 96], [58, 118], [150, H], [0, H]], '#5b7fd6'); fill([[300, 90], [236, 116], [150, H], [300, H]], '#476ccb');
  fill([[0, 126], [70, 140], [128, H], [0, H]], '#3f62c0'); fill([[300, 124], [226, 142], [172, H], [300, H]], '#3557b4');
  // sea, then the deck
  g.fillStyle = grad(0, H, 0, 186, [[0, '#2f7fe0'], [1, '#1648b0']]); g.fillRect(0, H, SZ, 18);
  g.fillStyle = '#fbf3e2'; g.fillRect(0, 186, SZ, 114);
  // low pink wall on the right, lit top, shaded face
  fill([[196, 176], [300, 170], [300, 196], [196, 190]], '#f58fb4'); fill([[196, 176], [300, 170], [300, 173.5], [196, 179]], '#ffd0e0');
  // white pool house on the left: lit front, blue shadow side, one dark door
  fill([[0, 138], [74, 138], [74, 192], [0, 192]], '#ffffff'); fill([[74, 138], [96, 146], [96, 190], [74, 192]], '#9fb4ea'); fill([[0, 134], [78, 134], [100, 142], [96, 146], [74, 138], [0, 138]], '#e9edf8');
  fill([[26, 156], [44, 156], [44, 192], [26, 192]], '#1c3f9c');
  // the pool in one-point perspective: white coping, a dark far wall, flat water
  const A = [92, 204], B = [208, 204], Cc = [286, 300], D = [14, 300];
  fill([[86, 199], [214, 199], [300, 300], [0, 300]], '#ffffff');
  fill([A, B, Cc, D], grad(0, 204, 0, 300, [[0, '#19a9c9'], [1, '#62dbe4']]));
  fill([A, B, [210, 210], [90, 210]], '#0f7fae');
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.1; [[.34, .16, .42], [.62, .5, .3], [.84, .22, .26]].forEach(([t, u, w]) => { const y = 204 + t * 96, xl = 92 - t * 78, xr = 208 + t * 78, x = xl + (xr - xl) * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (xr - xl) * w, y); g.stroke(); });
  // palms: thin leaning trunks, fronds as tapered blades, each with a lit side
  const palm = (bx, by, tx, ty, s, shade) => {
    g.strokeStyle = shade ? '#8f9be0' : '#5a4636'; g.lineWidth = 3.2 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + (tx - bx) * .2, (by + ty) / 2, tx, ty); g.stroke();
    for (let k = 0; k < 11; k++) { const a = -PI / 2 + (k - 5) * .52 + (r() - .5) * .16, L = (46 + r() * 12) * s, droop = 34 * s * (.35 + Math.abs(k - 5) / 5);
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .7 + droop, mx = tx + Math.cos(a) * L * .55, my = ty + Math.sin(a) * L * .9 - 4 * s;
      for (let pass = 0; pass < (shade ? 1 : 2); pass++) { g.fillStyle = shade ? '#8f9be0' : pass ? '#2f9a5c' : '#0c4a34'; const w = (pass ? 2 : 9.5) * s; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my - w, ex, ey); g.quadraticCurveTo(mx, my + w, tx, ty); g.fill(); } }
  };
  // hard shadows first, thrown toward us and to the left
  fill([[196, 190], [300, 196], [300, 206], [176, 197]], '#b9bdea'); fill([[0, 192], [96, 190], [70, 201], [0, 204]], '#b9bdea');
  [[252, 196, 3.2], [226, 190, 2.4]].forEach(([x, y, w]) => fill([[x - w / 2, y], [x + w / 2, y], [x - 60 + w, y + 30], [x - 60 - w, y + 30]], '#b9bdea'));
  palm(252, 196, 262, 74, 1); palm(226, 190, 220, 104, .72); palm(104, 190, 100, 112, .55);
} });
})();
