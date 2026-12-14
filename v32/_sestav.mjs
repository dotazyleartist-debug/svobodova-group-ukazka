// v32: sestaví index.html z _index.html (+ JSON-LD převzaté z v25, URL na v32). Spuštění z kořene repa: node v32/_sestav.mjs
import fs from "fs";
const v25 = fs.readFileSync("v25/index.html", "utf8");
const ld = (v25.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join("\n").replaceAll("/v25/", "/v32/");
if (!ld) throw new Error("JSON-LD v25 nenalezeno");
const src = fs.readFileSync("v32/_index.html", "utf8");
fs.writeFileSync("v32/index.html", src.replace("<!--LD-->", ld));
console.log("v32/index.html", fs.statSync("v32/index.html").size);
