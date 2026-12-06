(function () {
  var root = document.documentElement;

  function setLang(l) {
    root.setAttribute('data-lang', l); root.setAttribute('lang', l);
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved || ((navigator.language || 'en').slice(0, 2) === 'es' ? 'es' : 'en'));

  function initPage() {
    var btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', function () { setLang(root.getAttribute('data-lang') === 'en' ? 'es' : 'en'); });
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
    initSlides();
    initDrag();
    initDice();
    initLanding();
    initMesa();
    if (window.initOracle) window.initOracle();
    if (window.initRb) window.initRb();
    initProjects();
  }

  /* Pantalla de la CDJ: muestra el tema del reproductor, el tiempo y una onda con el avance */
  function waveSvg(seed, color) {
    var h = 0; for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    var rnd = function () { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 8) / 16777216; };
    var bars = '', n = 90;
    for (var k = 0; k < n; k++) {
      var env = .35 + .65 * Math.abs(Math.sin(k / n * Math.PI * (2 + (seed.length % 3))));
      var v = Math.max(.12, Math.min(1, env * (.45 + rnd() * .6)));
      bars += '<rect x="' + (k * 4) + '" y="' + ((1 - v) * 20).toFixed(1) + '" width="2.6" height="' + (v * 40).toFixed(1) + '"/>';
    }
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 40" preserveAspectRatio="none"><g fill="' + color + '">' + bars + '</g></svg>') + '")';
  }
  var lcdTimer = null, lcdOn = null;
  function initLcd() {
    clearInterval(lcdTimer); clearTimeout(lcdOn);
    var lcd = document.querySelector('.gate .cdj__lcd'); if (!lcd) return;
    /* la pantalla se enciende a los 2 segundos de abrir la página */
    lcdOn = setTimeout(function () { if (lcd.isConnected) lcd.classList.add('is-on'); }, 2000);
    var tEl = lcd.querySelector('.lcd__title span'), timeEl = lcd.querySelector('.lcd__time'),
        wave = lcd.querySelector('.lcd__wave'), played = lcd.querySelector('.lcd__played'), lastTitle = '';
    function upd() {
      if (!lcd.isConnected) { clearInterval(lcdTimer); return; }
      var pt = document.querySelector('.pl-title'), pm = document.querySelector('.pl-time'), pf = document.querySelector('.pl-fill');
      var title = pt ? pt.textContent.trim() : '';
      if (title && title !== lastTitle) {
        lastTitle = title; tEl.textContent = title;
        wave.style.setProperty('--wave', waveSvg(title, '#3a8fd0'));
        wave.style.setProperty('--wave-on', waveSvg(title, '#bfe9ff'));
      }
      if (pm) timeEl.textContent = pm.textContent;
      played.style.width = pf ? (pf.style.width || '0%') : '0%';
      wave.style.setProperty('--ww', wave.offsetWidth + 'px');
    }
    upd(); lcdTimer = setInterval(upd, 250);
  }

  /* Portada: la tele se enciende al segundo y reproduce el montaje; el plato se escala con la CDJ */
  var tvTimer = null, tvVisBound = false;
  function initLanding() {
    clearTimeout(tvTimer);
    initLcd();
    var tv = document.querySelector('.gate .tv');
    if (!tv) return;
    var v = tv.querySelector('.tv__video');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    tvTimer = setTimeout(function () {
      if (!v || !v.isConnected) return;
      if (!reduce) { v.src = v.getAttribute('data-src'); v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      tv.classList.add('is-on');
    }, 1000);
    if (tvVisBound) return;
    tvVisBound = true;
    document.addEventListener('visibilitychange', function () {
      var v = document.querySelector('.gate .tv__video');
      if (!v || !v.src) return;
      if (document.hidden) v.pause(); else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
  }

  /* Página IA: los vídeos de la galería solo cargan y suenan (sin sonido) cuando se ven */
  function initLazyVideos() {
    var vids = document.querySelectorAll('video[data-autoplay]');
    if (!vids.length) return;
    if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(vids, function (v) { v.play && v.play(); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { rootMargin: '200px 0px' });
    Array.prototype.forEach.call(vids, function (v) { v.muted = true; io.observe(v); });
  }

  /* Mosaico sin CSS columns (Safari en iPhone pinta mal los vídeos dentro de columnas) */
  function ratioOf(el) {
    var m = el.querySelector('img, video');
    if (!m) return 1;
    var w = +m.getAttribute('width') || m.naturalWidth || m.videoWidth || 1;
    var h = +m.getAttribute('height') || m.naturalHeight || m.videoHeight || 1;
    return h / w;
  }
  function masonry(box, cols) {
    if (!box) return;
    var items = box._items || Array.prototype.slice.call(box.children);
    box._items = items;
    if (box._cols === cols) return;
    box._cols = cols;
    box.innerHTML = '';
    box.classList.add('is-masonry');
    var colEls = [], heights = [];
    for (var c = 0; c < cols; c++) {
      var d = document.createElement('div'); d.className = 'masonry-col';
      box.appendChild(d); colEls.push(d); heights.push(0);
    }
    items.forEach(function (it) {
      var k = heights.indexOf(Math.min.apply(null, heights));
      colEls[k].appendChild(it); heights[k] += ratioOf(it);
    });
  }
  function galleryCols() { return window.innerWidth <= 860 ? 2 : 3; }
  function modalCols() { return window.innerWidth >= 1100 ? 3 : 2; }
  var mResize = null;
  function initMasonry() {
    masonry(document.querySelector('.gallery'), galleryCols());
    if (!mResize) {
      mResize = true;
      window.addEventListener('resize', function () {
        masonry(document.querySelector('.gallery'), galleryCols());
        var g = document.querySelector('.pm[open] .pm__media--grid:not(.pm__media--wide)');
        if (g) masonry(g, modalCols());
      });
    }
  }

  /* Página IA: al pulsar una imagen se abre el proyecto */
  function initProjects() {
    initMasonry();
    initLazyVideos();
    var modal = document.getElementById('projectModal');
    if (!modal) return;
    var inner = modal.querySelector('.pm__inner');
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (t) {
      t.addEventListener('click', function () {
        var tpl = t.querySelector('template');
        inner.innerHTML = ''; inner.appendChild(tpl.content.cloneNode(true));
        if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
        modal.scrollTop = 0;
        var grid = inner.querySelector('.pm__media--grid:not(.pm__media--wide)'); if (grid) masonry(grid, modalCols());
        var first = inner.querySelector('.pm__media--grid video'); if (first) { var pp = first.play(); if (pp && pp.catch) pp.catch(function () {}); }
      });
    });
    function close() { if (modal.close) modal.close(); else modal.removeAttribute('open'); inner.innerHTML = ''; }
    modal.addEventListener('close', function () { inner.innerHTML = ''; });
    modal.querySelector('.pm__close').addEventListener('click', close);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  }

  /* Portada: mesa. Empieza en el primer plano; se puede alejar hasta ver la mesa entera, acercar, moverse e inclinar */
  var mesaCleanup = null;
  function initMesa() {
    if (mesaCleanup) { mesaCleanup(); mesaCleanup = null; }
    var root = document.getElementById('mesa');
    if (!root) return;
    var stage = document.getElementById('mesaStage'), world = document.getElementById('mesaWorld');
    var IW = 2400, IH = 1792;
    var CL = { x0: 754, y0: 580, x1: 1638, y1: 1191 };            /* zona del primer plano dentro de la mesa entera */
    var FX = (CL.x0 + CL.x1) / 2, FY = (CL.y0 + CL.y1) / 2;
    var lim = { sMin: 1, sInit: 1, sMax: 3 };
    var st = { s: 1, cx: FX, cy: FY, rx: 0, rz: 0 };
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function layout() {
      var vw = stage.clientWidth, vh = stage.clientHeight;
      lim.sMin = Math.max(vw / IW, vh / IH);
      var cw = CL.x1 - CL.x0, ch = CL.y1 - CL.y0;
      lim.sInit = vw < 861 ? Math.max(vw / (cw * 0.62), vh / IH) : Math.max(Math.min(vw / cw, vh / ch) * 1.04, lim.sMin);
      lim.sMax = lim.sInit * 2.6;
      apply();
    }
    function reset() { st = { px: 0, py: 0, s: lim.sInit, cx: vwPortrait() ? FX + 60 : FX, cy: FY, rx: 0, rz: 0 }; apply(); }
    function vwPortrait() { return stage.clientWidth < 861; }
    function apply() {
      var vw = stage.clientWidth, vh = stage.clientHeight;
      st.s = clamp(st.s, lim.sMin, lim.sMax);
      st.rx = clamp(st.rx, 0, 35); st.rz = clamp(st.rz, -25, 25);
      var hw = vw / 2 / st.s, hh = vh / 2 / st.s;
      st.cx = IW / 2 <= hw ? IW / 2 : clamp(st.cx, hw, IW - hw);
      st.cy = IH / 2 <= hh ? IH / 2 : clamp(st.cy, hh, IH - hh);
      world.style.transformOrigin = st.cx + 'px ' + st.cy + 'px';
      world.style.transform = 'translate(' + (vw / 2 - st.cx) + 'px,' + (vh / 2 - st.cy) + 'px) rotateX(' + (st.rx + (st.py || 0) * -5) + 'deg) rotateY(' + ((st.px || 0) * 5) + 'deg) rotateZ(' + st.rz + 'deg) scale(' + st.s + ')';
      if (cur) placeLabel(cur);
    }
    var pts = {}, start = null, moved = false, pinch0 = null;
    function down(e) {
      if (e.button && e.button !== 0) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, cx: st.cx, cy: st.cy, rx: st.rx, rz: st.rz, tilt: e.shiftKey || e.altKey }; moved = false; }
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), s: st.s }; stage.classList.add('is-pinching'); }
    }
    function move(e) {
      if (!pts[e.pointerId]) { hover(e); return; }
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && pinch0) { var a = pts[ids[0]], b = pts[ids[1]]; st.s = pinch0.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch0.d; moved = true; apply(); return; }
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      if (!moved) { moved = true; stage.classList.add('is-dragging'); try { stage.setPointerCapture(e.pointerId); } catch (er) {} }
      if (start.tilt) { st.rz = start.rz + dx * 0.1; st.rx = start.rx - dy * 0.1; }
      else { st.cx = start.cx - dx / st.s; st.cy = start.cy - dy / st.s; }
      apply();
    }
    function up(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) { pinch0 = null; stage.classList.remove('is-pinching'); }
      if (!Object.keys(pts).length) { start = null; stage.classList.remove('is-dragging'); window.__mesaDrag = moved; setTimeout(function () { moved = false; window.__mesaDrag = false; }, 30); }
    }
    function zoomTo(ns, ex, ey) {
      var r = stage.getBoundingClientRect(), old = st.s; ns = clamp(ns, lim.sMin, lim.sMax);
      if (ex != null) { var ox = ex - r.left - r.width / 2, oy = ey - r.top - r.height / 2; st.cx += ox / old - ox / ns; st.cy += oy / old - oy / ns; }
      st.s = ns; apply();
    }
    function wheel(e) { e.preventDefault(); zoomTo(st.s * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }
    function dbl(e) { zoomTo(st.s < lim.sInit * 1.4 ? lim.sInit * 2 : lim.sInit, e.clientX, e.clientY); }
    function clickGuard(e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }
    var cur = '';
    function placeLabel(k) {
      var poly = root.querySelector('.hs--' + k + ' polygon'), lab = root.querySelector('.mesa__label[data-for="' + k + '"]');
      if (!poly || !lab) return;
      var b = poly.getBoundingClientRect();
      lab.style.left = (b.left + b.width / 2) + 'px';
      lab.style.top = Math.max(b.top + (k === 'or' ? b.height * 0.15 : 0) - 8, 86) + 'px';
    }
    function setHot(k) {
      if (k === cur) return;
      root.classList.remove('is-' + cur); cur = k;
      if (k) { root.classList.add('is-' + k); placeLabel(k); }
    }
    function hover(e) {
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var a = el && el.closest && el.closest('.hs');
      setHot(a ? a.getAttribute('data-label') : '');
    }
    function btn(e) {
      var z = e.currentTarget.getAttribute('data-z');
      if (z === 'in') zoomTo(st.s * 1.35); else if (z === 'out') zoomTo(st.s / 1.35); else reset();
    }
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('pointerleave', function () { if (!start) setHot(''); });
    stage.addEventListener('wheel', wheel, { passive: false });
    stage.addEventListener('dblclick', dbl);
    stage.addEventListener('click', clickGuard, true);
    Array.prototype.forEach.call(root.querySelectorAll('.hs'), function (a) {
      a.addEventListener('focus', function () { setHot(a.getAttribute('data-label')); });
      a.addEventListener('blur', function () { setHot(''); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-z]'), function (b) { b.addEventListener('click', btn); });
    function onResize() { var keep = st.s / (lim.sInit || 1); layout(); st.s = lim.sInit * keep; apply(); }
    window.addEventListener('resize', onResize);
    var t1 = null;
    if (window.matchMedia && matchMedia('(hover: none)').matches) {
      t1 = setTimeout(function () { setHot('ia'); }, 900);
    }
    initMesaFx();
    /* profundidad: al mover el ratón la mesa se inclina un poco y dados/monedas se desplazan más que el fondo */
    var fxBox = document.getElementById('mesaFx');
    function parallax(e) {
      if (start) return;
      var r = stage.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
      st.px = nx; st.py = ny; apply();
      if (fxBox) { fxBox.style.setProperty('--px', (-nx * 14) + 'px'); fxBox.style.setProperty('--py', (-ny * 10) + 'px'); }
    }
    stage.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') parallax(e); });
    function orient(e) {
      if (e.gamma == null) return;
      st.px = Math.max(-.5, Math.min(.5, e.gamma / 60)); st.py = Math.max(-.5, Math.min(.5, (e.beta - 40) / 60)); apply();
      if (fxBox) { fxBox.style.setProperty('--px', (-st.px * 14) + 'px'); fxBox.style.setProperty('--py', (-st.py * 10) + 'px'); }
    }
    window.addEventListener('deviceorientation', orient);
    layout(); world.style.transition = 'none'; reset(); world.offsetHeight; world.style.transition = '';
    mesaCleanup = function () { window.removeEventListener('resize', onResize); window.removeEventListener('deviceorientation', orient); clearTimeout(t1); };
  }

  /* Mesa: dados que ruedan y monedas que se caen */
  function initMesaFx(onTilt) {
    var box = document.getElementById('mesaFx');
    if (!box) return;
    var meta = JSON.parse(box.getAttribute('data-meta'));
    var els = {}, dice = [], groups = { cR: [], cL: [] };
    Object.keys(meta).forEach(function (k) {
      var m = meta[k], b = document.createElement('button');
      b.type = 'button'; b.className = 'fx-o'; b.setAttribute('aria-label', k.charAt(0) === 'd' ? 'Dado' : 'Moneda');
      b.style.left = m[0] + 'px'; b.style.top = m[1] + 'px'; b.style.width = m[2] + 'px'; b.style.height = m[3] + 'px'; b.style.zIndex = m[4];
      b.innerHTML = '<img src="assets/img/fx/' + k + '.webp?v=3" alt="" draggable="false">';
      b._k = k; b._x = 0; b._y = 0; b._r = 0;
      box.appendChild(b); els[k] = b;
      if (k.charAt(0) === 'd') dice.push(b); else groups[k.slice(0, 2)].push(b);
    });
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function tr(x, y, r, s) { return 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + s + ')'; }
    /* dado: salta, gira y cae mostrando otra cara */
    var faces = ['d1', 'd2', 'd3', 'd4', 'd5'];
    function roll(b) {
      if (b._busy) return; b._busy = true;
      var x0 = b._x, y0 = b._y, r0 = b._r;
      var x1 = Math.max(-160, Math.min(160, x0 + rnd(-110, 110))), y1 = Math.max(-120, Math.min(120, y0 + rnd(-80, 80)));
      var r1 = r0 + (Math.random() < .5 ? -1 : 1) * rnd(300, 620);
      var mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      b.classList.add('is-hop');
      var a = b.animate([
        { transform: tr(x0, y0, r0, 1) },
        { transform: tr(mx, my - 150, r0 + (r1 - r0) * .45, 1.14), offset: .35 },
        { transform: tr(x1 + (x1 - x0) * .1, y1 - 30, r0 + (r1 - r0) * .85, 1.04), offset: .7 },
        { transform: tr(x1, y1, r1, 1), offset: .86 },
        { transform: tr(x1, y1 - 12, r1 + 4, 1.01), offset: .93 },
        { transform: tr(x1, y1, r1, 1) }
      ], { duration: 1050, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'forwards' });
      setTimeout(function () {
        var cur = b.querySelector('img').getAttribute('src'), pick;
        do { pick = faces[Math.floor(Math.random() * faces.length)]; } while (cur.indexOf(pick + '.webp') > -1);
        b.querySelector('img').setAttribute('src', 'assets/img/fx/' + pick + '.webp?v=3');
      }, 420);
      a.onfinish = function () { b._x = x1; b._y = y1; b._r = r1 % 360; b.style.transform = tr(b._x, b._y, b._r, 1); a.cancel(); b.classList.remove('is-hop'); b._busy = false; };
    }
    /* monedas: el montón se derrumba y se desparrama; otro toque las recoge */
    var spread = { cR: false, cL: false };
    function coins(g) {
      var list = groups[g]; if (!list.length || list._busy) return; list._busy = true;
      var cx = 0, cy = 0;
      list.forEach(function (b) { var m = meta[b._k]; cx += m[0] + m[2] / 2; cy += m[1] + m[3] / 2; });
      cx /= list.length; cy /= list.length;
      var out = !spread[g]; spread[g] = out;
      var done = 0;
      list.forEach(function (b, i) {
        var m = meta[b._k], vx = m[0] + m[2] / 2 - cx, vy = m[1] + m[3] / 2 - cy, d = Math.hypot(vx, vy) || 1;
        var tx = 0, ty = 0, trr = 0;
        if (out) {
          var push = rnd(90, 240) * (b._k === 'cRs' ? .6 : 1);
          var ang = Math.atan2(vy, vx) + rnd(-.6, .6);
          if (g === 'cR') ang = Math.PI + rnd(-.9, .9) * (vy > 0 ? -1 : 1) * .7;   /* a la derecha no hay mesa visible: hacia dentro */
          if (g === 'cL') ang = rnd(-1.3, .2);                                       /* hacia arriba y a la derecha */
          tx = Math.cos(ang) * push; ty = Math.sin(ang) * push * .7; trr = rnd(-25, 25);
        }
        var x0 = b._x, y0 = b._y, r0 = b._r;
        var a = b.animate([
          { transform: tr(x0, y0, r0, 1) },
          { transform: tr(x0 + (tx - x0) * .45, y0 + (ty - y0) * .45 - (out ? 60 : 30), r0 + (trr - r0) * .6, 1.06), offset: .4 },
          { transform: tr(tx, ty, trr, 1), offset: .78 },
          { transform: tr(tx + (tx - x0) * .04, ty - 6, trr, 1), offset: .88 },
          { transform: tr(tx, ty, trr, 1) }
        ], { duration: 700 + i * 70, delay: i * 45, easing: 'cubic-bezier(.25,.7,.35,1)', fill: 'forwards' });
        a.onfinish = function () { b._x = tx; b._y = ty; b._r = trr; b.style.transform = tr(tx, ty, trr, 1); a.cancel(); if (++done === list.length) list._busy = false; };
      });
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.fx-o'); if (!b) return;
      e.preventDefault();
      if (b._k.charAt(0) === 'd') roll(b); else coins(b._k.slice(0, 2));
    });
  }

  /* Portada: dados plateados que flotan; se cogen, se lanzan con gravedad; un toque lleva al oráculo */
  function initDice() {
    var layer = document.getElementById('diceLayer');
    if (!layer || layer._on) return; layer._on = true;
    var dice = Array.prototype.slice.call(layer.querySelectorAll('.die'));
    var G = 2400, BOUNCE = .45, FRICTION = .86, AIR = .999;
    var W = 0, H = 0, t0 = performance.now();
    function size() { W = layer.clientWidth; H = layer.clientHeight; }
    size(); window.addEventListener('resize', size);
    dice.forEach(function (d, i) {
      var sz = d.offsetWidth;
      d._s = { x: parseFloat(d.dataset.x) * W - sz / 2, y: H - sz - (W < 861 ? 74 : 4), vx: 0, vy: 0, r: [0, 90, 180][i % 3] + (i * 7), vr: 0,
               mode: 'rest', ph: i * 2.1, held: false, moved: false };
      d.addEventListener('pointerdown', function (e) {
        if (e.button) return;
        e.preventDefault();
        var st = d._s; st.held = true; st.moved = false; st.mode = 'held';
        st.gx = e.clientX - st.x; st.gy = e.clientY - st.y; st.hist = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
        st.downX = e.clientX; st.downY = e.clientY;
        d.classList.add('is-held'); try { d.setPointerCapture(e.pointerId); } catch (er) {}
      });
      d.addEventListener('pointermove', function (e) {
        var st = d._s; if (!st.held) return;
        if (Math.abs(e.clientX - st.downX) + Math.abs(e.clientY - st.downY) > 6) st.moved = true;
        st.x = e.clientX - st.gx; st.y = e.clientY - st.gy;
        st.hist.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (st.hist.length > 6) st.hist.shift();
      });
      function release() {
        var st = d._s; if (!st.held) return;
        st.held = false; d.classList.remove('is-held');
        var h = st.hist, a = h[0], b = h[h.length - 1], dt = Math.max((b.t - a.t) / 1000, .016);
        st.vx = (b.x - a.x) / dt; st.vy = (b.y - a.y) / dt;
        st.vx = Math.max(-3500, Math.min(3500, st.vx)); st.vy = Math.max(-3500, Math.min(3500, st.vy));
        st.vr = st.vx * .4 + (Math.random() - .5) * 300;
        st.mode = 'fall';
        d._clicked = !st.moved;
      }
      d.addEventListener('pointerup', release);
      d.addEventListener('pointercancel', release);
      function goOracle() { var a = layer.querySelector('.die-go'); if (a) a.click(); }
      d.addEventListener('pointerup', function () { if (d._clicked) { d._clicked = false; goOracle(); } });
      d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goOracle(); } });
    });
    /* móvil: al agitarlo los dados saltan; al inclinarlo ruedan hacia ese lado */
    var tiltX = 0;
    function kick(ax, ay) {
      dice.forEach(function (d) {
        var st = d._s; if (st.held) return;
        st.mode = 'fall';
        st.vx += -ax * 140 + (Math.random() - .5) * 400;
        st.vy += -Math.abs(ay) * 120 - 500 - Math.random() * 600;
        st.vr += (Math.random() - .5) * 1400;
      });
    }
    var lastKick = 0;
    function onMotion(e) {
      var a = e.acceleration || e.accelerationIncludingGravity; if (!a) return;
      var ax = a.x || 0, ay = a.y || 0, az = a.z || 0;
      var mag = e.acceleration ? Math.hypot(ax, ay, az) : Math.abs(Math.hypot(ax, ay, az) - 9.8);
      var now = performance.now();
      if (mag > 11 && now - lastKick > 250) { lastKick = now; kick(ax, ay); }
    }
    function onTilt(e) { if (e.gamma != null) tiltX = Math.max(-1, Math.min(1, e.gamma / 35)); }
    function enableMotion() {
      window.addEventListener('devicemotion', onMotion);
      window.addEventListener('deviceorientation', onTilt);
    }
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === 'function') {
      /* iPhone: pide permiso con el primer toque en la página */
      var ask = function () {
        document.removeEventListener('touchend', ask);
        DeviceMotionEvent.requestPermission().then(function (r) { if (r === 'granted') enableMotion(); }).catch(function () {});
      };
      document.addEventListener('touchend', ask);
    } else enableMotion();
    /* dados en 3D (three.js); si el navegador no puede, se quedan las fotos */
    try { import('./dice3d.js?v=2').then(function (m) { m.mount(layer, dice); }).catch(function () {}); } catch (e) {}
    var last = performance.now();
    function tick(now) {
      if (!layer.isConnected) { window.removeEventListener('resize', size); window.removeEventListener('devicemotion', onMotion); window.removeEventListener('deviceorientation', onTilt); return; }
      var dt = Math.min((now - last) / 1000, .033); last = now;
      dice.forEach(function (d) {
        var st = d._s, sz = d.offsetWidth;
        if (st.mode === 'float') {
          var t = (now - t0) / 1000;
          var fx = st.x + Math.sin(t * .7 + st.ph) * 10, fy = st.y + Math.sin(t * 1.1 + st.ph) * 14;
          d.style.transform = 'translate(' + fx + 'px,' + fy + 'px) rotate(' + (st.r + Math.sin(t * .6 + st.ph) * 8) + 'deg)';
          return;
        }
        if (st.mode === 'rest' && Math.abs(tiltX) > .25 && !st.held) { st.mode = 'fall'; }
        if (st.mode === 'fall') {
          st.vx += tiltX * 900 * dt;
          st.vy += G * dt; st.vx *= AIR;
          st.x += st.vx * dt; st.y += st.vy * dt; st.r += st.vr * dt;
          var floor = H - sz - (W < 861 ? 74 : 4);
          if (st.y > floor) { st.y = floor; if (Math.abs(st.vy) > 120) { st.vy = -st.vy * BOUNCE; st.vr = st.vx * .5; } else { st.vy = 0; } st.vx *= FRICTION; st.vr *= .8; }
          if (st.x < 0) { st.x = 0; st.vx = -st.vx * BOUNCE; }
          if (st.x > W - sz) { st.x = W - sz; st.vx = -st.vx * BOUNCE; }
          if (st.y < -sz * 3) { st.y = -sz * 3; st.vy = 0; }
          if (st.y >= floor && Math.abs(st.vx) < 6 && st.vy === 0 && Math.abs(tiltX) <= .25) { st.vx = 0; st.vr = 0; st.r = Math.round(st.r / 90) * 90; st.mode = 'rest'; }
        }
        d.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) rotate(' + st.r + 'deg)';
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Portada: objetos que se arrastran y vuelven a su sitio al soltarlos */
  function initDrag() {
    var items = document.querySelectorAll('.drag');
    Array.prototype.forEach.call(items, function (el) {
      var door = el.closest('.door') || el.parentNode, sx = 0, sy = 0, dx = 0, dy = 0, down = false, moved = false, id = null;
      el.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        down = true; moved = false; id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = dy = 0;
        el.classList.remove('is-returning');
      });
      el.addEventListener('pointermove', function (e) {
        if (!down || e.pointerId !== id) return;
        dx = e.clientX - sx; dy = e.clientY - sy;
        if (!moved && Math.abs(dx) + Math.abs(dy) > 6) {
          moved = true; el.classList.add('is-dragging');
          try { el.setPointerCapture(id); } catch (err) {}
        }
        if (moved) el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx / 25) + 'deg)';
      });
      function release() {
        if (!down) return;
        down = false;
        if (!moved) return;
        el.classList.remove('is-dragging'); el.classList.add('is-returning');
        el.style.transform = '';
        door.dataset.dragged = '1';
        setTimeout(function () { delete door.dataset.dragged; }, 50);
      }
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      door.addEventListener('dragstart', function (e) { e.preventDefault(); });
      door.addEventListener('click', function (e) {
        if (door.dataset.dragged) { e.preventDefault(); e.stopPropagation(); }
      });
    });
  }

  /* Pase de fotos y vídeos (página DJ) */
  var slideTimer = null, slideVideo = null, slideEnded = null;
  function initSlides() {
    clearTimeout(slideTimer);
    var box = document.querySelector('[data-slides]');
    if (!box) return;
    var items = box.querySelectorAll('img, video'), hero = box.parentNode,
        dots = hero.querySelector('.slides__dots'), i = 0;
    if (items.length < 2) return;
    dots.innerHTML = '';
    function stopVideo() {
      if (slideVideo) { slideVideo.pause(); if (slideEnded) slideVideo.removeEventListener('ended', slideEnded); }
      slideVideo = null; slideEnded = null;
    }
    function show(n) {
      clearTimeout(slideTimer); stopVideo();
      i = (n + items.length) % items.length;
      for (var k = 0; k < items.length; k++) {
        items[k].classList.toggle('is-active', k === i);
        dots.children[k].classList.toggle('is-active', k === i);
      }
      var el = items[i];
      if (el.tagName === 'VIDEO') {
        hero.style.setProperty('--r', (el.getAttribute('data-ratio') || '4/5').replace('/', ' / '));
        slideVideo = el; el.muted = true; el.preload = 'auto';
        try { el.currentTime = 0; } catch (e) {}
        var p = el.play(); if (p && p.catch) p.catch(function () {});
        slideEnded = function () { show(i + 1); };
        el.addEventListener('ended', slideEnded);
        slideTimer = setTimeout(function () { show(i + 1); }, 150000); /* por si el vídeo no avisa */
      } else {
        var setR = function () { if (el.naturalWidth) hero.style.setProperty('--r', el.naturalWidth + ' / ' + el.naturalHeight); };
        if (el.complete) setR(); else el.addEventListener('load', setR, { once: true });
        slideTimer = setTimeout(function () { show(i + 1); }, 4500);
      }
    }
    for (var k = 0; k < items.length; k++) (function (k) {
      var b = document.createElement('button'); b.setAttribute('aria-label', (items[k].tagName === 'VIDEO' ? 'Vídeo ' : 'Foto ') + (k + 1));
      if (items[k].tagName === 'VIDEO') b.className = 'is-video';
      b.addEventListener('click', function (e) { e.stopPropagation(); show(k); }); dots.appendChild(b);
    })(k);
    box.onclick = function () { show(i + 1); };
    box.style.cursor = 'pointer';
    show(0);
  }

  /* Portada: objetos que se arrastran y vuelven a su sitio al soltarlos */
  function initDrag() {
    var items = document.querySelectorAll('.drag');
    Array.prototype.forEach.call(items, function (el) {
      var door = el.closest('.door') || el.parentNode, sx = 0, sy = 0, dx = 0, dy = 0, down = false, moved = false, id = null;
      el.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        down = true; moved = false; id = e.pointerId; sx = e.clientX; sy = e.clientY; dx = dy = 0;
        el.classList.remove('is-returning');
      });
      el.addEventListener('pointermove', function (e) {
        if (!down || e.pointerId !== id) return;
        dx = e.clientX - sx; dy = e.clientY - sy;
        if (!moved && Math.abs(dx) + Math.abs(dy) > 6) {
          moved = true; el.classList.add('is-dragging');
          try { el.setPointerCapture(id); } catch (err) {}
        }
        if (moved) el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx / 25) + 'deg)';
      });
      function release() {
        if (!down) return;
        down = false;
        if (!moved) return;
        el.classList.remove('is-dragging'); el.classList.add('is-returning');
        el.style.transform = '';
        door.dataset.dragged = '1';
        setTimeout(function () { delete door.dataset.dragged; }, 50);
      }
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      door.addEventListener('dragstart', function (e) { e.preventDefault(); });
      door.addEventListener('click', function (e) {
        if (door.dataset.dragged) { e.preventDefault(); e.stopPropagation(); }
      });
    });
  }

  initPage();

  /* Navegación sin recargar, para que la música siga sonando al cambiar de página */
  var app = document.getElementById('app');
  function norm(path) { return path.replace(/\/index\.html$/, '/').replace(/\.html$/, ''); }
  function isInternal(a) {
    if (!a) return false;
    var tgt = a.getAttribute('target');
    if (tgt === '_blank' || a.hasAttribute('download')) return false;
    var href = a.getAttribute('href') || a.getAttribute('xlink:href') || '';
    if (!href || /^(mailto:|tel:|javascript:|#)/i.test(href)) return false;
    var u = new URL(href, location.href);
    if (u.origin !== location.origin) return false;
    if (/\.(jpe?g|png|webp|gif|mp4|pdf|zip)$/i.test(u.pathname)) return false;
    return norm(u.pathname) !== norm(location.pathname) || !u.hash;
  }
  function go(url, push) {
    fetch(url).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var next = doc.getElementById('app');
      if (!next) throw 0;
      app.innerHTML = next.innerHTML;
      document.body.className = doc.body.className;
      document.title = doc.title;
      go._retry = 0;
      if (push) history.pushState({}, '', url);
      var hash = new URL(url, location.href).hash;
      var t = hash && document.querySelector(hash);
      if (t) t.scrollIntoView(); else window.scrollTo(0, 0);
      initPage();
    }).catch(function () { if (!go._retry) { go._retry = 1; setTimeout(function () { go(url, push); }, 300); } else { go._retry = 0; location.href = url; } });
  }
  if (app && window.fetch && window.DOMParser && location.protocol !== 'file:') {
    document.addEventListener('click', function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.__mesaDrag && e.target.closest && e.target.closest('#mesaStage')) { e.preventDefault(); e.stopPropagation(); return; }
      var a = e.target.closest && e.target.closest('a[href], a[*|href]');
      if (!isInternal(a)) return;
      var u = new URL(a.getAttribute('href') || a.getAttribute('xlink:href'), location.href);
      e.preventDefault();
      if (norm(u.pathname) === norm(location.pathname)) {           /* mismo sitio: solo saltar al ancla */
        var t = u.hash && document.querySelector(u.hash); if (t) t.scrollIntoView({ behavior: 'smooth' }); return;
      }
      go(u.href, true);
    }, true);
    window.addEventListener('popstate', function () { go(location.href, false); });
  }
})();
