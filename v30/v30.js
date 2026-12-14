// v26: hlavička, menu, filtr nabídky, orientační cena (ukázková data), formulář, tisk závazků
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hd = $(".hd"); let y0 = 0;
  const onS = () => { const y = scrollY; if (hd) { hd.classList.toggle("is-s", y > 8);  } y0 = y; };
  addEventListener("scroll", onS, { passive: true }); onS();

  const menu = $("#menu"), mb = $(".hd__menu");
  if (menu && mb) {
    mb.addEventListener("click", () => { menu.showModal(); mb.setAttribute("aria-expanded", "true"); });
    menu.addEventListener("close", () => mb.setAttribute("aria-expanded", "false"));
    $(".menu__x", menu).addEventListener("click", () => menu.close());
    $$("a", menu).forEach(a => a.addEventListener("click", () => menu.close()));
  }

  // filtr nabídky
  const fb = $$(".filt button");
  fb.forEach(b => b.addEventListener("click", () => {
    fb.forEach(x => x.setAttribute("aria-pressed", x === b)); const f = b.dataset.f; let n = 0;
    $$(".nab__g .it").forEach(it => { const on = f === "*" || it.dataset.t === f; it.hidden = !on; n += on; });
    const e = $(".nab__empty"), a = $(".nab__aside"); if (e) e.hidden = n > 0; if (a) a.hidden = n === 0;
  }));

  // orientační cena
  const mil = n => (Math.round(n / 10000) / 100).toLocaleString("cs-CZ", { minimumFractionDigits: 2 });
  $$("[data-calc]").forEach(f => {
    const o = $(".c-o", f), m = $(".c-m", f), v = $(".c-v", f), x = $(".c-x", f), dum = $(".calc__dum", f);
    const calc = () => {
      const typ = ($(".c-t", f) || $("input[name=typ]:checked", f) || {}).value || "byt";
      const raw = +m.value, bad = !raw || raw < 15 || raw > 250;
      if (dum) dum.hidden = typ === "byt";
      if (typ !== "byt") { v.textContent = "po prohlídce"; x.textContent = "Ocenění domu i pozemku je zdarma."; return; }
      if (bad) { v.textContent = "–"; x.textContent = "Zadejte plochu 15 až 250 m²."; m.setAttribute("aria-invalid", "true"); return; }
      m.removeAttribute("aria-invalid");
      const p = +o.value * raw; v.textContent = mil(p * .93) + " – " + mil(p * 1.07) + " mil. Kč";
      x.textContent = (+o.value).toLocaleString("cs-CZ") + " Kč za m² v čtvrti " + o.selectedOptions[0].text;
    };
    f.addEventListener("input", calc); f.addEventListener("change", calc); calc();
    f.addEventListener("submit", e => e.preventDefault());
  });

  // formulář (ukázka, nic neodesílá)
  const form = $("#form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault(); let first = null;
    const chk = (name, ok) => { const i = form.elements[name], er = $("#" + i.getAttribute("aria-describedby")); i.setAttribute("aria-invalid", !ok); if (er) er.hidden = ok; if (!ok && !first) first = i; };
    chk("jmeno", form.elements.jmeno.value.trim().length > 1);
    chk("tel", form.elements.tel.value.replace(/\D/g, "").length >= 9);
    const em = form.elements.email.value.trim(); chk("email", !em || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em));
    if (first) { first.focus(); return; }
    const ok = $(".form__ok", form); $$(":scope > :not(.form__ok)", form).forEach(n => n.hidden = true); ok.hidden = false; ok.focus();
  });

  // hero: crossfade fotek (VT), tečky = tlačítka; klik zastaví automatiku; bez automatiky při omezeném pohybu
  const sl = $$(".hero__sl"), dots = $$(".hero__dots button"); let si = 0, tm = null;
  const show = i => { si = i; sl.forEach((x, j) => x.classList.toggle("is-on", j === i)); dots.forEach((d, j) => d.setAttribute("aria-pressed", j === i)); };
  dots.forEach((d, i) => d.addEventListener("click", () => { clearInterval(tm); show(i); }));
  if (sl.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) tm = setInterval(() => { if (!document.hidden) show((si + 1) % sl.length); }, 7000);

  // mobilní lišta: aria-current jen u položky aktuální stránky
  { const f = location.pathname.split("/").pop() || "index.html", m = { "index.html": "./", "oceneni.html": "./#cena", "kontakt.html": "kontakt.html" };
    $$(".tab a").forEach(a => { if (a.getAttribute("href") === m[f]) a.setAttribute("aria-current", "page"); }); }

  $$("[data-print]").forEach(b => b.addEventListener("click", () => print()));

  // odhalení při scrollu (Markovy weby: Rabiec, DCM)
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = $$(".sec__hd, .split__l, .it, .steps li, .std__l li, .ctv__img, .ctv__p, .kdo__img, .kdo__t, .mail, .form, .tru li, .cta__g > *, .band__g, .by__b");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => { const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty("--rd", Math.min(i, 4) * 0.07 + "s"); el.classList.add("rv"); io.observe(el); });
  }
})();
// aktivní položka navigace
(() => { const f = location.pathname.split("/").pop() || "index.html"; document.querySelectorAll(".hd__nav a").forEach(a => { if (a.getAttribute("href") === f) a.setAttribute("aria-current", "page"); }); })();
