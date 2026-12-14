// Sestaví v25/index.html: hlavička + hero z živého index.html (v15, rozložení beze změny, mění se jen texty a sémantika H1)
// + SEO hlava (title, description, OG, JSON-LD) + v25/_telo.html. Spuštění z kořene repa: node v25/_sestav.mjs
import fs from "fs";
const URL = "https://dotazyleartist-debug.github.io/svobodova-group-ukazka/v25/";
const src = fs.readFileSync("index.html", "utf8").replace(/^﻿/, "");
const lines = src.split(/\r?\n/);
const end = lines.findIndex(l => l.startsWith("<main"));
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ref = (href, code, word, label) => `<a class="ref" href="${href}" aria-label="${label}">${code}<span class="ref__w">${word}</span></a>`;
const must = (s, a, b) => { if (a instanceof RegExp ? !a.test(s) : !s.includes(a)) throw new Error("nenalezeno: " + a); return s.replace(a, b); };

// FAQ: jeden zdroj pro viditelné otázky i FAQPage (JSON-LD musí odpovídat viditelnému obsahu)
const faq = JSON.parse(fs.readFileSync("v25/faq.json", "utf8"));
const strip = h => h.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const ld = [
  {
    "@context": "https://schema.org", "@type": ["RealEstateAgent", "LocalBusiness"], "@id": URL + "#kancelar",
    name: "SVOBODOVA. GROUP", alternateName: "Svobodová Group",
    description: "Realitní kancelář v Ostravě: prodej, ocenění, nákup a pronájem bytů, domů a pozemků.",
    url: URL, telephone: "+420778033655", image: URL.replace("v25/", "media/ostrava-poruba-how.jpg"),
    foundingDate: "2027-02-01",
    founder: { "@type": "Person", name: "Simona Svobodová", honorificPrefix: "Ing.", jobTitle: "zakladatelka a majitelka" },
    address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressRegion: "Moravskoslezský kraj", addressCountry: "CZ" },
    areaServed: [{ "@type": "City", name: "Ostrava" }, ...["Poruba", "Vítkovice", "Slezská Ostrava", "Moravská Ostrava a Přívoz", "Ostrava-Jih", "Mariánské Hory", "Svinov", "Krásné Pole", "Hrabová"].map(n => ({ "@type": "AdministrativeArea", name: n }))],
    knowsAbout: ["prodej nemovitostí", "ocenění nemovitostí", "pronájem bytů", "realitní zprostředkování"]
  },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.filter(q => q.ld).map(q => ({ "@type": "Question", name: strip(q.q), acceptedAnswer: { "@type": "Answer", text: strip(q.a) } })) }
];
// DEMO údaje (provize, úschova, lhůty) do JSON-LD záměrně nedáváme: schema jen pro potvrzená fakta. IČO, ulice a e-mail chybí.

let head = lines.slice(0, end).join("\n").replace(/(href|src)="media\//g, '$1="../media/');
head = head.replace(/<link rel="preload" href="\.\.\/media\/wix[^>]*>\n/g, "");
head = must(head, /<title>[^<]*<\/title>/, "<title>SVOBODOVA. GROUP – realitní kancelář v Ostravě (náhled v25)</title>");
head = must(head, /<meta name="description"[^>]*>/, '<meta name="description" content="Nová realitní kancelář v Ostravě. Prodej, ocenění, nákup a pronájem bytů, domů a pozemků. Za kancelář osobně odpovídá majitelka Simona Svobodová.">');
head = head.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">');
head = must(head, '<link rel="stylesheet" href="../media/web.css">', `<meta property="og:type" content="website">
<meta property="og:locale" content="cs_CZ">
<meta property="og:site_name" content="SVOBODOVA. GROUP">
<meta property="og:title" content="SVOBODOVA. GROUP – realitní kancelář v Ostravě">
<meta property="og:description" content="Prodej, ocenění, nákup a pronájem nemovitostí v Ostravě a okolí. Sedm závazků, u&nbsp;každého bude doklad k&nbsp;ověření.">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${URL.replace("v25/", "media/ostrava-poruba-how.jpg")}">
<meta property="og:image:alt" content="Hlavní třída v ostravské Porubě">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..800&display=swap">
<link rel="stylesheet" href="../media/web.css">
<link rel="stylesheet" href="v21.css">
<link rel="stylesheet" href="v22.css">
<link rel="stylesheet" href="v25.css">
<link rel="stylesheet" href="v25p.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1).replace(/</g, "\\u003c")}
</script>
<script>document.documentElement.classList.add("js")</script>`);
head = must(head, /<nav class="nav" aria-label="Hlavní">[\s\S]*?<\/nav>/, `<nav class="nav" aria-label="Hlavní">
        <a href="#nabidka">Nabídka</a>
        <a href="#cena">Ocenění</a>
        <a href="#jak-prodavame">Prodej</a>
        <a href="#doklady">Standard</a>
        <a href="#o-nas">O kanceláři</a>
        <a href="#kontakt">Kontakt</a>
      </nav>`);
head = must(head, ">Ocenit byt</a>", ">Zjistit cenu</a>");
head = head.replace('aria-label="Zavolat Simoně: 778 033 655"', 'aria-label="Zavolat do kanceláře: 778 033 655"');

// Hero: rozložení v15 beze změny. Řádek nad jménem je teď součást H1 (služba + město), ne kicker; hlas „my“.
head = must(head, `<p class="eb">Jedna makléřka. Jeden telefon.</p>
        <h1><span>Simona</span>`, `<h1><span class="eb">Realitní kancelář v&nbsp;Ostravě</span><span>Simona</span>`);
// v25: perex = řádek z pátečního reportu (Prodejní deník vidět do 5 s), pod ním služba + město (SEO); na mobilu telefon (z v23 B)
head = must(head, /<p class="lead">[\s\S]*?<\/p>/, `<a class="hrep" href="#prodejni-denik"><span class="hrep__k">Z&nbsp;pátečního reportu prodávajícímu <span class="hrep__d">DEMO</span></span><q>Dva zájemci chtějí druhou prohlídku. Ve středu je provedu znovu a&nbsp;v&nbsp;pátek vám napíšu, co řekli.</q><span class="hrep__go">Takový report dostanete každý pátek ${arrow}</span></a>
        <p class="lead">Prodej, ocenění, nákup a&nbsp;pronájem nemovitostí v&nbsp;Ostravě a&nbsp;okolí. <b>Za kancelář osobně odpovídá zakladatelka a&nbsp;majitelka.</b></p>
        <a class="hph" href="tel:+420778033655"><span class="hph__n">778&nbsp;033&nbsp;655</span><span class="hph__s">Telefon zvedá Simona, po–pá 8–19&nbsp;h <span class="hrep__d">DEMO</span></span></a>`);
head = must(head, `Chci prodat byt ${arrow}`, `Chci prodat nemovitost ${arrow}`);
head = must(head, ">Kolik má můj byt cenu?<", ">Zjistit cenu<");
// v25: odrážky D4/D6 v hero pryč (prémiový průchod: úvod nese jen jméno, citaci a jedno tlačítko)
head = must(head, /\s*<ul class="checks">[\s\S]*?<\/ul>/, "");
head = must(head, /<a class="proof" href="#doklady">[^<]*/, '<a class="proof" href="#doklady">Žádné drobné písmo. U&nbsp;každého slibu bude doklad. Ověřte si nás sami ');
// v22 kolo 2: plovoucí karta bytu (portálový vzor) → malý Stav prodeje z pátečního reportu, odkaz na Prodejní deník
const ic = id => `<svg class="pi" aria-hidden="true"><use href="#${id}"/></svg>`;
head = must(head, /<a class="now" href="#nabidka"[\s\S]*?<\/a>\n/, `<a class="nows" href="#prodejni-denik" aria-label="Stav prodeje, ukázková data: byt 3+1 v Porubě, 18 dní v nabídce, 7 prohlídek, 23 dotazů. Přejít na Prodejní deník">
        <span class="nows__hd"><span>Stav prodeje k&nbsp;pátku</span><span class="nows__tag">DEMO</span></span>
        <b class="nows__t">Byt 3+1, Ostrava-Poruba</b>
        <span class="nows__n"><span>${ic("i-den")}<b>18</b> dní</span><span>${ic("i-proh")}<b>7</b> prohlídek</span><span>${ic("i-dotaz")}<b>23</b> dotazů</span></span>
        <span class="nows__go">Prodejní deník každý pátek <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </a>
`);
head = must(head, '<h1><span class="eb">Realitní kancelář v&nbsp;Ostravě</span><span>Simona</span>', '<h1><span class="eb">Realitní kancelář v&nbsp;Ostravě</span> <span>Simona</span> ');
head = must(head, /<ul class="w pledges"[\s\S]*?<\/ul>/, `<ul class="w pledges" aria-label="Ukázkové podmínky, potvrdí kancelář">
      <li><b>0&nbsp;Kč<span class="dm">DEMO</span></b><span>předem za naše služby</span>${ref("#provize", "Kč", "rozpis", "Rozpis provize")}</li>
      <li><b>3&nbsp;%<span class="dm">DEMO</span></b><span>provize až po prodeji</span>${ref("#provize", "Kč", "rozpis", "Rozpis provize")}</li>
      <li><b>48&nbsp;h<span class="dm">DEMO</span></b><span>cena písemně od&nbsp;prohlídky</span>${ref("#d5", "D5", "katastr", "Doklad D5: cena z katastru")}</li>
      <li><b>1</b><span>majitelka osobně odpovídá za&nbsp;kancelář</span>${ref("#ruceni", "D1–D7", "odpovídá", "D1–D7, odpovídá majitelka")}</li>
    </ul>
    <p class="w hnote">Ukázka: citace, stav prodeje, podmínky a&nbsp;portrét jsou zástupné. Před spuštěním je potvrdí kancelář.</p>`);

let body = fs.readFileSync("v25/_telo.html", "utf8");
body = body.replace("<!--FAQ-->", faq.map((q, i) => `        <details${i ? "" : " open"}><summary>${q.q}</summary><p>${q.a}</p></details>`).join("\n"));
// typografie: nedělitelná mezera po jednopísmenných předložkách a spojkách v textu (ne v atributech a skriptech)
const nb = t => t.replace(/(^|[\s(>„;])([ksvzouaiKSVZOUAI]) (?=[^\s<])/g, "$1$2&nbsp;");
const fix = h => h.split(/(<script[\s\S]*?<\/script>|<[^>]+>)/).map((p, i) => i % 2 ? p : nb(p)).join("");
// typografie: tečka a mezera před značkami už řeší nb; zbytek v textech
fs.writeFileSync("v25/index.html", fix(head) + "\n\n" + fix(body));
console.log("ok", end, "FAQ", faq.length);
