// SVOBODOVA. GROUP – v2. Data nabídky jsou ukázková; na ostrém webu je dodá Urbio (export/API).
document.documentElement.classList.add("js");

const LISTINGS = [
  {id:3,typ:"byt",rezim:"prodej",img:"penthouse",title:"Penthouse 4+kk s terasou",loc:"Ostrava – centrum",addr:"Ostrava – Moravská Ostrava",price:"18 750 000 Kč",plocha:"142 m² + 60 m² terasa",disp:"4+kk",extra:"2 garážová stání",stav:"Novostavba",text:"Poslední podlaží s výhledem na město, terasou na tři světové strany a kuchyní na míru. Výtah přímo do bytu.",sig:true},
  {id:1,typ:"byt",rezim:"prodej",img:"byt-ostrava",title:"Byt 3+kk",loc:"Ostrava – Poruba",addr:"Hlavní třída, Ostrava – Poruba",price:"6 490 000 Kč",plocha:"84 m²",disp:"3+kk",extra:"Balkon, sklep",stav:"Po rekonstrukci",text:"Světlý byt v domě z 50. let s původními okny do ulice, novým dubovým parketem a koupelnou. Tichá strana do vnitrobloku."},
  {id:2,typ:"dum",rezim:"prodej",img:"dum-rodinny",title:"Rodinný dům 5+kk",loc:"Šenov u Ostravy",addr:"Šenov u Ostravy",price:"12 900 000 Kč",plocha:"168 m²",disp:"5+kk",extra:"Pozemek 1 120 m²",stav:"Novostavba 2024",text:"Nízkoenergetický dům s dřevěným obkladem, tepelným čerpadlem a velkým prosklením do zahrady. Klidná ulice na okraji obce."},
  {id:4,typ:"rekreace",rezim:"prodej",img:"chalupa",title:"Chalupa v Beskydech",loc:"Horní Bečva",addr:"Horní Bečva, okres Vsetín",price:"7 950 000 Kč",plocha:"126 m²",disp:"4+1",extra:"Pozemek 2 300 m²",stav:"Po rekonstrukci",text:"Roubená chalupa s novou střechou, saunou a výhledem do údolí. Celoroční přístup po asfaltové cestě."},
  {id:5,typ:"byt",rezim:"pronajem",img:"novostavba",title:"Pronájem bytu 2+kk",loc:"Ostrava – Zábřeh",addr:"Ostrava – Zábřeh",price:"19 500 Kč / měsíc",plocha:"58 m²",disp:"2+kk",extra:"Lodžie, parkovací stání",stav:"Novostavba",text:"Nový byt v pětipodlažním domě, kompletně vybavená kuchyň, podlahové topení a lodžie orientovaná na západ."},
  {id:6,typ:"dum",rezim:"pronajem",img:"hero",title:"Pronájem vily",loc:"Frýdek-Místek – Lysůvky",addr:"Frýdek-Místek",price:"68 000 Kč / měsíc",plocha:"240 m²",disp:"6+kk",extra:"Bazén, pozemek 1 800 m²",stav:"Novostavba",text:"Architektonická vila s plochou střechou, vodní plochou a výhledem na Beskydy. Vhodná pro reprezentativní bydlení.",sig:true}
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const grid = $("#grid");
let filter = "vse", query = "";

const tag = l => l.sig ? "Signature." : l.rezim === "pronajem" ? "Pronájem." : "Na prodej.";
const alt = l => `${l.title}, ${l.loc}`;
const specs = l => `<p class="specs"><span>${l.disp}</span><span>${l.plocha}</span><span>${l.stav}</span></p>`;
const photo = (l, eager) => `<div class="ph"><img src="assets/img/${l.img}.jpg" alt="${esc(alt(l))}" width="1448" height="1086"${eager ? "" : ' loading="lazy"'}><span class="tag">${tag(l)}</span></div>`;
const link = l => `<a class="hit" href="#detail-${l.id}" data-id="${l.id}">${esc(l.title)}, ${esc(l.loc)}</a>`;

function render() {
  const q = query.trim().toLowerCase();
  const items = LISTINGS.filter(l => {
    const f = filter === "vse" || (filter === "pronajem" ? l.rezim === "pronajem" : l.typ === filter);
    return f && (!q || `${l.title} ${l.loc} ${l.addr}`.toLowerCase().includes(q));
  });
  if (!items.length) {
    grid.innerHTML = `<p class="empty">${q ? `Pro „${esc(query)}“ teď nic nemáme.` : "V této kategorii teď nic nemáme."} Napište nám, co hledáte, a dáme vědět jako první. <a href="tel:+420778033655">+420 778 033 655</a></p>`;
    return;
  }
  const [f, ...rest] = items, pair = rest.slice(0, 2), idx = rest.slice(2);
  grid.innerHTML =
    `<article class="feat">${photo(f, true)}<div class="feat-box"><h3>${link(f)}</h3><p class="price">${f.price}</p>${specs(f)}</div></article>` +
    (pair.length ? `<div class="pair">${pair.map(l => `<article class="card">${photo(l)}<p class="price">${l.price}</p><h3>${link(l)}</h3>${specs(l)}</article>`).join("")}</div>` : "") +
    (idx.length ? `<ul class="index">${idx.map(l => `<li class="row"><div class="ph"><img src="assets/img/${l.img}.jpg" alt="${esc(alt(l))}" width="1448" height="1086" loading="lazy"></div><div><h3>${link(l)}</h3>${specs(l)}</div><p class="price">${l.price}</p></li>`).join("")}</ul>` : "");
  reveal();
}

// Filtr nabídky
const setFilter = v => { filter = v; $$(".filters button").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === v)); };
$$(".filters button").forEach(b => b.addEventListener("click", () => { setFilter(b.dataset.f); query = ""; $("#q").value = ""; render(); }));

// Hledání v hero: Koupit / Pronajmout filtruje nabídku, Prodat vede na ocenění
const form = $("#search"), tabs = $$(".tabs [role=tab]");
let mode = "prodej";
function selectTab(t, focus) {
  tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
  mode = t.dataset.mode;
  form.dataset.mode = mode;
  form.setAttribute("aria-labelledby", t.id);
  $("#q").placeholder = mode === "prodat" ? "Adresa nemovitosti" : "Město, čtvrť nebo ulice";
  $("#q-lab").textContent = mode === "prodat" ? "Adresa nemovitosti" : "Lokalita";
  $("#go").textContent = mode === "prodat" ? "Ocenit zdarma" : "Hledat";
  if (focus) t.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", e => {
    const k = {ArrowRight: 1, ArrowLeft: -1}[e.key];
    if (k) { e.preventDefault(); selectTab(tabs[(i + k + tabs.length) % tabs.length], true); }
    if (e.key === "Home") { e.preventDefault(); selectTab(tabs[0], true); }
    if (e.key === "End") { e.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
  });
});
const go = id => $(id).scrollIntoView({behavior: calm.matches ? "auto" : "smooth"});
form.addEventListener("submit", e => {
  e.preventDefault();
  if (mode === "prodat") {
    $("#estimate [name=lokalita]").value = $("#q").value;
    go("#odhad");
    setTimeout(() => $("#estimate [name=" + ($("#q").value ? "jmeno" : "lokalita") + "]").focus({preventScroll: true}), calm.matches ? 0 : 600);
    return;
  }
  query = $("#q").value;
  setFilter(mode === "pronajem" ? "pronajem" : $("#qtype").value);
  render();
  go("#nabidka");
});

// Detail nemovitosti
const dlg = $("#detail");
let opener = null;
grid.addEventListener("click", e => {
  const art = e.target.closest(".feat, .card, .row"), a = art && $(".hit", art); if (!a) return;
  e.preventDefault();
  openDetail(a.dataset.id, a);
});
$(".hp-go").addEventListener("click", e => openDetail(e.currentTarget.dataset.id, e.currentTarget));
function openDetail(id, from) {
  const l = LISTINGS.find(x => x.id == id); if (!l) return;
  opener = from;
  $("#d-img").src = `assets/img/${l.img}.jpg`; $("#d-img").alt = alt(l);
  $("#d-status").textContent = tag(l);
  $("#d-title").textContent = `${l.title}, ${l.loc}`;
  $("#d-price").textContent = l.price;
  $("#d-text").textContent = l.text;
  $("#d-specs").innerHTML = [["Dispozice", l.disp], ["Plocha", l.plocha], ["Stav", l.stav], ["Navíc", l.extra], ["Lokalita", l.addr], ["Číslo zakázky", "SG-" + (2700 + l.id)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  dlg.showModal();
}
$(".close", dlg).addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => opener && opener.focus({preventScroll: true}));
$("#d-cta").addEventListener("click", () => { opener = null; dlg.close(); });

// Formulář ocenění (ukázka – nic neodesílá)
$("#estimate").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  f.classList.add("tried");
  if (!f.checkValidity()) { f.reportValidity(); return; }
  $("#odhad").classList.add("is-sent");
  $(".thanks").focus();
});

// Hlavička Ink po 120 px, lepivá mobilní lišta od 1. scrollu
const hdr = $("#top");
const onScroll = () => {
  hdr.classList.toggle("is-solid", scrollY > 120);
  document.body.classList.toggle("scrolled", scrollY > 8);
};
addEventListener("scroll", onScroll, {passive: true}); onScroll();
// U kontaktu lišta zmizí (telefon je tam obří)
if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => document.body.classList.toggle("at-contact", en.isIntersecting)).observe($(".contact"));

// Mobilní menu (celoobrazovkový panel, zámek scrollu)
const menuBtn = $(".menu-btn"), nav = $("#nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Zavřít" : "Menu";
  document.body.classList.toggle("menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

// Obří typografie: H1 a telefon vyplní šířku (měřeno po načtení písma)
function fit(el, prop, max) {
  const r = document.documentElement;
  r.style.setProperty(prop, "100px");
  const avail = el.parentElement.clientWidth - parseFloat(getComputedStyle(el.parentElement).paddingLeft) - parseFloat(getComputedStyle(el.parentElement).paddingRight);
  const lines = el.matches(".h1") ? $$(".ln>span", el) : [el];
  const w = Math.max(...lines.map(x => x.scrollWidth));
  if (w) r.style.setProperty(prop, Math.min(max, Math.floor(100 * avail / w * 0.995)) + "px");
}
function fitAll() {
  const h1 = $(".h1");
  // H1 je absolutně umístěný v .hero-ph; dostupná šířka = šířka fotky − 2× okraj
  const m = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--m")) || 32;
  const r = document.documentElement;
  r.style.setProperty("--h1", "100px");
  const w = Math.max(...$$(".ln>span", h1).map(x => x.getBoundingClientRect().width));
  if (w) r.style.setProperty("--h1", Math.min(184, Math.floor(100 * (h1.parentElement.clientWidth - 2 * m) / w * 0.99)) + "px");
  fit($(".giant"), "--tel", 260);
  r.style.setProperty("--bandh", $(".band").offsetHeight + "px");
}
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fitAll);
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fitAll, 120); });

// Fotky nabídky: clip-path 8 % → 0 při vstupu (jednou)
let io;
function reveal() {
  const els = $$(".ph:not(.in)", grid);
  if (calm.matches || !("IntersectionObserver" in window)) { els.forEach(x => x.classList.add("in")); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {rootMargin: "0px 0px -6% 0px"});
  els.forEach(x => io.observe(x));
}

// Kurzor-tečka „Detail.“ nad fotkou nemovitosti (jen myš, bez reduced motion)
const cur = $(".cursor");
if (matchMedia("(pointer: fine)").matches) {
  addEventListener("pointermove", e => {
    if (calm.matches) return;
    cur.style.setProperty("--x", e.clientX + "px"); cur.style.setProperty("--y", e.clientY + "px");
    cur.classList.toggle("on", !!e.target.closest?.(".feat .ph, .card .ph, .feat .hit, .card .hit") && !dlg.open);
  }, {passive: true});
  document.addEventListener("pointerleave", () => cur.classList.remove("on"));
}

render();
