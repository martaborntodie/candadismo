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

  /* Comentarios de SoundCloud como cues en la onda. Clave: un trozo del título del tema (en minúsculas).
     Cada comentario: [tiempo "m:ss", usuario, texto]. */
  var COMMENTS = {
  };
  function commentsFor(title) {
    var t = (title || '').toLowerCase(), best = null;
    Object.keys(COMMENTS).forEach(function (k) { if (t.indexOf(k) >= 0 && (!best || k.length > best.length)) best = k; });
    return best ? COMMENTS[best] : [];
  }
  window.initRb = function () {
    cancelAnimationFrame(raf);
    var rb = document.querySelector('.rb'); if (!rb) return;
    var html = document.documentElement;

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

    /* ventana de vídeo: sets de YouTube */
    var yt = rb.querySelector('.rb-video__yt'), hero = rb.querySelector('.rb-video .dj__hero'), back = rb.querySelector('.rb-video__back');
    Array.prototype.forEach.call(rb.querySelectorAll('.rb-live'), function (b) {
      b.addEventListener('click', function () {
        if (html.classList.contains('is-playing')) { var pp = document.querySelector('.pl-play'); if (pp) pp.click(); }
        yt.innerHTML = '<iframe title="Candadismo live set" src="https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?start=' + b.dataset.start + '&autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        yt.hidden = false; hero.hidden = true; back.hidden = false;
        rb.querySelector('.rb-video').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    back.addEventListener('click', function () { yt.innerHTML = ''; yt.hidden = true; hero.hidden = false; back.hidden = true; });

    /* plato de fotos: girar el borde (o tocarlo) hace girar la foto y pasa a la siguiente / anterior */
    var jog = rb.querySelector('.rb-jogview'), sbox = hero && hero.querySelector('[data-slides]');
    if (jog && sbox) {
      var rot = 0, jd = null, spinning = false;
      var placeJog = function () { jog.style.top = (hero.offsetTop + hero.offsetHeight / 2) + 'px'; jog.style.left = (hero.offsetLeft + hero.offsetWidth / 2) + 'px'; };
      placeJog(); if ('ResizeObserver' in window) new ResizeObserver(placeJog).observe(hero); else window.addEventListener('resize', placeJog);
      var setRot = function (a) { rot = a; hero.style.setProperty('--rot', a + 'deg'); jog.style.setProperty('--rot', a + 'deg'); };
      var angAt = function (e) { var r = hero.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
      var goSlide = function (dir) {
        if (dir > 0) { nextSlide && nextSlide(); return; }
        var items = sbox.children, n = items.length, i = 0;
        for (var k = 0; k < n; k++) if (items[k].classList.contains('is-active')) i = k;
        var dots = hero.querySelectorAll('.slides__dots button'); if (dots[(i - 1 + n) % n]) dots[(i - 1 + n) % n].click();
      };
      var spin = function (dir) {
        spinning = true; var from = rot, to = dir * 360, t0 = performance.now(), D = 650, swapped = false;
        (function step(now) {
          var t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
          setRot(from + (to - from) * e);
          if (!swapped && t > .35) { swapped = true; goSlide(dir); }
          if (t < 1) requestAnimationFrame(step); else { setRot(0); spinning = false; }
        })(t0);
      };
      /* tocar la foto (el centro del plato) también la cambia girando */
      var nextSlide = sbox.onclick;
      sbox.onclick = function () { if (!spinning) spin(1); };
      jog.addEventListener('pointerdown', function (e) {
        if (spinning) return;
        jd = { a: angAt(e), last: angAt(e), total: 0 };
        try { jog.setPointerCapture(e.pointerId); } catch (x) {}
        jog.classList.add('is-grab'); e.preventDefault();
      });
      jog.addEventListener('pointermove', function (e) {
        if (!jd) return;
        var a = angAt(e), d = a - jd.last; if (d > 180) d -= 360; if (d < -180) d += 360;
        var now = performance.now(), dtm = Math.max(1, now - (jd.t || now - 16));
        jd.speed = d / dtm; jd.t = now;
        jd.last = a; jd.total += d; setRot(jd.total);
      });
      var endJog = function () {
        if (!jd) return; var tot = jd.total, fast = jd.speed || 0; jd = null; jog.classList.remove('is-grab');
        var P = window.CandPlayer, live = html.classList.contains('is-playing') && P && P.duration();
        if (Math.abs(tot) < 6) { spin(1); return; }
        /* spinback: soltar el plato girando hacia atrás con impulso */
        if (tot < -25 && fast < -0.2) { spinBack(fast); if (live) P.seekMs(P.position() + tot / 360 * 3000 - 6000); return; }
        if (!live) { spin(tot > 0 ? 1 : -1); return; }
        /* con música: el plato mueve el tema (1 vuelta = 3 s) */
        P.seekMs(P.position() + tot / 360 * 3000); setRot(0);
      };
      /* sonido de spinback sintetizado (Web Audio): barrido hacia abajo con "giros" y ruido de cinta */
      var actx = null;
      var spinSound = function (dur, turns) {
        try {
          actx = actx || new (window.AudioContext || window.webkitAudioContext)();
          if (actx.state === 'suspended') actx.resume();
          var t = actx.currentTime, out = actx.createGain(); out.connect(actx.destination);
          out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.03);
          out.gain.setValueAtTime(0.5, t + dur * 0.55); out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          /* "giros": modulación de volumen al ritmo de las vueltas, cada vez más lenta */
          var trem = actx.createGain(); trem.connect(out);
          var lfo = actx.createOscillator(), lfoG = actx.createGain(); lfo.type = 'sine';
          lfo.frequency.setValueAtTime(turns / dur * 2.2, t); lfo.frequency.exponentialRampToValueAtTime(1.2, t + dur);
          lfoG.gain.value = 0.45; trem.gain.value = 0.55; lfo.connect(lfoG); lfoG.connect(trem.gain);
          /* tono que cae (como un vinilo frenando hacia atrás) */
          var osc = actx.createOscillator(), og = actx.createGain(); osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(620, t); osc.frequency.exponentialRampToValueAtTime(38, t + dur);
          var lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(180, t + dur);
          og.gain.value = 0.35; osc.connect(lp); lp.connect(og); og.connect(trem);
          /* ruido de cinta filtrado que también baja */
          var len = Math.floor(actx.sampleRate * dur), buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
          for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
          var nz = actx.createBufferSource(); nz.buffer = buf;
          var bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4;
          bp.frequency.setValueAtTime(3200, t); bp.frequency.exponentialRampToValueAtTime(220, t + dur);
          var ng = actx.createGain(); ng.gain.value = 0.55; nz.connect(bp); bp.connect(ng); ng.connect(trem);
          lfo.start(t); osc.start(t); nz.start(t); lfo.stop(t + dur); osc.stop(t + dur); nz.stop(t + dur);
        } catch (e) {}
      };
      var spinBack = function (v) {
        var turns = Math.min(5, Math.max(2.5, Math.abs(v || 1) * 3));
        spinning = true; jog.classList.add('is-spinback'); hero.classList.add('is-spinback');
        var from = rot, to = rot - 360 * turns, t0 = performance.now(), D = 900 + turns * 120, swapped = false;
        var P = window.CandPlayer, live = html.classList.contains('is-playing') && P;
        spinSound(D / 1000, turns);
        if (live && P.setVolume) { P.setVolume(0); setTimeout(function () { P.setVolume(100); }, D - 120); }
        (function step(now) {
          var t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 2);
          setRot(from + (to - from) * e);
          if (!swapped && t > .5) { swapped = true; goSlide(-1); }
          if (t < 1) requestAnimationFrame(step); else { setRot(0); spinning = false; jog.classList.remove('is-spinback'); hero.classList.remove('is-spinback'); }
        })(t0);
      };
      jog.addEventListener('pointerup', endJog);
      jog.addEventListener('pointercancel', function () { jd = null; jog.classList.remove('is-grab'); setRot(0); });
    }

    /* transporte del deck 2 -> reproductor de arriba */
    var tap = function (sel, target) { Array.prototype.forEach.call(rb.querySelectorAll(sel), function (b) { b.addEventListener('click', function () { var t = document.querySelector(target); if (t) t.click(); }); }); };
    tap('.rb-btn--play', '.pl-play'); tap('.rb-btn--prev', '.pl-prev'); tap('.rb-btn--next', '.pl-next');
    /* CUE: vuelve al principio del tema que está puesto */
    Array.prototype.forEach.call(rb.querySelectorAll('.rb-btn--cue'), function (b) {
      b.addEventListener('click', function () { var P = window.CandPlayer; if (P && P.seekMs) P.seekMs(0); });
    });
    var playBtns = rb.querySelectorAll('.rb-btn--play'), wasPlaying = null;
    rb.querySelector('.rb-wave__press').addEventListener('click', function () { var b = document.querySelector('.pl-play'); if (b) b.click(); });

    /* forma de onda grande: una sola onda (la del tema que suena) que corre con la música */
    var cv = rb.querySelector('.rb-wave__cv'), ctx = cv.getContext('2d'), wave = rb.querySelector('.rb-wave');
    var W = 0, H = 0, dpr = 1, PX = 2, SPEED = 90;           /* 90 px por segundo, como el zoom de rekordbox */
    var seed = fnv('—'), curTitle = '', pos = 0, lastSec = -1;
    function fnv(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
    function hh(a, b) { var h = Math.imul(a ^ Math.imul(b + 1, 374761393), 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
    function smooth(sd, f) { var i = Math.floor(f), t = f - i; t = t * t * (3 - 2 * t); return hh(sd, i) * (1 - t) + hh(sd, i + 1) * t; }
    function col(k) { /* graves, medios, agudos para la columna k (onda infinita y siempre igual para el mismo tema) */
      var sec = Math.floor(k / 128), e = .4 + .6 * hh(seed, sec * 7 + 3);
      if (hh(seed, sec * 7 + 5) < .2) e *= .35;              /* breaks */
      if (k < 48) e *= k / 48;                               /* entrada */
      var beat = (k % 8 < 2) ? 1 : .62;
      return [Math.min(1, e * beat * (.55 + .45 * smooth(seed, k / 2.5))),
              Math.min(1, e * (.3 + .55 * smooth(seed + 11, k / 1.7))),
              Math.min(1, e * (.12 + .45 * smooth(seed + 23, k / 1.3)))];
    }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    function draw() {
      if (!W) return;
      ctx.fillStyle = '#0b0b0c'; ctx.fillRect(0, 0, W, H);
      var cx = Math.round(W * .5), mid = H / 2, idle = !curTitle;
      var k0 = Math.floor(pos / PX), off = pos - k0 * PX;
      for (var x = -off; x < W; x += PX) {
        var k = k0 + Math.round((x + off - cx) / PX);
        if (k < 0) continue;
        var c = col(k), l = c[0] * H * .47, m = c[1] * H * .33, sh = c[2] * H * .19;
        ctx.globalAlpha = idle ? .4 : (x < cx ? .5 : 1);
        ctx.fillStyle = '#1f5cff'; ctx.fillRect(x, mid - l, PX - .4, l * 2);
        ctx.fillStyle = '#ff9e1b'; ctx.fillRect(x, mid - m, PX - .4, m * 2);
        ctx.fillStyle = '#f2f4f7'; ctx.fillRect(x, mid - sh, PX - .4, sh * 2);
        if (k % 32 === 0) { ctx.globalAlpha = .6; ctx.fillStyle = k % 128 === 0 ? '#e8343a' : '#ffffff'; ctx.fillRect(x, 0, 1, k % 128 === 0 ? 7 : 4); ctx.fillRect(x, H - (k % 128 === 0 ? 7 : 4), 1, 7); }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#e8343a'; ctx.fillRect(cx - 1, 0, 2, H);
      ctx.fillStyle = '#ffa31a'; ctx.beginPath(); ctx.moveTo(cx - 6, 0); ctx.lineTo(cx + 6, 0); ctx.lineTo(cx, 8); ctx.fill();
    }
    /* marcas de comentarios */
    var cueLayer = document.createElement('div'); cueLayer.className = 'rb-wave__cues'; wave.appendChild(cueLayer);
    var cues = [];
    function buildCues(list) {
      cueLayer.innerHTML = ''; cues = [];
      list.forEach(function (c) {
        var p = String(c[0]).split(':').map(Number), sec = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
        var el = document.createElement('span'); el.className = 'rb-cue';
        el.innerHTML = '<i>' + (c[1] || '?').charAt(0).toUpperCase() + '</i><span class="rb-cue__tip"><b>' + c[1] + '</b> <em>' + c[0] + '</em><br>' + c[2] + '</span>';
        cueLayer.appendChild(el); cues.push({ el: el, x: sec * SPEED });
      });
    }
    function placeCues() {
      var cx = Math.round(W * .5);
      for (var i = 0; i < cues.length; i++) {
        var x = cx + cues[i].x - pos, c = cues[i].el;
        if (x < -20 || x > W + 20) { c.style.display = 'none'; continue; }
        c.style.display = ''; c.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
        c.classList.toggle('is-past', x < cx);
      }
    }
    size();
    var ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null;
    if (ro) ro.observe(cv); else window.addEventListener('resize', size);
    /* la onda se arrastra para moverte por el tema; un toque sin arrastrar = play / pausa */
    var scrub = null;
    wave.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.rb-wave__press')) return;
      scrub = { x: e.clientX, p: pos, moved: false };
      try { wave.setPointerCapture(e.pointerId); } catch (x) {}
    });
    wave.addEventListener('pointermove', function (e) {
      if (!scrub) return;
      var dx = e.clientX - scrub.x;
      if (!scrub.moved && Math.abs(dx) < 4) return;
      if (!scrub.moved) { scrub.moved = true; wave.classList.add('is-scrubbing'); if (window.CandPlayer) CandPlayer.setScrubbing(true); }
      pos = Math.max(0, scrub.p - dx); dirty = true;
      var P = window.CandPlayer, d = P && P.duration();
      if (d) P.preview(Math.min(1, pos / SPEED * 1000 / d));
    });
    function endScrub(e) {
      if (!scrub) return;
      var moved = scrub.moved; scrub = null; wave.classList.remove('is-scrubbing');
      var P = window.CandPlayer;
      if (!moved) { var b = document.querySelector('.pl-play'); if (b) b.click(); return; }
      if (P) { P.setScrubbing(false); var d = P.duration(); if (d) { P.seekFrac(Math.min(1, pos / SPEED * 1000 / d)); lastSec = Math.floor(pos / SPEED); } }
    }
    wave.addEventListener('pointerup', endScrub);
    wave.addEventListener('pointercancel', function () { scrub = null; wave.classList.remove('is-scrubbing'); if (window.CandPlayer) CandPlayer.setScrubbing(false); });

    /* sincronía con el reproductor */
    var npTitles = rb.querySelectorAll('.rb-np-title'), npTimes = rb.querySelectorAll('.rb-np-time'),
        last = performance.now(), dirty = true;
    function secs(txt) { var p = (txt || '').split(':').map(Number); if (p.some(isNaN)) return 0; return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + (p[1] || 0); }
    function frame(now) {
      if (!rb.isConnected) { if (ro) ro.disconnect(); return; }
      var dt = Math.min((now - last) / 1000, .05); last = now;
      var pt = document.querySelector('.pl-title'), pm = document.querySelector('.pl-time'), pf = document.querySelector('.pl-fill');
      var t = pt ? pt.textContent.trim() : '';
      if (t && t !== curTitle && !/no disponible|unavailable/i.test(t)) {
        curTitle = t; seed = fnv(t); pos = 0; lastSec = -1; dirty = true; buildCues(commentsFor(t));
        Array.prototype.forEach.call(npTitles, function (e) { e.textContent = t; });
      }
      var playing = html.classList.contains('is-playing');
      rb.classList.toggle('is-live', playing);
      if (playing !== wasPlaying) { wasPlaying = playing; Array.prototype.forEach.call(playBtns, function (b) { b.textContent = playing ? '❚❚' : '▶'; }); }
      if (pm) {
        Array.prototype.forEach.call(npTimes, function (e) { e.textContent = pm.textContent; });
        var sNow = secs(pm.textContent);
        if (sNow !== lastSec && !scrub) {                                /* el reproductor avisa cada segundo: corrige sin saltos */
          var want = sNow * SPEED;
          if (Math.abs(want - pos) > SPEED * 2.5) pos = want;   /* tema nuevo o salto en la barra */
          lastSec = sNow; dirty = true;
        }
      }
      if (playing && !scrub) { pos += SPEED * dt; dirty = true; }
      if (dirty) { draw(); placeCues(); dirty = false; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  };
})();
