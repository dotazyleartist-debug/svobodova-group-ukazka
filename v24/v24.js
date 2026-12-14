// SVOBODOVA. GROUP v24: jemné vyjetí nadpisových bloků sekcí při scrollu. Bez JS nebo s reduced-motion se nic neskrývá.
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const els = [...document.querySelectorAll("main section > .w > :first-child, main .pghd, .ft__hd, .ft__big")]
    .filter(e => e.getBoundingClientRect().top > innerHeight);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => { e.classList.add("rv"); io.observe(e); });
})();
