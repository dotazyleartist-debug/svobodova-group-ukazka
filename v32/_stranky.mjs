// v32: generátor podstránek. Spuštění z kořene repa: node v32/_stranky.mjs
// Hlavička/patička/formulář/kalkulačka/Standard se berou z v32/_index.html, obsah (texty, fakta, head, JSON-LD) z v25/<stejný název>.html.
import fs from "fs";
const R = f => { const t = fs.readFileSync(f, "utf8"); return f.startsWith("v25/") ? t.replace(/<svg[\s\S]*?<\/svg>/g, "") : t; };
const idx = R("v32/_index.html");
const cut = (s, a, b) => { const i = s.indexOf(a); if (i < 0) throw new Error("nenalezeno: " + a); const j = s.indexOf(b, i); return s.slice(i, j + b.length); };
const HLAVICKA = cut(idx, "<!--HLAVICKA-->", "<!--/HLAVICKA-->").replace(/<!--\/?HLAVICKA-->\n?/g, "");
const PATICKA = cut(idx, "<!--PATICKA-->", "<!--/PATICKA-->").replace(/<!--\/?PATICKA-->\n?/g, "");
const ZL = cut(idx, '<section class="zl"', "</section>");
const STD = cut(idx, '<section class="sec std"', "</section>").replace('href="#prodejni-denik"', 'href="index.html#prodejni-denik"');
const CALC = cut(idx, '<form class="calc" data-calc', "</form>").replace('href="oceneni.html">Požádat', 'href="#form">Požádat');
const FORM = cut(idx, '<form class="form" id="form"', "</form>");
const ICONS = idx.split("\n").slice(18, 22).join("\n");
const BASE = "/svobodova-group-ukazka/v32/";
const FONT = '<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,300..800;1,400..600&display=swap" onload="this.onload=null;this.rel=\'stylesheet\'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,300..800;1,400..600&display=swap"></noscript>';
const strip = s => s.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/\s*<span class="ver[^"]*">[^<]*<\/span>/g, "");
const T = s => strip(s).replace(/<[^>]+>/g, "").trim();
const grab = (s, re, i = 1) => { const m = s.match(re); if (!m) throw new Error("nenalezeno " + re); return m[i]; };

// relativní cesty → absolutní (jen 404)
const abs = h => h.replace(/\b(href|src)="([^"]*)"/g, (m, a, v) => {
  if (/^(https?:|\/|#|tel:|mailto:|data:)/.test(v)) return m;
  if (v.startsWith("../")) return `${a}="/svobodova-group-ukazka/${v.slice(3)}"`;
  return `${a}="${BASE}${v.replace(/^\.\//, "")}"`;
});

function head(name, abspaths) {
  const s = R(`v25/${name}.html`), h = s.split("<body")[0];
  const one = re => (h.match(re) || [""])[0];
  const ld = (h.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join("\n");
  const og = (h.match(/<meta (?:property="og:|name="twitter:)[^>]*>/g) || []).join("\n");
  const can = one(/<link rel="canonical"[^>]*>/);
  let out = ["<!DOCTYPE html>", '<html lang="cs">', "<head>", '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
    one(/<title>[\s\S]*?<\/title>/), one(/<meta name="description"[^>]*>/), one(/<meta name="robots"[^>]*>/), can, og,
    '<meta name="theme-color" content="#131615">', ICONS,
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>', FONT,
    '<link rel="stylesheet" href="v32.css">', '<link rel="stylesheet" href="v32p.css">', ld, '<script>document.documentElement.classList.add("js")</script>', "</head>"].filter(Boolean).join("\n").replaceAll("/v25/", "/v32/");
  if (abspaths) out = abs(out);
  return out;
}
function page(name, main, { abspaths = false, noZl = true } = {}) {
  let body = `<body>\n${HLAVICKA}<main id="obsah" class="pg">\n${main}\n</main>\n${PATICKA}\n`;
  if (!noZl) body += ZL + "\n";
  body += '<script src="v32.js" defer></script>\n</body>\n</html>\n';
  let html = head(name, abspaths) + "\n" + body;
  if (abspaths) { html = html.replace(/<head>[\s\S]*?<\/head>/, m => m.replace('href="v32.css"', `href="${BASE}v32.css"`).replace('href="v32p.css"', `href="${BASE}v32p.css"`)); html = abs(html).replace('src="v32.js"', `src="${BASE}v32.js"`); }
  fs.writeFileSync(`v32/${name}.html`, html);
  console.log(`v32/${name}.html`, html.length);
}

// ---------- byty ----------
function byt(name) {
  const s = R(`v25/${name}.html`), m = s.slice(s.indexOf("<main"), s.indexOf("</article>")).replace(/<svg[\s\S]*?<\/svg>/g, "");
  const h1 = T(grab(m, /<h1[^>]*>([\s\S]*?)<\/h1>/));
  const loc = T(grab(m, /<p class="dt__loc">([\s\S]*?)<\/p>/));
  const price = T(grab(m, /<div class="dt__pr">\s*<b>([\s\S]*?)<\/b>/)), ppm = T(grab(m, /<div class="dt__pr">[\s\S]*?<small>([\s\S]*?)<\/small>/));
  const nums = [...m.matchAll(/<li><b>(\d+)<\/b><span>([^<]*)<\/span><\/li>/g)].map(x => +x[1]);
  const [dny, proh, dot] = nums;
  const date = grab(m, /<h2 id="h-sp">Stav prodeje <small>([\s\S]*?)<\/small>/);
  const rep = T(grab(m, /<p class="sp__rep"><span>[\s\S]*?<\/span>([\s\S]*?)<\/p>/));
  const gal = [...m.matchAll(/<button class="gal__i"[^>]*><img src="img\/(d-byt-\d)-960\.webp"[^>]*alt="([^"]*)"/g)].slice(0, 2).map(x => ({ id: x[1], alt: x[2] }));
  const src = T(grab(m, /<p class="dt__src">([\s\S]*?)<\/p>/));
  const para = [...grab(m, /<h2 id="h-po">Popis<\/h2>([\s\S]*?)<\/section>/).matchAll(/<p>([\s\S]*?)<\/p>/g)].map(x => x[1]).filter(x => !/class="ver"/.test(x));
  const facts = [...m.matchAll(/<li><small>([^<]*)<\/small><b>([\s\S]*?)<\/b><\/li>/g)].map(x => [x[1], T(x[2])]).filter(x => ["Dispozice", "Užitná plocha", "Stav"].includes(x[0]));
  const prm = [...grab(m, /<dl class="prm">([\s\S]*?)<\/dl>/).matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(x => [x[1], x[2]]);
  const okoli = [...grab(m, /<ul class="okoli"[^>]*>([\s\S]*?)<\/ul>/).matchAll(/<li>([^<]*)<span>([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], x[2]]);
  const mapy = grab(m, /<p class="map__l"><a href="([^"]*)"/);
  const adr = T(grab(m, /<div class="map__f">\s*(?:<svg[\s\S]*?<\/svg>\s*)?<p>([\s\S]*?)(?:Mapu načteme|<\/p>)/));
  const std = [...m.matchAll(/<li><b>(D\d)<\/b><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], x[2], x[3]]);
  const tel = "778&nbsp;033&nbsp;655";
  const img = (g, sizes, extra = "") => `<img src="img/${g.id}-960.webp" srcset="img/${g.id}-480.webp 480w, img/${g.id}-800.webp 800w, img/${g.id}-960.webp 960w" sizes="${sizes}" width="960" height="720" alt="${g.alt}"${extra}>`;
  const rows = [...facts, ...prm].map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("\n          ");
  const main = `<article class="by" aria-labelledby="h1">
  <div class="w by__hd">
    <a class="tl by__back" href="./#nabidka">Zpět na nabídku</a>
    <h1 id="h1" class="by__h">${h1}</h1>
    <div class="by__pr"><p class="by__pc">${price}</p><p class="by__loc">${loc}</p></div>
  </div>
  <figure class="by__ph">
    ${img(gal[0], "100vw", ' fetchpriority="high"')}
  </figure>
  <div class="w by__ph2">
    <figure>${img(gal[1], "(max-width: 760px) 100vw, 42vw", ' loading="lazy"')}</figure>
    <p class="note">Ukázkový inzerát, nejde o&nbsp;skutečnou nabídku. ${src}</p>
  </div>
  <div class="w split by__sp">
    <div class="split__l by__s">
      <p class="by__sp1">${price}</p>
      <p class="by__sm">${ppm}</p>
      <a class="btn" href="kontakt.html">Domluvit prohlídku</a>
      <a class="tl" href="tel:+420778033655">nebo volejte ${tel}</a>
    </div>
    <div class="by__c">
      <section class="by__b" aria-labelledby="h-po"><h2 id="h-po">Popis</h2>${para.map(p => `<p>${p}</p>`).join("")}</section>
      <section class="by__b" aria-labelledby="h-pa"><h2 id="h-pa">Parametry</h2>
        <table class="ledger by__par"><tbody>
          ${rows}
        </tbody></table>
      </section>
      <section class="by__b" aria-labelledby="h-lo"><h2 id="h-lo">Poloha</h2>
        <p>${adr}</p>
        <dl class="rows rows--w">${okoli.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <p class="by__nt">Poloha a&nbsp;vzdálenosti jsou orientační. <a class="tl" href="${mapy}" target="_blank" rel="noopener">Otevřít v&nbsp;Mapy.com</a></p>
      </section>
      <section class="by__b" aria-labelledby="h-st"><h2 id="h-st">Stav prodeje</h2>
        <div class="stav" style="--d:${dny}"><p><b>Stav prodeje</b> den ${dny} · ${proh} prohlídek · ${dot} dotazů</p><span class="stav__r" aria-hidden="true"></span></div>
        <blockquote class="by__rep"><p>${rep}</p><footer>Z&nbsp;posledního reportu prodávajícímu, ${date}</footer></blockquote>
        <p class="by__nt">Stav ukazujeme veřejně jen se souhlasem prodávajícího. <a class="tl" href="index.html#prodejni-denik">Jak vypadá páteční report</a></p>
      </section>
      <section class="by__b" aria-labelledby="h-kp"><h2 id="h-kp">Co od nás při koupi dostanete</h2>
        <dl class="rows by__std">${std.map(([d, t, x]) => `<div><dt>${d}</dt><dd><b>${t}</b>${x.replace(/<a href="o-kancelari/, '<a href="o-kancelari')}</dd></div>`).join("")}</dl>
      </section>
    </div>
  </div>
</article>`;
  page(name, main);
}

// ---------- ocenění ----------
function oceneni() {
  const s = R("v25/oceneni.html");
  const rep = [...grab(s, /<ol class="rep__l"[^>]*>([\s\S]*?)<\/ol>/).matchAll(/<li><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], x[2]]);
  const how = [...grab(s, /<ol class="nxt"[^>]*>([\s\S]*?)<\/ol>/).matchAll(/<li><span class="nxt__w">([\s\S]*?)<\/span><span><b>([\s\S]*?)<\/b>\s*([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], x[2], x[3]]);
  const cmp = [...grab(s, /<tbody>([\s\S]*?)<\/tbody>/).matchAll(/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)].map(x => [x[1], x[2], x[3]]);
  const legal = T(grab(s, /<p class="legal-mini">([\s\S]*?)<\/p>/));
  const get = [...grab(s, /<ul class="val__get"[^>]*>([\s\S]*?)<\/ul>/).matchAll(/<li><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], T(x[2])]);
  const main = `<section class="w pg__g" aria-labelledby="h1">
  <h1 id="h1" class="pg__h">${T(grab(s, /<h1[^>]*>([\s\S]*?)<\/h1>/))}</h1>
  <p class="lead pg__l">Orientační cenu uvidíte hned, písemné ocenění dostanete do&nbsp;48&nbsp;h od prohlídky a&nbsp;nic vás nezavazuje.</p>
  <dl class="rows pg__r">${get.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
</section>
<figure class="pg__ph">
  <img src="img/ostrava-vily-1300-1300.webp" srcset="img/ostrava-vily-1300-800.webp 800w, img/ostrava-vily-1300-1200.webp 1200w, img/ostrava-vily-1300-1300.webp 1300w" sizes="100vw" width="1300" height="900" alt="Vilová čtvrť na svahu nad Ostravou na podzim, výhled z věže Nové radnice" fetchpriority="high">
  <figcaption class="w">Ostrava, výhled z&nbsp;Nové radnice · foto Palickap, CC BY-SA 4.0</figcaption>
</figure>
<section class="sec" id="cena" aria-labelledby="h-cena">
  <div class="w split">
    <div class="split__l"><h2 id="h-cena">Kolik stojí vaše nemovitost?</h2><p>Orientační rozpětí z&nbsp;ukázkových dat. Přesnou cenu určíme po prohlídce, zdarma.</p></div>
    ${CALC}
  </div>
</section>
<section class="sec" aria-labelledby="h-rep">
  <div class="w split">
    <div class="split__l">
      <h2 id="h-rep">Co v&nbsp;písemném ocenění dostanete</h2>
      <table class="ledger">
        <caption>Ukázka: byt 3+1, 68&nbsp;m², Ostrava-Poruba (vymyšlená čísla)</caption>
        <tbody>
          ${cmp.map(([a, d, p]) => `<tr><th scope="row">${a}, ${d}</th><td>${p}&nbsp;Kč/m²</td></tr>`).join("\n          ")}
          <tr class="ledger__sum"><th scope="row">Doporučená cena</th><td>3,85&nbsp;mil.&nbsp;Kč</td></tr>
        </tbody>
      </table>
      <p class="note">${legal}</p>
    </div>
    <ol class="steps">${rep.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="sec" aria-labelledby="h-how">
  <div class="w split">
    <div class="split__l"><h2 id="h-how">Jak ocenění probíhá</h2><p>Od první zprávy po písemnou cenu zhruba tři dny. Prohlídka trvá asi hodinu.</p></div>
    <ol class="steps">${how.map(([w, t, x]) => `<li><p class="steps__k">${w}</p><h3>${t}</h3><p>${x}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="sec kon" id="kontakt" aria-labelledby="h-kon">
  <div class="w kon__g">
    <div class="kon__l">
      <h2 id="h-kon">Napište, nebo zavolejte.</h2>
      <a class="kon__tel" href="tel:+420778033655">778 033 655</a>
      <p>Telefon zvedá Simona, po–pá 8–19 h. Ozveme se do&nbsp;24&nbsp;hodin.</p>
    </div>
    ${FORM.replace('value="prodat" checked', 'value="prodat"').replace('value="ocenit"', 'value="ocenit" checked')}
  </div>
</section>`;
  page("oceneni", main);
}

// ---------- o kanceláři ----------
function okancelari() {
  const s = R("v25/o-kancelari.html");
  const fx = [...grab(s, /<dl class="fx">([\s\S]*?)<\/dl>/).matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(x => [x[1], strip(x[2]).replace(/<br>\s*$/, "").trim()]);
  const sd = [...grab(s, /<dl class="pghd__sd"[^>]*>([\s\S]*?)<\/dl>/).matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(x => [x[1], x[2]]);
  const lead = grab(s, /<p class="pghd__lead">([\s\S]*?)<\/p>/);
  const para = grab(s, /<p class="ag__p">([\s\S]*?)<\/p>/).replace(/\s*<span class="ver">[^<]*<\/span>/, "");
  const quote = grab(s, /<p class="ag__q">([\s\S]*?)<\/p>/);
  const cta = [grab(s, /<div class="cta"[^>]*>\s*<div><h2>([\s\S]*?)<\/h2>/), grab(s, /<div class="cta"[^>]*>\s*<div><h2>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)];
  const main = `<section class="w pg__g" aria-labelledby="h1">
  <h1 id="h1" class="pg__h">Kancelář, za kterou ručí majitelka<span class="wm__dot">.</span></h1>
  <p class="lead pg__l">${lead}</p>
  <dl class="rows pg__r">${sd.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
</section>
<section class="sec kdo" id="o-nas" aria-labelledby="h-kdo">
  <div class="w kdo__g">
    <figure class="kdo__img">
      <img src="img/portret-who-720.webp" srcset="img/portret-who-480.webp 480w, img/portret-who-720.webp 720w" sizes="(max-width: 760px) 100vw, 46vw" width="720" height="900" alt="Zástupná fotka. Na tomto místě bude portrét Simony Svobodové, zakladatelky kanceláře" fetchpriority="high">
    </figure>
    <div class="kdo__t">
      <h2 id="h-kdo" class="vh">Kdo za kanceláří stojí</h2>
      <blockquote class="quote"><p>${quote}</p></blockquote>
      <p class="kdo__sig"><b>Ing. Simona Svobodová</b>, zakladatelka a&nbsp;majitelka<br>Ostrava, 1. 2. 2027</p>
      <p>${para}</p>
      <p class="note">Znění a&nbsp;čísla na této stránce jsou ukázková, potvrdí je kancelář.</p>
    </div>
  </div>
</section>
${STD}
<section class="sec" aria-labelledby="h-fx">
  <div class="w split">
    <div class="split__l"><h2 id="h-fx">Kancelář v&nbsp;číslech a&nbsp;rejstřících</h2><p>Údaje, které si můžete zkontrolovat ve veřejných rejstřících. Chybějící doplníme po založení firmy.</p></div>
    <dl class="rows rows--w">${fx.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
  </div>
</section>
<section class="sec" aria-labelledby="h-cta">
  <div class="w split">
    <div class="split__l"><h2 id="h-cta">${cta[0]}</h2></div>
    <div class="pg__cta"><p class="big">${cta[1]}</p><div class="pg__act"><a class="btn" href="tel:+420778033655">Zavolat 778 033 655</a><a class="tl" href="kontakt.html">Napsat zprávu</a></div></div>
  </div>
</section>`;
  page("o-kancelari", main, { noZl: false });
}

// ---------- kontakt ----------
function kontakt() {
  const s = R("v25/kontakt.html");
  const lead = grab(s, /<p class="pghd__lead">([\s\S]*?)<\/p>/);
  const after = [...grab(s, /<ol class="nxt"[^>]*>([\s\S]*?)<\/ol>/).matchAll(/<li><span class="nxt__w">([\s\S]*?)<\/span><span><b>([\s\S]*?)<\/b>\s*([\s\S]*?)<\/span><\/li>/g)].map(x => [x[1], x[2], x[3]]);
  const kt = [...grab(s, /<h2 id="h-kt"[^>]*>[\s\S]*?<dl class="fx">([\s\S]*?)<\/dl>/).matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(x => [x[1], strip(x[2]).replace(/<br>\s*$/, "").replace("simona@svobodovagroup.cz", "simona@svobodovagroup.cz (připravujeme)").trim()]);
  const ud = grab(s, /<h2 id="h-ud">[\s\S]*?<dl class="fx">([\s\S]*?)<\/dl>/);
  const udr = [...ud.matchAll(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(x => [x[1], x[2]]);
  const legal = strip(grab(s, /<p class="legal-mini">([\s\S]*?)<\/p>/));
  const main = `<section class="w pg__g" aria-labelledby="h1">
  <h1 id="h1" class="pg__h">Kontakt</h1>
  <p class="lead pg__l">${lead}</p>
  <a class="kon__tel pg__tel" href="tel:+420778033655">778 033 655</a>
</section>
<section class="sec" aria-labelledby="h-kt">
  <div class="w split">
    <div class="split__l"><h2 id="h-kt">Kontaktní údaje</h2><p class="note">Lhůty, otevírací doba a&nbsp;podmínky jsou ukázkové, potvrdí je kancelář.</p></div>
    <dl class="rows rows--w">${kt.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
  </div>
</section>
<section class="sec kon" id="kontakt" aria-labelledby="h-kon">
  <div class="w kon__g">
    <div class="kon__l">
      <h2 id="h-kon">Napište nám.</h2>
      <p>Popište stručně, co prodáváte, hledáte nebo pronajímáte. Ozveme se do&nbsp;24&nbsp;hodin.</p>
      <ol class="after">${after.map(([w, t, x]) => `<li><b>${w}</b> ${t.replace(/\.$/, "")}. ${x}</li>`).join("")}</ol>
    </div>
    ${FORM}
  </div>
</section>
<section class="sec" id="udaje" aria-labelledby="h-ud">
  <div class="w split">
    <div class="split__l"><h2 id="h-ud">Právní a&nbsp;fakturační údaje</h2><p>Údaje, které musí realitní kancelář zveřejnit. Doplníme je po založení firmy.</p></div>
    <div><dl class="rows rows--w">${udr.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><p class="by__nt">${legal}</p></div>
  </div>
</section>`;
  page("kontakt", main);
}

// ---------- právní texty ----------
function pravni(name) {
  const s = R(`v25/${name}.html`), m = s.slice(s.indexOf("<main"), s.indexOf("</main>"));
  const h1 = T(grab(m, /<h1[^>]*>([\s\S]*?)<\/h1>/));
  const toc = grab(m, /<nav class="toc"[^>]*>[\s\S]*?<ol>([\s\S]*?)<\/ol>/);
  let doc = grab(m, /<div class="lgdoc">([\s\S]*)<\/div>\s*<\/div>\s*$/);
  doc = doc.replace(/<p class="note"><span class="ver">[^<]*<\/span><span>([\s\S]*?)<\/span><\/p>/, '<p class="note">$1</p>').replace(/\s*<span class="ver[^"]*">[^<]*<\/span>/g, "").replace(/<p class="upd">/, '<p class="upd">')
    .replace(/<tr><td>OpenStreetMap[\s\S]*?<\/tr>/, "").replace(/<p>Tlačítko „Uložit“[^<]*<\/p>/, "")
  const main = `<section class="sec" aria-labelledby="h1">
  <div class="w split">
    <div class="split__l"><h1 id="h1" class="pg__h pg__h--l">${h1}</h1><nav class="toc" aria-label="Obsah stránky"><ol>${toc}</ol></nav></div>
    <div class="lgdoc">${doc}</div>
  </div>
</section>`;
  page(name, main);
}

// ---------- 404 ----------
function e404() {
  const main = `<section class="w pg__g" aria-labelledby="h1">
  <h1 id="h1" class="pg__h">Tuhle stránku jsme nenašli</h1>
  <p class="lead pg__l">Odkaz je možná starý nebo v&nbsp;něm chybí písmeno. Zkuste jednu z&nbsp;těchto stránek, nebo rovnou zavolejte na <a href="tel:+420778033655">778&nbsp;033&nbsp;655</a>.</p>
  <ul class="e4">
    <li><a href="./"><b>Úvod</b><span>SVOBODOVA. GROUP, realitní kancelář v&nbsp;Ostravě</span></a></li>
    <li><a href="./#nabidka"><b>Nabídka nemovitostí</b><span>Byty a&nbsp;domy v&nbsp;Ostravě</span></a></li>
    <li><a href="kontakt.html"><b>Kontakt</b><span>Ozveme se do&nbsp;24&nbsp;hodin</span></a></li>
  </ul>
</section>`;
  page("404", main, { abspaths: true });
}

["byt-3-1-poruba", "byt-4-kk-zabreh", "byt-2-kk-moravska-ostrava"].forEach(byt);
oceneni(); okancelari(); kontakt(); pravni("ochrana-osobnich-udaju"); pravni("cookies"); e404();
