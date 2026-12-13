(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const out3 = t => 1 - Math.pow(1 - t, 3);
  // Plynulé přičítání čísla (při reduced-motion rovnou výsledek)
  const tween = (from, to, ms, step, done) => {
    if (rm || from === to) { step(to); done && done(); return () => {}; }
    let raf, t0;
    const f = t => { t0 ??= t; const p = Math.min(1, (t - t0) / ms); step(from + (to - from) * out3(p)); if (p < 1) raf = requestAnimationFrame(f); else done && done(); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
  };

  // Filtr nabídky: Vše / Byty / Domy / Pozemky, plynulý počet výsledků, prázdný stav s nabídkou hlídání
  const cards = $$(".pc"), empty = $(".lst__empty"), nEl = $("[data-n]"), nW = $("[data-nw]"), nV = $("[data-nv]");
  const slovo = n => n === 1 ? "nabídka" : n >= 2 && n <= 4 ? "nabídky" : "nabídek";
  let shown = cards.length, stopN = () => {};
  $$(".flt button").forEach(b => b.addEventListener("click", () => {
    $$(".flt button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    const f = b.dataset.f; let n = 0;
    cards.forEach(c => {
      const on = f === "vse" || c.dataset.typ === f; c.hidden = !on;
      if (on && !rm) c.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n * 60, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
      if (on) n++;
    });
    empty.hidden = n > 0;
    if (n === 0 && !rm) empty.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    stopN(); const from = shown; shown = n; nW.textContent = slovo(n); nV.textContent = n === 1 ? "Zobrazena" : n >= 2 && n <= 4 ? "Zobrazeny" : "Zobrazeno";
    stopN = tween(from, n, 320, v => { nEl.textContent = Math.round(v); });
  }));

  // Uložit nemovitost (ukázka, bez ukládání)
  $$(".pc__save").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true")));

  // Ocenění: dispozice jen u bytu, dům/pozemek/jiné = cena po prohlídce (logika z v17/v18)
  const w = $("[data-wiz]");
  if (w) {
    const out = $(".c-v", w), note = $("[data-out-note]", w), only = $("[data-only]", w), lab = $("[data-out-lab]", w);
    const cmp = $("[data-cmp]", w), cmpL = $("[data-cmp-l]", w), cmpAvg = $("[data-cmp-avg]", w), obv = $("#w-o", w), disp = $("#w-d", w), plo = $("#w-m", w);
    const typ = () => $("input[name=typ]:checked", w).value;
    const kc = n => Math.round(n).toLocaleString("cs-CZ") + " Kč";
    const mil = n => n.toLocaleString("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // DEMO: tři srovnatelné prodeje z obvodu (ulice skutečné, čísla vymyšlená)
    const ULICE = { "Moravská Ostrava": ["Českobratrská", "Nádražní", "Sokolská třída"], "Poruba": ["Hlavní třída", "Opavská", "Dělnická"], "Zábřeh": ["Jubilejní", "Výškovická", "Dr. Martínka"],
      "Výškovice": ["Lumírova", "Proskovická", "Jugoslávská"], "Hrabůvka": ["Horní", "Dr. Šavrdy", "Mjr. Nováka"], "Vítkovice": ["Mírové náměstí", "Ruská", "Výstavní"] };
    const VAR = [[.92, 1.03, "10/2026"], [1.04, .97, "08/2026"], [1.11, 1.01, "06/2026"]];
    const comps = () => {
      const byt = typ() === "byt"; cmp.hidden = !byt; if (!byt) return;
      const base = +obv.value, m = Math.max(15, Math.min(250, +plo.value || 0)), u = ULICE[obv.selectedOptions[0].text] || ULICE.Poruba;
      cmpAvg.textContent = kc(base) + "/m²";
      cmpL.innerHTML = VAR.map(([a, k, d], i) => {
        const pl = Math.round(m * a), kpm = Math.round(base * k / 100) * 100, cena = Math.round(pl * kpm / 10000) / 100;
        return `<li><span>${u[i]}, ${disp.value}, ${pl} m²</span><b>${kc(kpm)}/m²</b><span>prodáno ${d} za ${mil(cena)} mil. Kč</span></li>`;
      }).join("");
    };
    // Výsledek se přičítá od předchozí hodnoty (web.js zapíše cílový text, tady ho jen rozpohybujeme)
    const parse = t => (t.match(/\d+,\d+/g) || []).map(x => +x.replace(",", "."));
    let last = [0, 0], stopV = () => {}, lastW = "";
    const fmt = ([a, b]) => mil(a) + " – " + mil(b) + " mil. Kč";
    const roll = to => { stopV(); const from = last.slice(); last = to;
      stopV = tween(0, 1, 560, p => { if (typ() !== "byt") return stopV(); lastW = out.textContent = fmt([from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * p]); }); };
    let seen = rm;
    new MutationObserver(() => { if (out.textContent === lastW) return; const v = parse(out.textContent); if (v.length !== 2) { stopV(); return; } if (!seen) { last = v; return; } if (v[0] !== last[0] || v[1] !== last[1]) roll(v); })
      .observe(out, { childList: true, characterData: true, subtree: true });
    // Poprvé se číslo načte od nuly, až panel vjede do obrazu
    if (!rm) new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); seen = true; const v = parse(out.textContent); if (v.length === 2) { last = [0, 0]; roll(v); } }, { threshold: .4 }).observe(out);
    else last = parse(out.textContent);
    const upd = () => {
      const byt = typ() === "byt";
      only.hidden = !byt; note.hidden = byt; w.classList.toggle("is-txt", !byt);
      if (!byt) { stopV(); out.textContent = "Cenu řekneme po prohlídce"; lab.textContent = "U tohoto typu nemovitosti"; last = [0, 0]; }
      else { lab.textContent = "Orientačně, z ukázkových dat"; $(".c-m", w).dispatchEvent(new Event("input")); }
      comps();
    };
    w.addEventListener("change", e => { if (e.target.name === "typ") upd(); else comps(); });
    w.addEventListener("input", () => { if (typ() !== "byt") out.textContent = "Cenu řekneme po prohlídce"; comps(); });
    comps();
  }

  // Čtvrti: odkaz nastaví obvod v ocenění
  $$("[data-obvod]").forEach(a => a.addEventListener("click", () => {
    const s = $("#w-o"), o = [...s.options].find(x => x.text === a.dataset.obvod);
    if (o) { s.value = o.value; s.dispatchEvent(new Event("input", { bubbles: true })); }
  }));

  // Slezská Ostrava: odkaz přepne ocenění na dům
  $$("[data-typ-set]").forEach(a => a.addEventListener("click", () => {
    const r = $(`[data-wiz] input[name=typ][value=${a.dataset.typSet}]`); if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
  }));

  // Tisk Standardu D1–D7
  $$("[data-tisk]").forEach(b => b.addEventListener("click", () => print()));

  // Vynořování při scrollu: skupina vjede do obrazu, její děti se postupně zprůhlední a posunou o 20 px.
  // Při reduced-motion se nic neschovává.
  if (!rm && "IntersectionObserver" in window) {
    const groups = $$(".lst .w, .lst__grid, .val__in, .sl .w, .steps, .std .w, .std__l, .fee, .ag__grid, .ag__f, .nb .w, .nb__grid, .fq__grid, .ft__grid");
    groups.forEach(g => { g.setAttribute("data-rv", ""); [...g.children].forEach((c, i) => c.style.setProperty("--i", Math.min(i, 7))); });
    document.documentElement.classList.add("rv-on");
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    groups.forEach(g => io.observe(g));
  }
})();
