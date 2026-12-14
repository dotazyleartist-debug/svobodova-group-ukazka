// v31: generátor všech stránek. Jazyk podle Markových webů DCM účto a Notia (09-pokusy/v31/jazyk.md).
// Obsah a fakta převzaté z v30 (head, JSON-LD, právní texty se čtou z v30/*.html). Spuštění z kořene repa: node v31/_build.mjs
import fs from "fs";
const V = "v31", BASE = `/svobodova-group-ukazka/${V}/`;
const rd = f => fs.readFileSync(f, "utf8");
const TEL = "778&nbsp;033&nbsp;655", TELH = "tel:+420778033655";
const ARR = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHK = '<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PH = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.6 2.8 4.4 3.4c-.8.2-1.3 1-1.2 1.8.9 6 5.6 10.7 11.6 11.6.8.1 1.6-.4 1.8-1.2l.6-2.2-3.4-1.6-1.5 1.5a8.5 8.5 0 0 1-4.5-4.5l1.5-1.5L7.8 4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const btn = (href, txt, cls = "") => `<a class="btn ${cls}" href="${href}">${txt}${ARR}</a>`;
const WM = (tag = "a") => `<${tag} class="wm"${tag === "a" ? ' href="./" aria-label="SVOBODOVA. GROUP, úvod"' : ""}>SVOBODOVA<span class="wm__d">.</span> <span class="wm__g">GROUP</span></${tag}>`;

// ---------- hlavička / patička ----------
const NAV = [["./#nabidka", "Nabídka"], ["oceneni.html", "Ocenění"], ["./#prodej", "Jak prodáváme"], ["./#standard", "Standard"], ["o-kancelari.html", "O kanceláři"], ["kontakt.html", "Kontakt"]];
const HLAVICKA = `<a class="skip" href="#obsah">Přeskočit na obsah</a>
<header class="hd">
  <div class="hd__in">
    ${WM()}
    <nav class="hd__nav" aria-label="Hlavní navigace">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    <div class="hd__r">
      <a class="hd__tel" href="${TELH}" aria-label="Zavolat 778 033 655">${PH}<span>${TEL}</span></a>
      ${btn("oceneni.html", "Zjistit cenu", "btn--s hd__cta")}
      <button class="hd__menu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    </div>
  </div>
</header>
<dialog class="menu" id="menu" aria-label="Menu">
  <div class="menu__top">${WM("p")}<button class="menu__x" type="button">Zavřít</button></div>
  <nav aria-label="Menu">${NAV.concat([["./#otazky", "Otázky"]]).map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
  ${btn("oceneni.html", "Zjistit cenu nemovitosti", "menu__cta")}
  <a class="menu__tel" href="${TELH}">${TEL}</a>
</dialog>`;

const PATICKA = `<footer class="ft">
  <div class="ft__band"><div class="w ft__bg">
    <div><p class="ft__claim">Chcete vědět, kolik <u>váš byt</u> stojí?</p><div class="ft__ba">${btn("oceneni.html", "Objednat ocenění zdarma", "btn--w")}</div></div>
    <div class="ft__bk"><small>Telefon</small><a href="${TELH}">${TEL}</a><small>Kdy volat</small><span>po–pá 8–19 h, zvedá Simona</span><small>Působnost</small><span>Ostrava a&nbsp;okolí</span></div>
  </div></div>
  <div class="w ft__g">
    <div class="ft__b">${WM("p")}<p>Realitní kancelář v&nbsp;Ostravě. Prodej, ocenění, nákup a&nbsp;pronájem bytů, domů a&nbsp;pozemků.</p></div>
    <div><p class="ft__h">Web</p><ul>${[["./#nabidka", "Nabídka"], ["oceneni.html", "Ocenění zdarma"], ["./#prodej", "Jak prodáváme"], ["./#provize", "Provize"], ["o-kancelari.html#standard", "Standard D1–D7"], ["./#otazky", "Otázky"]].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
    <div><p class="ft__h">Kancelář</p><ul><li><a href="o-kancelari.html">O kanceláři</a></li><li><a href="kontakt.html">Kontakt</a></li><li><a href="ochrana-osobnich-udaju.html">Ochrana osobních údajů</a></li><li><a href="cookies.html">Cookies</a></li></ul></div>
    <div><p class="ft__h">Kontakt</p><p class="ft__tel"><a href="${TELH}">+420 ${TEL}</a></p><p>Simona Svobodová<br>po–pá 8–19 h · Ostrava a&nbsp;okolí</p></div>
  </div>
  <div class="w ft__s">
    <p>© 2027 SVOBODOVA. GROUP · Ing. Simona Svobodová · IČO a&nbsp;sídlo doplníme · Web: LE Artist</p>
    <p>Náhled v31: portrét a&nbsp;nabídky jsou zástupné. Podmínky (provize, lhůty, závazky D1–D7, osobní odpovědnost majitelky) a&nbsp;čísla jsou ukázková, potvrdí je kancelář. Orientační cena nenahrazuje znalecký posudek. Foto Ostrava: CsuklosTrolibusz, Oleksandr Dede, Palickap (CC BY-SA 4.0), Aktron (CC BY 3.0), Wikimedia Commons; interiéry Unsplash, ilustrační.</p>
  </div>
</footer>`;

// ---------- sdílené bloky ----------
const CALC = (cta = "oceneni.html#form") => `<form class="calc" data-calc aria-labelledby="calc-t">
  <div class="calc__hd"><h2 id="calc-t" class="calc__t">Kolik stojí vaše nemovitost?</h2><p class="calc__s">Rozpětí podle prodejů v&nbsp;dané čtvrti</p></div>
  <div class="calc__f">
    <label class="fld"><span>Co prodáváte</span><select name="typ" class="c-t"><option value="byt" selected>byt</option><option value="dum">dům</option><option value="pozemek">pozemek</option></select></label>
    <label class="fld"><span>Čtvrť</span><select class="c-o"><option value="62000">Moravská Ostrava</option><option value="56000" selected>Poruba</option><option value="52000">Zábřeh</option><option value="50000">Výškovice</option><option value="47000">Hrabůvka</option><option value="44000">Vítkovice</option></select></label>
    <label class="fld fld--n"><span>Plocha v m²</span><input class="c-m" type="number" inputmode="numeric" min="15" max="250" value="68"></label>
  </div>
  <div class="calc__r" aria-live="polite">
    <p class="calc__k">Orientační cena</p>
    <p class="calc__v c-v">3,54 – 4,07 mil. Kč</p>
    <p class="calc__m c-x">56&nbsp;000 Kč za m² v&nbsp;čtvrti Poruba</p>
    <p class="calc__dum" hidden>U&nbsp;domů a&nbsp;pozemků rozhoduje parcela, stav a&nbsp;přístup. Cenu určíme po prohlídce, také zdarma.</p>
  </div>
  ${btn(cta, "Chci písemné ocenění", "btn--f")}
  <p class="calc__n">Ukázková data. Ceny za m² potvrdí kancelář před spuštěním 1.&nbsp;2.&nbsp;2027.</p>
</form>`;

const FORM = (h2 = "Napište, nebo zavolejte.", intro = "Telefon zvedá Simona, po–pá 8–19&nbsp;h. Ozveme se do 24 hodin.") => `<section class="sec kon" id="kontakt" aria-labelledby="h-kon">
  <div class="w kon__g">
    <div class="kon__l">
      <p class="eb">Kontakt</p>
      <h2 id="h-kon">${h2}</h2>
      <p>${intro}</p>
      <a class="kon__tel" href="${TELH}">${TEL}</a>
      <ul class="chk">
        <li>${CHK}<span><b>do 24 h</b> zavoláme a&nbsp;domluvíme prohlídku</span></li>
        <li>${CHK}<span><b>do 48 h</b> cena písemně, s&nbsp;prodeji z&nbsp;katastru</span></li>
        <li>${CHK}<span><b>před podpisem</b> vzor smlouvy, výpověď kdykoli bez sankce</span></li>
        <li>${CHK}<span><b>každý pátek</b> report o&nbsp;zájemcích a&nbsp;prohlídkách</span></li>
      </ul>
    </div>
    <form class="form" id="form" novalidate aria-labelledby="h-kon">
      <fieldset class="seg"><legend>Chci</legend>
        ${["Prodat", "Ocenit", "Koupit", "Pronajmout"].map((t, i) => `<label><input type="radio" name="chci" value="${t.toLowerCase()}"${i === 0 ? " checked" : ""}><span>${t}</span></label>`).join("")}
      </fieldset>
      <div class="form__2">
        <label class="f"><span>Jméno</span><input name="jmeno" autocomplete="name" required aria-describedby="e-j"><small class="err" id="e-j" hidden>Doplňte prosím jméno, ať víme, koho oslovit.</small></label>
        <label class="f"><span>Telefon</span><input name="tel" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="e-t"><small class="err" id="e-t" hidden>Doplňte prosím telefon (alespoň 9 číslic).</small></label>
      </div>
      <label class="f"><span>E-mail <em>nepovinné</em></span><input name="email" type="email" autocomplete="email" aria-describedby="e-e"><small class="err" id="e-e" hidden>Zkontrolujte prosím e-mail, například jmeno@domena.cz.</small></label>
      <label class="f"><span>Zpráva <em>nepovinné</em></span><textarea name="zprava" rows="3" placeholder="Např. byt 3+1 v Porubě, chci vědět cenu"></textarea></label>
      <button class="btn btn--f" type="submit">Odeslat zprávu${ARR}</button>
      <p class="form__gd">Údaje použijeme jen k&nbsp;odpovědi. Podrobnosti v&nbsp;<a href="ochrana-osobnich-udaju.html">zásadách ochrany osobních údajů</a>.</p>
      <div class="form__ok" hidden tabindex="-1"><p class="big">Zpráva je odeslána, děkujeme.</p><p>Ozveme se do 24 hodin z&nbsp;čísla ${TEL}. V&nbsp;ukázce se zpráva nikam neodeslala.</p></div>
    </form>
  </div>
</section>`;

const STD = [
  ["d1", "D1", "Firma, kterou najdete v&nbsp;ARES", "ARES · IČO kanceláře", "Zadejte naše IČO do rejstříku ARES a&nbsp;uvidíte sídlo i&nbsp;předmět podnikání. IČO doplníme po založení firmy."],
  ["d2", "D2", "Makléř s&nbsp;oprávněním", "živnostenský rejstřík", "Živnostenské oprávnění je ve veřejném rejstříku, doklad o&nbsp;odborné způsobilosti podle zákona č.&nbsp;39/2020&nbsp;Sb. ukážeme."],
  ["d3", "D3", "Pojištění odpovědnosti", "pojistný certifikát", "Pojištění vyžaduje zákon o&nbsp;realitním zprostředkování. Kopii pojistného certifikátu pošleme na požádání."],
  ["d4", "D4", "Peníze jen v&nbsp;úschově", "smlouva o&nbsp;úschově", "Podmínky jsou ve smlouvě o&nbsp;úschově, kterou podepisujete přímo s&nbsp;advokátem, notářem nebo bankou."],
  ["d5", "D5", "Cena podle skutečných prodejů", "katastr nemovitostí", "V&nbsp;ocenění uvedeme srovnatelné prodeje z&nbsp;katastru nemovitostí, které si dohledáte sami."],
  ["d6", "D6", "Výpověď bez sankce", "vzor smlouvy předem", "Podmínky výpovědi jsou ve vzoru smlouvy, který pošleme ještě před podpisem."],
  ["d7", "D7", "Report každý pátek", "ukázka reportu předem", "Ukázku reportu uvidíte předem, od prvního týdne ho dostáváte e-mailem."],
];
const STDGRID = full => `<ol class="std__g">
  ${STD.map(([id, k, t, w, p]) => `<li${full ? ` id="${id}"` : ""}><b class="std__k">${k}</b><h3>${t}</h3><p class="std__w">Ověříte: ${w}</p>${full ? `<p>${p}</p>` : ""}</li>`).join("\n  ")}
  <li class="std__x"><b class="std__k">D1–D7</b><h3>Když závazek nesplníme, řeší to majitelka osobně.</h3>${full ? `<p>Simona Svobodová se vám do tří pracovních dnů ozve a&nbsp;navrhne nápravu.</p>` : ""}<button class="lnk lnk--w" type="button" data-print>Vytisknout závazky${ARR}</button></li>
</ol>`;
const ZL = `<section class="zl" aria-hidden="true">
  <p class="zl__wm">SVOBODOVA. GROUP</p><h2>Závazkový list – sedm písemných závazků</h2>
  <p>Prodávající: ______________________________ · Nemovitost: ______________________________</p>
  <ul>${["D1 IČO a sídlo kanceláře jsem si ověřil(a) v ARES.", "D2 Makléř doložil odbornou způsobilost a oprávnění k realitní činnosti.", "D3 Kancelář doložila pojištění odpovědnosti (zákon č. 39/2020 Sb.).", "D4 Peníze kupujícího půjdou do úschovy, nikdy na účet kanceláře.", "D5 Písemné ocenění s prodeji z katastru jsem dostal(a) před podpisem.", "D6 Vzor smlouvy jsem dostal(a) před podpisem a smlouvu mohu vypovědět bez sankce.", "D7 Každý pátek dostanu report o zájemcích, prohlídkách a zpětné vazbě."].map(t => `<li>☐ ${t}</li>`).join("")}</ul>
  <p>Za dodržení všech bodů osobně odpovídá majitelka kanceláře.</p><p>Ing. Simona Svobodová, majitelka · podpis ______________________ · Datum __________</p><p>Náhled v31: znění závazků je ukázkové, potvrdí ho Simona.</p>
</section>`;

const img = (base, sizes, alt, { w = 800, h = 600, eager = false, cls = "", ws = [480, 800, 960] } = {}) =>
  `<img${cls ? ` class="${cls}"` : ""} src="img/${base}-${ws[ws.length - 1]}.webp" srcset="${ws.map(x => `img/${base}-${x}.webp ${x}w`).join(", ")}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

// ---------- byty ----------
const BYTY = [
  { f: "byt-3-1-poruba", t: "Byt 3+1, 68&nbsp;m²", h1: "Prodej bytu 3+1, 68&nbsp;m²", loc: "Poruba", adr: "Hlavní třída, Ostrava-Poruba", cena: "4&nbsp;150&nbsp;000 Kč", m2: "61&nbsp;029 Kč za m²", meta: "5. patro · výtah · balkon", sp: [18, "7 prohlídek", "23 dotazů"], img: ["d-byt-1", "d-byt-2"], alt: ["Obývací pokoj s jídelním stolem, ilustrační foto", "Kuchyň, ilustrační foto"], kred: "interiéry Unsplash, okolí: Aktron, CC BY 3.0",
    popis: ["Světlý byt 3+1 v&nbsp;domě na Hlavní třídě, s&nbsp;okny do klidného vnitrobloku a&nbsp;balkonem na jihozápad. Kuchyň a&nbsp;koupelna jsou po rekonstrukci z&nbsp;roku 2022, v&nbsp;pokojích jsou původní parkety.", "Dům má nová okna, zateplení a&nbsp;dva výtahy. K&nbsp;bytu patří sklep. Tramvaj, obchody i&nbsp;školy máte v&nbsp;docházkové vzdálenosti, do lesoparku Bučina dojdete pěšky."],
    prm: [["Dispozice", "3+1"], ["Užitná plocha", "68 m²"], ["Stav", "po částečné rekonstrukci"], ["Cena za m²", "61 029 Kč"], ["Poplatky za správu a služby", "4 200 Kč/měsíc"], ["Konstrukce", "cihlová"], ["Podlaží", "5. z 8"], ["Výtah", "ano"], ["Balkon", "4 m²"], ["Sklep", "3 m²"], ["Rekonstrukce", "2022 (kuchyň, koupelna)"], ["Vytápění", "ústřední, dálkové"], ["Vlastnictví", "osobní"], ["K nastěhování", "dohodou"], ["Energetická náročnost", "třída C, 92 kWh/m²·rok"]],
    okoli: [["Tramvajová zastávka", "3 min pěšky"], ["Základní škola", "6 min pěšky"], ["Supermarket", "5 min pěšky"], ["VŠB – Technická univerzita", "10 min tramvají"]], map: "18.166,49.8268",
    rep: "Cenu doporučuji ponechat. K&nbsp;5. patru přidáme do inzerátu větu, že dům má dva výtahy." },
  { f: "byt-4-kk-zabreh", t: "Byt 4+kk, 98&nbsp;m²", h1: "Prodej bytu 4+kk, 98&nbsp;m²", loc: "Zábřeh", adr: "Jubilejní, Ostrava-Zábřeh", cena: "7&nbsp;450&nbsp;000 Kč", m2: "76&nbsp;020 Kč za m²", meta: "terasa 18 m² · garážové stání", sp: [11, "3 prohlídky", "11 dotazů"], img: ["d-byt-3", "d-byt-2"], alt: ["Obývací pokoj s pohovkou a rostlinami, ilustrační foto", "Kuchyň, ilustrační foto"], kred: "interiéry Unsplash, okolí: CsuklosTrolibusz, CC BY-SA 4.0",
    popis: ["Prostorný byt 4+kk v&nbsp;novostavbě z&nbsp;roku 2019 s&nbsp;terasou 18&nbsp;m² orientovanou do zeleně. Obývací pokoj s&nbsp;kuchyní má 38&nbsp;m², tři samostatné pokoje, dvě koupelny.", "K&nbsp;bytu patří garážové stání v&nbsp;podzemí a&nbsp;sklepní kóje. Dům má nízké náklady na energie, v&nbsp;okolí jsou školy, park a&nbsp;dobré spojení do centra."],
    prm: [["Dispozice", "4+kk"], ["Užitná plocha", "98 m²"], ["Stav", "novostavba 2019"], ["Cena za m²", "76 020 Kč"], ["Poplatky za správu a služby", "5 900 Kč/měsíc"], ["Konstrukce", "zděná, novostavba"], ["Podlaží", "3. z 4"], ["Výtah", "ano"], ["Terasa", "18 m²"], ["Parkování", "garážové stání"], ["Koupelny", "2"], ["Vytápění", "ústřední, plynové"], ["Vlastnictví", "osobní"], ["K nastěhování", "ihned"], ["Energetická náročnost", "třída B, 64 kWh/m²·rok"]],
    okoli: [["Tramvajová zastávka", "4 min pěšky"], ["Mateřská škola", "5 min pěšky"], ["Park", "2 min pěšky"], ["Centrum Ostravy", "15 min tramvají"]], map: "18.247,49.799",
    rep: "Cenu ponecháváme. Zájemcům posíláme fotku stání a&nbsp;výpis ze smlouvy o&nbsp;jeho užívání." },
  { f: "byt-2-kk-moravska-ostrava", t: "Byt 2+kk, 46&nbsp;m²", h1: "Prodej bytu 2+kk, 46&nbsp;m²", loc: "Moravská Ostrava", adr: "Sokolská třída, Moravská Ostrava", cena: "3&nbsp;490&nbsp;000 Kč", m2: "75&nbsp;870 Kč za m²", meta: "3. patro · cihlový dům", sp: [24, "9 prohlídek", "31 dotazů"], img: ["d-byt-4", "d-byt-2"], alt: ["Prázdný pokoj s dřevěnou podlahou a velkými okny, ilustrační foto", "Kuchyň, ilustrační foto"], kred: "interiéry Unsplash",
    popis: ["Byt 2+kk v&nbsp;cihlovém domě z&nbsp;první republiky, pár minut od centra. Vysoké stropy, dřevěné podlahy a&nbsp;okna do ulice. Celková rekonstrukce v&nbsp;roce 2024 včetně elektřiny a&nbsp;rozvodů vody.", "Hodí se k&nbsp;bydlení i&nbsp;jako investice k&nbsp;pronájmu. Divadlo, kavárny i&nbsp;tramvaj máte za rohem."],
    prm: [["Dispozice", "2+kk"], ["Užitná plocha", "46 m²"], ["Stav", "po rekonstrukci 2024"], ["Cena za m²", "75 870 Kč"], ["Poplatky za správu a služby", "2 900 Kč/měsíc"], ["Konstrukce", "cihlová"], ["Podlaží", "3. z 5"], ["Výtah", "ne"], ["Výška stropů", "3,2 m"], ["Sklep", "ano"], ["Rekonstrukce", "2024 (celková)"], ["Vytápění", "ústřední, dálkové"], ["Vlastnictví", "osobní"], ["K nastěhování", "ihned"], ["Energetická náročnost", "třída D, 138 kWh/m²·rok"]],
    okoli: [["Tramvajová zastávka", "2 min pěšky"], ["Masarykovo náměstí", "8 min pěšky"], ["Supermarket", "3 min pěšky"], ["Hlavní nádraží", "10 min tramvají"]], map: "18.285,49.842",
    rep: "Dva zájemci čekají na schválení hypotéky. Do té doby cenu neměníme a&nbsp;prohlídky běží dál." },
];
const tile = (b, big) => `<li class="it${big ? " it--big" : ""}" data-t="byt">
  <a class="it__a" href="${b.f}.html">
    ${img(b.img[0], big ? "(min-width: 900px) 58vw, 100vw" : "(min-width: 900px) 34vw, 100vw", b.alt[0], { eager: false })}
    <span class="it__tx">
      <span class="it__loc">${b.loc}</span>
      <span class="it__h">${b.t}</span>
      <span class="it__m">${b.meta}</span>
      <span class="it__p">${b.cena}${ARR}</span>
    </span>
  </a>
  <p class="it__sp"><b>Stav prodeje</b> den ${b.sp[0]} · ${b.sp[1]} · ${b.sp[2]}</p>
</li>`;

// ---------- head ----------
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400;500;600&display=swap" media="print" onload="this.media=&quot;all&quot;"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400;500;600&display=swap"></noscript>';
function head(name, abspaths = false) {
  const s = rd(`v30/${name}.html`); let h = s.slice(0, s.indexOf("</head>"));
  h = h.replace(/<link rel="preconnect"[^>]*>/g, "").replace(/<link rel="stylesheet"[^>]*>/g, "").replace(/<script>document[^<]*<\/script>/, "")
    .replaceAll("/v30/", `/${V}/`).replace(/\(náhled v30\)/g, "(náhled v31)").replace(/content="#0D241D"/, 'content="#0B6E4F"');
  const css = abspaths ? `${BASE}v31.css` : "v31.css";
  h += `${FONT}\n<link rel="stylesheet" href="${css}">\n<script>document.documentElement.classList.add("js")</script>\n</head>`;
  return h;
}
const abs = h => h.replace(/\b(href|src|srcset)="([^"]*)"/g, (m, a, v) => {
  if (a === "srcset") return `${a}="${v.split(", ").map(p => (p.startsWith("img/") ? BASE + p : p)).join(", ")}"`;
  if (/^(https?:|\/|#|tel:|mailto:|data:)/.test(v)) return m;
  return `${a}="${BASE}${v.replace(/^\.\//, "")}"`;
});
function page(name, main, { abspaths = false, extra = "" } = {}) {
  let body = `<body>\n${HLAVICKA}\n<main id="obsah">\n${main}\n</main>\n${PATICKA}\n${extra}<script src="v31.js" defer></script>\n</body>\n</html>\n`;
  if (abspaths) body = abs(body);
  const html = head(name, abspaths) + "\n" + body;
  fs.writeFileSync(`${V}/${name}.html`, html);
  console.log(`${V}/${name}.html`, html.length);
}

// ---------- index ----------
const [B1, B2, B3] = BYTY;
const INDEX = `
<section class="hero" aria-labelledby="h1">
  <div class="w hero__g">
    <div class="hero__t">
      <p class="eb eb--w"><span>Realitní kancelář · Ostrava<span class="eb--m">&nbsp;a&nbsp;okolí</span></span></p>
      <h1 id="h1">Prodej v&nbsp;Ostravě, <u>písemně</u>.</h1>
      <p class="lead">Prodej, ocenění, nákup a&nbsp;pronájem bytů, domů a&nbsp;pozemků. Každý slib dostanete písemně a&nbsp;za kancelář ručí majitelka Simona Svobodová osobně.</p>
      <div class="hero__a">${btn("oceneni.html", "Objednat ocenění zdarma", "btn--w")}<a class="btn btn--o" href="${TELH}">${PH}${TEL}</a></div>
      <ul class="hero__chk"><li>${CHK}Ocenění zdarma</li><li>${CHK}Provize až po prodeji</li><li>${CHK}Výpověď bez sankce</li></ul>
    </div>
    <div class="hero__c">${CALC()}</div>
  </div>
</section>

<section class="nums" aria-label="Podmínky v číslech">
  <ul class="w nums__g">
    <li><b>3&nbsp;%</b><span>provize z&nbsp;kupní ceny, až po prodeji</span></li>
    <li><b>0&nbsp;Kč</b><span>za ocenění, bez povinnosti u&nbsp;nás prodávat</span></li>
    <li><b>48&nbsp;h</b><span>od prohlídky do písemné ceny</span></li>
    <li><b>7</b><span>závazků písemně, každý si ověříte</span></li>
  </ul>
</section>

<section class="sec nab" id="nabidka" aria-labelledby="h-nab">
  <div class="w">
    <div class="hd2">
      <div><p class="eb">Nabídka</p><h2 id="h-nab">Co právě prodáváme</h2></div>
      <div class="filt" role="group" aria-label="Filtr nabídky"><button type="button" data-f="*" aria-pressed="true">Vše <span>3</span></button><button type="button" data-f="byt" aria-pressed="false">Byty <span>3</span></button></div>
    </div>
    <ul class="nab__g">
${tile(B1, true)}
${tile(B2)}
${tile(B3)}
    </ul>
    <p class="nab__empty" hidden>Pro tento výběr teď nic nemáme. <a href="kontakt.html">Napište, co hledáte</a>, a&nbsp;ozveme se.</p>
    <p class="nab__pozn">Stav prodeje ukazujeme u&nbsp;každé nabídky veřejně, se souhlasem prodávajícího. Prodávající i&nbsp;kupující vidí totéž co my. <a class="lnk" href="#report">Jak vypadá páteční report${ARR}</a></p>
  </div>
</section>

<section class="quote" aria-label="Slovo majitelky">
  <div class="w quote__g">
    <blockquote><p>Kancelář zakládám proto, abyste nemuseli <u>věřit na slovo</u>. Každý slib bude ve smlouvě.</p></blockquote>
    <p class="quote__by">${img("portret-who", "64px", "", { w: 64, h: 64, ws: [480] , cls: "quote__img"})}<span><b>Ing. Simona Svobodová</b> zakladatelka a&nbsp;majitelka</span></p>
  </div>
</section>

<section class="sec sec--t steps" id="prodej" aria-labelledby="h-st">
  <div class="w">
    <div class="hd2">
      <div><p class="eb">Jak prodáváme</p><h2 id="h-st">Od telefonu k&nbsp;penězům z&nbsp;<u>úschovy</u>.</h2></div>
      <p class="hd2__p">Žádné podpisy na první schůzce. Vzor smlouvy si odnesete domů a&nbsp;rozhodnete se v&nbsp;klidu.</p>
    </div>
    <ol class="steps__g">
      <li><span class="steps__n" aria-hidden="true">1</span><p class="steps__k">do 24 h</p><h3>Zavoláme vám</h3><p>Domluvíme se, co prodáváte, a&nbsp;vybereme termín prohlídky.</p></li>
      <li><span class="steps__n" aria-hidden="true">2</span><p class="steps__k">do 48 h</p><h3>Cena písemně</h3><p>Ocenění i&nbsp;s&nbsp;prodeji z&nbsp;katastru, o&nbsp;které se opírá.</p></li>
      <li><span class="steps__n" aria-hidden="true">3</span><p class="steps__k">před podpisem</p><h3>Vzor smlouvy</h3><p>Smlouvu můžete kdykoli vypovědět bez sankce.</p></li>
      <li><span class="steps__n" aria-hidden="true">4</span><p class="steps__k">každý pátek</p><h3>Report a&nbsp;úschova</h3><p>Víte, kdo se díval. Peníze kupujícího jdou jen do úschovy.</p></li>
    </ol>
  </div>
</section>

<section class="sec prov" id="provize" aria-labelledby="h-prov">
  <div class="w prov__g">
    <div class="prov__l">
      <p class="eb">Provize</p>
      <h2 id="h-prov">3&nbsp;% z&nbsp;kupní ceny, až po prodeji.</h2>
      <p>Platí se z&nbsp;peněz uvolněných z&nbsp;úschovy. Do té doby od vás nechceme nic.</p>
      <div class="prov__ls">
        <div><h3>V&nbsp;provizi je</h3><ul class="chk chk--s">${["fotografie a&nbsp;popis nemovitosti", "inzerce na realitních portálech", "prohlídky se zájemci", "jednání s&nbsp;kupujícím až do podpisu", "podklady ke smlouvě a&nbsp;koordinace podpisu", "report každý pátek", "ocenění nemovitosti"].map(t => `<li>${CHK}<span>${t}</span></li>`).join("")}</ul></div>
        <div><h3>Platíte zvlášť</h3><ul class="dash">${["průkaz energetické náročnosti, pokud je povinný", "úschovu u&nbsp;advokáta, notáře nebo banky", "poplatek za vklad do katastru"].map(t => `<li>${t}</li>`).join("")}</ul></div>
      </div>
    </div>
    <div class="rcp" aria-label="Výpočet provize">
      <p class="rcp__h">Výpočet pro byt 3+1 v&nbsp;Porubě, včetně DPH</p>
      <dl>
        <div><dt>Kupní cena</dt><dd>4&nbsp;150&nbsp;000 Kč</dd></div>
        <div><dt>Podpis smlouvy</dt><dd>0 Kč</dd></div>
        <div><dt>Inzerce a&nbsp;prohlídky</dt><dd>0 Kč</dd></div>
        <div class="rcp__t"><dt>Po prodeji, z&nbsp;úschovy (3&nbsp;%)</dt><dd>124&nbsp;500 Kč</dd></div>
      </dl>
      <p class="rcp__n">Ukázkový výpočet. Provizi potvrdí kancelář.</p>
    </div>
  </div>
</section>

<section class="sec sec--t rep" id="report" aria-labelledby="h-rep">
  <div class="w">
    <div class="hd2">
      <div><p class="eb">Páteční report</p><h2 id="h-rep">Každý pátek víte, <u>kdo se díval</u>.</h2></div>
      <p class="hd2__p">Takhle vypadá jeden týden u&nbsp;ukázkového bytu 3+1 v&nbsp;Porubě. Report chodí e-mailem, od prvního týdne.</p>
    </div>
    <p class="rep__ctx">Týden 3 · pátek 26.&nbsp;2.&nbsp;2027 · byt 3+1 Poruba, 4&nbsp;150&nbsp;000 Kč · ukázka</p>
    <ul class="rep__n">
      <li><b>612</b><span>zobrazení inzerátu</span></li>
      <li class="is-a"><b>4</b><span>prohlídky</span></li>
      <li><b>9</b><span>dotazů</span></li>
      <li><b>0</b><span>nabídek zatím</span></li>
    </ul>
    <div class="rep__g">
      <div class="rep__c">
        <h3>Z&nbsp;prohlídek</h3>
        <ul class="rep__z">
          <li><b>A</b><span>Sám kupující. Líbí se kuchyň i&nbsp;koupelna, ptal se na poplatky za správu.</span></li>
          <li><b>B</b><span>Pár s&nbsp;dítětem. Líbí se balkon, váhá kvůli 5. patru.</span></li>
          <li><b>C</b><span>Investor. Chce vidět srovnatelné prodeje v&nbsp;Porubě.</span></li>
          <li><b>D</b><span>Pár. Kuchyň na fotce působila tmavě, naživo ji hodnotí jako světlou.</span></li>
        </ul>
      </div>
      <div class="rep__c rep__c--s">
        <h3>Co z&nbsp;toho plyne</h3>
        <p>Cenu doporučuji ponechat. Kuchyň na hlavní fotce je tmavší než ve skutečnosti, fotku vyměníme. K&nbsp;5. patru přidám do inzerátu větu, že dům má dva výtahy.</p>
        <h3>Příští týden</h3>
        <ul class="chk chk--s">${["Nová fotka kuchyně v&nbsp;inzerátu do pondělí.", "Dvě domluvené prohlídky, úterý a&nbsp;čtvrtek.", "Zájemci C pošlu srovnání prodejů z&nbsp;katastru."].map(t => `<li>${CHK}<span>${t}</span></li>`).join("")}</ul>
        <p class="rep__sig">Simona Svobodová</p>
      </div>
    </div>
    <div class="rep__cta">${btn("kontakt.html", "Chci report k&nbsp;mému bytu")}</div>
  </div>
</section>

<section class="sec std" id="standard" aria-labelledby="h-std">
  <div class="w">
    <div class="hd2 hd2--c">
      <p class="eb">Standard SVOBODOVA</p>
      <h2 id="h-std">Sedm závazků, které si ověříte.</h2>
      <p class="hd2__p">Recenze zatím nemáme, tak důvěru stavíme na tom, co si zkontrolujete sami.</p>
    </div>
    ${STDGRID(false)}
    <p class="std__more"><a class="lnk" href="o-kancelari.html#standard">Celý standard a&nbsp;jak si ho ověříte${ARR}</a></p>
  </div>
</section>

<section class="sec kdo" aria-labelledby="h-kdo">
  <div class="w">
    <div class="kdo__p">
      <div class="kdo__img">${img("portret-who", "(min-width: 900px) 40vw, 100vw", "Ing. Simona Svobodová, zakladatelka kanceláře (zástupný portrét)", { w: 720, h: 1153, ws: [480, 720] })}</div>
      <div class="kdo__t">
        <p class="eb">Kdo za kanceláří stojí</p>
        <h2 id="h-kdo">„Za kancelář ručím <span class="ac">svým jménem</span>. Když slib nesplníme, řeším to <span class="ac">osobně</span>.“</h2>
        <p>Každý slib bude ve smlouvě a&nbsp;u&nbsp;každého bude doklad, který si ověříte. Pokud kancelář poroste, nové makléře povedu ke stejnému standardu.</p>
        <p class="kdo__sig"><b>Ing. Simona Svobodová</b> zakladatelka a&nbsp;majitelka · start 1.&nbsp;2.&nbsp;2027</p>
        ${btn("o-kancelari.html", "Více o&nbsp;kanceláři")}
      </div>
    </div>
  </div>
</section>

<section class="sec sec--t ctv" aria-labelledby="h-ctv">
  <div class="w">
    <div class="hd2">
      <div><p class="eb">Kde prodáváme</p><h2 id="h-ctv">Každá čtvrť má jinou cenu za m².</h2></div>
      <p class="hd2__p">Cenu proto nepočítáme z&nbsp;průměru za celé město, ale z&nbsp;prodejů v&nbsp;konkrétní čtvrti.</p>
    </div>
    <ul class="ctv__g">
      <li><a href="oceneni.html">${img("ostrava-poruba-2000", "(min-width: 900px) 25vw, 50vw", "Poruba, domy na Hlavní třídě", { w: 800, h: 533, ws: [480, 800] })}<span><b>Poruba</b>Plánované sídliště z&nbsp;50. let u&nbsp;kampusu VŠB.</span></a></li>
      <li><a href="oceneni.html">${img("ostrava-jih-dum-1920", "(min-width: 900px) 25vw, 50vw", "Ostrava-Jih, bytový dům", { w: 800, h: 500, ws: [480, 800] })}<span><b>Ostrava-Jih</b>Zábřeh, Hrabůvka, Výškovice.</span></a></li>
      <li><a href="oceneni.html">${img("ostrava-vitkovice-1920", "(min-width: 900px) 25vw, 50vw", "Vítkovice s vysokými pecemi Dolní oblasti", { w: 800, h: 472, ws: [480, 800] })}<span><b>Vítkovice</b>Dolní oblast je národní kulturní památka.</span></a></li>
      <li><a href="oceneni.html">${img("ostrava-vily-1300", "(min-width: 900px) 25vw, 50vw", "Vilová čtvrť, pohled z věže Nové radnice", { w: 800, h: 553, ws: [480, 800] })}<span><b>Slezská Ostrava</b>Rodinné domy a&nbsp;vily pod hradem.</span></a></li>
    </ul>
    <p class="ctv__dal"><span>Dále:</span> Moravská Ostrava a&nbsp;Přívoz · Mariánské Hory · Svinov · Krásné Pole · Hrabová. <a class="lnk" href="oceneni.html">Spočítat cenu pro vaši čtvrť${ARR}</a></p>
  </div>
</section>

<section class="sec faq" id="otazky" aria-labelledby="h-faq">
  <div class="w faq__w">
    <div class="hd2 hd2--c"><p class="eb">Otázky</p><h2 id="h-faq">Na co se ptáte, než zavoláte</h2></div>
    <div class="faq__l">
${[["Můžu věřit nové realitní kanceláři?", "Recenze zatím nemáme, proto na nich důvěru nestavíme. Stavíme ji na tom, co si ověříte sami: ARES, pojištění, vzor smlouvy a&nbsp;sedm písemných závazků Standardu SVOBODOVA. Za kancelář osobně odpovídá její majitelka."],
  ["Kolik stojí prodej nemovitosti?", 'Provize činí 3&nbsp;% z&nbsp;kupní ceny a&nbsp;platí se až po prodeji. U&nbsp;ukázkového bytu za 4&nbsp;150&nbsp;000 Kč je to 124&nbsp;500 Kč včetně DPH. Co je v&nbsp;ceně a&nbsp;co ne, najdete v&nbsp;<a href="#provize">rozpisu provize</a>.'],
  ["Jak rychle se nemovitost v&nbsp;Ostravě prodá?", "Dobu prodeje slíbit nemůžeme, protože závisí na ceně, stavu a&nbsp;poptávce v&nbsp;dané čtvrti. Slíbit můžeme postup: cenu podloženou prodeji z&nbsp;katastru a&nbsp;report každý pátek."],
  ["Můžu prodat byt s&nbsp;hypotékou?", "Ano, zatížená nemovitost se prodat dá. Zástavní právo se obvykle vymaže po splacení úvěru z&nbsp;kupní ceny: banka vydá souhlas s&nbsp;výmazem, často přes úschovu. Postup předem domluvíme s&nbsp;vaší bankou a&nbsp;advokátem nebo notářem."],
  ["Co když podepíšu výhradní smlouvu a&nbsp;budu chtít odejít?", "Smlouvu můžete vypovědět kdykoli bez sankce. Vzor smlouvy dostanete ještě před podpisem, abyste si podmínky mohli přečíst v&nbsp;klidu."],
  ["Jak určíte cenu nemovitosti?", "Vycházíme z&nbsp;prodejů podobných nemovitostí z&nbsp;katastru nemovitostí a&nbsp;ze srovnatelných nabídek v&nbsp;okolí. Ocenění dostanete písemně i&nbsp;s&nbsp;podklady, o&nbsp;které se opírá."],
  ["Působíte i&nbsp;mimo Ostravu?", "Hlavně v&nbsp;Ostravě. Okolí, například Havířov nebo Frýdek-Místek, řešíme po domluvě. Napište nebo zavolejte a&nbsp;řekneme vám, zda nemovitost zvládneme."]].map(([q, a]) => `      <details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("\n")}
    </div>
    <div class="faq__end"><p>Odpověď tu nenajdete? Zeptejte se Simony přímo.</p>${btn(TELH, `Zavolat ${TEL}`)}</div>
  </div>
</section>

${FORM("Napište, nebo zavolejte.", "Telefon zvedá Simona, po–pá 8–19&nbsp;h. E-mail simona@svobodovagroup.cz připravujeme.")}`;

// index: head z v30/_index.html (JSON-LD se doplní z v30/index.html)
{
  const s = rd("v30/index.html");
  let h = s.slice(0, s.indexOf("</head>")).replace(/<link rel="preconnect"[^>]*>/g, "").replace(/<link rel="stylesheet"[^>]*>/g, "").replace(/<link rel="preload"[^>]*>/g, "").replace(/<script>document[^<]*<\/script>/, "")
    .replaceAll("/v30/", `/${V}/`).replace(/náhled v30/g, "náhled v31").replace(/content="#0D241D"/, 'content="#0B6E4F"');
  h += `${FONT}\n<link rel="stylesheet" href="v31.css">\n<script>document.documentElement.classList.add("js")</script>\n</head>`;
  const html = h + `\n<body class="home">\n${HLAVICKA}\n<main id="obsah">\n${INDEX}\n</main>\n${PATICKA}\n${ZL}\n<script src="v31.js" defer></script>\n</body>\n</html>\n`;
  fs.writeFileSync(`${V}/index.html`, html); console.log(`${V}/index.html`, html.length);
}

// ---------- podstránky ----------
const intro = (h1, lead, right = "", cls = "") => `<section class="pgh ${cls}" aria-labelledby="h1"><div class="w pgh__g">
  <div class="pgh__t"><h1 id="h1">${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div>${right}
</div></section>`;

page("oceneni", `${intro("Ocenění nemovitosti v&nbsp;Ostravě <u>zdarma</u>", "Orientační cenu uvidíte hned, písemné ocenění dostanete do 48&nbsp;h od prohlídky a&nbsp;nic vás nezavazuje.</p><ul class=\"hero__chk\"><li>" + CHK + "Zdarma</li><li>" + CHK + "Prodeje z&nbsp;katastru</li><li>" + CHK + "Bez závazku</li></ul><p hidden>", `<div class="pgh__c">${CALC("#form")}</div>`, "pgh--calc")}
<section class="sec oc" aria-labelledby="h-oc">
  <div class="w oc__g">
    <div>
      <p class="eb">Co dostanete</p>
      <h2 id="h-oc">Jedno číslo a&nbsp;prodeje, o&nbsp;které se opírá.</h2>
      <ol class="oc__l">
        <li><h3>Doporučenou nabídkovou cenu</h3><p>Jedno číslo, za které doporučujeme nemovitost nabídnout, a&nbsp;rozpětí, ve kterém se prodej pravděpodobně uzavře.</p></li>
        <li><h3>Prodeje z&nbsp;katastru</h3><p>Srovnatelné byty a&nbsp;domy ve stejné čtvrti s&nbsp;datem prodeje. Dohledáte si je sami.</p></li>
        <li><h3>Co cenu zvedá a&nbsp;co ji snižuje</h3><p>Stav, patro, výtah, dispozice, energetická náročnost a&nbsp;co se vyplatí opravit před prodejem.</p></li>
        <li><h3>Odhad, za jak dlouho se prodá</h3><p>Podle poptávky v&nbsp;dané čtvrti. Dobu prodeje nesladíme, řekneme ji na rovinu.</p></li>
      </ol>
    </div>
    <div class="rcp rcp--t">
      <p class="rcp__h">Ukázka: byt 3+1, 68&nbsp;m², Ostrava-Poruba (vymyšlená čísla)</p>
      <table><caption class="vh">Srovnatelné prodeje z katastru</caption><thead><tr><th scope="col">Prodej z&nbsp;katastru</th><th scope="col">Cena za m²</th></tr></thead><tbody>
        <tr><th scope="row">Hlavní třída, 3+1, 63&nbsp;m², 10/2026</th><td>57&nbsp;700 Kč</td></tr>
        <tr><th scope="row">Opavská, 3+1, 71&nbsp;m², 08/2026</th><td>54&nbsp;300 Kč</td></tr>
        <tr><th scope="row">Dělnická, 3+1, 75&nbsp;m², 06/2026</th><td>56&nbsp;600 Kč</td></tr>
        <tr class="rcp__t"><th scope="row">Doporučená cena</th><td>3,85 mil. Kč</td></tr>
      </tbody></table>
      <p class="rcp__n">Ocenění není znalecký posudek. Ten potřebujete hlavně pro banku nebo dědictví a&nbsp;rádi vám doporučíme znalce.</p>
    </div>
  </div>
</section>
<section class="sec sec--t steps" aria-labelledby="h-st">
  <div class="w">
    <div class="hd2"><div><p class="eb">Postup</p><h2 id="h-st">Od zprávy po cenu zhruba za tři dny.</h2></div><p class="hd2__p">Prohlídka trvá asi hodinu. Ocenění si můžete nechat a&nbsp;smlouvu nepodepsat.</p></div>
    <ol class="steps__g">
      <li><span class="steps__n" aria-hidden="true">1</span><p class="steps__k">do 24 h</p><h3>Zavoláme vám</h3><p>Domluvíme se, co prodáváte, a&nbsp;vybereme termín prohlídky.</p></li>
      <li><span class="steps__n" aria-hidden="true">2</span><p class="steps__k">podle dohody</p><h3>Prohlídka</h3><p>Podíváme se na stav, dispozici a&nbsp;papíry, které prodej bude potřebovat.</p></li>
      <li><span class="steps__n" aria-hidden="true">3</span><p class="steps__k">do 48 h</p><h3>Cena písemně</h3><p>Ocenění i&nbsp;s&nbsp;prodeji z&nbsp;katastru, o&nbsp;které se opírá.</p></li>
      <li><span class="steps__n" aria-hidden="true">4</span><p class="steps__k">poté</p><h3>Rozhodnete se</h3><p>Bez závazku. Ocenění zůstává vám.</p></li>
    </ol>
  </div>
</section>
${FORM("Objednejte ocenění.", "Napište, co prodáváte, nebo zavolejte. Telefon zvedá Simona, po–pá 8–19&nbsp;h.")}`);

page("o-kancelari", `${intro("Kancelář, za kterou ručí <u>majitelka</u>", "SVOBODOVA. GROUP je nová realitní kancelář v&nbsp;Ostravě. Od 1.&nbsp;2.&nbsp;2027 ji vede Ing.&nbsp;Simona Svobodová. Recenze zatím nemáme, proto stavíme na tom, co si ověříte sami.", `<div class="pgh__img">${img("portret-who", "(min-width: 900px) 34vw, 100vw", "Ing. Simona Svobodová (zástupný portrét)", { w: 720, h: 1153, ws: [480, 720], eager: true })}</div>`, "pgh--img")}
<section class="quote quote--l" aria-label="Slovo majitelky">
  <div class="w quote__g">
    <blockquote><p>Co slíbíme, dostanete <u>písemně</u>. Když to nesplníme, řeším to osobně já.</p></blockquote>
    <p class="quote__by"><span><b>Ing. Simona Svobodová</b> zakladatelka a&nbsp;majitelka · Ostrava, 1.&nbsp;2.&nbsp;2027</span></p>
  </div>
</section>
<section class="sec std" id="standard" aria-labelledby="h-std">
  <div class="w">
    <div class="hd2 hd2--c"><p class="eb">Standard SVOBODOVA</p><h2 id="h-std">Sedm závazků písemně, u&nbsp;každého doklad.</h2><p class="hd2__p">Pokud kancelář poroste, nové makléře povedu ke stejnému standardu.</p></div>
    ${STDGRID(true)}
    <p class="note">Znění závazků je ukázkové, potvrdí ho kancelář.</p>
  </div>
</section>
<section class="sec sec--t reg" id="ruceni" aria-labelledby="h-reg">
  <div class="w reg__g">
    <div><p class="eb">Rejstříky</p><h2 id="h-reg">Údaje, které si zkontrolujete.</h2><p>Chybějící doplníme po založení firmy.</p></div>
    <dl class="dl">${[["Obchodní název", "SVOBODOVA. GROUP"], ["Majitelka", "Ing. Simona Svobodová"], ["Zahájení činnosti", "1. 2. 2027"], ["Působnost", "Ostrava a&nbsp;okolí"], ["IČO", "doplníme"], ["Pojištění odpovědnosti", "doplníme pojišťovnu"], ["Oprávnění", "realitní zprostředkování, zákon č.&nbsp;39/2020&nbsp;Sb."], ["Telefon", `<a href="${TELH}">${TEL}</a>`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  </div>
</section>
${FORM("Chcete se nejdřív potkat?", "Na první schůzce nic nepodepisujete a&nbsp;vzor smlouvy si odnesete domů.")}`, { extra: ZL + "\n" });

page("kontakt", `${intro("Kontakt", "Zavolejte, napište nebo vyplňte formulář. Ozveme se do 24 hodin.", `<div class="pgh__k"><a class="pgh__tel" href="${TELH}">${TEL}</a><dl class="dl dl--w">${[["Kdo zvedá", "Simona Svobodová"], ["Kdy volat", "po–pá 8–19 h"], ["Kde se potkáme", "u&nbsp;vás nebo na nemovitosti"], ["E-mail", "simona@svobodovagroup.cz, připravujeme"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>`, "pgh--k")}
${FORM("Napište nám.", "Popište stručně, co prodáváte, hledáte nebo pronajímáte.")}
<section class="sec sec--t reg" aria-labelledby="h-pr">
  <div class="w reg__g">
    <div><p class="eb">Právní údaje</p><h2 id="h-pr">Co musí realitní kancelář zveřejnit.</h2><p>Doplníme po založení firmy. Lhůty a&nbsp;otevírací doba jsou ukázkové.</p></div>
    <div><dl class="dl">${[["Podnikatel", "Ing. Simona Svobodová, SVOBODOVA. GROUP"], ["IČO a&nbsp;sídlo", "doplníme"], ["Zápis", "živnostenský rejstřík, realitní zprostředkování"], ["Dozor", 'Česká obchodní inspekce, <a href="https://www.coi.gov.cz">coi.gov.cz</a>']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
    <p class="note">Spotřebitelské spory lze řešit mimosoudně u&nbsp;České obchodní inspekce, <a href="https://adr.coi.gov.cz">adr.coi.gov.cz</a>. Jak nakládáme s&nbsp;osobními údaji, popisují <a href="ochrana-osobnich-udaju.html">zásady ochrany osobních údajů</a>. Web nepoužívá cookies, viz <a href="cookies.html">informace o&nbsp;cookies</a>.</p></div>
  </div>
</section>`);

for (const b of BYTY) {
  page(b.f, `<section class="pgh pgh--by" aria-labelledby="h1"><div class="w">
  <a class="lnk lnk--w lnk--back" href="./#nabidka">${ARR}Zpět na nabídku</a>
  <div class="pgh__by"><div><p class="eb eb--w">${b.adr}</p><h1 id="h1">${b.h1}</h1></div><p class="pgh__pr">${b.cena}<small>${b.m2}</small></p></div>
</div></section>
<div class="w by__gal">
  ${img(b.img[0], "(min-width: 900px) 64vw, 100vw", b.alt[0], { eager: true, w: 960, h: 720 })}
  ${img(b.img[1], "(min-width: 900px) 32vw, 100vw", b.alt[1], { w: 960, h: 720 })}
  <p class="note">Ukázkový inzerát, nejde o&nbsp;skutečnou nabídku. Fotky jsou ilustrační (${b.kred}). Skutečné fotografie doplní kancelář.</p>
</div>
<div class="w by__g">
  <div class="by__m">
    <section class="by__b" aria-labelledby="h-po"><h2 id="h-po">Popis</h2>${b.popis.map(p => `<p>${p}</p>`).join("")}</section>
    <section class="by__b" aria-labelledby="h-pa"><h2 id="h-pa">Parametry</h2><dl class="dl dl--2">${b.prm.map(([a, v]) => `<div><dt>${a}</dt><dd>${v}</dd></div>`).join("")}</dl></section>
    <section class="by__b" aria-labelledby="h-pl"><h2 id="h-pl">Poloha</h2><p>${b.adr}. Vzdálenosti jsou orientační.</p><dl class="dl">${b.okoli.map(([a, v]) => `<div><dt>${a}</dt><dd>${v}</dd></div>`).join("")}</dl><p><a class="lnk" href="https://mapy.com/fnc/v1/showmap?mapset=basic&amp;center=${b.map}&amp;zoom=16&amp;marker=true">Otevřít v&nbsp;Mapy.com${ARR}</a></p></section>
    <section class="by__b" aria-labelledby="h-sp"><h2 id="h-sp">Stav prodeje</h2>
      <ul class="rep__n rep__n--s"><li><b>${b.sp[0]}</b><span>dní v&nbsp;nabídce</span></li><li class="is-a"><b>${parseInt(b.sp[1])}</b><span>${b.sp[1].replace(/^\d+ /, "")}</span></li><li><b>${parseInt(b.sp[2])}</b><span>${b.sp[2].replace(/^\d+ /, "")}</span></li></ul>
      <p>${b.rep}</p><p class="note">Z&nbsp;posledního reportu prodávajícímu, k&nbsp;pátku 26.&nbsp;2.&nbsp;2027. Stav ukazujeme veřejně jen se souhlasem prodávajícího. <a href="./#report">Jak vypadá páteční report</a></p></section>
    <section class="by__b" aria-labelledby="h-ko"><h2 id="h-ko">Co od nás při koupi dostanete</h2>
      <ol class="std__g std__g--2"><li><b class="std__k">D4</b><h3>Peníze jen v&nbsp;úschově</h3><p>Kupní cenu skládáte u&nbsp;advokáta, notáře nebo banky, nikdy u&nbsp;kanceláře. <a href="o-kancelari.html#d4">Jak si to ověříte</a></p></li><li><b class="std__k">D5</b><h3>Cena podle prodejů</h3><p>Na požádání ukážeme prodeje z&nbsp;katastru, o&nbsp;které se cena opírá. <a href="o-kancelari.html#d5">Jak si to ověříte</a></p></li></ol></section>
  </div>
  <aside class="by__s" aria-label="Domluvit prohlídku">
    <div class="by__card">
      <p class="by__cp">${b.cena}</p><p class="by__cm">${b.m2} · provizi platí prodávající</p>
      <ul class="by__f">${b.prm.slice(0, 3).map(([a, v]) => `<li><span>${a}</span><b>${v}</b></li>`).join("")}</ul>
      ${btn("kontakt.html", "Domluvit prohlídku", "btn--f")}
      <a class="btn btn--l btn--f" href="${TELH}">${PH}${TEL}</a>
      <p class="by__who">Prohlídku vede Simona Svobodová</p>
    </div>
  </aside>
</div>`);
}

// právní stránky: dokument z v30, nový obal
for (const n of ["ochrana-osobnich-udaju", "cookies"]) {
  const s = rd(`v30/${n}.html`);
  const h1 = s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  const toc = (s.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [""])[0];
  const i = s.indexOf('<div class="lgdoc">'), j = s.indexOf("</section>", i);
  let doc = s.slice(i, j).replace(/\s*<\/div>\s*<\/div>\s*$/, "</div>").replace(/Host Grotesk/g, "Bricolage Grotesque a&nbsp;Inter").replace(/písmo /, "písma ");
  page(n, `${intro(h1, "")}
<section class="sec" aria-label="Text"><div class="w lg__g"><div class="lg__toc">${toc}</div>${doc}</div></section>`);
}
page("404", `${intro("Tuhle stránku jsme <u>nenašli</u>", `Odkaz je možná starý nebo v&nbsp;něm chybí písmeno. Zkuste jednu z&nbsp;těchto stránek, nebo rovnou zavolejte na <a href="${TELH}">${TEL}</a>.`)}
<section class="sec"><div class="w"><ul class="e4">
  <li><a href="./"><b>Úvod</b><span>SVOBODOVA. GROUP, realitní kancelář v&nbsp;Ostravě</span>${ARR}</a></li>
  <li><a href="./#nabidka"><b>Nabídka nemovitostí</b><span>Byty a&nbsp;domy v&nbsp;Ostravě</span>${ARR}</a></li>
  <li><a href="oceneni.html"><b>Ocenění zdarma</b><span>Orientační cena hned</span>${ARR}</a></li>
  <li><a href="kontakt.html"><b>Kontakt</b><span>Ozveme se do&nbsp;24&nbsp;hodin</span>${ARR}</a></li>
</ul></div></section>`, { abspaths: true });
