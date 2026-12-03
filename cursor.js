/* Candadismo — estela de notas musicales plateadas detrás del cursor (solo ratón, no en móvil). */
(function () {
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var HEAD = function (cx, cy) {
    // cabeza de nota: elipse inclinada (rx 5.3, ry 3.8, -20°)
    var x = cx - 4.98, y = cy + 1.81;
    return 'M' + x + ' ' + y + 'a5.3 3.8 -20 1 0 9.96 -3.62a5.3 3.8 -20 1 0 -9.96 3.62z';
  };
  var SHAPES = [
    // corchea
    HEAD(8, 20) + 'M11.9 19V3h1.6v16zM13.5 3c.5 3.2 2.8 4.6 4.6 6.4 1.6 1.7 2 4.3 1 6.8.4-2.4-.6-4.3-2.3-5.5-1.1-.8-2.2-1.2-3.3-1.4z',
    // negra
    HEAD(8, 20) + 'M11.9 19V3h1.6v16z',
    // dos corcheas unidas
    HEAD(6, 21) + 'M9.9 20V5.5h1.6V20z' + HEAD(18, 18) + 'M21.9 17V2.5h1.6V17zM9.9 5.5L23.5 2.5V6L9.9 9z',
    HEAD(6, 21) + 'M9.9 20V5.5h1.6V20z' + HEAD(18, 18) + 'M21.9 17V2.5h1.6V17zM9.9 5.5L23.5 2.5V6L9.9 9z',
    // destello
    'M13 1l2.2 9.8L25 13l-9.8 2.2L13 25l-2.2-9.8L1 13l9.8-2.2z'
  ];

  var layer = document.createElement('div');
  layer.className = 'note-trail';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<svg width="0" height="0" style="position:absolute"><defs>' +
    '<linearGradient id="noteSilver" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9fa4ab"/>' +
    '<stop offset=".55" stop-color="#eef0f2"/><stop offset="1" stop-color="#50555c"/>' +
    '</linearGradient></defs></svg>';
  document.body.appendChild(layer);

  var lastX = -999, lastY = -999, lastT = 0, live = 0;
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY, now = performance.now();
    if (dx * dx + dy * dy < 400 || now - lastT < 50 || live > 30) return;
    lastX = e.clientX; lastY = e.clientY; lastT = now;
    spawn(e.clientX, e.clientY);
  }, { passive: true });

  function spawn(x, y) {
    var el = document.createElement('span');
    var size = 17 + Math.random() * 12;
    el.className = 'note';
    el.style.left = (x + 6) + 'px';
    el.style.top = (y + 6) + 'px';
    el.style.width = el.style.height = size + 'px';
    el.style.setProperty('--r', (Math.random() * 40 - 20).toFixed(1) + 'deg');
    el.style.setProperty('--dx', (Math.random() * 36 - 18).toFixed(1) + 'px');
    el.innerHTML = '<svg viewBox="0 0 26 26"><path fill="url(#noteSilver)" d="' +
      SHAPES[Math.floor(Math.random() * SHAPES.length)] + '"/></svg>';
    layer.appendChild(el);
    live++;
    el.addEventListener('animationend', function () { el.remove(); live--; });
  }
})();
