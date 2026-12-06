/* Candadismo — página de DJ inspirada en rekordbox.
   Forma de onda grande y decks conectados al reproductor de arriba (player.js), navegador de listas
   y ventana de vídeo (fotos o sets de YouTube). Se inicia desde main.js (window.initRb). */
(function () {
  var raf = null, clockT = null;

  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return function () { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
  }
  /* 3 bandas (graves/medios/agudos) con estructura de tema: intro, subidas, drops y breaks */
  function bands(str, n) {
    var r = seeded(str || 'candadismo'), lo = [], mi = [], hi = [];
    var parts = [], pos = 0;
    while (pos < n) { var len = 60 + Math.floor(r() * 160); parts.push([pos, len, r() < .25 ? .35 : (r() < .5 ? .7 : 1)]); pos += len; }
    var sm1 = 0, sm2 = 0, sm3 = 0;
    for (var k = 0; k < n; k++) {
      var e = .5;
      for (var p = 0; p < parts.length; p++) if (k >= parts[p][0] && k < parts[p][0] + parts[p][1]) { e = parts[p][2]; break; }
      if (k < 40) e *= k / 40; if (k > n - 40) e *= (n - k) / 40;
      var beat = (k % 8 < 2) ? 1 : .55;
      sm1 += ((e * beat * (.65 + r() * .35)) - sm1) * .6;
      sm2 += ((e * (.35 + r() * .5)) - sm2) * .5;
      sm3 += ((e * (.15 + r() * .45)) - sm3) * .7;
      lo.push(Math.min(1, sm1)); mi.push(Math.min(1, sm2)); hi.push(Math.min(1, sm3));
    }
    return { lo: lo, mi: mi, hi: hi, n: n };
  }
  function miniSvg(str, h) {
    var b = bands(str, 120), s = '';
    for (var k = 0; k < 120; k++) {
      var y1 = b.lo[k] * h * .5, y2 = b.mi[k] * h * .38;
      s += '<rect x="' + (k * 2) + '" y="' + (h / 2 - y1).toFixed(1) + '" width="1.4" height="' + (y1 * 2).toFixed(1) + '" fill="#2f6bff"/>' +
           '<rect x="' + (k * 2) + '" y="' + (h / 2 - y2).toFixed(1) + '" width="1.4" height="' + (y2 * 2).toFixed(1) + '" fill="#ffa41b"/>';
    }
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 ' + h + '" preserveAspectRatio="none">' + s + '</svg>') + '")';
  }

  window.initRb = function () {
    cancelAnimationFrame(raf); clearInterval(clockT);
    var rb = document.querySelector('.rb'); if (!rb) return;
    var html = document.documentElement;

    /* reloj */
    var clock = rb.querySelector('#rbClock');
    function tickClock() { var d = new Date(); if (clock) clock.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    tickClock(); clockT = setInterval(function () { if (!rb.isConnected) { clearInterval(clockT); return; } tickClock(); }, 10000);

    /* vistas del navegador */
    var title = rb.querySelector('.rb-list__title');
    var cur = 'hits';
    function names(v) { var es = html.getAttribute('data-lang') === 'es'; return { hits: 'Greatest hits', mix: 'Mixes', track: 'Tracks', venues: es ? 'He pinchado en' : 'Played at', live: es ? 'Sets en vídeo' : 'Live sets' }[v]; }
    function show(view) {
      cur = view;
      Array.prototype.forEach.call(rb.querySelectorAll('.rb-tree__it[data-view]'), function (b) { b.classList.toggle('is-active', b.dataset.view === view); });
      var count = 0;
      Array.prototype.forEach.call(rb.querySelectorAll('.rb-view'), function (v) {
        var on = v.dataset.for.split(' ').indexOf(view) >= 0; v.hidden = !on;
        if (on) Array.prototype.forEach.call(v.querySelectorAll('.rb-row:not(.rb-row--h)'), function (r) {
          var vis = !r.dataset.kind || view === 'hits' || r.dataset.kind === view; r.hidden = !vis; if (vis) count++;
        });
      });
      title.textContent = names(view) + ' (' + count + ')';
    }
    Array.prototype.forEach.call(rb.querySelectorAll('.rb-tree__it[data-view]'), function (b) {
      b.addEventListener('click', function () { show(b.dataset.view); });
    });
    show('hits');
    var lb = document.getElementById('langBtn'); if (lb) lb.addEventListener('click', function () { setTimeout(function () { show(cur); }, 0); });

    /* mini formas de onda de la lista */
    Array.prototype.forEach.call(rb.querySelectorAll('[data-wave]'), function (el) { el.style.backgroundImage = miniSvg(el.dataset.wave, 22); });
    rb.querySelector('.rb-ovw--1').style.backgroundImage = miniSvg('CANDADISMO profile', 22);

    /* ventana de vídeo: sets de YouTube */
    var yt = rb.querySelector('.rb-video__yt'), hero = rb.querySelector('.rb-video .dj__hero'), back = rb.querySelector('.rb-video__back');
    Array.prototype.forEach.call(rb.querySelectorAll('.rb-live'), function (b) {
      b.addEventListener('click', function () {
        if (html.classList.contains('is-playing')) { var pp = document.querySelector('.pl-play'); if (pp) pp.click(); }
        yt.innerHTML = '<iframe title="Candadismo live set" src="https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?start=' + b.dataset.start + '&autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        yt.hidden = false; hero.hidden = true; back.hidden = false;
        if (window.innerWidth < 900) rb.querySelector('.rb-video').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    back.addEventListener('click', function () { yt.innerHTML = ''; yt.hidden = true; hero.hidden = false; back.hidden = true; });

    /* transporte del deck 2 -> reproductor de arriba */
    rb.querySelector('.rb-btn--play').addEventListener('click', function () { var b = document.querySelector('.pl-play'); if (b) b.click(); });
    rb.querySelector('.rb-btn--cue').addEventListener('click', function () { var b = document.querySelector('.pl-prev'); if (b) b.click(); });
    rb.querySelector('.rb-wave__press').addEventListener('click', function () { var b = document.querySelector('.pl-play'); if (b) b.click(); });

    /* forma de onda grande */
    var cv = rb.querySelector('.rb-wave__cv'), ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1, N = 2400;
    var lane1 = bands('CANDADISMO · deck 1', N), lane2 = bands('—', N), curTitle = '', shown = 0, target = 0, idle1 = .2;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    function lane(b, prog, y0, h, dim) {
      var mid = y0 + h / 2, px = 2, cx = W / 2, i0 = prog * b.n;
      for (var x = 0; x < W; x += px) {
        var k = Math.floor(i0 + (x - cx) / px);
        if (k < 0 || k >= b.n) continue;
        var played = x < cx, a = dim ? .45 : (played ? .55 : 1);
        var l = b.lo[k] * h * .48, m = b.mi[k] * h * .34, s = b.hi[k] * h * .2;
        ctx.globalAlpha = a;
        ctx.fillStyle = '#1f5cff'; ctx.fillRect(x, mid - l, px - .4, l * 2);
        ctx.fillStyle = '#ff9e1b'; ctx.fillRect(x, mid - m, px - .4, m * 2);
        ctx.fillStyle = '#f2f4f7'; ctx.fillRect(x, mid - s, px - .4, s * 2);
        if (k % 32 === 0) { ctx.globalAlpha = .55; ctx.fillStyle = k % 128 === 0 ? '#e8343a' : '#ffffff'; ctx.fillRect(x, y0, 1, k % 128 === 0 ? 6 : 3); }
      }
      ctx.globalAlpha = 1;
    }
    function draw() {
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0b0b0c'; ctx.fillRect(0, 0, W, H);
      var h = H / 2;
      lane(lane1, idle1, 0, h - 2, false);
      ctx.fillStyle = '#222'; ctx.fillRect(0, h - 1, W, 2);
      lane(lane2, shown, h + 1, h - 1, !curTitle);
      ctx.fillStyle = '#e8343a'; ctx.fillRect(W / 2 - 1, 0, 2, H);
      ctx.fillStyle = '#ffa31a'; ctx.beginPath(); ctx.moveTo(W / 2 - 6, 0); ctx.lineTo(W / 2 + 6, 0); ctx.lineTo(W / 2, 8); ctx.fill();
    }
    size();
    var ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null;
    if (ro) ro.observe(cv); else window.addEventListener('resize', size);

    /* sincronía con el reproductor */
    var npTitles = rb.querySelectorAll('.rb-np-title'), npTimes = rb.querySelectorAll('.rb-np-time'),
        ovw = rb.querySelector('.rb-ovw--2'), ovOn = rb.querySelector('.rb-ovw__on'), last = performance.now();
    function frame(now) {
      if (!rb.isConnected) { if (ro) ro.disconnect(); return; }
      var dt = Math.min((now - last) / 1000, .05); last = now;
      var pt = document.querySelector('.pl-title'), pm = document.querySelector('.pl-time'), pf = document.querySelector('.pl-fill');
      var t = pt ? pt.textContent.trim() : '';
      if (t && t !== curTitle && !/no disponible|unavailable/i.test(t)) {
        curTitle = t; lane2 = bands(t, N); shown = 0;
        Array.prototype.forEach.call(npTitles, function (e) { e.textContent = t; });
        ovw.style.backgroundImage = miniSvg(t, 22); ovOn.style.backgroundImage = miniSvg(t, 22);
      }
      if (pm) Array.prototype.forEach.call(npTimes, function (e) { e.textContent = pm.textContent; });
      target = pf ? (parseFloat(pf.style.width) || 0) / 100 : 0;
      if (Math.abs(target - shown) > .08) shown = target; else shown += (target - shown) * Math.min(1, dt * 6);
      ovOn.style.width = (target * 100).toFixed(2) + '%';
      var playing = html.classList.contains('is-playing');
      rb.classList.toggle('is-live', playing);
      if (playing) idle1 = (idle1 + dt / 420) % 1;
      if (playing || Math.abs(target - shown) > .0005) draw();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  };
})();
