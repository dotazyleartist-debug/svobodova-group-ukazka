// SVOBODOVA. GROUP – ukázka. Data nabídky jsou ukázková; na ostrém webu je dodá Urbio (export/API).
const LISTINGS = [
  {id:1,typ:"byt",rezim:"prodej",img:"byt-ostrava",title:"Byt 3+kk, Ostrava – Poruba",addr:"Hlavní třída, Ostrava – Poruba",price:"6 490 000 Kč",plocha:"84 m²",disp:"3+kk",extra:"Balkon, sklep",stav:"Po rekonstrukci",text:"Světlý byt v domě z 50. let s původními okny do ulice, novým dubovým parketem a koupelnou. Tichá strana do vnitrobloku."},
  {id:2,typ:"dum",rezim:"prodej",img:"dum-rodinny",title:"Rodinný dům 5+kk, Šenov",addr:"Šenov u Ostravy",price:"12 900 000 Kč",plocha:"168 m²",disp:"5+kk",extra:"Pozemek 1 120 m²",stav:"Novostavba 2024",text:"Nízkoenergetický dům s dřevěným obkladem, tepelným čerpadlem a velkým prosklením do zahrady. Klidná ulice na okraji obce."},
  {id:3,typ:"byt",rezim:"prodej",img:"penthouse",title:"Penthouse 4+kk s terasou, Ostrava – centrum",addr:"Ostrava – Moravská Ostrava",price:"18 750 000 Kč",plocha:"142 m² + 60 m² terasa",disp:"4+kk",extra:"2 garážová stání",stav:"Novostavba",text:"Poslední podlaží s výhledem na město, terasou na tři světové strany a kuchyní na míru. Výtah přímo do bytu.",sig:true},
  {id:4,typ:"rekreace",rezim:"prodej",img:"chalupa",title:"Chalupa v Beskydech, Horní Bečva",addr:"Horní Bečva, okres Vsetín",price:"7 950 000 Kč",plocha:"126 m²",disp:"4+1",extra:"Pozemek 2 300 m²",stav:"Po rekonstrukci",text:"Roubená chalupa s novou střechou, saunou a výhledem do údolí. Celoroční přístup po asfaltové cestě."},
  {id:5,typ:"byt",rezim:"pronajem",img:"novostavba",title:"Pronájem bytu 2+kk, Ostrava – Zábřeh",addr:"Ostrava – Zábřeh",price:"19 500 Kč / měsíc",plocha:"58 m²",disp:"2+kk",extra:"Lodžie, parkovací stání",stav:"Novostavba",text:"Nový byt v pětipodlažním domě, kompletně vybavená kuchyň, podlahové topení a lodžie orientovaná na západ."},
  {id:6,typ:"dum",rezim:"pronajem",img:"hero",title:"Pronájem vily, Frýdek-Místek – Lysůvky",addr:"Frýdek-Místek",price:"68 000 Kč / měsíc",plocha:"240 m²",disp:"6+kk",extra:"Bazén, pozemek 1 800 m²",stav:"Novostavba",text:"Architektonická vila s plochou střechou, vodní plochou a výhledem na Beskydy. Vhodná pro reprezentativní bydlení.",sig:true}
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const grid = $("#grid");
let filter = "vse", query = "";

function render() {
  const q = query.trim().toLowerCase();
  const items = LISTINGS.filter(l => {
    const f = filter === "vse" || (filter === "pronajem" ? l.rezim === "pronajem" : l.typ === filter);
    const m = !q || (l.title + " " + l.addr).toLowerCase().includes(q);
    return f && m;
  });
  grid.innerHTML = items.length ? items.map(l => `
    <article class="card rv" data-id="${l.id}">
      <div class="ph">
        <img src="assets/img/${l.img}.jpg" alt="${l.title}" loading="lazy" width="1200" height="900">
        <span class="tag ${l.sig ? "tag--dark" : ""}">${l.sig ? "Signature" : l.rezim === "pronajem" ? "Pronájem" : "Prodej"}</span>
      </div>
      <div class="meta">
        <div class="price">${l.price}</div>
        <h3><a href="#detail-${l.id}">${l.title}</a></h3>
        <div class="specs"><span>${l.disp}</span><span>${l.plocha}</span><span>${l.stav}</span></div>
      </div>
    </article>`).join("") : `<p class="empty">Pro „${query}“ teď nic nemáme. Napište nám, co hledáte, a dáme vědět jako první.</p>`;
  observe();
}

$$(".chips button").forEach(b => b.addEventListener("click", () => {
  $$(".chips button").forEach(x => x.setAttribute("aria-pressed", x === b));
  filter = b.dataset.f; render();
}));

// Vyhledávání v hero: Koupit / Pronajmout filtruje nabídku, Prodat vede na ocenění
let mode = "prodej";
$$(".tabs button").forEach(t => t.addEventListener("click", () => {
  $$(".tabs button").forEach(x => x.setAttribute("aria-selected", x === t));
  mode = t.dataset.mode;
  $("#q").placeholder = mode === "prodat" ? "Adresa vaší nemovitosti" : "Město, čtvrť nebo ulice";
}));
$("#search").addEventListener("submit", e => {
  e.preventDefault();
  if (mode === "prodat") {
    $("#estimate [name=lokalita]").value = $("#q").value;
    location.hash = "odhad"; return;
  }
  query = $("#q").value;
  const t = $("#qtype").value;
  filter = mode === "pronajem" ? "pronajem" : t;
  $$(".chips button").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === filter));
  render();
  $("#nabidka").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
});

// Detail nemovitosti
const dlg = $("#detail");
grid.addEventListener("click", e => {
  const card = e.target.closest(".card"); if (!card) return;
  e.preventDefault();
  const l = LISTINGS.find(x => x.id == card.dataset.id);
  $("#d-img").src = `assets/img/${l.img}.jpg`; $("#d-img").alt = l.title;
  $("#d-status").textContent = l.sig ? "Signature · " + (l.rezim === "pronajem" ? "pronájem" : "prodej") : l.rezim === "pronajem" ? "Pronájem" : "Prodej";
  $("#d-title").textContent = l.title;
  $("#d-price").textContent = l.price;
  $("#d-text").textContent = l.text;
  $("#d-specs").innerHTML = [["Dispozice", l.disp], ["Plocha", l.plocha], ["Stav", l.stav], ["Navíc", l.extra], ["Lokalita", l.addr], ["Číslo zakázky", "SG-" + (2700 + l.id)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  dlg.showModal();
});
$(".close", dlg).addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#d-cta").addEventListener("click", () => dlg.close());

// Formulář ocenění (ukázka bez odesílání)
$("#estimate").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (!f.checkValidity()) { f.reportValidity(); return; }
  $("#odhad").classList.add("is-sent");
});

// Hlavička: průhledná nad hero, bílá po scrollu
const hdr = $("#top");
const onScroll = () => hdr.classList.toggle("is-solid", scrollY > innerHeight * 0.6 || document.body.classList.contains("menu"));
addEventListener("scroll", onScroll, {passive: true}); onScroll();

// Mobilní menu
const burger = $(".burger"), nav = $("#nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  document.body.classList.toggle("menu", open);
  document.body.style.overflow = open ? "hidden" : "";
  onScroll();
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { if (nav.classList.contains("open")) burger.click(); }));

// Jemné odhalení při scrollu
let io;
function observe() {
  if (!("IntersectionObserver" in window)) { $$(".rv").forEach(x => x.classList.add("in")); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {rootMargin: "0px 0px -8% 0px"});
  $$(".rv:not(.in)").forEach(x => io.observe(x));
}
render();
