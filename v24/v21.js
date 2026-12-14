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
  const sayN = $("[data-say-n]");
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
    // čtečka dostane jen výsledný počet, ne mezihodnoty počítadla
    stopN = tween(from, n, 320, v => { nEl.textContent = Math.round(v); }, () => { if (sayN) sayN.textContent = `${nV.textContent} ${n} ${slovo(n)}`; });
  }));

  // Uložit nemovitost (ukázka, bez ukládání)
  $$(".pc__save").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true")));

  // Plocha mimo 15–250 m²: web.js by ji tiše ořízl, tady místo ceny ukážeme chybu (běží po výpočtu web.js)
  const okM = m => { const v = +m.value; return m.value !== "" && v >= 15 && v <= 250; };
  $$("[data-calc]").forEach(f => {
    const m = $(".c-m", f), v = $(".c-v", f); if (!m || !v) return;
    // jen pro byt: u domu, pozemku a jiného je plocha volná (cena po prohlídce)
    const isByt = () => { const t = $("input[name=typ]:checked", f); return !t || t.value === "byt"; };
    const chk = () => {
      const bad = isByt() && !okM(m);
      if (bad) m.setAttribute("aria-invalid", "true"); else m.removeAttribute("aria-invalid");
      v.classList.toggle("is-err", bad && !f.classList.contains("is-txt"));
      if (bad && !f.classList.contains("is-txt")) v.textContent = "Zadejte prosím plochu 15–250 m²";
    };
    f.addEventListener("change", e => { if (e.target.name === "typ") { if (isByt()) { m.min = 15; m.max = 250; } else { m.removeAttribute("min"); m.removeAttribute("max"); } chk(); } });
    m.addEventListener("input", chk); chk();
  });

  // Ocenění: dispozice jen u bytu, dům/pozemek/jiné = cena po prohlídce (logika z v17/v18)
  const w = $("[data-wiz]");
  if (w) {
    const out = $(".c-v", w), note = $("[data-out-note]", w), only = $("[data-only]", w), lab = $("[data-out-lab]", w);
    const band = $("[data-rg-band]", w), pin = $("[data-rg-pin]", w), dots = $("[data-rg-dots]", w), lo = $("[data-rg-lo]", w), hi = $("[data-rg-hi]", w);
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
      if (!okM(plo)) { cmp.hidden = true; return; }
      const base = +obv.value, m = +plo.value, u = ULICE[obv.selectedOptions[0].text] || ULICE.Poruba;
      cmpAvg.textContent = kc(base) + " za m²";
      cmpL.innerHTML = VAR.map(([a, k, d], i) => {
        const pl = Math.round(m * a), kpm = Math.round(base * k / 100) * 100, cena = Math.round(pl * kpm / 10000) / 100;
        return `<li><i>${i + 1}</i><span>${u[i]}, ${disp.value}, ${pl} m²<small>prodáno ${d} za ${mil(cena)} mil. Kč</small></span><b>${kc(kpm)}/m²</b></li>`;
      }).join("");
      // pruh: osa ±12 % kolem průměru čtvrti, zelené pásmo = odhad ±7 %, značka = střed, body = prodeje
      const pos = k => ((k - .88) / .24 * 100).toFixed(2) + "%";
      band.style.left = pos(.93); band.style.width = (14 / 24 * 100).toFixed(2) + "%"; pin.style.left = pos(1);
      dots.innerHTML = VAR.map(([, k], i) => `<span class="rg__dot" style="left:${pos(Math.round(base * k / 100) * 100 / base)}">${i + 1}</span>`).join("");
      lo.textContent = kc(Math.round(base * .88 / 100) * 100); hi.textContent = kc(Math.round(base * 1.12 / 100) * 100);
    };
    // Výsledek se přičítá od předchozí hodnoty (web.js zapíše cílový text, tady ho jen rozpohybujeme)
    const parse = t => (t.match(/\d+,\d+/g) || []).map(x => +x.replace(",", "."));
    let last = [0, 0], cur = [0, 0], stopV = () => {}, lastW = "";
    const fmt = ([a, b]) => mil(a) + " – " + mil(b) + " mil. Kč";
    // rozjíždí se od právě zobrazené hodnoty (při rychlém psaní číslo neuskočí zpět)
    const roll = to => { stopV(); const from = cur.slice(); last = to;
      stopV = tween(0, 1, 560, p => { if (typ() !== "byt") return stopV(); cur = [from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * p]; lastW = out.textContent = fmt(cur); }); };
    // čtečka: jedno hlášení s výslednou hodnotou, až se psaní uklidní
    const sayV = $("[data-say-v]", w); let tSay;
    const say = t => { clearTimeout(tSay); tSay = setTimeout(() => { if (sayV) sayV.textContent = t; }, 700); };
    let seen = rm;
    new MutationObserver(() => { if (out.textContent === lastW) return; const v = parse(out.textContent); if (v.length !== 2) { stopV(); say(out.textContent); return; } say(fmt(v)); if (!seen) { last = cur = v; return; } if (v[0] !== last[0] || v[1] !== last[1]) roll(v); })
      .observe(out, { childList: true, characterData: true, subtree: true });
    // Poprvé se číslo načte od nuly, až panel vjede do obrazu
    if (!rm) new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); seen = true; const v = parse(out.textContent); if (v.length === 2) { last = cur = [0, 0]; roll(v); } }, { threshold: .4 }).observe(out);
    else last = cur = parse(out.textContent);
    const upd = () => {
      const byt = typ() === "byt";
      only.hidden = !byt; note.hidden = byt; w.classList.toggle("is-txt", !byt);
      if (!byt) { stopV(); out.textContent = "Cenu řekneme po prohlídce"; lab.textContent = "U tohoto typu nemovitosti"; last = cur = [0, 0]; }
      else { lab.textContent = "Orientačně, z ukázkových dat"; $(".c-m", w).dispatchEvent(new Event("input")); }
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

  // CTA na ocenění (hlavička, hero, dock, .sell, čtvrti): posun na panel #cena a fokus prvního pole; modální dialog se nepoužívá
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-ocenit], a[href="#cena"]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const menu = $("#menu"), pn = $("#cena"); if (!pn) return;
    if (menu && menu.open) menu.close();
    if (a.hasAttribute("data-ocenit")) { e.preventDefault(); e.stopPropagation(); history.replaceState(null, "", "#cena"); pn.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" }); }
    setTimeout(() => { const f = $("[data-wiz] input[name=typ]:checked") || $("#w-o"); if (f) f.focus({ preventScroll: true }); }, 60);
  }, true);

  // Tisk Standardu D1–D7
  $$("[data-tisk]").forEach(b => b.addEventListener("click", () => print()));

  // Vynořování při scrollu: skupina vjede do obrazu, její děti se postupně zprůhlední a posunou o 20 px.
  // Při reduced-motion se nic neschovává.
  if (!rm && "IntersectionObserver" in window) {
    // jen čtyři skupiny, kde postupné pořadí něco říká (kroky, provize, závazky, čtvrti); podpisový pohyb je počítadlo ceny
    const groups = $$(".tl, .fv__ax, .std__g, .nb__grid");
    groups.forEach(g => { g.setAttribute("data-rv", ""); [...g.children].forEach((c, i) => c.style.setProperty("--i", Math.min(i, 7))); });
    document.documentElement.classList.add("rv-on");
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    groups.forEach(g => io.observe(g));
  }
})();
