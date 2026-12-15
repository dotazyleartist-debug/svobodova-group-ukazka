/* v34 – lišta, menu, záložky, galerie, odhalení, formulář, detail nemovitosti */
(() => {
  const d = document, root = d.documentElement;
  root.classList.add("js");
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qs = new URLSearchParams(location.search);

  /* lišta: průhledná nad hero, plná po odrolování */
  const bar = $("#bar");
  const onScroll = () => bar && bar.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* menu + podmenu (klávesnice i dotyk) */
  const burger = $(".burger");
  const closeSubs = (except) => $$(".has-sub.is-open").forEach((li) => { if (li !== except) { li.classList.remove("is-open"); $(".nav__top", li).setAttribute("aria-expanded", "false"); } });
  const setMenu = (open) => { d.body.classList.toggle("is-menu", open); burger?.setAttribute("aria-expanded", String(open)); burger?.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu"); if (!open) closeSubs(); };
  burger?.addEventListener("click", () => setMenu(!d.body.classList.contains("is-menu")));
  $$(".has-sub").forEach((li) => {
    const btn = $(".nav__top", li), links = $$(".sub a", li);
    btn.addEventListener("click", () => { const open = !li.classList.contains("is-open"); closeSubs(li); li.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); });
    li.addEventListener("keydown", (e) => {
      const i = links.indexOf(d.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); if (!li.classList.contains("is-open")) btn.click(); (links[i + 1] || links[0]).focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (links[i - 1] || links[links.length - 1]).focus(); }
      if (e.key === "Escape") { closeSubs(); btn.focus(); }
    });
    if (matchMedia("(hover: hover) and (min-width: 1181px)").matches) {
      let t; li.addEventListener("mouseenter", () => { clearTimeout(t); closeSubs(li); li.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); });
      li.addEventListener("mouseleave", () => { t = setTimeout(() => { li.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }, 220); });
    }
  });
  d.addEventListener("click", (e) => { if (!e.target.closest(".has-sub")) closeSubs(); });
  d.addEventListener("keydown", (e) => { if (e.key === "Escape" && d.body.classList.contains("is-menu")) { setMenu(false); burger.focus(); } });
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* odhalení při scrollu */
  const rv = $$(".rv");
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add("is-in"));

  /* paralaxa celoplošné fotky */
  const par = $$(".bleed");
  if (par.length && !calm) {
    const tick = () => par.forEach((b) => { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height); b.style.setProperty("--par", (-8 + p * -14).toFixed(2) + "%"); });
    addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  /* segment Prodej / Pronájem (homepage i výpis) */
  $$(".seg").forEach((seg) => {
    const tabs = $$("[role=tab]", seg), ink = $(".seg__ink", seg);
    const list = d.getElementById(tabs[0].getAttribute("aria-controls"));
    const moveInk = (t) => { if (!ink) return; ink.style.width = t.offsetWidth + "px"; ink.style.transform = `translateX(${t.offsetLeft}px)`; };
    const pick = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; });
      list.setAttribute("aria-labelledby", t.id);
      $$("[data-typ]", list).forEach((c) => { c.hidden = c.dataset.typ !== t.dataset.tab; });
      moveInk(t); if (focus) t.focus();
      list.scrollTo?.({ left: 0, behavior: calm ? "auto" : "smooth" });
      list.dispatchEvent(new Event("scroll"));
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => pick(t));
      t.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); pick(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true); } });
    });
    const init = tabs.find((t) => t.dataset.tab === qs.get("typ")) || tabs[0];
    pick(init); addEventListener("resize", () => moveInk(tabs.find((t) => t.getAttribute("aria-selected") === "true")));
    d.fonts?.ready.then(() => moveInk(tabs.find((t) => t.getAttribute("aria-selected") === "true")));
  });

  /* horizontální galerie */
  $$("[data-rail]").forEach((rail) => {
    const tr = $(".rail__track", rail), bar = $(".rail__bar i", rail), [prev, next] = $$(".rbtn", rail);
    const upd = () => { const max = tr.scrollWidth - tr.clientWidth; const vis = tr.clientWidth / tr.scrollWidth; bar.style.width = (vis * 100).toFixed(1) + "%"; bar.style.transform = `translateX(${max > 0 ? (tr.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`; prev.disabled = tr.scrollLeft < 4; next.disabled = tr.scrollLeft > max - 4; };
    [prev, next].forEach((b) => b.addEventListener("click", () => { const card = $(".lot:not([hidden])", tr); tr.scrollBy({ left: +b.dataset.dir * ((card?.offsetWidth || 300) + 24), behavior: calm ? "auto" : "smooth" }); }));
    tr.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  });

  /* služby: náhled fotky podle položky */
  const fig = $(".idx__fig"), figImg = $("[data-idx-img]");
  if (fig && figImg) $$(".idx__list a").forEach((a) => {
    const show = () => { const src = a.dataset.img; if (!src || figImg.getAttribute("src") === src) return; fig.classList.add("is-swap"); setTimeout(() => { figImg.src = src; figImg.onload = () => fig.classList.remove("is-swap"); }, calm ? 0 : 220); };
    a.addEventListener("mouseenter", show); a.addEventListener("focus", show);
  });

  /* magazín: rubriky jako filtry */
  $$(".filt").forEach((g) => {
    const bs = $$("button", g), list = d.querySelector(".mag");
    const pick = (b) => { bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); $$("[data-rub]", list).forEach((li) => { li.hidden = b.dataset.rub !== "vse" && li.dataset.rub !== b.dataset.rub; }); };
    bs.forEach((b) => b.addEventListener("click", () => pick(b)));
    const init = bs.find((b) => b.dataset.rub === qs.get("rubrika")); if (init) pick(init);
  });

  /* formulář: předvyplněné téma z ?tema= */
  const sel = $("#f-tema");
  if (sel) {
    const t = qs.get("tema"); if (t && [...sel.options].some((o) => o.value === t)) sel.value = t;
    $("#spoluprace")?.addEventListener("submit", (e) => { e.preventDefault(); $("#form-msg").textContent = "Děkujeme. V ukázce se formulář neodesílá; na ostrém webu se vám ozveme do jednoho pracovního dne."; });
  }

  /* detail: fotoprohlídka v hero s časovou osou */
  const dh = $(".dh");
  if (dh) {
    const imgs = $$(".dh__img img", dh), play = $(".dh__play", dh), mini = $(".dh__mini", dh), fill = $(".dh__track i", dh), now = $(".dh__now", dh);
    const total = imgs.length * 6; let t = 0, timer = null, idx = 0;
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const show = (i) => { imgs.forEach((im, k) => im.classList.toggle("is-on", k === i)); idx = i; };
    const stop = () => { clearInterval(timer); timer = null; dh.classList.remove("is-playing"); play.setAttribute("aria-label", "Spustit fotoprohlídku"); };
    const start = () => { if (t >= total) t = 0; dh.classList.add("is-playing"); play.setAttribute("aria-label", "Pozastavit fotoprohlídku"); timer = setInterval(() => { t += .25; const i = Math.min(imgs.length - 1, Math.floor(t / 6)); if (i !== idx) show(i); fill.style.width = (t / total * 100) + "%"; now.textContent = fmt(t); if (t >= total) { stop(); show(0); } }, 250); };
    [play, mini].forEach((b) => b?.addEventListener("click", () => (timer ? stop() : start())));
    $$(".dh__tools [aria-pressed]").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))));
    $(".dh__share")?.addEventListener("click", async () => { try { if (navigator.share) await navigator.share({ title: d.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); $(".dh__share").setAttribute("aria-label", "Odkaz zkopírován"); } } catch (_) {} });
    $(".dh__full")?.addEventListener("click", () => { d.fullscreenElement ? d.exitFullscreen() : dh.requestFullscreen?.(); });
  }

  /* detail: záložky se scrollspy a posuvnou linkou */
  const tabsNav = $(".tabs");
  if (tabsNav) {
    const as = $$("a", tabsNav), ink = $(".tabs__ink", tabsNav);
    const secs = as.map((a) => d.getElementById(a.hash.slice(1)));
    const mark = (a) => { as.forEach((x) => { x.classList.toggle("is-on", x === a); if (x === a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); }); ink.style.width = a.offsetWidth + "px"; ink.style.transform = `translateX(${a.offsetLeft}px)`; };
    const spy = () => { let cur = as[0]; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 200) cur = as[i]; }); if (!cur.classList.contains("is-on")) mark(cur); };
    addEventListener("scroll", () => requestAnimationFrame(spy), { passive: true }); addEventListener("resize", spy);
    d.fonts?.ready.then(() => mark($(".tabs a.is-on") || as[0])); mark(as[0]);
  }

  /* dialogy (galerie, půdorys, hypotéka, prohlídka) */
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => d.getElementById(b.dataset.open)?.showModal()));
  $$("dialog").forEach((dl) => { dl.addEventListener("click", (e) => { if (e.target === dl) dl.close(); }); $$(".dlg__x", dl).forEach((x) => x.addEventListener("click", () => dl.close())); });

  /* hypoteční kalkulačka */
  const hf = $("#hypo");
  if (hf) {
    const calc = () => { const P = +$("#h-cena").value - +$("#h-vlastni").value, r = +$("#h-urok").value / 100 / 12, n = +$("#h-roky").value * 12; const m = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; $("#hypo-out").textContent = (isFinite(m) && m > 0 ? Math.round(m).toLocaleString("cs-CZ") : "–") + " Kč / měsíc"; };
    hf.addEventListener("input", calc); calc();
  }
})();
