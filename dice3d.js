/* Candadismo — dados de plata en 3D (three.js) para la portada.
   La física y los gestos siguen en main.js (initDice): aquí solo se dibujan los dados
   en 3D encima de los <span class="die"> invisibles, que siguen siendo los que se tocan. */
import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const FACE_VALUES = [3, 4, 1, 6, 2, 5]; // +x, -x, +y, -y, +z, -z (caras opuestas suman 7)
const A = 0.25, B = 0.5, C = 0.75;
const PIPS = {
  1: [[B, B]],
  2: [[A, A], [C, C]],
  3: [[A, A], [B, B], [C, C]],
  4: [[A, A], [C, A], [A, C], [C, C]],
  5: [[A, A], [C, A], [B, B], [A, C], [C, C]],
  6: [[A, .24], [C, .24], [A, B], [C, B], [A, .76], [C, .76]]
};

function loadImage(src) {
  return new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = ko; im.src = src; });
}

function rand(seed) { // pseudoaleatorio estable por cara
  let s = seed * 9301 + 49297;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

function faceTextures(metal, value, seed) {
  const N = 512, r = rand(seed);
  const map = document.createElement('canvas'); map.width = map.height = N;
  const g = map.getContext('2d');
  // plata gastada: recorte del metal de la web, aclarado
  const sx = r() * (metal.width - 560), sy = r() * (metal.height - 560);
  g.drawImage(metal, sx, sy, 560, 560, 0, 0, N, N);
  g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(196,190,182,.5)'; g.fillRect(0, 0, N, N);
  g.globalCompositeOperation = 'source-over';
  // arañazos finos
  g.strokeStyle = 'rgba(70,72,76,.18)'; g.lineWidth = 1;
  for (let k = 0; k < 26; k++) {
    const x = r() * N, y = r() * N, a = r() * Math.PI, l = 20 + r() * 90;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const bump = document.createElement('canvas'); bump.width = bump.height = N;
  const b = bump.getContext('2d');
  b.fillStyle = '#808080'; b.fillRect(0, 0, N, N);
  b.globalAlpha = .18; b.drawImage(metal, sx, sy, 560, 560, 0, 0, N, N); b.globalAlpha = 1;
  const R = value === 1 ? 74 : 56;
  for (const [u, v] of PIPS[value]) {
    const x = u * N, y = v * N;
    // hueco oscuro con pátina
    let gr = g.createRadialGradient(x - R * .15, y - R * .15, R * .1, x, y, R);
    gr.addColorStop(0, '#1c2221'); gr.addColorStop(.7, '#2c3432'); gr.addColorStop(.92, '#4a504f'); gr.addColorStop(1, 'rgba(90,94,96,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.fill();
    // borde interior iluminado (abajo a la derecha)
    g.strokeStyle = 'rgba(235,238,240,.55)'; g.lineWidth = 3;
    g.beginPath(); g.arc(x, y, R * .86, Math.PI * .05, Math.PI * .7); g.stroke();
    // profundidad para el relieve
    const bg = b.createRadialGradient(x, y, 0, x, y, R * 1.02);
    bg.addColorStop(0, '#000'); bg.addColorStop(.8, '#262626'); bg.addColorStop(1, '#808080');
    b.fillStyle = bg; b.beginPath(); b.arc(x, y, R * 1.02, 0, Math.PI * 2); b.fill();
  }
  const tm = new THREE.CanvasTexture(map); tm.colorSpace = THREE.SRGBColorSpace; tm.anisotropy = 4;
  const tb = new THREE.CanvasTexture(bump);
  return { tm, tb };
}

function cubeRotations() { // las 24 orientaciones del cubo
  const out = [], e = new THREE.Euler(), q = new THREE.Quaternion();
  const H = Math.PI / 2;
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    e.set(x * H, y * H, z * H); q.setFromEuler(e);
    if (!out.some(o => Math.abs(o.dot(q)) > .999)) out.push(q.clone());
  }
  return out;
}

export async function mount(layer, dice) {
  const canvas = document.createElement('canvas');
  canvas.className = 'dice-gl';
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  // estudio: fondo oscuro con focos blancos, para que la plata tenga reflejos con contraste
  const studio = new THREE.Scene(); studio.background = new THREE.Color(0x9a9da2);
  const lightBox = (w, h, x, y, z, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
  };
  lightBox(12, 9, 0, 1.5, 9, 1.35); lightBox(9, 4, 0, 8, 1, 3.2); lightBox(4, 7, -8, 2, 2, 2.2); lightBox(3, 6, 8, 0, 1, .9); lightBox(10, 3, 0, -7, 3, .35);
  const room = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.environment = pmrem.fromScene(studio, .02).texture;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-1, 1.4, 1.2); scene.add(key);
  const rim = new THREE.DirectionalLight(0xdfe6ee, .6); rim.position.set(1.2, -.2, .6); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, .25));

  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  camera.position.z = 1000;

  let metal;
  try { metal = await loadImage('assets/img/metal.jpg'); } catch (e) { return; }
  if (!layer.isConnected) { renderer.dispose(); return; }

  const geo = new RoundedBoxGeometry(1, 1, 1, 7, .26);
  const mats = FACE_VALUES.map((v, i) => {
    const { tm, tb } = faceTextures(metal, v, i + 3);
    return new THREE.MeshStandardMaterial({ map: tm, bumpMap: tb, bumpScale: 2.6, metalness: 1, roughness: .27, envMapIntensity: 1.25 });
  });

  // sombra de contacto
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const sg = sh.getContext('2d'), grd = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(0,0,0,.55)'); grd.addColorStop(.55, 'rgba(0,0,0,.22)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = grd; sg.fillRect(0, 0, 128, 128);
  const shTex = new THREE.CanvasTexture(sh);

  const ROT = cubeRotations();
  const tilts = [[.5, -.62], [.46, .7], [.52, -.78]].map(([x, y]) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, 0)));

  const items = dice.map((d, i) => {
    const mesh = new THREE.Mesh(geo, mats);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
    shadow.position.z = -900;
    scene.add(shadow); scene.add(mesh);
    const tilt = tilts[i % tilts.length];
    const q = tilt.clone().multiply(ROT[(i * 7 + 3) % ROT.length]);
    mesh.quaternion.copy(q);
    return { d, mesh, shadow, tilt, w: new THREE.Vector3(), target: null, px: null, py: null, mode: null };
  });

  layer.insertBefore(canvas, layer.firstChild);
  layer.classList.add('is-3d');

  let W = 0, H = 0;
  function resize() {
    W = layer.clientWidth; H = layer.clientHeight;
    renderer.setSize(W, H, false);
    camera.left = 0; camera.right = W; camera.top = 0; camera.bottom = -H; camera.updateProjectionMatrix();
    dirty = true;
  }
  let dirty = true;
  resize();
  window.addEventListener('resize', resize);

  const dq = new THREE.Quaternion(), axis = new THREE.Vector3(), tmp = new THREE.Quaternion();
  let last = performance.now();

  function frame(now) {
    if (!layer.isConnected) {
      window.removeEventListener('resize', resize);
      geo.dispose(); mats.forEach(m => { m.map.dispose(); m.bumpMap.dispose(); m.dispose(); });
      renderer.dispose(); pmrem.dispose();
      return;
    }
    const dt = Math.min((now - last) / 1000, .033); last = now;
    let active = dirty; dirty = false;
    for (const it of items) {
      const st = it.d._s; if (!st) continue;
      const sz = it.d.offsetWidth, edge = sz * .64, half = edge / 2;
      const cx = st.x + sz / 2, cy = st.y + sz / 2;
      const floorTop = H - sz - (W < 861 ? 74 : 4);
      const vx = it.px == null ? 0 : (cx - it.px) / Math.max(dt, .001);
      const vy = it.py == null ? 0 : (cy - it.py) / Math.max(dt, .001);
      const moved = it.px == null || Math.abs(cx - it.px) > .01 || Math.abs(cy - it.py) > .01;
      it.px = cx; it.py = cy;

      if (it.mode !== st.mode) {
        // al soltar o al agitar: vuelta en el aire
        if (st.mode === 'fall') {
          const k = 1 / Math.max(half, 1);
          it.w.set((st.vy || vy) * k * .6 + (Math.random() - .5) * 14, (Math.random() - .5) * 16, -(st.vx || vx) * k * .6 + (Math.random() - .5) * 10);
        }
        if (st.mode === 'rest') it.target = null;
        it.mode = st.mode;
      }

      if (st.mode === 'fall' || st.mode === 'held') {
        const onFloor = st.y >= floorTop - 1;
        if (st.mode === 'held') {
          const k = .35 / Math.max(half, 1);
          it.w.lerp(new THREE.Vector3(vy * k, 0, -vx * k), Math.min(1, dt * 10));
        } else if (onFloor) {
          // rodando por el suelo
          it.w.x *= Math.exp(-dt * 9); it.w.y *= Math.exp(-dt * 9);
          it.w.z += (-vx / Math.max(half, 1) - it.w.z) * Math.min(1, dt * 14);
        } else {
          it.w.multiplyScalar(Math.exp(-dt * .4));
        }
        const ang = it.w.length() * dt;
        if (ang > 1e-5) {
          axis.copy(it.w).normalize(); dq.setFromAxisAngle(axis, ang);
          it.mesh.quaternion.premultiply(dq);
        }
        active = true;
      } else {
        // en reposo: cae sobre la cara más cercana, con la inclinación que deja ver tres caras
        if (!it.target) {
          let best = null, bd = -1;
          for (const o of ROT) {
            tmp.copy(it.tilt).multiply(o);
            const dd = Math.abs(tmp.dot(it.mesh.quaternion));
            if (dd > bd) { bd = dd; best = tmp.clone(); }
          }
          it.target = best; it.w.set(0, 0, 0);
        }
        const q = it.mesh.quaternion;
        if (q.angleTo(it.target) > .001) { q.slerp(it.target, 1 - Math.exp(-dt * 9)); active = true; }
      }
      if (moved) active = true;

      it.mesh.position.set(cx, -cy, 0);
      it.mesh.scale.setScalar(edge);
      const h = Math.max(0, floorTop - st.y);
      const f = Math.max(.25, 1 - h / 420);
      it.shadow.position.set(cx, -(floorTop + sz * .5 + edge * .62), -900);
      it.shadow.scale.set(edge * 1.9 * f, edge * .5 * f, 1);
      it.shadow.material.opacity = .9 * f;
    }
    if (active) renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
