// SVOBODOVA. GROUP v21 – podstránky: menu, ocenění (výpočet), formuláře (ukázka), galerie, mapa po kliknutí, dock.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menu (≤1100 px)
  const menu = $("#menu");
  $("[data-menu]")?.addEventListener("click", () => menu.showModal());
  $("[data-close]", menu)?.addEventListener("click", () => menu.close());

  // Orientační cena (stejný výpočet jako web.js; v21.js na něj navazuje)
  const k = n => (Math.round(n / 10000) / 100).toLocaleString("cs-CZ", { minimumFractionDigits: 2 });
  $$("[data-calc]").forEach(f => {
    const o = $(".c-o", f), m = $(".c-m", f), v = $(".c-v", f); if (!o || !m || !v) return;
    const calc = () => { const a = Math.max(15, Math.min(250, +m.value || 0)), p = +o.value * a; v.textContent = k(p * .93) + " – " + k(p * 1.07) + " mil. Kč"; };
    [o, m].forEach(e => e.addEventListener("input", calc)); calc();
    f.addEventListener("submit", e => e.preventDefault());
  });

  // „Chci …“ z odkazu (?chci=Ocenit) nebo z tlačítka na téže stránce
  const pick = v => { const r = $(`#kform input[name=chci][value="${v}"]`); if (r) r.checked = true; };
  const q = new URLSearchParams(location.search).get("chci"); if (q) pick(q);
  $$("[data-chci]").forEach(a => a.addEventListener("click", () => pick(a.dataset.chci)));

  // Formuláře (ukázka: nic neodesílají)
  const rules = { jmeno: v => v.trim().length > 1, tel: v => v.replace(/\D/g, "").length >= 9, email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) };
  $$("form[data-form]").forEach(form => {
    const ok = form.nextElementSibling, fields = $$("input", form).filter(i => rules[i.name]);
    const check = el => { const g = rules[el.name](el.value); el.setAttribute("aria-invalid", g ? "false" : "true"); return g; };
    fields.forEach(el => { el.addEventListener("blur", () => { if (form.dataset.tried) check(el); }); el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(el); }); });
    form.addEventListener("submit", e => {
      e.preventDefault(); form.dataset.tried = "1";
      const bad = fields.filter(el => !check(el)); if (bad.length) { bad[0].focus(); return; }
      form.hidden = true; ok.hidden = false; ok.focus();
    });
    $("[data-again]", ok)?.addEventListener("click", () => { form.reset(); delete form.dataset.tried; fields.forEach(el => el.removeAttribute("aria-invalid")); ok.hidden = true; form.hidden = false; fields[0].focus(); });
  });

  // Galerie: náhledy otevřou prohlížeč fotek; na mobilu posuvný pás s počítadlem
  const gal = $(".gal"), lb = $("#lb");
  if (gal && lb) {
    const items = $$(".gal__i", gal), img = $("img", lb), cap = $(".lb__cap", lb), cnt = $("[data-lb-n]", lb);
    let i = 0;
    const show = n => { i = (n + items.length) % items.length; const s = $("img", items[i]);
      img.src = s.dataset.full || s.currentSrc || s.src; img.alt = s.alt; cap.textContent = s.alt; cnt.textContent = `${i + 1} / ${items.length}`; };
    items.forEach((b, n) => b.addEventListener("click", () => { show(n); lb.showModal(); }));
    $(".gal__all")?.addEventListener("click", () => { show(0); lb.showModal(); });
    $("[data-lb-p]", lb).addEventListener("click", () => show(i - 1));
    $("[data-lb-n2]", lb).addEventListener("click", () => show(i + 1));
    $("[data-lb-x]", lb).addEventListener("click", () => lb.close());
    lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    const n = $(".gal__n"); if (n) gal.addEventListener("scroll", () => { n.textContent = `${Math.round(gal.scrollLeft / gal.clientWidth) + 1} / ${items.length}`; }, { passive: true });
  }

  // Mapa: OpenStreetMap se načte až po kliknutí
  $$("[data-map]").forEach(b => b.addEventListener("click", () => {
    const f = document.createElement("iframe"); f.src = b.dataset.map; f.title = b.dataset.title || "Mapa"; f.loading = "lazy";
    b.closest(".map").append(f); b.closest(".map__f").remove();
  }));

  // Uložit (ukázka, nic se neukládá)
  $$("[data-save]").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true")));

  // Lepicí kontakt na mobilu: po odscrollování, schová se u formuláře a patičky
  const dock = $(".dock");
  if (dock) {
    let past = false, near = false; const upd = () => dock.classList.toggle("on", past && !near);
    addEventListener("scroll", () => { past = scrollY > 360; upd(); }, { passive: true });
    const vis = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); near = vis.size > 0; upd(); }, { threshold: .05 });
    $$(".ft__dk, .ft__con, .ak").forEach(el => io.observe(el));
  }
  if (rm) document.documentElement.classList.add("rm");
})();
