/* v7: nástroj ocenění. Vanilla, bez knihoven. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* DEMO, potvrdit: Kč/m² bytu podle obvodu; dům o ~15 % níž; pozemek 1 500–4 500 Kč/m² odvozen lineárně. */
  var D = {
    'pustkovec': ['Pustkovec', 'v Pustkovci', 38000],
    'trebovice': ['Třebovice', 'v Třebovicích', 37000],
    'krasne-pole': ['Krásné Pole', 'v Krásném Poli', 36000],
    'martinov': ['Martinov', 'v Martinově', 37000],
    'svinov': ['Svinov', 've Svinově', 39000],
    'poruba': ['Poruba', 'v Porubě', 50000],
    'nova-ves': ['Nová Ves', 'v Nové Vsi', 40000],
    'hostalkovice': ['Hošťálkovice', 'v Hošťálkovicích', 38000],
    'petrkovice': ['Petřkovice', 'v Petřkovicích', 36000],
    'lhotka': ['Lhotka', 'v Lhotce', 35000],
    'marianske-hory': ['Mariánské Hory a Hulváky', 'v Mariánských Horách a Hulvákách', 45000],
    'moravska-ostrava': ['Moravská Ostrava a Přívoz', 'v Moravské Ostravě a Přívozu', 58000],
    'slezska': ['Slezská Ostrava', 've Slezské Ostravě', 40000],
    'michalkovice': ['Michálkovice', 'v Michálkovicích', 37000],
    'radvanice': ['Radvanice a Bartovice', 'v Radvanicích a Bartovicích', 38000],
    'vitkovice': ['Vítkovice', 've Vítkovicích', 36000],
    'jih': ['Ostrava-Jih', 'v Ostravě-Jihu', 46000],
    'hrabova': ['Hrabová', 'v Hrabové', 40000],
    'polanka': ['Polanka nad Odrou', 'v Polance nad Odrou', 41000],
    'stara-bela': ['Stará Bělá', 've Staré Bělé', 38000],
    'nova-bela': ['Nová Bělá', 'v Nové Bělé', 40000],
    'plesna': ['Plesná', 'v Plesné', 36000],
    'proskovice': ['Proskovice', 'v Proskovicích', 35000]
  };
  var ORDER = Object.keys(D);
  function ppmBase(id, type) {
    var b = D[id][2];
    if (type === 'dum') return Math.round(b * 0.85 / 100) * 100;
    if (type === 'pozemek') return Math.round(1500 + (b - 35000) / 23000 * 3000);
    return b;
  }
  var TYPES = {
    byt: { word: 'byt', name: 'Byt', pl: 'byty', min: 20, max: 200, def: 68, stavTitle: 'Stav',
      stav: [['Novostavba', 'do 5 let od kolaudace', 1.15], ['Po rekonstrukci', 'nová kuchyň, koupelna, rozvody', 1.07], ['Dobrý', 'udržovaný, bez velkých investic', 1.0], ['K rekonstrukci', 'původní stav', 0.82]], stavDef: 2 },
    dum: { word: 'dům', name: 'Dům', pl: 'domy', min: 60, max: 400, def: 140, stavTitle: 'Stav',
      stav: [['Novostavba', 'do 5 let od kolaudace', 1.15], ['Po rekonstrukci', 'nová střecha, okna, rozvody', 1.07], ['Dobrý', 'udržovaný, bez velkých investic', 1.0], ['K rekonstrukci', 'původní stav', 0.82]], stavDef: 2 },
    pozemek: { word: 'pozemek', name: 'Pozemek', pl: 'pozemky', min: 200, max: 3000, def: 800, stavTitle: 'Zasíťování',
      stav: [['Ano', 'voda, kanalizace, elektřina, plyn', 1.0], ['Částečně', 'část sítí na hranici pozemku', 0.9], ['Ne', 'sítě je nutné dovést', 0.75]], stavDef: 0 }
  };
  var YEARS = [['2022', .78], ['2023', .86], ['2024', .92], ['2025', .97], ['2026', 1]];
  var STREETS = ['Hlavní třída', 'Opavská', 'Výškovická', 'Dr. Martínka', 'Plzeňská', 'Mariánskohorská', 'Českobratrská', 'Hlavní'];
  var MONTHS = ['lis 2026', 'zář 2026', 'srp 2026'];

  var st = { type: 'byt', id: 'poruba', area: 68, stav: 2 };
  var cur = { lo: 0, hi: 0, m2: 0 };

  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function mil(n) { return (n / 1e6).toFixed(2).replace('.', ','); }
  /* rozpětí: "3,23–3,57 mil. Kč", pod 1 mil. "850–940 tis. Kč"; [od, do + jednotka] */
  function rangeParts(lo, hi) {
    if (hi < 1e6) return [String(Math.round(lo / 1e3)), '–' + Math.round(hi / 1e3) + '<small>\u00A0tis.\u00A0Kč</small>'];
    return [mil(lo), '–' + mil(hi) + '<small>\u00A0mil.\u00A0Kč</small>'];
  }
  function rangeText(lo, hi) { return rangeParts(lo, hi).join('').replace(/<[^>]+>/g, '').replace(/\u00A0/g, ' '); }
  function setRange(lo, hi) { var r = rangeParts(lo, hi); $('#lo').textContent = r[0]; $('#hi').innerHTML = r[1]; }
  function r10k(n) { return Math.round(n / 1e4) * 1e4; }
  function calc() {
    var t = TYPES[st.type];
    var coef = t.stav[st.stav][2];
    var base = ppmBase(st.id, st.type);
    var ppm = base * coef;
    var est = ppm * st.area;
    return { base: base, ppm: ppm, est: est, lo: r10k(est * 0.95), hi: r10k(est * 1.05) };
  }

  /* tween čísel 400 ms ease-out */
  var raf = 0;
  function tween(to) {
    cancelAnimationFrame(raf);
    var from = { lo: cur.lo, hi: cur.hi, m2: cur.m2 };
    var t0 = performance.now(), dur = reduce ? 0 : 400;
    function frame(now) {
      var k = dur ? Math.min(1, (now - t0) / dur) : 1;
      var e = 1 - Math.pow(1 - k, 3);
      cur.lo = from.lo + (to.lo - from.lo) * e;
      cur.hi = from.hi + (to.hi - from.hi) * e;
      cur.m2 = from.m2 + (to.m2 - from.m2) * e;
      setRange(Math.round(cur.lo / 1e4) * 1e4, Math.round(cur.hi / 1e4) * 1e4);
      $('#m2').textContent = fmt(Math.round(cur.m2 / 100) * 100);
      if (k < 1) raf = requestAnimationFrame(frame);
      else {
        cur.lo = to.lo; cur.hi = to.hi; cur.m2 = to.m2;
        setRange(to.lo, to.hi);
        $('#m2').textContent = fmt(Math.round(to.m2 / 100) * 100);
      }
    }
    raf = requestAnimationFrame(frame);
  }

  /* velikost čísla podle počtu znaků: nejširší řádek se vždy vejde do panelu */
  var rr = $('.res-range'), probe = document.createElement('p');
  probe.className = 'res-range res-probe'; probe.setAttribute('aria-hidden', 'true');
  probe.innerHTML = '<span>10,00</span><span>–10,50<small>\u00A0mil.\u00A0Kč</small></span>';
  rr.parentNode.appendChild(probe);
  /* pevná velikost podle nejširšího případu (10,00–10,50 mil. Kč): šířka nepodskakuje; min 56 / 40 px */
  function fit() {
    var mob = window.matchMedia('(max-width:900px)').matches;
    var minPx = mob ? 40 : 56, capPx = mob ? 48 : 64;
    var w = Math.max(probe.scrollWidth, 1);
    var avail = rr.clientWidth || 300;
    rr.style.fontSize = Math.max(minPx, Math.min(capPx, Math.floor(avail / w * 100))) + 'px';
  }
  window.addEventListener('resize', function () { fit(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); });

  function summary() {
    var c = calc(), t = TYPES[st.type];
    var s = t.stav[st.stav][0].toLowerCase();
    var tail = st.type === 'pozemek' ? 'zasíťování: ' + s : s + ' stav';
    return t.name + ' · ' + D[st.id][0] + ' · ' + fmt(st.area) + ' m² · ' + tail + ' · odhad ' + rangeText(c.lo, c.hi);
  }

  function render() {
    var c = calc(), t = TYPES[st.type];
    fit();
    tween({ lo: c.lo, hi: c.hi, m2: c.ppm });
    $('#live').textContent = 'Orientační odhad ' + rangeText(c.lo, c.hi) + '.';
    $('#st-val').textContent = rangeText(c.lo, c.hi);
    // cenová osa: rozsah v obvodu 80–130 % základu
    var mn = c.base * 0.8, mx = c.base * 1.3;
    var p = Math.max(0.04, Math.min(0.96, (c.ppm - mn) / (mx - mn)));
    $('#axis-dot').style.left = (p * 100).toFixed(1) + '%';
    $('#axis-cap').textContent = t.pl.charAt(0).toUpperCase() + t.pl.slice(1) + ' ' + D[st.id][1] + ': ' + fmt(Math.round(mn / 100) * 100) + '–' + fmt(Math.round(mx / 100) * 100) + ' Kč/m²';
    // graf
    var ch = $('#chart');
    if (!ch.children.length) {
      YEARS.forEach(function () { ch.insertAdjacentHTML('beforeend', '<div class="bar"><span></span><i></i><span class="bar-y"></span></div>'); });
    }
    $$('.bar', ch).forEach(function (b, i) {
      var v = c.base * YEARS[i][1] * (c.ppm / c.base);
      var h = 6 + (YEARS[i][1] - 0.7) / 0.3 * 54;
      b.children[0].textContent = (v >= 10000 ? Math.round(v / 1000) + ' k' : fmt(Math.round(v / 10) * 10));
      b.children[1].style.height = h + 'px';
      b.children[2].textContent = YEARS[i][0];
    });
    // podobné prodeje
    var idx = ORDER.indexOf(st.id), vm = [0.94, 1.06, 1.0], vp = [0.97, 1.03, 0.99];
    var disp;
    if (st.type === 'byt') { var a = st.area; var k = a < 45 ? 0 : a < 62 ? 1 : a < 85 ? 2 : a < 110 ? 3 : 4; var L = ['1+kk', '2+kk', '3+kk', '4+kk', '5+kk']; disp = [L[Math.max(0, k - 1)], L[k], L[k]]; if (k === 2) disp = ['2+1', '3+kk', '3+1']; }
    else if (st.type === 'dum') disp = ['RD 4+1', 'RD 5+kk', 'RD 5+1'];
    else disp = ['Stavební pozemek', 'Stavební pozemek', 'Zahrada'];
    var html = '';
    for (var i = 0; i < 2; i++) {
      var m2 = Math.round(st.area * vm[i]);
      var pr = r10k(c.ppm * m2 * vp[i]);
      html += '<li><div>' + disp[i] + ', ' + fmt(m2) + ' m²<span style="display:block">' + D[st.id][0].split(' ')[0] + ', ' + STREETS[(idx + i) % STREETS.length] + ' · ' + MONTHS[i] + '</span></div><b>' + fmt(pr) + ' Kč</b></li>';
    }
    $('#sales').innerHTML = html;
  }

  /* typ */
  var seg = $('#seg');
  var typeWord = $('[data-type-word]');
  function setWord(w) {
    if (typeWord.textContent === w) return;
    if (reduce) { typeWord.textContent = w; return; }
    typeWord.classList.add('out');
    setTimeout(function () {
      typeWord.textContent = w;
      typeWord.classList.remove('out'); typeWord.classList.add('in');
      void typeWord.offsetWidth;
      typeWord.classList.remove('in');
    }, 200);
  }
  function renderStav() {
    var t = TYPES[st.type];
    $('#stav-title').textContent = t.stavTitle;
    $('#stav').innerHTML = t.stav.map(function (o, i) {
      return '<label><input type="radio" name="stav" value="' + i + '"' + (i === st.stav ? ' checked' : '') + '><span class="o"><span><b>' + o[0] + '</b><small>' + o[1] + '</small></span></span></label>';
    }).join('');
  }
  function setArea(v, fromSlider) {
    var t = TYPES[st.type];
    v = Math.max(t.min, Math.min(t.max, Math.round(v) || t.min));
    st.area = v;
    $('#area-out').textContent = fmt(v);
    $('#area-rng').value = v;
    if (!fromSlider || true) $('#area-num').value = v;
    $('#area-rng').style.setProperty('--p', ((v - t.min) / (t.max - t.min) * 100) + '%');
  }
  function setType(tp, silent) {
    st.type = tp;
    var t = TYPES[tp];
    seg.style.setProperty('--i', ['byt', 'dum', 'pozemek'].indexOf(tp));
    $$('input', seg).forEach(function (i) { i.checked = i.value === tp; });
    var rg = $('#area-rng'), nm = $('#area-num');
    rg.min = nm.min = t.min; rg.max = nm.max = t.max;
    $('#rmin').textContent = fmt(t.min) + ' m²'; $('#rmax').textContent = fmt(t.max) + ' m²';
    st.stav = t.stavDef;
    renderStav();
    setArea(t.def);
    setWord(t.word);
    if (!silent) render();
  }
  seg.addEventListener('change', function (e) { if (e.target.name === 'typ') setType(e.target.value); });
  $('#stav').addEventListener('change', function (e) { st.stav = +e.target.value; render(); });

  /* plocha */
  var rng = $('#area-rng'), num = $('#area-num');
  rng.addEventListener('input', function () { setArea(+rng.value, true); render(); });
  rng.addEventListener('keydown', function (e) {
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); setArea(st.area + (e.key === 'PageUp' ? 10 : -10)); render(); return; }
    if (e.shiftKey && /^Arrow(Left|Right|Up|Down)$/.test(e.key)) {
      e.preventDefault();
      var d = (e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 10 : -10;
      setArea(st.area + d); render();
    }
  });
  num.addEventListener('input', function () { if (num.value !== '') { var v = +num.value; var t = TYPES[st.type]; if (v >= t.min && v <= t.max) { st.area = v; $('#area-out').textContent = fmt(v); rng.value = v; rng.style.setProperty('--p', ((v - t.min) / (t.max - t.min) * 100) + '%'); render(); } } });
  num.addEventListener('change', function () { setArea(+num.value); render(); });

  /* mapa: radiogroup, roving tabindex, šipky podle polohy, Enter/Space */
  var map = $('#map'), pin = $('#pin'), sel = $('#sel'), ring = $('#ring');
  var paths = $$('.map-d', map);
  function selectD(id, fromSel) {
    if (!D[id]) return;
    st.id = id;
    paths.forEach(function (p) {
      var on = p.dataset.id === id;
      p.classList.toggle('sel', on);
      p.setAttribute('aria-checked', on ? 'true' : 'false');
      p.tabIndex = on ? 0 : -1;
      if (on) pin.setAttribute('transform', 'translate(' + p.dataset.cx + ' ' + p.dataset.cy + ')');
    });
    $('#map-name').textContent = D[id][0];
    if (!fromSel) sel.value = id;
    render();
  }
  function showRing(p) { ring.setAttribute('d', p ? p.getAttribute('d') : ''); }
  function neighbour(from, key) {
    var fx = +from.dataset.cx, fy = +from.dataset.cy, best = null, bs = 1e9;
    var v = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[key];
    paths.forEach(function (p) {
      if (p === from) return;
      var dx = +p.dataset.cx - fx, dy = +p.dataset.cy - fy, d = Math.hypot(dx, dy);
      if (dx * v[0] + dy * v[1] <= 0) return;
      var side = Math.abs(dx * v[1] - dy * v[0]);
      var score = d + side * 0.8; // blízko a v ose směru
      if (score < bs) { bs = score; best = p; }
    });
    return best;
  }
  paths.forEach(function (p) {
    p.addEventListener('click', function () { selectD(p.dataset.id); });
    p.addEventListener('focus', function () { var vis = true; try { vis = p.matches(':focus-visible'); } catch (e) {} if (vis) showRing(p); });
    p.addEventListener('blur', function () { showRing(null); });
    p.addEventListener('keydown', function (e) {
      var k = e.key, t = null;
      if (k === 'Enter' || k === ' ') { e.preventDefault(); selectD(p.dataset.id); return; }
      if (/^Arrow/.test(k)) t = neighbour(p, k);
      else if (k === 'Home') t = paths[0];
      else if (k === 'End') t = paths[paths.length - 1];
      else return;
      e.preventDefault();
      if (t) { selectD(t.dataset.id); t.focus(); showRing(t); }
    });
  });
  sel.addEventListener('change', function () { selectD(sel.value, true); });

  /* hlavička / menu */
  var burger = $('#burger'), nav = $('#nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Otevřít menu'); }
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    burger.setAttribute('aria-label', o ? 'Zavřít menu' : 'Otevřít menu');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* přilepená lišta na mobilu */
  var sticky = $('#sticky');
  if ('IntersectionObserver' in window) {
    var vis = false, inCard = false;
    new IntersectionObserver(function (en) {
      vis = en[0].isIntersecting; update();
    }).observe($('#res'));
    // lišta jen když je karta nástroje v okně a výsledek ne
    new IntersectionObserver(function (en) { inCard = en[0].isIntersecting; update(); }).observe($('#nastroj'));
    var mq = window.matchMedia('(max-width:900px)');
    function update() {
      var show = mq.matches && inCard && !vis;
      sticky.classList.toggle('show', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      $$('button', sticky).forEach(function (b) { b.tabIndex = show ? 0 : -1; });
    }
    mq.addEventListener('change', update);
  }

  /* dialog */
  var dlg = $('#dlg'), form = $('#form'), opener = null;
  function openDlg(btn) {
    opener = btn;
    $('#dlg-sum').textContent = summary();
    $('#dlg-form-w').hidden = false; $('#dlg-ok').hidden = true;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    $('#f-name').focus();
  }
  $$('[data-open-form]').forEach(function (b) { b.addEventListener('click', function () { openDlg(b); }); });
  function closeDlg() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', function () { if (opener && opener.offsetParent !== null) opener.focus(); });
  $('#dlg-x').addEventListener('click', closeDlg);
  $('#dlg-x2').addEventListener('click', closeDlg);
  $('#dlg-close').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
  function bad(id, errId, cond) {
    var el = $(id); el.setAttribute('aria-invalid', cond ? 'true' : 'false');
    var er = $(errId); er.hidden = !cond;
    if (cond) el.setAttribute('aria-describedby', errId.slice(1)); else el.removeAttribute('aria-describedby');
    return cond;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = bad('#f-name', '#e-name', !$('#f-name').value.trim());
    var tl = bad('#f-tel', '#e-tel', $('#f-tel').value.replace(/\D/g, '').length < 9);
    var ok = bad('#f-ok', '#e-ok', !$('#f-ok').checked);
    if (n) return $('#f-name').focus();
    if (tl) return $('#f-tel').focus();
    if (ok) return $('#f-ok').focus();
    // DEMO: bez backendu
    $('#dlg-form-w').hidden = true; $('#dlg-ok').hidden = false;
    $('#dlg-ok-t').focus();
    form.reset();
  });

  /* ---- kolo B: nabídka (filtr), kontakt ---- */
  var offers = $$('#offers .of'), flt = $('#flt'), emptyEl = $('#empty'), offersEl = $('#offers');
  var more = $('#flt-more'), mqF = window.matchMedia('(max-width:900px)');
  function syncMore() { if (!mqF.matches) more.open = true; }
  syncMore(); mqF.addEventListener('change', function () { more.open = !mqF.matches; });
  if (mqF.matches) more.open = false;
  function numv(id) { var v = $(id).value.replace(/[\s ]/g, '').replace(',', '.'); return v === '' || isNaN(+v) ? null : +v; }
  function plural(n) { return n === 1 ? '1 nemovitost' : (n >= 2 && n <= 4 ? n + ' nemovitosti' : n + ' nemovitostí'); }
  function applyFilter() {
    var rezim = (flt.querySelector('input[name=rezim]:checked') || {}).value || '';
    var typs = $$('input[name=typ]:checked', flt).map(function (i) { return i.value; });
    var lok = $('#f-lok').value, pod = numv('#f-pod'), pdo = numv('#f-pdo'), aod = numv('#f-aod'), ado = numv('#f-ado');
    var sort = $('#f-sort').value;
    var shown = 0;
    offers.forEach(function (o) {
      var d = o.dataset, p = +d.price, a = +d.area;
      var ok = (!rezim || d.rezim === rezim) && (!typs.length || typs.indexOf(d.typ) > -1) && (!lok || d.lok === lok) &&
        (pod === null || p >= pod) && (pdo === null || p <= pdo) && (aod === null || a >= aod) && (ado === null || a <= ado);
      o.hidden = !ok; if (ok) shown++;
    });
    var sorted = offers.slice().sort(function (x, y) {
      return sort === 'asc' ? x.dataset.price - y.dataset.price : sort === 'desc' ? y.dataset.price - x.dataset.price : x.dataset.ord - y.dataset.ord;
    });
    sorted.forEach(function (o) { offersEl.appendChild(o); });
    $('#f-count').textContent = plural(shown);
    offersEl.hidden = shown === 0; emptyEl.hidden = shown !== 0;
    var active = rezim || typs.length || lok || pod !== null || pdo !== null || aod !== null || ado !== null;
    $('#f-reset').hidden = !active;
    return shown;
  }
  function resetFilter() {
    flt.reset(); applyFilter();
  }
  flt.addEventListener('change', applyFilter);
  flt.addEventListener('input', function (e) { if (e.target.type === 'text' || e.target.inputMode === 'numeric') applyFilter(); });
  flt.addEventListener('submit', function (e) {
    e.preventDefault(); applyFilter();
    var t = offersEl.hidden ? emptyEl : offersEl;
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  $('#f-reset').addEventListener('click', resetFilter);
  $('[data-reset]').addEventListener('click', function () { resetFilter(); $('#f-count').scrollIntoView({ block: 'center' }); });
  applyFilter();

  /* předvyplnění kontaktu z nabídky / prázdného stavu */
  function setWant(v) { var r = $('#want input[value="' + v + '"]'); if (r) r.checked = true; }
  $$('[data-want]').forEach(function (a) { a.addEventListener('click', function () { setWant(a.dataset.want); }); });
  $$('[data-ask]').forEach(function (a) {
    a.addEventListener('click', function () {
      setWant('Koupit');
      var m = $('#k-msg'); if (!m.value) m.value = 'Zajímá mě nabídka: ' + a.dataset.ask + '.';
    });
  });

  /* kontaktní formulář (bez backendu) */
  var kform = $('#kform');
  function kbad(id, errId, cond, msg) {
    var el = $(id); el.setAttribute('aria-invalid', cond ? 'true' : 'false');
    var er = $(errId); if (msg) er.textContent = msg; er.hidden = !cond;
    if (cond) el.setAttribute('aria-describedby', errId.slice(1)); else el.removeAttribute('aria-describedby');
    return cond;
  }
  kform.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = kbad('#k-name', '#ke-name', !$('#k-name').value.trim());
    var t = $('#k-tel').value.trim(), digits = t.replace(/\D/g, '');
    var tMsg = !t ? 'Doplňte prosím telefon, ať vám můžu zavolat.' : 'Telefon vypadá neúplně. Zkuste ho zadat i s předvolbou, např. +420 778 033 655.';
    var tl = kbad('#k-tel', '#ke-tel', !t || digits.length < 9 || !/^[+\d\s()-]+$/.test(t), tMsg);
    var m = $('#k-mail').value.trim();
    var ml = kbad('#k-mail', '#ke-mail', m !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m));
    if (n) return $('#k-name').focus();
    if (tl) return $('#k-tel').focus();
    if (ml) return $('#k-mail').focus();
    kform.hidden = true; $('#kok').hidden = false; $('#kok-t').focus();
    kform.reset();
  });
  $('#kok-again').addEventListener('click', function () { $('#kok').hidden = true; kform.hidden = false; $('#k-name').focus(); });

  /* aktivní kotva v menu */
  if ('IntersectionObserver' in window) {
    var links = $$('a[href^="#"]', nav), map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var secs = ['oceneni', 'nabidka', 'jak-prodavam', 'o-mne', 'kontakt'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        if (map[x.target.id]) map[x.target.id].setAttribute('aria-current', 'page');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* start */
  setType('byt', true);
  selectD('poruba');
  // první vykreslení bez tweenu od nuly
  var c0 = calc(); cur.lo = c0.lo; cur.hi = c0.hi; cur.m2 = c0.ppm;
  render();
})();
