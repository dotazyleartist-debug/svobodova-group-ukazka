// SVOBODOVA. GROUP v22: mapa čtvrtí – propojení SVG schématu a seznamu.
// Seznam (odkazy) je přístupná cesta pro klávesnici a čtečky; SVG je aria-hidden a reaguje na myš i fokus v seznamu.
(() => {
  const m = document.querySelector(".nbm");
  if (!m) return;
  const svg = m.querySelector(".nbm__map svg"), items = [...m.querySelectorAll(".nbm__l li[data-d]")];
  const on = d => {
    m.querySelectorAll(".is-on").forEach(x => x.classList.remove("is-on"));
    if (!d) return;
    m.querySelectorAll(`[data-d="${d}"]`).forEach(x => x.classList.add("is-on"));
  };
  items.forEach(li => {
    const d = li.dataset.d;
    li.addEventListener("mouseenter", () => on(d));
    li.addEventListener("focusin", () => on(d));
  });
  m.querySelector(".nbm__l").addEventListener("mouseleave", () => on(null));
  m.querySelector(".nbm__l").addEventListener("focusout", e => { if (!m.contains(e.relatedTarget)) on(null); });
  svg.querySelectorAll(".nbm__d path[data-d]").forEach(p => {
    const d = p.dataset.d, a = m.querySelector(`.nbm__l li[data-d="${d}"] a`);
    p.addEventListener("mouseenter", () => on(d));
    p.addEventListener("mouseleave", () => on(null));
    p.addEventListener("click", () => a && a.click());
  });
})();
