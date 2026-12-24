// Escena generada con armar_fab.sh. No editar a mano: se edita partes_fab/atomizador.js
const ESTILO = 'fab';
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

// ================================================================== VIDEO 1: EL ATOMIZADOR, PIEZA POR PIEZA
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
const Y0 = stand.userData.topY;

// ---- frasco en corte (vidrio transparente con contorno)
const bottle = reg(new THREE.Group());
const glass = mesh(new RoundedBoxGeometry(2.4, 2.6, 1.5, 4, 0.32), glassMat(0xeaf6ff, 0.2)); glass.position.y = Y0 + 1.3; glass.renderOrder = 3;
const neck = mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.36, 40, 1, true), glassMat(0xdff2ff, 0.3)); neck.position.y = Y0 + 2.78; neck.renderOrder = 3;
const liqGeo = new RoundedBoxGeometry(2.18, 1, 1.28, 3, 0.2); liqGeo.translate(0, 0.5, 0);
const LIQ = new THREE.MeshToonMaterial({ color: COL.MORADO, gradientMap });
const liquid = mesh(liqGeo, LIQ); liquid.position.y = Y0 + 0.11; liquid.scale.y = 1.55; liquid.renderOrder = 1;
bottle.add(glass, neck, liquid);
const lab = perfumeLabel(1.15, 0.62); lab.position.set(0, Y0 + 0.55, 0.765); bottle.add(lab);
const bubbles = makeEmitter(18, 0xffffff, 0.05, { line: true });
const gf = glassFrame(2.4, 2.6, 1.5, 0.32); gf.position.y = Y0 + 1.3; bottle.add(gf);
const nr = glassRings(0.36, 0.36, 0.02, false); nr.position.y = Y0 + 2.78; bottle.add(nr);
const LIQ0 = new THREE.Color(COL.MORADO), LIQBAD = new THREE.Color(0x7a5a3a);

// ---- atomizador antiguo: popote, tubo para soplar y perilla
const straw = reg(cyl(0.075, 0.075, 3.05, toon(0xffffff, { map: TEX_RAYAS }), 20)); straw.position.set(0.25, Y0 + 1.62, 0);
const strawLiq = reg(cyl(0.05, 0.05, 1, COL.MORADO, 16)); strawLiq.geometry.translate(0, 0.5, 0); strawLiq.position.set(0.25, Y0 + 1.66, 0);
const blowTube = reg(cyl(0.085, 0.085, 1.8, COL.BLANCO, 20)); blowTube.rotation.z = Math.PI / 2; blowTube.position.set(-0.75, Y0 + 3.22, 0);
const bulb = reg(sph(0.48, COL.ROJO)); bulb.scale.set(1, 1.15, 1); bulb.position.set(-2.05, Y0 + 3.22, 0);
const tassel = reg(new THREE.Group());
{ const cord = cyl(0.015, 0.015, 0.6, COL.ORO, 6); cord.position.y = -0.3; const knot = sph(0.06, COL.ORO); knot.position.y = -0.62; const fr = mesh(new THREE.ConeGeometry(0.11, 0.32, 12), COL.ORO); fr.position.y = -0.82; tassel.add(cord, knot, fr); }
tassel.position.set(-2.05, Y0 + 2.75, 0.2);
const hose = reg(cyl(0.1, 0.1, 0.5, COL.ROJO, 16)); hose.rotation.z = Math.PI / 2; hose.position.set(-1.6, Y0 + 3.22, 0);
const puff = makeEmitter(26, COL.BLANCO, 0.12, { line: true });
const mist = makeEmitter(140, 0xd9c8ff, 0.045);
const stars = reg(new THREE.Group());
{ const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.07 : 0.17; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false });
  for (let i = 0; i < 3; i++) stars.add(mesh(g, COL.AMBAR)); }
const airGauge = reg(makeGauge('AIRE', COL.ROJO)); airGauge.position.set(1.35, Y0 + 3.6, 0.8); airGauge.scale.setScalar(0.85);

// ---- aire que entra
const air = makeEmitter(40, 0xbfe8ff, 0.09, { line: true });
const airArrows = [0, 1].map(i => reg(makeArrow(COL.ROJO, 0.7, 0.11)));

// ---- bomba moderna
const pump = reg(new THREE.Group());
const chamber = mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.15, 32, 1, true), glassMat(0xffffff, 0.35)); chamber.position.y = Y0 + 2.3; chamber.renderOrder = 4;
const chamberBot = cyl(0.17, 0.1, 0.16, COL.ACERO, 24); chamberBot.position.y = Y0 + 1.66;
const chLiq = cyl(0.14, 0.14, 1, COL.MORADO, 24); chLiq.geometry.translate(0, 0.5, 0); chLiq.position.y = Y0 + 1.74; chLiq.renderOrder = 2;
const stem = cyl(0.055, 0.055, 1.35, COL.BLANCO, 16); stem.geometry.translate(0, 0.675, 0);
const pistonHead = cyl(0.15, 0.15, 0.08, COL.BLANCO, 24);
const actuator = box(0.62, 0.5, 0.62, COL.LIMA, 0.16);
const nozzleHole = cyl(0.07, 0.07, 0.06, COL.NEGRO, 16); nozzleHole.rotation.z = Math.PI / 2; nozzleHole.position.set(0.31, 0.06, 0);
actuator.add(nozzleHole);
{ const cap = cyl(0.36, 0.36, 0.06, COL.NEGRO, 32); cap.position.y = -0.27; actuator.add(cap);
  [-1, 1].forEach(sz => { for (let i = 0; i < 4; i++) { const g = box(0.38, 0.03, 0.02, COL.NEGRO, 0.008); g.position.set(-0.02, 0.12 - i * 0.08, sz * 0.315); actuator.add(g); } }); }
const stemG = new THREE.Group(); stemG.add(stem, pistonHead, actuator);   // se mueve junta al apretar
pistonHead.position.y = 0.0; stem.position.y = 0; actuator.position.y = 1.5;
stemG.position.y = Y0 + 2.2;
const chR = glassRings(0.17, 1.15, 0.015); chR.position.y = Y0 + 2.3;
pump.add(chamber, chamberBot, chLiq, stemG, chR);
const ball = reg(sph(0.11, COL.ACERO)); ball.position.y = Y0 + 1.82;
const resorte = reg(helix(0.12, 0.5, 6, 0.022, toon(COL.ACERO))); resorte.position.y = Y0 + 1.86;
const dip = reg(tube([[0, Y0 + 1.6, 0], [0.04, Y0 + 1.0, 0], [0.22, Y0 + 0.45, 0.02], [0.55, Y0 + 0.15, 0.05]], 0.05, toon(COL.BLANCO)));
const ferrule = reg(cyl(0.46, 0.46, 0.3, COL.ORO, 40)); ferrule.position.y = Y0 + 2.86;
const thread = reg(helix(0.42, 0.26, 4, 0.03, toon(COL.ORO))); thread.position.y = Y0 + 2.72;
const stream = makeEmitter(40, COL.MORADO, 0.05);
const upArrow = reg(makeArrow(COL.ROJO, 0.6, 0.1)); const downArrow = reg(makeArrow(COL.ROJO, 0.6, 0.1));
const drips = makeEmitter(10, COL.MORADO, 0.07, { line: true });
// máquina engargoladora
const jawL = reg(box(0.9, 0.6, 1.0, COL.AZUL, 0.08)); jawL.position.set(-1.5, Y0 + 2.86, 0);
const jawR = reg(box(0.9, 0.6, 1.0, COL.AZUL, 0.08)); jawR.position.set(1.5, Y0 + 2.86, 0);
const pressTop = reg(box(3.6, 0.35, 1.0, COL.AZUL, 0.08)); pressTop.position.set(0, Y0 + 4.4, 0);
const rods = [-1.5, 1.5].map(x => { const r = reg(cyl(0.08, 0.08, 1.4, COL.ACERO, 12)); r.position.set(x, Y0 + 3.6, 0); return r; });
const clacLines = [0, 1, 2, 3].map(i => { const l = reg(box(0.35, 0.06, 0.06, COL.NEGRO, 0.02)); return l; });
// boquilla en corte (remolino)
const swirlDisk = reg(new THREE.Group());
{ const disk = cyl(0.9, 0.9, 0.2, COL.LIMA, 48); disk.rotation.x = Math.PI / 2; swirlDisk.add(disk);
  for (let i = 0; i < 4; i++) { const pts = []; for (let k = 0; k <= 20; k++) { const a = i * Math.PI / 2 + k / 20 * 1.6, r = 0.78 - k / 20 * 0.62; pts.push(V(Math.cos(a) * r, Math.sin(a) * r, 0.11)); }
    swirlDisk.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 8), toon(COL.NEGRO))); }
  const hole = cyl(0.1, 0.1, 0.05, COL.NEGRO, 20); hole.rotation.x = Math.PI / 2; hole.position.z = 0.12; swirlDisk.add(hole); }
const swirlDrops = makeEmitter(24, COL.MORADO, 0.06);
// puerta que solo abre hacia un lado (analogía de la válvula)
const door = reg(new THREE.Group());
const postL = box(0.22, 2.6, 0.3, COL.MADERA, 0.04), postR = box(0.22, 2.6, 0.3, COL.MADERA, 0.04), lintel = box(1.9, 0.24, 0.32, COL.MADERA, 0.04);
postL.position.set(-0.85, 1.3, 0); postR.position.set(0.85, 1.3, 0); lintel.position.set(0, 2.66, 0);
const hinge = new THREE.Group(); hinge.position.set(-0.72, 0, 0);
const panel = box(1.42, 2.4, 0.12, COL.AZUL, 0.04); panel.position.set(0.71, 1.25, 0); hinge.add(panel);
const knob = sph(0.07, COL.ORO); knob.position.set(1.25, 1.25, 0.1); hinge.add(knob);
const stop = box(0.12, 2.4, 0.1, COL.ROJO, 0.02); stop.position.set(0.8, 1.25, -0.12);
door.add(postL, postR, lintel, hinge, stop, blob(1.2));
const doorArrowG = reg(makeArrow(COL.VERDE, 0.9, 0.14)), doorArrowR = reg(makeArrow(COL.ROJO, 0.9, 0.14));
keep(chamber, chamberBot, chLiq, stemG, hinge, chR);
const timer = reg(makeClock()); timer.position.set(1.5, Y0 + 3.8, 0.4); timer.scale.setScalar(0.7);

// ---- funciones de armado
const TOP = Y0 + 3.22;   // altura de la boquilla
function base(lt = 0) { show(stand, bottle); liquid.scale.y = 1.55; LIQ.color.copy(LIQ0);
  emit(bubbles, lt, { t0: -5, origin: V(0, Y0 + 0.3, 0), dir: V(0, 1, 0), speed: 0.35, spread: 0.1, life: 3.2, box: V(1.8, 0.1, 0.9), seed: 21 }); }
function modern(o = {}) {   // bomba completa según lo que ya se armó
  show(pump); chamber.visible = chamberBot.visible = chLiq.visible = true;
  chLiq.scale.y = o.ch ?? 0.001; chLiq.visible = (o.ch ?? 0) > 0.01;
  stemG.position.y = Y0 + 2.2 - (o.press || 0) * 0.35;
  if (o.ball) show(ball);
  if (o.spring) { show(resorte); resorte.scale.y = 1 - (o.press || 0) * 0.55; }
  if (o.dip) show(dip);
  if (o.ferrule) show(ferrule);
}
function mistAt(lt, t0, t1, seed = 1, k = 1) {
  emit(mist, lt, { t0, t1, origin: V(0.34, TOP + 0.06 - (k ? 0 : 0), 0), dir: V(1, 0.08, 0), speed: 3.2, spread: 0.42, life: 0.7, grow: true, seed });
}

const SCENES = {
  gancho(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ferrule: 1, ch: 0.8 });
    // vista explotada: las piezas se separan en «bomba»
    const e = easeOut(prog(lt, C(cue, 'bomba', 0.6), C(cue, 'bomba', 0.6) + 0.7));
    stemG.position.y += e * 1.6; resorte.position.y += e * 1.0; ball.position.y += e * 0.45; ferrule.position.y += e * 1.1;
    chamber.position.y += e * 0.6; chR.position.y += e * 0.6; chamberBot.position.y += e * 0.6; chLiq.position.y += e * 0.6; dip.position.y -= e * 0.0;
    bottle.rotation.y = pump.rotation.y = lt * 0.25 - 0.3;
    return camOrbit(lt, d, V(0, Y0 + 2.6, 0), 10.5, -0.35, 0.25, 0.8, 40);
  },
  popote(lt, d, cue) {
    base(lt); show(straw, blowTube);
    const s = prog(lt, C(cue, 'sube', 1.5), C(cue, 'sube', 1.5) + 0.6);
    show(strawLiq); strawLiq.scale.y = lerp(0.001, 1.5, easeOut(s));
    emit(puff, lt, { t0: C(cue, 'popote', 0.6), origin: V(-1.6, TOP, 0), dir: V(1, 0, 0), speed: 2.2, spread: 0.15, life: 0.8, seed: 3 });
    mistAt(lt, C(cue, 'gotas', 2.5), 99, 2);
    const f = prog(lt, 0, d);
    return camPush(lt, d, V(-0.4, Y0 + 3.0, 9.5), V(0.3, Y0 + 3.3, 6.5), V(0, Y0 + 2.3, 0), V(0.3, Y0 + 2.9, 0));
  },
  soplar(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq, airGauge); strawLiq.scale.y = 1.5;
    shake(blowTube, lt, 0.03, 40);
    airGauge.userData.set(lerp(1, 0.05, easeIO(prog(lt, 0.2, d * 0.8))));
    const m = prog(lt, C(cue, 'mareo', 1.2) - 0.1, C(cue, 'mareo', 1.2) + 0.3);
    if (m > 0) { show(stars); stars.position.set(-1.4, TOP + 0.6, 0); stars.children.forEach((s, i) => { const a = lt * 5 + i * 2.1; s.position.set(Math.cos(a) * 0.5, Math.sin(a * 2) * 0.08, Math.sin(a) * 0.5); s.rotation.y = lt * 4; }); stars.scale.setScalar(spring(m)); }
    emit(puff, lt, { t0: 0, t1: d * 0.5, origin: V(-1.6, TOP, 0), dir: V(1, 0, 0), speed: 1.2, spread: 0.2, life: 0.6, seed: 4 });
    return camPush(lt, d, V(-0.6, TOP + 0.3, 5.2), V(-0.9, TOP + 0.2, 4.4), V(-0.4, TOP, 0), V(-0.6, TOP, 0), 40);
  },
  perilla(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq); strawLiq.scale.y = 1.5;
    const tb = C(cue, 't', 0.6);
    slideIn(bulb, lt, tb, V(-2, 0, 0)); slideIn(hose, lt, tb, V(-2, 0, 0)); slideIn(tassel, lt, tb, V(-2, 0, 0)); tassel.rotation.z = Math.sin(lt * 3) * 0.15;
    // aprietes periódicos desde «aprieta»
    const ta = C(cue, 'aprieta', 1.6); let sq = 0;
    if (lt > ta) { const ph = ((lt - ta) % 0.9) / 0.9; sq = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    bulb.scale.set(1 + sq * 0.25, 1.15 * (1 - sq * 0.45), 1 + sq * 0.25);
    emit(puff, lt, { t0: ta, origin: V(-1.5, TOP, 0), dir: V(1, 0, 0), speed: 2.4, spread: 0.12, life: 0.6, seed: 5 });
    mistAt(lt, ta + 0.15, 99, 6);
    return camPush(lt, d, V(-0.9, TOP - 0.2, 8.2), V(-0.6, TOP, 7.0), V(-0.6, Y0 + 2.4, 0), V(-0.5, Y0 + 2.7, 0));
  },
  aire(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq, bulb, hose, tassel); strawLiq.scale.y = 1.5;
    emit(air, lt, { t0: C(cue, 't', 0.4), origin: V(0, Y0 + 3.6, 0), dir: V(0, -1, 0), speed: 1.4, spread: 0.25, life: 1.1, seed: 7 });
    airArrows.forEach((a, i) => { const from = V(i ? 0.9 : -0.9, Y0 + 4.0, 0.3), to = V(i ? 0.25 : -0.25, Y0 + 3.0, 0.3); pointArrow(a, from, to); a.scale.setScalar(0.9 * easeOut(prog(lt, C(cue, 't', 0.4), C(cue, 't', 0.4) + 0.3))); a.visible = lt > C(cue, 't', 0.4); });
    const e = easeIO(prog(lt, C(cue, 'echa', 1.6), C(cue, 'echa', 1.6) + 1.2));
    LIQ.color.copy(LIQ0).lerp(LIQBAD, e);
    return camPush(lt, d, V(0.8, Y0 + 3.6, 8.5), V(0.4, Y0 + 3.2, 7.2), V(0, Y0 + 2.4, 0), V(0, Y0 + 2.0, 0));
  },
  bomba(lt, d, cue) {
    base(lt); const tb = C(cue, 't', 0.8);
    if (lt < tb) { show(straw, blowTube, strawLiq, bulb, hose, tassel); strawLiq.scale.y = 1.5; }
    else { modern({ ch: 0.1 }); dropIn(pump, lt, tb, 2.2, 0.6); }
    const te = C(cue, 'empuja', 2.6);
    let press = 0; if (lt > te) { const ph = ((lt - te) % 1.2) / 1.2; press = ph < 0.3 ? easeOut(ph / 0.3) : 1 - easeIO((ph - 0.3) / 0.6); }
    if (lt > tb) { stemG.position.y = Y0 + 2.2 - press * 0.35; chLiq.visible = true; chLiq.scale.y = lerp(0.1, 0.95, lt > te ? Math.min(1, (lt - te) * 2) : 0); }
    if (lt > te) { emit(stream, lt, { t0: te + 0.1, origin: V(0.34, TOP + 0.05 - press * 0.35, 0), dir: V(1, 0.05, 0), speed: 2.6, spread: 0.08, life: 0.5, grav: 3, seed: 8 });
      show(upArrow); pointArrow(upArrow, V(0.55, Y0 + 1.9, 0.5), V(0.55, Y0 + 2.7, 0.5)); }
    const tp = C(cue, 'piston', 1.6);
    const close = easeIO(prog(lt, tp, tp + 0.6));
    return { pos: lerpV(V(0, Y0 + 2.6, 9.4), V(0.4, Y0 + 2.6, 5.4), close), tgt: lerpV(V(0, Y0 + 2.3, 0), V(0.1, Y0 + 2.4, 0), close), fov: 38 };
  },
  regresa(lt, d, cue) {
    base(lt); const ts = C(cue, 'suelta', 0.5);
    const up = easeOut(prog(lt, ts, ts + 0.4));
    modern({ ch: lerp(0.95, 0.05, easeIO(prog(lt, ts + 0.2, ts + 1.4))), press: 1 - up });
    show(downArrow); pointArrow(downArrow, V(0.55, Y0 + 2.6, 0.5), V(0.55, Y0 + 1.7, 0.5)); downArrow.visible = lt > ts + 0.2;
    return camPush(lt, d, V(0.6, Y0 + 2.5, 5.0), V(0.4, Y0 + 2.3, 4.3), V(0, Y0 + 2.3, 0), V(0, Y0 + 2.2, 0));
  },
  valvula(lt, d, cue) {
    const tp = C(cue, 'puerta', 1.6), tt = C(cue, 't', d - 1);
    if (lt >= tp - 0.15 && lt < tt - 0.1) {   // analogía: puerta de un solo sentido
      show(door); const q = lt - tp; const half = (tt - tp) / 2;
      if (q < half) { const p = prog(q, 0, half * 0.8); hinge.rotation.y = -1.3 * Math.sin(Math.min(1, p * 1.6) * Math.PI / 2) * (1 - easeIO(prog(q, half * 0.8, half))); show(doorArrowG); pointArrow(doorArrowG, V(0, 1.2, 3 - p * 4.5), V(0, 1.2, -5)); }
      else { const p = prog(q, half, half * 2); const hit = Math.min(1, p * 2.5); show(doorArrowR); pointArrow(doorArrowR, V(0, 1.2, -3 + hit * 2.7), V(0, 1.2, 5)); hinge.rotation.y = p > 0.4 ? Math.sin((p - 0.4) * 40) * 0.03 * (1 - p) : 0; }
      return { pos: V(3.6, 2.2, 4.2), tgt: V(0, 1.3, 0), fov: 40 };
    }
    base(lt); modern({ ch: 0.5 }); dropIn(ball, lt, C(cue, 'bolita', 0.5), 1.4, 0.5);
    const sh = lt > tt ? Math.sin((lt - tt) * 30) * 0.02 * Math.max(0, 1 - (lt - tt)) : 0; ball.position.x += sh;
    return camPush(lt, d, V(0.3, Y0 + 2.0, 3.6), V(0.2, Y0 + 1.95, 3.0), V(0, Y0 + 1.9, 0), V(0, Y0 + 1.85, 0), 38);
  },
  resorte(lt, d, cue) {
    base(lt); const ts = C(cue, 't', 1.2);
    let press = 0; if (lt > ts) { const ph = ((lt - ts) % 0.8) / 0.8; press = Math.sin(ph * Math.PI) ** 2; }
    modern({ ball: 1, ch: 0.6, press, spring: lt > ts - 0.1 });
    if (lt > ts - 0.1) popIn(resorte, lt, ts - 0.1, 0.4), resorte.scale.y *= 1 - press * 0.55;
    const tsu = C(cue, 'sube', 0.6);
    return camPush(lt, d, V(0.9, Y0 + 2.7, 4.6), V(0.6, Y0 + 2.4, 3.6), V(0, Y0 + 2.4, 0), V(0, Y0 + 2.2, 0));
  },
  abajo(lt, d, cue) {
    base(lt); liquid.scale.y = 0.55; modern({ ball: 1, spring: 1, ch: 0.05 });
    const p = easeOut(prog(lt, 0.2, 0.8));
    show(downArrow, upArrow);
    pointArrow(downArrow, V(-0.65, Y0 + 1.25, 0.6), V(-0.65, Y0 + 0.75, 0.6)); downArrow.scale.setScalar(p * 0.8);
    pointArrow(upArrow, V(-0.65, Y0 + 1.15, 0.6), V(-0.65, Y0 + 1.65, 0.6)); upArrow.scale.setScalar(p * 0.8);
    return camPush(lt, d, V(0, Y0 + 2.0, 6.2), V(0, Y0 + 1.8, 8.2), V(0, Y0 + 1.6, 0), V(0, Y0 + 1.6, 0));
  },
  tubo(lt, d, cue) {
    base(lt); liquid.scale.y = 0.55; modern({ ball: 1, spring: 1, ch: 0.3 });
    slideIn(dip, lt, C(cue, 't', 0.6), V(0, 1.8, 0), 0.6);
    if (lt > C(cue, 'fondo', 3)) wobble(dip, lt, C(cue, 'fondo', 3), 0.1);
    const tc = C(cue, 'chueco', 2);
    const close = easeIO(prog(lt, tc - 0.2, tc + 0.5));
    return { pos: lerpV(V(0, Y0 + 2.0, 8.2), V(1.1, Y0 + 0.8, 3.6), close), tgt: lerpV(V(0, Y0 + 1.6, 0), V(0.3, Y0 + 0.6, 0), close), fov: 38 };
  },
  boquilla(lt, d, cue) {
    const tr = C(cue, 'remolino', 1.5), tg = C(cue, 'gotas', 3);
    if (lt > tr - 0.3 && lt < tg - 0.1) {
      show(swirlDisk); swirlDisk.position.set(0, 2, 0); swirlDisk.rotation.z = -(lt - tr) * 5;
      emit(swirlDrops, lt, { t0: tr - 0.3, origin: V(0, 2, 0.2), dir: V(0, 0, 1), speed: 0.2, spread: 0.1, life: 1, seed: 9, box: V(1.4, 1.4, 0) });
      return { pos: V(0, 2, 4.2), tgt: V(0, 2, 0), fov: 38 };
    }
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.9 });
    let press = 0; if (lt > tg) { const ph = ((lt - tg) % 0.7) / 0.7; press = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    stemG.position.y -= press * 0.35;
    mistAt(lt, tg, 99, 10);
    return camPush(lt, d, V(1.6, TOP + 0.3, 4.0), V(2.2, TOP + 0.2, 3.2), V(0.4, TOP - 0.1, 0), V(0.8, TOP, 0));
  },
  afloja(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.6 }); show(thread);
    const ta = C(cue, 't', 0.6); const lo = easeOut(prog(lt, ta, ta + 0.8));
    pump.rotation.y = lo * 1.6 + Math.sin(lt * 18) * 0.04 * lo; pump.position.y = lo * 0.22; thread.rotation.y = pump.rotation.y; thread.position.y = Y0 + 2.72 + lo * 0.22;
    emit(drips, lt, { t0: C(cue, 'gotea', 1.5), origin: V(0.4, Y0 + 2.66, 0.4), dir: V(0, -1, 0), speed: 0.4, spread: 0.05, life: 1.0, grav: 2.5, seed: 11 });
    return camPush(lt, d, V(1.4, Y0 + 3.2, 4.2), V(1.0, Y0 + 3.0, 3.4), V(0, Y0 + 2.6, 0), V(0, Y0 + 2.6, 0));
  },
  engargolado(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.6 });
    const tm = C(cue, 'maquina', 0.4), tp = C(cue, 't', 1.4);
    slideIn(pressTop, lt, tm, V(0, 3, 0), 0.5); rods.forEach(r => slideIn(r, lt, tm, V(0, 3, 0), 0.5));
    show(jawL, jawR); const c = easeIn(prog(lt, tp - 0.35, tp));
    jawL.position.x = lerp(-2.6, -0.92, c); jawR.position.x = lerp(2.6, 0.92, c);
    jawL.visible = jawR.visible = lt > tm;
    if (lt > tp - 0.1) { show(ferrule); ferrule.scale.set(1 - 0.12 * c, 1, 1 - 0.12 * c); }
    if (lt > tp) { const k = prog(lt, tp, tp + 0.35); clacLines.forEach((l, i) => { show(l); const a = i * Math.PI / 2 + Math.PI / 4; l.position.set(Math.cos(a) * (1.4 + k * 0.6), Y0 + 2.86 + Math.sin(a) * (0.5 + k * 0.4), 0.6); l.rotation.z = a; l.scale.setScalar(1 - k); }); }
    if (lt > tp + 0.5) { jawL.position.x = lerp(-0.92, -2.6, easeOut(prog(lt, tp + 0.5, tp + 0.9))); jawR.position.x = -jawL.position.x; }
    return camPush(lt, d, V(0, Y0 + 3.4, 6.2), V(0, Y0 + 3.1, 5.0), V(0, Y0 + 2.9, 0), V(0, Y0 + 2.8, 0));
  },
  final(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ferrule: 1, ch: 0.9 });
    const tt = C(cue, 'todo', 0.4);
    let press = 0; if (lt > tt) { const ph = ((lt - tt) % 0.8) / 0.8; press = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    stemG.position.y -= press * 0.35; resorte.scale.y = 1 - press * 0.55;
    mistAt(lt, tt, 99, 12);
    const tm = C(cue, 't', 2); if (lt > tm) { popIn(timer, lt, tm); timer.userData.set(prog(lt, tm, tm + 0.9) * 1); }
    bottle.rotation.y = pump.rotation.y = Math.sin(lt * 0.5) * 0.15;
    return camOrbit(lt, d, V(0.3, Y0 + 2.5, 0), 9.6, 0.35, -0.2, 0.6, 40);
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
