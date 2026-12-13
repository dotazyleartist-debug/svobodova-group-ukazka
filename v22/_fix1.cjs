// v21 kolo 1 (design-eye): ověření jako řádek pod názvem, provize ve 3 kolonách, h2, mobil 2 sloupce Standardu
const fs = require("fs"); let t = fs.readFileSync("_telo.html", "utf8");
const r = (a, b) => { if (!t.includes(a)) throw new Error(a); t = t.split(a).join(b); };
r('<h3 id="h-fee">Provize: co v&nbsp;ní je a&nbsp;kdy se platí</h3>', '<h2 id="h-fee">Provize: co v&nbsp;ní je a&nbsp;kdy se platí</h2>');
r("<summary>Jak si to ověříte</summary>", "<summary>Ověřit</summary>");
const w = { d1: "ARES · IČO kanceláře", d2: "živnostenský rejstřík", d3: "pojistný certifikát", d4: "smlouva o&nbsp;úschově", d5: "katastr nemovitostí", d6: "vzor smlouvy předem", d7: "ukázka reportu předem" };
for (const [k, v] of Object.entries(w)) { const re = new RegExp('(<li id="' + k + '">[\\s\\S]*?</h3>)'); if (!re.test(t)) throw k; t = t.replace(re, '$1<p class="std__w">Ověříte: ' + v + "</p>"); }
r("            </ul>\n            <h4>Neplatíte</h4>", "            </ul>\n          </div>\n          <div class=\"fee__out fee__no\">\n            <h4>Neplatíte</h4>");
fs.writeFileSync("_telo.html", t);
let j = fs.readFileSync("v21.js", "utf8");
j = j.replace("za ${mil(cena)} mil. Kč</small>", "za ${mil(cena)} mil. Kč</small>");
fs.writeFileSync("v21.js", j);
fs.appendFileSync("v21.css", `
/* ---------- v21 kolo 1 (design-eye) ---------- */
.fee h2{font:600 clamp(1.625rem,1.2rem + 1.1vw,2.25rem)/1.12 var(--d);letter-spacing:-.02em}
.fee{align-items:center}
.fee__cols{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,.8fr);align-items:start}
.fv__fee{min-width:28px}
.fv__call::before{right:14px;height:22px;width:1px}
.std__g>li{min-height:248px}
.std__top{padding-bottom:20px}
.std__w{margin:-4px 0 0;font-size:14px;line-height:1.4;color:#5B625E}
@media (max-width:1100px){.fee__cols{grid-template-columns:1fr 1fr}.fee__no{grid-column:2}}
@media (max-width:760px){
  .val__ph .credit{top:12px;bottom:auto;right:12px;left:auto}
  .fee__cols{grid-template-columns:1fr}.fee__no{grid-column:auto}
  .fee__cols li{padding:10px 0;font-size:15px}
  .std__g{grid-template-columns:1fr 1fr;gap:10px}
  .std__g>li{display:flex;min-height:0;padding:16px 14px 4px;gap:8px}
  .std__top{display:flex;padding-bottom:12px}
  .std__k{font-size:32px}
  .std .pg{width:30px;height:30px}
  .std__g h3{font-size:16px;line-height:1.25}
  .std__w{font-size:13px}
  .std__g summary{min-height:40px;font-size:13px}
  .std__g details p{font-size:14px}
  .std__g>.std__ru{grid-column:1/-1;padding-bottom:16px}
  .std__ru .std__k{font-size:24px}
  .cmp__l b{font-size:14px}
}
`);
console.log("ok");
