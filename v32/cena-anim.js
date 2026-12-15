// v32 – pruh „Cenu neodhadujeme od oka“: sekvence 4 kroků ocenění (~5,5 s), spouští se jednou při scrollu.
// Bez JS a při prefers-reduced-motion zůstává HTML v koncovém stavu (všechny kroky vidět).
(() => {
  const f = document.querySelector(".cv");
  if (!f || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const st = [...f.querySelectorAll(".cv__st li")];
  const nums = [...f.querySelectorAll("[data-cv]")];
  const fmt = n => n.toLocaleString("cs-CZ").replace(/\s/g, " ");
  const easeOut = k => 1 - Math.pow(1 - k, 4); // příchod: zpomalí do klidu
  const cur = n => st.forEach((li, i) => li.classList.toggle("is-cur", i === n - 1));
  // 3 · čísla Kč/m² dopočítají (každé s malým zpožděním, odshora dolů)
  const count = () => nums.forEach((el, i) => {
    const n = +el.dataset.cv, d = 650, t0 = performance.now() + i * 60;
    const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / d)); el.textContent = fmt(Math.round(n * easeOut(k))); if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0"; requestAnimationFrame(step);
  });
  // časová osa (ms): 1 byt → 2 prodeje naskakují → 3 přepočet + vyřazení odlehlých → 4 rozpětí a výsledek
  const tl = [
    [0, () => { cur(1); f.classList.add("s1"); }],
    [950, () => { cur(2); f.classList.add("s2"); }],
    [2600, () => { cur(3); f.classList.add("s3"); count(); }],
    [3800, () => f.classList.add("s3b")],
    [4500, () => { cur(4); f.classList.add("s4"); }]
  ];
  const run = () => tl.forEach(([t, fn]) => setTimeout(fn, t));
  f.classList.add("cv--arm");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); run(); } }), { threshold: 0.35 });
  io.observe(f);
})();
