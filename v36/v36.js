// v36 SOUHRA / S²: navigace, katalog s filtrem, rubriky, formulář s tématem, detail nemovitosti.
(() => {
  "use strict";
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  d.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);

  /* ── navigace: rozbalovací menu (klávesnice, myš, dotyk) + hamburger ── */
  const nav = $("#nav"), burger = $(".burger");
  const items = $$(".has-sub");
  const close = (it, focus) => { it.classList.remove("is-open"); const b = $(".nav__top", it); b.setAttribute("aria-expanded", "false"); if (focus) b.focus(); };
  const open = (it) => { items.forEach((o) => o !== it && close(o)); it.classList.add("is-open"); $(".nav__top", it).setAttribute("aria-expanded", "true"); };
  items.forEach((it) => {
    const btn = $(".nav__top", it), links = $$(".sub a", it);
    btn.addEventListener("click", () => (it.classList.contains("is-open") ? close(it) : open(it)));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); open(it); links[0]?.focus(); } });
    it.addEventListener("keydown", (e) => {
      const i = links.indexOf(d.activeElement);
      if (e.key === "Escape") { close(it, true); }
      else if (e.key === "ArrowDown" && i > -1) { e.preventDefault(); links[(i + 1) % links.length].focus(); }
      else if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); i === 0 ? btn.focus() : links[i - 1].focus(); }
    });
    it.addEventListener("focusout", (e) => { if (!it.contains(e.relatedTarget) && matchMedia("(min-width: 1181px)").matches) close(it); });
    it.addEventListener("mouseenter", () => matchMedia("(hover: hover) and (min-width: 1181px)").matches && open(it));
    it.addEventListener("mouseleave", () => matchMedia("(hover: hover) and (min-width: 1181px)").matches && close(it));
  });
  d.addEventListener("click", (e) => { if (!e.target.closest(".has-sub")) items.forEach((it) => matchMedia("(min-width: 1181px)").matches && close(it)); });
  const setMenu = (on) => { nav.classList.toggle("is-open", on); burger.setAttribute("aria-expanded", String(on)); burger.setAttribute("aria-label", on ? "Zavřít menu" : "Otevřít menu"); d.body.style.overflow = on ? "hidden" : ""; };
  burger?.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  d.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  matchMedia("(min-width: 1181px)").addEventListener("change", () => setMenu(false));

  /* ── odhalení při scrollu ── */
  const rv = $$(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add("is-in"));

  /* ── katalog: rychlý filtr (typ + dispozice), stav v URL ── */
  const flt = $("[data-filter]"), lots = $$("[data-lots] .lot");
  if (flt && lots.length) {
    const apply = (push) => {
      const typ = flt.typ.value, dis = flt.dis.value;
      let n = 0;
      lots.forEach((l) => { const ok = (!typ || l.dataset.typ === typ) && (!dis || +l.dataset.dis >= +dis); l.hidden = !ok; if (ok) n++; });
      $("[data-count]", flt).textContent = n;
      let empty = $(".lots__empty");
      if (!n && !empty) { empty = d.createElement("p"); empty.className = "lots__empty"; empty.textContent = "Pro tuto kombinaci teď nic nemáme. Napište nám, co hledáte, ozveme se, jakmile se objeví."; $("[data-lots]").after(empty); }
      if (n && empty) empty.remove();
      if (push && d.body.classList.contains("p-nemovitosti")) { const u = new URL(location); typ ? u.searchParams.set("typ", typ) : u.searchParams.delete("typ"); dis ? u.searchParams.set("dis", dis) : u.searchParams.delete("dis"); history.replaceState(null, "", u); }
    };
    flt.addEventListener("submit", (e) => e.preventDefault());
    flt.addEventListener("change", () => apply(true));
    ["typ", "dis"].forEach((k) => { const v = params.get(k); const r = v && $(`input[name="${k}"][value="${v}"]`, flt); if (r) r.checked = true; });
    apply(false);
  }

  /* ── magazín: rubriky jako filtry ── */
  const chips = $("[data-rubriky]"), arts = $$("[data-mag] > li");
  if (chips && arts.length) {
    const set = (rub) => {
      $$("button", chips).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.rub === rub)));
      arts.forEach((a) => (a.hidden = !!rub && a.dataset.rub !== rub));
    };
    chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; set(b.dataset.rub); if (d.body.classList.contains("p-magazin")) { const u = new URL(location); b.dataset.rub ? u.searchParams.set("rubrika", b.dataset.rub) : u.searchParams.delete("rubrika"); history.replaceState(null, "", u); } });
    const r = params.get("rubrika"); if (r && $(`button[data-rub="${r}"]`, chips)) set(r);
  }

  /* ── formulář: předvyplněné téma z ?tema= ── */
  const form = $("#spoluprace");
  if (form) {
    const t = params.get("tema"), sel = $("#f-tema");
    if (t && sel && [...sel.options].some((o) => o.value === t)) sel.value = t;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = $$("[required]", form).filter((f) => !f.value.trim());
      $$("[required]", form).forEach((f) => { f.classList.toggle("is-bad", bad.includes(f)); f.setAttribute("aria-invalid", String(bad.includes(f))); });
      $("#form-msg").textContent = bad.length ? "Vyplňte prosím jméno a kontakt." : "Děkujeme. V ukázce se nic neodesílá, na ostrém webu se ozveme do jednoho pracovního dne.";
      bad[0]?.focus();
    });
  }

  /* ── detail: záložky se scrollspy ── */
  const tabs = $(".tabs");
  if (tabs) {
    const links = $$("a", tabs), secs = links.map((a) => $(a.hash)).filter(Boolean);
    const mark = (id) => links.forEach((a) => { const on = a.hash === "#" + id; a.classList.toggle("is-on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); if (on && tabs.scrollWidth > tabs.clientWidth) a.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" }); });
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) mark(v.target.id); }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach((s) => io.observe(s));
  }

  /* ── detail: fotoprohlídka (skutečné přehrávání snímků s časovou osou) ── */
  const show = $(".dh__media");
  if (show) {
    const slides = $$(".dh__slide", show), play = $$("[data-play]"), now = $(".dh__now"), bar = $(".dh__track i"), cap = $(".dh__cap");
    const PER = 6000, TOTAL = slides.length * PER;
    let t = 0, idx = 0, timer = null, last = 0;
    const fmt = (ms) => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    const go = (i) => { idx = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("is-on", k === idx)); if (cap) cap.textContent = slides[idx].dataset.cap || ""; };
    const draw = () => { now.textContent = fmt(t); bar.style.transform = `scaleX(${t / TOTAL})`; };
    const tick = (ts) => { if (!last) last = ts; t += ts - last; last = ts; if (t >= TOTAL) { t = 0; } const i = Math.floor(t / PER); if (i !== idx) go(i); draw(); timer = requestAnimationFrame(tick); };
    const setPlay = (on) => {
      show.classList.toggle("is-playing", on);
      play.forEach((b) => { b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Pozastavit fotoprohlídku" : "Přehrát fotoprohlídku"); });
      if (on) { last = 0; timer = requestAnimationFrame(tick); } else cancelAnimationFrame(timer);
    };
    play.forEach((b) => b.addEventListener("click", () => setPlay(!show.classList.contains("is-playing"))));
    $(".dh__prev")?.addEventListener("click", () => { go(idx - 1); t = idx * PER; draw(); });
    $(".dh__next")?.addEventListener("click", () => { go(idx + 1); t = idx * PER; draw(); });
    $(".dh__full")?.addEventListener("click", () => { if (d.fullscreenElement) d.exitFullscreen(); else show.requestFullscreen?.().catch(() => {}); });
    $(".dh__fav")?.addEventListener("click", (e) => { const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Odebrat z oblíbených" : "Uložit do oblíbených"); });
    $(".dh__share")?.addEventListener("click", async (e) => {
      const b = e.currentTarget;
      try { if (navigator.share) await navigator.share({ title: d.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); b.dataset.tip = "Odkaz zkopírován"; setTimeout(() => delete b.dataset.tip, 2000); } } catch { /* zrušeno */ }
    });
    $(".dh__total").textContent = fmt(TOTAL);
    go(0); draw();
  }

  /* ── dialogy (galerie, půdorys); půdorys v dialogu je kopie výkresu ── */
  const slot = $("[data-plan-copy]"), src = $(".fp .plan");
  if (slot && src) { const c = src.cloneNode(true); c.removeAttribute("aria-labelledby"); c.setAttribute("aria-label", "Půdorys bytu 2+kk, zvětšený"); $$("[id]", c).forEach((e) => e.removeAttribute("id")); $$("[tabindex]", c).forEach((e) => e.removeAttribute("tabindex")); slot.append(c); }
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => { const dl = d.getElementById(b.dataset.open); dl?.showModal(); const i = b.dataset.index; if (i != null) dl.querySelectorAll("img")[+i]?.scrollIntoView({ block: "nearest", inline: "start" }); }));
  $$("dialog").forEach((dl) => {
    $(".dlg__x", dl)?.addEventListener("click", () => dl.close());
    dl.addEventListener("click", (e) => { if (e.target === dl) dl.close(); });
  });

  /* ── půdorys: místnosti ↔ seznam ploch ── */
  const plan = $(".fp");
  if (plan) {
    const rooms = $$("[data-room]", plan);
    const hl = (id) => rooms.forEach((r) => r.classList.toggle("is-hl", r.dataset.room === id));
    rooms.forEach((r) => { ["mouseenter", "focus"].forEach((ev) => r.addEventListener(ev, () => hl(r.dataset.room))); ["mouseleave", "blur"].forEach((ev) => r.addEventListener(ev, () => hl(""))); });
  }

  /* ── hypoteční kalkulačka ── */
  const hypo = $("#hypo");
  if (hypo) {
    const out = $("#hypo-out"), uv = $("#hypo-uver");
    const calc = () => {
      const P = Math.max(0, +$("#h-cena").value - +$("#h-vlastni").value), r = +$("#h-urok").value / 100 / 12, n = +$("#h-roky").value * 12;
      const m = n ? (r ? (P * r) / (1 - Math.pow(1 + r, -n)) : P / n) : 0;
      out.textContent = Math.round(m).toLocaleString("cs-CZ") + " Kč";
      if (uv) uv.textContent = Math.round(P).toLocaleString("cs-CZ") + " Kč";
    };
    hypo.addEventListener("input", calc); calc();
  }
})();
