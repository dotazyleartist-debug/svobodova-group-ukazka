// SVOBODOVA. GROUP – ukázka v6 (Le Artist, 2026-12-12). Generuje index.html.
// Spuštění: node src/build.mjs . Podklad směru: ../../02-navrhy/mark-styl-a-cesta-zakaznika.md
// Vše označené DEMO je ukázka – potvrdit s klientkou před spuštěním.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const TEL = "+420 778 033 655", TEL_H = "+420778033655", MAIL = "simona@svobodovagroup.cz";
const ar = '<i class="dot" aria-hidden="true"></i>';
const ico = {
  tel: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3h2.6l1.3 3.6-1.8 1.2a9 9 0 0 0 4.6 4.6l1.2-1.8 3.6 1.3v2.6A1.6 1.6 0 0 1 15.4 16 12.5 12.5 0 0 1 4 4.6 1.6 1.6 0 0 1 5.5 3z"/></svg>',
  mail: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="5" width="14" height="10" rx="1.5"/><path d="m3.5 6 6.5 5 6.5-5"/></svg>',
  ok: '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>',
};
const LOK = [["ostrava-centrum","Ostrava – centrum"],["poruba","Ostrava – Poruba"],["zabreh","Ostrava – Zábřeh a Hrabůvka"],["ostrava-jih","Ostrava – ostatní části"],["frydek","Frýdek-Místek"],["havirov","Havířov a Karviná"],["opava","Opava"],["okoli","Obce v okolí Ostravy"]];
const lokOpts = (sel = "poruba") => LOK.map(([v, t]) => `<option value="${v}"${v === sel ? " selected" : ""}>${t}</option>`).join("");

const VAR = { file: "index.html", body: "v5", title: "Prodej bytu a domu v Ostravě – Ing. Simona Svobodová | SVOBODOVA. GROUP" };

const head = (v) => `<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${v.title}</title>
<!-- DEMO, potvrdit: lhůta 48 h, výpověď bez sankce -->
<meta name="description" content="Prodám váš byt nebo dům v Ostravě a okolí. Ocenění s rozborem prodejů v okolí do 48 hodin zdarma, provize až z kupní ceny, smlouva s výpovědí bez sankce.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/space-grotesk-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/jakarta-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/mrs-saint-delafield-latin.woff2" crossorigin>
<link rel="preload" as="image" href="assets/video/hero-v5.jpg" media="(min-width:761px)" fetchpriority="high">
<link rel="preload" as="image" href="assets/video/hero-v5-mobil.jpg" media="(max-width:760px)" fetchpriority="high">
<link rel="stylesheet" href="assets/css/fonts-v5.css">
<link rel="stylesheet" href="assets/css/tokens-v5.css">
<link rel="stylesheet" href="assets/css/v5.css">
</head>
<body class="${v.body}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="wm" viewBox="0 0 236 44">
    <text x="0" y="22" font-family="Jost" font-size="24" font-weight="500" textLength="212" lengthAdjust="spacing" fill="currentColor">SVOBODOVA</text>
    <circle cx="226" cy="20" r="2.6" fill="currentColor"/>
    <text x="1" y="42" font-family="Jost" font-size="13" font-weight="500" textLength="104" lengthAdjust="spacing" fill="currentColor">GROUP</text>
  </symbol>
</svg>
<a class="skip" href="#hlavni">Přeskočit na obsah</a>
<div class="demo-bar" role="note"><span>Ukázka webu · v6</span><nav aria-label="Odkazy ukázky"><a href="brand-guide.html">Brand manuál</a></nav></div>
`;

const header = () => `<header class="top" id="top">
  <a class="logo" href="#hlavni" aria-label="SVOBODOVA. GROUP – úvod"><svg><use href="#wm"/></svg></a>
  <nav class="nav" id="nav" aria-label="Hlavní">
    <a href="#nabidka">Nabídka</a>
    <a href="#sluzby">Prodej a pronájem</a>
    <a href="#simona">O mně</a>
    <a href="#zavazek">Závazek</a>
    <a href="#kontakt">Kontakt</a>
    <a class="nav-cta btn btn--p" href="#najit" data-goto="prodat">Ocenění zdarma ${ar}</a>
  </nav>
  <a class="top-tel" href="tel:${TEL_H}">${ico.tel}<span>${TEL}</span></a>
  <a class="top-cta btn btn--p" href="#najit" data-goto="prodat">Ocenění zdarma ${ar}</a>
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

// HERO v5: fotka/video = celé pozadí, vlevo slib na bílém přechodu, pauza vpravo dole, panel přesahuje spodek. Reduced motion = poster.
const hero = () => `<section class="hero" aria-labelledby="h1">
  <div class="hero-media" aria-hidden="true">
    <picture class="hero-poster"><source media="(max-width:760px)" srcset="assets/video/hero-v5-mobil.jpg"><img src="assets/video/hero-v5.jpg" alt="" width="2400" height="1350" fetchpriority="high"></picture>
    <video class="hero-video" muted loop playsinline preload="none" data-d="assets/video/hero-v5" data-m="assets/video/hero-v5-mobil"></video>
  </div>
  <div class="hero-in">
    <!-- DEMO, potvrdit: strop 8 nemovitostí, cena z realizovaných prodejů, lhůta 48 h, fotky a půdorys, výpověď bez sankce, provize 3 %, garance neprodám = 0 Kč, odpověď do 24 h -->
    <h1 id="h1"><span class="h1-t">Prodám váš byt nebo dům v Ostravě</span> <span class="sub">Za cenu, kterou vám nejdřív doložím</span></h1>
    <p class="lead">Prodávám osobně a najednou nejvýš 8 nemovitostí. Na tu vaši mám proto čas od ocenění po klíče. Cenu stavím z toho, za kolik se u vás opravdu prodávalo, ne z inzerátů.</p>
    <ul class="checks dots">
      <li>Ocenění s rozborem prodejů v okolí do 48&nbsp;hodin, zdarma</li>
      <li>Fotky od fotografa a půdorys v ceně, ne navíc</li>
      <li>Smlouvu můžete vypovědět kdykoli, bez sankce</li>
    </ul>
    <p class="price">provize <strong>3&nbsp;%</strong> · platíte až z kupní ceny, předem nic</p>
    <div class="ctas">
      <a class="btn btn--p" href="#najit" data-goto="prodat">Chci ocenění zdarma ${ar}</a>
      <a class="lnk-u" href="#nabidka">Prohlédnout nabídku ${ar}</a>
    </div>
    <p class="proof"><b>Ručím písemně:</b> když neprodám, nezaplatíte ani korunu · odpověď do 24&nbsp;h</p>
  </div>
  <button class="hero-pause" type="button" aria-pressed="false" aria-label="Pozastavit video" hidden><span class="hp-i" aria-hidden="true"></span></button>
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
      <!-- DEMO, potvrdit: zdroj průměrných cen, lhůta 48 h -->
      <p class="sell-n">Odhad z průměrných cen v lokalitě. Přesnou cenu vám doložím prodeji z okolí do 48&nbsp;hodin po prohlídce.</p>
      <button class="btn btn--p" type="button" data-ocen>Chci přesné ocenění ${ar}</button>
    </div>
    <p class="sell-hint">Zdarma, bez e-mailu, výsledek hned.</p>
  </form>
</section>`;

const sections = () => `
<!-- DEMO, potvrdit: všechna čtyři čísla v pruhu -->
<section class="facts" aria-label="Jak pracuji v číslech">
  <div><b>8</b><span>nemovitostí prodávám najednou. Víc ne.</span></div>
  <div><b>48&nbsp;h</b><span>ocenění s rozborem prodejů v okolí</span></div>
  <div><b>Každý pátek</b><span>report: prohlídky, zájemci, nabídky</span></div>
  <div><b>0&nbsp;Kč</b><span>zaplatíte, dokud se neprodá</span></div>
</section>

<section class="sec probs" aria-labelledby="h-probs">
  <p class="eyebrow">Kde se ztrácí peníze</p>
  <h2 id="h-probs" class="h2">Tady prodávající tratí nejvíc</h2>
  <ol class="prob-list">
    <li><span class="n">01</span><h3>Cena od oka</h3><p>Moc vysoko a inzerát zestárne. Pak přijde sleva větší, než bylo nutné. Moc nízko a přijdete o statisíce. Cenu proto nejdřív doložím prodeji z okolí a teprve pak navrhnu.</p></li>
    <!-- DEMO, potvrdit: fotky a půdorys v ceně -->
    <li><span class="n">02</span><h3>Fotky z mobilu</h3><p>Kupující se rozhoduje během pár vteřin na portálu. Každá nemovitost u mě dostane fotky od fotografa a půdorys. Platíte je z provize, ne navíc.</p></li>
    <!-- DEMO, potvrdit: páteční report -->
    <li><span class="n">03</span><h3>Ticho po podpisu</h3><p>Smlouva podepsaná a makléř se ozve za měsíc. U mě dostanete každý pátek report: kolik bylo prohlídek, co zájemci řekli, jaké přišly nabídky.</p></li>
  </ol>
</section>

<section class="sec srv" id="sluzby" aria-labelledby="h-srv">
  <div class="sec-h"><div><p class="eyebrow">Služby</p><h2 id="h-srv" class="h2">Prodám, najdu, pronajmu, ocením</h2></div><p>Na všechno jeden člověk a jedno telefonní číslo.</p></div>
  <!-- DEMO, potvrdit: rozsah, provize, právní servis a úschova (přes koho), služba pro kupující, ceny, lhůta ocenění -->
  <div class="srv-grid">
    <article class="srv-c srv-c--main"><span class="n">01</span><h3>Prodej bytu a domu</h3><p>Od ocenění po klíče. Každá nemovitost dostane:</p>
      <ul class="dots">
        <li>ocenění s rozborem prodejů v okolí</li>
        <li>fotky od fotografa a půdorys</li>
        <li>inzerci na hlavních realitních portálech</li>
        <li>prohlídky a vyjednávání se mnou osobně</li>
        <li>kupní smlouvu, úschovu kupní ceny a návrh na vklad do katastru</li>
        <li>report každý pátek až do prodeje</li>
      </ul>
      <p class="from">3&nbsp;% z kupní ceny, až po prodeji</p><a class="btn btn--p" href="#kontakt" data-ocen>Chci prodat ${ar}</a></article>
    <article class="srv-c"><span class="n">02</span><h3>Hledání nemovitosti</h3><p>Řeknete mi, co hledáte a kolik můžete dát. Hlídám i nabídky, které ještě nejsou na portálech. Před rezervací prověřím list vlastnictví.</p><p class="from">dohodou</p><a class="lnk" href="#nabidka">Prohlédnout nabídku ${ar}</a></article>
    <article class="srv-c"><span class="n">03</span><h3>Pronájem</h3><p>Najdu nájemníka a prověřím ho. Připravím nájemní smlouvu a předávací protokol s fotkami.</p><p class="from">1 měsíční nájem</p><a class="lnk" href="#kontakt" data-zamer="pronajem">Pronajmout byt ${ar}</a></article>
    <article class="srv-c"><span class="n">04</span><h3>Ocenění</h3><p>Orientačně hned tady na webu. Přesně do 48&nbsp;hodin po prohlídce, s prodeji z okolí na papíře. Zdarma a bez závazku.</p><p class="from">zdarma</p><a class="lnk" href="#kontakt" data-ocen>Objednat ocenění ${ar}</a></article>
  </div>
</section>

<section class="sec offer" id="nabidka" aria-labelledby="h-offer">
  <div class="sec-h"><div><p class="eyebrow">Nabídka</p><h2 id="h-offer" class="h2">Právě prodávám</h2></div><!-- DEMO, potvrdit: Urbio --><p class="note">Ukázková nabídka. Po spuštění se načítá přímo z realitního systému Urbio. Vidíte tu totéž co na portálech. Prodávám najednou nejvýš 8 nemovitostí, a to je záměr: každé se věnuji osobně. Volná místa: 4 z 8.</p></div>
  <div class="filters" role="group" aria-label="Filtr nabídky">
    <div class="chips" role="radiogroup" aria-label="Prodej nebo pronájem">
      <button type="button" role="radio" aria-checked="true" data-rezim="prodej">Prodej</button>
      <button type="button" role="radio" aria-checked="false" data-rezim="pronajem">Pronájem</button>
    </div>
    <p class="f-sum" id="f-sum"></p>
    <button class="lnk f-reset" type="button" id="f-reset" hidden>Zrušit filtr</button>
    <a class="lnk" href="#najit">Upravit hledání ${ar}</a>
    <p class="count" aria-live="polite" id="f-count"></p>
  </div>
  <ul class="cards" id="cards"></ul>
  <!-- DEMO, potvrdit: přednostní rozesílka nových nabídek -->
  <div class="offer-cta"><p>Nenašli jste? Nové nabídky vám pošlu dřív, než je zveřejním na portálech.</p><a class="btn btn--o" href="#kontakt" data-zamer="koupit">Hlídat nabídky pro mě ${ar}</a></div>
</section>

<section class="sec me" id="simona" aria-labelledby="h-me">
  <figure class="me-ph"><img src="assets/img/simona.jpg" alt="Ing. Simona Svobodová" width="880" height="1100" loading="lazy"><figcaption class="cap">Ing. Simona Svobodová · SVOBODOVA. GROUP, Ostrava</figcaption></figure>
  <!-- DEMO: ilustrační fotka, nahradí se skutečnou portrétní fotkou klientky -->
  <div class="me-txt">
    <p class="eyebrow">O mně</p>
    <h2 id="h-me" class="h2">Za každý prodej ručím osobně</h2>
    <p class="me-lead">SVOBODOVA. GROUP jsem já, Ing. Simona Svobodová. Firmu otevírám 1.&nbsp;února 2027 a dala jsem jí své jméno. Ne náhodou.</p>
    <!-- DEMO, potvrdit: prohlídky osobně, strop 8 nemovitostí -->
    <p>Kdo mi zavolá kvůli prodeji, mluví se mnou až po podpis smlouvy. Prohlídky dělám já. Vyjednávám já. Telefon zvedám já. Proto beru nejvýš 8 nemovitostí najednou.</p>
    <p>Hodnocení od klientů zatím nemám a nebudu je předstírat. Místo nich vám dám podmínky do smlouvy. Černé na bílém.</p>
    <!-- DOPLNIT (jen po potvrzení klientkou): obor studia a předchozí praxe, jedna věta -->
    <!-- DEMO, potvrdit: citát, jsou to její slova? -->
    <blockquote>„Vyšší standard pro mě znamená, že víte, co se děje, aniž byste se museli ptát.“</blockquote>
    <!-- DEMO: podpis sazbou, sken dodá klientka -->
    <p class="sign" role="img" aria-label="Podpis: Simona Svobodová">Simona Svobodová</p>
    <div class="me-ct"><a class="btn btn--p" href="tel:${TEL_H}">${ico.tel} ${TEL}</a><a class="btn btn--o" href="mailto:${MAIL}">${ico.mail} Napsat e-mail</a></div>
  </div>
  <!--ME-EXTRA-->
</section>

<section class="sec steps" id="postup" aria-labelledby="h-steps">
  <div class="sec-h"><div><p class="eyebrow">Postup</p><h2 id="h-steps" class="h2">Pět kroků od hovoru po klíče</h2></div><p>U každého kroku víte, kdy přijde další.</p></div>
  <!-- DEMO, potvrdit: všechny lhůty; kdo platí energetický štítek -->
  <ol class="step-list">
    <li><span class="n">01</span><h3>Hovor</h3><p>15&nbsp;minut, zdarma. Řeknete mi, co prodáváte a kdy potřebujete peníze.</p><small>Týž pracovní den</small></li>
    <li><span class="n">02</span><h3>Prohlídka a ocenění</h3><p>Přijedu a projdu nemovitost i papíry. Cenu navrhnu s prodeji z okolí na papíře.</p><small>Do 48&nbsp;h</small></li>
    <li><span class="n">03</span><h3>Příprava</h3><p>Fotky, půdorys, popis. Energetický štítek, pokud chybí.</p><small>Do 7&nbsp;dní od podpisu</small></li>
    <li><span class="n">04</span><h3>Prohlídky a vyjednávání</h3><p>Zájemce prověřím předem. Nabídky vám pošlu vedle sebe. Rozhodujete vy.</p><small>Report každý pátek</small></li>
    <li><span class="n">05</span><h3>Smlouvy a klíče</h3><p>Rezervace, kupní smlouva, úschova, vklad do katastru, předání.</p><small>Až do vyplacení peněz</small></li>
  </ol>
</section>

<section class="sec commit" id="zavazek" aria-labelledby="h-commit">
  <!-- DEMO, potvrdit: všechny čtyři závazky (právní kontrola smlouvy) -->
  <div class="cm-head">
    <span class="seal" aria-hidden="true">Písemně</span>
    <div><p class="eyebrow">Bez referencí, zato písemně</p><h2 id="h-commit" class="h2">Co vám podepíšu</h2>
    <p class="cm-intro">Nová firma nemá reference od klientů. Já mám tyhle čtyři body. Dávám je do smlouvy, ne do reklamy.</p></div>
  </div>
  <ol class="cm-list">
    <li><span class="n">01</span><h3>Neprodám, neplatíte</h3><p>Provize je jen z kupní ceny. Když se nemovitost neprodá, nezaplatíte nic. Ani fotky, ani inzerci.</p></li>
    <li><span class="n">02</span><h3>Odejít můžete kdykoli</h3><p>Exkluzivní smlouva na 3&nbsp;měsíce, výpověď 14&nbsp;dní. Bez sankce a bez udání důvodu.</p></li>
    <li><span class="n">03</span><h3>Cenu bez vás nezměním</h3><p>Každou úpravu ceny vám předem zdůvodním čísly z reportu. Bez vašeho podpisu se nemění.</p></li>
    <li><span class="n">04</span><h3>Ozvu se do 24&nbsp;hodin</h3><p>Na každou zprávu a zmeškaný hovor v pracovní dny. Když to nestihnu, napíšu, kdy se ozvu.</p></li>
  </ol>
  <div class="cm-sign">
    <!-- DEMO: podpis sazbou, sken dodá klientka -->
    <p class="sign" role="img" aria-label="Podpis: Simona Svobodová">Simona Svobodová</p>
    <!-- DEMO, potvrdit: funkce „jednatelka“ podle právní formy -->
    <p class="cm-who">Ing. Simona Svobodová, jednatelka SVOBODOVA. GROUP</p>
  </div>
  <!-- DEMO, potvrdit: počet míst, sleva; počítadlo musí být pravdivé a ručně aktualizované -->
  <div class="founders">
    <div><h3>Zakládající klienti 2027</h3><p>Prvních 10 prodávajících, kteří se mnou podepíšou smlouvu, platí provizi 2,5&nbsp;% místo 3&nbsp;%.</p><p class="fn"><b>Volná místa: 10 z 10</b><small>Platí pro smlouvy podepsané od 1.&nbsp;2.&nbsp;2027.</small></p></div>
    <a class="btn btn--p" href="#kontakt" data-zamer="prodat">Chci být mezi prvními ${ar}</a>
  </div>
</section>

<section class="sec faq" aria-labelledby="h-faq">
  <div><p class="eyebrow">Časté otázky</p>
  <h2 id="h-faq" class="h2">Na tohle se ptáte nejčastěji</h2></div>
  <!-- DEMO, potvrdit: všechny odpovědi (3 %, 3 měsíce, 14 dní, 30 dní, 48 h, kdo platí štítek) -->
  <div class="faq-list">
    <details><summary>Jste nová firma. Proč bych vám měl věřit?</summary><p>Hodnocení od klientů zatím nemám a vymýšlet je nebudu. Proto dávám podmínky do smlouvy: neprodám, neplatíte. Smlouvu vypovíte bez sankce. Každý pátek dostanete report. Zavolejte a ptejte se na cokoli, než něco podepíšete.</p></details>
    <details><summary>Kolik zaplatím a kdy?</summary><p>Ocenění a první hovor jsou zdarma. Za prodej platíte provizi 3&nbsp;% z kupní ceny, až když se prodá. Pronájem stojí jeden měsíční nájem. Částku máte předem ve smlouvě.</p></details>
    <details><summary>Musím podepsat exkluzivní smlouvu?</summary><p>Ano, na 3&nbsp;měsíce. Jen tak můžu nemovitost prezentovat jednotně a hlídat cenu. Vypovědět ji můžete kdykoli se lhůtou 14&nbsp;dní. Bez sankce.</p></details>
    <details><summary>Jak rychle prodáte?</summary><p>Termín od stolu neslíbím. S oceněním do 48&nbsp;hodin dostanete i to, jak dlouho se podobné nemovitosti u vás prodávaly. A každý pátek uvidíte, jak to jde.</p></details>
    <details><summary>Co když se nemovitost nebude prodávat?</summary><p>Po 30&nbsp;dnech spolu projdeme report: prohlídky, reakce zájemců, nabídky. Navrhnu změnu – prezentace, cílení, nebo cena. Rozhodujete vy. Cenu bez vašeho souhlasu nesnížím.</p></details>
    <details><summary>Jaké doklady budu potřebovat?</summary><p>Stačí, co máte doma. Výpis z katastru, energetický štítek i potvrzení od SVJ obstarám. Řeknu vám, co ještě chybí.</p></details>
  </div>
</section>

<section class="sec contact" id="kontakt" aria-labelledby="h-ct">
  <div class="ct-txt">
    <h2 id="h-ct" class="h2">Řekněte mi, co prodáváte</h2>
    <!-- DEMO, potvrdit: lhůty -->
    <p>Ozvu se do 24&nbsp;hodin, v pracovní dny obvykle týž den. Prvních 15&nbsp;minut hovoru je zdarma a k ničemu vás nezavazuje.</p>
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
    <label class="fld"><span>Zpráva</span><textarea name="zprava" rows="4" placeholder="Např. byt 3+1 v Porubě, chci prodat do léta."></textarea></label>
    <!-- Checkbox souhlasu vs. jen informace: ověřit skillem web-legal-compliance-cz -->
    <label class="agree"><input type="checkbox" name="souhlas" required><span>Vaše údaje použiji jen k odpovědi na tento dotaz. Víc v zásadách ochrany osobních údajů.</span></label>
    <button class="btn btn--p btn--l" type="submit">Odeslat Simoně ${ar}</button>
    <p class="err" role="alert" hidden>Doplňte prosím jméno a telefon, ať vám můžu zavolat.</p>
  </form>
  <div class="ct-thanks" hidden tabindex="-1"><h3>Děkuji, mám to</h3><p>Ozvu se do 24&nbsp;hodin z čísla +420 778 033 655. Ať víte, komu to zvedáte.</p><p><small>V ukázce se zpráva nikam neodeslala.</small></p></div>
</section>
</main>

<footer class="foot">
  <div class="foot-top">
    <a class="logo" href="#hlavni" aria-label="SVOBODOVA. GROUP"><svg><use href="#wm"/></svg></a>
    <p class="claim">Prodej bytů a domů v Ostravě. Osobně a písemně.</p>
    <a class="btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma ${ar}</a>
  </div>
  <div class="foot-cols">
    <div><h3>Kontakt</h3><a href="tel:${TEL_H}">${TEL}</a><a href="mailto:${MAIL}">${MAIL}</a><span>Ostrava a okolí</span></div>
    <div><h3>Služby</h3><a href="#sluzby">Prodej</a><a href="#nabidka">Koupě</a><a href="#sluzby">Pronájem</a><a href="#kontakt" data-ocen>Ocenění</a></div>
    <!-- DEMO, potvrdit: právní forma, IČO, sídlo, zápis v rejstříku -->
    <div><h3>Firma</h3><span>SVOBODOVA. GROUP</span><span>Ostrava, údaje o společnosti budou doplněny</span></div>
  </div>
  <p class="foot-b"><span>© 2027 SVOBODOVA. GROUP</span><span>Ochrana osobních údajů · Cookies</span><span>Web: Le Artist</span></p>
</footer>

<div class="mbar"><a class="btn btn--o" href="tel:${TEL_H}">${ico.tel} Zavolat</a><a class="btn btn--p" href="#kontakt" data-ocen>Ocenění zdarma</a></div>

<dialog class="dlg" id="dlg" aria-labelledby="d-title">
  <button class="dlg-x" type="button" data-close aria-label="Zavřít">×</button>
  <img id="d-img" alt="" width="1448" height="1086">
  <div class="dlg-b">
    <p class="dlg-tag" id="d-tag"></p>
    <h2 id="d-title"></h2>
    <p class="dlg-price" id="d-price"></p>
    <dl class="dlg-specs" id="d-specs"></dl>
    <p id="d-text"></p>
    <div class="dlg-ct"><a class="btn btn--p" href="#kontakt" data-zamer="koupit" data-close>Domluvit prohlídku ${ar}</a><a class="btn btn--o" href="tel:${TEL_H}">${ico.tel} Zavolat Simoně</a></div>
  </div>
</dialog>
<script src="assets/js/v5.js" defer></script>
</body>
</html>
`;

const ORDER = ["offer", "facts", "me", "probs", "srv", "steps", "commit", "faq", "contact"];
const all = sections();
const end = all.indexOf("</main>");
const chunks = all.slice(0, end).split(/\n(?=(?:<!--[^\n]*-->\n)?<section )/).map((c) => c.trim()).filter(Boolean);
const key = (c) => (c.match(/<section class="(?:sec )?(\w+)/) || [])[1];
const byKey = Object.fromEntries(chunks.map((c) => [key(c), c]));
const body = ORDER.map((n) => byKey[n].replace("<!--ME-EXTRA-->", "")).join("\n\n");
writeFileSync(join(root, VAR.file), head(VAR) + header() + "\n" + hero() + "\n" + finder() + "\n\n" + body + "\n" + all.slice(end));
console.log("ok: " + VAR.file);
