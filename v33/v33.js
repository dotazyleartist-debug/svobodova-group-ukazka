/* SVOBODOVA. GROUP – v33: menu (klávesnice, dotyk, myš), záložky nabídky, rubriky magazínu, předvyplněné téma formuláře */
(() => {
  const nav = document.getElementById("nav");
  const burger = document.querySelector(".burger");
  const subs = [...document.querySelectorAll(".has-sub")];
  const mqDesk = window.matchMedia("(min-width: 1061px)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* --- v33-fix: lišta průhledná nad tmavým hero, po odjetí plná --- */
  const bar = document.getElementById("bar");
  const solid = () => bar.classList.toggle("is-solid", scrollY > 24);
  solid();
  addEventListener("scroll", solid, { passive: true });

  /* --- rozbalovací položky --- */
  const setSub = (li, open) => {
    li.classList.toggle("is-open", open);
    li.querySelector(".nav__top").setAttribute("aria-expanded", String(open));
  };
  const closeAll = (except) => subs.forEach((li) => li !== except && setSub(li, false));

  subs.forEach((li) => {
    const btn = li.querySelector(".nav__top");
    const links = () => [...li.querySelectorAll(".sub a")];
    btn.addEventListener("click", () => {
      const open = !li.classList.contains("is-open");
      closeAll(li);
      setSub(li, open);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        closeAll(li);
        setSub(li, true);
        links()[0]?.focus();
      }
    });
    li.addEventListener("keydown", (e) => {
      const ls = links();
      const i = ls.indexOf(document.activeElement);
      if (e.key === "Escape" && li.classList.contains("is-open")) {
        e.stopPropagation();
        setSub(li, false);
        btn.focus();
      } else if (i > -1 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        ls[(i + (e.key === "ArrowDown" ? 1 : -1) + ls.length) % ls.length].focus();
      }
    });
    li.addEventListener("focusout", (e) => {
      if (mqDesk.matches && !li.contains(e.relatedTarget)) setSub(li, false);
    });
    let t;
    li.addEventListener("mouseenter", () => {
      if (!mqDesk.matches || !fine.matches) return;
      clearTimeout(t);
      closeAll(li);
      setSub(li, true);
    });
    li.addEventListener("mouseleave", () => {
      if (!mqDesk.matches || !fine.matches) return;
      t = setTimeout(() => setSub(li, false), 180);
    });
  });

  document.addEventListener("click", (e) => {
    if (mqDesk.matches && !e.target.closest(".has-sub")) closeAll();
  });

  /* --- hamburger --- */
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu");
    document.body.classList.toggle("menu-open", open);
    if (!open) closeAll();
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("is-open")) { setMenu(false); burger.focus(); }
    else closeAll();
  });
  mqDesk.addEventListener("change", () => setMenu(false));
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a.dataset.typ && tabs.length && document.body.classList.contains("p-nemovitosti")) { e.preventDefault(); selectTab(a.dataset.typ); history.replaceState(null, "", "?typ=" + a.dataset.typ); }
    if (a.dataset.tema && form) setTema(a.dataset.tema, e);
    closeAll();
    if (nav.classList.contains("is-open")) setMenu(false);
  });

  /* --- Nemovitosti: Prodej / Pronájem (homepage i podstránka, ?typ=) --- */
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const panel = tabs.length ? document.getElementById(tabs[0].getAttribute("aria-controls")) : null;
  function selectTab(name) {
    if (!panel || !tabs.some((t) => t.dataset.tab === name)) return;
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) panel.setAttribute("aria-labelledby", t.id);
    });
    panel.querySelectorAll(".card").forEach((c) => (c.hidden = c.dataset.typ !== name));
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t.dataset.tab));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.focus();
      selectTab(n.dataset.tab);
    });
  });
  const qs = new URLSearchParams(location.search);
  if (qs.get("typ")) selectTab(qs.get("typ"));

  /* --- Magazín: rubriky jako filtry (?rubrika=) --- */
  const chips = [...document.querySelectorAll(".chips button")];
  const pickRub = (c) => {
    chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    document.querySelectorAll(".mag li").forEach((li) => {
      li.hidden = c.dataset.rub !== "vse" && li.dataset.rub !== c.dataset.rub;
    });
  };
  chips.forEach((c) => c.addEventListener("click", () => pickRub(c)));
  const qr = chips.find((c) => c.dataset.rub === qs.get("rubrika"));
  if (qr) pickRub(qr);

  /* --- SPOLUPRÁCE.: předvyplněné téma (?tema=odhad); bez formuláře odkaz vede na kontakt.html --- */
  const form = document.getElementById("spoluprace");
  const sel = document.getElementById("f-tema");
  function setTema(tema, e) {
    if (!sel || ![...sel.options].some((o) => o.value === tema)) return;
    sel.value = tema;
    if (e) {
      e.preventDefault();
      history.replaceState(null, "", "?tema=" + tema + "#spoluprace");
      form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      form.classList.add("is-hl");
      setTimeout(() => form.classList.remove("is-hl"), 1400);
      setTimeout(() => sel.focus({ preventScroll: true }), 400);
    }
  }
  if (form) {
    document.querySelectorAll("a[data-tema]").forEach((a) => {
      if (!nav.contains(a)) a.addEventListener("click", (e) => setTema(a.dataset.tema, e));
    });
    if (qs.get("tema")) setTema(qs.get("tema"));
  }

  /* --- Detail nemovitosti: kotvy se zvýrazněním, galerie, hypotéka --- */
  const dlinks = [...document.querySelectorAll(".dnav a")];
  if (dlinks.length && "IntersectionObserver" in window) {
    const map = new Map(dlinks.map((a) => [a.hash.slice(1), a]));
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      dlinks.forEach((a) => a.removeAttribute("aria-current"));
      map.get(en.target.id)?.setAttribute("aria-current", "true");
    }), { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
  document.querySelectorAll("[data-dlg]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.dlg)?.showModal()));
  document.querySelectorAll("dialog.dlg").forEach((d) => {
    d.querySelector(".dlg__x")?.addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  });
  document.querySelector("[data-oblibit]")?.addEventListener("click", (e) => {
    const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", on ? "Odebrat z oblíbených" : "Uložit do oblíbených");
  });
  document.querySelector("[data-sdilet]")?.addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); b.setAttribute("aria-label", "Odkaz zkopírován"); b.classList.add("is-done"); }
    } catch (_) { /* zrušeno uživatelem */ }
  });
  const hypo = document.getElementById("hypo");
  if (hypo) {
    const out = document.getElementById("hypo-out");
    const calc = () => {
      const cena = +hypo.cena.value || 0, vl = +hypo.vlastni.value || 0, r = (+hypo.urok.value || 0) / 1200, n = (+hypo.roky.value || 0) * 12;
      const uver = Math.max(cena - vl, 0);
      const spl = n ? (r ? uver * r / (1 - Math.pow(1 + r, -n)) : uver / n) : 0;
      out.textContent = Math.round(spl).toLocaleString("cs-CZ") + " Kč / měsíc";
    };
    hypo.addEventListener("input", calc);
    hypo.addEventListener("submit", (e) => e.preventDefault());
    calc();
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("form-msg").textContent =
      "Děkujeme. Toto je ukázka webu, zpráva se zatím nikam neodeslala. Volejte prosím +420 737 788 133.";
  });

  /* --- v33-top: odhalení při scrollu (jen s JS a bez reduced-motion) --- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && "IntersectionObserver" in window) {
    const sel = ".sec__head, .phead .wrap, .cards > li, .mag > li, .svc > li, .ide__list > li, .ide__in, .dev__full, .facts, .story, .gal, .dblock, .lok > *, .agents__in > *, .srv__i, .stats > li, .refs > li, .phil > li, .duo > article, .studio__in > *, .split > *, .kon > *";
    const els = [...document.querySelectorAll(sel)];
    const rio = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      rio.unobserve(en.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => {
      const sib = el.parentElement ? [...el.parentElement.children].filter((c) => els.includes(c)) : [];
      el.style.setProperty("--d", Math.min(sib.indexOf(el), 5) * 80 + "ms");
      el.classList.add("rv");
      rio.observe(el);
    });
    document.documentElement.classList.add("has-rv");
  }

  /* --- v33-top: fotoprohlídka v hero detailu (play, časová osa, celá obrazovka) --- */
  const tour = document.querySelector("[data-tour]");
  if (tour) {
    const slides = [...tour.querySelectorAll(".tour__s")];
    const play = tour.querySelector(".tour__play"), bar = tour.querySelector(".tour__bar i"), time = tour.querySelector(".tour__t");
    const per = 6000, total = slides.length * per, fmt = (ms) => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    let t0 = 0, acc = 0, raf = 0, on = false, cur = 0;
    time.textContent = "0:00 / " + fmt(total);
    const show = (i) => { if (i === cur) return; slides[cur].classList.remove("is-on"); slides[i].classList.add("is-on"); cur = i; };
    const tick = (now) => {
      const t = Math.max(0, Math.min(acc + now - t0, total)); /* rAF čas může předcházet t0 z kliku */
      bar.style.transform = "scaleX(" + t / total + ")";
      time.textContent = fmt(t) + " / " + fmt(total);
      show(Math.min(Math.floor(t / per), slides.length - 1));
      if (t >= total) { stop(); acc = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    const stop = () => { if (on) acc += performance.now() - t0; on = false; cancelAnimationFrame(raf); tour.classList.remove("is-playing"); play.setAttribute("aria-label", "Spustit fotoprohlídku"); play.setAttribute("aria-pressed", "false"); };
    play.addEventListener("click", () => {
      if (on) return stop();
      on = true; t0 = performance.now(); tour.classList.add("is-playing");
      play.setAttribute("aria-label", "Pozastavit fotoprohlídku"); play.setAttribute("aria-pressed", "true");
      raf = requestAnimationFrame(tick);
    });
    tour.querySelector("[data-fs]")?.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen(); else tour.requestFullscreen?.();
    });
  }
})();
