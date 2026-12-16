/* v35 – světelná linka, lišta, menu, filtry, formulář, filmový detail nemovitosti */
(() => {
  const d = document, root = d.documentElement;
  root.classList.add("js");
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qs = new URLSearchParams(location.search);
  const NS = "http://www.w3.org/2000/svg";

  /* lišta */
  const bar = $("#bar");
  const onScroll = () => bar && bar.classList.toggle("is-solid", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* menu + podmenu (klávesnice i dotyk) */
  const burger = $(".burger");
  const closeSubs = (except) => $$(".has-sub.is-open").forEach((li) => { if (li !== except) { li.classList.remove("is-open"); $(".nav__top", li).setAttribute("aria-expanded", "false"); } });
  const setMenu = (open) => { d.body.classList.toggle("is-menu", open); burger?.setAttribute("aria-expanded", String(open)); burger?.setAttribute("aria-label", open ? "Zavřít menu" : "Otevřít menu"); if (!open) closeSubs(); };
  burger?.addEventListener("click", () => setMenu(!d.body.classList.contains("is-menu")));
  $$(".has-sub").forEach((li) => {
    const btn = $(".nav__top", li), links = $$(".sub a", li);
    btn.addEventListener("click", () => { const open = !li.classList.contains("is-open"); closeSubs(li); li.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); });
    li.addEventListener("keydown", (e) => {
      const i = links.indexOf(d.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); if (!li.classList.contains("is-open")) btn.click(); (links[i + 1] || links[0]).focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (links[i - 1] || links[links.length - 1]).focus(); }
      if (e.key === "Escape") { closeSubs(); btn.focus(); }
    });
    if (matchMedia("(hover: hover) and (min-width: 1181px)").matches) {
      let t; li.addEventListener("mouseenter", () => { clearTimeout(t); closeSubs(li); li.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); });
      li.addEventListener("mouseleave", () => { t = setTimeout(() => { li.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }, 220); });
    }
  });
  d.addEventListener("click", (e) => { if (!e.target.closest(".has-sub")) closeSubs(); });
  d.addEventListener("keydown", (e) => { if (e.key === "Escape" && d.body.classList.contains("is-menu")) { setMenu(false); burger.focus(); } });
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* světelná linka: od tečky claimu přes zastávky kapitol k tečce wordmarku v patičce */
  const beam = $(".beam");
  if (beam) {
    const core = $(".beam__core", beam), halo = $(".beam__halo", beam);
    let samples = [], L = 0, stops = [], dots = [];
    const top = (el) => el.getBoundingClientRect().top + scrollY;
    const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + scrollY + r.height / 2]; };
    const build = () => {
      const anchors = $$("[data-st]").filter((e) => e.getClientRects().length);
      if (anchors.length < 2) { beam.style.display = "none"; return; }
      const W = root.clientWidth, H = root.scrollHeight;
      beam.style.height = H + "px";
      const w0 = ($(".wrap") || d.body).getBoundingClientRect();
      const pad = parseFloat(getComputedStyle($(".wrap") || d.body).paddingLeft) || 20;
      const left = Math.max(8, w0.left + pad / 2), right = Math.min(W - 8, w0.right - pad / 2);
      const [sx, sy] = mid(anchors[0]);
      const sec0 = anchors[0].closest("section, header.pg, .pg") || anchors[0].parentElement;
      const seam = top(sec0) + sec0.offsetHeight;
      let p = `M${sx.toFixed(1)} ${sy.toFixed(1)}`;
      const lane = left;
      if (sx > W / 2) {
        // z tečky claimu doprava do pravé uličky, dolů ke švu hero, po švu doleva do levé uličky
        p += ` C${(sx + 30).toFixed(1)} ${sy} ${right} ${(sy + 10).toFixed(1)} ${right} ${(sy + 56).toFixed(1)}`;
        p += ` L${right} ${(seam - 40).toFixed(1)} C${right} ${seam} ${right} ${seam} ${(right - 40).toFixed(1)} ${seam}`;
        p += ` L${(lane + 40).toFixed(1)} ${seam} C${lane} ${seam} ${lane} ${seam} ${lane} ${(seam + 40).toFixed(1)}`;
      } else {
        // podstránky: z tečky u nadpisu rovnou do levé uličky
        p += ` C${(sx - 24).toFixed(1)} ${sy} ${lane} ${sy} ${lane} ${(sy + 30).toFixed(1)}`;
      }
      stops = [];
      anchors.slice(1, -1).forEach((a) => { const y = mid(a)[1]; if (y > (sx > W / 2 ? seam + 40 : sy + 40)) { p += ` L${lane} ${y.toFixed(1)}`; stops.push(y); } });
      const end = anchors[anchors.length - 1], [ex, ey] = mid(end);
      const host = end.closest(".foot__mark") || end.parentElement;
      const ya = top(host) - 10;
      p += ` L${lane} ${(ya - 40).toFixed(1)} C${lane} ${ya} ${lane} ${ya} ${(lane + 40).toFixed(1)} ${ya}`;
      p += ` L${(ex - 40).toFixed(1)} ${ya} C${ex} ${ya} ${ex} ${ya} ${ex} ${(ya + 40).toFixed(1)} L${ex} ${(ey - 4).toFixed(1)}`;
      core.setAttribute("d", p); halo.setAttribute("d", p);
      L = core.getTotalLength();
      samples = []; for (let s = 0; s <= L; s += 6) samples.push(core.getPointAtLength(s).y);
      dots.forEach((c) => c.remove());
      dots = stops.map((y) => { const c = d.createElementNS(NS, "circle"); c.setAttribute("cx", lane); c.setAttribute("cy", y); c.setAttribute("r", 4.5); c.setAttribute("class", "beam__st"); beam.appendChild(c); return c; });
      [core, halo].forEach((x) => { x.style.strokeDasharray = L + " " + L; });
      draw();
    };
    const draw = () => {
      if (!L) return;
      const target = calm ? Infinity : scrollY + innerHeight * .9;
      let lo = 0, hi = samples.length - 1;
      if (target === Infinity || samples[hi] <= target) lo = hi; else { while (lo < hi) { const m = (lo + hi) >> 1; if (samples[m] < target) lo = m + 1; else hi = m; } }
      const len = lo >= samples.length - 1 ? L : lo * 6;
      [core, halo].forEach((x) => { x.style.strokeDashoffset = (L - len).toFixed(1); });
      dots.forEach((c, i) => c.classList.toggle("is-lit", stops[i] <= (target === Infinity ? Infinity : target)));
    };
    let raf = 0;
    addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }, { passive: true });
    let rt; const rebuild = () => { clearTimeout(rt); rt = setTimeout(build, 120); };
    addEventListener("resize", rebuild); addEventListener("load", build);
    d.fonts?.ready.then(build);
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(d.body);
    build();
  }

  /* odhalení při scrollu */
  const rv = $$(".rv");
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: .06 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add("is-in"));

  /* jemná paralaxa celoplošných fotek */
  const par = $$(".bleed img");
  if (par.length && !calm && innerWidth > 700) {
    const tick = () => par.forEach((im) => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height); im.style.setProperty("--par", (p * -7).toFixed(2) + "%"); });
    addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  /* filtry: Prodej / Pronájem, rubriky magazínu */
  $$("[data-filter]").forEach((g) => {
    const key = g.dataset.filter, bs = $$("button", g), list = d.getElementById(g.dataset.list);
    const pick = (b) => { bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); $$("[data-" + key + "]", list).forEach((li) => { li.hidden = b.dataset.v !== "vse" && li.dataset[key] !== b.dataset.v; }); };
    bs.forEach((b) => b.addEventListener("click", () => pick(b)));
    pick(bs.find((b) => b.dataset.v === qs.get(key)) || bs[0]);
  });

  /* formulář: předvyplněné téma z ?tema= */
  const sel = $("#f-tema");
  if (sel) {
    const t = qs.get("tema"); if (t && [...sel.options].some((o) => o.value === t)) sel.value = t;
    $("#spoluprace")?.addEventListener("submit", (e) => { e.preventDefault(); $("#form-msg").textContent = "Děkujeme. V ukázce se formulář neodesílá; na ostrém webu se vám ozveme do jednoho pracovního dne."; });
  }

  /* detail: filmová fotoprohlídka (skutečné přehrávání snímků s časovou osou) */
  const film = $(".film");
  if (film) {
    const imgs = $$(".film__img img", film), play = $(".film__play", film), mini = $(".film__mini", film), fill = $(".film__track i", film), now = $(".film__now", film);
    const per = 6, total = imgs.length * per; let t = 0, timer = null, idx = 0;
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const show = (i) => { imgs.forEach((im, k) => im.classList.toggle("is-on", k === i)); idx = i; };
    const label = (on) => [play, mini].forEach((b) => b?.setAttribute("aria-label", on ? "Pozastavit fotoprohlídku" : "Spustit fotoprohlídku"));
    const stop = () => { clearInterval(timer); timer = null; film.classList.remove("is-playing"); label(false); };
    const start = () => { if (t >= total) t = 0; film.classList.add("is-playing"); label(true); imgs.forEach((im) => { im.loading = "eager"; });
      timer = setInterval(() => { t += .25; const i = Math.min(imgs.length - 1, Math.floor(t / per)); if (i !== idx) show(i); fill.style.width = (t / total * 100) + "%"; now.textContent = fmt(t); if (t >= total) { stop(); show(0); } }, 250); };
    [play, mini].forEach((b) => b?.addEventListener("click", () => (timer ? stop() : start())));
    $$(".film__tools [aria-pressed]").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))));
    $(".film__share")?.addEventListener("click", async () => { try { if (navigator.share) await navigator.share({ title: d.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); $(".film__share").setAttribute("aria-label", "Odkaz zkopírován"); } } catch (_) {} });
    $(".film__full")?.addEventListener("click", () => { d.fullscreenElement ? d.exitFullscreen() : $(".film__frame", film).requestFullscreen?.(); });
  }

  /* detail: scény (záložky) se scrollspy */
  const sc = $(".scenes__in");
  if (sc) {
    const as = $$("a", sc), ink = $(".scenes__ink", sc);
    const secs = as.map((a) => d.getElementById(a.hash.slice(1)));
    const mark = (a) => { as.forEach((x) => { x.classList.toggle("is-on", x === a); if (x === a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); }); ink.style.width = a.offsetWidth + "px"; ink.style.transform = `translateX(${a.offsetLeft}px)`; };
    const spy = () => { let cur = as[0]; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 220) cur = as[i]; }); if (!cur.classList.contains("is-on")) { mark(cur); if (sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: cur.offsetLeft - 20, behavior: calm ? "auto" : "smooth" }); } };
    addEventListener("scroll", () => requestAnimationFrame(spy), { passive: true }); addEventListener("resize", () => mark($("a.is-on", sc) || as[0]));
    d.fonts?.ready.then(() => mark($("a.is-on", sc) || as[0])); mark(as[0]);
  }

  /* dialogy (galerie, půdorys, prohlídka, hypotéka) */
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => d.getElementById(b.dataset.open)?.showModal()));
  $$("dialog").forEach((dl) => { dl.addEventListener("click", (e) => { if (e.target === dl) dl.close(); }); $$(".dlg__x", dl).forEach((x) => x.addEventListener("click", () => dl.close())); });

  /* hypoteční kalkulačka */
  const hf = $("#hypo");
  if (hf) {
    const calc = () => { const P = +$("#h-cena").value - +$("#h-vlastni").value, r = +$("#h-urok").value / 100 / 12, n = +$("#h-roky").value * 12; const m = r ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; $("#hypo-out").textContent = (isFinite(m) && m > 0 ? Math.round(m).toLocaleString("cs-CZ") : "–") + " Kč / měsíc"; };
    hf.addEventListener("input", calc); calc();
  }
})();
