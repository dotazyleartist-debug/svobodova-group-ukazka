// jednorázově: vloží nové sekce v21 (_sekce.html, _ikony.html) do _telo.html
import fs from "fs";
let t = fs.readFileSync("v22/_telo.html", "utf8");
const s = fs.readFileSync("v22/_sekce.html", "utf8");
const part = k => s.split(`<!--${k}-->\n`)[1].split(`<!--/${k}-->`)[0].replace(/\n$/, "");
const rep = (re, k) => { if (!re.test(t)) throw new Error("nenalezeno " + k); t = t.replace(re, part(k)); };
rep(/      <a class="sell"[\s\S]*?<\/a>\n(?=    <\/div>\n  <\/section>)/, "SELL"); t = t.replace(part("SELL"), part("SELL") + "\n");
rep(/  <section class="val"[\s\S]*?<\/section>/, "VAL");
rep(/  <section class="sl"[\s\S]*?<\/section>/, "SL");
rep(/  <section class="std"[\s\S]*?<\/section>/, "STD");
if (!t.includes('id="p-d1"')) t = t.replace('<main id="obsah">\n', '<main id="obsah">\n' + fs.readFileSync("v22/_ikony.html", "utf8"));
fs.writeFileSync("v22/_telo.html", t); console.log("ok");
