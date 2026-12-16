// Bitnuary banner, shared by january.html and community.html. bitnuaryBanner({ tag, count }) returns the markup.
(() => {
  const SHAPES = ['<circle cx="50" cy="50" r="46"/>', '<path d="M2 96 Q50 -10 98 96Z"/>', '<path d="M4 8 L50 96 L96 8 L74 8 L50 56 L26 8Z"/>', '<path d="M8 96 V50 A42 42 0 0 1 92 50 V96Z"/>', '<path d="M50 4 L61 38 L97 38 L68 60 L79 95 L50 73 L21 95 L32 60 L3 38 L39 38Z"/>', '<path d="M4 64 Q27 34 50 64 T96 64 V96 H4Z"/>'];
  // weekday colour by column, Sundays white with a blue sun (diff day)
  const COL = [["#ff5a36", "#ffb19f"], ["#f1af0f", "#ffe08a"], ["#f7b2a4", "#fff0ea"], ["#ff5a36", "#ffb19f"], ["#f1af0f", "#ffe08a"], ["#f7b2a4", "#fff0ea"], ["#ffffff", "#67b5fa"]];
  const month = () => "MTWTFSS".split("").map((d) => `<b>${d}</b>`).join("") + "<s></s>".repeat(4) +
    Array.from({ length: 31 }, (_, n) => {
      const dow = (n + 4) % 7, [tc, sc] = COL[dow], shape = dow === 6 ? SHAPES[0] : SHAPES[(n * 5) % SHAPES.length];
      return `<span><em>${n + 1}</em><i style="--n:${n};--tc:${tc};--sc:${sc}"><svg viewBox="0 0 100 100">${shape}</svg></i></span>`;
    }).join("");
  window.bitnuaryBanner = ({ tag = "h1", count = "" } = {}) => `<div class="bnb">
    <div class="bnb-text"><p class="bnb-when">1–31 January 2027 · On Differ</p><${tag} class="bnb-title">Bit<span>nuary.</span></${tag}><p class="bnb-cap">A bit a day.</p>${count ? `<span class="bnb-count"><i></i>${count}</span>` : ""}</div>
    <div class="bnb-month" aria-hidden="true">${month()}</div>
  </div>`;
})();
