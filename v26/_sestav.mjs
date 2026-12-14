// v26: sestaví index.html z _index.html (+ JSON-LD převzaté z v25, URL na v26). Spuštění z kořene repa: node v26/_sestav.mjs
import fs from "fs";
const v25 = fs.readFileSync("v25/index.html", "utf8");
const ld = (v25.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join("\n").replaceAll("/v25/", "/v26/");
if (!ld) throw new Error("JSON-LD v25 nenalezeno");
const src = fs.readFileSync("v26/_index.html", "utf8");
fs.writeFileSync("v26/index.html", src.replace("<!--LD-->", ld));
console.log("v26/index.html", fs.statSync("v26/index.html").size);
