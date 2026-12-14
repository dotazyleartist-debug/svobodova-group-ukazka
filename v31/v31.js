// v31: hlavička, menu, filtr nabídky, orientační cena (ukázková data), formulář, tisk závazků, odhalení při scrollu
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hd = $(".hd");
  const onS = () => hd && hd.classList.toggle("is-s", scrollY > 24);
  addEventListener("scroll", onS, { passive: true }); onS();

  const menu = $("#menu"), mb = $(".hd__menu");
  if (menu && mb) {
    mb.addEventListener("click", () => { menu.showModal(); mb.setAttribute("aria-expanded", "true"); });
    menu.addEventListener("close", () => mb.setAttribute("aria-expanded", "false"));
    $(".menu__x", menu).addEventListener("click", () => menu.close());
    $$("a", menu).forEach(a => a.addEventListener("click", () => menu.close()));
  }

  const fb = $$(".filt button");
  fb.forEach(b => b.addEventListener("click", () => {
    fb.forEach(x => x.setAttribute("aria-pressed", x === b)); const f = b.dataset.f; let n = 0;
    $$(".nab__g .it").forEach(it => { const on = f === "*" || it.dataset.t === f; it.hidden = !on; n += on; });
    const e = $(".nab__empty"); if (e) e.hidden = n > 0;
  }));

  const mil = n => (Math.round(n / 10000) / 100).toLocaleString("cs-CZ", { minimumFractionDigits: 2 });
  $$("[data-calc]").forEach(f => {
    const o = $(".c-o", f), m = $(".c-m", f), v = $(".c-v", f), x = $(".c-x", f), dum = $(".calc__dum", f), t = $(".c-t", f);
    const calc = () => {
      const typ = t.value, raw = +m.value, bad = !raw || raw < 15 || raw > 250;
      dum.hidden = typ === "byt";
      if (typ !== "byt") { v.textContent = "po prohlídce"; x.textContent = "Ocenění domu i pozemku je zdarma."; return; }
      if (bad) { v.textContent = "–"; x.textContent = "Zadejte plochu 15 až 250 m²."; m.setAttribute("aria-invalid", "true"); return; }
      m.removeAttribute("aria-invalid");
      const p = +o.value * raw; v.textContent = mil(p * .93) + " – " + mil(p * 1.07) + " mil. Kč";
      x.textContent = (+o.value).toLocaleString("cs-CZ") + " Kč za m² v čtvrti " + o.selectedOptions[0].text;
    };
    f.addEventListener("input", calc); f.addEventListener("change", calc); calc();
    f.addEventListener("submit", e => e.preventDefault());
  });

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

  $$("[data-print]").forEach(b => b.addEventListener("click", () => {
    if (!$(".zl")) { location.href = "o-kancelari.html#standard"; return; } print();
  }));

  { const f = location.pathname.split("/").pop() || "index.html";
    $$(".hd__nav a").forEach(a => { if (a.getAttribute("href") === f) a.setAttribute("aria-current", "page"); }); }

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = $$(".hd2, .it, .steps__g li, .std__g li, .rep__n li, .rep__c, .kdo__p, .ctv__g li, .rcp, .prov__l, .kon__l, .form, .oc__l li, .by__b, .quote blockquote");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => {
      const r = el.getBoundingClientRect(); if (r.top < innerHeight) return; // co je už vidět, neschovávat
      const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty("--rd", Math.min(i, 4) * 0.07 + "s"); el.classList.add("rv"); io.observe(el);
    });
    addEventListener("hashchange", () => $$(".rv:not(.is-in)").forEach(el => el.classList.add("is-in")));
  }
})();
