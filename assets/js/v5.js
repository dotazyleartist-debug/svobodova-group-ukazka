// SVOBODOVA. GROUP – v5 (Le Artist). Data nabídky i ceny za m² jsou DEMO; na ostrém webu je dodá Urbio.
document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- DEMO data ---------- */
const LOK = { "ostrava-centrum": "Ostrava – centrum", poruba: "Ostrava – Poruba", zabreh: "Ostrava – Zábřeh a Hrabůvka", "ostrava-jih": "Ostrava – ostatní části", frydek: "Frýdek-Místek", havirov: "Havířov a Karviná", opava: "Opava", okoli: "Obce v okolí Ostravy", beskydy: "Beskydy" };
const L = [
  { id: 1, typ: "byt", rezim: "prodej", img: "byt-centrum", title: "Byt 3+kk v cihlovém domě", lok: "ostrava-centrum", price: 5990000, m2: 92, disp: "3+kk", extra: "Vysoké stropy, sklep", stav: "Po rekonstrukci", text: "Světlý byt v cihlovém činžovním domě z počátku 20. století, nové rozvody, původní dřevěná okna po renovaci. Pár minut od centra." },
  { id: 2, typ: "byt", rezim: "prodej", img: "byt-poruba", title: "Byt 3+1 po rekonstrukci", lok: "poruba", price: 3790000, m2: 68, disp: "3+1", extra: "Balkon, sklep", stav: "Po rekonstrukci", text: "Byt v revitalizovaném panelovém domě, nová koupelna a podlahy. Klidná strana do zeleně, školy a obchody u domu." },
  { id: 3, typ: "byt", rezim: "prodej", img: "novostavba", title: "Byt 2+kk v novostavbě", lok: "zabreh", price: 4390000, m2: 56, disp: "2+kk", extra: "Lodžie, parkovací stání", stav: "Novostavba", text: "Nový byt v pětipodlažním domě, podlahové topení a lodžie orientovaná na západ." },
  { id: 4, typ: "dum", rezim: "prodej", img: "dum-rodinny", title: "Rodinný dům 5+kk", lok: "okoli", price: 8900000, m2: 148, disp: "5+kk", extra: "Pozemek 1 120 m²", stav: "Novostavba", text: "Nízkoenergetický dům s dřevěným obkladem, tepelným čerpadlem a velkým prosklením do zahrady." },
  { id: 5, typ: "dum", rezim: "prodej", img: "radovka", title: "Řadový dům 4+kk", lok: "opava", price: 6850000, m2: 118, disp: "4+kk", extra: "Zahrádka, 2 parkovací stání", stav: "Novostavba", text: "Koncový dům z řadové zástavby v klidné části Opavy, podlahové topení a předzahrádka." },
  { id: 6, typ: "dum", rezim: "prodej", img: "dum-frydek", title: "Dům 4+1 se zahradou", lok: "frydek", price: 7450000, m2: 136, disp: "4+1", extra: "Pozemek 780 m², garáž", stav: "Po rekonstrukci", text: "Cihlový dům s novou střechou a okny, vzrostlou zahradou a výhledem na Beskydy." },
  { id: 7, typ: "vila", rezim: "prodej", img: "vila-hulvaky", title: "Městská vila, Hulváky", lok: "ostrava-jih", price: 14900000, m2: 210, disp: "5+kk", extra: "Zahrada, dvojgaráž", stav: "Po rekonstrukci", text: "Funkcionalistická vila z 30. let po citlivé rekonstrukci, původní okna a soukromá zahrada." },
  { id: 8, typ: "chalupa", rezim: "prodej", img: "chalupa-beskydy", title: "Chalupa v Beskydech", lok: "beskydy", price: 5950000, m2: 126, disp: "4+1", extra: "Pozemek 2 300 m²", stav: "Po rekonstrukci", text: "Chalupa s novou střechou a výhledem na hřebeny. Celoroční přístup, vhodná i k rekreaci." },
  { id: 9, typ: "byt", rezim: "pronajem", img: "novostavba", title: "Pronájem bytu 2+kk", lok: "zabreh", price: 19500, m2: 58, disp: "2+kk", extra: "Lodžie, parkování", stav: "Novostavba", text: "Kompletně vybavená kuchyň, podlahové topení a lodžie na západ." },
  { id: 10, typ: "byt", rezim: "pronajem", img: "interier-byt", title: "Pronájem bytu 3+1", lok: "ostrava-centrum", price: 21000, m2: 82, disp: "3+1", extra: "Sklep, vybavená kuchyň", stav: "Po rekonstrukci", text: "Světlý byt v činžovním domě u centra, nové rozvody a koupelna." },
  { id: 11, typ: "dum", rezim: "pronajem", img: "dum-frydek", title: "Pronájem domu 4+1", lok: "frydek", price: 29000, m2: 136, disp: "4+1", extra: "Zahrada, garáž", stav: "Po rekonstrukci", text: "Rodinný dům se zahradou, 10 minut do centra Frýdku-Místku." },
  { id: 12, typ: "dum", rezim: "pronajem", img: "dum-rodinny", title: "Pronájem domu 4+kk", lok: "okoli", price: 34000, m2: 140, disp: "4+kk", extra: "Zahrada, garáž", stav: "Novostavba", text: "Nízkoenergetický dům na okraji obce, 15 minut do centra Ostravy." },
];
const TYP = { byt: "Byt", dum: "Dům", vila: "Vila", chalupa: "Chalupa" };
const PM2 = { "ostrava-centrum": 62000, poruba: 52000, zabreh: 50000, "ostrava-jih": 42000, frydek: 48000, havirov: 33000, opava: 47000, okoli: 40000 };
const STAV = { puvodni: 0.88, rekon: 1.05, novo: 1.15 };
const TKOEF = { byt: 1, dum: 0.9, vila: 1.25, chalupa: 0.75 };
const CENY = {
  prodej: [["", "od"], [3e6, "3 mil."], [5e6, "5 mil."], [8e6, "8 mil."], [15e6, "15 mil."], [25e6, "25 mil."]],
  pronajem: [["", "od"], [15000, "15 tis."], [25000, "25 tis."], [40000, "40 tis."], [60000, "60 tis."]],
};

const kc = (n) => Math.round(n).toLocaleString("cs-CZ") + " Kč";
const mil = (n) => (n / 1e6).toLocaleString("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const priceTxt = (o) => (o.rezim === "pronajem" ? kc(o.price) + " / měsíc" : kc(o.price));
const plural = (n, a, b, c) => (n === 1 ? a : n >= 2 && n <= 4 ? b : c);

/* ---------- Hero video ---------- */
(() => {
  const v = $(".hero-video"), btn = $(".hero-pause");
  if (!v) return;
  const rm = matchMedia("(prefers-reduced-motion: reduce)"), mob = matchMedia("(max-width:760px)");
  let cur = "";
  const load = () => {
    if (rm.matches) { v.pause(); v.removeAttribute("data-on"); v.innerHTML = ""; v.load(); cur = ""; btn.hidden = true; return; }
    const base = mob.matches ? v.dataset.m : v.dataset.d;
    if (base === cur) return;
    cur = base;
    v.innerHTML = `<source src="${base}.webm" type="video/webm"><source src="${base}.mp4" type="video/mp4">`;
    v.load();
    v.play().catch(() => {});
  };
  v.addEventListener("playing", () => { v.dataset.on = ""; btn.hidden = false; });
  btn.addEventListener("click", () => {
    const paused = btn.getAttribute("aria-pressed") === "true";
    if (paused) v.play(); else v.pause();
    btn.setAttribute("aria-pressed", String(!paused));
    btn.setAttribute("aria-label", paused ? "Pozastavit video" : "Spustit video");
  });
  rm.addEventListener("change", load); mob.addEventListener("change", load);
  load();
})();

/* ---------- Filtr nabídky (panel + sekce Nabídka sdílí stav) ---------- */
const F = { rezim: "prodej", typy: new Set(), lok: "", cod: "", cdo: "", pod: "", pdo: "" };
const fHledat = $("form[data-hledat]");
const match = (o, ign = "") =>
  o.rezim === F.rezim &&
  (ign === "typ" || !F.typy.size || F.typy.has(o.typ)) &&
  (!F.lok || o.lok === F.lok) &&
  (!F.cod || o.price >= +F.cod) && (!F.cdo || o.price <= +F.cdo) &&
  (!F.pod || o.m2 >= +F.pod) && (!F.pdo || o.m2 <= +F.pdo);

function fillSelects() {
  if (!fHledat) return;
  const opts = (arr, first) => arr.map(([v, t], i) => `<option value="${v}">${i === 0 ? first : t}</option>`).join("");
  fHledat.cod.innerHTML = opts(CENY[F.rezim], "od");
  fHledat.cdo.innerHTML = opts(CENY[F.rezim], "do");
  const loks = [...new Set(L.filter((o) => o.rezim === F.rezim).map((o) => o.lok))];
  fHledat.lok.innerHTML = '<option value="">Celý kraj</option>' + loks.map((k) => `<option value="${k}">${LOK[k]}</option>`).join("");
  F.cod = F.cdo = F.lok = "";
}

function card(o) {
  return `<li class="cd"><button type="button" class="cd-b" data-id="${o.id}" aria-label="Detail: ${o.title}, ${priceTxt(o)}">
    <span class="cd-ph"><img src="assets/img/${o.img}.jpg" alt="" loading="lazy" width="1448" height="1086"><span class="cd-tag">${o.rezim === "prodej" ? "Prodej" : "Pronájem"} · ${TYP[o.typ]}</span></span>
    <span class="cd-t">${o.title}</span>
    <span class="cd-l">${LOK[o.lok]}</span>
    <span class="cd-s">${o.disp} · ${o.m2} m² · ${o.stav}</span>
    <span class="cd-p">${priceTxt(o)}</span></button></li>`;
}

function render() {
  const list = L.filter((o) => match(o));
  const box = $("#cards");
  if (box) box.innerHTML = list.length ? list.map(card).join("") : `<li class="cd-empty"><p>Tomu teď nic neodpovídá.</p><button type="button" class="btn btn--o" data-reset>Zrušit filtr</button></li>`;
  const n = list.length;
  const cnt = $("#f-count");
  if (cnt) cnt.textContent = `${n} ${plural(n, "nemovitost", "nemovitosti", "nemovitostí")}`;
  $$("[data-n]").forEach((el) => { el.textContent = L.filter((o) => o.typ === el.dataset.n && match(o, "typ")).length; });
  const go = $("[data-go]");
  if (go) go.textContent = n ? `Zobrazit ${n} ${plural(n, "nabídku", "nabídky", "nabídek")}` : "Nic neodpovídá";
  // shrnutí v sekci Nabídka
  const parts = [];
  if (F.typy.size) parts.push([...F.typy].map((t) => TYP[t]).join(", "));
  if (F.lok) parts.push(LOK[F.lok]);
  if (F.cod || F.cdo) parts.push("cena " + (F.cod ? "od " + (F.rezim === "prodej" ? mil(F.cod) + " mil." : kc(F.cod)) : "") + (F.cdo ? " do " + (F.rezim === "prodej" ? mil(F.cdo) + " mil." : kc(F.cdo)) : ""));
  if (F.pod || F.pdo) parts.push("plocha " + (F.pod ? "od " + F.pod : "") + (F.pdo ? " do " + F.pdo : "") + " m²");
  const sum = $("#f-sum");
  if (sum) sum.textContent = parts.length ? "Filtr: " + parts.join(" · ") : "";
  const rs = $("#f-reset");
  if (rs) rs.hidden = !parts.length;
  $$("[data-rezim]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.rezim === F.rezim)));
}

function setMode(rezim) {
  F.rezim = rezim; F.typy.clear();
  if (fHledat) { $$('input[name="typ"]', fHledat).forEach((i) => (i.checked = false)); fHledat.pod.value = fHledat.pdo.value = ""; F.pod = F.pdo = ""; }
  $("#l-cena") && ($("#l-cena").textContent = rezim === "pronajem" ? "Nájem za měsíc" : "Cena");
  fillSelects(); render();
}

if (fHledat) {
  fHledat.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "typ") t.checked ? F.typy.add(t.value) : F.typy.delete(t.value);
    else if (t.name in F) F[t.name] = t.value;
    render();
  });
  fHledat.addEventListener("submit", (e) => { e.preventDefault(); $("#nabidka").scrollIntoView({ behavior: "smooth" }); });
}
function resetF() { setMode(F.rezim); }
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-reset], #f-reset")) resetF();
  const rz = e.target.closest("[data-rezim]");
  if (rz) { selectTab(rz.dataset.rezim === "pronajem" ? "t-pronajem" : "t-koupit", false); }
});

/* ---------- Záložky panelu ---------- */
const tabs = $$('.find-tabs [role="tab"]');
function selectTab(id, focus = true) {
  tabs.forEach((t) => {
    const on = t.id === id;
    t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  const sell = id === "t-prodat";
  $("#p-hledat").hidden = sell; $("#p-prodat").hidden = !sell;
  $("#p-hledat").setAttribute("aria-labelledby", id === "t-pronajem" ? "t-pronajem" : "t-koupit");
  $(".find").classList.toggle("is-sell", sell);
  if (!sell) { const r = id === "t-pronajem" ? "pronajem" : "prodej"; if (r !== F.rezim) setMode(r); }
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t.id));
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length].id); }
  });
});
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-goto]");
  if (!g) return;
  e.preventDefault();
  selectTab(g.dataset.goto === "prodat" ? "t-prodat" : "t-koupit", false);
  const p = $("#najit");
  p.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => $('[aria-selected="true"]', p).focus({ preventScroll: true }), 450);
});

/* ---------- Ocenění ---------- */
let lastOdhad = "";
function odhad(f) {
  const d = new FormData(f);
  const typ = d.get("typ") || "byt", lok = d.get("lok"), m2 = +d.get("m2") || 0, st = d.get("stav") || "rekon";
  const pm2 = PM2[lok] || 45000, k = STAV[st] * TKOEF[typ];
  const mid = pm2 * k * m2, lo = mid * 0.93, hi = mid * 1.07;
  const out = (n, v) => $$(`[data-out="${n}"]`, f).forEach((el) => (el.textContent = v));
  out("range", `${mil(lo)}–${mil(hi)} mil. Kč`);
  out("mid", kc(Math.round(mid / 10000) * 10000));
  out("pm2", kc(pm2) + " / m²");
  out("koef", (k >= 1 ? "+" : "−") + Math.abs(Math.round((k - 1) * 100)) + " %");
  out("m2", m2 + " m²");
  lastOdhad = `${TYP[typ]}, ${m2} m², ${LOK[lok]}, ${f.querySelector(`[name=stav] option[value=${st}]`)?.textContent || st}. Orientační odhad z webu: ${mil(lo)}–${mil(hi)} mil. Kč.`;
}
$$("form[data-oceneni]").forEach((f) => {
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    odhad(f);
    const r = $("[data-res]", f);
    if (r) { r.hidden = false; f.classList.add("has-res"); }
  });
  if (f.hasAttribute("data-live")) { f.addEventListener("input", () => odhad(f)); odhad(f); }
});

/* ---------- Kontakt: předvyplnění, validace ---------- */
const ct = $("#ct-form");
function toContact(zamer, msg) {
  if (!ct) return;
  const r = $(`input[name="zamer"][value="${zamer}"]`, ct);
  if (r) r.checked = true;
  if (msg) ct.zprava.value = msg;
  $("#kontakt").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => ct.jmeno.focus({ preventScroll: true }), 500);
}
document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-ocen]");
  if (o) { e.preventDefault(); toContact("ocenit", lastOdhad); return; }
  const z = e.target.closest("[data-zamer]");
  if (z) { e.preventDefault(); if (dlg?.open) dlg.close(); toContact(z.dataset.zamer, z.dataset.msg || ""); }
});
if (ct) {
  ct.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = ct.jmeno.value.trim() && ct.tel.checkValidity() && ct.tel.value.trim() && ct.souhlas.checked;
    $(".err", ct).hidden = !!ok;
    if (!ok) return;
    ct.hidden = true;
    const t = $(".ct-thanks"); t.hidden = false; t.focus();
  });
}

/* ---------- Detail nemovitosti ---------- */
const dlg = $("#dlg");
document.addEventListener("click", (e) => {
  const b = e.target.closest(".cd-b");
  if (b && dlg) {
    const o = L.find((x) => x.id === +b.dataset.id);
    $("#d-img").src = `assets/img/${o.img}.jpg`;
    $("#d-tag").textContent = `${o.rezim === "prodej" ? "Prodej" : "Pronájem"} · ${TYP[o.typ]} · ${LOK[o.lok]}`;
    $("#d-title").textContent = o.title;
    $("#d-price").textContent = priceTxt(o);
    $("#d-specs").innerHTML = [["Dispozice", o.disp], ["Plocha", o.m2 + " m²"], ["Stav", o.stav], ["Navíc", o.extra]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("#d-text").textContent = o.text;
    $('[data-zamer="koupit"]', dlg).dataset.msg = `Mám zájem o prohlídku: ${o.title}, ${LOK[o.lok]} (${priceTxt(o)}).`;
    dlg.showModal();
  }
  if (e.target.closest("[data-close]") && dlg?.open && !e.target.closest("[data-zamer]")) dlg.close();
});
dlg?.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

/* ---------- Hlavička, menu, mobilní lišta ---------- */
const hdr = $(".top"), mbtn = $(".menu-btn");
const onScroll = () => hdr.classList.toggle("is-solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
mbtn?.addEventListener("click", () => {
  const o = mbtn.getAttribute("aria-expanded") !== "true";
  mbtn.setAttribute("aria-expanded", String(o)); mbtn.setAttribute("aria-label", o ? "Zavřít menu" : "Otevřít menu");
  document.body.classList.toggle("menu-open", o);
});
$("#nav")?.addEventListener("click", (e) => {
  if (e.target.closest("a")) { mbtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); }
});
const mbar = $(".mbar"), kont = $("#kontakt"), hero = $(".hero");
if (mbar && "IntersectionObserver" in window) {
  const vis = { k: false, h: true };
  const upd = () => mbar.classList.toggle("is-off", vis.k || vis.h);
  new IntersectionObserver(([e]) => { vis.k = e.isIntersecting; upd(); }).observe(kont);
  new IntersectionObserver(([e]) => { vis.h = e.isIntersecting; upd(); }).observe(hero);
}

fillSelects(); render();
