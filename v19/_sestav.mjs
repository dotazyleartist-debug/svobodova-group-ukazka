// Sestaví v19/index.html: hlavička + hero z živého index.html (v15) beze změny rozložení + v19/_telo.html
// v19: jedno písmo Host Grotesk (bez přepínače), sekce pod hero a patička podle 09-pokusy/v19/spec.md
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
<link rel="preload" href="../media/d-byt-1.jpg" as="image">
<link rel="stylesheet" href="../media/web.css">
<link rel="stylesheet" href="v19.css">
<script>document.documentElement.classList.add("js")</script>`)
  .replace(/<nav class="nav" aria-label="Hlavní">[\s\S]*?<\/nav>/, `<nav class="nav" aria-label="Hlavní">
        <a href="#nabidka">Nabídka</a>
        <a href="#cena">Ocenění</a>
        <a href="#jak-prodavam">Prodej s námi</a>
        <a href="#o-mne">Makléř</a>
        <a href="#lokality">Čtvrti</a>
        <a href="#kontakt">Kontakt</a>
      </nav>`)
  .replace(/<title>/, "<title>Náhled v19 · ");
fs.writeFileSync("v19/index.html", head + "\n\n" + fs.readFileSync("v19/_telo.html", "utf8"));
console.log("ok", end);
