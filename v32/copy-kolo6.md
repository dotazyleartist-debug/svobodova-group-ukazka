# SVOBODOVA. GROUP – copy kolo 6: směr „nemusíte se o nic starat“

Vykání. Texty jsou psané rovnou do HTML (`&nbsp;` po jednoslabičných předložkách). Značky u služeb:
[V] = v provizi (web to už říká) · [Z] = platíte zvlášť (web to už říká) · [?] = kancelář NEPOTVRDILA, text je formulovaný jako „zajistíme / domluvíme“, ne jako „uděláme“ nebo „zaplatíme“.

Pravidlo pro celý web: **zařídíme = zajistíme, domluvíme, pohlídáme termín.** Neznamená, že to za vás zaplatíme. Kde platíte zvlášť, je to napsané hned u úkonu.

---

## 1. HERO – 3 varianty

Kicker (všechny varianty): `Realitní kancelář · Ostrava a&nbsp;okolí` (nechat, nic lepšího než přesná lokalita není).

### Varianta A – konkrétní úkony (DOPORUČENÁ)
- H1: **Prodej bytu v&nbsp;Ostravě zařídíme za vás**
- Lead: Oceníme byt, nafotíme ho, vyinzerujeme a&nbsp;provedeme zájemce. Vy podepíšete smlouvu a&nbsp;peníze dostanete z&nbsp;úschovy.
- Tlačítko: **Zjistit cenu bytu ↓** → `#cena`
- Řádek u telefonu: `nebo zavolejte Simoně: <a href="tel:+420778033655">778 033 655</a>`
- Proč: H1 říká CO (prodej bytu) a KDO (my), lead vyjmenovává jen potvrzené úkony a končí tím, co zbývá klientovi. Nic, co kancelář nepotvrdila.

### Varianta B – úleva z hlídání
- H1: **Prodáte byt v&nbsp;Ostravě a&nbsp;nic nemusíte hlídat**
- Lead: Termíny, zájemce i&nbsp;podklady ke smlouvě držíme my. Každý pátek vám pošleme report, jak prodej jde.
- Tlačítko: **Co všechno zařídíme ↓** → `#vse-zaridime`
- Řádek u telefonu: `Nevíte, kde začít? Zavolejte 778 033 655`
- Proč: míří na strach z chaosu a papírování; opírá se o páteční report, který je jediný fakt přímo ověřitelný na webu.

### Varianta C – „vy / my“
- H1: **Vy podepíšete. Prodej bytu zařídíme my.**
- Lead: Od ocenění po inzerci, prohlídky a&nbsp;jednání s&nbsp;kupujícím. Vy jen podepíšete a&nbsp;převezmete peníze z&nbsp;úschovy.
- Tlačítko: **Zjistit cenu bytu ↓** → `#cena`
- Řádek u telefonu: `nebo rovnou zavolejte 778 033 655`
- Proč: nejkratší a nejpamatovatelnější; riziko je absolutní „vy jen podepíšete“ (viz sekce 5, nepotvrzené služby). Použít až po odsouhlasení Simonou, jinak A.

---

## 2. PRUH POD H1 – 4 položky „co za vás zařídíme“

Aria-label pruhu: `Co za vás zařídíme`

| # | Tučně (max 3 slova) | Doplněk (max 5 slov) | Kotva |
|---|---|---|---|
| 1 | **Vše zařídíme** | od fotek po&nbsp;podpis | `#vse-zaridime` |
| 2 | **Páteční report** | nemusíte se&nbsp;ptát | `#prodejni-denik` |
| 3 | **Cenu spočítáme** | z&nbsp;prodejů v&nbsp;katastru | `#cena` |
| 4 | **Platíte až po&nbsp;prodeji** | provize z&nbsp;úschovy | `#provize` |

Poznámka: původní „Ceny podle čtvrtí“ (`#lokality`) a „7 závazků písemně“ (`#doklady`) z pruhu vypadnou. Závazky se vrací jako důkaz v sekci 3 a v lead textu Standardu (sekce 4). Položka 4 je delší než 3 slova jen kvůli „po prodeji“; kdyby se nevešla: **Provize po&nbsp;prodeji**.

---

## 3. NOVÁ SEKCE `id="vse-zaridime"`

Umístění: hned za kalkulačku (`#cena`), před deník.

- **H2:** Vše zařídíme za vás. Vy jen tři věci.
  - Alternativa: Co zařídíme my a&nbsp;co zbývá vám
- **Perex:** Prodej bytu je řada drobných úkolů. Tady vidíte, které zařídíme my a&nbsp;co zbývá vám.

### Sloupec „Co uděláte vy“ (3 kroky)
1. **Podepíšete smlouvy** – Vzor smlouvy dostanete předem, v&nbsp;klidu si ho přečtete.
2. **Předáte klíče** – Kupujícímu, až bude kupní cena v&nbsp;úschově.
3. **Převezmete peníze** – Z&nbsp;úschovy, po splnění podmínek ze smlouvy.

(Krok 2 a „po splnění podmínek“ potvrdit, viz tabulka. Vzor smlouvy předem = závazek D6.)

### Sloupec „Co zařídíme my“ (12 úkonů v pořadí prodeje)

| # | Název (max 4 slova) | Věta (max 14 slov) | Stav |
|---|---|---|---|
| 1 | Ocenění | Prohlédneme byt a&nbsp;do 48&nbsp;hodin pošleme cenu podloženou prodeji z&nbsp;katastru. Zdarma. | [V] |
| 2 | Fotky a&nbsp;popis | Nafotíme byt a&nbsp;napíšeme k&nbsp;němu popis do inzerátu. | [V] |
| 3 | Průkaz energetické náročnosti | Pokud je povinný, zajistíme jeho vypracování. Průkaz platíte zvlášť. | [Z] + zajištění [?] |
| 4 | Inzerce | Vystavíme inzerát na realitních portálech a&nbsp;odpovídáme zájemcům. | [V] |
| 5 | Prohlídky a&nbsp;jednání | Provedeme zájemce bytem a&nbsp;vyjednáváme s&nbsp;kupujícím až do podpisu. | [V] |
| 6 | SVJ nebo družstvo | Domluvíme se se&nbsp;SVJ či družstvem na podkladech, které prodej vyžaduje. | [?] |
| 7 | Smlouvy a&nbsp;právník | Podklady ke smlouvám připravíme, právní servis s&nbsp;advokátem pro vás zajistíme. | podklady [V], advokát [?] |
| 8 | Úschova kupní ceny | Domluvíme úschovu u&nbsp;advokáta, notáře nebo banky. Úschovu platíte zvlášť. | [Z] |
| 9 | Výmaz zástavy | Máte hypotéku? Domluvíme s&nbsp;bankou výmaz zástavy z&nbsp;kupní ceny. | [?] |
| 10 | Vklad do katastru | Zajistíme podání návrhu na vklad. Poplatek katastru platíte zvlášť. | [Z] + podání [?] |
| 11 | Předání bytu | Při předání zapíšeme stavy měřidel a&nbsp;sepíšeme předávací protokol. | [?] |
| 12 | Přepis energií | Pomůžeme s&nbsp;odhlášením a&nbsp;přepisem energií na nového majitele. | [?] |

Počty slov u vět jsou do 14. Pořadí: PENB je před inzercí, protože musí být v inzerátu. SVJ před smlouvami, protože potvrzení se shání před podpisem.

Drobný text pod seznamem (povinný, kvůli „zařídíme × zaplatíme“):
`Zařídit znamená zajistit a&nbsp;domluvit. Co je v&nbsp;provizi a&nbsp;co platíte zvlášť, je u&nbsp;každého úkonu a&nbsp;v&nbsp;<a href="#provize">rozpisu provize</a>.`

Vizuální doporučení pro kodéra: u úkonů [Z] malý štítek „platíte zvlášť“, u [?] v DEMO verzi štítek „ukázka, potvrdí kancelář“ (stejně jako `.note--hero`).

### Patička sekce
- Věta: Ocenění je zdarma a&nbsp;k&nbsp;ničemu vás nezavazuje. Začněte jím.
- Tlačítko: **Zjistit cenu bytu ↗** → `#cena`
- Druhý text-link: `Co je v&nbsp;provizi →` → `#provize`

---

## 4. TÓN OSTATNÍCH SEKCÍ (PŮVODNÍ → NOVÝ)

**Prodejní deník** (`#h-denik`)
- H2: ~~Prodejní deník každý pátek v&nbsp;e-mailu~~ → **Nemusíte nic hlídat. Každý pátek víte, jak prodej jde.**
- Perex: ~~Stručný report o&nbsp;vašem bytě: kolik lidí se dívalo, kdo byl na prohlídce a&nbsp;co řekl. Takhle vypadá jeden týden.~~ → **Nemusíte se nikoho ptát. V&nbsp;pátek vám přijde report: kolik lidí se dívalo, kdo byl na prohlídce a&nbsp;co řekl. Takhle vypadá jeden týden.**
- Tlačítko zůstává: Chci report k&nbsp;mému bytu.

**Pruh výpočtu ceny** (`#h-band`)
- H2: ~~Cenu neodhadujeme od oka. Počítáme ji z&nbsp;prodejů v&nbsp;katastru.~~ → **Nemusíte nic počítat. Cenu vám spočítáme z&nbsp;prodejů v&nbsp;katastru.**
- Text: ~~Stejný byt má v&nbsp;každé čtvrti jinou cenu, proto ji nepočítáme z&nbsp;průměru za celé město.~~ → **Stejný byt má v&nbsp;každé čtvrti jinou cenu. Počítáme ji pro vaši čtvrť, ne z&nbsp;průměru za celé město.**
- `band__f` a tlačítko beze změny.

**Kalkulačka** (`#h-calc`)
- Nadpis: ~~Kolik stojí vaše nemovitost?~~ → **Zadejte byt, cenu spočítáme my**
- Podtitulek: ~~Ocenění zdarma · hned orientačně, do 48 h písemně~~ → **Čtyři údaje a&nbsp;je hotovo. Orientačně hned, písemně do 48&nbsp;h, zdarma.**
- Poznámka: čtyři údaje platí pro byt (typ, dispozice, čtvrť, plocha). Pokud kodér text drží i pro dům/pozemek, napsat „Pár údajů“.

**Jak prodáváme** (`#h-prodej`)
- H2: ~~Od prohlídky k&nbsp;penězům v&nbsp;úschově~~ → **Od prohlídky po úschovu vás provedeme my**
- Perex: ~~Víte, co se kdy stane, kdo to dělá a&nbsp;čím to doložíme. Každý krok stojí na závazku ze Standardu.~~ → **Nemusíte tušit, co přijde dál. U&nbsp;každého kroku víte, kdy se stane, kdo ho dělá a&nbsp;čím ho doložíme.**
- Čtyři kroky beze změny.

**Provize** (`#h-prov`)
- H2: ~~3&nbsp;% z&nbsp;kupní ceny, až po prodeji~~ → **Provizi platíte až po prodeji: 3&nbsp;% z&nbsp;kupní ceny**
- Text: ~~Platí se z&nbsp;peněz uvolněných z&nbsp;úschovy. Do té doby od vás nechceme nic.~~ → **Provizi neplatíte dopředu. Platí se z&nbsp;peněz uvolněných z&nbsp;úschovy.**
  - Pozor: z původní věty „Do té doby od vás nechceme nic“ jsem vypustil poslední větu. Odporuje sloupci „Platíte zvlášť“ (PENB, úschova, vklad se mohou platit dřív). Dokud to Simona nepotvrdí, nepsat „nic nemusíte předfinancovat“.
- Sloupce „V provizi je / Platíte zvlášť“ beze změny. Sloupec „V provizi je“ doplnit až po potvrzení (viz sekce 5).

**Standard D1–D7** (`#h-std`, jen lead; H2 beze změny)
- Lead: ~~U&nbsp;každého víte, kde si ho ověříte. Recenze zatím nemáme, tak důvěru stavíme na tom, co si zkontrolujete sami.~~ → **Starat se nemusíte, kontrolovat můžete. U&nbsp;každého závazku víte, kde si ho ověříte. Recenze zatím nemáme, tak důvěru stavíme na tom, co si zkontrolujete sami.**

**CTA dole** (`#h-cta`)
- H2: ~~Chcete vědět, kolik byt stojí? Písemně a&nbsp;zdarma.~~ → **Začněte cenou. O&nbsp;zbytek se postaráme.**
- Text: ~~Přijedu, prohlédnu a&nbsp;do 48 hodin pošlu cenu i&nbsp;s&nbsp;prodeji z&nbsp;katastru. Bez povinnosti u&nbsp;nás prodávat.~~ → **Přijedu, prohlédnu byt a&nbsp;do 48 hodin pošlu cenu i&nbsp;s&nbsp;prodeji z&nbsp;katastru. Zdarma a&nbsp;bez povinnosti u&nbsp;nás prodávat.**

**Patička – claim** (`.ft__claim`)
- ~~Realitní kancelář v&nbsp;Ostravě. Prodáváte? Cenu dostanete písemně.~~ → **Realitní kancelář v&nbsp;Ostravě. Prodej bytu zařídíme za vás.**

**Menu CTA / hlavička**: beze změny („Zjistit cenu“).

**Meta (volitelně)**: og:description ~~Sedm písemných závazků, u&nbsp;každého doklad k&nbsp;ověření.~~ → `Prodej bytu v Ostravě zařídíme za vás: ocenění, inzerce, prohlídky i podklady ke smlouvě. Provize až po prodeji.`

---

## 5. POTVRDIT S KLIENTKOU

| Služba | Co web slibuje (nová copy) | Stav | Otázka pro Simonu |
|---|---|---|---|
| Ocenění | zdarma, písemně do 48 h, z katastru | zdarma (potvrzeno webem) | Platí lhůta 48 h vždy, i o víkendu a u domů/pozemků? |
| Fotky a popis | nafotíme, napíšeme popis | v provizi | Fotí kancelář sama, nebo fotograf? Platí kancelář? |
| Inzerce | inzerát na portálech, odpovídáme zájemcům | v provizi | Které portály? Platíte inzerci vy sama? |
| Prohlídky a jednání | provedeme zájemce, vyjednáváme do podpisu | v provizi | Kdo je u prohlídek: vy, nebo další makléř? |
| Podklady ke smlouvám | připravíme podklady, koordinujeme podpis | v provizi | Který smluvní vzor kancelář používá (zprostředkovatelská, rezervační)? |
| Právní servis advokáta | zajistíme právní servis s advokátem | NEPOTVRZENO-DEMO | Spolupracujete s advokátem? Kdo ho platí a kolik to stojí prodávajícího? |
| Úschova kupní ceny | domluvíme úschovu, platíte zvlášť | placeno zvlášť | Kolik úschova typicky stojí a kdo ji platí, prodávající, nebo kupující? |
| Vklad do katastru | zajistíme podání, poplatek platíte zvlášť | placeno zvlášť (poplatek) / podání NEPOTVRZENO | Kdo návrh na vklad podává (advokát, kancelář)? Kdo platí poplatek? |
| PENB | zajistíme vypracování, platíte zvlášť | placeno zvlášť / zajištění NEPOTVRZENO | Objednáváte průkaz u svého energetického specialisty? Kolik stojí? |
| Předání bytu, protokol, měřidla | zapíšeme stavy měřidel, sepíšeme protokol | NEPOTVRZENO-DEMO | Jste u předání osobně? Je to v provizi? |
| Přepis energií | pomůžeme s odhlášením a přepisem | NEPOTVRZENO-DEMO | Děláte to sama, nebo jen předáte návod? Stačí „pomůžeme“? |
| Výmaz zástavy (hypotéka) | domluvíme s bankou výmaz z kupní ceny | NEPOTVRZENO-DEMO | Koordinujete s bankou vy, nebo advokát? Je to v provizi? |
| SVJ / družstvo | domluvíme se na podkladech k prodeji | NEPOTVRZENO-DEMO | Komunikujete se SVJ a družstvem sama (potvrzení o dluzích, fond oprav)? |
| Report každý pátek | pátek 16:00, 4 čísla, 3 věty, 1 doporučení | v provizi, ukázkový formát | Potvrdit čas 16:00 a obsah reportu. |

### Navržené bezpečné formulace
- **Pokud to kancelář jen domluví, ale neplatí:** „Zajistíme … Platíte zvlášť.“ nebo „Domluvíme … Poplatek hradíte vy.“
- **Pokud to kancelář nedělá, jen doporučí:** „Poradíme, jak na to, a&nbsp;doporučíme ověřeného odborníka.“ (jen pokud existuje doporučený partner, jinak nepsat).
- **Pokud nepotvrdí vůbec:** úkon ze seznamu vypustit a sekci zkrátit. Sloupec „vy“ se tím nemění.
- Do potvrzení nechat u [?] úkonů štítek „ukázka, potvrdí kancelář“ a v patičce stránky už existující větu o ukázkových podmínkách.
- Nikde nepsat „zaplatíme za vás“, „vše v ceně“, „bez dalších poplatků“.

---

## Shrnutí (3 řádky)
1. Nejsilnější: hero A + dva sloupce „vy 3 věci / my 12 úkonů“. Obsah hned ukazuje, co přesně zbývá klientovi, a závazky D1–D7 a pátek 16:00 fungují jako důkaz.
2. Riziko 1: 6 z 12 úkonů je NEPOTVRZENO (předání, energie, zástava, SVJ, právník, podání vkladu). Bez Simoniny odpovědi nejde sekce spustit v plné podobě.
3. Riziko 2: „Provizi neplatíte dopředu“ a „vy jen podepíšete“ narážejí na platby zvlášť (PENB, úschova, vklad). Proto hero C zatím jen jako test a v textu u provize chybí „do té doby nechceme nic“.
