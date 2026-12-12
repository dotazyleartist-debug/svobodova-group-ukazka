// SVOBODOVA. GROUP – ukázka v3 (Le Artist, 2026-12-12). Generuje index.html (A), verze-b.html (B), verze-c.html (C).
// Spuštění: node src/build.mjs . Podklad směru: ../../02-navrhy/mark-styl-a-cesta-zakaznika.md
// Vše označené DEMO je ukázka – potvrdit s klientkou před spuštěním.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const TEL = "+420 778 033 655", TEL_H = "+420778033655", MAIL = "simona@svobodovagroup.cz";
const ar = '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>';
const ico = {
  tel: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3h2.6l1.3 3.6-1.8 1.2a9 9 0 0 0 4.6 4.6l1.2-1.8 3.6 1.3v2.6A1.6 1.6 0 0 1 15.4 16 12.5 12.5 0 0 1 4 4.6 1.6 1.6 0 0 1 5.5 3z"/></svg>',
  mail: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="5" width="14" height="10" rx="1.5"/><path d="m3.5 6 6.5 5 6.5-5"/></svg>',
  ok: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>',
};
const LOK = [["ostrava-centrum","Ostrava – centrum"],["poruba","Ostrava – Poruba"],["zabreh","Ostrava – Zábřeh a Hrabůvka"],["ostrava-jih","Ostrava – ostatní části"],["frydek","Frýdek-Místek"],["havirov","Havířov a Karviná"],["opava","Opava"],["okoli","Obce v okolí Ostravy"]];
const lokOpts = (sel = "poruba") => LOK.map(([v, t]) => `<option value="${v}"${v === sel ? " selected" : ""}>${t}</option>`).join("");

const VAR = {
  a: { file: "index.html", body: "v-a", name: "A · Ocenění v hero", title: "SVOBODOVA. GROUP – prodej a ocenění nemovitostí, Ostrava" },
  b: { file: "verze-b.html", body: "v-b", name: "B · Simona a odhad", title: "SVOBODOVA. GROUP – vaše makléřka v Ostravě (verze B)" },
  c: { file: "verze-c.html", body: "v-c", name: "C · Fotka a obří slib", title: "SVOBODOVA. GROUP – reality s vyšším standardem (verze C)" },
};

const head = (v) => `<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${v.title}</title>
<meta name="description" content="Ing. Simona Svobodová, SVOBODOVA. GROUP: prodej, koupě, pronájem a ocenění bytů a domů v Ostravě a okolí. Orientační ocenění zdarma hned, přesné do 48 hodin.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0e0e0e">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=Jost:wght@400&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/video/hero.jpg" media="(min-width:761px)" fetchpriority="high">\n<link rel="preload" as="image" href="assets/video/hero-mobil.jpg" media="(max-width:760px)" fetchpriority="high">\n<link rel="stylesheet" href="assets/css/v3.css">
</head>
<body class="${v.body}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="wm" viewBox="0 0 236 44">
    <text x="0" y="22" font-family="Jost,Futura,'Century Gothic',sans-serif" font-size="24" font-weight="400" textLength="212" lengthAdjust="spacing" fill="currentColor">SVOBODOVA</text>
    <circle cx="226" cy="20" r="2.6" fill="currentColor"/>
    <text x="1" y="41" font-family="Jost,Futura,'Century Gothic',sans-serif" font-size="10.5" font-weight="400" textLength="84" lengthAdjust="spacing" fill="currentColor">GROUP</text>
  </symbol>
</svg>
<a class="skip" href="#hlavni">Přeskočit na obsah</a>
<div class="demo-bar" role="note"><span>Ukázka webu · ${v.name}</span><nav aria-label="Verze ukázky"><a href="index.html"${v.file === "index.html" ? ' aria-current="page"' : ""}>A</a><a href="verze-b.html"${v.file === "verze-b.html" ? ' aria-current="page"' : ""}>B</a><a href="verze-c.html"${v.file === "verze-c.html" ? ' aria-current="page"' : ""}>C</a><a href="brand-guide.html">Brand guide</a></nav></div>
`;

const header = () => `<header class="top" id="top">
  <a class="logo" href="#hlavni" aria-label="SVOBODOVA. GROUP – úvod"><svg><use href="#wm"/></svg></a>
  <nav class="nav" id="nav" aria-label="Hlavní">
    <a href="#nabidka">Nabídka</a>
    <a href="#sluzby">Prodej a pronájem</a>
    <a href="#simona">O mně</a>
    <a href="#postup">Postup</a>
    <a href="#kontakt">Kontakt</a>
    <a class="nav-cta btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma ${ar}</a>
  </nav>
  <a class="top-tel" href="tel:${TEL_H}">${ico.tel}<span>${TEL}</span></a>
  <a class="top-cta btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma ${ar}</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Otevřít menu"><span></span><span></span></button>
</header>
<main id="hlavni">`;

// Ikony typů nemovitostí – jedna rodina: mřížka 32, tah 1,5, rovné konce, plochá střecha = motiv značky
const typIco = {
  byt: '<svg class="ti" viewBox="0 0 32 32" aria-hidden="true"><path d="M7 28V5h18v23M4 28h24"/><path d="M11 9h3M18 9h3M11 14h3M18 14h3M11 19h3M18 19h3M14 28v-4h4v4"/></svg>',
  dum: '<svg class="ti" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 15 16 5l12 10M7 13v15h18V13M4 28h24"/><path d="M13 28v-7h6v7"/></svg>',
  vila: '<svg class="ti" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 12h26M6 12v16M4 28h24"/><path d="M10 16h16v12M14 16v12M20 16v12"/></svg>',
  chalupa: '<svg class="ti" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 18 16 4l13 14M7 14v14h18V14M4 28h24"/><path d="M13 28v-6h6v6M16 11v3"/></svg>',
};
const TYPY = [["byt", "Byty", "Byt"], ["dum", "Domy", "Dům"], ["vila", "Vily", "Vila"], ["chalupa", "Chalupy", "Chalupa"]];

const COPY = {
  a: { eye: "Realitní kancelář · Ostrava a okolí",
    h1: 'Prodám vaši nemovitost <em class="hl">za nejvyšší cenu<i class="dot"></i></em>',
    lead: "Byty, domy i vily v Ostravě a okolí prodávám osobně: od ocenění a fotek po předání klíčů. Než cokoli podepíšete, víte, za kolik a jak rychle prodáme." },
  b: { eye: "Ing. Simona Svobodová · realitní makléřka",
    h1: 'Prodej vašeho domova povedu <em class="hl">osobně a bez starostí<i class="dot"></i></em>',
    lead: "Jsem Simona a celý prodej vedu sama: ocenění, fotky, prohlídky, vyjednávání i smlouvy. Vy se dozvíte jen to podstatné a podepíšete hotové." },
  c: { eye: "Real estate for a higher standard",
    h1: '<span>Prodám váš domov</span><span class="acc">za nejlepší cenu</span>',
    lead: "Osobně, od ocenění po předání klíčů. Bez call centra a bez přeposílání mezi makléři." },
};

// HERO: video přes celou šířku, vlevo slib + 2 CTA + důkaz, vpravo motiv videa (vila). Reduced motion = poster.
const hero = (k) => `<section class="hero" aria-labelledby="h1">
  <div class="hero-media" aria-hidden="true">
    <picture class="hero-poster"><source media="(max-width:760px)" srcset="assets/video/hero-mobil.jpg"><img src="assets/video/hero.jpg" alt="" width="1920" height="1080" fetchpriority="high"></picture>
    <video class="hero-video" muted loop playsinline preload="none" data-d="assets/video/hero" data-m="assets/video/hero-mobil"></video>
  </div>
  <div class="hero-in">
    <p class="eyebrow">${COPY[k].eye}</p>
    <h1 id="h1">${COPY[k].h1}</h1>
    <p class="lead">${COPY[k].lead}</p>
    <div class="ctas">
      <a class="btn btn--p btn--l" href="#najit" data-goto="prodat">Ocenit nemovitost zdarma ${ar}</a>
      <a class="btn btn--o btn--l" href="#najit" data-goto="koupit">Prohlédnout nabídku</a>
    </div>
    <!-- DEMO, potvrdit s klientkou: provize, lhůty -->
    <ul class="proof">
      <li class="proof-who"><img src="assets/img/simona.jpg" alt="" width="48" height="48"><span><b>Ing. Simona Svobodová</b>mluvíte přímo se mnou</span></li>
      <li><b>Do 24 h</b>odpověď</li>
      <li><b>0 Kč</b>ocenění</li>
      <li><b>Od 3 %</b>provize</li>
    </ul>
  </div>
  <button class="hero-pause" type="button" aria-pressed="false" hidden><span class="hp-i" aria-hidden="true"></span><span class="hp-t">Pozastavit video</span></button>
</section>`;

// PANEL pod hero: Koupit / Pronajmout filtruje nabídku, Prodat = orientační ocenění
const finder = () => `<section class="find" id="najit" aria-label="Hledat nemovitost nebo ocenit">
  <div class="find-tabs" role="tablist" aria-label="Co potřebujete">
    <button role="tab" id="t-koupit" aria-selected="true" aria-controls="p-hledat" data-mode="prodej">Koupit</button>
    <button role="tab" id="t-pronajem" aria-selected="false" aria-controls="p-hledat" data-mode="pronajem" tabindex="-1">Pronajmout</button>
    <button role="tab" id="t-prodat" aria-selected="false" aria-controls="p-prodat" tabindex="-1">Prodat</button>
    <p class="find-note">Ukázková nabídka · DEMO</p>
  </div>
  <form class="find-p" id="p-hledat" role="tabpanel" aria-labelledby="t-koupit" data-hledat>
    <fieldset class="types"><legend class="sr">Typ nemovitosti</legend>
      ${TYPY.map(([v, t]) => `<label class="type"><input type="checkbox" name="typ" value="${v}">${typIco[v]}<span class="type-t">${t}</span><span class="type-n" data-n="${v}">0</span></label>`).join("\n      ")}
    </fieldset>
    <div class="flds">
      <label class="f f-lok"><span>Lokalita</span><select name="lok"><option value="">Celý kraj</option></select></label>
      <div class="f f-pair"><span id="l-cena">Cena</span><div><select name="cod" aria-label="Cena od"></select><select name="cdo" aria-label="Cena do"></select></div></div>
      <div class="f f-pair"><span>Plocha</span><div><select name="pod" aria-label="Plocha od"><option value="">od</option><option value="50">50 m²</option><option value="80">80 m²</option><option value="120">120 m²</option><option value="200">200 m²</option></select><select name="pdo" aria-label="Plocha do"><option value="">do</option><option value="80">80 m²</option><option value="120">120 m²</option><option value="200">200 m²</option><option value="300">300 m²</option></select></div></div>
      <button class="btn btn--p f-go" type="submit"><span data-go>Zobrazit nabídky</span> ${ar}</button>
    </div>
  </form>
  <form class="find-p find-p--sell" id="p-prodat" role="tabpanel" aria-labelledby="t-prodat" data-oceneni hidden>
    <fieldset class="types"><legend class="sr">Co prodáváte</legend>
      ${TYPY.map(([v, , t], i) => `<label class="type"><input type="radio" name="typ" value="${v}"${i === 0 ? " checked" : ""}>${typIco[v]}<span class="type-t">${t}</span></label>`).join("\n      ")}
    </fieldset>
    <div class="flds">
      <label class="f f-lok"><span>Lokalita</span><select name="lok">${lokOpts()}</select></label>
      <label class="f f-m2"><span>Plocha</span><input name="m2" type="number" inputmode="numeric" min="15" max="900" value="72" required><i>m²</i></label>
      <label class="f"><span>Stav</span><select name="stav"><option value="puvodni">Původní stav</option><option value="rekon" selected>Po rekonstrukci</option><option value="novo">Novostavba</option></select></label>
      <button class="btn btn--p f-go" type="submit">Spočítat odhad ${ar}</button>
    </div>
    <div class="sell-res" data-res hidden aria-live="polite">
      <p class="sell-v"><span>Orientační cena</span><b data-out="range">–</b></p>
      <p class="sell-n">Z průměrných cen v lokalitě (DEMO). Přesné ocenění po prohlídce do 48 hodin, zdarma.</p>
      <button class="btn btn--p" type="button" data-ocen>Chci přesné ocenění ${ar}</button>
    </div>
    <p class="sell-hint">Zdarma a bez e-mailu. Výsledek hned, přesné ocenění po prohlídce do 48 hodin.</p>
  </form>
</section>`;

// Karta odhadu (verze B, sekce O mně) – DCM technika „hlavní objekt = karta s číslem“
const odhadCard = () => `<form class="card ocen-b" data-oceneni data-live aria-label="Odhad prodejní ceny">
      <div class="card-h"><b>Odhad prodejní ceny</b><span class="tag">Modelový příklad</span></div>
      <input type="hidden" name="typ" value="byt">
      <label class="f"><span>Lokalita</span><select name="lok">${lokOpts()}</select></label>
      <label class="rng"><span>Plocha <output data-out="m2">72 m²</output></span><input name="m2" type="range" min="25" max="160" step="1" value="72"></label>
      <fieldset class="seg"><legend>Stav</legend>
        <label><input type="radio" name="stav" value="puvodni"><span>Původní</span></label>
        <label><input type="radio" name="stav" value="rekon" checked><span>Po rekonstrukci</span></label>
        <label><input type="radio" name="stav" value="novo"><span>Novostavba</span></label>
      </fieldset>
      <p class="big" aria-live="polite"><b data-out="mid">–</b></p>
      <dl class="rows">
        <div><dt>Průměr v lokalitě</dt><dd data-out="pm2">–</dd></div>
        <div><dt>Vliv stavu</dt><dd data-out="koef">–</dd></div>
        <div><dt>Realistické rozmezí</dt><dd data-out="range">–</dd></div>
      </dl>
      <button class="btn btn--p" type="button" data-ocen>Chci přesné ocenění ${ar}</button>
    </form>`;

const sections = () => `
<!-- DEMO, potvrdit s klientkou: všechny lhůty a čísla v pruhu -->
<section class="facts" aria-label="Jak pracuji v číslech">
  <div><b>Do 24 h</b><span>odpovím na každou zprávu</span></div>
  <div><b>48 h</b><span>přesné ocenění po prohlídce</span></div>
  <div><b>1 člověk</b><span>od nabídky po předání klíčů</span></div>
  <div><b>0 Kč</b><span>za ocenění a první konzultaci</span></div>
</section>

<section class="sec probs" aria-labelledby="h-probs">
  <h2 id="h-probs" class="h2">Tři chyby, které při prodeji<br>stojí nejvíc peněz. <em class="hl">A jak je řeším<i class="dot"></i></em></h2>
  <ol class="prob-list">
    <li><span class="n">01</span><h3>Špatně nastavená cena</h3><p>Příliš vysoko a inzerát zestárne, příliš nízko a přijdete o statisíce. Cenu stavím z <b>prodaných</b> nemovitostí ve vaší ulici, ne z nabídek, které visí půl roku.</p></li>
    <li><span class="n">02</span><h3>Slabá prezentace</h3><p>Tmavé fotky z mobilu prodávají pod cenou. Každá nemovitost u mě dostane profesionální fotky, půdorys a podle potřeby video nebo home staging.</p></li>
    <li><span class="n">03</span><h3>Chaos v papírech</h3><p>Katastr, energetický štítek, úschova kupní ceny, hypotéka kupujícího. Hlídám termíny i peníze a vy podepisujete jen hotové a zkontrolované.</p></li>
  </ol>
</section>

<section class="sec srv" id="sluzby" aria-labelledby="h-srv">
  <div class="sec-h"><h2 id="h-srv" class="h2">S čím vám pomůžu</h2><p>Prodávající i kupující u mě mají jednoho člověka a jedno telefonní číslo.</p></div>
  <!-- DEMO, potvrdit s klientkou: ceny a rozsah služeb -->
  <div class="srv-grid">
    <article class="srv-c srv-c--main"><span class="n">01</span><h3>Prodej bytu a domu</h3><p>Ocenění, příprava, fotky, inzerce na všech hlavních portálech, prohlídky, vyjednávání, smlouvy a úschova.</p><p class="from">od 3 % z kupní ceny</p><a class="btn btn--p" href="#kontakt" data-ocen>Chci prodat ${ar}</a></article>
    <article class="srv-c"><span class="n">02</span><h3>Koupě na míru</h3><p>Hledám i to, co ještě není v inzerci. Prověřím právní stav a pomůžu s cenou.</p><p class="from">dohodou</p><a class="lnk" href="#nabidka">Prohlédnout nabídku ${ar}</a></article>
    <article class="srv-c"><span class="n">03</span><h3>Pronájem</h3><p>Najdu a prověřím nájemníka, připravím smlouvu a předávací protokol.</p><p class="from">1 měsíční nájem</p><a class="lnk" href="#kontakt" data-zamer="pronajem">Pronajmout byt ${ar}</a></article>
    <article class="srv-c"><span class="n">04</span><h3>Ocenění</h3><p>Orientačně hned online, přesně po prohlídce do 48 hodin. Zdarma a bez závazku.</p><p class="from">zdarma</p><a class="lnk" href="#kontakt" data-ocen>Objednat ocenění ${ar}</a></article>
  </div>
</section>

<section class="sec offer" id="nabidka" aria-labelledby="h-offer">
  <div class="sec-h"><h2 id="h-offer" class="h2">Aktuální nabídka</h2><p class="note">Ukázková nabídka. Po spuštění se načítá sama z realitního systému Urbio.</p></div>
  <div class="filters" role="group" aria-label="Filtr nabídky">
    <div class="chips" role="radiogroup" aria-label="Prodej nebo pronájem">
      <button type="button" role="radio" aria-checked="true" data-rezim="vse">Vše</button>
      <button type="button" role="radio" aria-checked="false" data-rezim="prodej">Prodej</button>
      <button type="button" role="radio" aria-checked="false" data-rezim="pronajem">Pronájem</button>
    </div>
    <p class="f-sum" id="f-sum"></p>
    <button class="lnk f-reset" type="button" id="f-reset" hidden>Zrušit filtr</button>
    <a class="lnk" href="#najit">Upravit hledání ${ar}</a>
    <p class="count" aria-live="polite" id="f-count"></p>
  </div>
  <ul class="cards" id="cards"></ul>
  <div class="offer-cta"><p>Nenašli jste? Pošlu vám nové nabídky dřív, než se objeví na portálech.</p><a class="btn btn--o" href="#kontakt" data-zamer="koupit">Hlídat nabídky pro mě ${ar}</a></div>
</section>

<section class="sec me" id="simona" aria-labelledby="h-me">
  <figure class="me-ph"><img src="assets/img/simona.jpg" alt="Ing. Simona Svobodová (ilustrační fotka, nahradí se skutečnou)" width="880" height="1100" loading="lazy"></figure>
  <div class="me-txt">
    <p class="eyebrow">O mně</p>
    <h2 id="h-me" class="h2">Mluvíte přímo se mnou<i class="dot"></i></h2>
    <!-- DEMO, potvrdit s klientkou: životopis, roky praxe -->
    <p class="me-lead">Nejsem call centrum ani řetězec s desítkami makléřů. SVOBODOVA. GROUP jsem já, Simona. Kdo mi zavolá kvůli prodeji, se mnou projde i prohlídky, vyjednávání a podpis u notáře.</p>
    <p>Vystudovala jsem ekonomii, a tak u každé nemovitosti nejdřív počítám: za kolik se v okolí opravdu prodávalo, kolik stojí čekání a co se vyplatí opravit před prodejem. Teprve pak navrhnu cenu.</p>
    <blockquote>„Vyšší standard pro mě znamená, že víte, co se děje, aniž byste se museli ptát.“</blockquote>
    <div class="me-ct"><a class="btn btn--p" href="tel:${TEL_H}">${ico.tel} ${TEL}</a><a class="btn btn--o" href="mailto:${MAIL}">${ico.mail} Napsat e-mail</a></div>
  </div>
  <!--ME-EXTRA-->
</section>

<section class="sec steps" id="postup" aria-labelledby="h-steps">
  <div class="sec-h"><h2 id="h-steps" class="h2">Od prvního hovoru<br>po předání klíčů</h2><p>Pět kroků. U každého víte, co se děje a kdy přijde další.</p></div>
  <!-- DEMO, potvrdit s klientkou: lhůty -->
  <ol class="step-list">
    <li><span class="n">1</span><h3>Hovor</h3><p>15 minut, zdarma. Řeknete mi, co prodáváte a kdy potřebujete peníze.</p><small>Ještě tentýž den</small></li>
    <li><span class="n">2</span><h3>Prohlídka a ocenění</h3><p>Přijedu, projdu nemovitost i papíry a navrhnu cenu s důkazy z okolí.</p><small>Do 48 h</small></li>
    <li><span class="n">3</span><h3>Příprava</h3><p>Fotky, půdorys, popis a cílení na správné kupující.</p><small>Do 7 dní</small></li>
    <li><span class="n">4</span><h3>Prohlídky a vyjednávání</h3><p>Zájemce prověřím předem, nabídky vám pošlu přehledně vedle sebe.</p><small>Průběžně</small></li>
    <li><span class="n">5</span><h3>Smlouvy a klíče</h3><p>Rezervace, úschova u advokáta nebo notáře, vklad do katastru, předání.</p><small>Do vyplacení peněz</small></li>
  </ol>
</section>

<section class="sec revs" aria-labelledby="h-revs">
  <div class="sec-h"><h2 id="h-revs" class="h2">Co říkají klienti</h2><p>Kancelář startuje 1. 2. 2027. Sem přijdou doslovné recenze z Google profilu, s odkazem, žádné vymyšlené.</p></div>
  <!-- DEMO: místo pro recenze. Nevkládat vymyšlené. Po startu napojit Google profil (hodnocení + odkaz i do hero). -->
  <div class="rev-slots" aria-hidden="true"><div class="rev-slot"><span class="stars">★★★★★</span><i></i><i></i><i class="s"></i><small>Recenze z Googlu</small></div><div class="rev-slot"><span class="stars">★★★★★</span><i></i><i></i><i class="s"></i><small>Recenze z Googlu</small></div><div class="rev-slot"><span class="stars">★★★★★</span><i></i><i></i><i class="s"></i><small>Recenze z Googlu</small></div></div>
</section>

<section class="sec faq" aria-labelledby="h-faq">
  <h2 id="h-faq" class="h2">Pět otázek, než začneme</h2>
  <!-- DEMO, potvrdit s klientkou: odpovědi -->
  <div class="faq-list">
    <details><summary>Kolik stojí vaše služby?</summary><p>Ocenění a první konzultace jsou zdarma. Za prodej platíte provizi od 3 % z kupní ceny, až když se prodá. Pronájem stojí jeden měsíční nájem. Částku máte předem ve smlouvě.</p></details>
    <details><summary>Jak dlouho prodej trvá?</summary><p>Správně naceněný byt v Ostravě se obvykle prodá během několika týdnů. Konkrétní odhad pro vaši nemovitost dostanete s oceněním.</p></details>
    <details><summary>Musím podepsat exkluzivní smlouvu?</summary><p>Doporučuji ji, protože jen tak můžu nemovitost prezentovat jednotně a hlídat cenu. Délku a podmínky si nastavíme spolu a můžete ji ukončit.</p></details>
    <details><summary>Jaké doklady budu potřebovat?</summary><p>Stačí, co máte. Výpis z katastru, energetický štítek i potvrzení od SVJ obstarám a řeknu vám, co chybí.</p></details>
    <details><summary>Pomůžete i kupujícímu s hypotékou?</summary><p>Ano. Spolupracuji s nezávislými hypotečními poradci a hlídám, aby termíny banky seděly s kupní smlouvou.</p></details>
  </div>
</section>

<section class="sec contact" id="kontakt" aria-labelledby="h-ct">
  <div class="ct-txt">
    <h2 id="h-ct" class="h2">Nevíte, jak začít?<br>Napište mi<i class="dot"></i></h2>
    <p>Odpovím do 24 hodin, obvykle ještě týž den. Nebo zavolejte rovnou.</p>
    <a class="ct-tel" href="tel:${TEL_H}">${TEL}</a>
    <a class="ct-mail" href="mailto:${MAIL}">${MAIL}</a>
    <div class="ct-who"><img src="assets/img/simona.jpg" alt="" width="64" height="64"><span><b>Ing. Simona Svobodová</b>SVOBODOVA. GROUP, Ostrava</span></div>
  </div>
  <form class="ct-form" id="ct-form" novalidate>
    <fieldset class="seg seg--w"><legend>Chci</legend>
      <label><input type="radio" name="zamer" value="prodat" checked><span>Prodat</span></label>
      <label><input type="radio" name="zamer" value="koupit"><span>Koupit</span></label>
      <label><input type="radio" name="zamer" value="pronajem"><span>Pronajmout</span></label>
      <label><input type="radio" name="zamer" value="ocenit"><span>Ocenit</span></label>
    </fieldset>
    <div class="two">
      <label class="fld"><span>Jméno</span><input name="jmeno" autocomplete="name" required></label>
      <label class="fld"><span>Telefon</span><input name="tel" type="tel" autocomplete="tel" required pattern="[+0-9 ]{9,}"></label>
    </div>
    <label class="fld"><span>E-mail <small>(nepovinné)</small></span><input name="email" type="email" autocomplete="email"></label>
    <label class="fld"><span>Zpráva</span><textarea name="zprava" rows="4" placeholder="Např. byt 3+1, Poruba, chci prodat do léta."></textarea></label>
    <label class="agree"><input type="checkbox" name="souhlas" required><span>Souhlasím se zpracováním údajů kvůli odpovědi na dotaz.</span></label>
    <button class="btn btn--p btn--l" type="submit">Odeslat Simoně ${ar}</button>
    <p class="err" role="alert" hidden>Doplňte prosím jméno, telefon a souhlas.</p>
  </form>
  <div class="ct-thanks" hidden tabindex="-1"><h3>Děkuji, ozvu se do 24 hodin<i class="dot"></i></h3><p>V ukázce se zpráva nikam neodeslala. Na ostrém webu přijde Simoně e-mailem.</p></div>
</section>
</main>

<footer class="foot">
  <div class="foot-top">
    <a class="logo" href="#hlavni" aria-label="SVOBODOVA. GROUP"><svg><use href="#wm"/></svg></a>
    <p class="claim">Real estate for a higher standard.</p>
    <a class="btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma ${ar}</a>
  </div>
  <div class="foot-cols">
    <div><h3>Kontakt</h3><a href="tel:${TEL_H}">${TEL}</a><a href="mailto:${MAIL}">${MAIL}</a><span>Ostrava a okolí</span></div>
    <div><h3>Služby</h3><a href="#sluzby">Prodej</a><a href="#nabidka">Koupě</a><a href="#sluzby">Pronájem</a><a href="#kontakt" data-ocen>Ocenění</a></div>
    <!-- DEMO, potvrdit s klientkou: firma, IČO, sídlo -->
    <div><h3>Firma</h3><span>SVOBODOVA. GROUP s.r.o.</span><span>IČO doplníme</span><span>Zápis v obchodním rejstříku doplníme</span></div>
  </div>
  <p class="foot-b"><span>© 2027 SVOBODOVA. GROUP</span><span>Ochrana osobních údajů · Cookies</span><span>Ukázka webu: Le Artist</span></p>
</footer>

<div class="mbar"><a class="btn btn--o" href="tel:${TEL_H}">${ico.tel} Zavolat</a><a class="btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma</a></div>

<dialog class="dlg" id="dlg" aria-labelledby="d-title">
  <button class="dlg-x" type="button" data-close aria-label="Zavřít">×</button>
  <img id="d-img" src="" alt="" width="1448" height="1086">
  <div class="dlg-b">
    <p class="dlg-tag" id="d-tag"></p>
    <h2 id="d-title"></h2>
    <p class="dlg-price" id="d-price"></p>
    <dl class="dlg-specs" id="d-specs"></dl>
    <p id="d-text"></p>
    <div class="dlg-ct"><a class="btn btn--p" href="#kontakt" data-zamer="koupit" data-close>Domluvit prohlídku ${ar}</a><a class="btn btn--o" href="tel:${TEL_H}">${ico.tel} Zavolat Simoně</a></div>
  </div>
</dialog>
<script src="assets/js/v3.js" defer></script>
</body>
</html>
`;

const ORDER = {
  a: ["facts", "probs", "offer", "srv", "me", "steps", "revs", "faq", "contact"],
  b: ["me", "offer", "steps", "probs", "srv", "revs", "faq", "contact"],
  c: ["offer", "facts", "srv", "me", "probs", "steps", "faq", "contact"],
};
const all = sections();
const end = all.indexOf("</main>");
const chunks = all.slice(0, end).split(/\n(?=(?:<!--[^\n]*-->\n)?<section )/).map((c) => c.trim()).filter(Boolean);
const key = (c) => (c.match(/<section class="(?:sec )?(\w+)/) || [])[1];
const byKey = Object.fromEntries(chunks.map((c) => [key(c), c]));
for (const [k, v] of Object.entries(VAR)) {
  const body = ORDER[k].map((n) => byKey[n].replace("<!--ME-EXTRA-->", k === "b" ? odhadCard() : "")).join("\n\n");
  writeFileSync(join(root, v.file), head(v) + header() + "\n" + hero(k) + "\n" + finder() + "\n\n" + body + "\n" + all.slice(end));
}
console.log("ok: " + Object.values(VAR).map((v) => v.file).join(", "));
