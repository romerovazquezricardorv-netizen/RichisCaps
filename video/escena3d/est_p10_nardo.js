// Escena generada con armar_est.sh. No editar a mano: se edita partes_est/p10_nardo.js
const ESTILO = 'escultura';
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
  for (let i = 0; i < n; i++) { const hh = h * (0.7 + R() * 0.5); const l = cyl(0.0, 0.06, hh, color, 6); const a = i / n * Math.PI * 2; l.position.set(Math.cos(a) * 0.08, hh / 2, Math.sin(a) * 0.08); l.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35); g.add(l); }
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

// ================================================================== ESTILO «ESCULTURA»
// Malla esculpida (teselada y deformada con ruido), ruido procedural en cada superficie (relieve + cavidades),
// oclusión ambiental en pantalla, sombras suaves (VSM), contorno de tinta, brillo plano de borde duro,
// reflejo plano en el piso y luz de borde. Personajes con esqueleto (SkinnedMesh) en est/esqueleto.js.
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ---- ruido en JS (para esculpir la geometría)
function _hash(x, y, z, s) { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453; return n - Math.floor(n); }
function vnoise(x, y, z, s = 0) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z); let fx = x - ix, fy = y - iy, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const h = (a, b, c) => _hash(ix + a, iy + b, iz + c, s);
  const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(h(0, 0, 0), h(1, 0, 0), fx), l(h(0, 1, 0), h(1, 1, 0), fx), fy), l(l(h(0, 0, 1), h(1, 0, 1), fx), l(h(0, 1, 1), h(1, 1, 1), fx), fy), fz);
}
// desplaza cada vértice con un campo de ruido (mismo desplazamiento para vértices repetidos: la malla no se abre)
function sculptGeo(g, amp, freq, seed = 1) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = freq, f2 = freq * 2.7;
    const d = k => (vnoise(x * f, y * f, z * f, seed + k) - 0.5) + 0.45 * (vnoise(x * f2, y * f2, z * f2, seed + k + 7) - 0.5);
    p.setXYZ(i, x + d(0) * amp, y + d(1) * amp, z + d(2) * amp);
  }
  g.computeVertexNormals(); return g;
}
let _sculptSeed = 1;
function sculptMesh(m) {
  if (m.userData.noSculpt || !m.geometry || !m.geometry.attributes.position) return;
  let g = m.geometry; g.computeBoundingBox(); const s = g.boundingBox.getSize(V(0, 0, 0));
  const L = Math.max(s.x, s.y, s.z), mn = Math.max(1e-4, Math.min(s.x || L, s.y || L, s.z || L));
  if (!(L > 0)) return;
  g = g.index ? g.toNonIndexed() : g.clone();
  g.deleteAttribute('normal'); if (g.attributes.uv) g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1');
  g = new TessellateModifier(Math.max(0.045, L / 16), 5).modify(g);
  g = mergeVertices(g, 1e-4);
  const amp = Math.min(0.032 * Math.min(L, 1.4), 0.22 * mn);
  sculptGeo(g, amp, 2.4 / Math.max(0.3, Math.min(L, 2)), _sculptSeed++);
  m.geometry = g;
}

// ---- GLSL: ruido procedural (relieve esculpido, cavidades, manchas de color)
const NOISE_GLSL = `
float _h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float _vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(_h3(i), _h3(i + vec3(1,0,0)), f.x), mix(_h3(i + vec3(0,1,0)), _h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(_h3(i + vec3(0,0,1)), _h3(i + vec3(1,0,1)), f.x), mix(_h3(i + vec3(0,1,1)), _h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float _fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * _vn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
float _ridge(vec3 p){ return 1.0 - abs(2.0 * _vn(p) - 1.0); }
vec3 _bump(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd){
  vec3 sx = dFdx(surf_pos), sy = dFdy(surf_pos);
  vec3 R1 = cross(sy, surf_norm), R2 = cross(surf_norm, sx);
  float det = dot(sx, R1) * fd; vec3 g = sign(det) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(det) * surf_norm - g); }
`;
const UNI = { uKeyV: { value: V(0, 1, 0) }, uRimC: { value: new THREE.Color(0xfff1d6) }, uRimK: { value: 0.7 }, uSpecK: { value: 0.42 } };
// sculptShader: inyecta el ruido en un MeshStandardMaterial. world=true usa coordenadas de mundo (piso)
function sculptShader(m, o = {}) {
  const freq = (o.freq ?? 5.5).toFixed(2), amp = (o.amp ?? 0.012).toFixed(4), cav = (o.cav ?? 0.3).toFixed(2), mott = (o.mott ?? 0.16).toFixed(2);
  const src = o.world ? 'vec3 _wp4 = (modelMatrix * vec4(transformed, 1.0)).xyz; vObjP = _wp4;' : 'vObjP = position;';
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, UNI);
    if (o.extraUniforms) Object.assign(sh.uniforms, o.extraUniforms);
    sh.vertexShader = 'varying vec3 vObjP;\n' + (o.vertHead || '') + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + src + (o.vertBody || ''));
    sh.fragmentShader = 'varying vec3 vObjP;\nuniform vec3 uKeyV; uniform vec3 uRimC; uniform float uRimK; uniform float uSpecK;\n' + (o.fragHead || '') + NOISE_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 _q = vObjP * ${freq};
        float _hgt = _fbm(_q) * 0.65 + _ridge(_q * 2.6) * 0.35;
        float _m = _fbm(vObjP * 1.7 + 4.0);
        diffuseColor.rgb *= (1.0 - ${mott}) + ${mott} * 2.0 * _m;          // manchas de barro
        diffuseColor.rgb *= mix(1.0 - ${cav}, 1.0, smoothstep(0.25, 0.62, _hgt));   // cavidades (oclusión del relieve)`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 _n0 = normal;
        float _hw = _hgt * ${amp};
        normal = _bump(-vViewPosition, normal, vec2(dFdx(_hw), dFdy(_hw)), faceDirection);`)
      .replace('#include <opaque_fragment>', `
        vec3 _V = normalize(vViewPosition);
        float _ndh = dot(normal, normalize(uKeyV + _V));
        outgoingLight += vec3(1.0, 0.98, 0.94) * smoothstep(0.962, 0.972, _ndh) * uSpecK;   // brillo plano, borde duro
        float _fr = 1.0 - clamp(dot(_n0, _V), 0.0, 1.0);
        outgoingLight += uRimC * smoothstep(0.58, 0.8, _fr) * uRimK * (0.55 + 0.45 * clamp(dot(_n0, uKeyV) + 0.6, 0.0, 1.0));   // luz de borde
        ${o.fragEnd || ''}
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'esc' + freq + amp + cav + mott + (o.world ? 'w' : '') + (o.key || '');
  return m;
}

// ---- materiales del estilo
envRoom(); scene.environmentIntensity = 0.24;
const METALES = new Set([COL.ACERO, COL.ORO, COL.COBRE]);
MATHOOK = (color, o) => {
  const { noLine, plain, map, ...rest } = o; const met = METALES.has(color);
  const m = new THREE.MeshStandardMaterial({ color, roughness: met ? 0.34 : 0.62, metalness: met ? 0.75 : 0, envMapIntensity: met ? 0.8 : 0.14, ...rest });
  if (map) { m.map = map; }
  if (met) { m.envMap = scene.environment; }
  if (noLine) m.userData.outlineParameters = { visible: false };
  return sculptShader(m, met ? { amp: 0.006, cav: 0.18, mott: 0.08, key: 'm' } : {});
};
GLASSHOOK = (color, op) => {
  const m = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.12, metalness: 0, transparent: true, opacity: Math.max(0.32, op), depthWrite: false, envMapIntensity: 1.2 });
  return sculptShader(m, { amp: 0.004, cav: 0.05, mott: 0.04, key: 'g' });
};
MESHHOOK = m => { sculptMesh(m); m.castShadow = m.receiveShadow = true; };
EMITGEO = r => sculptGeo(new THREE.IcosahedronGeometry(r, 2), r * 0.35, 3 / r * 0.2, 3);
LINE.color.set(0x241a14);

// ---- luces, sombras suaves, ambiente
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); { const c = key.shadow.camera; c.left = c.bottom = -7; c.right = c.top = 7; c.near = 1; c.far = 40; c.updateProjectionMatrix(); }
scene.add(key.target);
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.015;
key.intensity = 2.7; key.color.set(0xfff0dc); key.position.set(-8, 9, 3.5);
fill.intensity = 0.25; fill.color.set(0xcfe2ff); fill.position.set(7, 4, 4);
// la luz de borde se hace en el shader (fresnel), para no iluminar el piso
const hemi = scene.children.find(c => c.isHemisphereLight); hemi.intensity = 0.62; hemi.color.set(0xfff4e6); hemi.groundColor.set(0xb89a80);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
S.outline = { thickness: 0.0042, color: [0.09, 0.065, 0.05] };
wall.visible = false; SPLATS.forEach(s => (s.visible = false)); blobMat.opacity = 0;

// piso: barro esculpido con ruido en coordenadas de mundo + reflejo plano
const reflRT = new THREE.WebGLRenderTarget(W / 2, H / 2, { type: THREE.HalfFloatType });
const REFL = { tRefl: { value: reflRT.texture }, uReflVP: { value: new THREE.Matrix4() }, uReflK: { value: 0.22 } };
floor.material = sculptShader(new THREE.MeshStandardMaterial({ color: 0xe0c4a4, roughness: 0.55, envMapIntensity: 0.15 }), {
  world: true, freq: 1.6, amp: 0.02, cav: 0.22, mott: 0.18, key: 'piso', extraUniforms: REFL,
  fragHead: 'uniform sampler2D tRefl; uniform mat4 uReflVP; uniform float uReflK;\n',
  fragEnd: `vec4 _rc = uReflVP * vec4(vObjP, 1.0); vec2 _ruv = _rc.xy / _rc.w * 0.5 + 0.5;
    _ruv += (vec2(_vn(vObjP * 3.0), _vn(vObjP * 3.0 + 7.7)) - 0.5) * 0.012;   // el reflejo se ondula con el ruido
    vec3 _rf = texture2D(tRefl, _ruv).rgb; float _ff = 0.55 + 0.45 * pow(1.0 - clamp(dot(_n0, _V), 0.0, 1.0), 2.0);
    outgoingLight = mix(outgoingLight, _rf, uReflK * _ff);`,
});
floor.material.userData.outlineParameters = { visible: false };
floor.receiveShadow = true;
scene.background = new THREE.Color(0xf3e3cf);
scene.fog = new THREE.Fog(0xf3e3cf, 16, 42);

// colinas de barro al fondo (dan profundidad; también esculpidas)
const HILLS = [];
[[-9, -16, 5.5, 0], [-2, -20, 6.5, 1], [7, -17, 5, 2], [13, -22, 7, 3], [-15, -23, 7, 4]].forEach(([x, z, r, i]) => {
  const h = mesh(new THREE.SphereGeometry(r, 40, 24), toon(0xffffff, { noLine: true })); h.position.set(x, -r * 0.55, z); scene.add(h); HILLS.push(h);
});
// paleta por video: ambiente({cielo, piso, colinas:[...]})
function ambiente(p = {}) {
  if (p.cielo) { scene.background.set(p.cielo); scene.fog.color.set(p.cielo); }
  if (p.piso) floor.material.color.set(p.piso);
  (p.colinas || [0xe8c9a8, 0xd9b9a0, 0xf0d2b0, 0xcfb39a, 0xe2c2a6]).forEach((c, i) => HILLS[i] && (HILLS[i].material = toon(c, { noLine: true })));
  if (p.rim) UNI.uRimC.value.set(p.rim);
}
ambiente();

// ---- pipeline: reflejo → escena con contorno en un render target → oclusión ambiental → composición con tono
const mainRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
mainRT.depthTexture = new THREE.DepthTexture(W, H); mainRT.depthTexture.type = THREE.UnsignedIntType;
const aoRT = new THREE.WebGLRenderTarget(W / 2, H / 2);
const aoMat = new THREE.ShaderMaterial({
  uniforms: { tD: { value: mainRT.depthTexture }, uPi: { value: new THREE.Matrix4() }, uP: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2(W / 2, H / 2) }, uR: { value: 0.55 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tD; uniform mat4 uPi, uP; uniform vec2 uRes; uniform float uR;
    vec3 vpos(vec2 uv){ float d = texture2D(tD, uv).x; vec4 v = uPi * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
    void main(){
      float d = texture2D(tD, vUv).x; if (d >= 0.9999) { gl_FragColor = vec4(1.0); return; }
      vec3 P = vpos(vUv); vec3 N = normalize(cross(dFdx(P), dFdy(P)));
      float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float rpx = clamp(uR * uP[1][1] * 0.5 * uRes.y / -P.z, 3.0, 90.0);
      float occ = 0.0; const int NS = 14;
      for (int i = 0; i < NS; i++) {
        float fi = (float(i) + ign) / float(NS); float a = fi * 37.7 + ign * 6.283; float r = rpx * sqrt(fi);
        vec2 suv = vUv + vec2(cos(a), sin(a)) * r / uRes;
        vec3 Q = vpos(suv); vec3 v = Q - P; float vv = dot(v, v);
        occ += max(0.0, dot(v, N) - 0.012 * -P.z) / (vv + 0.02) * step(vv, uR * uR * 4.0);
      }
      float ao = clamp(1.0 - 2.6 * occ / float(NS) * uR, 0.0, 1.0);
      gl_FragColor = vec4(vec3(ao * ao), 1.0);
    }`,
});
const compMat = new THREE.ShaderMaterial({
  uniforms: { tC: { value: mainRT.texture }, tA: { value: aoRT.texture }, tD: { value: mainRT.depthTexture }, uTx: { value: new THREE.Vector2(2 / W, 2 / H) }, uK: { value: 1.0 }, uDbg: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tA, tD; uniform vec2 uTx; uniform float uK, uDbg;
    void main(){
      vec4 c = texture2D(tC, vUv); float d0 = texture2D(tD, vUv).x;
      float s = 0.0, w = 0.0;
      for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
        vec2 o = vec2(float(x), float(y)) * uTx; float dd = texture2D(tD, vUv + o).x;
        float wt = exp(-abs(dd - d0) * 3000.0); s += texture2D(tA, vUv + o).r * wt; w += wt; }
      float ao = s / max(w, 1e-4);
      gl_FragColor = vec4(mix(c.rgb * mix(1.0, ao, uK), vec3(ao), uDbg), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const fsAO = new FullScreenQuad(aoMat), fsComp = new FullScreenQuad(compMat);
const reflCam = new THREE.PerspectiveCamera(), clipUp = [new THREE.Plane(V(0, 1, 0), -0.002)];
const _kv = V(0, 0, 0);
S.render3d = outline => {
  camera.updateMatrixWorld();
  _kv.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse); UNI.uKeyV.value.copy(_kv);
  renderer.shadowMap.needsUpdate = true;
  // reflejo plano: cámara espejo bajo el piso
  const cp = camera.getWorldPosition(V(0, 0, 0)), dir = camera.getWorldDirection(V(0, 0, 0)), tg = cp.clone().add(dir);
  reflCam.fov = camera.fov; reflCam.aspect = camera.aspect; reflCam.near = camera.near; reflCam.far = camera.far; reflCam.updateProjectionMatrix();
  reflCam.position.set(cp.x, -cp.y, cp.z); reflCam.up.set(0, -1, 0); reflCam.lookAt(tg.x, -tg.y, tg.z); reflCam.updateMatrixWorld();
  REFL.uReflVP.value.multiplyMatrices(reflCam.projectionMatrix, reflCam.matrixWorldInverse);
  const fv = floor.visible; floor.visible = false; renderer.clippingPlanes = clipUp;
  renderer.setRenderTarget(reflRT); renderer.clear(); renderer.render(scene, reflCam);
  renderer.clippingPlanes = []; floor.visible = fv;
  // escena principal con contorno de tinta
  renderer.setRenderTarget(mainRT); renderer.clear(); outline.render(scene, camera);
  // oclusión ambiental
  aoMat.uniforms.uPi.value.copy(camera.projectionMatrixInverse); aoMat.uniforms.uP.value.copy(camera.projectionMatrix);
  renderer.setRenderTarget(aoRT); fsAO.render(renderer);
  renderer.setRenderTarget(null); fsComp.render(renderer);
};

// ---- títulos: letra redonda blanca con tinta gruesa y sombra suave
TITLE = (x, text, color, a) => {
  const sp = spring(clamp(a / 0.5)); x.save(); x.translate(W / 2, S.titleY); x.rotate((1 - sp) * -0.08); x.scale(0.5 + 0.5 * sp, 0.5 + 0.5 * sp); x.globalAlpha = clamp(a / 0.1);
  let size = 112; x.font = `${size}px fredoka7`; while (x.measureText(text).width > 900 && size > 46) { size -= 4; x.font = `${size}px fredoka7`; }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.shadowColor = 'rgba(60,35,20,0.35)'; x.shadowBlur = 26; x.shadowOffsetY = 12;
  x.lineWidth = size * 0.2; x.strokeStyle = '#241a14'; x.strokeText(text, 0, 0);
  x.shadowColor = 'transparent'; x.fillStyle = color === 'r' ? '#ff7a5c' : '#fff8ec'; x.fillText(text, 0, 0);
  x.restore();
};
const _vig = cached(W, H, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,30,10,0.28)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
OVER = (x, t) => x.drawImage(_vig, 0, 0);

// ================================================================== PERSONAJES CON ESQUELETO
// Una sola malla con piel (SkinnedMesh) para cuerpo, brazos y piernas; 17 huesos: cadera, columna, pecho, cuello,
// hombro/codo/muñeca por brazo y muslo/rodilla/tobillo por pierna. Ojos, boca, tapa, manos y zapatos van pegados a sus huesos.

// malla de anillos: filas [y, medioAncho, medioFondo, exponente] alrededor de un eje vertical en (cx, cz)
function ringRows(rows, n = 36, cx = 0, cz = 0) {
  const pos = [], idx = [];
  rows.forEach(([y, hw, hd, e]) => { for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 2 / (e || 2);
    pos.push(cx + hw * Math.sign(c) * Math.pow(Math.abs(c), k), y, cz + hd * Math.sign(s) * Math.pow(Math.abs(s), k)); } });
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, c, b, b, c, d); }
  const bot = pos.length / 3; pos.push(cx, rows[0][0] - 0.001, cz); const top = bot + 1; pos.push(cx, rows[rows.length - 1][0] + 0.001, cz);
  const L = (rows.length - 1) * n; for (let j = 0; j < n; j++) { idx.push(bot, j, (j + 1) % n); idx.push(top, L + (j + 1) % n, L + j); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
// perfil redondeado entre y0 y y1 (curvas suaves arriba y abajo)
function roundRows(y0, y1, hw, hd, e, rnd = 0.12, steps = 22, shape = null) {
  const rows = [];
  for (let i = 0; i <= steps; i++) { const t = i / steps, y = y0 + (y1 - y0) * t;
    const edge = Math.min(y - y0, y1 - y) / rnd; const k = edge >= 1 ? 1 : Math.sqrt(Math.max(0.02, 1 - (1 - Math.max(0, edge)) ** 2));
    const sh = shape ? shape(t) : 1; rows.push([y, hw * k * sh, hd * k * sh, e]); }
  return rows;
}
function skinW(g, fn) {   // fn(x,y,z) => [[hueso, peso], [hueso, peso]]
  const p = g.attributes.position, si = [], sw = [];
  for (let i = 0; i < p.count; i++) { const w = fn(p.getX(i), p.getY(i), p.getZ(i)); si.push(w[0][0], (w[1] || w[0])[0], 0, 0); sw.push(w[0][1], w[1] ? w[1][1] : 0, 0, 0); }
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); return g;
}
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function blend2(i, j, a, b, x) { const t = sstep(a, b, x); return [[i, 1 - t], [j, t]]; }
function vcolor(g, fn) { const p = g.attributes.position, c = []; const col = new THREE.Color(); for (let i = 0; i < p.count; i++) { col.set(fn(p.getY(i))); c.push(col.r, col.g, col.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }

const B = { root: 0, hips: 1, spine: 2, chest: 3, neck: 4, shL: 5, elL: 6, wrL: 7, shR: 8, elR: 9, wrR: 10, thL: 11, knL: 12, anL: 13, thR: 14, knR: 15, anR: 16 };
// o: {tipo:'frasco'|'pildora', color, color2 (píldora), tapa, mano, zapato, s}
function makeChar(o = {}) {
  const tipo = o.tipo || 'frasco', color = o.color ?? COL.MORADO, color2 = o.color2 ?? COL.BLANCO, s = o.s ?? 0.88;
  const g = new THREE.Group(), P = { tipo };
  // ---- huesos
  const bone = (x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); return b; };
  const bw = [V(0, 0, 0), V(0, 0.5, 0), V(0, 0.86, 0), V(0, 1.22, 0), V(0, 1.58, 0), V(-0.53, 1.36, 0), V(-0.53, 1.07, 0), V(-0.53, 0.8, 0), V(0.53, 1.36, 0), V(0.53, 1.07, 0), V(0.53, 0.8, 0), V(-0.22, 0.46, 0), V(-0.22, 0.28, 0), V(-0.22, 0.12, 0), V(0.22, 0.46, 0), V(0.22, 0.28, 0), V(0.22, 0.12, 0)];
  const par = [-1, 0, 1, 2, 3, 3, 5, 6, 3, 8, 9, 1, 11, 12, 1, 14, 15];
  const bones = bw.map((w, i) => { const p = par[i] < 0 ? V(0, 0, 0) : bw[par[i]]; return bone(w.x - p.x, w.y - p.y, w.z - p.z); });
  bones.forEach((b, i) => { if (par[i] >= 0) bones[par[i]].add(b); });
  // ---- cuerpo
  let body;
  if (tipo === 'pildora') {
    const R = 0.43, y0 = 0.4, y1 = 2.0; const rows = [];
    for (let i = 0; i <= 34; i++) { const t = i / 34, y = y0 + (y1 - y0) * t; const dy = Math.max(0, Math.max(y0 + R - y, y - (y1 - R))); const r = Math.sqrt(Math.max(0.0004, R * R - dy * dy)); rows.push([y, r, r * 0.92, 2]); }
    const mid = (y0 + y1) / 2; rows.splice(rows.findIndex(r => r[0] > mid), 0, [mid - 0.006, R, R * 0.92, 2], [mid + 0.006, R, R * 0.92, 2]);
    body = ringRows(rows, 40); vcolor(body, y => (y > mid ? color : color2));
    P.mid = mid;
  } else {
    const rows = roundRows(0.4, 1.7, 0.48, 0.33, 4.2, 0.13, 26).filter(r => r[0] < 1.5);
    [[1.53, 0.47, 0.325, 4], [1.57, 0.44, 0.31, 3.6], [1.61, 0.37, 0.27, 3], [1.645, 0.26, 0.21, 2.4], [1.67, 0.17, 0.16, 2], [1.7, 0.145, 0.145, 2], [1.8, 0.14, 0.14, 2], [1.82, 0.1, 0.1, 2]].forEach(r => rows.push(r));
    body = ringRows(rows, 40); vcolor(body, () => color);
  }
  skinW(body, (x, y) => y < 0.5 ? [[B.hips, 1]] : y < 0.86 ? blend2(B.hips, B.spine, 0.5, 0.86, y) : y < 1.22 ? blend2(B.spine, B.chest, 0.86, 1.22, y) : blend2(B.chest, B.neck, 1.3, 1.62, y));
  // brazos: del hombro (1.4) a la muñeca (0.82); piernas: de la cadera (0.5) al tobillo (0.14)
  const arm = k => { const cx = k * 0.53; const rows = []; for (let i = 0; i <= 18; i++) { const t = i / 18; rows.push([0.82 + 0.58 * t, lerp(0.075, 0.092, t), lerp(0.075, 0.092, t), 2]); }
    const a = ringRows(rows, 14, cx, 0); vcolor(a, () => tipo === 'pildora' ? color2 : color);
    const [S, E, Wr] = k < 0 ? [B.shL, B.elL, B.wrL] : [B.shR, B.elR, B.wrR];
    return skinW(a, (x, y) => y > 1.16 ? [[S, 1]] : y > 0.98 ? [[S, sstep(0.98, 1.16, y)], [E, 1 - sstep(0.98, 1.16, y)]] : y > 0.86 ? [[E, 1]] : [[E, sstep(0.82, 0.86, y)], [Wr, 1 - sstep(0.82, 0.86, y)]]); };
  const leg = k => { const cx = k * 0.22; const rows = []; for (let i = 0; i <= 14; i++) { const t = i / 14; rows.push([0.14 + 0.4 * t, lerp(0.08, 0.095, t), lerp(0.08, 0.095, t), 2]); }
    const l = ringRows(rows, 14, cx, 0); vcolor(l, () => tipo === 'pildora' ? color2 : color);
    const [T, K, A] = k < 0 ? [B.thL, B.knL, B.anL] : [B.thR, B.knR, B.anR];
    return skinW(l, (x, y) => y > 0.36 ? [[T, 1]] : y > 0.2 ? [[T, sstep(0.2, 0.36, y)], [K, 1 - sstep(0.2, 0.36, y)]] : [[K, sstep(0.14, 0.2, y)], [A, 1 - sstep(0.14, 0.2, y)]]); };
  const parts = [body, arm(-1), arm(1), leg(-1), leg(1)];
  parts.forEach((pg, i) => sculptGeo(pg, 0.018, 3.2, 40 + i));
  const geo = mergeGeometries(parts); geo.computeVertexNormals();
  const sm = new THREE.SkinnedMesh(geo, toon(0xffffff, { vertexColors: true }));
  sm.add(bones[0]); sm.bind(new THREE.Skeleton(bones)); sm.castShadow = sm.receiveShadow = true; sm.frustumCulled = false;
  g.add(sm); P.sm = sm;
  Object.entries(B).forEach(([k, i]) => (P[k] = bones[i]));
  // ---- piezas rígidas pegadas a los huesos (posiciones relativas al hueso)
  const at = (b, m, x, y, z) => { m.position.set(x, y, z); b.add(m); return m; };
  const rel = (i, x, y, z) => [x - bw[i].x, y - bw[i].y, z - bw[i].z];
  const front = tipo === 'pildora' ? 0.4 : 0.335;
  // ojos
  const eyes = new THREE.Group(); at(P.chest, eyes, ...rel(B.chest, 0, tipo === 'pildora' ? 1.42 : 1.3, front)); P.eyes = eyes; P.pup = [];
  [-1, 1].forEach(k => { const w = sph(0.13, COL.BLANCO, 24); w.scale.set(0.95, 1.12, 0.45); w.position.x = k * 0.19; const p = sph(0.066, COL.NEGRO, 16); p.scale.set(1, 1.15, 0.5); p.position.set(k * 0.19, -0.01, 0.055);
    const hl = sph(0.022, toon(0xffffff, { noLine: true }), 8); hl.position.set(k * 0.19 + 0.025, 0.03, 0.085); hl.userData.noSculpt = true; eyes.add(w, p, hl); P.pup.push(p, hl); });
  // boca: sonrisa (medio toro) y boca abierta para hablar
  const mouth = new THREE.Group(); at(P.chest, mouth, ...rel(B.chest, 0, tipo === 'pildora' ? 1.22 : 1.1, front + 0.01)); P.mouth = mouth;
  const smile = mesh(new THREE.TorusGeometry(0.075, 0.02, 8, 18, Math.PI), COL.NEGRO); smile.rotation.z = Math.PI; smile.userData.noSculpt = true; mouth.add(smile); P.smile = smile;
  const open = sph(0.075, 0x4a1c1c, 16); open.scale.set(1, 0.7, 0.3); mouth.add(open); P.open = open;
  const tongue = sph(0.04, 0xe86a6a, 10); tongue.position.set(0, -0.03, 0.01); tongue.scale.set(1.2, 0.6, 0.4); open.add(tongue);
  if (tipo === 'frasco') {
    const cap = box(0.5, 0.36, 0.5, o.tapa ?? COL.ORO, 0.09); at(P.neck, cap, ...rel(B.neck, 0, 2.0, 0)); P.cap = cap;
    const ring = cyl(0.17, 0.17, 0.06, COL.ACERO, 24); at(P.neck, ring, ...rel(B.neck, 0, 1.79, 0));
    const lab = box(0.6, 0.3, 0.03, COL.CREMA, 0.04); at(P.spine, lab, ...rel(B.spine, 0, 0.78, 0.33));
    const ln = box(0.36, 0.035, 0.01, 0x8a6a50, 0.01); at(P.spine, ln, ...rel(B.spine, 0, 0.8, 0.35)); const ln2 = box(0.24, 0.03, 0.01, 0x8a6a50, 0.01); at(P.spine, ln2, ...rel(B.spine, 0, 0.72, 0.35));
  }
  [[B.wrL, -1], [B.wrR, 1]].forEach(([bi, k]) => { const h = sph(0.115, o.mano ?? COL.BLANCO, 20); h.scale.set(1, 1.05, 0.9); at(bones[bi], h, 0, -0.08, 0); (P.hands = P.hands || []).push(h); });
  [[B.anL, -1], [B.anR, 1]].forEach(([bi]) => { const z = box(0.24, 0.13, 0.36, o.zapato ?? 0x3a2a24, 0.06); at(bones[bi], z, 0, -0.06, 0.06); });
  g.scale.setScalar(s); g.userData.P = P;
  keep(...bones, eyes, mouth, smile, open, ...P.pup);
  return g;
}

// actua(personaje, lt, opciones): {talk, wave, point (±1), cheer, shrug, sad, scared, walk, jump, hold, nose, look:[x,y], lean, think, seed}
function actua(b, lt, o = {}) {
  const P = b.userData.P; b.visible = true; const sd = o.seed || 0, T = lt + sd;
  // respiración y vaivén de la columna (se dobla gracias a los huesos)
  const br = Math.sin(T * 3.1) * 0.025;
  P.chest.scale.set(1 + br * 0.6, 1 + br, 1 + br * 0.6);
  P.spine.rotation.z = Math.sin(T * 1.6) * 0.035; P.chest.rotation.z = Math.sin(T * 1.6 + 0.7) * 0.04; P.neck.rotation.z = Math.sin(T * 1.6 + 1.3) * 0.05;
  const bl = (T * 0.9) % 3.2; P.eyes.scale.y = bl < 0.12 ? 0.12 : 1;
  const lk = o.look || [0, 0]; const lK = P.lookK || 0.045; P.pup.forEach(p => { p.position.x += lk[0] * lK; p.position.y += lk[1] * lK; });
  P.chest.rotation.y = lk[0] * 0.12;
  // brazos en reposo, codos un poco doblados
  P.shL.rotation.z = -0.14 + Math.sin(T * 2.2) * 0.05; P.shR.rotation.z = 0.14 - Math.sin(T * 2.2) * 0.05;
  P.elL.rotation.x = P.elR.rotation.x = -0.25;
  P.open.visible = false; P.smile.visible = true;
  if (o.talk) { const m = Math.max(0, Math.sin(T * 13) * 0.6 + Math.sin(T * 7.3) * 0.5); if (m > 0.15) { P.open.visible = true; P.smile.visible = false; P.open.scale.y = 0.35 + m * 0.6; }
    P.chest.rotation.z += Math.sin(T * 4) * 0.05; P.shR.rotation.z = 0.55 + Math.sin(T * 5) * 0.2; P.shR.rotation.x = -0.45; P.elR.rotation.x = -0.9 - Math.sin(T * 5) * 0.25; }
  if (o.wave) { P.shR.rotation.z = 2.5; P.shR.rotation.x = 0; P.elR.rotation.x = 0; P.elR.rotation.z = 0.25 + Math.sin(T * 9) * 0.55; P.chest.rotation.z -= 0.08; }
  if (o.point) { const k = o.point, sh = k > 0 ? P.shR : P.shL, el = k > 0 ? P.elR : P.elL; sh.rotation.z = k * 1.45; sh.rotation.x = -0.25; el.rotation.x = -0.05; P.chest.rotation.z += k * 0.07; P.spine.rotation.z += k * 0.04; }
  if (o.cheer) { const w = Math.sin(T * 10) * 0.25; P.shL.rotation.z = -2.5 + w; P.shR.rotation.z = 2.5 - w; P.elL.rotation.z = -0.4 - w; P.elR.rotation.z = 0.4 + w; P.elL.rotation.x = P.elR.rotation.x = 0; P.open.visible = true; P.smile.visible = false; P.open.scale.y = 0.8; }
  if (o.shrug) { P.shL.rotation.z = -0.75; P.shR.rotation.z = 0.75; P.elL.rotation.x = P.elR.rotation.x = -1.3; P.elL.rotation.y = 0.5; P.elR.rotation.y = -0.5; P.neck.rotation.z += Math.sin(T * 2) * 0.12; P.chest.scale.y *= 1.03; }
  if (o.sad) { P.spine.rotation.x = 0.18; P.chest.rotation.x = 0.22; P.neck.rotation.x = 0.15; P.eyes.scale.y *= 0.6; P.smile.rotation.z = 0; P.smile.position.y = P.humano ? -0.014 : -0.05; P.shL.rotation.z = -0.04; P.shR.rotation.z = 0.04; }
  if (o.scared) { P.chest.position.x += Math.sin(T * 50) * (P.humano ? 0.003 : 0.012); P.eyes.scale.set(1.25, 1.25 * P.eyes.scale.y, 1); P.shL.rotation.z = -2.1; P.shR.rotation.z = 2.1; P.elL.rotation.z = -0.8; P.elR.rotation.z = 0.8; P.spine.rotation.x = -0.12; P.chest.rotation.x = -0.15; P.open.visible = true; P.smile.visible = false; }
  if (o.walk && !P.humano) { const w = Math.sin(T * 9); P.thL.rotation.x = w * 0.55; P.thR.rotation.x = -w * 0.55; P.knL.rotation.x = Math.max(0, -w) * 0.7; P.knR.rotation.x = Math.max(0, w) * 0.7;
    P.shL.rotation.x = -w * 0.45; P.shR.rotation.x = w * 0.45; P.spine.rotation.y = w * 0.08; P.chest.rotation.y -= w * 0.1; b.position.y += Math.abs(w) * 0.04; }
  if (o.jump && !P.humano) { const ph = (T * 0.8) % 1; const j = Math.max(0, Math.sin(ph * Math.PI * 2)); const sq = ph > 0.5 ? Math.sin((ph - 0.5) * Math.PI * 2) : 0;
    b.position.y += j * 0.5; P.hips.scale.set(1 + sq * 0.12, 1 - sq * 0.15, 1 + sq * 0.12); P.spine.scale.y = 1 + j * 0.08; P.shL.rotation.z = -0.4 - j * 1.6; P.shR.rotation.z = 0.4 + j * 1.6; P.knL.rotation.x = P.knR.rotation.x = sq * 0.6; P.thL.rotation.x = P.thR.rotation.x = -sq * 0.4; }
  if (o.hold) { P.shL.rotation.z = -0.35; P.shR.rotation.z = 0.35; P.shL.rotation.x = P.shR.rotation.x = -0.9; P.elL.rotation.x = P.elR.rotation.x = -0.7; P.elL.rotation.y = 0.6; P.elR.rotation.y = -0.6; }
  if (o.nose) { P.shR.rotation.z = 0.45; P.shR.rotation.x = -1.2; P.elR.rotation.x = -1.6; P.elR.rotation.y = -0.6; P.neck.rotation.x = -0.1; }
  if (o.think) { P.shR.rotation.z = 0.3; P.shR.rotation.x = -0.9; P.elR.rotation.x = -2.0; P.elR.rotation.y = -0.5; P.neck.rotation.z += 0.15; P.pup.forEach(p => (p.position.y += 0.05)); }
  if (o.lean) { P.spine.rotation.z += o.lean * 0.15; P.chest.rotation.z += o.lean * 0.2; P.neck.rotation.z += o.lean * 0.1; }
  if (o.bow) { const k = o.bow; P.spine.rotation.x += 0.3 * k; P.chest.rotation.x += 0.35 * k; P.neck.rotation.x += 0.2 * k; }
  if (P.humano) fisica(b, lt, o);
  return b;
}

// ================================================================== utilidades de escena para los videos «escultura»
// accesorio pegado a un hueso del personaje (oculto por defecto; se muestra en la escena que lo necesite)
function accesorio(ch, obj, hueso = 'chest', x = 0, y = 0, z = 0, o = {}) {
  const P = ch.userData.P;
  if (P.humano) {   // en personas, lo que en el frasco iba a la altura de la cara va a la cabeza (escala de cabeza humana)
    if (hueso === 'cuello') { P.neck.add(obj); obj.position.set(x * 0.25, 0.05 + y * 0.1, 0.05); obj.scale.multiplyScalar(0.5); }
    else if (hueso === 'chest' || hueso === 'neck') { const yc = hueso === 'neck' ? y + 0.36 : y, k = o.k ?? 0.32; P.head.add(obj); obj.position.set(x * k, (yc - 0.08) * k + 0.022, z * k + (o.dz ?? 0.03)); obj.scale.multiplyScalar(k); }
    else { P[hueso].add(obj); obj.position.set(x * 0.6, y * 0.6, z * 0.5); obj.scale.multiplyScalar(0.6); }
  } else { P[hueso === 'cuello' ? 'neck' : hueso].add(obj); obj.position.set(x, y, z); }
  obj.visible = false; keep(obj); return obj; }
// colocador: fija posición/giro y anima con actua()
function colocador(ch, seed = 0) { return (lt, x, z, ry = 0, o = {}) => { ch.position.set(x, 0, z); ch.rotation.y = ry; return actua(ch, lt, { seed, ...o }); }; }
function makeX(color = 0xe0342a, s = 0.6) { const g = new THREE.Group(); [-1, 1].forEach(k => { const b = box(s, s * 0.2, s * 0.2, color, 0.04); b.rotation.z = k * Math.PI / 4; g.add(b); }); return g; }
function makeCheck(color = 0x4fae4f, s = 0.6) { const g = new THREE.Group(); const a = box(s * 0.45, s * 0.18, s * 0.18, color, 0.04); a.rotation.z = -Math.PI / 4; a.position.set(-s * 0.2, -s * 0.05, 0); const b = box(s * 0.9, s * 0.18, s * 0.18, color, 0.04); b.rotation.z = Math.PI / 3.6; b.position.set(s * 0.12, s * 0.12, 0); g.add(a, b); return g; }
function bubble(text, w = 1.5, bg = '#fff8ec', color = '#241a14') { return label(text, w, { bg, color, size: 110 }); }
function makeStars(n = 160, seed = 7, R = 30) {
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.08, 0), new THREE.MeshBasicMaterial({ color: 0xfff6dc, fog: false }), n); const r = rng(seed); const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const a = (r() - 0.5) * 2.6, e = r() * 1.1 + 0.05; const s = 0.6 + r() * 1.6; m4.compose(V(Math.sin(a) * R, Math.sin(e) * R * 0.8 - 2, -Math.cos(a) * R), new THREE.Quaternion(), V(s, s, s)); im.setMatrixAt(i, m4); }
  im.userData.outlineParameters = { visible: false }; im.frustumCulled = false; return reg(im);
}
function twinkle(o, lt, k = 0) { const s = 1 + 0.15 * Math.sin(lt * 6 + k); o.scale.copy(o.userData.s0).multiplyScalar(s); }
function makeFlask(liq = 0x7fd0ff, s = 1) {   // matraz de laboratorio
  const g = new THREE.Group(); const gl = lathe([[0.001, 0], [0.42, 0], [0.45, 0.05], [0.42, 0.25], [0.14, 0.72], [0.13, 1.0], [0.15, 1.04]].map(([a, b]) => [a * s, b * s]), glassMat(0xeaf6ff, 0.3)); gl.renderOrder = 3;
  const lq = lathe([[0.001, 0.02], [0.4, 0.02], [0.42, 0.06], [0.37, 0.3], [0.001, 0.3]].map(([a, b]) => [a * s, b * s]), toon(liq)); g.add(lq, gl); return g;
}

// ================================================================== PERSONAS (versión «personas» de los videos escultura)
// Misma idea que makeChar: una malla con piel y 17 huesos (mismos índices B), pero con proporciones humanas,
// cabeza con cara, pelo con movimiento secundario (resorte amortiguado) y ropa por color de vértice.
// Al cargarse, makeChar pasa a crear personas: las escenas no cambian.
const PIELES = [0xf2c8a4, 0xd9a57c, 0xb57a52, 0x8c5a3a, 0xf6d6bc, 0xc89068];
const PELOS = [0x2a1a10, 0x4a2c16, 0x161212, 0x7a4a24, 0xc89a50, 0x3a2a22];
const PANTS = [0x2f4a72, 0x3a3a44, 0x5a4632, 0x24344e, 0x6a6a72];
const hashN = (x, n) => { let h = (x ^ (x >>> 16)) | 0; h = Math.imul(h, 0x45d9f3b); h ^= h >>> 16; h = Math.imul(h, 0x45d9f3b); h ^= h >>> 16; return (h >>> 0) % n; };   // siempre 0..n-1
function makeHumano(o = {}) {
  const color = o.color ?? COL.MORADO, s = (o.s ?? 0.88) * 1.15, hsh = (color ^ (o.tipo === 'pildora' ? 0x5bd1e995 : 0)) >>> 0;
  const piel = o.piel ?? PIELES[hashN(hsh, PIELES.length)], pelo = o.pelo ?? PELOS[hashN(hsh ^ 0x9e3779b9, PELOS.length)], pants = o.pants ?? PANTS[hashN(hsh ^ 0x7f4a7c15, PANTS.length)];
  const largo = o.largo ?? (hashN(hsh ^ 0x2545f491, 2) === 1), mangaCorta = hashN(hsh ^ 0x1b873593, 2) === 1, bebe = !!o.bebe;
  const g = new THREE.Group(), P = { tipo: 'persona', humano: true, lookK: 0.012 };
  const bw = [V(0, 0, 0), V(0, 0.95, 0), V(0, 1.12, 0), V(0, 1.35, 0), V(0, 1.6, 0), V(-0.245, 1.46, 0), V(-0.245, 1.19, 0), V(-0.245, 0.9, 0), V(0.245, 1.46, 0), V(0.245, 1.19, 0), V(0.245, 0.9, 0), V(-0.1, 0.92, 0), V(-0.1, 0.5, 0), V(-0.1, 0.09, 0), V(0.1, 0.92, 0), V(0.1, 0.5, 0), V(0.1, 0.09, 0)];
  const par = [-1, 0, 1, 2, 3, 3, 5, 6, 3, 8, 9, 1, 11, 12, 1, 14, 15];
  const bones = bw.map((w, i) => { const p = par[i] < 0 ? V(0, 0, 0) : bw[par[i]]; const b = new THREE.Bone(); b.position.set(w.x - p.x, w.y - p.y, w.z - p.z); return b; });
  bones.forEach((b, i) => { if (par[i] >= 0) bones[par[i]].add(b); });
  // ---- torso (filas interpoladas para que la silueta sea suave)
  const key = [[0.86, 0.09, 0.07, 2.4], [0.9, 0.16, 0.105, 2.6], [0.98, 0.172, 0.112, 2.6], [1.08, 0.152, 0.102, 2.6], [1.2, 0.162, 0.108, 2.6], [1.32, 0.185, 0.118, 2.7], [1.43, 0.19, 0.118, 2.9], [1.49, 0.185, 0.11, 3.0], [1.545, 0.15, 0.095, 2.6], [1.59, 0.085, 0.07, 2], [1.62, 0.056, 0.056, 2], [1.73, 0.05, 0.05, 2], [1.75, 0.03, 0.03, 2]];
  const rows = []; for (let i = 0; i < key.length - 1; i++) { const a = key[i], b = key[i + 1]; for (let k = 0; k < 3; k++) { const t = k / 3, e = t * t * (3 - 2 * t); rows.push(a.map((v, j) => j === 0 ? lerp(v, b[j], t) : lerp(v, b[j], e))); } } rows.push(key[key.length - 1]);
  const torso = ringRows(rows, 36); vcolor(torso, y => y > 1.585 ? piel : y > 1.0 ? color : pants);
  skinW(torso, (x, y) => y < 0.98 ? [[B.hips, 1]] : y < 1.12 ? blend2(B.hips, B.spine, 0.98, 1.12, y) : y < 1.35 ? blend2(B.spine, B.chest, 1.12, 1.35, y) : blend2(B.chest, B.neck, 1.55, 1.64, y));
  const arm = k => { const cx = k * 0.245; const r = []; for (let i = 0; i <= 20; i++) { const t = i / 20, y = 0.86 + 0.645 * t; r.push([y, lerp(0.036, 0.06, t) + (Math.abs(y - 1.19) < 0.04 ? -0.004 : 0), lerp(0.034, 0.056, t), 2]); }
    const a = ringRows(r, 14, cx, 0); vcolor(a, y => y > (mangaCorta ? 1.33 : 0.92) ? color : piel);
    const [S, E, W] = k < 0 ? [B.shL, B.elL, B.wrL] : [B.shR, B.elR, B.wrR];
    return skinW(a, (x, y) => y > 1.26 ? [[S, 1]] : y > 1.12 ? [[S, sstep(1.12, 1.26, y)], [E, 1 - sstep(1.12, 1.26, y)]] : y > 0.93 ? [[E, 1]] : [[E, sstep(0.87, 0.93, y)], [W, 1 - sstep(0.87, 0.93, y)]]); };
  const leg = k => { const cx = k * 0.1; const r = []; for (let i = 0; i <= 22; i++) { const t = i / 22, y = 0.08 + 0.86 * t; const knee = Math.exp(-((y - 0.5) ** 2) / 0.004) * 0.006, calf = Math.exp(-((y - 0.33) ** 2) / 0.01) * 0.012; r.push([y, lerp(0.048, 0.09, t * t) + calf - knee, lerp(0.05, 0.092, t * t) + calf, 2]); }
    const l = ringRows(r, 16, cx, 0); vcolor(l, () => pants);
    const [T, K, A] = k < 0 ? [B.thL, B.knL, B.anL] : [B.thR, B.knR, B.anR];
    return skinW(l, (x, y) => y > 0.58 ? [[T, 1]] : y > 0.44 ? [[T, sstep(0.44, 0.58, y)], [K, 1 - sstep(0.44, 0.58, y)]] : y > 0.13 ? [[K, 1]] : [[K, sstep(0.09, 0.13, y)], [A, 1 - sstep(0.09, 0.13, y)]]); };
  const parts = [torso, arm(-1), arm(1), leg(-1), leg(1)]; parts.forEach((pg, i) => sculptGeo(pg, 0.008, 4.5, 60 + i));
  const geo = mergeGeometries(parts); geo.computeVertexNormals();
  const sm = new THREE.SkinnedMesh(geo, toon(0xffffff, { vertexColors: true })); sm.add(bones[0]); sm.bind(new THREE.Skeleton(bones)); sm.castShadow = sm.receiveShadow = true; sm.frustumCulled = false; g.add(sm); P.sm = sm;
  Object.entries(B).forEach(([k, i]) => (P[k] = bones[i]));
  // ---- cabeza (pegada al cuello)
  const head = new THREE.Group(); head.position.set(0, 0.25, 0.005); P.neck.add(head); P.head = head; if (bebe) head.scale.setScalar(1.55);
  const cr = sph(0.152, piel, 36); cr.scale.set(1, 1.16, 1.06); const chin = sph(0.1, piel, 24); chin.scale.set(1.05, 0.9, 1.0); chin.position.set(0, -0.09, 0.045);
  const ears = [-1, 1].map(k => { const e = sph(0.032, piel, 12); e.scale.set(0.45, 1, 0.8); e.position.set(k * 0.152, -0.005, -0.005); return e; });
  const nose = sph(0.026, piel, 14); nose.scale.set(0.7, 1.1, 1.0); nose.position.set(0, -0.025, 0.16);
  head.add(cr, chin, ...ears, nose);
  const eyes = new THREE.Group(); eyes.position.set(0, 0.022, 0.135); head.add(eyes); P.eyes = eyes; P.pup = [];
  [-1, 1].forEach(k => { const w = sph(0.04, 0xfbf6ee, 16); w.scale.set(1.1, 0.85, 0.5); w.position.x = k * 0.06; const ir = sph(0.025, 0x2a1a10, 12); ir.scale.set(1, 1.08, 0.5); ir.position.set(k * 0.06, -0.002, 0.016);
    const hl = sph(0.008, toon(0xffffff, { noLine: true }), 6); hl.position.set(k * 0.06 + 0.008, 0.009, 0.027); hl.userData.noSculpt = true; eyes.add(w, ir, hl); P.pup.push(ir, hl); });
  const cejas = [-1, 1].map(k => { const c = box(0.05, 0.011, 0.016, pelo, 0.005); c.position.set(k * 0.058, 0.07, 0.142); c.rotation.z = k * -0.12; return c; }); head.add(...cejas); P.cejas = cejas;
  const mouth = new THREE.Group(); mouth.position.set(0, -0.085, 0.148); head.add(mouth); P.mouth = mouth;
  const smile = mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 16, Math.PI), 0x8a3a32); smile.rotation.z = Math.PI; smile.userData.noSculpt = true; mouth.add(smile); P.smile = smile;
  const open = sph(0.026, 0x4a1c1c, 12); open.scale.set(1.1, 0.75, 0.35); mouth.add(open); P.open = open;
  // pelo: casquete + (si es largo) melena con coleta que se balancea como péndulo amortiguado
  const cap = mesh(new THREE.SphereGeometry(0.168, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), pelo); cap.scale.set(1.05, 1.13, 1.1); cap.position.set(0, 0.018, -0.018); cap.rotation.x = -0.62; head.add(cap);
  const fleco = sph(0.07, pelo, 16); fleco.scale.set(1.7, 0.42, 0.75); fleco.position.set(0.035, 0.135, 0.1); fleco.rotation.set(-0.5, 0, 0.3); head.add(fleco);
  if (!bebe && largo) { const back = sph(0.16, pelo, 24); back.scale.set(1.05, 1.25, 0.7); back.position.set(0, -0.05, -0.075); head.add(back);
    const cola = new THREE.Group(); cola.position.set(0, 0.05, -0.16); head.add(cola); const t = tube([[0, 0, 0], [0, -0.1, -0.06], [0, -0.24, -0.06], [0, -0.34, -0.03]], 0.045, pelo); cola.add(t); P.cola = cola; keep(cola); }
  if (bebe) { cap.scale.set(1.0, 0.7, 1.0); fleco.visible = false; }
  // manos (con pulgar) y zapatos
  [[B.wrL, -1], [B.wrR, 1]].forEach(([bi, k]) => { const h = new THREE.Group(); const pal = sph(0.045, piel, 16); pal.scale.set(0.7, 1.25, 0.45); const pul = sph(0.018, piel, 10); pul.scale.set(1, 1.8, 1); pul.position.set(-k * 0.025, 0.01, 0.022); pul.rotation.z = k * 0.5;
    h.add(pal, pul); h.position.set(k * 0.004, -0.05, 0); bones[bi].add(h); (P.hands = P.hands || []).push(h); });
  [B.anL, B.anR].forEach(bi => { const z = new THREE.Group(); const sh = sph(0.07, o.zapato ?? 0x3a2a24, 16); sh.scale.set(0.85, 0.6, 1.75); sh.position.set(0, -0.02, 0.06); const su = box(0.12, 0.022, 0.26, 0xf2ece0, 0.01); su.position.set(0, -0.055, 0.055); z.add(sh, su); bones[bi].add(z); });
  if (bebe) { g.scale.setScalar(s * 1.35); P.bebe = true; bones[B.hips].scale.setScalar(1); } else g.scale.setScalar(s);
  g.userData.P = P; keep(...bones, head, eyes, mouth, smile, open, ...P.pup, ...cejas);
  return g;
}
makeChar = makeHumano;   // las escenas siguen llamando makeChar

// capa física para personas: se llama al final de actua(). Peso, equilibrio y movimiento secundario.
function fisica(b, lt, o) {
  const P = b.userData.P, T = lt + (o.seed || 0);
  // la cabeza compensa la inclinación del tronco (el cuerpo busca el equilibrio) y mira hacia donde mira
  const lk = o.look || [0, 0]; P.head.rotation.y = lk[0] * 0.35; P.head.rotation.x = -lk[1] * 0.2 - (P.spine.rotation.x + P.chest.rotation.x) * 0.45;
  P.head.rotation.z = -(P.spine.rotation.z + P.chest.rotation.z + P.neck.rotation.z) * 0.5;
  // rodillas un poco flexionadas en reposo y cadera que reparte el peso de un pie a otro
  if (!o.walk && !o.jump) { const sw = Math.sin(T * 0.7) * 0.5 + 0.5; P.hips.position.x = (sw - 0.5) * 0.03; P.hips.rotation.z = (sw - 0.5) * 0.05; P.spine.rotation.z -= (sw - 0.5) * 0.06;
    P.thL.rotation.z = -(sw - 0.5) * 0.05; P.thR.rotation.z = -(sw - 0.5) * 0.05; P.knL.rotation.x = 0.04 + (1 - sw) * 0.06; P.knR.rotation.x = 0.04 + sw * 0.06; P.thL.rotation.x = -P.knL.rotation.x * 0.5; P.thR.rotation.x = -P.knR.rotation.x * 0.5; P.anL.rotation.x = -P.knL.rotation.x * 0.5; P.anR.rotation.x = -P.knR.rotation.x * 0.5; }
  // caminar: zancada con fase de apoyo y de vuelo, la cadera baja en el doble apoyo y sube sobre la pierna de apoyo
  if (o.walk) { const ph = T * 7.0, w = Math.sin(ph);
    P.thL.rotation.x = -w * 0.42; P.thR.rotation.x = w * 0.42;
    P.knL.rotation.x = Math.max(0, Math.sin(ph + 1.3)) * 0.95; P.knR.rotation.x = Math.max(0, Math.sin(ph + 1.3 + Math.PI)) * 0.95;
    P.anL.rotation.x = -P.knL.rotation.x * 0.35 + w * 0.15; P.anR.rotation.x = -P.knR.rotation.x * 0.35 - w * 0.15;
    P.shL.rotation.x = w * 0.38; P.shR.rotation.x = -w * 0.38; P.elL.rotation.x = -0.3 - Math.max(0, w) * 0.3; P.elR.rotation.x = -0.3 - Math.max(0, -w) * 0.3;
    b.position.y += -0.035 + Math.abs(Math.cos(ph)) * 0.035; P.hips.rotation.y = w * 0.1; P.chest.rotation.y = -w * 0.12; P.hips.rotation.z = Math.cos(ph) * 0.04;
    if (o.bow) { P.spine.rotation.x += 0.15; } }
  // salto balístico: anticipación (agacharse), despegue, parábola con gravedad, aterrizaje que amortigua con las rodillas
  if (o.jump) { const per = 1.25, u = ((T % per) + per) % per, g = 9.8 * 0.35, tv = 0.5, v0 = g * tv / 2; let y = 0, crouch = 0;
    if (u < 0.3) crouch = Math.sin(u / 0.3 * Math.PI * 0.5); else if (u < 0.3 + tv) { const t = u - 0.3; y = v0 * t - 0.5 * g * t * t; crouch = Math.max(0, 1 - t * 8) * 0.3; } else { const t = u - 0.3 - tv; crouch = Math.max(0, Math.sin(Math.min(1, t / 0.25) * Math.PI)) * 0.9; }
    b.position.y += y - crouch * 0.07; P.thL.rotation.x = P.thR.rotation.x = -crouch * 0.8; P.knL.rotation.x = P.knR.rotation.x = crouch * 1.5; P.anL.rotation.x = P.anR.rotation.x = -crouch * 0.7;
    P.spine.rotation.x = crouch * 0.3; P.hips.scale.set(1, 1, 1); P.spine.scale.y = 1; const up = y > 0.02 ? 1 : 0; P.shL.rotation.z = -0.3 - up * 2.2; P.shR.rotation.z = 0.3 + up * 2.2; P.shL.rotation.x = P.shR.rotation.x = up ? 0 : crouch * 0.8; }
  // asustado: retrocede el peso, no tiembla todo el cuerpo
  if (o.scared) { P.hips.position.z = -0.03; P.spine.rotation.x = -0.1; }
  // coleta: péndulo amortiguado excitado por el balanceo del cuerpo y el paso
  if (P.cola) { const drive = o.walk ? Math.sin(T * 7 - 0.9) * 0.25 : 0; const jump = o.jump ? Math.sin(T * 5) * 0.3 : 0;
    P.cola.rotation.x = 0.15 + drive + jump + Math.sin(T * 1.6 - 1.2) * 0.06 - P.head.rotation.x * 0.8; P.cola.rotation.z = Math.sin(T * 1.6 - 1.4) * 0.08 - P.head.rotation.z * 0.9; }
  // cejas expresivas
  const cy = o.scared ? 0.016 : o.sad ? -0.006 : o.cheer ? 0.01 : 0; P.cejas.forEach((c, i) => { c.position.y += cy; c.rotation.z += (o.sad ? (i ? -0.25 : 0.25) : 0); });
  return b;
}

// ================================================================== Flores blancas y el nardo (escultura)
ambiente({ cielo: 0x3a4070, piso: 0xb8b0c8, colinas: [0x5a5a86, 0x4e4e7a, 0x66668e, 0x484872, 0x5c5c88], rim: 0xdfe6ff });
scene.fog.near = 18; scene.fog.far = 46;
const stars = makeStars(140, 9);
const bot = reg(makeChar({ color: 0xb48cff }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0x47b39a, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 3.1);
function makeNardo(s = 1, n = 9) { const g = new THREE.Group(); g.add(tube([[0, 0, 0], [0.04 * s, 0.8 * s, 0], [0, 1.6 * s, 0], [0.03 * s, 2.0 * s, 0]], 0.035 * s, 0x5a9a4a));
  for (let i = 0; i < 3; i++) { const h = sph(0.35 * s, 0x5a9a4a, 12); h.scale.set(0.15, 1.4, 0.4); h.position.set(Math.cos(i * 2.1) * 0.12 * s, 0.35 * s, Math.sin(i * 2.1) * 0.12 * s); h.rotation.set(Math.sin(i * 2.1) * 0.4, 0, -Math.cos(i * 2.1) * 0.4); g.add(h); }
  for (let i = 0; i < n; i++) { const y = (1.15 + i * 0.1) * s, a = i * 2.4; const f = new THREE.Group(); const t = cyl(0.03 * s, 0.06 * s, 0.22 * s, 0xf6f2ea, 8); t.position.y = 0.11 * s; f.add(t);
    for (let k = 0; k < 6; k++) { const p = sph(0.06 * s, 0xffffff, 8); p.scale.set(1, 0.35, 0.6); const b = k / 6 * 6.28; p.position.set(Math.cos(b) * 0.06 * s, 0.24 * s, Math.sin(b) * 0.06 * s); f.add(p); }
    f.position.set(Math.cos(a) * 0.05 * s, y, Math.sin(a) * 0.05 * s); f.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); g.add(f); }
  return g; }
const nardos = Array.from({ length: 7 }, (_, i) => reg(makeNardo(1, 8 + (i % 3))));
const blancas = [reg(makeRose(0xffffff, 1.15)), reg(makeRose(0xfff8ec, 1.3)), reg(makeRose(0xfff2e0, 1.0))];
const luna = reg(grp(sph(0.6, 0xf6f0d8, 36), ...[[0.2, 0.15, 0.12], [-0.22, -0.1, 0.09], [0.05, -0.3, 0.07]].map(([x, y, r]) => { const c = sph(r, 0xd8d0b8, 12); c.position.set(x, y, 0.52); c.scale.z = 0.4; return c; })));
const lunaAt = (x, y, z, s) => { show(luna); luna.position.set(x, y, z); luna.scale.setScalar(s); };
const aroma = makeEmitter(50, 0xf2f0ff, 0.06);
function makePolilla(s = 1) { const g = new THREE.Group(); const b = sph(0.12 * s, 0xc8b8a0, 14); b.scale.set(1, 1, 2.2); const ojos = [-1, 1].map(k => { const o = sph(0.04 * s, 0x241a14, 8); o.position.set(k * 0.06 * s, 0.03 * s, 0.24 * s); return o; });
  const ant = [-1, 1].map(k => tube([[k * 0.04 * s, 0.05 * s, 0.25 * s], [k * 0.15 * s, 0.2 * s, 0.38 * s]], 0.01 * s, 0x8a7a6a));
  const alas = [-1, 1].map(k => { const w = new THREE.Group(); const a = sph(0.28 * s, 0xe6dccc, 16); a.scale.set(1, 0.06, 0.7); a.position.x = k * 0.28 * s; const m = sph(0.07 * s, 0x9a8a7a, 8); m.scale.y = 0.1; m.position.set(k * 0.3 * s, 0.02 * s, 0); w.add(a, m); return w; });
  g.add(b, ...ojos, ...ant, ...alas); g.userData.alas = alas; keep(...alas); return g; }
const polillas = Array.from({ length: 4 }, () => reg(makePolilla(1)));
const revolotea = (m, lt, x, y, z, k = 0) => { show(m); m.position.set(x + Math.sin(lt * 1.7 + k) * 0.3, y + Math.sin(lt * 2.3 + k * 2) * 0.2, z); m.rotation.y = Math.sin(lt * 0.9 + k) * 0.8; m.userData.alas.forEach((w, j) => w.rotation.z = (j ? -1 : 1) * Math.sin(lt * 16 + k) * 0.6); };
function makeColibri(s = 1) { const g = new THREE.Group(); const b = sph(0.16 * s, 0x2faa7a, 16); b.scale.set(1.6, 1, 1); const c = sph(0.1 * s, 0x2faa7a, 14); c.position.set(0.2 * s, 0.08 * s, 0); const gar = sph(0.07 * s, 0xe0342a, 10); gar.position.set(0.14 * s, -0.02 * s, 0);
  const pico = cyl(0.012 * s, 0.012 * s, 0.32 * s, 0x241a14, 6); pico.rotation.z = Math.PI / 2; pico.position.set(0.44 * s, 0.07 * s, 0); const o = sph(0.03 * s, 0x241a14, 8); o.position.set(0.26 * s, 0.12 * s, 0.07 * s);
  const alas = [-1, 1].map(k => { const a = sph(0.2 * s, glassMat(0xd8f0e8, 0.6), 12); a.scale.set(0.5, 0.06, 1.3); a.position.set(0, 0.12 * s, k * 0.2 * s); return a; }); const cola = mesh(new THREE.ConeGeometry(0.08 * s, 0.25 * s, 8), 0x1f7a5a); cola.rotation.z = Math.PI / 2; cola.position.x = -0.3 * s;
  g.add(b, c, gar, pico, o, ...alas, cola); g.userData.alas = alas; keep(...alas); return g; }
const colibri = reg(makeColibri(1.2));
const rojas = [reg(makeRose(0xe0342a, 1.2)), reg(makeRose(0xd8283a, 0.95))];
const ojo = reg(grp((() => { const e = sph(0.35, 0xffffff, 24); e.scale.set(1.4, 1, 0.4); return e; })(), (() => { const p = sph(0.16, 0x241a14, 16); p.position.z = 0.12; p.scale.z = 0.4; return p; })()));
const tienda = reg(grp(box(1.3, 0.45, 0.06, 0xfff8ec, 0.04), (() => { const l = label('ABIERTO', 1.1, { color: '#2a7a5a' }); l.position.z = 0.04; return l; })(), ...[-1, 1].map(k => { const c = cyl(0.01, 0.01, 0.5, COL.ACERO, 4); c.position.set(k * 0.5, 0.45, 0); c.rotation.z = k * -0.5; return c; })));
// México
const piramide = reg(grp(...[0, 1, 2, 3].map(i => { const b = box(2.4 - i * 0.5, 0.42, 2.0 - i * 0.42, 0xc8a87a, 0.04); b.position.y = 0.21 + i * 0.42; return b; }), (() => { const t = box(0.7, 0.5, 0.6, 0xb0885a, 0.04); t.position.y = 1.93; return t; })(), (() => { const e = box(0.4, 1.7, 0.06, 0xb0885a, 0.02); e.position.set(0, 0.85, 1.0); e.rotation.x = -0.45; return e; })()));
const tagOmi = reg(bubble('OMIXÓCHITL', 1.6, '#f2e2c0'));
const hueso = reg(grp(cyl(0.08, 0.08, 0.9, 0xf6f0e0, 12), ...[-1, 1].flatMap(k => [-1, 1].map(j => { const b = sph(0.11, 0xf6f0e0, 12); b.position.set(j * 0.08, k * 0.45, 0); return b; }))));
hueso.rotation.z = Math.PI / 2;
const igual = reg(bigText('=', 0.5, '#fff8ec'));
const galeon = reg(grp((() => { const h = sph(1, 0x6a4a2a, 24); h.scale.set(1.2, 0.4, 0.45); return h; })(), (() => { const d = box(2.0, 0.08, 0.7, 0x8a6a4a, 0.03); d.position.y = 0.0; return d; })(), ...[-0.5, 0.4].map(x => { const m = cyl(0.04, 0.05, 1.8, 0x5a3a1a, 8); m.position.set(x, 0.9, 0); return m; }),
  ...[-0.5, 0.4].map(x => { const v = box(0.04, 0.9, 1.0, 0xfff8ec, 0.02); v.position.set(x + 0.05, 1.05, 0); v.rotation.y = Math.PI / 2; v.scale.set(1, 1, 0.9); return v; })));
const mar = reg(cyl(4, 4, 0.06, 0x4a7ab0, 48)); mar.scale.z = 0.5;
const olas = makeEmitter(40, 0xdfeeff, 0.07);
const tagEu = reg(bubble('EUROPA', 1.1, '#f2e2c0'));
const regadera = reg(grp(cyl(0.3, 0.34, 0.5, 0x9aa6b2, 20), (() => { const p = cyl(0.04, 0.06, 0.7, 0x9aa6b2, 8); p.position.set(0.42, 0.15, 0); p.rotation.z = -1.0; return p; })(), (() => { const a = mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 20, Math.PI), 0x9aa6b2); a.position.set(-0.1, 0.3, 0); a.rotation.z = 0.3; return a; })()));
regadera.children.forEach(c => c.position.y += 0.25);
const agua = makeEmitter(30, 0x9fd3f0, 0.04);
const tache = reg(makeX(0xe0342a, 0.7)); const tagSil = reg(bubble('SILVESTRE', 1.3, '#e6f6d0'));
const monton = Array.from({ length: 30 }, (_, i) => reg(sph(0.12, 0xffffff, 10)));
const gotaE = reg(sph(0.12, 0xfff2c0, 16)); gotaE.scale.set(1, 1.3, 1); const frasquito = reg(makeVial(0xfff2c0, 0.6, COL.ORO, ''));
const monedas = Array.from({ length: 5 }, () => reg(grp((() => { const c = cyl(0.2, 0.2, 0.06, COL.ORO, 24); return c; })())));
const fraT = reg(makeVial(0xfff8ec, 1.3, COL.ORO, 'TUBEROSA'));
const cuarto = reg(grp(...(() => { const f = box(4.0, 3.0, 0.15, 0xe9dccb, 0.05); f.position.set(0, 1.5, -1.0); const l = box(0.15, 3.0, 2.4, 0xe9dccb, 0.05); l.position.set(-2.0, 1.5, 0.1); const r = l.clone(); r.position.x = 2.0; return [f, l, r]; })()));
const nubeT = reg(makePuff(0xf6f2ff, 12, 0.45, 5));
const tagIn = reg(bubble('INDIA', 0.9, '#ffe0b0')); const tagMx = reg(bubble('MÉXICO', 1.1, '#e6f6d0'));

const campo = (lt, x0 = 0, n = 7, s = 1) => nardos.slice(0, n).forEach((f, i) => { show(f); f.position.set(x0 - 1.8 + i * 0.6, 0, -0.6 + (i % 2) * 0.45); f.scale.setScalar(s); f.rotation.z = Math.sin(lt * 1.1 + i) * 0.05; });
const SCENES = {
  gancho(lt, d, cue) { show(stars); blancas.forEach((b, i) => { popIn(b, lt, 0.3 + i * 0.3); b.position.set(-1.0 + i * 1.0, 0, 0.3 - (i % 2) * 0.4); });
    HP(lt, -1.6, 1.0, 0.5, { look: [0.6, 0.2], point: lt > C(cue, 'azahar', 3) ? 1 : 0 }); pil.scale.setScalar(0.66); lunaAt(1.3, 3.6, -2.2, 0.55);
    return cam(lt, d, V(0, 1.1, 0.2), 7.4, 0.9, -0.12, 0.1); },
  noche(lt, d, cue) { show(stars); lunaAt(-1.0, 3.4, -1.6, 0.6); blancas.forEach((b, i) => { show(b); b.position.set(-1.0 + i * 1.0, 0, 0.3 - (i % 2) * 0.4); });
    emit(aroma, lt, { t0: C(cue, 't', 1.5), origin: V(0, 1.2, 0.1), dir: V(0, 1, 0.3), speed: 0.4, spread: 1.0, life: 2.4, seed: 2, box: V(2.0, 0.3, 0.6) });
    return cam(lt, d, V(0, 1.4, 0), 7.4, 0.6, -0.1, 0.1); },
  polillas(lt, d, cue) { show(stars); lunaAt(1.1, 3.5, -1.8, 0.55); polillas.forEach((m, i) => { if (lt < C(cue, 't', 0.8) + i * 0.25) { m.visible = false; return; } revolotea(m, lt, -1.0 + i * 0.65, 1.7 + (i % 2) * 0.6, 0.3, i); });
    show(blancas[0]); blancas[0].position.set(0, 0, -0.2);
    return cam(lt, d, V(0, 1.6, 0), 7.0, 0.4, -0.1, 0.1); },
  luna(lt, d, cue) { show(stars); lunaAt(0, 3.0, -1.2, 0.7); blancas.forEach((b, i) => { show(b); b.position.set(-0.9 + i * 0.9, 0, 0.3); });
    const l = C(cue, 'lejos', 3); emit(aroma, lt, { origin: V(0, 1.2, 0.3), dir: V(1, 0.3, 0.3), speed: 0.7, spread: 0.4, life: 2.6, seed: 3 });
    revolotea(polillas[0], lt, lerp(2.4, 0.5, easeOut(prog(lt, l - 1.5, l + 0.6))), 1.8, 0.5, 0);
    return cam(lt, d, V(0, 1.6, 0), 7.4, 0.5, -0.1, 0.1); },
  rojas(lt, d, cue) { show(stars); rojas.forEach((r, i) => { popIn(r, lt, 0.2 + i * 0.2); r.position.set(-0.4 + i * 0.9, 0, 0.2 - i * 0.4); });
    const c = C(cue, 'colibri', 2.5); if (lt > c - 0.6) { show(colibri); const k = easeOut(prog(lt, c - 0.6, c + 0.6)); colibri.position.set(lerp(-2.6, -1.0, k), 1.9 + Math.sin(lt * 4) * 0.05, 0.3); colibri.userData.alas.forEach((w, j) => w.rotation.x = Math.sin(lt * 80 + j * 3) * 0.7); }
    popIn(ojo, lt, c + 0.8); ojo.position.set(0.6, 2.7, 0.3); HB(lt, 1.6, 0.6, -0.4, { nose: lt < c, shrug: lt > c }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  anochecer(lt, d, cue) { show(stars); lunaAt(-1.2, lerp(2.2, 3.4, prog(lt, 0, d)), -1.8, 0.5); blancas.forEach((b, i) => { show(b); b.position.set(-0.9 + i * 0.9, 0, 0.0 - (i % 2) * 0.3); });
    popIn(tienda, lt, C(cue, 'tienda', 3)); tienda.position.set(0.1, 2.5, 0.2); emit(aroma, lt, { t0: C(cue, 'tienda', 3), origin: V(0, 1.2, 0.1), dir: V(0, 1, 0.3), speed: 0.4, spread: 1.0, life: 2.4, seed: 4, box: V(2.0, 0.3, 0.6) });
    HB(lt, 1.3, 1.0, -0.3, { nose: 1 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.7, -0.1, 0.1); },
  nardo(lt, d, cue) { show(stars); const n = C(cue, 't', 1.5); popIn(nardos[0], lt, n - 0.3); nardos[0].position.set(0, 0, 0.2); nardos[0].scale.setScalar(1.25); nardos[0].rotation.y = lt * 0.3;
    if (lt > n) emit(aroma, lt, { t0: n, origin: V(0, 2.2, 0.2), dir: V(0, 1, 0.2), speed: 0.4, spread: 1.0, life: 2.2, seed: 5 });
    HP(lt, -1.3, 0.8, 0.5, { cheer: lt > n }); pil.scale.setScalar(0.62); HB(lt, 1.3, 0.8, -0.5, { cheer: lt > n + 0.3 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  mexica(lt, d, cue) { show(stars); popIn(piramide, lt, 0.2); piramide.position.set(0, 0, -1.4); piramide.scale.setScalar(0.85); campo(lt, 0, 5, 0.8);
    const h = C(cue, 'hueso', 3); popIn(tagOmi, lt, C(cue, 't', 1.5) + 0.6); tagOmi.position.set(0, 2.25, 0.6); popIn(nardos[5], lt, h - 0.4); nardos[5].position.set(-0.8, 0.6, 0.9); nardos[5].scale.setScalar(0.5); nardos[5].rotation.z = 0;
    popIn(igual, lt, h - 0.2); igual.position.set(-0.1, 1.4, 0.9); popIn(hueso, lt, h); hueso.position.set(0.6, 1.4, 0.9); hueso.rotation.y = Math.sin(lt) * 0.3;
    return cam(lt, d, V(0, 1.4, 0.2), 7.6, 0.8, -0.1, 0.1); },
  viaje(lt, d, cue) { show(stars, mar); mar.position.set(0, 0.02, -0.4); const x = lerp(-2.0, 2.0, prog(lt, 0.2, d)); show(galeon); galeon.position.set(x, 0.3 + Math.sin(lt * 2) * 0.06, -0.2); galeon.rotation.z = Math.sin(lt * 1.6) * 0.05;
    emit(olas, lt, { origin: V(x - 1.0, 0.1, -0.2), dir: V(-1, 0.1, 0), speed: 0.4, spread: 1.0, life: 2, seed: 6, box: V(0.1, 0, 0.6) });
    popIn(tagEu, lt, C(cue, 't', 1.5)); tagEu.position.set(0.5, 2.5, -0.4); if (lt > C(cue, 'campos', 3)) { campo(lt, 0.4, 7, 0.55); nardos.forEach(f => f.position.z += 1.3); }
    return cam(lt, d, V(0, 1.2, 0.2), 8.0, 1.0, -0.1, 0.1); },
  silvestre(lt, d, cue) { show(stars); popIn(tagSil, lt, 0.3); tagSil.position.set(-0.7, 2.6, 0); popIn(tache, lt, C(cue, 't', 1.5)); tache.position.set(-0.7, 2.6, 0.3);
    campo(lt, 0.6, 4, 0.8); const c = C(cue, 'cultivamos', 2.8); HB(lt, 1.6, 0.9, -0.8, { hold: lt > c }); bot.scale.setScalar(0.6);
    if (lt > c) { show(regadera); regadera.position.set(1.2, 1.0, 0.9); regadera.rotation.z = 0.5; emit(agua, lt, { t0: c + 0.2, origin: V(0.75, 1.2, 0.9), dir: V(-0.5, -1, 0), speed: 1.0, spread: 0.2, life: 0.8, grav: 1.5, seed: 7 }); }
    return cam(lt, d, V(0, 1.3, 0.2), 7.6, 0.7, -0.1, 0.1); },
  caro(lt, d, cue) { const f = C(cue, 't', 1) + 0.3; monton.forEach((m, i) => { if (lt < f + i * 0.02) { m.visible = false; return; } show(m); const a = i * 2.4, r = 0.25 + (i % 5) * 0.15; m.position.set(-0.8 + Math.cos(a) * r, 0.1 + Math.floor(i / 10) * 0.18, Math.sin(a) * r * 0.6); m.scale.setScalar(spring(prog(lt, f + i * 0.02, f + i * 0.02 + 0.3))); });
    const g = f + 1.2; if (lt > g) { show(gotaE); gotaE.position.set(0.9, lerp(1.6, 0.75, easeIn(prog(lt, g, g + 0.8))), 0.3); } popIn(frasquito, lt, g - 0.4); frasquito.position.set(0.9, 0, 0.3);
    monedas.forEach((m, i) => { popIn(m, lt, C(cue, 'flores', 2.5) + i * 0.1); m.position.set(0.1 + (i % 2) * 0.1, 1.6 + i * 0.07, -0.2); });
    return cam(lt, d, V(0, 0.9, 0.2), 6.4, 0.9, -0.1, 0.1); },
  potente(lt, d, cue) { show(cuarto, fraT); fraT.position.set(-0.4, 0, 0.3); const t = C(cue, 't', 2); if (lt > t - 0.6) { show(nubeT); nubeT.position.set(-0.2, 2.3, -0.3); nubeT.scale.setScalar(0.3 + 1.0 * easeOut(prog(lt, t - 0.6, t + 1.6))); nubeT.rotation.y = lt * 0.3; }
    HP(lt, 1.1, 0.6, -0.3, { nose: lt < t, cheer: lt > t + 0.5 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.4, 0.3), 7.0, 0.6, -0.08, 0.08); },
  india(lt, d, cue) { show(stars); campo(lt, 0, 7, 0.8); nardos.forEach(f => f.position.z -= 0.3); popIn(tagIn, lt, C(cue, 't', 1.5)); tagIn.position.set(0, 2.6, 0); lunaAt(1.4, 3.6, -2, 0.45);
    HB(lt, -1.0, 1.0, 0.4, { look: [0.6, 0.3] }); bot.scale.setScalar(0.55);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.9, -0.1, 0.1); },
  final(lt, d, cue) { show(stars); show(fraT); fraT.position.set(0, 0, 0.4); nardos.slice(0, 2).forEach((f, i) => { show(f); f.position.set(i ? 0.9 : -0.9, 0, -0.4); });
    popIn(tagMx, lt, C(cue, 'mexico', 3)); tagMx.position.set(0, 2.3, 0.4); emit(aroma, lt, { origin: V(0, 1.4, 0.4), dir: V(0, 1, 0), speed: 0.4, spread: 1.0, life: 2.2, seed: 8 });
    HB(lt, -1.4, 0.8, 0.5, { cheer: lt > C(cue, 'mexico', 3) }); bot.scale.setScalar(0.6); HP(lt, 1.4, 0.8, -0.5, { wave: 1 }); pil.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.8, 0.12, -0.12); },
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
  if (S.render3d) S.render3d(outline); else if (S.outline) outline.render(scene, camera); else renderer.render(scene, camera);
  ctx.imageSmoothingEnabled = S.smooth;
  if (POST) POST(ctx, renderer.domElement); else ctx.drawImage(renderer.domElement, 0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  OVER(ctx, t);
  const a = t - b.titleAt; if (b.title && a >= 0) (TITLE || titleDefault)(ctx, b.title, b.color, a);
  return out2d.toDataURL('image/jpeg', 0.93);
};
window.ready = true;
