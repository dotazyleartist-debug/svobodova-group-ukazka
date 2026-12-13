(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Filtr nabídky: Vše / Byty / Domy / Pozemky, prázdný stav s nabídkou hlídání
  const cards = $$(".pc"), empty = $(".lst__empty");
  $$(".flt button").forEach(b => b.addEventListener("click", () => {
    $$(".flt button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    const f = b.dataset.f; let n = 0;
    cards.forEach((c, i) => {
      const on = f === "vse" || c.dataset.typ === f; c.hidden = !on;
      if (on && !rm) { c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: n * 50, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }); }
      if (on) n++;
    });
    empty.hidden = n > 0;
  }));

  // Uložit nemovitost (ukázka, bez ukládání)
  $$(".pc__save").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true")));

  // Ocenění: dispozice jen u bytu, dům/pozemek/jiné = cena po prohlídce (logika z v17/v18)
  const w = $("[data-wiz]");
  if (w) {
    const out = $(".c-v", w), note = $("[data-out-note]", w), only = $("[data-only]", w), lab = $("[data-out-lab]", w);
    const typ = () => $("input[name=typ]:checked", w).value;
    const blink = () => { if (rm) return; out.classList.add("is-up"); requestAnimationFrame(() => requestAnimationFrame(() => out.classList.remove("is-up"))); };
    const upd = () => {
      const byt = typ() === "byt";
      only.hidden = !byt; note.hidden = byt; w.classList.toggle("is-txt", !byt);
      if (!byt) { out.textContent = "Cenu řekneme po prohlídce"; lab.textContent = "U tohoto typu nemovitosti"; }
      else { lab.textContent = "Orientačně, z ukázkových dat"; $(".c-m", w).dispatchEvent(new Event("input")); }
    };
    w.addEventListener("change", e => { if (e.target.name === "typ") upd(); blink(); });
    w.addEventListener("input", () => { if (typ() !== "byt") out.textContent = "Cenu řekneme po prohlídce"; blink(); });
  }

  // Čtvrti: odkaz nastaví obvod v ocenění
  $$("[data-obvod]").forEach(a => a.addEventListener("click", () => {
    const s = $("#w-o"), o = [...s.options].find(x => x.text === a.dataset.obvod);
    if (o) { s.value = o.value; s.dispatchEvent(new Event("input", { bubbles: true })); }
  }));

  // Tisk Standardu D1–D7
  $$("[data-tisk]").forEach(b => b.addEventListener("click", () => print()));
})();
