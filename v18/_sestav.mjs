// Sestaví v18/index.html: hlavička + hero z živého index.html (v15) beze změny rozložení + v18/_telo.html
// v18: jedno písmo Host Grotesk (bez přepínače), sekce pod hero a patička podle 09-pokusy/v18/spec.md
import fs from "fs";
const src = fs.readFileSync("index.html", "utf8").replace(/^﻿/, "");
const lines = src.split(/\r?\n/);
const end = lines.findIndex(l => l.startsWith("<main"));
let head = lines.slice(0, end).join("\n")
  .replace(/(href|src)="media\//g, '$1="../media/')
  .replace(/<link rel="preload" href="\.\.\/media\/wix[^>]*>\n/g, "")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">')
  .replace('<link rel="stylesheet" href="../media/web.css">', `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..800&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=SimonaSvobod%C3%A1%20">
<link rel="preload" href="../media/ostrava-vitkovice-1920.jpg" as="image" media="(min-width:761px)">
<link rel="stylesheet" href="../media/web.css">
<link rel="stylesheet" href="v18.css">
<script>document.documentElement.classList.add("js")</script>`)
  .replace(/<nav class="nav" aria-label="Hlavní">[\s\S]*?<\/nav>/, `<nav class="nav" aria-label="Hlavní">
        <a href="#proc">Proč se mnou</a>
        <a href="#cena">Cena bytu</a>
        <a href="#jak-prodavam">Jak prodávám</a>
        <a href="#o-mne">O mně</a>
        <a href="#nabidka">Nabídka</a>
        <a href="#kontakt">Kontakt</a>
      </nav>`)
  .replace(/<title>/, "<title>Náhled v18 · ");
fs.writeFileSync("v18/index.html", head + "\n\n" + fs.readFileSync("v18/_telo.html", "utf8"));
console.log("ok", end);
