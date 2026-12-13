// Sestaví v17/index.html: hlavička + hero z živého index.html (v15) beze změny rozložení + v17/_telo.html
import fs from "fs";
const src = fs.readFileSync("index.html", "utf8").replace(/^\uFEFF/, "");
const lines = src.split(/\r?\n/);
const end = lines.findIndex(l => l.startsWith("<main"));
let head = lines.slice(0, end).join("\n")
  .replace(/(href|src)="media\//g, '$1="../media/')
  .replace(/<link rel="preload" href="\.\.\/media\/wix[^>]*>\n/g, "")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">')
  .replace('<link rel="stylesheet" href="../media/web.css">', `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<script>
/* Náhled v17: 3 finalisté písma, ?pismo=1|2|3 (výchozí 1) */
(function(){var P={1:"Overpass:wght@400..800",2:"Host+Grotesk:wght@400..800",3:"Albert+Sans:wght@400..800"};
var n=(location.search.match(/pismo=([123])/)||[])[1]||"1";document.documentElement.setAttribute("data-pismo",n);
var l=document.createElement("link");l.rel="stylesheet";l.id="pismo-css";l.href="https://fonts.googleapis.com/css2?family="+P[n]+"&display=swap";document.head.appendChild(l);
window.__PISMA=P;})();
</script>
<link rel="stylesheet" href="../media/web.css">
<link rel="stylesheet" href="v17.css">`)
  .replace(/<nav class="nav" aria-label="Hlavní">[\s\S]*?<\/nav>/, `<nav class="nav" aria-label="Hlavní">
        <a href="#proc">Proč se mnou</a>
        <a href="#jak-prodavam">Jak prodávám</a>
        <a href="#o-mne">O mně</a>
        <a href="#nabidka">Nabídka</a>
        <a href="#otazky">Otázky</a>
        <a href="#kontakt">Kontakt</a>
      </nav>`)
  .replace(/<title>/, "<title>Náhled v17 · ");
fs.writeFileSync("v17/index.html", head + "\n\n" + fs.readFileSync("v17/_telo.html", "utf8"));
console.log("ok", end);
