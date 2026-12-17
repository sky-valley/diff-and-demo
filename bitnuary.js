// A bit a day banner, shared by abitaday.html and community.html. bitnuaryBanner({ tag, count }) returns the markup.
(() => {
  // One stamp per word: a shape that says the word, in its own colour
  const gear = () => { let t = ""; for (let k = 0; k < 8; k++) t += `<rect x="43" y="6" width="14" height="22" rx="3" transform="rotate(${k * 45} 50 50)"/>`; return t + '<circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="11" fill="rgba(255,255,255,.75)"/>'; };
  const burstShape = (pts, r1, r2) => { let p = ""; for (let k = 0; k < pts * 2; k++) { const a = (k / (pts * 2)) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? r2 : r1; p += (k ? "L" : "M") + (50 + Math.cos(a) * r).toFixed(1) + " " + (50 + Math.sin(a) * r).toFixed(1); } return `<path d="${p}Z"/>`; };
  const dots = (n, r) => { let t = ""; const s = 80 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += `<circle cx="${10 + s / 2 + i * s}" cy="${10 + s / 2 + j * s}" r="${r}"/>`; return t; };
  const STAMP = {
    "Fresh start": '<path d="M46 94 V58 Q16 58 10 26 Q42 24 46 52 Q48 16 88 12 Q86 52 54 56 V94Z"/>',
    "Tiny": '<circle cx="50" cy="50" r="12"/>',
    "Diff day": '<circle cx="37" cy="50" r="29"/><circle cx="63" cy="50" r="29" fill-opacity=".5"/>',
    "Weather": '<path d="M22 76 A18 18 0 0 1 24 40 A26 26 0 0 1 74 34 A21 21 0 0 1 80 76Z"/>',
    "Ten minutes": '<path d="M50 50 L86.4 29 A42 42 0 1 1 50 8 Z"/><path d="M50 50 L50 8 A42 42 0 0 1 86.4 29Z" fill-opacity=".35"/>',
    "Two hands": '<circle cx="27" cy="50" r="21"/><circle cx="73" cy="50" r="21"/>',
    "Kitchen": '<path d="M14 28 H70 V60 A24 24 0 0 1 46 84 H38 A24 24 0 0 1 14 60Z"/><path d="M70 36 A15 15 0 0 1 70 66 V57 A6 6 0 0 0 70 45Z"/>',
    "Slow": '<path d="M8 82 H92 V76 H78 A30 30 0 1 0 18 76 H8Z"/><circle cx="48" cy="60" r="10" fill="rgba(255,255,255,.7)"/>',
    "Collection": dots(3, 11),
    "One sound": '<path d="M14 38 H30 L50 20 V80 L30 62 H14Z"/><path d="M62 34 A20 20 0 0 1 62 66 M72 24 A34 34 0 0 1 72 76" fill="none" stroke-width="7" stroke-linecap="round"/>',
    "Mistake": '<path d="M18 30 L30 18 L50 38 L70 18 L82 30 L62 50 L82 70 L70 82 L50 62 L30 82 L18 70 L38 50Z"/>',
    "For someone": '<path d="M50 88 L14 52 A19 19 0 0 1 50 26 A19 19 0 0 1 86 52Z"/>',
    "Map": '<path d="M50 94 L23 54 A31 31 0 1 1 77 54Z"/><circle cx="50" cy="38" r="11" fill="rgba(255,255,255,.75)"/>',
    "One rule": '<rect x="8" y="43" width="84" height="14" rx="7"/>',
    "Night": '<path d="M60 8 A42 42 0 1 0 92 62 A34 34 0 1 1 60 8Z"/>',
    "Grow": '<path d="M50 6 L78 42 H64 L88 74 H12 L36 42 H22Z"/><rect x="43" y="74" width="14" height="20"/>',
    "Ugly": '<path d="M30 18 Q56 0 70 24 Q98 28 84 56 Q94 90 58 82 Q28 100 20 70 Q0 52 16 38 Q12 20 30 18Z"/>',
    "Letters": '<path d="M38 10 H62 L90 90 H70 L64 72 H36 L30 90 H10Z M42 56 H58 L50 30Z" fill-rule="evenodd"/>',
    "Copycat": '<path d="M6 82 L30 28 L54 82Z"/><path d="M46 82 L70 28 L94 82Z" fill-opacity=".5"/>',
    "Useless machine": gear(),
    "Tilt": '<rect x="28" y="12" width="44" height="76" rx="12" transform="rotate(-22 50 50)"/>',
    "Memory": '<rect x="16" y="12" width="68" height="76" rx="4"/><rect x="24" y="20" width="52" height="46" fill="rgba(255,255,255,.75)"/>',
    "Crowd": dots(5, 6),
    "Paper": '<path d="M14 14 H64 L86 36 V86 H14Z"/><path d="M64 14 V36 H86Z" fill="rgba(255,255,255,.65)"/>',
    "Secret": '<circle cx="50" cy="36" r="20"/><path d="M41 46 H59 L66 88 H34Z"/>',
    "Loop": '<circle cx="50" cy="50" r="31" fill="none" stroke-width="16"/>',
    "Again": '<path d="M50 20 A30 30 0 1 0 80 50" fill="none" stroke-width="14"/><path d="M48 2 L72 20 L48 38Z"/>',
    "Next January": burstShape(12, 46, 26),
  };
  const INKS = ["#ff5a36", "#67b5fa", "#f1af0f", "#f7b2a4", "#1f8a5b", "#7a5af8", "#e2559b"];
  // Day words, in order. abitaday.html holds the prompts; keep the words in step with its DAYS list.
  const WORDS = ["Fresh start", "Tiny", "Diff day", "Weather", "Ten minutes", "Two hands", "Kitchen", "Slow", "Collection", "Diff day", "One sound", "Mistake", "For someone", "Map", "One rule", "Night", "Diff day", "Grow", "Ugly", "Letters", "Copycat", "Useless machine", "Tilt", "Diff day", "Memory", "Crowd", "Paper", "Secret", "Loop", "Again", "Next January"];
  const stamp = (word, d) => STAMP[word] || burstShape(8, 44, 20);
  const ink = (d) => INKS[(d * 3) % INKS.length];
  window.BITNUARY = { stamp, ink, WORDS };
  const month = () => "MTWTFSS".split("").map((d) => `<b>${d}</b>`).join("") + "<s></s>".repeat(4) +
    WORDS.map((w, n) => `<span><em>${n + 1}</em><i style="--n:${n};--sc:${ink(n + 1)};--rot:${(((n + 1) * 37) % 9 - 4) * 2}deg"><svg viewBox="0 0 100 100">${stamp(w, n + 1)}</svg></i></span>`).join("");
  window.bitnuaryBanner = ({ tag = "h1", count = "" } = {}) => `<div class="bnb">
    <div class="bnb-text"><p class="bnb-when">1–31 January 2027 · On Differ</p><${tag} class="bnb-title">A bit <span>a day.</span></${tag}><p class="bnb-cap">A new word every day.</p>${count ? `<span class="bnb-count"><i></i>${count}</span>` : ""}</div>
    <div class="bnb-month" aria-hidden="true">${month()}</div>
  </div>`;
})();
