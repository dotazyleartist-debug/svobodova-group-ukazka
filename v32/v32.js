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

  // hero: ČB video jen na desktopu bez omezeného pohybu; mobil a reduced-motion = poster (zdroje se vůbec nestáhnou)
  const v = $(".hero__v"), pp = $(".hero__pp");
  if (v && matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)").matches) {
    const go = () => { [["webm", "video/webm"], ["mp4", "video/mp4"]].forEach(([k, t]) => v.append(Object.assign(document.createElement("source"), { src: v.dataset[k], type: t }))); v.load();
      v.addEventListener("playing", () => { v.classList.add("is-on"); if (pp) pp.hidden = false; }, { once: true }); v.play().catch(() => 0); };
    (document.readyState === "complete" ? setTimeout(go, 300) : addEventListener("load", () => setTimeout(go, 300), { once: true }));
    if (pp) pp.addEventListener("click", () => { const st = !v.paused; st ? v.pause() : v.play(); pp.setAttribute("aria-pressed", st); pp.querySelector("span").textContent = st ? "Spustit video" : "Zastavit video"; });
  }

  // lokality: klik na čtvrť předvyplní kalkulačku
  $$(".ctv__l a[data-o]").forEach(a => a.addEventListener("click", () => { const o = $(".pan .c-o"), t = $(".pan .c-t"); if (!o) return; if (t) t.value = "byt"; o.value = a.dataset.o; o.dispatchEvent(new Event("change", { bubbles: true })); }));

  $$("[data-print]").forEach(b => b.addEventListener("click", () => print()));

  // deník: čísla reportu dojedou (jen bez omezeného pohybu; výchozí HTML = koncový stav)
  const cnt = r => $("[data-n]", r).forEach(b => { const n = +b.dataset.n, t0 = performance.now(), d = 1100; const f = t => { const k = Math.min(1, (t - t0) / d), v = Math.round(n * (1 - Math.pow(1 - k, 3))); b.textContent = v; if (k < 1) requestAnimationFrame(f); }; b.textContent = 0; requestAnimationFrame(f); });
  // odhalení při scrollu (Markovy weby: Rabiec, DCM)
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = $$(".sec__hd, .split__l, .it, .steps li, .std__l, .ctv__l, .kdo__img, .kdo__t, .dev, .form, .cta__g > *, .band__g, .by__b");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); if (e.target.matches(".dev")) cnt(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => { const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty("--rd", Math.min(i, 4) * 0.07 + "s"); el.classList.add("rv"); io.observe(el); });
  }
})();
// aktivní položka navigace
(() => { const f = location.pathname.split("/").pop() || "index.html"; document.querySelectorAll(".hd__nav a").forEach(a => { if (a.getAttribute("href") === f) a.setAttribute("aria-current", "page"); }); })();
