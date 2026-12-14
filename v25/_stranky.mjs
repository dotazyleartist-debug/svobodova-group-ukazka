// v21 krok 2: z hotové v25/index.html (po _sestav.mjs) udělá web: odkazy na podstránky, WebP + srcset, ikony, canonical,
// a vygeneruje podstránky ve stejném designu. Spuštění z kořene repa: node v25/_sestav.mjs && node v25/_stranky.mjs
import fs from "fs";
const URL = "https://dotazyleartist-debug.github.io/svobodova-group-ukazka/v25/";
const D = "v25/";
const must = (s, a, b) => { if (a instanceof RegExp ? !a.test(s) : !s.includes(a)) throw new Error("nenalezeno: " + a); return s.replace(a, b); };
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

// typografie (stejná jako _sestav.mjs): nedělitelná mezera po jednopísmenných předložkách a spojkách
const nb = t => t.replace(/(^|[\s(>„;])([ksvzouaiKSVZOUAI]) (?=[^\s<])/g, "$1$2&nbsp;");
const fix = h => h.split(/(<script[\s\S]*?<\/script>|<[^>]+>)/).map((p, i) => i % 2 ? p : nb(p)).join("");

// ---------- WebP + srcset ----------
const IMG = {};
for (const f of fs.readdirSync(D + "img")) { const m = f.match(/^(.+)-(\d+)\.webp$/); if (m) (IMG[m[1]] ||= []).push(+m[2]); }
Object.values(IMG).forEach(a => a.sort((x, y) => x - y));
const ss = n => IMG[n].map(w => `img/${n}-${w}.webp ${w}w`).join(", ");
const big = n => `img/${n}-${IMG[n].at(-1)}.webp`;
const webp = h => h.replace(/<(img|source)\b[^>]*>/g, tag => {
  const m = tag.match(/(?:src|srcset)="\.\.\/media\/([\w-]+)\.jpg/); if (!m || !IMG[m[1]]) return tag;
  const n = m[1];
  tag = tag.replace(/\ssrcset="[^"]*"/, "");
  if (tag.startsWith("<img")) return tag.replace(/\ssrc="[^"]*"/, ` src="${big(n)}" srcset="${ss(n)}"`);
  return tag.replace(/<source/, `<source type="image/webp" srcset="${ss(n)}"`);
});

// ---------- domovská stránka v21 ----------
let home = fs.readFileSync(D + "index.html", "utf8");
const ICONS = `<link rel="icon" href="img/favicon.ico" sizes="48x48">
<link rel="icon" href="../media/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">`;
home = must(home, '<link rel="icon" href="../media/favicon.svg" type="image/svg+xml">', ICONS + `\n<link rel="canonical" href="${URL}">`);
home = home.replace(/<meta name="theme-color"[^>]*>/, '<meta name="theme-color" content="#0E0F0F">');
home = must(home, /<meta property="og:image" content="[^"]*">\n<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image" content="${URL}img/og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="SVOBODOVA. GROUP, realitní kancelář v Ostravě">`);
home = must(home, '<link rel="preload" href="../media/portret-c.jpg" as="image">', `<link rel="preload" as="image" href="${big("portret-c")}" imagesrcset="${ss("portret-c")}" fetchpriority="high">`);
// v22 kolo 2: preload fotky bytu v hero odpadl (karta nahrazena Stavem prodeje)
// karty nabídky → detail
const LIST = JSON.parse(fs.readFileSync(D + "nabidka.json", "utf8"));
let ci = 0;
home = home.replace(/<a class="pc__a" href="#kontakt" data-chci="Koupit"/g, () => `<a class="pc__a" href="${LIST[ci++].slug}.html"`);
if (ci !== 3) throw new Error("karty: " + ci);
home = home.replace(/<span class="pc__img"><img src="\.\.\/media\/d-byt-1\.jpg"/, '<span class="pc__img"><img src="../media/d-byt-1.jpg" fetchpriority="low"');
home = must(home, '<a href="#ico">Zásady ochrany osobních údajů</a> doplníme.', 'Podrobnosti v&nbsp;<a href="ochrana-osobnich-udaju.html">zásadách ochrany osobních údajů</a>. <span class="ver">vzor</span>');
home = must(home, '<a href="#kontakt">Zásady ochrany osobních údajů</a> · <a href="#kontakt">Cookies</a>', '<a href="ochrana-osobnich-udaju.html">Ochrana osobních údajů</a><br><a href="cookies.html">Cookies</a><br><a href="kontakt.html#udaje">Právní údaje</a>');
home = must(home, '<a href="#o-nas">Kdo za kanceláří stojí</a><a href="#otazky">Časté otázky</a></nav>', '<a href="o-kancelari.html">O kanceláři</a><a href="#otazky">Časté otázky</a><a href="kontakt.html">Kontakt</a></nav>');
home = home.replace(/<h3>Kancelář<\/h3><a href="#nabidka">Nabídka nemovitostí<\/a><a href="#cena">Ocenění<\/a>/, '<h3>Kancelář</h3><a href="#nabidka">Nabídka nemovitostí</a><a href="oceneni.html">Ocenění zdarma</a>');
home = webp(home);
fs.writeFileSync(D + "index.html", home);

// ---------- stavební kameny z domovské stránky ----------
const sec = cls => { const m = home.match(new RegExp(`  <section class="${cls}"[\\s\\S]*?\\n  </section>`)); if (!m) throw new Error("sekce " + cls); return m[0]; };
const sprite = home.match(/<svg class="v-sr" aria-hidden="true" focusable="false"><defs>[\s\S]*?<\/defs><\/svg>/)[0];
const ftCon = home.match(/  <div class="ft__con">[\s\S]*?\n  <\/div>\n\n  <div class="ft__dk">/)[0].replace(/\n\n  <div class="ft__dk">$/, "");
const ftDk = home.match(/  <div class="ft__dk">[\s\S]*?\n  <\/div>\n<\/footer>/)[0].replace(/\n<\/footer>$/, "");
const nxt = home.match(/<ol class="nxt" role="list">[\s\S]*?<\/ol>/)[0];

// odkazy z domovské stránky přesměrovat na podstránky (podle toho, kde stránka sama obsah má)
const rel = (h, pg) => {
  const own = { kontakt: ["kontakt", "oceneni"], cena: ["oceneni"], std: ["o-kancelari"], onas: ["o-kancelari"] };
  const has = (k) => own[k].includes(pg);
  h = h.replace(/href="#kontakt"( data-chci="(\w+)")?/g, (m, a, v) => has("kontakt") ? m : `href="kontakt.html${v ? "?chci=" + v : ""}"${a || ""}`);
  h = h.replace(/href="#cena"/g, () => has("cena") ? 'href="#cena"' : 'href="oceneni.html"');
  h = h.replace(/href="#(d[1-7]|ruceni|doklady)"/g, (m, a) => has("std") ? m : `href="o-kancelari.html#${a}"`);
  h = h.replace(/href="#o-nas"/g, () => has("onas") ? 'href="#o-nas"' : 'href="o-kancelari.html"');
  h = h.replace(/href="#(nabidka|jak-prodavame|provize|lokality|otazky|top)"/g, 'href="index.html#$1"');
  h = h.replace(/href="#ico"/g, 'href="kontakt.html#udaje"');
  if (!has("cena")) h = h.replace(/ data-ocenit/g, "");
  return h;
};

// ---------- společná kostra ----------
const NAV = [["index.html#nabidka", "Nabídka", "nabidka"], ["oceneni.html", "Ocenění", "oceneni"], ["index.html#jak-prodavame", "Prodej", ""], ["o-kancelari.html#doklady", "Standard", ""], ["o-kancelari.html", "O kanceláři", "o-kancelari"], ["kontakt.html", "Kontakt", "kontakt"]];
const AGENT = { "@type": ["RealEstateAgent", "LocalBusiness"], "@id": URL + "#kancelar", name: "SVOBODOVA. GROUP", url: URL, telephone: "+420778033655", image: URL + "img/og.jpg", address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressCountry: "CZ" } };
const crumbs = c => ({ "@type": "BreadcrumbList", itemListElement: [["Úvod", URL], ...c].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, ...(u ? { item: u } : {}) })) });
const bc = c => `<nav class="bc" aria-label="Drobečková navigace"><ol><li><a href="index.html">Úvod</a></li>${c.map(([n, u], i) => i === c.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${u.replace(URL, "")}">${n}</a></li>`).join("")}</ol></nav>`;

const page = ({ file, title, desc, h1crumb, ld = [], body, act = "", cls = "", js = [], canonical = true, ogImg, dock2 }) => {
  const url = URL + file;
  const graph = { "@context": "https://schema.org", "@graph": [AGENT, { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "cs", isPartOf: { "@type": "WebSite", name: "SVOBODOVA. GROUP", url: URL }, publisher: { "@id": URL + "#kancelar" } }, ...(h1crumb ? [crumbs(h1crumb)] : []), ...ld] };
  const nav = NAV.map(([h, t, k]) => `<a href="${h}"${k && k === act ? ' aria-current="page"' : ""}>${t}</a>`).join("\n        ");
  const oc = act === "oceneni" ? '<a class="btn btn--a btn--s top__oc" href="#cena" data-ocenit>Zjistit cenu</a>' : '<a class="btn btn--a btn--s top__oc" href="oceneni.html">Zjistit cenu</a>';
  const html = `<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
${canonical ? `<link rel="canonical" href="${url}">\n` : ""}<meta name="theme-color" content="#0E0F0F">
${ICONS}
<meta property="og:type" content="website">
<meta property="og:locale" content="cs_CZ">
<meta property="og:site_name" content="SVOBODOVA. GROUP">
<meta property="og:title" content="${esc(title.replace(/ \| SVOBODOVA\. GROUP$/, ""))}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImg || URL + "img/og.jpg"}">
<meta property="og:image:alt" content="SVOBODOVA. GROUP, realitní kancelář v Ostravě">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..800&display=swap">
<link rel="stylesheet" href="../media/web.css">
<link rel="stylesheet" href="v21.css">
<link rel="stylesheet" href="stranky.css">
<link rel="stylesheet" href="v22.css">
<link rel="stylesheet" href="v25.css">
<link rel="stylesheet" href="v25p.css">
<script type="application/ld+json">
${JSON.stringify(graph, null, 1).replace(/</g, "\\u003c")}
</script>
<script>document.documentElement.classList.add("js")</script>
</head>
<body class="sub${cls ? " " + cls : ""}">

<a class="skip" href="#obsah">Přeskočit na obsah</a>
<header class="top top--sub is-s">
  <div class="top__in">
    <a class="wm" href="index.html" aria-label="SVOBODOVA. GROUP, úvod">SVOBODOVA<span class="dot">.</span> GROUP</a>
    <nav class="nav" aria-label="Hlavní">
        ${nav}
    </nav>
    <a class="tel" href="tel:+420778033655" aria-label="Zavolat do kanceláře: 778 033 655">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>
      <span>778 033 655</span>
    </a>
    ${oc}
    <button class="burger" type="button" aria-haspopup="dialog" aria-controls="menu" data-menu><span aria-hidden="true"></span>Menu</button>
  </div>
</header>

<main id="obsah">
${body.includes("<symbol") ? "" : sprite}
${body}
</main>

<footer class="ft">
${rel(ftDk, file.replace(".html", ""))}
</footer>

<nav class="dock" aria-label="Rychlý kontakt">
  <a class="btn btn--a" href="tel:+420778033655"><span class="dock__m">Zavolat</span><span class="dock__d">778&nbsp;033&nbsp;655</span></a>
  ${dock2 || `<a class="btn btn--o" href="${act === "oceneni" ? "#cena" : "oceneni.html"}">Zjistit cenu</a>`}
</nav>

<dialog id="menu" class="menu" aria-label="Menu">
  <div class="menu__in">
    <div class="menu__top"><span class="wm">SVOBODOVA<span class="dot">.</span> GROUP</span><button class="x x--d" type="button" data-close aria-label="Zavřít menu">×</button></div>
    <nav aria-label="Navigace v menu">
      <a href="index.html">Úvod</a><a href="index.html#nabidka">Nabídka</a><a href="oceneni.html">Ocenění</a><a href="index.html#jak-prodavame">Prodej</a><a href="index.html#provize">Provize</a><a href="o-kancelari.html#doklady">Standard</a><a href="o-kancelari.html">O kanceláři</a><a href="kontakt.html">Kontakt</a>
    </nav>
    <a class="btn btn--a" href="tel:+420778033655">Zavolat 778&nbsp;033&nbsp;655</a>
  </div>
</dialog>

<script src="stranky.js" defer></script>
${js.map(s => `<script src="${s}" defer></script>`).join("\n")}
<script src="v22.js" defer></script>
<script src="v25.js" defer></script>
</body>
</html>
`;
  fs.writeFileSync(D + file, webp(fix(html)).replace(/href="#prodejni-denik"/g, 'href="index.html#prodejni-denik"'));
  return file;
};
// v22 kolo 2: místo šablonového piktogramu vpravo věcný údaj stránky (spisová hlavička: údaje kanceláře, telefon)
const pageHead = (crumb, h1, lead, side) => `  <div class="pghd${side ? " pghd--sd" : ""}">
    <div class="w">
      <div class="pghd__m">
      ${bc(crumb)}
      <h1>${h1}</h1>
      ${lead ? `<p class="pghd__lead">${lead}</p>` : ""}
      </div>
      ${side || ""}
    </div>
  </div>`;
const SIDE_KANC = `<dl class="pghd__sd" aria-label="Údaje kanceláře">
        <div><dt>Založeno</dt><dd>1.&nbsp;2.&nbsp;2027</dd></div>
        <div><dt>Působnost</dt><dd>Ostrava a&nbsp;okolí</dd></div>
        <div><dt>Odpovídá</dt><dd>Ing.&nbsp;Simona Svobodová</dd></div>
        <div><dt>IČO</dt><dd>doplníme po založení</dd></div>
      </dl>`;
const SIDE_TEL = `<div class="pghd__sd pghd__tel">
        <span class="pghd__k"><svg class="pi" aria-hidden="true"><use href="#i-tel"/></svg>Telefon do kanceláře</span>
        <a href="tel:+420778033655">778&nbsp;033&nbsp;655</a>
        <span>po–pá 8–19&nbsp;h <span class="ver">DEMO</span></span>
      </div>`;
// kontaktní blok (karta + kroky + formulář) jako sekce v obsahu stránky
const contact = (pg, chci) => {
  let h = rel(ftCon, pg).replace('<form id="kform" novalidate>', '<form id="kform" novalidate data-form>').replace('id="kagain"', 'id="kagain" data-again');
  h = h.replace('<a href="#ico">Zásady ochrany osobních údajů</a> doplníme.', 'Podrobnosti v&nbsp;<a href="ochrana-osobnich-udaju.html">zásadách ochrany osobních údajů</a>. <span class="ver">vzor</span>');
  h = h.replace('<a href="kontakt.html#udaje">Zásady ochrany osobních údajů</a> doplníme.', 'Podrobnosti v&nbsp;<a href="ochrana-osobnich-udaju.html">zásadách ochrany osobních údajů</a>. <span class="ver">vzor</span>');
  if (chci) h = h.replace(/(<input type="radio" name="chci" value="Prodat") checked>/, "$1>").replace(`value="${chci}">`, `value="${chci}" checked>`);
  return `  <section class="ft contact" id="kontakt" aria-labelledby="h-con">\n${h}\n  </section>`;
};
const files = [];
const pi = id => `<svg class="pi" aria-hidden="true"><use href="#${id}"/></svg>`;
const STAV = {
  "byt-3-1-poruba": [18, 7, 23, "Kuchyň působí na fotce tmavší, než je. Fotku vyměníme.", "Cenu doporučuji ponechat. K 5. patru přidáme do inzerátu větu, že dům má dva výtahy."],
  "byt-4-kk-zabreh": [11, 3, 11, "Zájemci se ptají na garážové stání. Doplníme jeho fotku.", "Cenu ponecháváme. Zájemcům posíláme fotku stání a výpis ze smlouvy o jeho užívání."],
  "byt-2-kk-moravska-ostrava": [24, 9, 31, "Dva zájemci čekají na hypotéku. Cenu ponecháváme.", "Dva zájemci čekají na schválení hypotéky. Do té doby cenu neměníme a prohlídky běží dál."]
};
const ssBar = slug => { const [d, p, q] = STAV[slug]; return `<div class="ss" role="group" aria-label="Stav prodeje, ukázková data: ${d} dní v nabídce, ${p} prohlídek, ${q} dotazů"><span class="ss__h">Stav prodeje</span><span class="ss__i">${pi("i-den")}<b>${d}</b> dní</span><span class="ss__i">${pi("i-proh")}<b>${p}</b> prohlídek</span><span class="ss__i">${pi("i-dotaz")}<b>${q}</b> dotazů</span><span class="ver">DEMO</span></div>`; };

// ---------- 1 DETAIL NEMOVITOSTI (3×) ----------
const kc = n => n.toLocaleString("cs-CZ").replace(/\s/g, "&nbsp;") + "&nbsp;Kč";
const card = (l, lazy = true) => `        <li class="pc" data-typ="byt">
          <a class="pc__a" href="${l.slug}.html" aria-label="${l.title}, ${l.m2}&nbsp;m², ${kc(l.price)} (ukázka)">
            <span class="pc__img"><img src="../media/${l.photos[0][0]}.jpg" sizes="(max-width:760px) 92vw, (max-width:900px) 46vw, 30vw" decoding="async"${lazy ? ' loading="lazy"' : ""} alt="${esc(l.photos[0][1])}" width="960" height="720"></span>
            <span class="pc__tag">Ukázka</span>
          </a>
          <div class="pc__body">
            <p class="pc__pr">${kc(l.price)}</p>
            <h3 class="pc__t"><span>${l.title}</span></h3>
            <ul class="pc__ch" role="list">${l.chips.map(c => `<li>${c}</li>`).join("")}</ul>
            ${ssBar(l.slug)}
            <p class="pc__rep"><span>Z pátečního reportu</span>${STAV[l.slug][3]}</p>
          </div>
        </li>`;
for (const l of LIST) {
  const file = l.slug + ".html", url = URL + file, ppm = Math.round(l.price / l.m2);
  const [lat, lon] = l.geo, d = .006;
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${(lon - d * 1.6).toFixed(4)}%2C${(lat - d).toFixed(4)}%2C${(lon + d * 1.6).toFixed(4)}%2C${(lat + d).toFixed(4)}&amp;layer=mapnik&amp;marker=${lat}%2C${lon}`;
  const crumb = [["Nabídka", URL + "index.html#nabidka"], [l.title]];
  const ld = { "@type": "RealEstateListing", "@id": url + "#nabidka", name: `Prodej: ${l.title}, ${l.m2} m² (ukázka)`, url, datePosted: "2026-12-13", image: l.photos.map(p => URL + big(p[0])), description: l.desc[0].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " "),
    offers: { "@type": "Offer", price: l.price, priceCurrency: "CZK", availability: "https://schema.org/InStock", seller: { "@id": URL + "#kancelar" },
      itemOffered: { "@type": "Apartment", name: l.title, numberOfRooms: l.rooms, floorSize: { "@type": "QuantitativeValue", value: l.m2, unitCode: "MTK" }, address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: l.city, addressCountry: "CZ" } } } };
  const others = LIST.filter(x => x !== l);
  const body = `  <article class="dt" aria-labelledby="h-dt">
    <div class="w">
      ${bc(crumb)}
      <div class="dt__hd">
        <div>
          <h1 id="h-dt">Prodej bytu ${l.disp}, ${l.m2}&nbsp;m²</h1>
          <p class="dt__loc">${pin}${l.street}, ${l.city} <span class="ver">ukázka</span></p>
        </div>
        <div class="dt__pr">
          <b>${kc(l.price)}</b>
          <small>${kc(ppm)} za m² · ${l.priceNote}</small>
          <div class="dt__tools">
            <button class="ib" type="button" data-save aria-pressed="false">${heart}Uložit</button>
            <a class="ib" href="#prohlidka">Domluvit prohlídku</a>
          </div>
        </div>
      </div>

      <section class="sp" aria-labelledby="h-sp">
        <div class="sp__hd"><h2 id="h-sp">Stav prodeje <small>k&nbsp;pátku 26.&nbsp;2.&nbsp;2027</small></h2><span class="ver">DEMO: ukázková data</span></div>
        <ul class="sp__n" role="list">
          <li>${pi("i-den")}<b>${STAV[l.slug][0]}</b><span>dní v&nbsp;nabídce</span></li>
          <li>${pi("i-proh")}<b>${STAV[l.slug][1]}</b><span>prohlídek</span></li>
          <li>${pi("i-dotaz")}<b>${STAV[l.slug][2]}</b><span>dotazů</span></li>
        </ul>
        <p class="sp__rep"><span>Z posledního reportu prodávajícímu</span>${STAV[l.slug][4]}</p>
        <p class="sp__why">Stav prodeje ukazujeme veřejně stejně, jako ho každý pátek posíláme prodávajícímu v&nbsp;reportu, aby bylo vidět, že čísla nic neskrývají. Zveřejňujeme ho jen se souhlasem prodávajícího, který dává ve zprostředkovatelské smlouvě. <a href="index.html#prodejni-denik">Jak vypadá páteční report</a></p>
      </section>

      <div class="gal__wrap">
        <span class="gal__tag">Ukázka · ilustrační foto</span>
        <div class="gal" role="list" aria-label="Fotografie nemovitosti">
${l.photos.map(([n, alt], i) => `          <button class="gal__i" type="button" role="listitem" aria-label="Zvětšit fotku ${i + 1} z&nbsp;${l.photos.length}: ${esc(alt)}"><img src="../media/${n}.jpg" data-full="${big(n)}" sizes="${i ? "(max-width:760px) 100vw, 30vw" : "(max-width:760px) 100vw, 62vw"}" alt="${esc(alt)}" width="960" height="720"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"></button>`).join("\n")}
          <button class="gal__all" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Všechny fotky (${l.photos.length})</button>
        </div>
        <span class="gal__n" aria-hidden="true">1 / ${l.photos.length}</span>
      </div>
      <p class="dt__src">Fotky jsou ilustrační (interiéry Unsplash${l.photoSrc ? ", " + l.photoSrc : ""}). Skutečné fotografie doplní kancelář.</p>

      <div class="dt__grid">
        <div>
          <ul class="dt__f" role="list" aria-label="Hlavní údaje">
${l.facts.map(([a, b]) => `            <li><small>${a}</small><b>${b}</b></li>`).join("\n")}
          </ul>

          <section class="dt__b" aria-labelledby="h-po">
            <h2 id="h-po">Popis</h2>
${l.desc.map(p => `            <p>${p}</p>`).join("\n")}
            <p><span class="ver">DEMO: ukázkový inzerát, nejde o&nbsp;skutečnou nabídku</span></p>
          </section>

          <section class="dt__b" aria-labelledby="h-pa">
            <h2 id="h-pa">Parametry</h2>
            <dl class="prm">
${l.params.map(([a, b]) => `              <div><dt>${a}</dt><dd>${b}</dd></div>`).join("\n")}
            </dl>
            <div class="penbs" role="img" aria-label="Průkaz energetické náročnosti: třída ${l.penb[0].toUpperCase()}, ${l.penb[1]} kWh/m² za rok (ukázka)">
              <p class="penbs__h">Průkaz energetické náročnosti budovy <span class="ver">DEMO</span></p>
              <div class="penbs__s">${"abcdefg".split("").map(x => `<span class="penbs__${x}${x === l.penb[0] ? " is-on" : ""}">${x.toUpperCase()}${x === l.penb[0] ? `<b>${l.penb[1]}&nbsp;kWh/m²·rok</b>` : ""}</span>`).join("")}</div>
            </div>
          </section>

          <section class="dt__b" aria-labelledby="h-lo">
            <h2 id="h-lo">Poloha</h2>
            <div class="map">
              <div class="map__f">
                ${pin.replace("<svg", '<svg width="44" height="44"')}
                <p>${l.street}, ${l.city}. Mapu načteme z&nbsp;OpenStreetMap až po kliknutí, do té doby se nikam nic neposílá.</p>
                <button class="btn btn--i btn--s" type="button" data-map="${osm}" data-title="Mapa: ${l.street}, ${l.city}">Zobrazit mapu</button>
              </div>
            </div>
            <p class="map__l"><a href="https://mapy.com/fnc/v1/showmap?mapset=basic&amp;center=${lon},${lat}&amp;zoom=16&amp;marker=true" rel="noopener" target="_blank">Otevřít v&nbsp;Mapy.com</a><span>Poloha i vzdálenosti jsou orientační <span class="ver">DEMO</span></span></p>
            <ul class="okoli" role="list" aria-label="V okolí">
${l.near.map(([a, b]) => `              <li>${a}<span>${b}</span></li>`).join("\n")}
            </ul>
          </section>

          <section class="dt__b" aria-labelledby="h-st">
            <h2 id="h-st">Co od nás při koupi dostanete</h2>
            <ul class="dt__std" role="list">
              <li><b>D4</b><strong>Peníze jen v&nbsp;úschově</strong><span>Kupní cenu skládáte u&nbsp;advokáta, notáře nebo banky, nikdy u&nbsp;kanceláře. <a href="o-kancelari.html#d4">Jak si to ověříte</a></span></li>
              <li><b>D5</b><strong>Cena podle prodejů</strong><span>Na požádání ukážeme prodeje z&nbsp;katastru, o&nbsp;které se cena opírá. <a href="o-kancelari.html#d5">Jak si to ověříte</a></span></li>
            </ul>
          </section>
        </div>

        <aside class="ak" id="prohlidka" aria-labelledby="h-ak">
          <div class="ak__p">
            <img src="../media/portret-who.jpg" alt="Zástupná fotka, portrét Simony Svobodové bude doplněn" width="72" height="90" sizes="72px" loading="lazy" decoding="async">
            <div><p class="ak__n">Ing.&nbsp;Simona Svobodová</p><p class="ak__r">majitelka kanceláře, makléřka této nabídky <span class="ver">Zástupný portrét</span></p></div>
          </div>
          <a class="btn btn--a ak__tel" href="tel:+420778033655">Zavolat 778&nbsp;033&nbsp;655</a>
          <h2 id="h-ak">Domluvit prohlídku</h2>
          <p class="ak__h">Ozveme se do 24&nbsp;hodin s&nbsp;termíny. <span class="ver">DEMO</span></p>
          <div class="kf">
            <form novalidate data-form aria-labelledby="h-ak">
              <div class="f"><label for="p-j">Jméno</label><input id="p-j" name="jmeno" autocomplete="name" required aria-describedby="pe-j"><p class="err" id="pe-j">Doplňte prosím jméno.</p></div>
              <div class="f"><label for="p-t">Telefon</label><input id="p-t" name="tel" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="pe-t"><p class="err" id="pe-t">Doplňte prosím telefon (alespoň 9&nbsp;číslic).</p></div>
              <div class="f"><label for="p-z">Zpráva <small>nepovinné</small></label><textarea id="p-z" name="zprava" rows="3">Mám zájem o&nbsp;prohlídku: ${l.title}, ${l.m2}&nbsp;m².</textarea></div>
              <button class="btn btn--i" type="submit">Odeslat žádost o&nbsp;prohlídku</button>
              <p class="fine">Údaje použijeme jen k&nbsp;domluvě prohlídky. <a href="ochrana-osobnich-udaju.html">Ochrana osobních údajů</a></p>
            </form>
            <div class="ok" hidden tabindex="-1">
              <p class="ok__demo"><span class="ver">DEMO</span> Takto bude potvrzení vypadat. V&nbsp;ukázce se nic neodeslalo.</p>
              <p class="ok__t">Žádost o&nbsp;prohlídku máme</p>
              <p>Ozveme se do 24&nbsp;hodin z&nbsp;čísla 778&nbsp;033&nbsp;655.</p>
              <button class="btn btn--o" type="button" data-again>Napsat znovu</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </article>

  <section class="sim" aria-labelledby="h-sim">
    <div class="w">
      <div class="blk__hd"><h2 id="h-sim">Další byty v&nbsp;nabídce</h2><p>Nabídka je ukázková, skutečné byty a&nbsp;domy doplníme z&nbsp;realitního systému kanceláře.</p></div>
      <ul class="sim__g" role="list">
${others.map(o => card(o)).join("\n")}
        <li class="sim__ask"><h3>Nenašli jste, co hledáte?</h3><p>Napište čtvrť, dispozici a&nbsp;rozpočet. Ozveme se, jakmile budeme mít nabídku, která sedí. <span class="ver">DEMO</span></p><a class="btn btn--i btn--s" href="kontakt.html?chci=Koupit">Zadat poptávku</a></li>
      </ul>
    </div>
  </section>

  <dialog class="lb" id="lb" aria-label="Fotografie nemovitosti">
    <div class="lb__top"><span data-lb-n>1 / ${l.photos.length}</span><button class="x--l" type="button" data-lb-x aria-label="Zavřít fotky">×</button></div>
    <div class="lb__st">
      <button class="lb__nav lb__nav--p" type="button" data-lb-p aria-label="Předchozí fotka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <figure><img src="${big(l.photos[0][0])}" alt="" width="960" height="720"></figure>
      <button class="lb__nav lb__nav--n" type="button" data-lb-n2 aria-label="Další fotka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <p class="lb__cap"></p>
  </dialog>`;
  files.push(page({ file, title: `Prodej bytu ${l.disp}, ${l.m2} m², ${l.city} (ukázka) | SVOBODOVA. GROUP`, desc: `Ukázkový inzerát: byt ${l.disp}, ${l.m2} m², ${l.street}, ${l.city}, ${l.price.toLocaleString("cs-CZ")} Kč. Prohlídku domluví SVOBODOVA. GROUP.`,
    h1crumb: crumb, ld: [ld], body, act: "nabidka", dock2: '<a class="btn btn--o" href="#prohlidka">Prohlídka</a>', ogImg: URL + big(l.photos[0][0]) }));
}

// ---------- 2 OCENĚNÍ ----------
{
  let val = rel(sec("val"), "oceneni");
  val = must(val, '<section class="val" id="cena"', '<section class="val val--pg" id="cena"');
  val = must(val, '<div class="val__hd">', `${bc([["Ocenění"]])}\n      <div class="val__hd">`);
  val = must(val, '<h2 id="h-val">Kolik stojí vaše nemovitost v&nbsp;Ostravě?</h2>', '<h1 id="h-val">Ocenění nemovitosti v&nbsp;Ostravě zdarma</h1>');
  val = val.replace('loading="lazy" decoding="async"', 'decoding="async"');
  const body = `${sprite}
${val}

  <section class="blk" aria-labelledby="h-rep">
    <div class="w rep">
      <figure class="sheet" aria-label="Ukázka písemného ocenění">
        <span class="ver">ukázka</span>
        <p class="sheet__wm">SVOBODOVA<span class="dot">.</span> GROUP</p>
        <p class="sheet__k">Písemné ocenění nemovitosti</p>
        <p class="sheet__t">Byt 3+1, 68&nbsp;m², Ostrava-Poruba</p>
        <p class="sheet__v"><span>Doporučená nabídková cena</span><b>3,85&nbsp;mil.&nbsp;Kč</b></p>
        <table>
          <caption class="v-sr">Srovnatelné prodeje z katastru (ukázková čísla)</caption>
          <thead><tr><th scope="col">Prodej z&nbsp;katastru</th><th scope="col">Datum</th><th scope="col">Kč za m²</th></tr></thead>
          <tbody>
            <tr><td>Hlavní třída, 3+1, 63&nbsp;m²</td><td>10/2026</td><td>57&nbsp;700</td></tr>
            <tr><td>Opavská, 3+1, 71&nbsp;m²</td><td>08/2026</td><td>54&nbsp;300</td></tr>
            <tr><td>Dělnická, 3+1, 75&nbsp;m²</td><td>06/2026</td><td>56&nbsp;600</td></tr>
          </tbody>
        </table>
        <p class="sheet__sig"><span>Zpracovala Ing.&nbsp;Simona Svobodová<br>do 48&nbsp;h od prohlídky</span><i aria-hidden="true">Svobodová</i></p>
      </figure>
      <div>
        <h2 id="h-rep">Co v&nbsp;písemném ocenění dostanete</h2>
        <ol class="rep__l" role="list">
          <li><b>Doporučenou nabídkovou cenu</b><span>Jedno číslo, za které doporučujeme nemovitost nabídnout, a&nbsp;rozpětí, ve kterém se prodej pravděpodobně uzavře.</span></li>
          <li><b>Prodeje z&nbsp;katastru, o&nbsp;které se cena opírá</b><span>Srovnatelné byty a&nbsp;domy ve stejné čtvrti s&nbsp;datem prodeje. Dohledáte si je sami.</span></li>
          <li><b>Co cenu zvedá a&nbsp;co ji snižuje</b><span>Stav, patro, výtah, dispozice, energetická náročnost a&nbsp;co se vyplatí opravit před prodejem.</span></li>
          <li><b>Odhad, za jak dlouho se prodá</b><span>Podle poptávky v&nbsp;dané čtvrti. Dobu prodeje nesladíme, řekneme ji na rovinu.</span></li>
        </ol>
        <p class="legal-mini">Ocenění je zdarma a&nbsp;k&nbsp;ničemu vás nezavazuje. Nejde o&nbsp;znalecký posudek; ten potřebujete hlavně pro banku nebo dědictví a&nbsp;rádi vám doporučíme znalce. <span class="ver">DEMO</span></p>
      </div>
    </div>
  </section>

  <section class="blk blk--s" aria-labelledby="h-how">
    <div class="w how">
      <div><h2 id="h-how">Jak ocenění probíhá</h2><p class="pghd__lead">Od první zprávy po písemnou cenu zhruba tři dny. Prohlídka trvá asi hodinu.</p></div>
      ${nxt}
    </div>
  </section>

${contact("oceneni", "Ocenit")}`;
  files.push(page({ file: "oceneni.html", title: "Ocenění nemovitosti v Ostravě zdarma | SVOBODOVA. GROUP", desc: "Orientační cena bytu nebo domu v Ostravě hned online, písemné ocenění podložené prodeji z katastru do 48 hodin od prohlídky. Zdarma a bez závazku.",
    h1crumb: [["Ocenění"]], act: "oceneni", js: ["v21.js"], body,
    ld: [{ "@type": "Service", "@id": URL + "oceneni.html#sluzba", serviceType: "Ocenění nemovitosti", name: "Ocenění nemovitosti v Ostravě", provider: { "@id": URL + "#kancelar" }, areaServed: { "@type": "City", name: "Ostrava" } }] }));
}

// ---------- 3 O KANCELÁŘI + STANDARD ----------
{
  const ag = rel(sec("ag"), "o-kancelari").replace('loading="lazy" decoding="async"', 'decoding="async"');
  const std = rel(sec("std"), "o-kancelari"), zl = sec("zl");
  const body = `${sprite}
${pageHead([["O kanceláři"]], 'Kancelář, za kterou ručí majitelka<span class="dot">.</span>', 'SVOBODOVA. GROUP je nová realitní kancelář v&nbsp;Ostravě. Od 1.&nbsp;2.&nbsp;2027 ji vede Ing.&nbsp;Simona Svobodová. <b>Recenze zatím nemáme, proto stavíme na tom, co si ověříte sami.</b>', SIDE_KANC)}

${ag}

${std}

  <section class="blk" aria-labelledby="h-fx">
    <div class="w">
      <div class="blk__hd"><h2 id="h-fx">Kancelář v&nbsp;číslech a&nbsp;rejstřících</h2><p>Údaje, které si můžete zkontrolovat ve veřejných rejstřících. Chybějící doplníme po založení firmy.</p></div>
      <dl class="fx">
        <div><dt>Obchodní název</dt><dd>SVOBODOVA. GROUP</dd></div>
        <div><dt>Majitelka</dt><dd>Ing.&nbsp;Simona Svobodová</dd></div>
        <div><dt>Zahájení činnosti</dt><dd>1.&nbsp;2.&nbsp;2027</dd></div>
        <div><dt>Působnost</dt><dd>Ostrava a&nbsp;okolí</dd></div>
        <div><dt>IČO</dt><dd>doplníme<br><span class="ver">DEMO</span></dd></div>
        <div><dt>Pojištění odpovědnosti</dt><dd>doplníme pojišťovnu<br><span class="ver">DEMO</span></dd></div>
        <div><dt>Oprávnění</dt><dd>realitní zprostředkování, zákon č.&nbsp;39/2020&nbsp;Sb.</dd></div>
        <div><dt>Telefon</dt><dd><a href="tel:+420778033655">778&nbsp;033&nbsp;655</a></dd></div>
      </dl>
      <div class="cta" style="margin-top:56px">
        <div><h2>Chcete se nejdřív potkat?</h2><p>Zavolejte nebo napište. Na první schůzce nic nepodepisujete a&nbsp;vzor smlouvy si odnesete domů.</p></div>
        <div class="cta__b"><a class="btn btn--a" href="tel:+420778033655">Zavolat 778&nbsp;033&nbsp;655</a><a class="btn btn--l" href="kontakt.html">Napsat zprávu</a></div>
      </div>
    </div>
  </section>

${zl}`;
  files.push(page({ file: "o-kancelari.html", title: "O kanceláři a Standard D1–D7 | SVOBODOVA. GROUP", desc: "Kdo stojí za realitní kanceláří SVOBODOVA. GROUP v Ostravě a sedm písemných závazků Standardu SVOBODOVA, u každého s dokladem k ověření.",
    h1crumb: [["O kanceláři"]], act: "o-kancelari", cls: "has-zl", js: ["v21.js"], body,
    ld: [{ "@type": "AboutPage", "@id": URL + "o-kancelari.html#o", about: { "@id": URL + "#kancelar" } }, { "@type": "Person", name: "Simona Svobodová", honorificPrefix: "Ing.", jobTitle: "zakladatelka a majitelka", worksFor: { "@id": URL + "#kancelar" } }] }));
}

// ---------- 4 KONTAKT ----------
{
  const body = `${pageHead([["Kontakt"]], 'Kontakt<span class="dot">.</span>', 'Zavolejte, napište nebo vyplňte formulář. Ozveme se do 24&nbsp;hodin.', SIDE_TEL)}

  <section class="blk" aria-labelledby="h-kt" style="padding-bottom:0">
    <div class="w">
      <h2 id="h-kt" class="v-sr">Kontaktní údaje</h2>
      <dl class="fx">
        <div><dt>Telefon</dt><dd><a href="tel:+420778033655">+420&nbsp;778&nbsp;033&nbsp;655</a></dd></div>
        <div><dt>E-mail</dt><dd>simona@svobodovagroup.cz<br><span class="ver">připravujeme</span></dd></div>
        <div><dt>Kde se potkáme</dt><dd>u&nbsp;vás nebo na nemovitosti, adresu kanceláře doplníme <span class="ver">DEMO</span></dd></div>
        <div><dt>Kdy volat</dt><dd>po–pá 8–19&nbsp;h <span class="ver">DEMO</span></dd></div>
      </dl>
    </div>
  </section>

${contact("kontakt")}

  <section class="blk blk--s" id="udaje" aria-labelledby="h-ud">
    <div class="w">
      <div class="blk__hd"><h2 id="h-ud">Právní a&nbsp;fakturační údaje</h2><p>Údaje, které musí realitní kancelář zveřejnit. Doplníme je po založení firmy. <span class="ver">DEMO</span></p></div>
      <dl class="fx">
        <div><dt>Podnikatel</dt><dd>Ing.&nbsp;Simona Svobodová, SVOBODOVA. GROUP</dd></div>
        <div><dt>IČO a&nbsp;sídlo</dt><dd>doplníme</dd></div>
        <div><dt>Zápis</dt><dd>živnostenský rejstřík, realitní zprostředkování</dd></div>
        <div><dt>Dozor</dt><dd>Česká obchodní inspekce, <a href="https://www.coi.gov.cz" rel="noopener" target="_blank">coi.gov.cz</a></dd></div>
      </dl>
      <p class="legal-mini">Spotřebitelské spory lze řešit mimosoudně u&nbsp;České obchodní inspekce, <a href="https://adr.coi.gov.cz" rel="noopener" target="_blank">adr.coi.gov.cz</a>. Jak nakládáme s&nbsp;osobními údaji, popisují <a href="ochrana-osobnich-udaju.html">zásady ochrany osobních údajů</a>. Web nepoužívá cookies, viz <a href="cookies.html">informace o&nbsp;cookies</a>.</p>
    </div>
  </section>`;
  files.push(page({ file: "kontakt.html", title: "Kontakt | SVOBODOVA. GROUP, realitní kancelář Ostrava", desc: "Kontakt na realitní kancelář SVOBODOVA. GROUP v Ostravě: telefon 778 033 655, formulář pro prodej, ocenění, koupi i pronájem. Ozveme se do 24 hodin.",
    h1crumb: [["Kontakt"]], act: "kontakt", body, ld: [{ "@type": "ContactPage", "@id": URL + "kontakt.html#k", about: { "@id": URL + "#kancelar" } }] }));
}

// ---------- 5 PRÁVNÍ STRÁNKY ----------
const legal = (file, h1, crumb, desc, note, parts, upd) => {
  const body = `${pageHead([[crumb]], h1, "")}
  <div class="w lg">
    <nav class="toc" aria-label="Obsah stránky"><p>Na této stránce</p><ol>${parts.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ol></nav>
    <div class="lgdoc">
      <p class="note"><span class="ver">vzor</span><span>${note}</span></p>
${parts.map(([id, t, h]) => `      <h2 id="${id}">${t}</h2>\n      ${h}`).join("\n")}
      <p class="upd">${upd}</p>
    </div>
  </div>`;
  files.push(page({ file, title: `${crumb} | SVOBODOVA. GROUP`, desc, h1crumb: [[crumb]], body }));
};
legal("ochrana-osobnich-udaju.html", "Ochrana osobních údajů", "Ochrana osobních údajů",
  "Jak realitní kancelář SVOBODOVA. GROUP v Ostravě zpracovává osobní údaje z formulářů, při zprostředkování prodeje a podle zákona proti praní peněz.",
  "<b>Vzor k doplnění.</b> Před spuštěním webu text zkontroluje a doplní Simona Svobodová, případně advokát: IČO, sídlo, e-mail, poskytovatele a lhůty.",
  [["spravce", "Kdo údaje zpracovává", `<p>Správcem osobních údajů je Ing.&nbsp;Simona Svobodová, podnikající pod názvem SVOBODOVA. GROUP, IČO doplníme, se sídlem doplníme (dále „my“). Napsat nám můžete na simona@svobodovagroup.cz (připravujeme) nebo zavolat na 778&nbsp;033&nbsp;655.</p>`],
   ["udaje", "Jaké údaje zpracováváme", `<ul><li>Z&nbsp;formulářů: jméno, telefon, e-mail a&nbsp;text zprávy.</li><li>Při ocenění a&nbsp;prodeji: údaje o&nbsp;nemovitosti a&nbsp;vlastnictví, které nám sami předáte nebo které jsou v&nbsp;katastru nemovitostí.</li><li>Při uzavření smlouvy: identifikační údaje, které nám ukládá zákon (například datum narození a&nbsp;číslo dokladu totožnosti).</li></ul>`],
   ["ucely", "Proč a na jakém základě", `<table><thead><tr><th scope="col">Účel</th><th scope="col">Právní základ (GDPR)</th></tr></thead><tbody>
        <tr><td>Odpověď na vaši zprávu, ocenění, domluva prohlídky</td><td>jednání o&nbsp;smlouvě na vaši žádost, čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;b</td></tr>
        <tr><td>Zprostředkování prodeje, koupě nebo pronájmu</td><td>plnění smlouvy, čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;b</td></tr>
        <tr><td>Identifikace klienta podle zákona č.&nbsp;253/2008&nbsp;Sb. (proti praní peněz), účetnictví a&nbsp;daně</td><td>právní povinnost, čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;c</td></tr>
        <tr><td>Ochrana našich právních nároků</td><td>oprávněný zájem, čl.&nbsp;6 odst.&nbsp;1 písm.&nbsp;f</td></tr></tbody></table>`],
   ["doba", "Jak dlouho údaje uchováváme", `<ul><li>Zprávy, ze kterých smlouva nevznikla: 12 měsíců <span class="ver">DEMO</span>.</li><li>Smlouvy a&nbsp;související komunikace: po dobu trvání smlouvy a&nbsp;poté do uplynutí promlčecích lhůt.</li><li>Údaje z&nbsp;identifikace klienta: 10 let, jak ukládá zákon č.&nbsp;253/2008&nbsp;Sb.</li><li>Účetní a&nbsp;daňové doklady: po dobu, kterou stanoví účetní a&nbsp;daňové předpisy.</li></ul>`],
   ["prijemci", "Komu údaje předáváme", `<p>Údaje předáváme jen tam, kde je to potřeba: advokátovi, notáři nebo bance kvůli úschově a&nbsp;smlouvám, účetní, poskytovateli e-mailu a&nbsp;webhostingu. Seznam konkrétních poskytovatelů doplníme <span class="ver">DEMO</span>. Údaje neprodáváme a&nbsp;nepoužíváme k&nbsp;reklamě.</p>`],
   ["prava", "Vaše práva", `<p>Máte právo na přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování, přenositelnost a&nbsp;právo vznést námitku proti zpracování na základě oprávněného zájmu. Stačí nám napsat nebo zavolat, odpovíme nejpozději do jednoho měsíce.</p><p>Pokud nesouhlasíte s&nbsp;tím, jak s&nbsp;údaji nakládáme, můžete podat stížnost u&nbsp;Úřadu pro ochranu osobních údajů, <a href="https://uoou.gov.cz" rel="noopener" target="_blank">uoou.gov.cz</a>.</p>`],
   ["web", "Web a cookies", `<p>Web nepoužívá cookies ani analytické nástroje. Podrobnosti najdete v&nbsp;<a href="cookies.html">informacích o&nbsp;cookies</a>.</p>`]],
  "Vzor připravený 13.&nbsp;12.&nbsp;2026. Účinnost doplníme se spuštěním webu.");
legal("cookies.html", "Cookies", "Cookies",
  "Web realitní kanceláře SVOBODOVA. GROUP nepoužívá cookies ani analytiku, proto nezobrazuje cookie lištu. Co se načítá z jiných serverů.",
  "<b>Vzor k potvrzení.</b> Platí, dokud na web nepřidáme analytiku nebo reklamu. Pak doplníme lištu se souhlasem a tento text upravíme.",
  [["co", "Používá web cookies?", `<p>Ne. Web neukládá do vašeho prohlížeče žádné cookies ani podobné identifikátory a&nbsp;nepoužívá analytické ani reklamní nástroje. Proto po vás nechceme souhlas a&nbsp;nezobrazujeme cookie lištu.</p><p>Tlačítko „Uložit“ u&nbsp;nabídek je v&nbsp;ukázce jen vizuální a&nbsp;nic neukládá.</p>`],
   ["cizi", "Co se načítá z jiných serverů", `<table><thead><tr><th scope="col">Služba</th><th scope="col">Kdy</th><th scope="col">Co se předává</th></tr></thead><tbody>
        <tr><td>Google Fonts (písmo Host Grotesk)</td><td>při každém načtení stránky v&nbsp;náhledu</td><td>IP adresa a&nbsp;údaje o&nbsp;prohlížeči. Před spuštěním písmo umístíme na náš server <span class="ver">DEMO</span>.</td></tr>
        <tr><td>OpenStreetMap (mapa u&nbsp;nabídky)</td><td>až když kliknete na „Zobrazit mapu“</td><td>IP adresa a&nbsp;údaje o&nbsp;prohlížeči</td></tr></tbody></table>`],
   ["zmena", "Když se to změní", `<p>Pokud na web přidáme měření návštěvnosti nebo jiné nástroje, které cookies používají, zeptáme se vás předem na souhlas a&nbsp;tuto stránku aktualizujeme.</p>`]],
  "Vzor připravený 13.&nbsp;12.&nbsp;2026.");

// ---------- 6 404 ----------
{
  const body = `  <section class="e4" aria-labelledby="h-e4">
    <div class="w">
      <p class="e4__k" aria-hidden="true">404<span class="dot">.</span></p>
      <h1 id="h-e4">Tuhle stránku jsme nenašli</h1>
      <p>Odkaz je možná starý nebo v&nbsp;něm chybí písmeno. Zkuste jednu z&nbsp;těchto stránek, nebo rovnou zavolejte na <a href="tel:+420778033655">778&nbsp;033&nbsp;655</a>.</p>
      <ul class="e4__l" role="list">
        <li><a href="index.html#nabidka"><b>Nabídka nemovitostí</b><span>Byty a&nbsp;domy v&nbsp;Ostravě</span></a></li>
        <li><a href="oceneni.html"><b>Ocenění zdarma</b><span>Kolik stojí vaše nemovitost</span></a></li>
        <li><a href="kontakt.html"><b>Kontakt</b><span>Ozveme se do 24&nbsp;hodin</span></a></li>
      </ul>
    </div>
  </section>`;
  // base: 404 se servíruje z libovolné cesty, relativní odkazy proto vztahujeme k /v25/
  files.push(page({ file: "404.html", title: "Stránka nenalezena | SVOBODOVA. GROUP", desc: "Stránka nebyla nalezena. Pokračujte na nabídku, ocenění nebo kontakt realitní kanceláře SVOBODOVA. GROUP.", canonical: false, body }));
  let e = fs.readFileSync(D + "404.html", "utf8");
  e = e.replace("<head>\n", `<head>\n<base href="/svobodova-group-ukazka/v25/">\n`);
  fs.writeFileSync(D + "404.html", e);
}

// ---------- sitemap, robots, manifest ----------
const all = ["", ...files.filter(f => f !== "404.html")];
fs.writeFileSync(D + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(f => `  <url><loc>${URL}${f}</loc><lastmod>2026-12-13</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(D + "robots.txt", `# Náhled v22: stránky mají <meta name="robots" content="noindex, nofollow">, vyhledávače je nezařadí.
# GitHub Pages čte robots.txt jen z kořene domény; tento soubor je připravený pro ostrou doménu.
# Při spuštění: smazat noindex v hlavičkách a ponechat Allow + Sitemap níže.
User-agent: *
Allow: /

Sitemap: ${URL}sitemap.xml
`);
fs.writeFileSync(D + "site.webmanifest", JSON.stringify({ name: "SVOBODOVA. GROUP", short_name: "Svobodová", start_url: "./", display: "browser", background_color: "#FFFFFF", theme_color: "#0E0F0F",
  icons: [{ src: "img/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "img/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 1));
console.log("ok", files.join(" "));
