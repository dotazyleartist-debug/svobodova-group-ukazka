(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Hlavička: po odscrollování tmavé pozadí s rozostřením
  const top = $(".top"), onS = () => top.classList.toggle("is-s", scrollY > 24);
  addEventListener("scroll", onS, { passive: true }); onS();

  // Orientační výpočet ceny (ukázková data): sekce Cena bytu i dialog
  const k = n => (Math.round(n / 10000) / 100).toLocaleString("cs-CZ", { minimumFractionDigits: 2 });
  $$("[data-calc]").forEach(f => {
    const o = $(".c-o", f), m = $(".c-m", f), v = $(".c-v", f);
    const calc = () => { const a = Math.max(15, Math.min(250, +m.value || 0)), p = +o.value * a; v.textContent = k(p * .93) + " – " + k(p * 1.07) + " mil. Kč"; };
    [o, m].forEach(e => e.addEventListener("input", calc)); calc();
    f.addEventListener("submit", e => { if (!f.matches("[method=dialog]")) e.preventDefault(); });
  });

  const dlg = $("#ocenit"), menu = $("#menu");
  $$("[data-ocenit]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); if (menu.open) menu.close(); dlg.showModal(); }));
  if (location.hash === "#ocenit") dlg.showModal();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  // Menu (≤1100 px)
  $("[data-menu]").addEventListener("click", () => menu.showModal());
  $("[data-close]", menu).addEventListener("click", () => menu.close());
  $$("nav a", menu).forEach(a => a.addEventListener("click", () => menu.close()));

  // Odkazy, které předvyplní „Chci …“ v kontaktu
  $$("[data-chci]").forEach(a => a.addEventListener("click", () => {
    const r = $(`#kform input[value="${a.dataset.chci}"]`); if (r) r.checked = true;
    if (dlg.open) dlg.close();
  }));

  // Lepicí kontakt: až po odscrollování hlavních tlačítek hera
  const dock = $(".dock"), c = $(".hero .ctas"), foot = $(".call") || $(".foot");
  let pastHero = false, atContact = false;
  const upd = () => dock.classList.toggle("on", pastHero && !atContact);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }).observe(c);
  new IntersectionObserver(([e]) => { atContact = e.isIntersecting; upd(); }, { threshold: .15 }).observe(foot);

  // Kontaktní formulář (ukázka: nic neodesílá)
  const form = $("#kform"), ok = $("#kok");
  const rules = {
    "k-j": v => v.trim().length > 1,
    "k-t": v => v.replace(/\D/g, "").length >= 9,
    "k-e": v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
  };
  const check = el => { const good = rules[el.id](el.value); el.setAttribute("aria-invalid", good ? "false" : "true"); return good; };
  Object.keys(rules).forEach(id => { const el = $("#" + id); el.addEventListener("blur", () => { if (form.dataset.tried) check(el); }); el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(el); }); });
  form.addEventListener("submit", e => {
    e.preventDefault(); form.dataset.tried = "1";
    const bad = Object.keys(rules).map(id => $("#" + id)).filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    form.hidden = true; ok.hidden = false; ok.focus();
  });
  $("#kagain").addEventListener("click", () => { form.reset(); delete form.dataset.tried; $$("[aria-invalid]", form).forEach(el => el.removeAttribute("aria-invalid")); ok.hidden = true; form.hidden = false; $("#k-j").focus(); });
})();
