// Escena generada con armar_est.sh. No editar a mano: se edita partes_est/e01_gas.js
const ESTILO = 'pixel';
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

// ganchos de estilo (los videos de estilos los rellenan; en «fab» quedan vacíos)
let MATHOOK = null, GLASSHOOK = null, MESHHOOK = null, SEGK = 1, EMITGEO = null;
const segs = (n, min = 3) => Math.max(min, Math.round(n * SEGK));
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: typeof ESTILO !== 'undefined' && ESTILO !== 'fab' });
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
  if (MATHOOK) { const k = 'H' + color + JSON.stringify(Object.keys(o).map(k => [k, o[k] && o[k].uuid ? o[k].uuid : o[k]])); if (_mats.has(k)) return _mats.get(k); const m = MATHOOK(color, o); m.userData.col = color; _mats.set(k, m); return m; }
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
  if (GLASSHOOK) { const m = GLASSHOOK(color, opacity); m.userData.col = color; m.userData.glass = true; return m; }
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
function mesh(geo, mat, x = 0, y = 0, z = 0, prim = null) { const m = new THREE.Mesh(geo, typeof mat === 'number' ? toon(mat) : mat); m.position.set(x, y, z); m.userData.prim = prim; if (MESHHOOK) MESHHOOK(m); return m; }
const box = (w, h, d, mat, r = 0.06) => mesh(SEGK < 1 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat, 0, 0, 0, { t: 'box', w, h, d });
const cyl = (rt, rb, h, mat, seg = 40) => mesh(new THREE.CylinderGeometry(rt, rb, h, segs(seg, 5)), mat, 0, 0, 0, { t: 'cyl', rt, rb, h });
const sph = (r, mat, seg = 32) => mesh(new THREE.SphereGeometry(r, segs(seg, 6), Math.max(SEGK < 1 ? 4 : 8, segs(seg / 2, 4))), mat, 0, 0, 0, { t: 'sph', r });
const tor = (r, t, mat, seg = 48) => mesh(new THREE.TorusGeometry(r, t, segs(12, 4), segs(seg, 8)), mat, 0, 0, 0, { t: 'tor', r, tt: t });
const lathe = (pts, mat, seg = 48) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), segs(seg, 6)), mat, 0, 0, 0, { t: 'lathe', pts });
function grp(...kids) { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; }
function tube(points, r, mat, seg = 64) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => Array.isArray(p) ? V(...p) : p));
  return mesh(new THREE.TubeGeometry(curve, segs(seg, 8), r, segs(12, 4), false), mat, 0, 0, 0, { t: 'tube', curve, r });
}
function helix(r, h, turns, tubeR, mat) {
  const pts = []; for (let i = 0; i <= turns * 40; i++) { const a = i / 40 * Math.PI * 2; pts.push(V(Math.cos(a) * r, i / (turns * 40) * h, Math.sin(a) * r)); }
  const curve = new THREE.CatmullRomCurve3(pts);
  return mesh(new THREE.TubeGeometry(curve, turns * 40, tubeR, segs(8, 4), false), mat, 0, 0, 0, { t: 'tube', curve, r: tubeR });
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
  const im = new THREE.InstancedMesh(o.geo || (EMITGEO ? EMITGEO(r) : new THREE.SphereGeometry(r, segs(12, 5), segs(8, 4))), mat, n);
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

// ================================================================== CAPA DE ESTILOS (10 looks sobre el mismo motor)
// ESTILO viene de la primera línea del archivo armado. Cada estilo define materiales, fondo 2D, efectos y títulos.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FUENTES = { pixel: 'pixel.ttf', caveat: 'caveat.ttf', audiowide: 'audiowide.ttf', bangers: 'bangers.ttf', fredoka6: 'fredoka6.ttf', fredoka7: 'fredoka7.ttf', poppins3: 'poppins3.ttf', montserrat3: 'montserrat3.ttf' };
for (const [n, f] of Object.entries(FUENTES)) { const ff = new FontFace(n, `url(/escena3d/fuentes/${f})`); await ff.load(); document.fonts.add(ff); }

const hsl = c => { const o = {}; new THREE.Color(c).getHSL(o); return o; };
const fromHsl = (h, s, l) => new THREE.Color().setHSL(h, s, l);
const gradMap = steps => { const d = new Uint8Array(steps); const tx = new THREE.DataTexture(d, steps.length, 1, THREE.RedFormat); tx.minFilter = tx.magFilter = THREE.NearestFilter; tx.needsUpdate = true; return tx; };
const noLineOf = m => (m.userData.outlineParameters = { visible: false }, m);
function smallTex(t, size = 64) {   // textura en baja resolución con píxeles duros (para PS2 / pixel)
  const c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').drawImage(t.image, 0, 0, size, size);
  const n = new THREE.CanvasTexture(c); n.colorSpace = THREE.SRGBColorSpace; n.wrapS = n.wrapT = THREE.RepeatWrapping; n.repeat.copy(t.repeat); n.magFilter = THREE.NearestFilter; n.minFilter = THREE.NearestFilter; return n;
}
function screenShader(m, body) {   // inyecta código al final del fragment shader (con gl_FragCoord)
  m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', body + '\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => body.length + ESTILO; return m;
}
const S = {   // config del estilo activo
  outline: null,        // {thickness, color} o null
  lowres: 1,            // divisor de resolución del 3D
  smooth: true,         // suavizado al escalar
  titleY: 250,
};
let BG = (x, t) => {}, POST = null, OVER = (x, t) => {}, TITLE = null;
const hideWorld = () => { floor.visible = false; wall.visible = false; SPLATS.forEach(s => (s.visible = false)); };
let pmrem = null;
function envRoom() { if (!pmrem) { pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; } }
function shadows(size = 1024) {
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  key.castShadow = true; key.shadow.mapSize.set(size, size); const c = key.shadow.camera; c.left = c.bottom = -7; c.right = c.top = 7; c.near = 1; c.far = 40; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.02;
}
// fondo 2D en caché (se dibuja una vez, se reusa)
function cached(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }

// ------------------------------------------------------------------ PIXEL ART
if (ESTILO === 'pixel') {
  const g2 = gradMap([110, 255]);
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; const m = new THREE.MeshToonMaterial({ color: map ? 0xffffff : color, gradientMap: g2, map: map ? smallTex(map, 32) : null, ...rest }); if (noLine) noLineOf(m); return m; };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshToonMaterial({ color, gradientMap: g2, transparent: true, opacity: Math.max(0.35, op), depthWrite: false }));
  S.outline = { thickness: 0.011, color: [0.1, 0.08, 0.2] }; S.lowres = 6; S.smooth = false;
  scene.background = null; wall.visible = false; SPLATS.forEach(s => (s.visible = false));
  floor.material = noLineOf(new THREE.MeshToonMaterial({ gradientMap: g2, map: (() => { const t = canvasTex(16, 16, (x) => { x.fillStyle = '#5bbf3a'; x.fillRect(0, 0, 16, 16); x.fillStyle = '#4aa52e'; [[2, 3], [9, 1], [12, 9], [5, 11], [1, 14]].forEach(([a, b]) => x.fillRect(a, b, 2, 2)); x.fillStyle = '#7ad957'; [[6, 5], [13, 13], [3, 8]].forEach(([a, b]) => x.fillRect(a, b, 1, 1)); }, [140, 140]); t.magFilter = t.minFilter = THREE.NearestFilter; return t; })() }));
  const sky = cached(180, 320, (x, w, h) => {
    ['#6ec6ff', '#86d1ff', '#a3dcff', '#c4e8ff'].forEach((c, i) => { x.fillStyle = c; x.fillRect(0, i * 40, w, 40); }); x.fillStyle = '#c4e8ff'; x.fillRect(0, 160, w, 160);
    x.fillStyle = '#3f9a4a'; for (let X = 0; X < w; X++) { const y = 150 + Math.round(10 * Math.sin(X * 0.05) + 6 * Math.sin(X * 0.13)); x.fillRect(X, y, 1, h); }
    x.fillStyle = '#2f7f3a'; for (let X = 0; X < w; X++) { const y = 165 + Math.round(6 * Math.sin(X * 0.08 + 2)); x.fillRect(X, y, 1, h); }
  });
  const cloud = (x, cx, cy) => { x.fillStyle = '#ffffff'; x.fillRect(cx, cy, 24, 6); x.fillRect(cx + 4, cy - 4, 14, 4); x.fillRect(cx + 8, cy - 7, 6, 3); x.fillStyle = '#d8eefc'; x.fillRect(cx, cy + 5, 24, 1); };
  const small = cached(180, 320, () => {}); const sx = small.getContext('2d');
  BG = (x, t) => { sx.drawImage(sky, 0, 0); [[10, 30, 3], [90, 55, 2], [140, 20, 4], [40, 90, 1.5]].forEach(([cx, cy, v]) => cloud(sx, Math.round(((cx + t * v) % 220) - 30), cy)); x.imageSmoothingEnabled = false; x.drawImage(small, 0, 0, W, H); };
  TITLE = (x, text, color, a) => {
    const s = a < 0.12 ? 1.3 : 1; x.save(); x.imageSmoothingEnabled = false; x.translate(W / 2, S.titleY); x.scale(s, s);
    let size = 84; x.font = `${size}px pixel`; while (x.measureText(text).width > 880 && size > 30) { size -= 6; x.font = `${size}px pixel`; }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#1b1035'; [[-6, 0], [6, 0], [0, -6], [0, 6], [6, 6], [0, 12], [6, 12]].forEach(([dx, dy]) => x.fillText(text, dx, dy));
    x.fillStyle = color === 'r' ? '#ff4d4d' : '#ffe14a'; x.fillText(text, 0, 0); x.restore();
  };
  EMITGEO = r => new THREE.BoxGeometry(r * 1.6, r * 1.6, r * 1.6);
}

// ------------------------------------------------------------------ PIZARRA (gis)
if (ESTILO === 'pizarra') {
  const CHALK = c => { const o = hsl(c); return fromHsl(o.h, Math.min(0.55, o.s * 0.7), Math.max(0.78, o.l)); };
  MATHOOK = (color, o) => {
    const { noLine, plain, map, side, transparent, opacity } = o; const ch = CHALK(color);
    const m = new THREE.MeshLambertMaterial({ color: ch, side: side || THREE.FrontSide, transparent: true });
    screenShader(m, `
      float _l = clamp(dot(outgoingLight, vec3(0.333)) / max(0.001, dot(diffuseColor.rgb, vec3(0.333))), 0.0, 1.2);
      vec2 _p = gl_FragCoord.xy;
      float _a = abs(fract((_p.x + _p.y) / 9.0) - 0.5);
      float _b = abs(fract((_p.x - _p.y) / 11.0) - 0.5);
      float _n = fract(sin(dot(floor(_p / 2.0), vec2(12.9898, 78.233))) * 43758.5453);
      float _lin = (1.0 - smoothstep(0.12, 0.22, _a)) * step(_l, 1.05) + (1.0 - smoothstep(0.1, 0.2, _b)) * step(_l, 0.72);
      float _alpha = clamp(_lin, 0.0, 1.0) * (0.55 + 0.45 * _n) + 0.10;
      outgoingLight = diffuseColor.rgb * (0.9 + 0.1 * _n);
      diffuseColor.a = _alpha * ${transparent ? (opacity ?? 0.5).toFixed(2) : '1.0'};`);
    m.userData.outlineParameters = noLine ? { visible: false } : { color: ch.toArray(), thickness: 0.006 };
    return m;
  };
  GLASSHOOK = (color, op) => { const m = MATHOOK(0xffffff, { transparent: true, opacity: 0.35 }); return m; };
  LINE.color.set(0xf4f4ea);
  S.outline = { thickness: 0.006, color: [0.95, 0.95, 0.9] };
  scene.background = null; hideWorld();
  const board = cached(W, H, (x, w, h) => {
    x.fillStyle = '#2d4a3a'; x.fillRect(0, 0, w, h); const r = rng(4);
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(255,255,255,${0.015 + r() * 0.03})`; x.beginPath(); x.ellipse(r() * w, r() * h, 80 + r() * 260, 30 + r() * 90, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(255,255,255,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2, 2); }
    x.font = '60px caveat'; x.fillStyle = 'rgba(255,255,255,0.07)'; ['C₈H₈O₃', 'H₂S', 'x + y = ?', '→', 'O=C', '≈ 1 ppb'].forEach((s, i) => x.fillText(s, 60 + (i % 2) * 640 + r() * 80, 520 + i * 230));
    x.fillStyle = '#8a5a32'; x.fillRect(0, h - 60, w, 60); x.fillStyle = '#6e4626'; x.fillRect(0, h - 60, w, 8);
    x.fillStyle = '#f4f4ea'; x.fillRect(120, h - 78, 90, 22); x.fillStyle = '#f2c94c'; x.fillRect(240, h - 76, 70, 20);
  });
  BG = (x, t) => x.drawImage(board, 0, 0);
  TITLE = (x, text, color, a) => {
    const al = clamp(a / 0.35); x.save(); x.translate(W / 2, S.titleY);
    let size = 150; x.font = `${size}px caveat`; while (x.measureText(text).width > 960 && size > 60) { size -= 4; x.font = `${size}px caveat`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = color === 'r' ? '#ff8a80' : '#f6f6ee';
    x.beginPath(); x.rect(-W / 2, -size, W * al, size * 2); x.clip();   // se «escribe» de izquierda a derecha
    const r = rng(9); for (let k = 0; k < 4; k++) { x.globalAlpha = 0.45; x.fillText(text, (r() - 0.5) * 4, (r() - 0.5) * 4); }
    x.globalAlpha = 1; x.strokeStyle = color === 'r' ? '#ff8a80' : '#f6f6ee'; x.lineWidth = 5; const m = x.measureText(text).width; x.beginPath(); x.moveTo(-m / 2, size * 0.5); x.quadraticCurveTo(0, size * 0.58, m / 2, size * 0.48); x.stroke();
    x.restore();
  };
  EMITGEO = r => new THREE.SphereGeometry(r, 6, 4);
}

// ------------------------------------------------------------------ NEÓN
if (ESTILO === 'neon') {
  const NEON = c => { const o = hsl(c); return o.s < 0.15 ? new THREE.Color(0xe8f6ff) : fromHsl(o.h, 1, 0.6); };
  MATHOOK = (color, o) => {
    const { noLine, plain, map, side, transparent, opacity } = o; const n = NEON(color);
    const m = new THREE.MeshLambertMaterial({ color: n, side: side || THREE.FrontSide, transparent: !!transparent, opacity: opacity ?? 1 });
    m.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 _n = normalize(normal); float _f = pow(1.0 - abs(_n.z), 2.2);
        outgoingLight = diffuseColor.rgb * (0.10 + 1.25 * _f) + vec3(0.02, 0.0, 0.05);
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'neon';
    m.userData.outlineParameters = noLine ? { visible: false } : { color: n.toArray(), thickness: 0.007 };
    return m;
  };
  GLASSHOOK = (color, op) => MATHOOK(0x9fe8ff, { transparent: true, opacity: 0.5 });
  LINE.color.set(0x7ff3ff);
  S.outline = { thickness: 0.007, color: [0.5, 1, 1] };
  scene.background = null; hideWorld();
  const gridMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float t; varying vec3 vP; void main(){ vec2 g = abs(fract(vec2(vP.x, vP.z + t) * 0.8) - 0.5); float l = 1.0 - smoothstep(0.0, 0.04, min(g.x, g.y));
      float fade = exp(-length(vP.xz) * 0.06); gl_FragColor = vec4(mix(vec3(0.9,0.1,0.9), vec3(0.2,0.9,1.0), smoothstep(-2.0, -20.0, vP.z)) * l * 1.3, l * fade); }` });
  gridMat.userData.outlineParameters = { visible: false };
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), gridMat); grid.rotation.x = -Math.PI / 2; grid.position.y = 0.002; scene.add(grid);
  const sky = cached(W, H, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#07021a'); g.addColorStop(0.55, '#1a0638'); g.addColorStop(0.75, '#3a0a4a'); g.addColorStop(1, '#07021a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const r = rng(3); for (let i = 0; i < 180; i++) { x.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; x.fillRect(r() * w, r() * h * 0.6, 2 + r() * 2, 2 + r() * 2); }
  });
  BG = (x, t) => { x.drawImage(sky, 0, 0); gridMat.uniforms.t.value = t * 0.8; };
  POST = (x, gl) => { x.drawImage(gl, 0, 0, W, H); x.save(); x.globalCompositeOperation = 'lighter'; x.filter = 'blur(14px)'; x.globalAlpha = 0.9; x.drawImage(gl, 0, 0, W, H); x.filter = 'blur(40px)'; x.globalAlpha = 0.6; x.drawImage(gl, 0, 0, W, H); x.restore(); };
  TITLE = (x, text, color, a) => {
    const flick = a < 0.4 ? (Math.sin(a * 90) > -0.2 ? 1 : 0.25) : 1; x.save(); x.globalAlpha = flick; x.translate(W / 2, S.titleY);
    let size = 120; x.font = `${size}px audiowide`; while (x.measureText(text).width > 960 && size > 50) { size -= 4; x.font = `${size}px audiowide`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; const c = color === 'r' ? '#ff2a6d' : '#05d9e8';
    x.shadowColor = c; x.shadowBlur = 40; x.lineWidth = 6; x.strokeStyle = c; x.strokeText(text, 0, 0); x.shadowBlur = 18; x.strokeText(text, 0, 0);
    x.shadowBlur = 0; x.fillStyle = '#ffffff'; x.globalAlpha = flick * 0.9; x.fillText(text, 0, 0); x.restore();
  };
}

// ------------------------------------------------------------------ PS2 (poco polígono, baja resolución, niebla)
if (ESTILO === 'ps2') {
  SEGK = 0.22;
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; const auto = !map && AUTOTEX[color]; const tx = map || (auto ? TEX[auto] : null);
    return noLineOf(new THREE.MeshLambertMaterial({ color: tx ? 0xffffff : color, map: tx ? smallTex(tx, 64) : null, flatShading: true, ...rest })); };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshLambertMaterial({ color, transparent: true, opacity: Math.max(0.3, op), depthWrite: false, flatShading: true }));
  S.outline = null; S.lowres = 3; S.smooth = true;
  scene.background = null; SPLATS.forEach(s => (s.visible = false));
  scene.fog = new THREE.Fog(0x9c8f86, 9, 34);
  floor.material = new THREE.MeshLambertMaterial({ map: smallTex(canvasTex(256, 256, (x, w, h) => { const r = rng(2); x.fillStyle = '#8d8478'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,35,30' : '200,190,175'},${r() * 0.25})`; x.fillRect(r() * w, r() * h, 3, 3); }
    x.strokeStyle = 'rgba(50,45,40,0.6)'; x.lineWidth = 4; for (let k = 0; k <= 2; k++) { x.beginPath(); x.moveTo(k * 128, 0); x.lineTo(k * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, k * 128); x.lineTo(w, k * 128); x.stroke(); } }, [60, 60]), 64) });
  wall.material = new THREE.MeshLambertMaterial({ map: smallTex(canvasTex(512, 256, (x, w, h) => { const r = rng(7); x.fillStyle = '#a0603e'; x.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) for (let c = -1; c < 9; c++) { x.fillStyle = `rgb(${150 + r() * 40},${80 + r() * 25},${55 + r() * 20})`; x.fillRect(c * 64 + (row % 2) * 32 + 3, row * 32 + 3, 58, 26); }
    x.fillStyle = '#2a2622'; x.fillRect(0, h - 40, w, 40); x.fillStyle = '#e8c35a'; for (let c = 0; c < 8; c++) x.fillRect(c * 64 + 10, 40, 30, 46); }, [14, 1]), 128) });
  hemiLight();
  function hemiLight() { scene.children.filter(c => c.isHemisphereLight).forEach(l => { l.color.set(0xffe0c0); l.groundColor.set(0x5a4a40); l.intensity = 1.6; }); key.color.set(0xffd2a0); key.intensity = 2.4; }
  const sky = cached(W, H, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3b4a78'); g.addColorStop(0.45, '#c27a62'); g.addColorStop(0.7, '#9c8f86'); g.addColorStop(1, '#5a504a'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  BG = (x, t) => x.drawImage(sky, 0, 0);
  const noise = cached(360, 640, (x, w, h) => { const r = rng(5); const id = x.createImageData(w, h); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 18; } x.putImageData(id, 0, 0); });
  OVER = (x, t) => { x.save(); x.globalCompositeOperation = 'overlay'; x.drawImage(noise, ((t * 37) % 1) * 40 - 40, 0, W + 40, H); x.restore();
    x.save(); x.globalAlpha = 0.07; x.fillStyle = '#000'; for (let y = 0; y < H; y += 6) x.fillRect(0, y, W, 2); x.restore(); };
  TITLE = (x, text, color, a) => {
    const p = easeOut(clamp(a / 0.25)); x.save(); x.translate(W / 2 + (1 - p) * -500, S.titleY); x.transform(1, 0, -0.22, 1, 0, 0);
    let size = 140; x.font = `${size}px Anton`; while (x.measureText(text).width > 920 && size > 60) { size -= 4; x.font = `${size}px Anton`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillText(text, 10, 10);
    const g = x.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, color === 'r' ? '#ffb0a0' : '#ffe9b0'); g.addColorStop(1, color === 'r' ? '#e0342a' : '#f29d38');
    x.lineWidth = 8; x.strokeStyle = '#1a1410'; x.strokeText(text, 0, 0); x.fillStyle = g; x.fillText(text, 0, 0); x.restore();
  };
}

// ------------------------------------------------------------------ CÓMIC (tramado de puntos)
if (ESTILO === 'comic') {
  const g3 = gradMap([90, 170, 255]);
  MATHOOK = (color, o) => {
    const { noLine, plain, map, ...rest } = o; const auto = !map && AUTOTEX[color]; const o2 = hsl(color);
    const m = new THREE.MeshToonMaterial({ color: (map || auto) ? 0xffffff : fromHsl(o2.h, Math.min(1, o2.s * 1.15), o2.l), gradientMap: g3, map: map || (auto ? TEX[auto] : null), ...rest });
    screenShader(m, `
      float _l = dot(outgoingLight, vec3(0.333)) / max(0.001, dot(diffuseColor.rgb, vec3(0.333)));
      vec2 _c = gl_FragCoord.xy / 9.0; vec2 _q = vec2(_c.x + _c.y, _c.x - _c.y) * 0.7071;
      float _d = length(fract(_q) - 0.5);
      float _r = (1.0 - smoothstep(0.6, 1.05, _l)) * 0.5;
      outgoingLight = mix(diffuseColor.rgb, diffuseColor.rgb * 0.45, 1.0 - smoothstep(_r - 0.04, _r, _d));
      outgoingLight = max(outgoingLight, diffuseColor.rgb * 0.35);`);
    if (noLine) noLineOf(m); return m;
  };
  S.outline = { thickness: 0.009, color: [0.05, 0.05, 0.05] };
  scene.background = null; hideWorld();
  const dots = cached(W, H, (x, w, h) => { for (let y = 0; y < h; y += 26) for (let X = 0; X < w; X += 26) { const k = 1 - y / h; x.fillStyle = 'rgba(200,60,0,0.22)'; x.beginPath(); x.arc(X + (y / 26 % 2) * 13, y, 3 + k * 7, 0, 7); x.fill(); } });
  BG = (x, t) => {
    x.fillStyle = '#ffd23a'; x.fillRect(0, 0, W, H); x.save(); x.translate(W / 2, H * 0.45); x.rotate(t * 0.05);
    for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? '#ffb31a' : '#ffe066'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 2400, i / 24 * Math.PI * 2, (i + 1) / 24 * Math.PI * 2); x.fill(); }
    x.restore(); x.drawImage(dots, 0, 0);
  };
  OVER = (x, t) => { x.save(); x.strokeStyle = '#111'; x.lineWidth = 16; x.strokeRect(8, 8, W - 16, H - 16); x.restore(); };
  TITLE = (x, text, color, a) => {
    const s = 1 + 0.5 * (1 - easeOut(clamp(a / 0.2))); x.save(); x.translate(W / 2, S.titleY); x.rotate(-0.04); x.scale(s, s);
    let size = 160; x.font = `${size}px bangers`; while (x.measureText(text).width > 900 && size > 60) { size -= 4; x.font = `${size}px bangers`; }
    const tw = x.measureText(text).width; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (color === 'r') { x.fillStyle = '#ffffff'; x.strokeStyle = '#111'; x.lineWidth = 8; x.beginPath(); const n = 18; for (let i = 0; i <= n * 2; i++) { const an = i / (n * 2) * Math.PI * 2, rr = i % 2 ? 1 : 1.18; const px = Math.cos(an) * (tw / 2 + 70) * rr, py = Math.sin(an) * (size * 0.75) * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.fill(); x.stroke(); }
    x.fillStyle = '#111'; x.fillText(text, 9, 9); x.lineWidth = 14; x.lineJoin = 'round'; x.strokeStyle = '#111'; x.strokeText(text, 0, 0);
    x.fillStyle = color === 'r' ? '#e0342a' : '#ffffff'; x.fillText(text, 0, 0); x.restore();
  };
}

// ------------------------------------------------------------------ VECTOR PLANO
if (ESTILO === 'vector') {
  const g2 = gradMap([205, 255]);
  const PASTEL = c => { const o = hsl(c); return o.s < 0.1 ? new THREE.Color(c) : fromHsl(o.h, Math.min(0.72, o.s), Math.min(0.72, Math.max(0.5, o.l))); };
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; return noLineOf(new THREE.MeshToonMaterial({ color: PASTEL(color), gradientMap: g2, ...rest })); };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshToonMaterial({ color: 0xd7eef7, gradientMap: g2, transparent: true, opacity: Math.max(0.45, op), depthWrite: false }));
  LINE.color.set(0x9fc8d8);
  S.outline = null;
  scene.background = null; wall.visible = false; SPLATS.forEach(s => (s.visible = false));
  floor.material = noLineOf(new THREE.MeshBasicMaterial({ color: 0x9ad3b8 }));
  blobMat.color.set(0x3f8f78); blobMat.opacity = 0.25;
  const bg = cached(W, H, (x, w, h) => { x.fillStyle = '#fbe3cf'; x.fillRect(0, 0, w, h); x.fillStyle = '#f7b267'; x.beginPath(); x.arc(w * 0.72, h * 0.36, 230, 0, 7); x.fill();
    x.fillStyle = '#ffffff'; [[150, 520, 1], [760, 720, 0.8]].forEach(([cx, cy, k]) => { x.beginPath(); x.ellipse(cx, cy, 120 * k, 40 * k, 0, 0, 7); x.ellipse(cx + 70 * k, cy - 30 * k, 70 * k, 50 * k, 0, 0, 7); x.ellipse(cx - 60 * k, cy - 15 * k, 50 * k, 35 * k, 0, 0, 7); x.fill(); });
    x.fillStyle = '#f4a6a0'; x.beginPath(); x.moveTo(0, h * 0.62); x.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.6); x.lineTo(w, h * 0.55); x.lineTo(w, h); x.lineTo(0, h); x.fill(); });
  BG = (x, t) => x.drawImage(bg, 0, 0);
  TITLE = (x, text, color, a) => {
    const p = easeOut(clamp(a / 0.3)); x.save(); x.globalAlpha = p; x.translate(70, S.titleY - 30 + (1 - p) * 30);
    let size = 120; x.font = `${size}px fredoka6`; while (x.measureText(text).width > 920 && size > 50) { size -= 4; x.font = `${size}px fredoka6`; }
    x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = color === 'r' ? '#e4572e' : '#264653'; x.fillText(text, 0, 0);
    x.fillStyle = color === 'r' ? '#e4572e' : '#2a9d8f'; x.fillRect(0, size * 0.62, 160 * p, 14); x.restore();
  };
}

// ------------------------------------------------------------------ LÍNEA MÍNIMA
if (ESTILO === 'linea') {
  const ACCENT = new THREE.Color(0xf26b5b);
  const isAccent = c => { const o = hsl(c); return o.s > 0.35 && (o.h > 0.9 || o.h < 0.03); };
  MATHOOK = (color, o) => { const { noLine, plain, map, transparent, opacity, ...rest } = o;
    const m = new THREE.MeshBasicMaterial({ color: isAccent(color) ? ACCENT : 0xffffff, transparent: !!transparent, opacity: transparent ? Math.max(0.6, opacity ?? 1) : 1, ...rest });
    m.userData.outlineParameters = noLine ? { visible: false } : { thickness: 0.0035, color: [0.12, 0.12, 0.12] }; return m; };
  GLASSHOOK = (color, op) => { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, depthWrite: false }); m.userData.outlineParameters = { thickness: 0.0035, color: [0.12, 0.12, 0.12] }; return m; };
  LINE.color.set(0x222222);
  S.outline = { thickness: 0.0035, color: [0.12, 0.12, 0.12] };
  scene.background = null; hideWorld();
  blobMat.opacity = 0.06;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.025), flat(0x222222)); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0.003, 1.5); scene.add(ground);
  BG = (x, t) => { x.fillStyle = '#fbfaf7'; x.fillRect(0, 0, W, H); };
  TITLE = (x, text, color, a) => {
    const p = clamp(a / 0.5); x.save(); x.translate(W / 2, S.titleY);
    let size = 100; x.font = `${size}px poppins3`; x.letterSpacing = '4px'; while (x.measureText(text).width > 940 && size > 40) { size -= 4; x.font = `${size}px poppins3`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.globalAlpha = p; x.fillStyle = color === 'r' ? '#f26b5b' : '#222222'; x.fillText(text, 0, 0);
    const m = x.measureText(text).width; x.globalAlpha = 1; x.fillStyle = '#222'; x.fillRect(-m / 2, size * 0.62, m * easeOut(p), 3); x.restore();
  };
  EMITGEO = r => new THREE.SphereGeometry(r * 0.8, 10, 6);
}

// ------------------------------------------------------------------ CGI (cine: luz, reflejos, sombras, bokeh)
if (ESTILO === 'cgi') {
  envRoom(); shadows(2048);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
  const METAL = { [COL.ACERO]: 1, [COL.ORO]: 1, [COL.COBRE ?? 0xd2783c]: 1 };
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; const auto = !map && AUTOTEX[color];
    const met = METAL[color] ? 1 : 0;
    return noLineOf(new THREE.MeshPhysicalMaterial({ color: (map || auto) && !met ? 0xffffff : color, map: met ? null : (map || (auto ? TEX[auto] : null)), roughness: met ? 0.28 : 0.5, metalness: met, clearcoat: met ? 0 : 0.25, envMapIntensity: 0.8, ...rest })); };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshPhysicalMaterial({ color, roughness: 0.05, metalness: 0, transparent: true, opacity: Math.max(0.22, op), depthWrite: false, envMapIntensity: 1.6, clearcoat: 1 }));
  S.outline = null;
  scene.background = null; wall.visible = false; SPLATS.forEach(s => (s.visible = false));
  floor.material = new THREE.MeshStandardMaterial({ color: 0x17140f, roughness: 0.32, metalness: 0.0, envMapIntensity: 0.4 }); floor.receiveShadow = true;
  scene.fog = new THREE.Fog(0x0c0a08, 10, 30);
  scene.children.filter(c => c.isHemisphereLight).forEach(l => { l.intensity = 0.35; l.color.set(0xffe2b8); l.groundColor.set(0x0c0a08); });
  key.intensity = 3.2; key.color.set(0xffd9a8); key.position.set(-4, 9, 6); fill.intensity = 0.0;
  const rim = new THREE.DirectionalLight(0x9fc4ff, 2.2); rim.position.set(5, 5, -6); scene.add(rim);
  blobMat.opacity = 0.0;
  const bokeh = cached(W, H, (x, w, h) => { const g = x.createRadialGradient(w / 2, h * 0.4, 50, w / 2, h * 0.45, h * 0.8); g.addColorStop(0, '#2a1f14'); g.addColorStop(1, '#050403'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const r = rng(11); x.filter = 'blur(6px)'; for (let i = 0; i < 26; i++) { const c = ['255,190,110', '255,150,80', '255,230,170', '150,190,255'][i % 4]; x.fillStyle = `rgba(${c},${0.08 + r() * 0.18})`; x.beginPath(); x.arc(r() * w, r() * h * 0.6, 30 + r() * 90, 0, 7); x.fill(); } x.filter = 'none'; });
  BG = (x, t) => { x.drawImage(bokeh, Math.sin(t * 0.1) * 20 - 20, 0, W + 40, H); };
  POST = (x, gl) => { x.drawImage(gl, 0, 0, W, H); x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(24px)'; x.globalAlpha = 0.35; x.drawImage(gl, 0, 0, W, H); x.restore(); };
  const vig = cached(W, H, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.65)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#000'; x.fillRect(0, 0, w, 70); x.fillRect(0, h - 70, w, 70); });
  OVER = (x, t) => x.drawImage(vig, 0, 0);
  TITLE = (x, text, color, a) => {
    const p = clamp(a / 0.6); x.save(); x.translate(W / 2, S.titleY); x.globalAlpha = easeIO(p);
    let size = 92; x.font = `${size}px montserrat3`; x.letterSpacing = '18px'; while (x.measureText(text).width > 960 && size > 40) { size -= 4; x.font = `${size}px montserrat3`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,0.8)'; x.shadowBlur = 20; x.fillStyle = color === 'r' ? '#ff9a7a' : '#fff4e2'; x.fillText(text, 9, 0);
    x.shadowBlur = 0; x.fillStyle = 'rgba(255,220,170,0.7)'; const m = x.measureText(text).width; x.fillRect(-m * 0.25 * p, size * 0.75, m * 0.5 * p, 2); x.restore();
  };
}

// ------------------------------------------------------------------ LEGO (todo se arma con bloquecitos)
if (ESTILO === 'lego') {
  envRoom(); shadows(1024);
  const PLASTIC = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.32, metalness: 0, envMapIntensity: 0.9 });
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; return noLineOf(new THREE.MeshStandardMaterial({ color, roughness: 0.32, envMapIntensity: 0.9, ...rest })); };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false }));
  const INVIS = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); INVIS.userData.outlineParameters = { visible: false };
  const brickCache = new Map();
  function brickGeo(s) { const k = s.toFixed(3); if (brickCache.has(k)) return brickCache.get(k);
    const b = new THREE.BoxGeometry(s * 0.96, s * 0.96, s * 0.96); const st = new THREE.CylinderGeometry(s * 0.3, s * 0.3, s * 0.2, 12); st.translate(0, s * 0.56, 0);
    const g = [mergeGeometries([b.toNonIndexed(), st.toNonIndexed()]), b]; brickCache.set(k, g); return g; }
  function inside(p, x, y, z, s) {
    const e = s * 0.5;
    if (p.t === 'box') return Math.abs(x) <= Math.max(p.w / 2, e) && Math.abs(y) <= Math.max(p.h / 2, e) && Math.abs(z) <= Math.max(p.d / 2, e);
    if (p.t === 'cyl') { if (Math.abs(y) > Math.max(p.h / 2, e)) return false; const r = lerp(p.rb, p.rt, clamp((y + p.h / 2) / p.h)); return x * x + z * z <= Math.max(r, e) ** 2; }
    if (p.t === 'sph') return x * x + y * y + z * z <= Math.max(p.r, e) ** 2;
    if (p.t === 'tor') { const q = Math.sqrt(x * x + y * y) - p.r; return q * q + z * z <= Math.max(p.tt, e) ** 2; }
    if (p.t === 'lathe') { let r = -1; const P = p.pts; for (let i = 0; i < P.length - 1; i++) { const [r0, y0] = P[i], [r1, y1] = P[i + 1]; if ((y - y0) * (y - y1) <= 0 && y0 !== y1) r = Math.max(r, lerp(r0, r1, (y - y0) / (y1 - y0))); }
      return r >= 0 && x * x + z * z <= Math.max(r, e * 0.8) ** 2; }
    if (p.t === 'tube') { const rr = Math.max(p.r, e * 1.05) ** 2; for (const q of p.samples) { const dx = x - q.x, dy = y - q.y, dz = z - q.z; if (dx * dx + dy * dy + dz * dz <= rr) return true; } return false; }
    return false;
  }
  MESHHOOK = m => {
    const p = m.userData.prim; if (!p || m.material.userData.glass) return;
    m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox, sz = bb.getSize(new THREE.Vector3());
    const s = clamp(Math.max(sz.x, sz.y, sz.z) / 11, 0.07, 0.14);
    if (p.t === 'tube') p.samples = p.curve.getSpacedPoints(Math.ceil(p.curve.getLength() / (s * 0.5)) + 2);
    const nx = Math.max(1, Math.round(sz.x / s)), ny = Math.max(1, Math.round(sz.y / s)), nz = Math.max(1, Math.round(sz.z / s));
    const c = bb.getCenter(new THREE.Vector3()), occ = new Uint8Array(nx * ny * nz), id = (i, j, k) => (i * ny + j) * nz + k;
    const P = (i, n, a, ctr) => ctr + (i - (n - 1) / 2) * s;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) occ[id(i, j, k)] = inside(p, P(i, nx, 0, c.x), P(j, ny, 0, c.y), P(k, nz, 0, c.z), s) ? 1 : 0;
    const at = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < nx && j < ny && k < nz && occ[id(i, j, k)];
    const cubes = [], studs = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) { if (!occ[id(i, j, k)]) continue;
      const surf = !(at(i + 1, j, k) && at(i - 1, j, k) && at(i, j + 1, k) && at(i, j - 1, k) && at(i, j, k + 1) && at(i, j, k - 1)); if (!surf) continue;
      const v = V(P(i, nx, 0, c.x), P(j, ny, 0, c.y), P(k, nz, 0, c.z)); (at(i, j + 1, k) ? cubes : studs).push(v); }
    if (!cubes.length && !studs.length) return;
    const col = m.material.userData.col ?? (m.material.color ? m.material.color.getHex() : 0xffffff);
    const tr = m.material.transparent, mat = PLASTIC(col); if (tr) { mat.transparent = true; mat.opacity = Math.max(0.45, m.material.opacity); mat.depthWrite = false; }
    const [gS, gC] = brickGeo(s);
    [[gC, cubes], [gS, studs]].forEach(([g, list]) => { if (!list.length) return; const im = new THREE.InstancedMesh(g, mat, list.length); const M4 = new THREE.Matrix4();
      list.forEach((v, i) => im.setMatrixAt(i, M4.makeTranslation(v.x, v.y, v.z))); im.castShadow = im.receiveShadow = true; m.add(im); });
    m.userData.legoMat = mat; m.material = INVIS; m.castShadow = false;
  };
  EMITGEO = r => { const g = new THREE.CylinderGeometry(r * 1.1, r * 1.1, r * 0.9, 10); return g; };
  S.outline = null;
  scene.background = null; wall.visible = false; SPLATS.forEach(s => (s.visible = false)); blobMat.opacity = 0.0;
  floor.material = new THREE.MeshStandardMaterial({ color: 0x3aa655, roughness: 0.4 }); floor.receiveShadow = true;
  { const st = new THREE.CylinderGeometry(0.1, 0.1, 0.07, 12); const n = 70, sp = 0.32, im = new THREE.InstancedMesh(st, new THREE.MeshStandardMaterial({ color: 0x3aa655, roughness: 0.4 }), n * n); const M4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) im.setMatrixAt(i * n + k, M4.makeTranslation((i - n / 2) * sp, 0.035, (k - n * 0.75) * sp)); im.receiveShadow = true; scene.add(im); }
  scene.children.filter(c => c.isHemisphereLight).forEach(l => (l.intensity = 1.1)); key.intensity = 2.6;
  const wallBr = cached(W, H, (x, w, h) => { const cols = ['#d01012', '#f6c90e', '#0055bf', '#237841', '#f2f2f2', '#fe8a18']; const r = rng(6); const bw = 120, bh = 56;
    for (let row = 0; row * bh < h; row++) for (let c = -1; c * bw < w + bw; c++) { const X = c * bw + (row % 2) * bw / 2, Y = row * bh; x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(X + 2, Y + 2, bw - 4, bh - 4);
      x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(X + 2, Y + bh - 10, bw - 4, 8); x.fillStyle = 'rgba(255,255,255,0.2)'; x.fillRect(X + 2, Y + 2, bw - 4, 5); }
    x.filter = 'blur(5px)'; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(0, 0, w, h); });
  BG = (x, t) => x.drawImage(wallBr, 0, 0);
  TITLE = (x, text, color, a) => {
    const s = a < 0.3 ? 1 + 0.25 * Math.max(0, Math.sin(a / 0.3 * Math.PI)) * (1 - a / 0.3) : 1; const dy = (1 - bounce(clamp(a / 0.45))) * -200;
    x.save(); x.translate(W / 2, S.titleY + dy); x.scale(s, s); let size = 130; x.font = `${size}px fredoka7`; while (x.measureText(text).width > 920 && size > 50) { size -= 4; x.font = `${size}px fredoka7`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; const m = x.measureText(text).width;
    x.fillStyle = color === 'r' ? '#d01012' : '#f6c90e'; x.beginPath(); x.roundRect(-m / 2 - 40, -size * 0.62, m + 80, size * 1.24, 18); x.fill();
    x.fillStyle = 'rgba(0,0,0,0.22)'; x.fillRect(-m / 2 - 40, size * 0.42, m + 80, size * 0.2);
    for (let k = 0; k < Math.floor((m + 80) / 90); k++) { x.fillStyle = color === 'r' ? '#e8302f' : '#ffd93d'; x.beginPath(); x.ellipse(-m / 2 - 40 + 45 + k * 90, -size * 0.62, 26, 10, 0, 0, 7); x.fill(); }
    x.lineWidth = 10; x.strokeStyle = '#1b1b1b'; x.lineJoin = 'round'; x.strokeText(text, 0, 4); x.fillStyle = '#ffffff'; x.fillText(text, 0, 4); x.restore();
  };
}

// ------------------------------------------------------------------ EXPLICATIVO 3D (plastilina suave, cuarto pastel)
if (ESTILO === 'explicativo') {
  shadows(2048); envRoom(); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.85;
  const SOFT = c => { const o = hsl(c); return o.s < 0.08 ? new THREE.Color(c) : fromHsl(o.h, Math.min(0.75, o.s), Math.min(0.62, Math.max(0.4, o.l))); };
  MATHOOK = (color, o) => { const { noLine, plain, map, ...rest } = o; return noLineOf(new THREE.MeshStandardMaterial({ color: SOFT(color), roughness: 0.82, metalness: 0, envMapIntensity: 0.25, ...rest })); };
  GLASSHOOK = (color, op) => noLineOf(new THREE.MeshStandardMaterial({ color: 0xe6f6ff, roughness: 0.15, transparent: true, opacity: Math.max(0.3, op), depthWrite: false }));
  LINE.color.set(0xa8c8d8);
  S.outline = null;
  scene.background = null; SPLATS.forEach(s => (s.visible = false)); blobMat.opacity = 0.0;
  scene.children.filter(c => c.isHemisphereLight).forEach(l => { l.intensity = 0.7; l.color.set(0xfff6ee); l.groundColor.set(0xb59c88); }); key.intensity = 2.2; fill.intensity = 0.4; key.position.set(-4, 10, 7);
  floor.material = new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (x, w, h) => { const r = rng(4); x.fillStyle = '#d9b88e'; x.fillRect(0, 0, w, h); for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#cfad82' : '#ddbf98'; x.fillRect(0, k * 64, w, 62); } for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(150,110,70,${r() * 0.08})`; x.fillRect(r() * w, r() * h, 30, 1); } }, [40, 40]), roughness: 0.75 }); floor.receiveShadow = true;
  wall.material = new THREE.MeshStandardMaterial({ map: canvasTex(2048, 1024, (x, w, h) => { x.fillStyle = '#9ccfdc'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(0, h - 110, w, 110);
    [[300, 200], [1300, 220]].forEach(([wx, wy]) => { x.fillStyle = '#f6fbff'; x.beginPath(); x.roundRect(wx, wy, 360, 440, 30); x.fill(); x.fillStyle = '#9fd3f2'; x.beginPath(); x.roundRect(wx + 30, wy + 30, 300, 380, 18); x.fill(); x.fillStyle = '#f6fbff'; x.fillRect(wx + 170, wy + 30, 18, 380); x.fillRect(wx + 30, wy + 210, 300, 18); });
    }, [5, 1]), roughness: 0.9 });
  wall.receiveShadow = true;
  TITLE = (x, text, color, a) => {
    const p = easeOut(clamp(a / 0.3)); x.save(); x.translate(W / 2, S.titleY); x.scale(0.6 + 0.4 * spring(clamp(a / 0.5)), 0.6 + 0.4 * spring(clamp(a / 0.5))); x.globalAlpha = clamp(a / 0.12);
    let size = 104; x.font = `${size}px fredoka7`; while (x.measureText(text).width > 860 && size > 46) { size -= 4; x.font = `${size}px fredoka7`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; const m = x.measureText(text).width;
    x.shadowColor = 'rgba(40,60,90,0.25)'; x.shadowBlur = 24; x.shadowOffsetY = 10; x.fillStyle = color === 'r' ? '#ff6b5e' : '#ffffff'; x.beginPath(); x.roundRect(-m / 2 - 48, -size * 0.7, m + 96, size * 1.4, size * 0.7); x.fill();
    x.shadowColor = 'transparent'; x.fillStyle = color === 'r' ? '#ffffff' : '#27354a'; x.fillText(text, 0, 6); x.restore();
  };
}
// todas las mallas proyectan/reciben sombra donde hay sombras
if (renderer.shadowMap.enabled) { const _mh = MESHHOOK; MESHHOOK = m => { m.castShadow = m.receiveShadow = true; if (_mh) _mh(m); }; }

// ================================================================== piezas comunes de los videos de estilos
if (ESTILO === 'explicativo') BG = (x) => { x.fillStyle = '#bfe0e8'; x.fillRect(0, 0, W, H); };

// ---- el anfitrión: un frasco de perfume cuadradito con ojos
function makeBot(color = COL.MORADO, s = 0.88) {
  const g = new THREE.Group(), P = {};
  const body = new THREE.Group(); g.add(body); P.body = body;
  const torso = box(0.95, 1.05, 0.62, color, 0.1); torso.position.y = 0.92; body.add(torso);
  const shine = box(0.1, 0.6, 0.02, COL.BLANCO, 0.03); shine.position.set(-0.32, 1.02, 0.315); body.add(shine);
  const lab = box(0.62, 0.3, 0.03, COL.CREMA, 0.03); lab.position.set(0, 0.64, 0.315); body.add(lab);
  const neck = cyl(0.13, 0.15, 0.14, COL.ACERO, 16); neck.position.y = 1.5; body.add(neck);
  const cap = box(0.5, 0.36, 0.5, COL.ORO, 0.06); cap.position.y = 1.74; body.add(cap); P.cap = cap;
  const eyes = new THREE.Group(); eyes.position.set(0, 1.08, 0.32); body.add(eyes); P.eyes = eyes;
  [-1, 1].forEach(k => { const w = box(0.24, 0.26, 0.04, COL.BLANCO, 0.04); w.position.x = k * 0.2; const p = box(0.11, 0.13, 0.03, COL.NEGRO, 0.02); p.position.set(k * 0.2, -0.02, 0.03); eyes.add(w, p); (P.pup = P.pup || []).push(p); });
  const arm = k => { const a = new THREE.Group(); a.position.set(k * 0.55, 1.12, 0); const m = box(0.18, 0.52, 0.18, color, 0.06); m.position.y = -0.24; const h = box(0.22, 0.2, 0.22, COL.BLANCO, 0.06); h.position.y = -0.55; a.add(m, h); body.add(a); return a; };
  P.armL = arm(-1); P.armR = arm(1);
  const leg = k => { const l = new THREE.Group(); l.position.set(k * 0.24, 0.4, 0); const m = box(0.2, 0.32, 0.2, color, 0.05); m.position.y = -0.17; const f = box(0.26, 0.12, 0.34, COL.NEGRO, 0.04); f.position.set(0, -0.34, 0.05); l.add(m, f); g.add(l); return l; };
  P.legL = leg(-1); P.legR = leg(1);
  g.scale.setScalar(s); g.userData.P = P;
  keep(body, eyes, P.armL, P.armR, P.legL, P.legR, cap, ...P.pup);
  return g;
}
// pose: {wave, point (lado ±1), jump, talk, look:[x,y], shrug, cheer, sad, walk}
function pose(b, lt, o = {}) {
  const P = b.userData.P; b.visible = true;
  const breathe = Math.sin(lt * 3.1) * 0.025;
  P.body.scale.set(1 - breathe * 0.5, 1 + breathe, 1);
  const bl = (lt * 0.9 + (o.seed || 0)) % 3.2; P.eyes.scale.y = bl < 0.12 ? 0.15 : 1;
  const lk = o.look || [0, 0]; P.pup.forEach(p => { p.position.x += lk[0] * 0.05; p.position.y += lk[1] * 0.05; });
  P.armL.rotation.z = -0.15 + Math.sin(lt * 2.2) * 0.05; P.armR.rotation.z = 0.15 - Math.sin(lt * 2.2) * 0.05;
  if (o.talk) { P.body.rotation.z = Math.sin(lt * 4) * 0.04; P.armR.rotation.z = 0.5 + Math.sin(lt * 5) * 0.25; P.armR.rotation.x = -0.4; }
  if (o.wave) { P.armR.rotation.z = 2.5 + Math.sin(lt * 9) * 0.35; }
  if (o.point) { const k = o.point; (k > 0 ? P.armR : P.armL).rotation.z = k * 1.45; (k > 0 ? P.armR : P.armL).rotation.x = -0.25; }
  if (o.cheer) { const w = Math.sin(lt * 10) * 0.2; P.armL.rotation.z = -2.6 + w; P.armR.rotation.z = 2.6 - w; }
  if (o.shrug) { P.armL.rotation.z = -1.0; P.armR.rotation.z = 1.0; P.cap.rotation.z = Math.sin(lt * 2) * 0.08; }
  if (o.sad) { P.body.rotation.x = 0.2; P.eyes.scale.y *= 0.55; P.armL.rotation.z = -0.05; P.armR.rotation.z = 0.05; }
  if (o.scared) { shake(P.body, lt, 0.015, 50); P.eyes.scale.set(1.25, 1.25 * P.eyes.scale.y, 1); P.armL.rotation.z = -2.2; P.armR.rotation.z = 2.2; }
  if (o.walk) { const w = Math.sin(lt * 9); P.legL.rotation.x = w * 0.5; P.legR.rotation.x = -w * 0.5; P.armL.rotation.x = -w * 0.4; P.armR.rotation.x = w * 0.4; b.position.y += Math.abs(w) * 0.05; }
  if (o.jump) { const j = Math.max(0, Math.sin(lt * 5)); b.position.y += j * 0.45; P.body.scale.y *= 1 + j * 0.06; }
  if (o.hold) { P.armL.rotation.z = -0.9; P.armR.rotation.z = 0.9; P.armL.rotation.x = P.armR.rotation.x = -1.0; }
  if (o.nose) { P.armR.rotation.z = 2.2; P.armR.rotation.x = -1.1; }
  return b;
}

// ---- cámara: mira a tgt a distancia dist, gira suave de a0 a a1 y se acerca un poquito
function cam(lt, d, tgt, dist = 9, h = 1.6, a0 = -0.12, a1 = 0.12, fov = 40, push = 0.1) {
  const p = easeIO(clamp(lt / Math.max(1, d))); const a = lerp(a0, a1, p), r = dist * 0.88 * (1 - push * p);
  return { pos: V(tgt.x + Math.sin(a) * r, tgt.y + h, tgt.z + Math.cos(a) * r), tgt, fov };
}
// ---- molécula de bolitas: atoms [[x,y,z,color,r]], bonds [[i,j]]
function makeMol(atoms, bonds) {
  const g = new THREE.Group();
  atoms.forEach(([x, y, z, c, r]) => { const s = sph(r || 0.22, c, 24); s.position.set(x, y, z); g.add(s); });
  bonds.forEach(([i, j]) => { const a = V(...atoms[i].slice(0, 3)), b = V(...atoms[j].slice(0, 3)); const L = a.distanceTo(b); const c = cyl(0.06, 0.06, L, COL.GRIS, 10); c.position.copy(a).add(b).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); });
  return g;
}
// ---- cartel de texto parado (con poste)
function makeSign(text, w = 1.6, bg = '#ffffff', color = '#1c1c1c') {
  const g = new THREE.Group(); const b = box(w + 0.12, w * 0.42, 0.08, COL.MADERA, 0.03); b.position.y = 1.3; const l = label(text, w, { bg, color, border: false }); l.position.set(0, 1.3, 0.05);
  const p = box(0.1, 1.1, 0.1, COL.MADERA, 0.03); p.position.y = 0.55; g.add(b, l, p); return g;
}
// ---- nube de gas/olor hecha de bolitas
function makePuff(color, n = 7, r = 0.35, seed = 1) {
  const g = new THREE.Group(); const R = rng(seed);
  for (let i = 0; i < n; i++) { const s = sph(r * (0.6 + R() * 0.6), color, 20); s.position.set((R() - 0.5) * r * 3, (R() - 0.5) * r * 1.4, (R() - 0.5) * r); g.add(s); }
  return g;
}
// ---- frasquito simple (sin cara) con etiqueta
function makeVial(color = COL.MORADO, h = 1.2, capC = COL.ORO, text = '') {
  const g = new THREE.Group(); const b = box(0.7, h, 0.45, color, 0.08); b.position.y = h / 2; const c = box(0.36, 0.3, 0.36, capC, 0.05); c.position.y = h + 0.2;
  const n = cyl(0.09, 0.1, 0.1, COL.ACERO, 12); n.position.y = h + 0.03; g.add(b, c, n);
  if (text) { const l = label(text, 0.56, { bg: '#f6f1e4', size: 90 }); l.position.set(0, h * 0.45, 0.235); g.add(l); }
  return g;
}
// ---- planta de hojitas (pasto/arbusto)
function makeTuft(color = COL.VERDE, n = 9, h = 0.9, seed = 3) {
  const g = new THREE.Group(); const R = rng(seed);
  for (let i = 0; i < n; i++) { const l = cyl(0.0, 0.06, h * (0.7 + R() * 0.5), color, 6); const a = i / n * Math.PI * 2; l.position.set(Math.cos(a) * 0.08, l.geometry.parameters.height / 2, Math.sin(a) * 0.08); l.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35); g.add(l); }
  return g;
}
// ---- árbol de bloques
function makeTree(trunkH = 1.6, crown = 1.0, leaf = COL.VERDE, trunk = COL.MADERA) {
  const g = new THREE.Group(); const t = cyl(0.16, 0.22, trunkH, trunk, 12); t.position.y = trunkH / 2;
  const c1 = sph(crown, leaf, 20); c1.position.y = trunkH + crown * 0.6; const c2 = sph(crown * 0.75, leaf, 18); c2.position.set(crown * 0.6, trunkH + crown * 0.2, 0.1); const c3 = sph(crown * 0.7, leaf, 18); c3.position.set(-crown * 0.6, trunkH + crown * 0.3, -0.1);
  g.add(t, c1, c2, c3); return g;
}
// ---- texto 3D plano grande (número, signo)
function bigText(text, w = 1.6, color = '#1c1c1c', bg = null) { return label(text, w, { color, bg, border: !!bg, size: 150 }); }
// ---- nariz cuadradita
function makeNose(color = 0xf2b8a0, s = 1) {
  const g = new THREE.Group(); const n = box(0.6, 0.9, 0.55, color, 0.18); n.position.y = 0.45; const t = sph(0.32, color, 20); t.position.set(0, 0.1, 0.2);
  [-1, 1].forEach(k => { const h = sph(0.1, 0x5a3a30, 12); h.position.set(k * 0.15, -0.05, 0.38); h.scale.set(1, 0.6, 0.6); g.add(h); }); g.add(n, t); g.scale.setScalar(s); return g;
}
// apaga/prende una lista de objetos de acuerdo con su momento de entrada
function popAll(list, lt, at, gap = 0.12, dur = 0.4) { list.forEach((o, i) => popIn(o, lt, at + i * gap, dur)); }

// ================================================================== 01 · PIXEL · El olor que le ponen al gas
const bot = reg(makeBot(COL.MORADO));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const GREEN = 0x9bd34a, GASC = 0xbfe8ff;
// estufa
const stove = reg(new THREE.Group()); { const b = box(1.6, 0.9, 1.0, COL.BLANCO, 0.05); b.position.y = 0.45; const top = box(1.6, 0.06, 1.0, COL.NEGRO, 0.02); top.position.y = 0.93;
  const door = box(1.1, 0.5, 0.04, COL.NEGRO, 0.03); door.position.set(0, 0.42, 0.51); stove.add(b, top, door);
  [-0.4, 0.4].forEach(x => { const r = tor(0.18, 0.04, COL.ACERO, 16); r.rotation.x = Math.PI / 2; r.position.set(x, 0.98, 0); stove.add(r); });
  [-0.5, -0.17, 0.17, 0.5].forEach(x => { const k = cyl(0.06, 0.06, 0.06, COL.ROJO, 10); k.rotation.x = Math.PI / 2; k.position.set(x, 0.78, 0.52); stove.add(k); }); }
stove.position.set(0.7, 0, 0);
const stink = reg(makePuff(GREEN, 7, 0.28, 4)); stink.position.set(0.7, 1.7, 0.2);
// tanque de gas
const tank = reg(new THREE.Group()); { const c = cyl(0.55, 0.55, 1.5, 0xd9d4c8, 24); c.position.y = 0.85; const t = sph(0.55, 0xd9d4c8, 24); t.position.y = 1.6; t.scale.y = 0.5;
  const v = cyl(0.12, 0.12, 0.25, COL.ACERO, 12); v.position.y = 1.95; const h = tor(0.2, 0.04, COL.ACERO, 16); h.rotation.x = Math.PI / 2; h.position.y = 2.1; const b = cyl(0.5, 0.5, 0.1, 0x9a8f7f, 24); b.position.y = 0.05;
  const l = label('GAS', 0.7, { bg: '#ffffff', size: 110 }); l.position.set(0, 0.95, 0.56); tank.add(c, t, v, h, b, l); }
tank.position.set(0.8, 0, -0.2);
const leak = makeEmitter(40, GASC, 0.09);
// escuela
const school = reg(new THREE.Group()); { const b = box(2.6, 1.3, 1.2, 0xd8644a, 0.03); b.position.y = 0.65; const r = mesh(new THREE.ConeGeometry(1.9, 0.7, 4), 0x6b4a3a); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.6); r.position.y = 1.65;
  const tw = box(0.5, 0.7, 0.5, 0xd8644a, 0.03); tw.position.y = 2.2; const tr = mesh(new THREE.ConeGeometry(0.42, 0.5, 4), 0x6b4a3a); tr.rotation.y = Math.PI / 4; tr.position.y = 2.8;
  const dr = box(0.45, 0.7, 0.05, 0x5a3a2a, 0.02); dr.position.set(0, 0.35, 0.61); school.add(b, r, tw, tr, dr);
  [-0.9, -0.5, 0.5, 0.9].forEach(x => [0.5, 1.0].forEach(y => { const w = box(0.26, 0.28, 0.04, 0xbfe8ff, 0.02); w.position.set(x, y, 0.61); school.add(w); })); }
const sign37 = reg(makeSign('1937', 1.2)); sign37.position.set(-1.5, 0, 0.6);
const boom = makeEmitter(50, COL.NARANJA, 0.14); const smoke = makeEmitter(30, 0x8d8d8d, 0.22);
// gotero, huevo, col
const dropper = reg(new THREE.Group()); { const g = cyl(0.12, 0.12, 0.6, glassMat(0xe2f4ff, 0.5), 12); g.position.y = 0.3; const liq = cyl(0.1, 0.1, 0.35, GREEN, 12); liq.position.y = 0.2; const bulb = sph(0.16, COL.ROJO, 14); bulb.position.y = 0.72; const tip = cyl(0.02, 0.06, 0.2, glassMat(), 8); tip.position.y = -0.1; dropper.add(g, liq, bulb, tip); }
dropper.position.set(0.8, 2.9, -0.2);
const drop = reg(sph(0.07, GREEN, 10)); drop.position.set(0.8, 2.7, -0.2); drop.scale.y = 1.4;
const tagM = reg(label('MERCAPTANO', 1.6, { bg: '#ffe14a', size: 90 })); tagM.position.set(0.5, 3.15, 0.3);
const egg = reg(new THREE.Group()); { const e = sph(0.32, 0xfff4dc, 20); e.scale.y = 1.25; e.position.y = 0.4; const y = sph(0.16, 0xf6c400, 12); y.position.set(0, 0.5, 0.25); egg.add(e, y); } egg.position.set(-0.4, 0, 1.1);
const cabbage = reg(new THREE.Group()); { const c = sph(0.38, 0x8fcf5a, 16); c.position.y = 0.38; const l1 = sph(0.3, 0x6fb44a, 14); l1.position.set(0.18, 0.42, 0.1); cabbage.add(c, l1); } cabbage.position.set(1.4, 0, 1.0);
// alberca
const pool = reg(new THREE.Group()); { const rim = box(3.6, 0.3, 2.2, COL.BLANCO, 0.04); rim.position.y = 0.15; const w = box(3.3, 0.06, 1.9, 0x3aa0e8, 0.02); w.position.y = 0.31; pool.add(rim, w);
  [-1.2, -0.6, 0, 0.6, 1.2].forEach(x => { const l = box(0.04, 0.02, 1.8, COL.BLANCO, 0.01); l.position.set(x, 0.35, 0); pool.add(l); }); }
pool.position.set(0.3, 0, -0.6);
const bigDrop = reg(sph(0.1, GREEN, 10)); bigDrop.position.set(0.6, 2.6, -0.4); bigDrop.scale.y = 1.4;
const ring = reg(tor(0.3, 0.03, 0x9fe0ff, 24)); ring.rotation.x = Math.PI / 2; ring.position.set(0.6, 0.36, -0.4);
// molécula con azufre (amarillo) + nariz
const molS = reg(makeMol([[0, 0, 0, 0xf2d43a, 0.38], [0.6, 0.35, 0, COL.GRIS, 0.24], [1.15, 0.0, 0, COL.GRIS, 0.24], [-0.45, -0.35, 0, COL.BLANCO, 0.16], [0.6, 0.9, 0, COL.BLANCO, 0.14], [1.6, 0.3, 0, COL.BLANCO, 0.14]], [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]]));
molS.position.set(0.1, 1.9, 0);
const tagS = reg(label('S = AZUFRE', 1.4, { bg: '#ffe14a', size: 90 })); tagS.position.set(0.5, 3.0, 0.2);
const nose = reg(makeNose(0xf0b393, 1.1)); nose.position.set(1.2, 0.0, 0.3);
const arrowS = reg(makeArrow(COL.ROJO, 0.7, 0.1)); arrowS.position.set(0.0, 1.0, 0.5);
// zorrillo
const skunk = reg(new THREE.Group()); { const b = box(1.0, 0.55, 0.5, COL.NEGRO, 0.12); b.position.y = 0.45; const st = box(0.9, 0.08, 0.2, COL.BLANCO, 0.03); st.position.y = 0.74;
  const h = box(0.42, 0.4, 0.42, COL.NEGRO, 0.1); h.position.set(0.62, 0.55, 0); const sn = box(0.14, 0.12, 0.14, 0xf28cb8, 0.03); sn.position.set(0.86, 0.5, 0);
  [-1, 1].forEach(k => { const e = box(0.08, 0.1, 0.03, COL.BLANCO, 0.02); e.position.set(0.8, 0.62, k * 0.1); const ea = box(0.1, 0.12, 0.08, COL.NEGRO, 0.02); ea.position.set(0.55, 0.8, k * 0.14); skunk.add(e, ea); });
  const t1 = box(0.3, 0.7, 0.3, COL.NEGRO, 0.1); t1.position.set(-0.6, 0.9, 0); t1.rotation.z = 0.4; const t2 = box(0.12, 0.6, 0.12, COL.BLANCO, 0.04); t2.position.set(-0.62, 0.95, 0.12); t2.rotation.z = 0.4;
  [-0.35, 0.35].forEach(x => [-0.15, 0.15].forEach(z => { const l = box(0.12, 0.2, 0.12, COL.NEGRO, 0.03); l.position.set(x, 0.1, z); skunk.add(l); })); skunk.add(b, st, h, sn, t1, t2); }
skunk.position.set(-0.3, 0, 0); skunk.rotation.y = 0.3;
const spray = makeEmitter(40, GREEN, 0.1); const spS = makeEmitter(8, 0xf2d43a, 0.13);
// comida podrida + alarma
const apple = reg(new THREE.Group()); { const a = sph(0.4, 0x8a6a2a, 16); a.position.y = 0.4; const sp = sph(0.12, 0x4f3a16, 8); sp.position.set(0.2, 0.55, 0.25); const st = cyl(0.03, 0.03, 0.2, 0x5a3a2a, 6); st.position.y = 0.86; apple.add(a, sp, st); }
apple.position.set(-0.2, 0, 0.6);
const flies = makeEmitter(6, COL.NEGRO, 0.05);
const siren = reg(new THREE.Group()); { const b = cyl(0.3, 0.35, 0.15, COL.NEGRO, 16); b.position.y = 0.07; const d = sph(0.28, COL.ROJO, 16); d.position.y = 0.2; d.scale.y = 1.1; siren.add(b, d); siren.userData.d = d; keep(d); }
siren.position.set(1.0, 2.0, 0.3);
// perfume + toronja
const perfume = reg(makeVial(COL.ROSA, 1.2, COL.ORO, 'EDP')); perfume.position.set(0.7, 0, 0.2);
const grape = reg(new THREE.Group()); { const g = sph(0.55, 0xf08a5a, 24); g.position.y = 0.55; const cut = cyl(0.53, 0.53, 0.04, 0xf27a8a, 24); cut.rotation.x = Math.PI / 2; cut.position.set(0, 0.55, 0.42);
  for (let i = 0; i < 8; i++) { const sg = box(0.03, 0.42, 0.01, 0xfbd0c8, 0.005); sg.rotation.z = i / 8 * Math.PI; sg.position.set(0, 0.55, 0.45); grape.add(sg); } grape.add(g, cut); }
grape.position.set(-0.1, 0, 0.5);
const tankMini = reg(tank.clone()); tankMini.scale.setScalar(0.7); tankMini.position.set(1.5, 0, -0.3);
const primos = reg(label('PRIMOS', 1.3, { bg: '#ffffff', size: 100 })); primos.position.set(0.7, 2.6, 0.3);
const tinyMol = reg(makeMol([[0, 0, 0, 0xf2d43a, 0.3], [0.45, 0.3, 0, COL.GRIS, 0.2], [-0.4, 0.25, 0, COL.BLANCO, 0.14]], [[0, 1], [0, 2]])); tinyMol.position.set(-0.1, 1.6, 0.6);
// coladera
const sewer = reg(new THREE.Group()); { const f = cyl(0.65, 0.65, 0.06, COL.GRIS, 24); f.position.y = 0.03; sewer.add(f); for (let i = -2; i <= 2; i++) { const b = box(1.0, 0.05, 0.08, 0x444444, 0.01); b.position.set(0, 0.07, i * 0.2); sewer.add(b); } }
sewer.position.set(0.9, 0, 1.1);
const stinkP = reg(makePuff(GREEN, 6, 0.22, 9)); stinkP.position.set(0.7, 1.8, 0.2);
// casa (ventana) + cerillo
const house = reg(new THREE.Group()); { const w = box(2.6, 2.4, 0.2, 0xf2e2c0, 0.03); w.position.y = 1.2; const fr = box(1.2, 1.0, 0.1, COL.MADERA, 0.02); fr.position.set(0.3, 1.5, 0.12);
  const gl = box(1.0, 0.85, 0.04, 0x9fd8ff, 0.01); gl.position.set(0.3, 1.5, 0.15); house.add(w, fr, gl); const sash = box(1.0, 0.42, 0.06, COL.MADERA, 0.02); sash.position.set(0.3, 1.25, 0.2); house.add(sash); house.userData.sash = sash; keep(sash); }
house.position.set(0.2, 0, -1.0);
const match = reg(new THREE.Group()); { const s = box(0.06, 0.6, 0.06, COL.MADERA, 0.01); s.position.y = 0.3; const h = sph(0.07, COL.ROJO, 10); h.position.y = 0.63; match.add(s, h); } match.position.set(1.3, 0.8, 0.5); match.rotation.z = 0.5;
const noX = reg(label('✕', 0.9, { color: '#e0342a', size: 170 })); noX.position.set(1.3, 1.15, 0.6);
// balanza final
const scale = reg(new THREE.Group()); { const p = box(0.12, 1.8, 0.12, COL.ORO, 0.03); p.position.y = 0.9; const base = box(1.0, 0.12, 0.6, COL.ORO, 0.03); base.position.y = 0.06;
  const beam = new THREE.Group(); beam.position.y = 1.8; const bm = box(2.4, 0.08, 0.08, COL.ORO, 0.02); beam.add(bm);
  [-1, 1].forEach(k => { const pan = cyl(0.42, 0.32, 0.1, COL.ORO, 20); pan.position.set(k * 1.1, -0.7, 0); const c = box(0.02, 0.62, 0.02, COL.NEGRO, 0.005); c.position.set(k * 1.1, -0.36, 0); beam.add(pan, c); });
  scale.add(p, base, beam); scale.userData.beam = beam; keep(beam); }
scale.position.set(0.45, 0, -0.2); scale.scale.setScalar(0.75);
const sL = reg(makePuff(GREEN, 4, 0.16, 2)); sL.position.set(-0.8, 1.35, -0.2);
const sR = reg(new THREE.Group()); { const f = makeRose(COL.PETALO, 0.6); f.scale.setScalar(0.6); sR.add(f); } sR.position.set(1.4, 1.17, -0.2);
const coins = makeEmitter(14, COL.ORO, 0.1, { geo: new THREE.CylinderGeometry(0.1, 0.1, 0.03, 8) });

const SCENES = {
  gancho(lt, d, cue) { show(stove); HB(lt, -0.8, 0.2, 0.3, lt > C(cue, 'feo', 1.5) ? { scared: 1 } : { nose: 1 });
    const f = C(cue, 'feo', 1.5); popIn(stink, lt, f); if (lt > f) { stink.position.y += Math.sin(lt * 3) * 0.08; stink.rotation.y = lt; }
    return cam(lt, d, V(0, 1.2, 0), 8.5, 1.0); },
  peligro(lt, d, cue) { show(tank); HB(lt, -1.0, 0.3, 0.2, { look: [-1, 0] });
    const f = C(cue, 'fuga', 2); emit(leak, lt, { t0: f, origin: V(0.8, 2.0, -0.2), dir: V(-0.4, 0.5, 0.3), speed: 0.7, spread: 0.8, life: 2.2, grow: true, seed: 3 });
    if (lt > f) leak.material.opacity = 0.35, leak.material.transparent = true;
    return cam(lt, d, V(0, 1.3, 0), 8.5, 1.0, 0.2, -0.1); },
  escuela(lt, d, cue) { show(school); school.position.set(0.3, 0, -0.6); popIn(sign37, lt, 0.2);
    const tb = d * 0.55; emit(boom, lt, { t0: tb, t1: tb + 0.5, origin: V(0.3, 1.0, -0.4), dir: V(0, 1, 0), speed: 2.5, spread: 1.6, life: 0.9, grav: 2, seed: 5 });
    emit(smoke, lt, { t0: tb, origin: V(0.3, 1.5, -0.6), dir: V(0, 1, 0), speed: 0.8, spread: 0.6, life: 2.5, grow: true, seed: 7 });
    if (lt > tb && lt < tb + 0.6) shake(school, lt, 0.06, 60);
    return cam(lt, d, V(0, 1.3, 0), 9.5, 1.2, -0.15, 0.1); },
  mercaptano(lt, d, cue) { show(tank); HB(lt, -1.1, 0.4, 0.3, { point: 1 });
    const q = C(cue, 'quim', 0.5); dropIn(dropper, lt, q, 2); popIn(tagM, lt, q + 0.2);
    const k = ((lt - q - 0.6) % 0.9) / 0.9; if (lt > q + 0.6) { show(drop); drop.position.y = lerp(2.7, 2.0, easeIn(k)); }
    const h = C(cue, 'huevo', 2.5); popIn(egg, lt, h); popIn(cabbage, lt, h + 0.25);
    return cam(lt, d, V(0.2, 1.6, 0), 9.5, 1.0); },
  ppb(lt, d, cue) { show(pool); HB(lt, -1.1, 1.0, 0.4, { point: 1 });
    const g = C(cue, 'gota', 1.5); if (lt > g) { show(bigDrop); const p = prog(lt, g, g + 0.8); bigDrop.position.y = lerp(2.6, 0.4, easeIn(p)); if (p >= 1) bigDrop.visible = false;
      const r = prog(lt, g + 0.8, g + 2.0); if (r > 0 && r < 1) { show(ring); ring.scale.setScalar(1 + r * 4); } }
    const a = C(cue, 'alberca', 2.5);
    return cam(lt, d, V(0.2, 0.8, -0.3), lt > a ? 10 : 8, lt > a ? 3.5 : 1.6, -0.1, 0.1, 40, 0); },
  azufre(lt, d, cue) { popIn(molS, lt, 0.1); popIn(tagS, lt, 0.5); molS.rotation.y = lt * 0.6; popIn(nose, lt, C(cue, 'rapido', 2.5)); HB(lt, -1.2, 0.4, 0.3, { talk: 1 });
    const r = C(cue, 'rapido', 2.5); if (lt > r) { show(arrowS); const p = easeOut(prog(lt, r, r + 0.4)); arrowS.position.set(lerp(-0.2, 0.5, p), 1.0, 0.6); }
    return cam(lt, d, V(0.1, 1.6, 0), 9, 0.6); },
  zorrillo(lt, d, cue) { show(skunk); HB(lt, 1.2, 0.5, -0.5, { scared: lt > 1 });
    const a = C(cue, 'azufre', 1.5); emit(spray, lt, { t0: 0.6, origin: V(-0.9, 1.0, 0), dir: V(-0.1, 0.8, 0.4), speed: 1.4, spread: 0.7, life: 1.6, grow: true, seed: 2 });
    emit(spS, lt, { t0: a, origin: V(-0.9, 1.0, 0), dir: V(-0.1, 0.8, 0.4), speed: 1.2, spread: 0.6, life: 1.6, seed: 4 });
    skunk.rotation.y = 0.3 + Math.sin(lt * 2) * 0.05;
    return cam(lt, d, V(0.4, 1.0, 0), 8, 1.0, 0.1, -0.1); },
  alarma(lt, d, cue) { const p = C(cue, 'podrida', 1.2); popIn(apple, lt, p); emit(flies, lt, { t0: p, origin: V(-0.2, 1.1, 0.6), dir: V(0, 1, 0), speed: 0.2, spread: 3, life: 1.2, seed: 8 });
    show(nose); nose.position.set(1.0, 0, 0.2); HB(lt, -1.15, 0.2, 0.4, { scared: lt > p + 0.5 });
    popIn(siren, lt, p + 1.0); siren.userData.d.material = (Math.floor(lt * 6) % 2) ? toon(COL.ROJO) : toon(0xffe14a);
    return cam(lt, d, V(0, 1.2, 0), 9, 1.0); },
  perfume(lt, d) { popIn(perfume, lt, 0.2); HB(lt, -0.8, 0.3, 0.3, { jump: lt > 1.2, look: [1, 0] }); perfume.rotation.y = Math.sin(lt) * 0.3;
    return cam(lt, d, V(0, 1.1, 0), 7.5, 0.8); },
  toronja(lt, d, cue) { popIn(grape, lt, 0.1); const pr = C(cue, 'primo', 2); popIn(tankMini, lt, pr); popIn(primos, lt, pr + 0.2); HB(lt, -1.15, 0.6, 0.4, { point: 1 });
    const di = C(cue, 'diminuta', 3.5); if (lt > di) { show(tinyMol); tinyMol.scale.setScalar(lerp(1, 0.25, easeOut(prog(lt, di, di + 0.8)))); tinyMol.rotation.y = lt; }
    return cam(lt, d, V(0.1, 1.2, 0), 9, 0.9); },
  dosis(lt, d, cue) { show(perfume); perfume.rotation.y = 0; HB(lt, -1.2, 0.4, 0.3, lt > C(cue, 'mas', 1.5) + 0.4 ? { scared: 1 } : { look: [1, 1] });
    const m = C(cue, 'mas', 1.5); show(dropper); dropper.position.set(0.7, 2.4, 0.2); const k = ((lt) % 0.8) / 0.8; show(drop); drop.position.set(0.7, lerp(2.2, 1.5, easeIn(k)), 0.2);
    popIn(stinkP, lt, m + 0.3); if (lt > m) stinkP.scale.multiplyScalar(1 + Math.min(1, (lt - m) * 0.3)); popIn(sewer, lt, m + 0.6);
    return cam(lt, d, V(0, 1.3, 0), 8.5, 1.0); },
  casa(lt, d, cue) { show(house); const n = C(cue, 'nada', 2); house.userData.sash.position.y += easeOut(prog(lt, 0.3, 1.2)) * 0.45;
    popIn(match, lt, n); popIn(noX, lt, n + 0.2); HB(lt, lerp(-0.4, -2.6, prog(lt, n + 1.2, d)), 0.6, lt > n + 1.2 ? -Math.PI / 2 : 0.3, lt > n + 1.2 ? { walk: 1 } : { talk: 1 });
    return cam(lt, d, V(0, 1.3, 0), 9, 0.8); },
  final(lt, d, cue) { show(scale, sL, sR); const tilt = Math.sin(lt * 1.6) * 0.18; scale.userData.beam.rotation.z = tilt;
    sL.position.set(0.45 - 0.82, 1.0 - Math.sin(tilt) * 0.82, -0.2); sR.position.set(0.45 + 0.82, 0.88 + Math.sin(tilt) * 0.82, -0.2); sL.scale.setScalar(0.8); sR.scale.setScalar(0.8);
    HB(lt, -1.2, 0.9, 0.4, { cheer: lt > C(cue, 'dosis', 3) });
    emit(coins, lt, { t0: C(cue, 'dosis', 3), origin: V(0.3, 2.6, 0), dir: V(0, 1, 0), speed: 2, spread: 1.4, life: 1.3, grav: 4, seed: 1 });
    return cam(lt, d, V(0.1, 1.3, 0), 9, 0.9); },
};

// ------------------------------------------------------------------ render con estilo
const outline = new OutlineEffect(renderer, { defaultThickness: S.outline ? S.outline.thickness : 0.006, defaultColor: S.outline ? S.outline.color : [0, 0, 0], defaultAlpha: 1 });
floor.material.userData.outlineParameters = { visible: false }; wall.material.userData.outlineParameters = { visible: false };
if (S.lowres > 1) renderer.setSize(Math.round(W / S.lowres), Math.round(H / S.lowres));
renderer.setClearColor(0x000000, 0);
function beatAt(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return B[i]; }
function titleDefault(x, text, color, a) {
  const s = 1 + 0.35 * (1 - easeOut(a / 0.18)); x.save(); x.globalAlpha = clamp(a / 0.1); x.translate(W / 2, S.titleY); x.scale(s, s);
  let size = 150; x.font = `${size}px Anton`; while (x.measureText(text).width > 960 && size > 60) { size -= 4; x.font = `${size}px Anton`; }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 18; x.strokeStyle = '#f2ecdf'; x.strokeText(text, 0, 0);
  x.fillStyle = color === 'r' ? '#e0342a' : '#1c1c1c'; x.fillText(text, 0, 0); x.restore();
}
window.renderAt = t => {
  resetWorld();
  const b = beatAt(t), lt = t - b.start, d = b.end - b.start;
  const cue = {}; for (const [k, v] of Object.entries(b.cues || {})) cue[k] = v - b.start;
  const cam = SCENES[b.scene](lt, d, cue, t, b);
  camera.fov = cam.fov || 40; camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
  // si el anfitrión se sale por un lado, se corre la cámara (hasta 0.7 unidades)
  if (typeof bot !== 'undefined' && bot.visible) {
    camera.updateMatrixWorld(); const bb = new THREE.Box3().setFromObject(bot); const right = V(1, 0, 0).applyQuaternion(camera.quaternion);
    let minX = 1, maxX = -1; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const p = V(x, y, z).project(camera); minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); }
    const m = Math.max(-minX, maxX); if (m > 0.92) { const fwd = V(0, 0, -1).applyQuaternion(camera.quaternion); const D = bb.getCenter(V(0, 0, 0)).sub(camera.position).dot(fwd);
      const back = Math.min(D * (m / 0.92 - 1), D * 0.45); camera.position.addScaledVector(fwd, -back); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H); BG(ctx, t);
  if (S.outline) outline.render(scene, camera); else renderer.render(scene, camera);
  ctx.imageSmoothingEnabled = S.smooth;
  if (POST) POST(ctx, renderer.domElement); else ctx.drawImage(renderer.domElement, 0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  OVER(ctx, t);
  const a = t - b.titleAt; if (b.title && a >= 0) (TITLE || titleDefault)(ctx, b.title, b.color, a);
  return out2d.toDataURL('image/jpeg', 0.93);
};
window.ready = true;
