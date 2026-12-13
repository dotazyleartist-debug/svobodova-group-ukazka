// jednorázově: v21.js – pruh rozpětí a očíslované prodeje, nové skupiny pro vynořování
import fs from "fs";
let j = fs.readFileSync("v21/v21.js", "utf8").replace(/\r\n/g, "\n");
const must = (a, b) => { if (a instanceof RegExp ? !a.test(j) : !j.includes(a)) throw new Error("chybi " + a.slice(0, 40)); j = j.replace(a, b); };
must(/return `<li><span>[^\n]*<\/li>`;\n      \}\)\.join\(""\);/,
  "return `<li><i>${i + 1}</i><span>${u[i]}, ${disp.value}, ${pl} m²<small>prodáno ${d} za ${mil(cena)} mil. Kč</small></span><b>${kc(kpm)}/m²</b></li>`;\n      }).join(\"\");\n" +
  "      // pruh: osa ±12 % kolem průměru čtvrti, zelené pásmo = odhad ±7 %, značka = střed, body = prodeje\n" +
  "      const pos = k => ((k - .88) / .24 * 100).toFixed(2) + \"%\";\n" +
  "      band.style.left = pos(.93); band.style.width = (14 / 24 * 100).toFixed(2) + \"%\"; pin.style.left = pos(1);\n" +
  "      dots.innerHTML = VAR.map(([, k], i) => `<span class=\"rg__dot\" style=\"left:${pos(Math.round(base * k / 100) * 100 / base)}\">${i + 1}</span>`).join(\"\");\n" +
  "      lo.textContent = kc(Math.round(base * .88 / 100) * 100); hi.textContent = kc(Math.round(base * 1.12 / 100) * 100);");
must("const cmp = $(\"[data-cmp]\", w),", "const band = $(\"[data-rg-band]\", w), pin = $(\"[data-rg-pin]\", w), dots = $(\"[data-rg-dots]\", w), lo = $(\"[data-rg-lo]\", w), hi = $(\"[data-rg-hi]\", w);\n    const cmp = $(\"[data-cmp]\", w),");
must("cmpAvg.textContent = kc(base) + \"/m²\";", "cmpAvg.textContent = kc(base) + \" za m²\";");
must("$$(\".steps, .fee, .std__l, .nb__grid\")", "$$(\".tl, .fv__ax, .std__g, .nb__grid\")");
fs.writeFileSync("v21/v21.js", j); console.log("ok");
