/* SVOBODOVA. GROUP – v33: menu (klávesnice, dotyk, myš), záložky nabídky, rubriky magazínu, předvyplněné téma formuláře */
(() => {
  const nav = document.getElementById("nav");
  const burger = document.querySelector(".burger");
  const subs = [...document.querySelectorAll(".has-sub")];
  const mqDesk = window.matchMedia("(min-width: 1061px)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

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
    if (a.dataset.tab) selectTab(a.dataset.tab);
    if (a.dataset.tema) setTema(a.dataset.tema, e, a);
    closeAll();
    if (nav.classList.contains("is-open")) setMenu(false);
  });

  /* --- 01 Nemovitosti: Prodej / Pronájem --- */
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const panel = document.getElementById("nem-list");
  function selectTab(name) {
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

  /* --- 04 Magazín: rubriky jako filtry --- */
  const chips = [...document.querySelectorAll(".chips button")];
  chips.forEach((c) =>
    c.addEventListener("click", () => {
      chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
      document.querySelectorAll(".mag li").forEach((li) => {
        li.hidden = c.dataset.rub !== "vse" && li.dataset.rub !== c.dataset.rub;
      });
    })
  );

  /* --- SPOLUPRÁCE.: předvyplněné téma (?tema=odhad) --- */
  const form = document.getElementById("spoluprace");
  const sel = document.getElementById("f-tema");
  function setTema(tema, e, a) {
    if (![...sel.options].some((o) => o.value === tema)) return;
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
  document.querySelectorAll("a[data-tema]").forEach((a) => {
    if (!nav.contains(a)) a.addEventListener("click", (e) => setTema(a.dataset.tema, e, a));
  });
  const q = new URLSearchParams(location.search).get("tema");
  if (q) setTema(q);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("form-msg").textContent =
      "Děkujeme. Toto je ukázka webu, zpráva se zatím nikam neodeslala. Volejte prosím +420 737 788 133.";
  });
})();
