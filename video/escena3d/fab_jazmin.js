// Escena generada con armar_fab.sh. No editar a mano: se edita partes_fab/jazmin.js
// Motor «pieza por pieza»: estudio color crema, sombreado toon con contorno negro, títulos grandes arriba.
// Todo es función pura del tiempo: window.renderAt(t) arma el cuadro desde cero.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const timeline = await (await fetch(Q.get('tl'))).json();
const anton = new FontFace('Anton', 'url(/escena3d/fuentes/anton.ttf)');
await anton.load(); document.fonts.add(anton);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
document.body.appendChild(renderer.domElement);
const out2d = document.createElement('canvas'); out2d.width = W; out2d.height = H;
const ctx = out2d.getContext('2d');

const scene = new THREE.Scene();
const CREMA = 0xf2ecdf;
scene.background = new THREE.Color(0xf4efe4);
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 500);

// ------------------------------------------------------------------ utilidades de tiempo
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const easeIO = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const easeIn = x => { x = clamp(x); return x * x * x; };
const spring = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
const lerp = (a, b, p) => a + (b - a) * p;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, p) => a.clone().lerp(b, p);
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const C = (cue, k, def) => (cue[k] ?? def);   // tiempo de una palabra clave (relativo al bloque)

// ------------------------------------------------------------------ luces
scene.add(new THREE.HemisphereLight(0xffffff, 0xd9cfbd, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(-5, 11, 8); scene.add(key);
const fill = new THREE.DirectionalLight(0xfff3e0, 0.6); fill.position.set(6, 4, -3); scene.add(fill);

// ------------------------------------------------------------------ materiales toon
const gradientMap = (() => { const d = new Uint8Array([78, 168, 255]); const tx = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); tx.minFilter = tx.magFilter = THREE.NearestFilter; tx.needsUpdate = true; return tx; })();
const COL = { LIMA: 0xc8f03c, AZUL: 0x2f5fd0, ROJO: 0xe0342a, NEGRO: 0x222222, BLANCO: 0xffffff, MADERA: 0xd9a66a, ACERO: 0xb9c3cc,
  ORO: 0xe2b24c, MORADO: 0x8e5bd8, ROSA: 0xf28cb8, AMBAR: 0xe9a23b, NARANJA: 0xff8a2a, GRIS: 0x8d8d8d, CREMA: 0xefe6d2, AGUA: 0x8fd3f0, VERDE: 0x5cc46a };
// ---- texturas dibujadas (canvas): madera, metal cepillado, pintura desgastada, hule, piso, pared
function canvasTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t;
}
const TEX = {};
TEX.madera = canvasTex(512, 512, (x, w, h) => {
  const r = rng(5); x.fillStyle = '#d9a66a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const y0 = r() * h, a = 4 + r() * 10, f = 0.004 + r() * 0.01, ph = r() * 6;
    x.strokeStyle = r() < 0.5 ? 'rgba(150,95,45,0.55)' : 'rgba(120,70,30,0.35)'; x.lineWidth = 1 + r() * 3; x.beginPath();
    for (let X = 0; X <= w; X += 8) { const Y = y0 + Math.sin(X * f + ph) * a + Math.sin(X * f * 3.1) * a * 0.3; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
  for (let i = 0; i < 4; i++) { const cx = r() * w, cy = r() * h; x.strokeStyle = 'rgba(110,60,25,0.6)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, 18 + r() * 10, 7 + r() * 4, 0, 0, 7); x.stroke(); x.fillStyle = 'rgba(110,60,25,0.5)'; x.beginPath(); x.ellipse(cx, cy, 6, 3, 0, 0, 7); x.fill(); }
});
TEX.metal = canvasTex(512, 512, (x, w, h) => {
  const r = rng(8); x.fillStyle = '#c3ccd4'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(90,100,110,0.18)'; x.lineWidth = r() * 2; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (r() - 0.5) * 6); x.stroke(); }
});
TEX.oro = canvasTex(512, 512, (x, w, h) => {
  const r = rng(9); x.fillStyle = '#e2b24c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,240,190,0.4)' : 'rgba(150,100,20,0.2)'; x.lineWidth = r() * 2.5; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let X = 0; X < w; X += 16) { x.strokeStyle = 'rgba(120,80,10,0.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); }   // moleteado
});
TEX.azul = canvasTex(512, 512, (x, w, h) => {   // pintura azul con raspones
  const r = rng(12); x.fillStyle = '#2f5fd0'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(20,40,120,${0.05 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); }
  for (let i = 0; i < 9; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = 'rgba(235,240,255,0.7)'; x.beginPath();
    for (let k = 0; k < 9; k++) { const a = k / 9 * 7, rr = 3 + r() * 9; k ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.fill(); }
  for (let i = 0; i < 10; i++) { x.strokeStyle = 'rgba(230,235,255,0.45)'; x.lineWidth = 1.5; const sx = r() * w, sy = r() * h; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + (r() - 0.5) * 60, sy + (r() - 0.5) * 20); x.stroke(); }
});
TEX.hule = canvasTex(256, 256, (x, w, h) => {
  const r = rng(14); x.fillStyle = '#e0342a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,0,0'},${0.06 + r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); }
});
TEX.lima = canvasTex(256, 256, (x, w, h) => {
  const r = rng(15); x.fillStyle = '#c8f03c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(60,90,0,${0.05 + r() * 0.08})`; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2, 0, 7); x.fill(); }
});
TEX.piso = canvasTex(1024, 1024, (x, w, h) => {   // losetas con juntas y manchas
  const r = rng(21); x.fillStyle = '#ebe3d1'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.06})`; x.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  x.strokeStyle = 'rgba(150,130,100,0.35)'; x.lineWidth = 4;
  for (let k = 0; k <= 4; k++) { x.beginPath(); x.moveTo(k * w / 4, 0); x.lineTo(k * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, k * h / 4); x.lineTo(w, k * h / 4); x.stroke(); }
  for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(140,120,90,0.08)'; x.beginPath(); x.ellipse(r() * w, r() * h, 30 + r() * 60, 20 + r() * 40, r() * 3, 0, 7); x.fill(); }
}, [50, 50]);
TEX.pared = canvasTex(2048, 1024, (x, w, h) => {   // pared de taller: aplanado, tablero perforado con herramientas y franja azul
  const r = rng(31); x.fillStyle = '#f4efe4'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2, 2); }
  const peg = (px, py, pw, ph) => {
    x.fillStyle = '#efe2c6'; x.strokeStyle = '#2a2a2a'; x.lineWidth = 5; x.beginPath(); x.roundRect(px, py, pw, ph, 10); x.fill(); x.stroke();
    x.fillStyle = 'rgba(120,95,60,0.45)'; for (let X = px + 24; X < px + pw - 10; X += 28) for (let Y = py + 24; Y < py + ph - 10; Y += 28) { x.beginPath(); x.arc(X, Y, 4, 0, 7); x.fill(); }
    // herramientas (siluetas con contorno)
    x.lineWidth = 5; x.strokeStyle = '#2a2a2a';
    x.fillStyle = '#9aa6b2'; x.beginPath(); x.roundRect(px + 60, py + 60, 26, 210, 10); x.fill(); x.stroke(); x.beginPath(); x.arc(px + 73, py + 60, 34, 0, 7); x.fill(); x.stroke();   // llave
    x.fillStyle = '#e0342a'; x.beginPath(); x.roundRect(px + 150, py + 60, 40, 110, 12); x.fill(); x.stroke(); x.fillStyle = '#9aa6b2'; x.beginPath(); x.roundRect(px + 162, py + 170, 16, 120, 4); x.fill(); x.stroke();   // desarmador
    x.fillStyle = '#c8f03c'; x.beginPath(); x.roundRect(px + 240, py + 70, 120, 70, 14); x.fill(); x.stroke(); x.fillStyle = '#2a2a2a'; x.fillRect(px + 280, py + 140, 40, 120);   // martillo
  };
  peg(380, 380, 420, 380);
  x.fillStyle = '#9cc7e8'; x.fillRect(0, h - 120, w, 120);
  x.fillStyle = '#2a2a2a'; x.fillRect(0, h - 124, w, 8); x.fillRect(0, h - 6, w, 6);
});
TEX.pared.repeat.set(10, 1); TEX.pared.wrapT = THREE.ClampToEdgeWrapping;
const AUTOTEX = { [COL.MADERA]: 'madera', [COL.ACERO]: 'metal', [COL.ORO]: 'oro', [COL.AZUL]: 'azul', [COL.ROJO]: 'hule', [COL.LIMA]: 'lima' };

// ---- sombreado de cómic con achurado (rayitas en las sombras, cruzadas en lo más oscuro) y grano
function hatch(m, dens = 13) {
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 _wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        _wp = instanceMatrix * _wp;
      #endif
      vWP = (modelMatrix * _wp).xyz;`);
    sh.fragmentShader = 'varying vec3 vWP;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float _lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
      float _base = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) + 1e-3;
      float _sh = _lum / _base;
      float _h1 = abs(fract(dot(vWP, vec3(1.0, 0.62, 0.35)) * ${dens.toFixed(1)}) - 0.5);
      float _h2 = abs(fract(dot(vWP, vec3(-0.58, 1.0, 0.42)) * ${dens.toFixed(1)}) - 0.5);
      outgoingLight *= 1.0 - 0.26 * (1.0 - smoothstep(0.07, 0.14, _h1)) * (1.0 - smoothstep(0.62, 0.82, _sh));
      outgoingLight *= 1.0 - 0.22 * (1.0 - smoothstep(0.07, 0.14, _h2)) * (1.0 - smoothstep(0.38, 0.55, _sh));
      float _n = fract(sin(dot(floor(vWP * 60.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      outgoingLight *= 0.975 + 0.05 * _n;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'hatch' + dens;
  return m;
}
const _mats = new Map();
function toon(color, o = {}) {
  const k = color + JSON.stringify(Object.keys(o).map(k => [k, o[k] && o[k].uuid ? o[k].uuid : o[k]]));
  if (_mats.has(k)) return _mats.get(k);
  const { noLine, plain, ...rest } = o;
  const auto = !rest.map && !plain && AUTOTEX[color];
  const m = new THREE.MeshToonMaterial({ color: auto ? 0xffffff : color, gradientMap, ...(auto ? { map: TEX[auto] } : {}), ...rest });
  if (noLine) m.userData.outlineParameters = { visible: false };
  if (!plain) hatch(m);
  _mats.set(k, m); return m;
}
function glassMat(color = 0xe2f4ff, opacity = 0.3) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap, transparent: true, opacity, depthWrite: false, side: THREE.FrontSide });
  m.userData.outlineParameters = { visible: false };   // el contorno del vidrio se dibuja con glassFrame / glassRings
  return m;
}
const flat = (color, o = {}) => { const m = new THREE.MeshBasicMaterial({ color, ...o }); m.userData.outlineParameters = { visible: false }; return m; };

// ------------------------------------------------------------------ registro de objetos (todo se oculta y se reinicia en cada cuadro)
const ALL = [];
function reg(o, parent = scene) { parent.add(o); ALL.push(o); return o; }
function _save(o) { o.userData.p0 = o.position.clone(); o.userData.r0 = o.rotation.clone(); o.userData.s0 = o.scale.clone(); o.userData.v0 = o.visible; }
let _saved = false;   // la pose de reposo se guarda en el primer cuadro, cuando ya todo está colocado
const KEEP = [];   // sub-piezas dentro de grupos: se reinicia su posición/giro/escala (siguen visibles)
function keep(...os) { KEEP.push(...os); }
function resetWorld() {
  if (!_saved) { ALL.forEach(_save); KEEP.forEach(_save); _saved = true; }
  for (const o of ALL) { o.visible = false; o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); o.scale.copy(o.userData.s0); }
  for (const o of KEEP) { o.visible = o.userData.v0; o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); o.scale.copy(o.userData.s0); }
}
const show = (...os) => os.forEach(o => (o.visible = true));
function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, typeof mat === 'number' ? toon(mat) : mat); m.position.set(x, y, z); return m; }
const box = (w, h, d, mat, r = 0.06) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat);
const cyl = (rt, rb, h, mat, seg = 40) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
const sph = (r, mat, seg = 32) => mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), mat);
const tor = (r, t, mat, seg = 48) => mesh(new THREE.TorusGeometry(r, t, 12, seg), mat);
const lathe = (pts, mat, seg = 48) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat);
function grp(...kids) { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; }
function tube(points, r, mat, seg = 64) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => Array.isArray(p) ? V(...p) : p));
  return mesh(new THREE.TubeGeometry(curve, seg, r, 12, false), mat);
}
function helix(r, h, turns, tubeR, mat) {
  const pts = []; for (let i = 0; i <= turns * 40; i++) { const a = i / 40 * Math.PI * 2; pts.push(V(Math.cos(a) * r, i / (turns * 40) * h, Math.sin(a) * r)); }
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 40, tubeR, 8, false), mat);
}

// contorno de cómic para vidrio: bordes de una caja redondeada como tubitos oscuros, más un brillo blanco
const LINE = flat(0x1e1e1e);
function rrectPts(w, h, r, z, n = 6) {
  const pts = [], c = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]];
  c.forEach(([cx, cy, q]) => { for (let i = 0; i <= n; i++) { const a = (q + i / n) * Math.PI / 2; pts.push(V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)); } });
  pts.push(pts[0].clone()); return pts;
}
function glassFrame(w, h, d, r, t = 0.022) {
  const g = new THREE.Group();
  [d / 2, -d / 2].forEach(z => g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rrectPts(w, h, r, z), false, 'catmullrom', 0.01), 120, t, 6, false), LINE)));
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(t, t, d, 6), LINE); e.rotation.x = Math.PI / 2; e.position.set(a * (w / 2 - r * 0.3), b * (h / 2 - r * 0.3), 0); g.add(e); });
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.07, h * 0.6), flat(0xffffff, { transparent: true, opacity: 0.75 }));
  shine.position.set(-w * 0.32, h * 0.05, d / 2 + 0.01); shine.rotation.z = -0.15; g.add(shine);
  const shine2 = shine.clone(); shine2.scale.set(0.45, 0.5, 1); shine2.position.x += w * 0.09; g.add(shine2);
  return g;
}
function glassRings(r, h, t = 0.02, sides = true) {   // vidrio cilíndrico: aros arriba y abajo + dos líneas laterales
  const g = new THREE.Group();
  [h / 2, -h / 2].forEach(y => { const k = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 48), LINE); k.rotation.x = Math.PI / 2; k.position.y = y; g.add(k); });
  if (sides) [-1, 1].forEach(sx => { const l = new THREE.Mesh(new THREE.CylinderGeometry(t, t, h, 6), LINE); l.position.x = sx * r; g.add(l); });
  return g;
}

// ------------------------------------------------------------------ animaciones de aparición
function popIn(o, lt, at, dur = 0.45) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const s = Math.max(0.001, spring((lt - at) / dur));
  o.scale.copy(o.userData.s0).multiplyScalar(s); return s;
}
function dropIn(o, lt, at, h = 3, dur = 0.55) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const p = (lt - at) / dur; o.position.y = o.userData.p0.y + h * (1 - bounce(p)); return clamp(p);
}
function slideIn(o, lt, at, off, dur = 0.45) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const p = easeOut((lt - at) / dur);
  o.position.copy(o.userData.p0).addScaledVector(off, 1 - p); return p;
}
function wobble(o, lt, at, amp = 0.12, dur = 0.6) {   // sacudida al encajar
  const p = prog(lt, at, at + dur); if (p <= 0 || p >= 1) return;
  const s = 1 + amp * Math.sin(p * Math.PI * 4) * (1 - p);
  o.scale.set(o.userData.s0.x * s, o.userData.s0.y / s, o.userData.s0.z * s);
}
function shake(o, lt, amp = 0.05, f = 30) { o.position.x += Math.sin(lt * f) * amp; o.position.z += Math.cos(lt * f * 1.3) * amp * 0.6; }

// ------------------------------------------------------------------ piezas comunes
function makeStand(w = 3.2, d = 2.2) {   // base de taller azul, como banco de pruebas
  const g = new THREE.Group();
  const plate = box(w, 0.22, d, COL.AZUL, 0.05); plate.position.y = 0.11;
  const top = box(w * 0.62, 0.12, d * 0.62, COL.AZUL, 0.04); top.position.y = 0.28;
  g.add(plate, top);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const s = cyl(0.07, 0.07, 0.05, COL.ACERO, 12); s.position.set(a * (w / 2 - 0.2), 0.245, b * (d / 2 - 0.2)); g.add(s); });
  g.userData.topY = 0.34; return g;
}
function makeArrow(color = COL.ROJO, len = 1.2, w = 0.16) {   // flecha que apunta a +X
  const g = new THREE.Group();
  const sh = box(len, w, w * 0.6, color, 0.03); sh.position.x = len / 2;
  const hd = mesh(new THREE.ConeGeometry(w * 1.9, w * 2.6, 24), color); hd.rotation.z = -Math.PI / 2; hd.position.x = len + w * 1.2;
  g.add(sh, hd); return g;
}
function pointArrow(a, from, to) {   // coloca flecha de un punto a otro
  const dir = to.clone().sub(from); const L = dir.length();
  a.position.copy(from); a.scale.setScalar(1); a.quaternion.setFromUnitVectors(V(1, 0, 0), dir.normalize());
  return L;
}
function labelTex(text, o = {}) {
  const c = document.createElement('canvas'); const w = o.w || 512, h = o.h || 192; c.width = w; c.height = h;
  const x = c.getContext('2d');
  if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, o.r ?? 28); x.fill(); if (o.border !== false) { x.lineWidth = 8; x.strokeStyle = '#1c1c1c'; x.stroke(); } }
  x.fillStyle = o.color || '#1c1c1c'; x.textAlign = 'center'; x.textBaseline = 'middle';
  let size = o.size || 120; x.font = `${size}px Anton`;
  while (x.measureText(text).width > w - 40 && size > 20) { size -= 4; x.font = `${size}px Anton`; }
  x.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function label(text, wWorld = 1.4, o = {}) {   // cartelito plano con texto (siempre se crea al cargar)
  const tx = labelTex(text, o);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wWorld, wWorld * (o.h || 192) / (o.w || 512)), new THREE.MeshBasicMaterial({ map: tx, transparent: true }));
  m.userData.outlineParameters = { visible: false }; return m;
}
function makeGauge(maxText = '', color = COL.ROJO) {   // carátula con aguja: g.userData.set(p) con p de 0 a 1
  const g = new THREE.Group();
  const rim = cyl(0.62, 0.62, 0.14, COL.BLANCO, 48); rim.rotation.x = Math.PI / 2;
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512);
  x.strokeStyle = '#1c1c1c'; x.lineWidth = 10;
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); x.beginPath(); x.moveTo(256 + Math.cos(a) * 200, 256 + Math.sin(a) * 200); x.lineTo(256 + Math.cos(a) * (i % 5 ? 175 : 150), 256 + Math.sin(a) * (i % 5 ? 175 : 150)); x.stroke(); }
  x.strokeStyle = '#e0342a'; x.lineWidth = 22; x.beginPath(); x.arc(256, 256, 210, Math.PI * 1.85, Math.PI * 2.25); x.stroke();
  x.fillStyle = '#1c1c1c'; x.font = '64px Anton'; x.textAlign = 'center'; x.fillText(maxText, 256, 400);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.56, 48), new THREE.MeshBasicMaterial({ map: tx })); face.position.z = 0.072; face.userData.outlineParameters = { visible: false };
  const needle = box(0.46, 0.05, 0.03, color, 0.01); needle.geometry.translate(0.2, 0, 0);
  const piv = new THREE.Group(); piv.position.z = 0.09; piv.add(needle);
  const hub = cyl(0.06, 0.06, 0.04, COL.NEGRO, 16); hub.rotation.x = Math.PI / 2; hub.position.z = 0.1;
  g.add(rim, face, piv, hub);
  g.userData.set = p => { piv.rotation.z = -(Math.PI * (0.75 + 1.5 * clamp(p)) - Math.PI * 2) * -1; piv.rotation.z = Math.PI * 1.25 - Math.PI * 1.5 * clamp(p); };
  return g;
}
function makeClock() {   // reloj con manecillas: g.userData.set(horas)
  const g = new THREE.Group();
  const body = cyl(0.6, 0.6, 0.18, COL.ROJO, 48); body.rotation.x = Math.PI / 2;
  const face = cyl(0.5, 0.5, 0.02, COL.BLANCO, 48); face.rotation.x = Math.PI / 2; face.position.z = 0.09;
  const hh = box(0.26, 0.06, 0.03, COL.NEGRO, 0.01); hh.geometry.translate(0.11, 0, 0);
  const mm = box(0.4, 0.045, 0.03, COL.NEGRO, 0.01); mm.geometry.translate(0.18, 0, 0);
  const ph = new THREE.Group(), pm = new THREE.Group(); ph.add(hh); pm.add(mm); ph.position.z = pm.position.z = 0.12;
  const bellL = sph(0.18, COL.ROJO), bellR = sph(0.18, COL.ROJO); bellL.position.set(-0.38, 0.55, 0); bellR.position.set(0.38, 0.55, 0);
  g.add(body, face, ph, pm, bellL, bellR);
  g.userData.set = h => { pm.rotation.z = Math.PI / 2 - h * Math.PI * 2; ph.rotation.z = Math.PI / 2 - h / 12 * Math.PI * 2; };
  return g;
}
function makeFlame(s = 1) {   // flama de cómic en forma de gota, con centro amarillo
  const g = new THREE.Group();
  const prof = k => [[0.001, 0], [0.2, 0.05], [0.3, 0.2], [0.28, 0.42], [0.18, 0.66], [0.06, 0.88], [0.001, 1.0]].map(([r, y]) => [r * k * s, y * k * s * 0.9]);
  const o = lathe(prof(1), toon(COL.NARANJA)); const i = lathe(prof(0.58), toon(0xffe14a, { noLine: true })); i.position.z = 0.12 * s;
  const tip = lathe(prof(0.5), toon(COL.ROJO)); tip.position.set(0.18 * s, 0.05, -0.05); tip.rotation.z = -0.3;
  g.add(o, i, tip); return g;
}
function flicker(f, lt, k = 0) { const s = 1 + 0.12 * Math.sin(lt * 23 + k) + 0.06 * Math.sin(lt * 37 + k * 2); f.scale.set(f.userData.s0.x / Math.sqrt(s), f.userData.s0.y * s, f.userData.s0.z / Math.sqrt(s)); }

function perfumeLabel(w = 1.1, h = 0.62, main = 'EAU DE PARFUM', sub = '100 ml') {
  const tx = canvasTex(512, 290, (x, W2, H2) => {
    x.fillStyle = '#fbf5e6'; x.fillRect(0, 0, W2, H2);
    x.strokeStyle = '#1c1c1c'; x.lineWidth = 10; x.strokeRect(5, 5, W2 - 10, H2 - 10); x.lineWidth = 3; x.strokeRect(22, 22, W2 - 44, H2 - 44);
    x.fillStyle = '#1c1c1c'; x.textAlign = 'center'; x.font = '64px Anton'; x.fillText(main, W2 / 2, 140); x.font = '40px Anton'; x.fillText(sub, W2 / 2, 210);
    x.beginPath(); x.arc(W2 / 2, 62, 16, 0, 7); x.fill();
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx })); m.userData.outlineParameters = { visible: false }; return m;
}
function plate(text, w = 1.2) {   // placa metálica atornillada
  const g = new THREE.Group();
  const b = box(w, w * 0.32, 0.04, COL.ACERO, 0.02); g.add(b);
  const l = label(text, w * 0.8, { color: '#1c1c1c' }); l.position.z = 0.025; g.add(l);
  [-1, 1].forEach(sx => { const sc = cyl(0.03, 0.03, 0.02, COL.NEGRO, 10); sc.rotation.x = Math.PI / 2; sc.position.set(sx * (w / 2 - 0.07), 0, 0.03); g.add(sc); });
  return g;
}
const TEX_RAYAS = canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0342a'; for (let y = 0; y < h; y += 64) { x.save(); x.translate(0, y); x.transform(1, 0.5, 0, 1, 0, 0); x.fillRect(0, 0, w, 24); x.restore(); } }, [1, 6]);

// ------------------------------------------------------------------ flores, ollas y vasos (se usan en varios videos)
COL.COBRE = 0xd2783c; COL.HOJA = 0x4fae4f; COL.PETALO = 0xf06a9a;
TEX.cobre = canvasTex(512, 512, (x, w, h) => { const r = rng(51); x.fillStyle = '#d2783c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,210,160,0.35)' : 'rgba(110,50,20,0.25)'; x.lineWidth = r() * 3; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(70,160,120,0.25)'; x.beginPath(); x.arc(r() * w, r() * h, 4 + r() * 10, 0, 7); x.fill(); } });
AUTOTEX[COL.COBRE] = 'cobre';
const PETAL_GEO = (() => { const g = new THREE.SphereGeometry(0.5, 16, 10, 0, Math.PI, 0, Math.PI * 0.6); g.scale(1, 1.25, 0.45); return g; })();
const PETAL_CUP = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 0.75, Math.PI * 0.35, Math.PI * 0.5);   // pared curva de copa
const PETAL_P = (() => { const g = PETAL_GEO.clone(); g.scale(0.28, 0.28, 0.28); return g; })();   // pétalo chico para partículas
function makeRose(color = COL.PETALO, stem = 1.6) {
  const g = new THREE.Group();
  const st = cyl(0.04, 0.05, stem, COL.HOJA, 10); st.position.y = stem / 2; g.add(st);
  [[0.5, 1], [0.8, -1]].forEach(([y, sx]) => { const l = sph(0.2, COL.HOJA, 16); l.scale.set(1.5, 0.25, 0.7); l.position.set(sx * 0.2, y * stem, 0); l.rotation.z = sx * 0.5; g.add(l);
    const th = mesh(new THREE.ConeGeometry(0.03, 0.1, 6), COL.HOJA); th.position.set(-sx * 0.05, y * stem - 0.12, 0); th.rotation.z = sx * 1.2; g.add(th); });
  const head = new THREE.Group(); head.position.y = stem;
  const pm = toon(color, { side: THREE.DoubleSide }), dark = toon(new THREE.Color(color).multiplyScalar(0.8).getHex(), { side: THREE.DoubleSide });
  const bud = sph(0.13, dark, 20); bud.scale.set(1, 1.5, 1); bud.position.y = 0.3; head.add(bud);
  for (let ring = 0; ring < 4; ring++) { const n = 3 + ring, rr = 0.15 + ring * 0.07;
    for (let k = 0; k < n; k++) { const p = new THREE.Mesh(PETAL_CUP, ring % 2 ? dark : pm); const a = k / n * Math.PI * 2 + ring * 0.9;
      p.scale.set(rr, 0.3 + ring * 0.03, rr); p.position.y = 0.32 - ring * 0.02; p.rotation.set(0, a, 0); p.rotateZ(ring * 0.08); head.add(p); } }
  const sep = mesh(new THREE.ConeGeometry(0.2, 0.2, 10), COL.HOJA); sep.rotation.x = Math.PI; sep.position.y = 0.06; head.add(sep);
  g.add(head); g.userData.head = head; return g;
}
function makeJasmine(s = 1) {   // flor blanca de 5 pétalos con centro amarillo
  const g = new THREE.Group();
  for (let k = 0; k < 5; k++) { const p = sph(0.2 * s, COL.BLANCO, 16); p.scale.set(0.55, 0.12, 1.25); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * 0.22 * s, 0, Math.sin(a) * 0.22 * s); p.rotation.y = -a + Math.PI / 2; g.add(p); }
  const c = sph(0.07 * s, 0xffd23a, 12); c.position.y = 0.04 * s; g.add(c);
  const tubo = cyl(0.03 * s, 0.05 * s, 0.35 * s, 0xd8efc0, 8); tubo.position.y = -0.18 * s; g.add(tubo);
  return g;
}
function makePot(r = 1.0, h = 1.1) {   // olla metálica con asas
  const g = new THREE.Group();
  const body = lathe([[0.001, 0], [r * 0.95, 0], [r, 0.06], [r, h], [r * 1.05, h + 0.04], [r * 0.96, h + 0.06], [r * 0.93, 0.1], [0.001, 0.1]], COL.ACERO);
  [-1, 1].forEach(sx => { const hd = tor(0.17, 0.05, COL.NEGRO); hd.position.set(sx * (r + 0.12), h * 0.8, 0); hd.rotation.y = Math.PI / 2; g.add(hd); });
  const water = cyl(r * 0.92, r * 0.92, 0.04, toon(0x7cc9ef, { noLine: true }), 40); water.position.y = h * 0.72;
  g.add(body, water); g.userData = { water, h, r }; return g;
}
function makeBeaker(r = 0.6, h = 1.3) {   // vaso de laboratorio transparente con nivel
  const g = new THREE.Group();
  const gl = mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), glassMat(0xeaf6ff, 0.22)); gl.position.y = h / 2; gl.renderOrder = 3;
  const rings = glassRings(r, h, 0.02); rings.position.y = h / 2;
  const bottom = cyl(r, r, 0.04, toon(0xeaf6ff, { noLine: true, transparent: true, opacity: 0.4 }), 40); bottom.position.y = 0.02;
  for (let i = 1; i < 5; i++) { const t = box(0.18, 0.02, 0.01, COL.NEGRO, 0.005); t.position.set(-r * 0.55, i * h / 5, r * 0.85); g.add(t); }
  g.add(gl, rings, bottom); return g;
}
function layer(r, color) { const m = cyl(r, r, 1, color, 40); m.geometry.translate(0, 0.5, 0); m.renderOrder = 1; return m; }   // capa de líquido (escala y = alto)

// ------------------------------------------------------------------ partículas (función pura del tiempo)
function makeEmitter(n, color, r = 0.06, o = {}) {
  const mat = o.mat || toon(color, { noLine: !o.line });
  const im = new THREE.InstancedMesh(o.geo || new THREE.SphereGeometry(r, 12, 8), mat, n);
  im.frustumCulled = false; im.userData.n = n; reg(im); return im;
}
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
// p: {t0, t1, origin, dir, speed, spread, life, grav, grow, seed, rate(0..1 de partículas activas), box(Vector3 dispersión inicial)}
function emit(im, lt, p) {
  const n = im.userData.n, r = rng(p.seed || 1), life = p.life || 1, t0 = p.t0 ?? 0, t1 = p.t1 ?? 1e9;
  if (lt < t0) { im.visible = false; return; }
  im.visible = true; const dir = (p.dir || V(0, 1, 0)).clone().normalize(); let k = 0;
  for (let i = 0; i < n; i++) {
    const ph = r(), sx = r() - 0.5, sy = r() - 0.5, sz = r() - 0.5, sp = 0.6 + r() * 0.8, sz2 = 0.6 + r() * 0.8, bx = r() - 0.5, by = r() - 0.5, bz = r() - 0.5;
    const born = t0 + ph * life + Math.floor((lt - t0 - ph * life) / life) * life;   // última vez que nació
    const age = lt - born;
    if (born < t0 || born > t1 || age < 0 || age > life) { _m4.makeScale(0, 0, 0); im.setMatrixAt(i, _m4); continue; }
    const v = dir.clone().add(V(sx, sy, sz).multiplyScalar(p.spread || 0.4)).multiplyScalar((p.speed || 1) * sp);
    _p.copy(p.origin).addScaledVector(v, age);
    if (p.box) _p.add(V(bx * p.box.x, by * p.box.y, bz * p.box.z));
    _p.y -= 0.5 * (p.grav || 0) * age * age;
    const a = age / life; const sc = (p.grow ? lerp(0.4, 1.6, a) : 1) * sz2 * Math.min(1, a * 8) * Math.min(1, (1 - a) * 5);
    _s.setScalar(Math.max(0.0001, sc)); _m4.compose(_p, _q, _s); im.setMatrixAt(i, _m4); k++;
  }
  im.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ suelo y sombras
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), toon(0xffffff, { noLine: true, map: TEX.piso }));
floor.rotation.x = -Math.PI / 2; scene.add(floor);
const wall = new THREE.Mesh(new THREE.PlaneGeometry(200, 10), toon(0xffffff, { noLine: true, map: TEX.pared, plain: true })); wall.position.set(0, 5, -9); scene.add(wall);
// manchas de pintura azul en el piso
function splat(seed, r) {
  const rr = rng(seed), sh = new THREE.Shape(), n = 40;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, k = r * (0.75 + 0.35 * Math.sin(a * 3 + seed) + 0.2 * Math.sin(a * 7 + seed * 2) + 0.1 * rr());
    i ? sh.lineTo(Math.cos(a) * k, Math.sin(a) * k * 0.8) : sh.moveTo(Math.cos(a) * k, Math.sin(a) * k * 0.8); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat(0x2f5fd0)); m.rotation.x = -Math.PI / 2; m.position.y = 0.006; return m;
}
const SPLATS = [[-3.2, 1.6, 0.9, 3], [2.8, 2.6, 0.6, 7], [-1.5, -2.4, 0.7, 11], [4.5, -1.0, 0.5, 5], [-5.5, -0.5, 0.45, 9]]
  .map(([x, z, r, sd]) => { const m = splat(sd, r); m.position.x = x; m.position.z = z; scene.add(m); return m; });
const blobMat0 = 0; const blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.13, depthWrite: false }); blobMat.userData.outlineParameters = { visible: false };
function blob(r = 1) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), blobMat); m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.renderOrder = -1; return m; }

// ------------------------------------------------------------------ cámara
// cada escena regresa {pos, tgt, fov}; camPush mueve la cámara de a a b durante el bloque
function camPush(lt, d, a, b, tgtA, tgtB, fov = 38) {
  const p = easeOut(lt / Math.max(1.2, d));
  return { pos: lerpV(a, b, p), tgt: lerpV(tgtA, tgtB || tgtA, p), fov };
}
function camOrbit(lt, d, tgt, r, a0, a1, h, fov = 38) {
  const a = lerp(a0, a1, easeIO(lt / Math.max(1, d)));
  return { pos: V(tgt.x + Math.sin(a) * r, tgt.y + h, tgt.z + Math.cos(a) * r), tgt, fov };
}

// ================================================================== VIDEO 4: EL OLOR DEL JAZMÍN (ENFLEURAGE)
const BROWN = 0xb08a5a, FAT = 0xfbf3dc, AMBER = 0xc9822a;
function jasFlower(s = 1, petal = COL.BLANCO, center = 0xffd23a) {
  const g = new THREE.Group();
  for (let k = 0; k < 5; k++) { const p = sph(0.2 * s, petal, 16); p.scale.set(0.55, 0.14, 1.25); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * 0.22 * s, 0, Math.sin(a) * 0.22 * s); p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.12; g.add(p); }
  const c = sph(0.07 * s, center, 12); c.position.y = 0.04 * s; g.add(c); return g;
}
function jasBranch(n = 5, h = 1.8) {
  const g = new THREE.Group(); const st = tube([[0, 0, 0], [0.05, h * 0.5, 0], [-0.05, h, 0]], 0.04, COL.HOJA, 16); g.add(st);
  const r = rng(n * 7 + 3);
  for (let i = 0; i < n; i++) { const f = jasFlower(0.8 + r() * 0.4); const a = i / n * Math.PI * 2; f.position.set(Math.cos(a) * 0.35 * (i ? 1 : 0), h + 0.1 + (i ? -0.15 : 0.05), Math.sin(a) * 0.3 * (i ? 1 : 0)); f.rotation.set(0.9, 0, 0); f.rotateY(a); g.add(f); }
  [[0.5, 1], [0.9, -1], [1.3, 1]].forEach(([y, sx]) => { const l = sph(0.16, COL.HOJA, 16); l.scale.set(1.6, 0.25, 0.7); l.position.set(sx * 0.2, y * h * 0.75, 0); l.rotation.z = sx * 0.45; g.add(l); });
  return g;
}
const scent = makeEmitter(40, 0xffffff, 0.06, { line: true });
const branch = reg(jasBranch(6, 1.9)); branch.add(blob(0.6));
const bell = reg(new THREE.Group());
{ const g = lathe([[0.9, 0], [0.9, 1.6], [0.8, 2.0], [0.5, 2.3], [0.001, 2.38]], glassMat(0xeaf6ff, 0.25), 48); g.renderOrder = 3; g.material.side = THREE.DoubleSide;
  const kn = sph(0.14, COL.MADERA); kn.position.y = 2.45; const rg = tor(0.9, 0.025, LINE); rg.rotation.x = Math.PI / 2;
  const sh = mesh(new THREE.PlaneGeometry(0.1, 1.2), flat(0xffffff, { transparent: true, opacity: 0.75 })); sh.position.set(-0.5, 1.1, 0.72); sh.rotation.y = -0.6; bell.add(g, kn, rg, sh); }
const flyAway = makeEmitter(24, 0xffffff, 0.07, { line: true });
// ---- olla
const pot = reg(makePot(0.85, 1.0)); pot.position.y = 0.8; keep(pot.userData.water); pot.userData.water.position.y = 0.72;
const potLegs = reg(new THREE.Group()); [[-1, -1], [1, -1], [0, 1]].forEach(([a, b]) => { const l = cyl(0.05, 0.05, 0.85, COL.NEGRO, 8); l.position.set(a * 0.7, 0.42, b * 0.55); potLegs.add(l); }); potLegs.add(blob(1.3));
const flames = [0, 1, 2, 3, 4].map(i => { const f = reg(makeFlame(0.75)); f.position.set((i - 2) * 0.3, 0.02, (i % 2) * 0.2 - 0.1); return f; });
const potFlowers = [0, 1, 2, 3, 4].map(i => { const w = reg(new THREE.Group()); w.add(jasFlower(1), (() => { const b = jasFlower(1, BROWN, 0x7a5a30); b.visible = false; return b; })()); return w; });
const badSmoke = makeEmitter(30, 0x8f7a5a, 0.14, { line: true });
const steam = makeEmitter(24, 0xffffff, 0.15, { line: true });
// ---- chasis: marco de madera, vidrio y grasa
function makeChassis() {
  const g = new THREE.Group();
  [[0, 0.8], [0, -0.8]].forEach(([x, z]) => { const b = box(2.6, 0.18, 0.14, COL.MADERA, 0.04); b.position.set(x, 0.09, z); g.add(b); });
  [[-1.25, 0], [1.25, 0]].forEach(([x, z]) => { const b = box(0.14, 0.18, 1.6, COL.MADERA, 0.04); b.position.set(x, 0.09, z); g.add(b); });
  const gl = box(2.4, 0.04, 1.5, toon(0xd7f0ff, { transparent: true, opacity: 0.7 }), 0.01); gl.position.y = 0.1; g.add(gl);
  for (const [x, z] of [[-1.25, -0.8], [1.25, -0.8], [-1.25, 0.8], [1.25, 0.8]]) { const sc = cyl(0.04, 0.04, 0.03, COL.ACERO, 10); sc.position.set(x, 0.19, z); g.add(sc); }
  return g;
}
const chassis = reg(makeChassis()); chassis.add(blob(1.6));
const fat = box(2.3, 0.08, 1.4, toon(FAT), 0.03); fat.position.y = 0.16; chassis.add(fat); keep(fat);
const FATM = fat.material = new THREE.MeshToonMaterial({ color: FAT, gradientMap }); hatch(FATM);
const spatula = reg(new THREE.Group()); { const b = box(0.6, 0.03, 0.5, COL.ACERO, 0.02); const h = box(0.1, 0.1, 1.0, COL.MADERA, 0.04); h.position.set(0, 0.2, 0.6); h.rotation.x = -0.4; spatula.add(b, h); }
const GRID = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) GRID.push([-0.85 + i * 0.57, -0.45 + j * 0.45]);
const fresh = GRID.map(() => reg(jasFlower(0.9))), wilted = GRID.map(() => reg(jasFlower(0.9, BROWN, 0x7a5a30)));
const shine = reg(mesh(new THREE.PlaneGeometry(0.14, 1.4), flat(0xffffff, { transparent: true, opacity: 0.8 })));
const intoFat = makeEmitter(30, 0xffffff, 0.05, { line: true });
// ---- refri y mantequilla (analogía)
const fridge = reg(new THREE.Group());
{ const body = box(2.0, 3.0, 1.4, COL.BLANCO, 0.15); body.position.y = 1.5; const inside = box(1.7, 2.6, 0.1, toon(0xdff1f8), 0.05); inside.position.set(0, 1.55, 0.66);
  const door = box(0.12, 3.0, 1.4, COL.BLANCO, 0.06); door.position.set(1.55, 1.5, 1.2); door.rotation.y = 1.2;
  const handle = box(0.08, 0.8, 0.08, COL.ACERO, 0.03); handle.position.set(1.9, 1.9, 1.55);
  [0.9, 1.7].forEach(y => { const sh = box(1.7, 0.05, 0.9, toon(0xffffff, { transparent: true, opacity: 0.6 }), 0.02); sh.position.set(0, y, 0.45); fridge.add(sh); });
  const dish = box(0.7, 0.06, 0.45, COL.AZUL, 0.03); dish.position.set(-0.35, 0.96, 0.8); const butter = box(0.5, 0.25, 0.3, 0xf8dc6a, 0.05); butter.position.set(-0.35, 1.12, 0.8);
  const onion = sph(0.22, 0x9b5aa8); onion.scale.y = 0.9; onion.position.set(0.45, 1.95, 0.8); const tip = mesh(new THREE.ConeGeometry(0.06, 0.2, 8), 0x9b5aa8); tip.position.set(0.45, 2.2, 0.8);
  const lights = mesh(new THREE.PlaneGeometry(1.5, 0.08), flat(0xfff6c8)); lights.position.set(0, 2.75, 0.73);
  fridge.add(body, inside, door, handle, dish, butter, onion, tip, lights, blob(1.4)); }
fridge.position.set(30, 0, 0);
const smellLines = [0, 1, 2].map(i => reg(tube([[0, 0, 0], [-0.15, -0.2, 0], [0, -0.4, 0], [-0.15, -0.6, 0]], 0.03, flat(0x58b85a), 16)));
// ---- calendario
const cal = reg(new THREE.Group());
const pages = [];
{ const b = box(1.5, 1.7, 0.15, COL.ROJO, 0.05); b.position.y = 0.85; cal.add(b);
  const top = box(1.5, 0.35, 0.18, COL.NEGRO, 0.05); top.position.y = 1.55; cal.add(top);
  [1, 2, 3, 7, 14, 21, 28].forEach((n, i) => { const pg = new THREE.Group(); const pl = label(String(n), 1.3, { bg: '#ffffff', w: 512, h: 460 }); pl.position.y = -0.6; pg.add(pl); pg.position.set(0, 1.38, 0.1 + i * 0.004); cal.add(pg); pages.push(pg); }); }
keep(...pages);
// ---- pomada
const jar = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.62, 0], [0.66, 0.06], [0.66, 0.95], [0.6, 1.0], [0.001, 1.0]], glassMat(0xeaf6ff, 0.3), 40); g.renderOrder = 3;
  const cream = lathe([[0.001, 0.04], [0.6, 0.04], [0.6, 0.75], [0.4, 0.86], [0.001, 0.9]], toon(0xfff0c2, { noLine: true }), 40);
  const lid = cyl(0.66, 0.66, 0.18, COL.ORO, 40); lid.position.set(-0.55, 0.09, -0.75);
  const lb = perfumeLabel(0.85, 0.45, 'POMADA', 'de jazmín'); lb.position.set(0, 0.45, 0.67); const rg = glassRings(0.66, 0.95); rg.position.y = 0.475;
  jar.add(cream, g, rg, lb, lid, blob(1.0)); }
const glowRing = reg(tor(0.9, 0.04, flat(0xffe14a)));
// ---- alcohol
const alcBottle = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.4, 0], [0.42, 0.06], [0.42, 1.1], [0.15, 1.35], [0.13, 1.6], [0.001, 1.6]], toon(0xdff4ff, { transparent: true, opacity: 0.85 }), 32);
  const lb = label('ALCOHOL', 0.75, { bg: '#ffffff', color: '#2f5fd0' }); lb.position.set(0, 0.6, 0.43); const cap = cyl(0.14, 0.14, 0.15, COL.AZUL, 16); cap.position.y = 1.65;
  alcBottle.add(g, lb, cap); }
const pour = makeEmitter(18, 0xdff4ff, 0.06, { line: true });
const beaker = reg(makeBeaker(0.7, 1.5));
const bAlc = layer(0.67, toon(0xf3e6b8, { noLine: true, transparent: true, opacity: 0.85 })); beaker.add(bAlc); keep(bAlc);
const bFat = layer(0.67, toon(FAT, { noLine: true })); beaker.add(bFat); keep(bFat);
const stir = reg(box(0.07, 1.9, 0.07, COL.ACERO, 0.03));
const noCream = reg(new THREE.Group()); { const r = tor(0.75, 0.08, flat(0xe0342a)); const b = box(1.35, 0.14, 0.05, flat(0xe0342a), 0.02); b.rotation.z = -0.78; noCream.add(r, b); }
const arrUp = reg(makeArrow(COL.ROJO, 0.6, 0.12)), arrDn = reg(makeArrow(0x2f5fd0, 0.6, 0.12));
const tagOlor = reg(label('OLOR', 0.8, { bg: '#ffffff', color: '#e0342a' })), tagGrasa = reg(label('GRASA', 0.85, { bg: '#ffffff', color: '#2f5fd0' }));
// ---- absoluto
const hotPlate = reg(new THREE.Group()); { const b = box(1.9, 0.3, 1.4, COL.NEGRO, 0.08); b.position.y = 0.15; const top = cyl(0.8, 0.8, 0.04, 0xe0342a, 40); top.position.y = 0.32; const kn = cyl(0.1, 0.1, 0.08, COL.ACERO, 16); kn.rotation.x = Math.PI / 2; kn.position.set(0.7, 0.15, 0.72); hotPlate.add(b, top, kn, blob(1.2)); }
const smallVial = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.25, 0], [0.27, 0.05], [0.27, 0.7], [0.12, 0.82], [0.12, 0.98], [0.001, 0.98]], glassMat(0xfff2c8, 0.35), 32); g.renderOrder = 3;
  const l = lathe([[0.001, 0.03], [0.24, 0.03], [0.24, 0.42], [0.001, 0.42]], toon(AMBER, { noLine: true }), 32); const c = cyl(0.14, 0.14, 0.2, COL.ORO, 20); c.position.y = 1.08;
  const t = label('ABSOLUTO', 0.6, { bg: '#ffffff' }); t.position.set(0, 0.55, 0.28); smallVial.add(l, g, c, t, blob(0.4)); }
const thickDrop = reg(sph(0.12, toon(AMBER)));
// ---- carísimo: torre de chasis
const stack = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const c = reg(makeChassis()); c.scale.setScalar(0.7); return c; });
const enfSign = reg(label('ENFLEURAGE', 1.6, { bg: '#ffffff', color: '#1c1c1c' }));
const dust = makeEmitter(30, 0xbdb39c, 0.08, { line: true });
const workClock = reg(makeClock());
// ---- solvente: tanque
const tank = reg(new THREE.Group());
{ const b = cyl(1.0, 1.0, 2.4, COL.ACERO, 40); b.position.y = 1.5; const top = lathe([[1.0, 0], [0.7, 0.35], [0.001, 0.45]], COL.ACERO, 40); top.position.y = 2.7;
  const win = mesh(new THREE.CircleGeometry(0.45, 40), toon(0xcfeefa, { noLine: true })); win.position.set(0, 1.5, 1.005);
  const wr = tor(0.47, 0.06, COL.NEGRO); wr.position.set(0, 1.5, 1.01); const lg = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, c]) => { const l = cyl(0.07, 0.07, 0.4, COL.NEGRO, 8); l.position.set(a * 0.65, 0.2, c * 0.65); return l; });
  const pipe = tube([[0.9, 2.2, 0], [1.4, 2.4, 0], [1.6, 3.1, 0]], 0.09, COL.ACERO); const lb = label('SOLVENTE', 1.1, { bg: '#ffffff', color: '#1c1c1c' }); lb.position.set(0, 2.25, 1.02);
  tank.add(b, top, win, wr, pipe, lb, ...lg, blob(1.4)); }
const winFlowers = [0, 1, 2].map(i => { const f = jasFlower(0.55); f.position.set(-0.2 + i * 0.2, 1.5, 1.02); f.rotation.x = Math.PI / 2; tank.add(f); return f; }); keep(...winFlowers);
const tankFlowers = [0, 1, 2, 3, 4, 5].map(() => reg(jasFlower(0.8)));
// ---- concreto
const concrete = reg(new THREE.Group());
{ const pl = cyl(1.0, 0.9, 0.08, COL.BLANCO, 40); const blk = box(1.1, 0.5, 0.8, toon(0xd99a3e), 0.2); blk.position.y = 0.3;
  const cut = box(0.35, 0.5, 0.8, toon(0xe8b05a), 0.15); cut.position.set(0.85, 0.3, 0.1); cut.rotation.y = 0.3;
  const knife = new THREE.Group(); const bl = box(0.9, 0.18, 0.03, COL.ACERO, 0.02); const hd = box(0.5, 0.12, 0.08, COL.NEGRO, 0.03); hd.position.x = 0.68; knife.add(bl, hd); knife.position.set(0.5, 0.75, 0.3); knife.rotation.z = -0.3;
  concrete.add(pl, blk, cut, knife, blob(1.1)); }
const arrowAlc = reg(makeArrow(COL.AZUL, 0.9, 0.14));
// ---- final
const pile = reg(lathe([[1.6, 0], [1.4, 0.4], [1.0, 1.0], [0.5, 1.45], [0.001, 1.55]], toon(0xffffff, { map: canvasTex(256, 256, (x, w, h) => { const r = rng(9); x.fillStyle = '#f6f6ee'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { const cx = r() * w, cy = r() * h; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 6, 3.5, a, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 1; x.stroke(); }
    x.fillStyle = '#ffd23a'; x.beginPath(); x.arc(cx, cy, 3, 0, 7); x.fill(); } }, [4, 2]) }), 40));
const rain = makeEmitter(40, 0xffffff, 0.1, { line: true });
const kgTag = reg(label('1 KG', 0.7, { bg: '#ffffff' }));

// ------------------------------------------------------------------ helpers
function std(lt, d, ty = 1.0, near = 5.6, far = 6.6, x = 0) { return camPush(lt, d, V(x, ty + 1.3, far), V(x + 0.2, ty + 1.1, near), V(x, ty, 0), V(x, ty, 0), 40); }
function top(lt, d, near = 6.6, far = 7.4) { return camPush(lt, d, V(0, 3.6, far), V(0.2, 3.3, near), V(0, 0.2, 0), V(0, 0.2, 0.1), 40); }
function setFlowers(lt, nShow, wiltP = 0, tStart = 0, step = 0.15) {
  GRID.forEach(([x, z], i) => { const f = fresh[i], w = wilted[i];
    if (i >= nShow) return; const t0 = tStart + i * step;
    if (lt < t0) return; const p = easeOut(prog(lt, t0, t0 + 0.35));
    const o = wiltP > 0.5 ? w : f; show(o); o.position.set(x, lerp(1.8, 0.24, p), z); o.rotation.set(0, i, 0);
    if (wiltP > 0.5) o.scale.set(0.85, 0.5, 0.85); });
}
function fatTint(p) { FATM.color.set(FAT).lerp(new THREE.Color(0xf7df9a), p); }

const SCENES = {
  gancho(lt, d, cue) {
    show(branch); branch.position.set(0, 0, 0); popIn(branch, lt, 0); branch.rotation.y = lt * 0.4; const ta = C(cue, 'atrapar', 4.5);
    emit(scent, lt, { t0: 0.4, origin: V(0, 2.0, 0), dir: V(0, 1, 0), speed: 0.6, spread: 0.9, life: 1.8, box: V(0.7, 0.3, 0.7), seed: 1 });
    if (lt > ta - 0.5) { show(bell); bell.position.set(0, 0, 0); dropIn(bell, lt, ta - 0.5, 3, 0.45);
      emit(flyAway, lt, { t0: ta - 0.1, origin: V(0, 2.2, 0), dir: V(1, 0.4, 0), speed: 2.0, spread: 1.5, life: 0.9, seed: 2 }); }
    return camPush(lt, d, V(0, 2.6, 4.6), V(0.2, 2.6, 6.0), V(0, 1.9, 0), V(0, 1.5, 0), 40);
  },
  calor(lt, d, cue) {
    show(pot, potLegs); flames.forEach((f, i) => { show(f); flicker(f, lt, i); }); const th = C(cue, 'hierve', 0.4), tt = C(cue, 't', 2.2);
    potFlowers.forEach((w, i) => { const t0 = th + i * 0.12; if (lt < t0) return; show(w); const p = easeIn(prog(lt, t0, t0 + 0.5));
      w.position.set(-0.5 + i * 0.25, lerp(3.0, 1.55, p), (i % 2) * 0.3 - 0.15); w.rotation.set(0.2, i, 0); const br = lt > tt - 0.4; w.children[0].visible = !br; w.children[1].visible = br; });
    emit(steam, lt, { t0: th, origin: V(0, 1.9, 0), dir: V(0, 1, 0), speed: 1.0, spread: 0.3, life: 1.4, grow: true, box: V(0.9, 0.1, 0.5), seed: 3 });
    if (lt > tt - 0.4) emit(badSmoke, lt, { t0: tt - 0.4, origin: V(0, 1.9, 0), dir: V(0, 1, 0), speed: 1.3, spread: 0.5, life: 1.3, grow: true, box: V(0.8, 0.1, 0.5), seed: 4 });
    return std(lt, d, 1.6, 5.4, 6.4);
  },
  grasa(lt, d, cue) {
    show(chassis); chassis.position.set(0, 0, 0); popIn(chassis, lt, 0.1); const tt = C(cue, 't', 2.6), tv = C(cue, 'vidrio', 3.6);
    const sp = easeIO(prog(lt, 0.9, tt + 0.3)); fat.scale.set(Math.max(0.01, sp), 1, 1); fat.position.x = -1.15 * (1 - sp); fatTint(0);
    if (lt > 0.8 && lt < tt + 0.6) { show(spatula); spatula.position.set(lerp(-1.1, 1.1, sp), 0.26, 0); spatula.rotation.y = 0.1; }
    if (lt > tv - 0.2) { show(shine); const p = prog(lt, tv - 0.2, tv + 0.6); shine.position.set(lerp(-1.3, 1.3, p), 0.22, 0); shine.rotation.set(-Math.PI / 2, 0, 0.5); }
    return top(lt, d);
  },
  flores(lt, d, cue) {
    const tu = C(cue, 'una', 1.9), to = C(cue, 'olor', 4.2), ta = to + 1.1;
    if (lt > ta) {
      show(fridge); fridge.position.set(0, 0, 0);
      smellLines.forEach((s, i) => { show(s); s.position.set(0.45 - i * 0.28, 2.1 - i * 0.12, 0.9); s.rotation.z = -1.1; s.scale.setScalar(spring(prog(lt, ta + i * 0.15, ta + 0.4 + i * 0.15))); });
      return { pos: V(0.4, 2.0, 4.9), tgt: V(0.1, 1.45, 0.5), fov: 40 };
    }
    show(chassis); chassis.position.set(0, 0, 0); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4 * prog(lt, to, ta));
    setFlowers(lt, 12, 0, tu - 0.9, 0.2);
    if (lt > to - 0.2) emit(intoFat, lt, { t0: to - 0.2, origin: V(0, 0.9, 0), dir: V(0, -1, 0), speed: 0.9, spread: 0.2, life: 0.7, box: V(2.0, 0.2, 1.2), seed: 5 });
    return top(lt, d, 6.4, 7.2);
  },
  marchita(lt, d, cue) {
    show(chassis); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4);
    const w = prog(lt, 0.3, 1.4); setFlowers(lt + 10, 12, w, 0, 0);
    if (w > 0.5) emit(dust, lt, { t0: 0.9, origin: V(0, 0.4, 0), dir: V(0, 1, 0), speed: 0.4, spread: 0.6, life: 1, box: V(2.0, 0.1, 1.2), seed: 6 });
    return top(lt, d, 6.0, 6.4);
  },
  semanas(lt, d, cue) {
    const tn = C(cue, 'nuevas', 1.6), tt = C(cue, 't', 3.7);
    show(chassis); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4 + 0.3 * prog(lt, 0, d));
    if (lt < tn) { GRID.forEach(([x, z], i) => { const o = wilted[i]; show(o); o.scale.set(0.85, 0.5, 0.85); const p = easeIn(prog(lt, 0.4, tn)); o.position.set(x - p * 4, 0.24 + p * 0.6, z); }); }
    else setFlowers(lt, 12, 0, tn, 0.08);
    show(cal); cal.position.set(0.3, 0.2, -1.4); popIn(cal, lt, 0.2); cal.rotation.y = -0.15;
    pages.forEach((pg, i) => { const k = pages.length - 1 - i; const tf = 0.9 + k * 0.45; pg.rotation.x = -Math.PI * 0.95 * easeIO(prog(lt, tf, tf + 0.3)); pg.visible = lt < tf + 0.3; });
    return camPush(lt, d, V(0.2, 3.6, 7.0), V(0.3, 3.3, 6.4), V(0.1, 0.9, -0.3), V(0.2, 0.9, -0.3), 40);
  },
  pomada(lt, d, cue) {
    show(jar); jar.position.set(0, 0, 0); popIn(jar, lt, 0); const tl = C(cue, 'llena', 1.2);
    if (lt > tl - 0.2) { show(glowRing); glowRing.position.set(0, 0.5, 0); glowRing.rotation.x = Math.PI / 2; glowRing.scale.setScalar(1 + 0.08 * Math.sin(lt * 8));
      emit(scent, lt, { t0: tl - 0.2, origin: V(0, 1.0, 0), dir: V(0, 1, 0), speed: 0.8, spread: 0.6, life: 1.4, box: V(0.8, 0.1, 0.8), seed: 7 }); }
    return camPush(lt, d, V(0, 1.9, 4.6), V(0.2, 1.6, 3.8), V(0, 0.6, 0), V(0, 0.6, 0), 40);
  },
  alcohol(lt, d, cue) {
    const tg = C(cue, 'grasa', 1.2), tt = C(cue, 't', 3.6), td = C(cue, 'deja', 5.7), t1 = tg + 1.2;
    if (lt < t1) { show(jar); jar.position.set(0, 0, 0); if (lt > tg - 0.2) { show(noCream); noCream.position.set(0, 0.6, 0.9); popIn(noCream, lt, tg - 0.2); }
      return { pos: V(0, 1.6, 4.0), tgt: V(0, 0.6, 0), fov: 40 }; }
    show(beaker); beaker.position.set(0, 0, 0); const fill = easeOut(prog(lt, t1, tt));
    if (lt < td - 0.5) { bFat.scale.y = 0.3; bAlc.position.y = 0.3; bAlc.scale.y = 0.001 + 0.7 * fill; }
    else { const s = easeIO(prog(lt, td - 0.5, td + 0.3)); bFat.scale.y = 0.3; bAlc.position.y = 0.3; bAlc.scale.y = 0.7; }
    if (lt < tt + 0.3) { show(alcBottle); alcBottle.position.set(-0.6, 2.2, 0); alcBottle.rotation.z = -2.0 * easeOut(prog(lt, t1, t1 + 0.4));
      emit(pour, lt, { t0: t1 + 0.3, t1: tt, origin: V(0.35, 2.0, 0), dir: V(0, -1, 0), speed: 1.2, spread: 0.05, life: 0.5, grav: 3, seed: 8 }); }
    else if (lt < td - 0.3) { show(stir); stir.position.set(Math.sin(lt * 7) * 0.3, 1.2, Math.cos(lt * 7) * 0.3); stir.rotation.z = Math.sin(lt * 7) * 0.2; }
    if (lt > td - 0.4) { show(arrUp, arrDn, tagOlor, tagGrasa); pointArrow(arrUp, V(1.6, 0.75, 0.3), V(0.85, 0.75, 0.3)); pointArrow(arrDn, V(1.6, 0.15, 0.3), V(0.85, 0.15, 0.3));
      tagOlor.position.set(1.25, 1.05, 0.5); tagGrasa.position.set(1.25, 0.45, 0.6); popIn(tagOlor, lt, td - 0.4); popIn(tagGrasa, lt, td - 0.2); }
    return camPush(lt, d - t1, V(0.4, 2.0, 6.8), V(0.45, 1.8, 6.2), V(0.4, 0.9, 0), V(0.45, 0.8, 0), 40);
  },
  absoluto(lt, d, cue) {
    const te = C(cue, 'evapora', 0.7), ts = C(cue, 'espesa', 3.1);
    show(hotPlate, beaker); hotPlate.position.set(0, 0, 0); beaker.position.set(0, 0.34, 0); bFat.scale.y = 0.001;
    bAlc.position.y = 0; bAlc.scale.y = lerp(0.7, 0.08, easeIO(prog(lt, te, ts))); bAlc.material.color.set(0xf3e6b8).lerp(new THREE.Color(AMBER), prog(lt, te, ts));
    emit(steam, lt, { t0: te, t1: ts, origin: V(0, 1.4, 0), dir: V(0, 1, 0), speed: 1.0, spread: 0.3, life: 1.2, grow: true, box: V(0.9, 0.1, 0.6), seed: 9 });
    if (lt > ts - 0.2) { show(smallVial); smallVial.position.set(1.05, 0, 0.6); popIn(smallVial, lt, ts - 0.2);
      show(thickDrop); const p = prog(lt, ts, ts + 0.9); thickDrop.position.set(1.05, lerp(1.8, 0.5, easeIn(p)), 0.6); thickDrop.scale.set(1, 1 + Math.sin(p * 6) * 0.25, 1); }
    return camPush(lt, d, V(0.4, 2.2, 6.4), V(0.5, 1.9, 5.8), V(0.4, 1.0, 0), V(0.5, 0.8, 0.2), 40);
  },
  carisimo(lt, d, cue) {
    const tt = C(cue, 't', 1.6), te = C(cue, 'enf', 4.2), tn = C(cue, 'nouse', 6.0);
    stack.forEach((c, i) => { const t0 = 0.1 + i * 0.35; if (lt < t0) return; show(c); c.position.set(0, 0, 0); dropIn(c, lt, t0, 3, 0.4); c.position.y = c.userData.p0.y + i * 0.2 + (c.position.y - c.userData.p0.y); });
    show(workClock); workClock.position.set(0.8, 2.95, 0.4); workClock.userData.set(lt * 3); popIn(workClock, lt, 0.4);
    if (lt > te - 0.2) { show(enfSign); enfSign.position.set(0, 2.2, 1.2); popIn(enfSign, lt, te - 0.2); }
    if (lt > tn - 0.3) emit(dust, lt, { t0: tn - 0.3, origin: V(0, 1.0, 0), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.2, box: V(1.8, 1.4, 1.0), seed: 10 });
    return camPush(lt, d, V(0, 2.6, 7.4), V(0.1, 2.4, 6.8), V(0, 1.5, 0), V(0, 1.5, 0), 40);
  },
  solvente(lt, d, cue) {
    const tt = C(cue, 't', 2.0), th = C(cue, 'horas', 3.7);
    show(tank); tank.position.set(-0.3, 0, -0.3); winFlowers.forEach((f, i) => { f.position.x = -0.2 + i * 0.2 + Math.sin(lt * 2 + i) * 0.15; f.rotation.z = lt * (i + 1); });
    tankFlowers.forEach((f, i) => { const t0 = 0.2 + i * 0.25; if (lt < t0 || lt > t0 + 0.8) return; show(f); const p = prog(lt, t0, t0 + 0.8); f.position.set(-0.3 + Math.sin(i) * 0.3, lerp(4.3, 3.0, p), -0.3); f.rotation.set(lt * 3, i, 0); });
    if (lt > th - 0.4) { show(workClock); workClock.position.set(0.85, 3.3, 0.8); popIn(workClock, lt, th - 0.4); workClock.userData.set(lt * 4); }
    return camPush(lt, d, V(0.2, 3.0, 7.6), V(0.3, 2.7, 6.8), V(0, 2.0, 0), V(0.1, 1.9, 0), 40);
  },
  concreto(lt, d, cue) {
    const tp = C(cue, 'pasta', 0.8), ta = C(cue, 'abs', 5.2);
    show(concrete); concrete.position.set(0, 0, 0); popIn(concrete, lt, tp - 0.3);
    if (lt > ta - 0.9) { show(arrowAlc); pointArrow(arrowAlc, V(0.4, 1.1, 0.4), V(1.25, 1.1, 0.4)); arrowAlc.scale.setScalar(easeOut(prog(lt, ta - 0.9, ta - 0.6)));
      show(smallVial); smallVial.position.set(1.7, 0, 0.3); popIn(smallVial, lt, ta - 0.4); }
    const p = easeIO(prog(lt, ta - 1.0, ta));
    return { pos: lerpV(V(0, 1.8, 3.8), V(0.85, 2.1, 6.0), p), tgt: lerpV(V(0, 0.4, 0), V(0.85, 0.6, 0.2), p), fov: 40 };
  },
  final(lt, d, cue) {
    const tk = C(cue, 'kilo', 1.0), tt = C(cue, 't', 3.1);
    show(smallVial); smallVial.position.set(0, 0, 1.4); popIn(smallVial, lt, 0.1); show(kgTag); kgTag.position.set(0, 1.45, 1.5); popIn(kgTag, lt, tk);
    show(pile); pile.position.set(0, 0, -0.8); const g = easeOut(prog(lt, tk + 0.4, tt + 0.8)); pile.scale.set(0.2 + g * 1.0, 0.05 + g * 1.7, 0.2 + g * 1.0);
    emit(rain, lt, { t0: tk + 0.4, origin: V(0, 5.2, -0.8), dir: V(0, -1, 0), speed: 2.4, spread: 0.2, life: 1.0, box: V(2.4, 0.2, 1.2), seed: 11 });
    return camPush(lt, d, V(0, 1.6, 5.8), V(0, 2.6, 7.4), V(0, 0.9, 0), V(0, 1.4, 0), 40);
  },
};

// ------------------------------------------------------------------ render
const outline = new OutlineEffect(renderer, { defaultThickness: 0.0065, defaultColor: [0.08, 0.08, 0.08], defaultAlpha: 1 });
floor.material.userData.outlineParameters = { visible: false };
function beatAt(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return B[i]; }
function drawTitle(text, color, a) {   // título grande arriba, con «pop»
  if (!text || a <= 0) return;
  const s = 1 + 0.35 * (1 - easeOut(a / 0.18)); const al = clamp(a / 0.1);
  const lines = text.split('\n');
  let size = 150; ctx.font = `${size}px Anton`;
  while (Math.max(...lines.map(l => ctx.measureText(l).width)) > 960 && size > 60) { size -= 4; ctx.font = `${size}px Anton`; }
  ctx.save(); ctx.globalAlpha = al; ctx.translate(W / 2, 250); ctx.scale(s, s);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * size * 1.08;
    ctx.lineWidth = 18; ctx.strokeStyle = '#f2ecdf'; ctx.strokeText(l, 0, y);
    ctx.fillStyle = color === 'r' ? '#e0342a' : '#1c1c1c'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
window.renderAt = t => {
  resetWorld();
  const b = beatAt(t), lt = t - b.start, d = b.end - b.start;
  const cue = {}; for (const [k, v] of Object.entries(b.cues || {})) cue[k] = v - b.start;
  const cam = SCENES[b.scene](lt, d, cue, t, b);
  camera.fov = cam.fov || 38; camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
  outline.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0);
  drawTitle(b.title, b.color, t - b.titleAt);
  return out2d.toDataURL('image/jpeg', 0.95);
};
window.ready = true;
