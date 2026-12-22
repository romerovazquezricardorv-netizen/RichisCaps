// Escena generada con armar_fab.sh. No editar a mano: se edita partes_fab/frasco.js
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

// ================================================================== VIDEO 2: EL FRASCO DE VIDRIO, PIEZA POR PIEZA
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
{ const pl = plate('PIEZA × PIEZA', 1.3); pl.position.set(0, 0.11, 1.215); stand.add(pl); }
const Y0 = stand.userData.topY;
TEX.arena = canvasTex(512, 512, (x, w, h) => { const r = rng(41); x.fillStyle = '#e6c88e'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? 'rgba(150,110,50,0.5)' : 'rgba(255,245,210,0.6)'; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2.2, 0, 7); x.fill(); } }, [2, 2]);
TEX.ladrillo = canvasTex(512, 512, (x, w, h) => { const r = rng(42); x.fillStyle = '#d9d0c0'; x.fillRect(0, 0, w, h);
  for (let row = 0; row < 8; row++) for (let c = -1; c < 5; c++) { const bx = c * 128 + (row % 2) * 64, by = row * 64;
    x.fillStyle = `rgb(${190 + r() * 30},${80 + r() * 20},${55 + r() * 15})`; x.fillRect(bx + 5, by + 5, 118, 54);
    x.strokeStyle = 'rgba(40,20,10,0.5)'; x.lineWidth = 3; x.strokeRect(bx + 5, by + 5, 118, 54); } });
TEX.billete = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#7cc47a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1e5a2a'; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 24);
  x.fillStyle = '#1e5a2a'; x.font = '150px Anton'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('$', w / 2, h / 2 + 6);
  x.beginPath(); x.arc(80, h / 2, 40, 0, 7); x.stroke(); x.beginPath(); x.arc(w - 80, h / 2, 40, 0, 7); x.stroke(); });
TEX.hielo = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#cfeefa'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(30, 60); x.lineTo(120, 30); x.moveTo(40, 200); x.lineTo(90, 140); x.stroke(); });

// ---- arena
const sandPile = reg(lathe([[1.25, 0], [1.15, 0.15], [0.8, 0.6], [0.35, 0.98], [0.001, 1.05]], toon(0xffffff, { map: TEX.arena })));
sandPile.position.y = Y0;
const grains = makeEmitter(60, 0xe6c88e, 0.04, { line: true });
// ---- crisol, fuego y medidor
const crucible = reg(new THREE.Group());
const cruBody = lathe([[0.001, 0], [0.9, 0], [1.0, 0.15], [1.05, 1.3], [0.95, 1.32], [0.88, 0.2], [0.001, 0.2]], COL.GRIS);
const melt = cyl(0.86, 0.8, 0.9, 0xe6c88e, 40); melt.position.y = 0.66;
const MELT = melt.material = new THREE.MeshToonMaterial({ color: 0xffffff, map: TEX.arena, gradientMap, emissive: 0x000000 }); hatch(MELT);
crucible.add(cruBody, melt); crucible.position.y = Y0 + 0.75;
const legs = reg(new THREE.Group()); [[-1, -1], [1, -1], [0, 1]].forEach(([a, b]) => { const l = cyl(0.05, 0.05, 0.85, COL.ACERO, 8); l.position.set(a * 0.75, Y0 + 0.42, b * 0.6); legs.add(l); });
const flames = [0, 1, 2, 3, 4].map(i => { const f = reg(makeFlame(1.0)); f.position.set((i - 2) * 0.38, Y0 + 0.02, (i % 2) * 0.25 - 0.1); return f; });
const gauge = reg(makeGauge('°C')); gauge.position.set(1.3, Y0 + 2.75, 0.9); gauge.rotation.y = -0.25;
const gaugeTxt = { 1700: reg(label('1,700 °C', 1.3, { bg: '#ffffff', color: '#e0342a' })), 1500: reg(label('1,500 °C', 1.3, { bg: '#ffffff', color: '#1c1c1c' })) };
Object.values(gaugeTxt).forEach(l => l.position.set(1.3, Y0 + 1.95, 0.95));
const SAND = new THREE.Color(0xffffff), HOT = new THREE.Color(0xff7a1a);
// ---- dinero que se quema
const bills = [0, 1, 2, 3, 4, 5].map(i => reg(box(0.9, 0.03, 0.45, toon(0xffffff, { map: TEX.billete }), 0.01)));
const smoke = makeEmitter(30, 0x8a8a8a, 0.16, { line: true });
// ---- costal
function makeSack(text, color = 0xf3ecd9) {
  const g = new THREE.Group();
  const b = box(1.1, 1.4, 0.7, color, 0.3); b.position.y = 0.7;
  const top = box(0.7, 0.3, 0.45, color, 0.12); top.position.y = 1.5; top.rotation.z = 0.2;
  const tie = tor(0.24, 0.04, COL.MADERA); tie.rotation.x = Math.PI / 2; tie.position.y = 1.36;
  const l = label(text, 0.85, { bg: '#ffffff' }); l.position.set(0, 0.75, 0.36);
  g.add(b, top, tie, l); return g;
}
const sackSosa = reg(makeSack('SOSA')), sackCal = reg(makeSack('CAL', 0xdfe6ea));
const powder = makeEmitter(50, 0xffffff, 0.05, { line: true });
// ---- hielo con sal (analogía)
const ice = reg(box(1.3, 1.3, 1.3, toon(0xffffff, { map: TEX.hielo }), 0.18)); ice.position.y = 0.65;
const puddle = reg(mesh(new THREE.CircleGeometry(1.2, 40), toon(0xa9dcf2, { noLine: true }))); puddle.rotation.x = -Math.PI / 2; puddle.position.y = 0.015;
const salt = makeEmitter(40, 0xffffff, 0.035, { line: true });
// ---- bloque de vidrio y agua
const block = reg(box(1.5, 1.1, 1.0, glassMat(0x9fdcf0, 0.55), 0.12)); block.position.y = Y0 + 0.55;
const blockF = glassFrame(1.5, 1.1, 1.0, 0.12); block.add(blockF);
const drops = makeEmitter(12, 0x6cc3ee, 0.08, { line: true });
const hammer = reg(new THREE.Group());
{ const h = box(0.12, 1.6, 0.12, COL.MADERA, 0.04); h.position.y = 0.8; const hd = box(0.7, 0.32, 0.32, COL.ACERO, 0.05); hd.position.y = 1.6; hammer.add(h, hd); }
const clang = [0, 1, 2, 3, 4].map(() => reg(box(0.3, 0.05, 0.05, COL.NEGRO, 0.02)));
// ---- horno
const furnace = reg(new THREE.Group());
{ const b = box(3.0, 2.6, 2.0, toon(0xffffff, { map: TEX.ladrillo }), 0.1); b.position.y = 1.3;
  const mouth = mesh(new THREE.CircleGeometry(0.62, 40, 0, Math.PI), flat(0xffa133)); mouth.position.set(0, 1.0, 1.01);
  const mouthB = mesh(new THREE.PlaneGeometry(1.24, 0.5), flat(0xffa133)); mouthB.position.set(0, 0.75, 1.01);
  const ch = cyl(0.3, 0.35, 1.6, COL.GRIS, 24); ch.position.set(0.8, 3.3, -0.3);
  const spout = cyl(0.18, 0.12, 0.5, COL.ACERO, 20); spout.position.set(0, 2.0, 1.15); spout.rotation.x = 0.6;
  furnace.add(b, mouth, mouthB, ch, blob(2.2)); }
furnace.position.set(0, 0, -1.2);
const furnSmoke = makeEmitter(20, 0x9a9a9a, 0.22, { line: true });
const GOB = new THREE.MeshToonMaterial({ color: 0xff8a1a, emissive: 0xff5a00, emissiveIntensity: 0.6, gradientMap });
const gob = reg(sph(0.32, GOB));
// ---- molde y botella
const BOT_PROFILE = [[0.001, 0], [0.78, 0], [0.85, 0.08], [0.88, 1.5], [0.8, 1.72], [0.35, 1.95], [0.3, 2.25], [0.34, 2.32], [0.001, 2.32]];
const GLASS_OP = toon(0xbfe6f5);
const bottle = reg(lathe(BOT_PROFILE, GLASS_OP, 48));
const hotBottle = reg(lathe(BOT_PROFILE, GOB, 48));
[bottle, hotBottle].forEach(b => { const s1 = mesh(new THREE.PlaneGeometry(0.12, 1.1), flat(0xffffff, { transparent: true, opacity: 0.8 })); s1.position.set(-0.45, 0.85, 0.76); s1.rotation.y = -0.5; b.add(s1); });
const moldL = reg(box(1.1, 2.7, 1.9, COL.ACERO, 0.1)), moldR = reg(box(1.1, 2.7, 1.9, COL.ACERO, 0.1));
const airArrow = reg(makeArrow(COL.AGUA, 0.8, 0.13));
const cracks = reg(new THREE.Group());
[[[-0.3, 1.3], [-0.1, 1.0], [-0.25, 0.75], [0.05, 0.45]], [[0.35, 1.2], [0.2, 0.95], [0.4, 0.7]], [[-0.1, 1.7], [0.1, 1.5], [-0.05, 1.3]]].forEach(pts => {
  cracks.add(tube(pts.map(([x, y]) => [x, y, 0.9]), 0.03, flat(0x1c1c1c), 24)); });
const coldArrows = [0, 1, 2].map(() => reg(makeArrow(0x4aa8e8, 0.6, 0.1))), hotArrows = [0, 1].map(() => reg(makeArrow(COL.ROJO, 0.5, 0.1)));
// ---- banda y túnel de recocido
const belt = reg(new THREE.Group());
{ const b = box(12, 0.18, 1.4, COL.NEGRO, 0.06); b.position.y = 0.95; belt.add(b);
  for (let i = -5; i <= 5; i++) { const r = cyl(0.12, 0.12, 1.5, COL.ACERO, 16); r.rotation.x = Math.PI / 2; r.position.set(i * 1.1, 0.8, 0); belt.add(r); }
  [-5, 0, 5].forEach(x => [-0.6, 0.6].forEach(z => { const l = box(0.15, 0.8, 0.15, COL.AZUL, 0.03); l.position.set(x, 0.4, z); belt.add(l); })); }
const tunnel = reg(new THREE.Group());
{ const t = box(4, 2.2, 2.0, toon(0xffffff, { map: TEX.ladrillo }), 0.12); t.position.y = 2.05;
  const roof = box(4.3, 0.2, 2.2, COL.GRIS, 0.05); roof.position.y = 3.2;
  tunnel.add(t, roof);
  [-2.01, 2.01].forEach(x => { const m = mesh(new THREE.PlaneGeometry(1.6, 1.0), flat(0xffa133)); m.position.set(x, 1.55, 0); m.rotation.y = x < 0 ? -Math.PI / 2 : Math.PI / 2; tunnel.add(m); });
  [-1.2, 0, 1.2].forEach(x => { const w = mesh(new THREE.CircleGeometry(0.32, 32), flat(0xffa133)); w.position.set(x, 2.25, 1.01); const r = tor(0.33, 0.05, COL.NEGRO); r.position.set(x, 2.25, 1.02); tunnel.add(w, r); });
  for (let i = 0; i < 3; i++) { const c = cyl(0.14, 0.16, 0.7, COL.GRIS, 16); c.position.set(-1 + i, 3.6, -0.3); tunnel.add(c); } }
const tunSmoke = makeEmitter(24, 0x9a9a9a, 0.18, { line: true });
const beltBottles = [0, 1, 2, 3, 4, 5, 6].map(() => { const b = reg(lathe(BOT_PROFILE, GLASS_OP, 32)); b.scale.setScalar(0.5); return b; });
const beltHot = [0, 1, 2, 3, 4, 5, 6].map(() => { const b = reg(lathe(BOT_PROFILE, GOB, 32)); b.scale.setScalar(0.5); return b; });
// ---- corte del fondo grueso
const half = reg(new THREE.Group());
{ const prof = [[0.001, 0], [0.78, 0], [0.85, 0.08], [0.88, 1.5], [0.8, 1.72], [0.35, 1.95], [0.3, 2.25], [0.22, 2.25], [0.26, 1.93], [0.7, 1.68], [0.76, 1.5], [0.74, 0.55], [0.001, 0.55]];
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 48, 0, Math.PI), toon(0xbfe6f5, { side: THREE.DoubleSide }));
  const cut = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([...prof.map(p => new THREE.Vector2(p[0], p[1])), ...prof.slice().reverse().map(p => new THREE.Vector2(-p[0], p[1]))])), toon(0x8fcbe3, { side: THREE.DoubleSide }));
  m.rotation.y = Math.PI / 2; half.add(m, cut);
  const base = box(1.5, 0.5, 0.02, toon(0x5fb0d6, { noLine: true }), 0.01); base.position.set(0, 0.28, 0.02); half.add(base); }
const thick = reg(makeArrow(COL.ROJO, 0.4, 0.09)), thick2 = reg(makeArrow(COL.ROJO, 0.4, 0.09));
const sparkles = makeEmitter(24, 0xffe14a, 0.06, { line: true });
// ---- revisión
const scanner = reg(new THREE.Group());
{ const l = box(0.25, 3.2, 0.25, COL.AZUL, 0.05), r = box(0.25, 3.2, 0.25, COL.AZUL, 0.05), t = box(2.0, 0.4, 0.5, COL.AZUL, 0.08);
  l.position.set(-0.95, 1.6, 0); r.position.set(0.95, 1.6, 0); t.position.set(0, 3.2, 0);
  const cam = box(0.45, 0.35, 0.45, COL.NEGRO, 0.06); cam.position.set(0, 2.85, 0.2); const lens = cyl(0.12, 0.12, 0.1, COL.LIMA, 20); lens.rotation.x = Math.PI / 2; lens.position.set(0, 2.85, 0.47);
  scanner.add(l, r, t, cam, lens); }
const beam = reg(mesh(new THREE.PlaneGeometry(1.7, 1.8), flat(0xe0342a, { transparent: true, opacity: 0.28, side: THREE.DoubleSide })));
const badMark = reg(tor(0.45, 0.05, flat(0xe0342a)));
const bubbleDot = reg(sph(0.1, flat(0xffffff)));
const pusher = reg(new THREE.Group()); { const a = box(1.2, 0.2, 0.2, COL.ROJO, 0.04); a.position.x = 0.6; const p = box(0.1, 0.6, 0.7, COL.ROJO, 0.03); p.position.x = 1.2; pusher.add(a, p); }
// ---- final
const capGold = reg(new THREE.Group()); { const c = cyl(0.42, 0.42, 0.7, COL.ORO, 40); c.position.y = 2.65; capGold.add(c); }
const finLabel = reg(perfumeLabel(0.9, 0.5)); finLabel.position.set(0, Y0 + 0.8, 0.89);
const trio = [['ARENA', 0xffffff, TEX.arena], ['SOSA', 0xf3ecd9], ['CAL', 0xdfe6ea]].map(([t, c, m], i) => {
  const g = new THREE.Group(); const p = lathe([[0.55, 0], [0.5, 0.1], [0.3, 0.42], [0.001, 0.5]], m ? toon(0xffffff, { map: m }) : toon(c)); g.add(p);
  const l = label(t, 0.8, { bg: '#ffffff' }); l.position.set(0, -0.15, 0.6); g.add(l); return reg(g); });

const C0 = V(0, Y0 + 1.6, 0);
function std(lt, d, near = 7.2, far = 9.4, ty = Y0 + 1.5) { return camPush(lt, d, V(0, ty + 1.1, far), V(0.2, ty + 0.9, near), V(0, ty, 0), V(0, ty, 0)); }
function fire(lt, n = 5) { flames.forEach((f, i) => { if (i < n) { show(f); flicker(f, lt, i); } }); }
function setGauge(p) { show(gauge); gauge.userData.set(p); }

const SCENES = {
  gancho(lt, d, cue) {
    show(stand, sandPile); sandPile.scale.set(1, 0.6 + 0.4 * easeOut(lt / 2), 1);
    emit(grains, lt, { t0: 0, origin: V(0, Y0 + 3.6, 0), dir: V(0, -1, 0), speed: 2.4, spread: 0.08, life: 1.1, box: V(0.3, 0.1, 0.3), seed: 2 });
    return camOrbit(lt, d, V(0, Y0 + 1.0, 0), 7.2, -0.4, 0.3, 1.6, 40);
  },
  calor(lt, d, cue) {
    show(stand, crucible, legs); fire(lt);
    const tv = C(cue, 'vidrio', 1.4); const h = easeIO(prog(lt, tv - 0.3, tv + 0.9));
    MELT.color.copy(SAND).lerp(HOT, h); MELT.map = h > 0.5 ? null : TEX.arena; MELT.emissive.set(h > 0.5 ? 0xff4a00 : 0x000000); MELT.emissiveIntensity = h * 0.6; MELT.needsUpdate = true;
    setGauge(easeIO(prog(lt, 0.2, C(cue, 't', 2.5))));
    if (lt > C(cue, 't', 2.5)) popIn(gaugeTxt[1700], lt, C(cue, 't', 2.5));
    return std(lt, d, 6.6, 8.6);
  },
  caro(lt, d, cue) {
    show(stand, crucible, legs); fire(lt); setGauge(1); MELT.color.copy(HOT); MELT.map = null; MELT.emissive.set(0xff4a00); MELT.emissiveIntensity = 0.6; MELT.needsUpdate = true;
    bills.forEach((b, i) => { const t0 = 0.1 + i * 0.25; if (lt < t0) return; const p = prog(lt, t0, t0 + 0.9);
      show(b); b.position.set(Math.sin(i * 2.3) * 0.6, lerp(Y0 + 4.2, Y0 + 0.3, easeIn(p)), Math.cos(i * 1.7) * 0.3); b.rotation.set(lt * 2 + i, i, Math.sin(lt * 3 + i) * 0.5);
      b.scale.setScalar(p > 0.85 ? Math.max(0.001, (1 - p) / 0.15) : 1); });
    emit(smoke, lt, { t0: 0.6, origin: V(0, Y0 + 0.6, 0), dir: V(0, 1, 0), speed: 1.2, spread: 0.4, life: 1.6, grow: true, seed: 3 });
    return std(lt, d, 7.0, 8.8, Y0 + 1.8);
  },
  sosa(lt, d, cue) {
    const ts = C(cue, 'sal', 1.6), th = C(cue, 'hielo', 2.4);
    if (lt > ts - 0.1 && lt < th + 1.0) {   // analogía: sal sobre hielo
      show(ice, puddle); const m = prog(lt, ts, th + 1.0);
      ice.scale.set(1 - m * 0.15, 1 - m * 0.4, 1 - m * 0.15); ice.position.y = 0.65 * (1 - m * 0.4); puddle.scale.setScalar(0.4 + m * 0.9);
      emit(salt, lt, { t0: ts - 0.1, origin: V(0, 2.6, 0), dir: V(0, -1, 0), speed: 2, spread: 0.15, life: 0.9, box: V(0.4, 0.1, 0.4), seed: 4 });
      return { pos: V(1.2, 2.2, 4.2), tgt: V(0, 0.6, 0), fov: 40 };
    }
    show(stand, crucible, legs); fire(lt); MELT.color.copy(SAND); MELT.map = TEX.arena; MELT.emissive.set(0); MELT.emissiveIntensity = 0; MELT.needsUpdate = true;
    const tt = C(cue, 't', 0.6); slideIn(sackSosa, lt, tt, V(-3, 1, 0), 0.5); sackSosa.position.set(-1.0, Y0 + 2.1, 0); sackSosa.rotation.z = -1.1 * easeOut(prog(lt, tt + 0.3, tt + 0.7));
    if (lt < tt) sackSosa.visible = false;
    emit(powder, lt, { t0: tt + 0.5, origin: V(-0.2, Y0 + 2.4, 0), dir: V(0.3, -1, 0), speed: 2, spread: 0.12, life: 0.7, seed: 5 });
    setGauge(lerp(1, 0.7, easeIO(prog(lt, tt + 0.6, tt + 1.4))));
    return std(lt, d, 7.0, 8.8, Y0 + 1.8);
  },
  disuelve(lt, d, cue) {
    show(stand, block); const ta = C(cue, 'agua', 0.8);
    emit(drops, lt, { t0: ta - 0.3, origin: V(0, Y0 + 3.5, 0), dir: V(0, -1, 0), speed: 0.5, spread: 0.05, life: 1.0, grav: 4, box: V(1.0, 0.1, 0.5), seed: 6 });
    const m = easeIO(prog(lt, ta, d)); block.scale.set(1 - m * 0.35, 1 - m * 0.55, 1 - m * 0.35); block.position.y = Y0 + 0.55 * (1 - m * 0.55);
    show(puddle); puddle.position.y = Y0 + 0.01; puddle.scale.setScalar(0.3 + m * 0.8);
    return std(lt, d, 5.8, 7.0, Y0 + 0.9);
  },
  cal(lt, d, cue) {
    show(stand, block); const tt = C(cue, 't', 0.4), td = C(cue, 'duro', 1.4);
    if (lt < td - 0.2) { slideIn(sackCal, lt, tt, V(-3, 1, 0), 0.4); sackCal.position.set(-1.0, Y0 + 1.7, 0); sackCal.rotation.z = -1.1 * easeOut(prog(lt, tt + 0.2, tt + 0.6)); if (lt < tt) sackCal.visible = false;
      emit(powder, lt, { t0: tt + 0.4, origin: V(-0.2, Y0 + 2.0, 0), dir: V(0.3, -1, 0), speed: 2, spread: 0.12, life: 0.6, seed: 7 }); }
    else { show(hammer); const ph = ((lt - td) % 0.9) / 0.9; const sw = ph < 0.35 ? easeIn(ph / 0.35) : 1 - easeOut((ph - 0.35) / 0.65);
      hammer.position.set(1.6, Y0 + 0.2, 0.3); hammer.rotation.z = lerp(-0.2, 0.95, sw);
      if (ph > 0.33 && ph < 0.6) clang.forEach((c, i) => { show(c); const a = i / 5 * Math.PI + 0.2, k = (ph - 0.33) / 0.27; c.position.set(Math.cos(a) * (0.9 + k * 0.5) + 0.3, Y0 + 1.2 + Math.sin(a) * (0.5 + k * 0.4), 0.6); c.rotation.z = a; }); }
    return std(lt, d, 5.8, 7.0, Y0 + 1.0);
  },
  gota(lt, d, cue) {
    show(furnace); emit(furnSmoke, lt, { t0: -3, origin: V(0.8, 4.2, -1.5), dir: V(0.1, 1, 0), speed: 0.9, spread: 0.3, life: 2.2, grow: true, seed: 8 });
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    const tg = C(cue, "t", 2.0); setGauge(0.78); gauge.position.set(2.1, 3.2, 0.8);
    popIn(gaugeTxt[1500], lt, C(cue, 'horno', 0.5) + 0.4); gaugeTxt[1500].position.set(2.1, 2.4, 0.85);
    if (lt > tg - 0.4) { show(gob); const p = prog(lt, tg - 0.4, tg + 0.8); gob.position.set(0, lerp(1.95, 0.35, easeIn(p)), 1.35); gob.scale.set(1 - 0.25 * Math.sin(p * 3), 1 + 0.5 * Math.sin(p * 3), 1 - 0.25 * Math.sin(p * 3)); }
    const close = easeIO(prog(lt, tg - 0.5, tg));
    return { pos: lerpV(V(0, 2.6, 9.5), V(0.4, 1.6, 5.2), close), tgt: lerpV(V(0, 2.0, 0), V(0, 1.2, 1.0), close), fov: 40 };
  },
  molde(lt, d, cue) {
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    show(stand); const tm = C(cue, "t", 0.5), ta = C(cue, "aire", 1.6), tgl = C(cue, 'globo', 2.4);
    const cl = easeOut(prog(lt, tm, tm + 0.5)); const op = easeIO(prog(lt, d - 0.9, d - 0.3));
    show(moldL, moldR); moldL.position.set(lerp(-2.2, -0.56, cl) - op * 1.6, Y0 + 1.35, 0); moldR.position.set(lerp(2.2, 0.56, cl) + op * 1.6, Y0 + 1.35, 0);
    show(hotBottle); hotBottle.position.y = Y0; const inf = easeOut(prog(lt, ta, tgl + 0.4));
    hotBottle.scale.set(lerp(0.3, 1, inf), lerp(0.6, 1, inf), lerp(0.3, 1, inf));
    if (lt > ta - 0.2 && lt < tgl + 0.6) { show(airArrow); pointArrow(airArrow, V(0, Y0 + 4.2, 0.2), V(0, Y0 + 2.8, 0.2)); }
    return std(lt, d, 6.4, 8.0, Y0 + 1.4);
  },
  truena(lt, d, cue) {
    show(stand, hotBottle); hotBottle.position.y = Y0; const tf = C(cue, 'fuera', 1.6), tdn = C(cue, 'dentro', 2.6), tt = C(cue, 't', 1.0);
    GOB.color.set(0xff8a1a).lerp(new THREE.Color(0xbfe6f5), easeIO(prog(lt, 0, tt))); GOB.emissiveIntensity = 0.6 * (1 - prog(lt, 0, tt));
    if (lt > tt) { show(cracks); cracks.position.y = Y0; cracks.scale.setScalar(easeOut(prog(lt, tt, tt + 0.25))); shake(hotBottle, lt - tt, 0.03 * Math.max(0, 1 - (lt - tt) * 2), 50); }
    coldArrows.forEach((a, i) => { if (lt < tf) return; show(a); const y = Y0 + 0.6 + i * 0.6; pointArrow(a, V(-2.0, y, 0.3), V(-1.0, y, 0.3)); });
    hotArrows.forEach((a, i) => { if (lt < tdn) return; show(a); const y = Y0 + 0.7 + i * 0.7; pointArrow(a, V(-0.25, y, 1.0), V(0.3, y, 1.0)); });
    return std(lt, d, 5.6, 6.8, Y0 + 1.2);
  },
  recocido(lt, d, cue) {
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    show(belt, tunnel); tunnel.position.set(0, 0, 0);
    for (let i = 0; i < 7; i++) { const x = -6 + ((lt * 0.9 + i * 1.8) % 12.6); const hot = x < 0.3;
      const b = hot ? beltHot[i] : beltBottles[i]; show(b); b.position.set(x, 1.04, 0); }
    emit(tunSmoke, lt, { t0: -3, origin: V(0, 4.0, -0.3), dir: V(0, 1, 0), speed: 0.8, spread: 0.3, life: 2, grow: true, box: V(2.2, 0.1, 0.1), seed: 13 });
    return camPush(lt, d, V(-2.6, 3.4, 11.5), V(-1.8, 3.1, 10.0), V(-1.4, 1.5, 0), V(-0.8, 1.5, 0), 40);
  },
  fondo(lt, d, cue) {
    show(stand, half); half.position.y = Y0; half.rotation.y = 0;
    const tm = C(cue, 'mano', 1.2), tl = C(cue, 'lujo', 2), tv = C(cue, 'voltea', 2.8);
    show(thick, thick2); pointArrow(thick, V(1.3, Y0 + 0.28, 0.1), V(0.9, Y0 + 0.28, 0.1)); pointArrow(thick2, V(-1.3, Y0 + 0.28, 0.1), V(-0.9, Y0 + 0.28, 0.1));
    thick.scale.setScalar(easeOut(prog(lt, 0.2, 0.5))); thick2.scale.setScalar(thick.scale.x);
    if (lt > tl) emit(sparkles, lt, { t0: tl, origin: V(0, Y0 + 1.2, 0.3), dir: V(0, 1, 0), speed: 0.6, spread: 1.2, life: 0.9, box: V(1.6, 1.6, 0.4), seed: 9 });
    if (lt > tv) { const p = prog(lt, tv, tv + 1.4); half.rotation.z = Math.sin(p * Math.PI * 3) * 0.32 * (1 - p); }
    return std(lt, d, 5.6, 6.6, Y0 + 1.1);
  },
  revision(lt, d, cue) {
    show(belt, scanner); scanner.position.set(0, 0.95, 0); show(beam); beam.position.set(0, 2.3, 0.05); beam.material.opacity = 0.18 + 0.12 * Math.sin(lt * 12);
    const tb = C(cue, 'burbuja', 1.8);
    for (let i = 0; i < 5; i++) { const x = -5 + ((lt * 1.1 + i * 2.4) % 12); const b = beltBottles[i]; show(b); b.position.set(x, 1.04, 0);
      if (i === 2 && lt > tb - 0.6) { b.position.x = 0.0; if (lt > tb + 0.6) { const p = easeOut(prog(lt, tb + 0.6, tb + 1.1)); b.position.z = -p * 2.5; b.rotation.x = -p * 0.6; }
        show(bubbleDot, badMark); bubbleDot.position.set(b.position.x + 0.1, 1.04 + 0.7, b.position.z + 0.45); badMark.position.set(b.position.x, 1.75, b.position.z + 0.6); badMark.scale.setScalar(spring(prog(lt, tb - 0.2, tb + 0.3)));
        show(pusher); pusher.position.set(-0.3, 1.5, 1.4 + 0.0); pusher.rotation.y = Math.PI / 2; pusher.position.z = lerp(2.4, 0.9, easeOut(prog(lt, tb + 0.4, tb + 0.7))); } }
    return camPush(lt, d, V(1.6, 2.8, 7.2), V(0.8, 2.4, 6.0), V(0, 1.6, 0), V(0, 1.6, 0), 40);
  },
  final(lt, d, cue) {
    show(stand, bottle, capGold, finLabel); bottle.position.y = Y0; capGold.position.y = Y0 - 0.0; bottle.rotation.y = capGold.rotation.y = lt * 0.4;
    const tr = C(cue, 'trio', 1.2), tf = C(cue, 't', 2.5);
    trio.forEach((g, i) => { g.position.set((i - 1) * 1.25, Y0 + 3.4, 0.6); popIn(g, lt, tr - 0.9 + i * 0.3); if (lt > tf) g.scale.multiplyScalar(Math.max(0.001, 1 - (lt - tf) * 2)); });
    if (lt > tf) { flames.forEach((f, i) => { show(f); const a = (i / 5) * Math.PI * 2 + 0.6; f.position.set(Math.cos(a) * 1.45, Y0 - 0.02, Math.sin(a) * 1.0); f.scale.copy(f.userData.s0).multiplyScalar(spring(prog(lt, tf, tf + 0.4))); flicker(f, lt, i); }); }
    return camOrbit(lt, d, V(0, Y0 + 1.7, 0), 7.6, 0.25, -0.25, 1.0, 40);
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
