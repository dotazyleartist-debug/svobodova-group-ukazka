(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Ocenění: dispozice jen u bytu, dům/pozemek/jiné = cena po prohlídce (logika z v17)
  const w = $("[data-wiz]");
  if (w) {
    const out = $(".c-v", w), note = $("[data-out-note]", w), only = $("[data-only]", w), lab = $("[data-out-lab]", w);
    const typ = () => $("input[name=typ]:checked", w).value;
    const upd = () => {
      const byt = typ() === "byt";
      only.hidden = !byt; note.hidden = byt; w.classList.toggle("is-txt", !byt);
      if (!byt) { out.textContent = "Cenu řekneme po prohlídce"; lab.textContent = "U tohoto typu nemovitosti"; }
      else { lab.textContent = "Orientačně, z ukázkových dat"; $(".c-m", w).dispatchEvent(new Event("input")); }
    };
    w.addEventListener("change", e => { if (e.target.name === "typ") upd(); });
    w.addEventListener("input", () => { if (typ() !== "byt") out.textContent = "Cenu řekneme po prohlídce"; });
  }

  // Závazkový list: tisková verze Standardu SVOBODOVA. (D1–D7)
  $$("[data-tisk]").forEach(b => b.addEventListener("click", () => print()));

  // Pohyb: vynoření o 24 px a mírná paralaxa fotek; při prefers-reduced-motion nic
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mo");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-r]").forEach(el => io.observe(el));
  const px = $$("[data-px]"); let tick = false;
  const run = () => {
    tick = false;
    for (const img of px) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // −1…1
      img.style.transform = `translate3d(0,${(k * -6).toFixed(2)}%,0) scale(1.12)`;
    }
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
})();
