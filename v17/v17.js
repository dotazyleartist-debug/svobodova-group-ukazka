(() => {
  const $ = (s, r = document) => r.querySelector(s);
  // Přepínač písma náhledu: 1 Host Grotesk · 2 Albert Sans · 3 Overpass (URL ?pismo=n)
  const JM = { 1: "Host Grotesk", 2: "Albert Sans", 3: "Overpass" }, P = window.__PISMA, html = document.documentElement;
  const btn = $(".pis");
  const show = n => { $("b", btn).textContent = n; $("span", btn).textContent = JM[n]; btn.setAttribute("aria-label", `Písmo ${n} ze 3: ${JM[n]}. Přepnout na další`); };
  show(html.dataset.pismo);
  btn.addEventListener("click", () => {
    const n = String(html.dataset.pismo % 3 + 1);
    html.dataset.pismo = n; $("#pismo-css").href = `https://fonts.googleapis.com/css2?family=${P[n]}&display=swap`;
    const u = new URL(location.href); u.searchParams.set("pismo", n); history.replaceState(null, "", u);
    show(n);
  });

  // Průvodce „Co prodáváte“: dispozice jen u bytu, dům/pozemek/jiné = cena po prohlídce
  const w = $("[data-wiz]"); if (!w) return;
  const out = $(".c-v", w), note = $("[data-out-note]", w), only = $("[data-only]", w), lab = $("[data-out-lab]", w);
  const typ = () => $("input[name=typ]:checked", w).value;
  const upd = () => {
    const byt = typ() === "byt";
    only.hidden = !byt; note.hidden = byt;
    if (!byt) { out.textContent = "Cenu řeknu po prohlídce"; lab.textContent = "U tohoto typu nemovitosti"; }
    else { lab.textContent = "Orientačně, z ukázkových dat"; $(".c-m", w).dispatchEvent(new Event("input")); }
  };
  w.addEventListener("change", e => { if (e.target.name === "typ") upd(); });
  w.addEventListener("input", () => { if (typ() !== "byt") out.textContent = "Cenu řeknu po prohlídce"; });
})();
