/* v8: nástroj ocenění (desktop karta + mobilní průvodce). Vanilla, bez knihoven. */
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
  var COMMON = ['poruba', 'moravska-ostrava', 'jih', 'marianske-hory', 'vitkovice', 'svinov'];
  var mobMq = window.matchMedia('(max-width:767px)');

  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function mil(n) { return (n / 1e6).toFixed(2).replace('.', ','); }
  /* rozpětí: "3,23–3,57 mil. Kč", pod 1 mil. "850–940 tis. Kč"; [od, do + jednotka] */
  function rangeParts(lo, hi) {
    if (hi < 1e6) return [String(Math.round(lo / 1e3)), '–' + Math.round(hi / 1e3) + '<small>\u00A0tis.\u00A0Kč</small>'];
    return [mil(lo), '–' + mil(hi) + '<small>\u00A0mil.\u00A0Kč</small>'];
  }
  function rangeText(lo, hi) { return rangeParts(lo, hi).join('').replace(/<[^>]+>/g, '').replace(/\u00A0/g, ' '); }
  function r10k(n) { return Math.round(n / 1e4) * 1e4; }
  /* jediná sdílená výpočetní funkce (desktop i průvodce) */
  function calc() {
    var t = TYPES[st.type];
    var coef = t.stav[st.stav][2];
    var base = ppmBase(st.id, st.type);
    var ppm = base * coef;
    var est = ppm * st.area;
    return { base: base, ppm: ppm, est: est, lo: r10k(est * 0.95), hi: r10k(est * 1.05) };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* pohled na výsledek (desktop #res, průvodce #w-res): číslo tween 500 ms, bez změny šířky */
  function makeView(ids) {
    var cur = { lo: 0, hi: 0, m2: 0 }, raf = 0;
    var eLo = $(ids.lo), eHi = $(ids.hi), eM2 = $(ids.m2), eDot = $(ids.dot), eCap = $(ids.cap), eLive = ids.live && $(ids.live);
    function paint(lo, hi, m2) {
      var r = rangeParts(lo, hi); eLo.textContent = r[0]; eHi.innerHTML = r[1];
      eM2.textContent = fmt(Math.round(m2 / 100) * 100);
    }
    function tween(to) {
      cancelAnimationFrame(raf);
      var from = { lo: cur.lo, hi: cur.hi, m2: cur.m2 }, t0 = performance.now(), dur = reduce ? 0 : 500;
      function frame(now) {
        var k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
        cur.lo = from.lo + (to.lo - from.lo) * e; cur.hi = from.hi + (to.hi - from.hi) * e; cur.m2 = from.m2 + (to.m2 - from.m2) * e;
        if (k < 1) { paint(Math.round(cur.lo / 1e4) * 1e4, Math.round(cur.hi / 1e4) * 1e4, cur.m2); raf = requestAnimationFrame(frame); }
        else { cur.lo = to.lo; cur.hi = to.hi; cur.m2 = to.m2; paint(to.lo, to.hi, to.m2); }
      }
      raf = requestAnimationFrame(frame);
    }
    return {
      set: function (c, t, first) {
        if (first) { cur.lo = c.lo; cur.hi = c.hi; cur.m2 = c.ppm; paint(c.lo, c.hi, c.ppm); } else tween({ lo: c.lo, hi: c.hi, m2: c.ppm });
        if (eLive) eLive.textContent = 'Orientační odhad ' + rangeText(c.lo, c.hi) + '.';
        var mn = c.base * 0.8, mx = c.base * 1.3;
        var p = Math.max(0.04, Math.min(0.96, (c.ppm - mn) / (mx - mn)));
        eDot.style.left = (p * 100).toFixed(1) + '%';
        eCap.textContent = cap(t.pl) + ' ' + D[st.id][1] + ': ' + fmt(Math.round(mn / 100) * 100) + '–' + fmt(Math.round(mx / 100) * 100) + ' Kč/m²';
      }
    };
  }
  var vDesk = makeView({ lo: '#lo', hi: '#hi', m2: '#m2', dot: '#axis-dot', cap: '#axis-cap', live: '#live' });
  var vWiz = makeView({ lo: '#wlo', hi: '#whi', m2: '#wm2', dot: '#wdot', cap: '#wcap', live: '#w-live' });

  function summary() {
    var c = calc(), t = TYPES[st.type];
    var s = t.stav[st.stav][0].toLowerCase();
    var tail = st.type === 'pozemek' ? 'zasíťování: ' + s : s + ' stav';
    return t.name + ' · ' + D[st.id][0] + ' · ' + fmt(st.area) + ' m² · ' + tail + ' · odhad ' + rangeText(c.lo, c.hi);
  }
  function shortSum() { var t = TYPES[st.type]; return t.name + ' · ' + D[st.id][0] + ' · ' + fmt(st.area) + ' m² · ' + t.stav[st.stav][0].toLowerCase(); }

  var firstRender = true;
  function render() {
    var c = calc(), t = TYPES[st.type];
    vDesk.set(c, t, firstRender); vWiz.set(c, t, firstRender); firstRender = false;
    $('#w-sum').textContent = shortSum();
    if ($('#hero-est-v')) { $('#hero-est-v').textContent = rangeText(c.lo, c.hi); $('#hero-est-l').textContent = shortSum() + (st.type === 'pozemek' ? '' : ' stav'); }
    $('#zc-ctx').textContent = t.pl + ' ' + D[st.id][1];
    // graf (klidný, sekce #za-cislem)
    var ch = $('#chart');
    if (!ch.children.length) {
      YEARS.forEach(function () { ch.insertAdjacentHTML('beforeend', '<div class="bar"><span></span><i></i><span class="bar-y"></span></div>'); });
    }
    var hMax = Math.max(90, Math.min(260, ch.clientHeight - 56));
    $$('.bar', ch).forEach(function (b, i) {
      var v = c.base * YEARS[i][1] * (c.ppm / c.base);
      var h = 12 + (YEARS[i][1] - 0.7) / 0.3 * hMax;
      b.children[0].textContent = (v >= 10000 ? Math.round(v / 1000) + ' k' : fmt(Math.round(v / 10) * 10));
      b.children[1].style.height = h + 'px';
      b.children[2].textContent = YEARS[i][0];
    });
    // podobné prodeje
    var idx = ORDER.indexOf(st.id), vm = [0.94, 1.06, 1.0], vp = [0.97, 1.03, 0.99];
    var disp;
    if (st.type === 'byt') { var a = st.area; var k = a < 45 ? 0 : a < 62 ? 1 : a < 85 ? 2 : a < 110 ? 3 : 4; var L = ['1+kk', '2+kk', '3+kk', '4+kk', '5+kk']; disp = [L[Math.max(0, k - 1)], L[k], L[k]]; if (k === 2) disp = ['2+1', '3+kk', '3+1']; }
    else if (st.type === 'dum') disp = ['RD 4+1', 'RD 5+kk', 'RD 5+1'];
    else disp = ['Stavební pozemek', 'Stavební pozemek', 'Zahrada'];
    var html = '', DAYS = [38, 54], GAP = [-1.8, -3.4];
    for (var i = 0; i < 2; i++) {
      var m2 = Math.round(st.area * vm[i]);
      var pr = r10k(c.ppm * m2 * vp[i]);
      var dn = DAYS[i] + (idx % 5) * 3, gp = GAP[i] - (idx % 3) * .3;
      var gtxt = (gp < 0 ? '−' : '+') + Math.abs(gp).toFixed(1).replace('.', ',') + ' %';
      html += '<li class="sale"><span class="tag sale-tag">Ukázka</span><p class="sale-h"><b>' + disp[i] + ', ' + fmt(m2) + ' m²</b><span>' + D[st.id][0].split(' ')[0] + ', ' + STREETS[(idx + i) % STREETS.length] + ' · ' + MONTHS[i] + '</span></p>' +
        '<p class="sale-pr">' + fmt(pr) + ' <small>Kč</small></p>' +
        '<dl class="sale-s"><div><dt>Kč/m²</dt><dd>' + fmt(Math.round(pr / m2 / 10) * 10) + '</dd></div><div><dt>Prodáno za</dt><dd>' + dn + ' dní</dd></div><div><dt>Proti nabídce</dt><dd>' + gtxt + '</dd></div></dl></li>';
    }
    $('#sales').innerHTML = html;
    if ($('#zw-dny')) {
      var dAvg = Math.round((DAYS[0] + DAYS[1]) / 2 + (idx % 5) * 3), gAvg = (GAP[0] + GAP[1]) / 2 - (idx % 3) * .3;
      $('#zw-dny').textContent = dAvg + ' dní';
      $('#zw-rozdil').textContent = '−' + Math.abs(gAvg).toFixed(1).replace('.', ',') + ' %';
    }
    var trz = Math.round((YEARS[YEARS.length - 1][1] / YEARS[0][1] - 1) * 100);
    if ($('#zc-ppm')) { $('#zc-ppm').textContent = fmt(Math.round(c.ppm / 100) * 100); $('#zc-tr').textContent = '+' + trz + ' % od ' + YEARS[0][0]; $('#zc-obv').textContent = D[st.id][0]; }
    // minigraf v kartě: vývoj Kč/m² v obvodu (DEMO)
    var sp = $('#spark');
    if (sp) {
      var pts = YEARS.map(function (y, i) { return (i * 116 / (YEARS.length - 1) + 2).toFixed(1) + ',' + (32 - (y[1] - 0.7) / 0.3 * 26).toFixed(1); });
      var last = pts[pts.length - 1].split(',');
      sp.innerHTML = '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#2F4BFF" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="3.5" fill="#2F4BFF"/>';
    }
    // mobilní výsledek: krátce „co je za číslem“
    var tr = Math.round((YEARS[YEARS.length - 1][1] / YEARS[0][1] - 1) * 100);
    var m0 = Math.round(st.area * vm[0]);
    $('#w-zc').innerHTML = '<li><span>Cena za m² v obvodu od ' + YEARS[0][0] + '</span><b>+' + tr + ' %</b></li>' +
      '<li><span>Podobný prodej: ' + disp[0] + ', ' + fmt(m0) + ' m², ' + MONTHS[0] + '</span><b>' + mil(r10k(c.ppm * m0 * vp[0])) + ' mil.</b></li>' +
      '<li><span>Obvyklá doba prodeje</span><b>6–8 týdnů</b></li>';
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
      return '<label title="' + o[1] + '"><input type="radio" name="stav" value="' + i + '"' + (i === st.stav ? ' checked' : '') + '><span>' + o[0] + '</span></label>';
    }).join('');
    stavCap();
    $('#w-stav').innerHTML = t.stav.map(function (o, i) {
      return '<button type="button" class="tile" data-i="' + i + '" aria-pressed="' + (i === st.stav) + '"><b>' + o[0] + '</b><small>' + o[1] + '</small></button>';
    }).join('');
    $('#w-h4').textContent = st.type === 'pozemek' ? 'Je pozemek zasíťovaný?' : 'V jakém je stavu?';
  }
  function stavCap() { $('#stav-cap').textContent = TYPES[st.type].stav[st.stav][1]; }
  function renderTypeTiles() {
    $('#w-typ').innerHTML = ['byt', 'dum', 'pozemek'].map(function (k) {
      var t = TYPES[k];
      return '<button type="button" class="tile t88" data-t="' + k + '" aria-pressed="' + (k === st.type) + '"><b>' + t.name + '</b><small>' + ({ byt: 'v bytovém domě', dum: 'rodinný dům, vila, chalupa', pozemek: 'stavební, zahrada' })[k] + '</small></button>';
    }).join('');
  }
  var rng = $('#area-rng'), num = $('#area-num'), wrng = $('#w-rng');
  function setArea(v) {
    var t = TYPES[st.type];
    v = Math.max(t.min, Math.min(t.max, Math.round(v) || t.min));
    st.area = v;
    var p = ((v - t.min) / (t.max - t.min) * 100) + '%';
    num.value = v; $('#w-area-out').textContent = fmt(v);
    [rng, wrng].forEach(function (r) { r.value = v; r.style.setProperty('--p', p); });
  }
  function setType(tp, silent) {
    st.type = tp;
    var t = TYPES[tp];
    seg.style.setProperty('--i', ['byt', 'dum', 'pozemek'].indexOf(tp));
    $$('input', seg).forEach(function (i) { i.checked = i.value === tp; });
    [rng, wrng].forEach(function (r) { r.min = t.min; r.max = t.max; });
    $('#w-rmin').textContent = fmt(t.min) + ' m²'; $('#w-rmax').textContent = fmt(t.max) + ' m²';
    st.stav = t.stavDef;
    renderStav(); renderTypeTiles();
    setArea(t.def);
    setWord(t.word);
    if (!silent) render();
  }
  seg.addEventListener('change', function (e) { if (e.target.name === 'typ') setType(e.target.value); });
  $('#stav').addEventListener('change', function (e) { st.stav = +e.target.value; stavCap(); render(); });

  /* plocha */
  rng.addEventListener('input', function () { setArea(+rng.value); render(); });
  wrng.addEventListener('input', function () { setArea(+wrng.value); render(); });
  rng.addEventListener('keydown', function (e) {
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); setArea(st.area + (e.key === 'PageUp' ? 10 : -10)); render(); return; }
    if (e.shiftKey && /^Arrow(Left|Right|Up|Down)$/.test(e.key)) {
      e.preventDefault();
      setArea(st.area + ((e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 10 : -10)); render();
    }
  });
  num.addEventListener('focus', function () { num.select(); });
  num.addEventListener('input', function () {
    num.value = num.value.replace(/\D/g, '');
    var v = +num.value, t = TYPES[st.type];
    if (num.value !== '' && v >= t.min && v <= t.max) { st.area = v; $('#w-area-out').textContent = fmt(v); rng.value = wrng.value = v; var p = ((v - t.min) / (t.max - t.min) * 100) + '%'; rng.style.setProperty('--p', p); wrng.style.setProperty('--p', p); render(); }
  });
  num.addEventListener('change', function () { setArea(+num.value); render(); });
  num.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); setArea(st.area + (e.key === 'ArrowUp' ? 1 : -1)); render(); }
    if (e.key === 'Enter') { setArea(+num.value); render(); num.blur(); }
  });

  /* mapy (popover i průvodce): radiogroup, roving tabindex, šipky podle polohy */
  var maps = [];
  function bindMap(svg, onPick) {
    var m = { svg: svg, paths: $$('.map-d', svg), ring: $('.map-ring', svg) };
    function neighbour(from, key) {
      var fx = +from.dataset.cx, fy = +from.dataset.cy, best = null, bs = 1e9;
      var v = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[key];
      m.paths.forEach(function (p) {
        if (p === from) return;
        var dx = +p.dataset.cx - fx, dy = +p.dataset.cy - fy, d = Math.hypot(dx, dy);
        if (dx * v[0] + dy * v[1] <= 0) return;
        var score = d + Math.abs(dx * v[1] - dy * v[0]) * 0.8;
        if (score < bs) { bs = score; best = p; }
      });
      return best;
    }
    m.paths.forEach(function (p) {
      p.addEventListener('click', function () { onPick(p.dataset.id); });
      p.addEventListener('keydown', function (e) {
        var k = e.key, t = null;
        if (k === 'Enter' || k === ' ') { e.preventDefault(); onPick(p.dataset.id); return; }
        if (/^Arrow/.test(k)) t = neighbour(p, k);
        else if (k === 'Home') t = m.paths[0];
        else if (k === 'End') t = m.paths[m.paths.length - 1];
        else return;
        e.preventDefault();
        if (t) { t.focus(); selectD(t.dataset.id, true); }
      });
    });
    maps.push(m);
    return m;
  }
  function syncMaps() {
    maps.forEach(function (m) {
      m.paths.forEach(function (p) {
        var on = p.dataset.id === st.id;
        p.setAttribute('aria-checked', on ? 'true' : 'false'); p.tabIndex = on ? 0 : -1;
        if (on) m.ring.setAttribute('d', p.getAttribute('d'));
      });
    });
  }
  function sortedIds() {
    var rest = ORDER.filter(function (id) { return COMMON.indexOf(id) < 0; }).sort(function (a, b) { return D[a][0].localeCompare(D[b][0], 'cs'); });
    return { common: COMMON, rest: rest };
  }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function listHtml(q) {
    var s = sortedIds(), h = '';
    function li(id) { return '<li role="option" tabindex="-1" data-id="' + id + '" aria-selected="' + (id === st.id) + '">' + D[id][0] + '</li>'; }
    if (q) {
      var nq = norm(q);
      var all = s.common.concat(s.rest).filter(function (id) { return norm(D[id][0]).indexOf(nq) > -1; });
      return all.length ? all.map(li).join('') : '<li class="grp" role="presentation">Nic nenalezeno</li>';
    }
    h += '<li class="grp" role="presentation">Nejčastější</li>' + s.common.map(li).join('') + '<li class="grp" role="presentation">Všechny obvody</li>' + s.rest.map(li).join('');
    return h;
  }
  function selectD(id, keepOpen) {
    if (!D[id]) return;
    st.id = id;
    $('#combo-v').textContent = D[id][0];
    $$('[role=option]').forEach(function (o) { o.setAttribute('aria-selected', o.dataset.id === id ? 'true' : 'false'); });
    syncMaps(); render();
  }

  /* popover obvodu (desktop) */
  var combo = $('#combo'), pop = $('#pop'), popList = $('#pop-list');
  popList.innerHTML = listHtml('');
  var deskMap = bindMap($('#map-src'), function (id) { selectD(id); closePop(true); });
  function openPop() {
    pop.hidden = false; combo.setAttribute('aria-expanded', 'true');
    var s = $('[aria-selected=true]', popList); if (s) { s.focus(); s.scrollIntoView({ block: 'nearest' }); }
  }
  function closePop(ret) { if (pop.hidden) return; pop.hidden = true; combo.setAttribute('aria-expanded', 'false'); if (ret) combo.focus(); }
  combo.addEventListener('click', function () { pop.hidden ? openPop() : closePop(); });
  combo.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' && pop.hidden) { e.preventDefault(); openPop(); } });
  popList.addEventListener('click', function (e) { var o = e.target.closest('[role=option]'); if (o) { selectD(o.dataset.id); closePop(true); } });
  popList.addEventListener('keydown', function (e) {
    var opts = $$('[role=option]', popList), i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (opts[i + 1] || opts[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); }
    else if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) { selectD(opts[i].dataset.id); closePop(true); } }
  });
  pop.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closePop(true); } });
  document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && !combo.contains(e.target)) closePop(); });

  /* průvodce (mobil) */
  var wiz = $('#wiz'), wOpen = $('#wiz-open'), wStep = 0, wPushed = false, wLast = null, WN = 5;
  var wMap = null;
  var steps = $$('.ws', wiz);
  function wListRefresh() { $('#w-list').innerHTML = listHtml($('#w-q').value.trim()); }
  function showStep(n, dir) {
    var prev = wStep; wStep = n;
    steps.forEach(function (s) {
      var on = +s.dataset.step === n;
      if (on) {
        s.classList.remove('in'); s.classList.toggle('back', dir < 0); s.classList.add('on');
        void s.offsetWidth; s.classList.add('in'); s.classList.remove('back');
      } else { s.classList.remove('on', 'in'); }
    });
    var bars = $$('#w-bar i');
    bars.forEach(function (b, i) { b.className = n > 4 ? 'done' : (i + 1 < n ? 'done' : (i + 1 === n ? 'cur' : '')); });
    $('#w-count').textContent = n > 4 ? 'Výsledek' : 'Krok ' + n + ' z 4';
    $('#w-back').hidden = n === 1;
    if (n === 2) { $('#w-q').value = ''; wListRefresh(); }
    if (n === 3) { $('#w-area-out').textContent = fmt(st.area); }
    if (n === 4) { renderStav(); }
    if (n === 5) { render(); }
    setTimeout(function () { var h = $('h2', steps[n - 1]); if (h) h.focus({ preventScroll: true }); }, reduce ? 0 : 40);
  }
  function wGo(n) { history.pushState({ wiz: n }, ''); wPushed = true; showStep(n, 1); }
  function openWiz() {
    wLast = document.activeElement;
    wiz.hidden = false; document.body.classList.add('wiz-open');
    renderTypeTiles(); renderStav();
    history.pushState({ wiz: 1 }, ''); wPushed = true;
    showStep(1, 1);
  }
  function hideWiz() {
    wiz.hidden = true; document.body.classList.remove('wiz-open'); wStep = 0; wPushed = false;
    if (wLast && wLast.focus) wLast.focus();
  }
  function closeWiz() { if (wStep && wPushed) history.go(-wStep); else if (wStep) hideWiz(); }
  window.addEventListener('popstate', function (e) {
    if (!wStep) return;
    var s = e.state && e.state.wiz;
    if (s) showStep(s, s < wStep ? -1 : 1); else hideWiz();
  });
  wOpen.addEventListener('click', openWiz);
  $('#w-x').addEventListener('click', closeWiz);
  $('#w-back').addEventListener('click', function () { if (wStep > 1) history.back(); });
  mobMq.addEventListener('change', function () { if (!mobMq.matches && wStep) { hideWiz(); } });
  function advance(fn) { setTimeout(fn, reduce ? 0 : 160); }
  $('#w-typ').addEventListener('click', function (e) {
    var b = e.target.closest('.tile'); if (!b) return;
    if (b.dataset.t !== st.type) setType(b.dataset.t); else renderTypeTiles();
    $$('#w-typ .tile').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.t === st.type); });
    advance(function () { wGo(2); });
  });
  $('#w-list').addEventListener('click', function (e) { var o = e.target.closest('[role=option]'); if (!o) return; selectD(o.dataset.id); advance(function () { wGo(3); }); });
  $('#w-list').addEventListener('keydown', function (e) {
    var opts = $$('[role=option]', this), i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (opts[i + 1] || opts[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); }
    else if ((e.key === 'Enter' || e.key === ' ') && i > -1) { e.preventDefault(); selectD(opts[i].dataset.id); advance(function () { wGo(3); }); }
  });
  $('#w-q').addEventListener('input', wListRefresh);
  $('#w-q').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { var o = $('[role=option]', $('#w-list')); if (o) { e.preventDefault(); o.focus(); } }
    if (e.key === 'Enter') { var f = $('[role=option]', $('#w-list')); if (f) { selectD(f.dataset.id); advance(function () { wGo(3); }); } }
  });
  function wTog(map) {
    $('#w-tl').setAttribute('aria-pressed', !map); $('#w-tm').setAttribute('aria-pressed', map);
    $('#w-list').hidden = map; $('#w-map').hidden = !map;
    if (map && !wMap) {
      var clone = $('#map-src').cloneNode(true); clone.removeAttribute('id');
      $('#w-map').appendChild(clone);
      wMap = bindMap(clone, function (id) { selectD(id); advance(function () { wGo(3); }); });
      syncMaps();
    }
  }
  $('#w-tl').addEventListener('click', function () { wTog(false); });
  $('#w-tm').addEventListener('click', function () { wTog(true); });
  $('#w-minus').addEventListener('click', function () { setArea(st.area - 1); render(); });
  $('#w-plus').addEventListener('click', function () { setArea(st.area + 1); render(); });
  $('#w-next3').addEventListener('click', function () { wGo(4); });
  $('#w-stav').addEventListener('click', function (e) {
    var b = e.target.closest('.tile'); if (!b) return;
    st.stav = +b.dataset.i; stavCap(); $$('#w-stav .tile').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $$('input[name=stav]', $('#stav')).forEach(function (r) { r.checked = +r.value === st.stav; });
    render(); advance(function () { wGo(5); });
  });
  $('#w-edit').addEventListener('click', function () { history.go(-(wStep - 1)); });
  $('#w-cta').addEventListener('click', function () { openDlg(this); });
  wiz.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !dlg.open) { e.preventDefault(); if (wStep > 1) history.back(); else closeWiz(); return; }
    if (e.key === 'Tab') {
      var f = $$('button:not([hidden]), input, [role=option], .map-d, [tabindex="0"]', wiz).filter(function (x) { return x.offsetParent !== null && !x.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !wiz.contains(document.activeElement) || document.activeElement.tabIndex === -1 && document.activeElement.tagName === 'H2')) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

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
    var links = $$('a[href^="#"]', nav), amap = {};
    links.forEach(function (a) { amap[a.getAttribute('href').slice(1)] = a; });
    var secs = ['oceneni', 'nabidka', 'jak-prodavam', 'o-mne', 'kontakt'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        if (amap[x.target.id]) amap[x.target.id].setAttribute('aria-current', 'page');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* start */
  setType('byt', true);
  selectD('poruba');
  render();
})();

/* v8 příběh prodeje: odhalení a jemná paralaxa */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-rv]'));
  var start = document.querySelector('[data-start]');
  if (start) start.addEventListener('click', function (e) {
    if (window.matchMedia('(max-width:767px)').matches) { var w = document.getElementById('wiz-open'); if (w) { e.preventDefault(); w.click(); } }
  });
  if (!items.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-rv');
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.story .ch-fig img'));
  var ticking = false;
  function par() {
    ticking = false;
    var vh = window.innerHeight;
    imgs.forEach(function (im) {
      var r = im.parentNode.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      p = Math.max(-1, Math.min(1, p));
      im.style.transform = 'translate3d(0,' + (p * -5).toFixed(2) + '%,0) scale(1.12)';
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
  window.addEventListener('resize', par);
  par();
})();

/* v9: spodní lišta na mobilu + tlačítka průvodce */
(function () {
  var w = document.getElementById('wiz-open');
  document.querySelectorAll('[data-wiz]').forEach(function (x) { x.addEventListener('click', function () { if (w) w.click(); }); });
  var bar = document.querySelector('.mbar'), t = document.querySelector('.hero-btns');
  if (!bar || !t) return;
  if (!('IntersectionObserver' in window)) { bar.classList.add('on'); return; }
  new IntersectionObserver(function (e) { bar.classList.toggle('on', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); }).observe(t);
})();

/* v10 kolo 2: pruh „Ukázka návrhu“ nahoře; po odscrollování hlavička zpět k hornímu okraji */
(function () {
  var u = document.getElementById('ukazka');
  if (!u || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { document.documentElement.classList.toggle('bar-off', !e[0].isIntersecting); }).observe(u);
})();
