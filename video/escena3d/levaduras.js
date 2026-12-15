// Escena 3D generada con armar.sh: base de francia.js + partes/levaduras.js (estilo cómic).
// No editar a mano: se edita partes/levaduras.js y se vuelve a correr ./armar.sh levaduras perfume_levaduras
// Igual que escena.js: window.renderAt(t) -> JPEG del cuadro t, todo función pura del tiempo.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const timeline = await (await fetch(Q.get('tl') || '/build/perfume_levaduras/timeline.json')).json();
const font = await new FontLoader().loadAsync('/node_modules/three/examples/fonts/helvetiker_bold.typeface.json');

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.transmissionResolutionScale = 0.5;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 30000);
const FOG = new THREE.Color(0x140c2c);
scene.fog = new THREE.Fog(FOG, 22, 70);

// ------------------------------------------------------------------ utilidades
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const easeIO = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const spring = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
const lerp = (a, b, p) => a + (b - a) * p;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, p) => a.clone().lerp(b, p);
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// Posiciones de cada "set" en el mundo
const HERO = V(0, 0, 0), PYR = V(20, 0, 0), SKIN = V(-20, 0, 0), FAB = V(0, 0, -20), ROW = V(0, 0, 20), BLOT = V(20, 0, 20);

// ------------------------------------------------------------------ cielo, estrellas, polvo
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false,
  uniforms: { top: { value: new THREE.Color(0x3b1d6e) }, bot: { value: FOG.clone() } },
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, bot; varying vec3 vP;
    void main(){ float h = clamp(vP.y*0.5+0.5,0.,1.); gl_FragColor = vec4(mix(bot, top, smoothstep(0.5,0.95,h)),1.); }`,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(20000, 32, 16), skyMat);
scene.add(sky);
const stars = (() => {
  const r = rng(3), p = [];
  for (let i = 0; i < 1500; i++) {
    const a = r() * Math.PI * 2, y = r() * 0.9 + 0.08, s = Math.sqrt(1 - y * y);
    p.push(Math.cos(a) * s * 15000, y * 15000, Math.sin(a) * s * 15000);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xf2e6ff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.45, fog: false }));
})();
scene.add(stars);

function softDot() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const DOT = softDot();
const DUSTN = 220, dustBase = [];
{ const r = rng(11); for (let i = 0; i < DUSTN; i++) dustBase.push([r() * 24 - 12, r() * 7, r() * 24 - 12, r() * 6.28]); }
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(DUSTN * 3), 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xffd9f0, size: 0.07, map: DOT, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(dust);

// ------------------------------------------------------------------ luces
scene.add(new THREE.HemisphereLight(0xb79cff, 0x120b24, 0.7));
const key = new THREE.DirectionalLight(0xfff0e0, 2.4);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 });
key.shadow.bias = -0.0005;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0xff8fd0, 1.6);
scene.add(rim, rim.target);
const glow = new THREE.PointLight(0xffb36b, 0, 9, 1.5);
scene.add(glow);

// ------------------------------------------------------------------ suelo brillante
const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000),
  new THREE.MeshStandardMaterial({ color: 0x0f0a22, roughness: 0.32, metalness: 0.3 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const grid = new THREE.GridHelper(300, 150, 0x3a2a7a, 0x231a52);
grid.position.y = 0.005;
grid.material.transparent = true;
grid.material.opacity = 0.25;
scene.add(grid);

// ------------------------------------------------------------------ materiales
const GOLD = new THREE.MeshStandardMaterial({ color: 0xd8ab55, metalness: 1, roughness: 0.22 });
const glassMat = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 0.6, roughness: 0.04, ior: 1.45, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 });
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...o });

// ------------------------------------------------------------------ frasco
function makeBottle(liquidColor = 0xffa94d, label = 'PARFUM') {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.6, 2.0, 0.95, 6, 0.14), glassMat());
  body.position.y = 1.0; body.castShadow = true;
  const lg = new RoundedBoxGeometry(1.34, 1, 0.7, 4, 0.08); lg.translate(0, 0.5, 0);
  const liquid = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ color: liquidColor, roughness: 0.15, emissive: liquidColor, emissiveIntensity: 0.25 }));
  liquid.position.y = 0.14;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.24, 32), GOLD); neck.position.y = 2.1;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 48), GOLD); collar.position.y = 2.25;
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 24), GOLD); nozzle.position.y = 2.38;
  const cap = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.72, 0.78, 4, 0.08), new THREE.MeshStandardMaterial({ color: 0x15101f, metalness: 0.6, roughness: 0.18 }));
  cap.position.y = 2.68; cap.castShadow = true;
  const capBand = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.8), GOLD); capBand.position.y = -0.3; cap.add(capBand);
  // etiqueta
  const c = document.createElement('canvas'); c.width = 512; c.height = 160;
  const x = c.getContext('2d'); x.fillStyle = '#d8ab55'; x.font = '600 68px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(label, 256, 70); x.font = '400 30px Georgia, serif'; x.fillText('EAU DE PARFUM', 256, 128);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.33), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, roughness: 0.3, metalness: 0.4 }));
  plate.position.set(0, 1.0, 0.481);
  [neck, collar, nozzle].forEach(m => (m.castShadow = true));
  g.add(body, liquid, neck, collar, nozzle, cap, plate);
  g.userData = { liquid, cap };
  return g;
}
const hero = makeBottle();
hero.position.copy(HERO);
scene.add(hero);
const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.75, 0.18, 96), new THREE.MeshStandardMaterial({ color: 0x1c1433, metalness: 0.5, roughness: 0.2 }));
pedestal.position.set(HERO.x, 0.09, HERO.z); pedestal.receiveShadow = true;
scene.add(pedestal);
hero.position.y = 0.18;

// ------------------------------------------------------------------ rocío
const MIST = 700;
const mistGeo = new THREE.BufferGeometry();
mistGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(MIST * 3), 3));
mistGeo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(MIST * 3), 3));
const mist = new THREE.Points(mistGeo, new THREE.PointsMaterial({ size: 0.16, map: DOT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
mist.frustumCulled = false;
scene.add(mist);
const mistSeed = [];
{ const r = rng(77); for (let i = 0; i < MIST; i++) mistSeed.push([r(), r() * 2 - 1, r() * 2 - 1, r(), r()]); }
// origen, dirección (normalizada), t de disparo
function setMist(t, origin, dir, t0, tint = [1, 0.85, 0.95]) {
  const P = mistGeo.attributes.position, C = mistGeo.attributes.color;
  const up = V(0, 1, 0), side = dir.clone().cross(up).normalize(), up2 = side.clone().cross(dir).normalize();
  for (let i = 0; i < MIST; i++) {
    const [b, sx, sy, sp, lf] = mistSeed[i];
    const a = t - (t0 + b * 0.55), life = 1.6 + lf * 1.6;
    if (a <= 0 || a > life) { P.setXYZ(i, 0, -50, 0); C.setXYZ(i, 0, 0, 0); continue; }
    const v = 5 + sp * 4, k = 2.2, dist = v * (1 - Math.exp(-k * a)) / k;
    const spread = 0.28 * dist;
    const p = origin.clone().addScaledVector(dir, dist).addScaledVector(side, sx * spread).addScaledVector(up2, sy * spread);
    p.y += 0.12 * a;
    const f = Math.pow(1 - a / life, 1.5) * 0.55;
    P.setXYZ(i, p.x, p.y, p.z); C.setXYZ(i, tint[0] * f, tint[1] * f, tint[2] * f);
  }
  P.needsUpdate = C.needsUpdate = true;
}
function hideMist() { const P = mistGeo.attributes.position; for (let i = 0; i < MIST; i++) P.setXYZ(i, 0, -50, 0); P.needsUpdate = true; }

// ------------------------------------------------------------------ pirámide olfativa
const LAYERS = [
  { rb: 2.5, rt: 1.66, h: 0.95, color: 0xf08a24 },   // fondo (ámbar)
  { rb: 1.6, rt: 0.86, h: 0.95, color: 0xff3d8b },   // corazón (rosa intenso)
  { rb: 0.82, rt: 0.02, h: 0.95, color: 0xfff04a },  // salida (limón)
];
const pyr = new THREE.Group();
pyr.position.copy(PYR);
scene.add(pyr);
const layers = LAYERS.map(L => {
  const geo = new THREE.CylinderGeometry(L.rt, L.rb, L.h, 4, 1); geo.rotateY(Math.PI / 4);
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: L.color, roughness: 0.18, clearcoat: 1, metalness: 0.05, emissive: L.color, emissiveIntensity: 0.05, transparent: true, flatShading: true }));
  m.castShadow = m.receiveShadow = true;
  pyr.add(m);
  return m;
});
const DIM = new THREE.Color(0x2a2140);
// rise[i]: 0..1 entrada de cada capa; gap: separación; focus: capa destacada (0 fondo, 1 corazón, 2 salida) o -1;
// pop: 0..1 cuánto sale hacia la cámara la capa destacada; T: tiempo global (giro continuo entre cortes)
function setPyramid(T, rise, gap, focus, pop = 1) {
  let y = 0;
  layers.forEach((m, i) => {
    const L = LAYERS[i], r = Array.isArray(rise) ? rise[i] : rise;
    const on = focus === i;
    m.position.set(0, (y + L.h / 2) + i * gap + (1 - r) * 4.5, on ? 1.0 * pop : 0);
    y += L.h;
    m.scale.setScalar(Math.max(0.001, Math.min(1, r * 1.0)) * (on ? 1 + 0.12 * pop : 1));
    m.rotation.y = T * (on ? 0.9 : 0.3);
    m.material.color.set(L.color);
    if (focus >= 0 && !on) m.material.color.lerp(DIM, 0.55);
    m.material.emissive.set(L.color);
    m.material.emissiveIntensity = on ? 0.5 + 0.2 * Math.sin(T * 5) : focus >= 0 ? 0.02 : 0.12;
    m.material.opacity = 1;
    m.visible = r > 0.001;
  });
  pyr.rotation.y = 0;
}
// destellos de color alrededor de la capa destacada
const SPARKN = 160;
const sparkGeo = new THREE.BufferGeometry();
sparkGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(SPARKN * 3), 3));
const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.16, map: DOT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff }));
sparks.frustumCulled = false;
scene.add(sparks);
const sparkSeed = []; { const r = rng(31); for (let i = 0; i < SPARKN; i++) sparkSeed.push([r() * 6.28, r(), r(), r()]); }
function setSparks(T, center, radius, height, color, amount = 1) {
  sparks.visible = true;
  sparks.material.color.set(color);
  sparks.material.opacity = amount;
  const P = sparkGeo.attributes.position;
  for (let i = 0; i < SPARKN; i++) {
    const [a0, rr, h, sp] = sparkSeed[i];
    const a = a0 + T * (0.6 + sp * 0.8), r = radius * (0.8 + rr * 0.6);
    P.setXYZ(i, center.x + Math.cos(a) * r, center.y + (h - 0.5) * height + 0.15 * Math.sin(T * 2 + a0 * 3), center.z + Math.sin(a) * r);
  }
  P.needsUpdate = true;
}
// anillo de luz en el piso
const floorRing = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.05, 12, 160), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
floorRing.rotation.x = Math.PI / 2;
const floorRing2 = floorRing.clone(); floorRing2.material = floorRing.material.clone(); floorRing2.scale.setScalar(1.25);
scene.add(floorRing, floorRing2);
function setFloorRings(T, center, color) {
  [floorRing, floorRing2].forEach((m, k) => {
    m.visible = true; m.position.set(center.x, 0.03, center.z);
    m.material.color.set(color);
    const ph = (T * 0.5 + k * 0.5) % 1;
    m.scale.setScalar(0.8 + ph * 0.9); m.material.opacity = 0.9 * (1 - ph);
  });
}
// bokeh de color al fondo
const BOKN = 70;
const bokGeo = new THREE.BufferGeometry();
bokGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(BOKN * 3), 3));
const bokeh = new THREE.Points(bokGeo, new THREE.PointsMaterial({ size: 1.1, map: DOT, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
bokeh.frustumCulled = false;
scene.add(bokeh);
const bokSeed = []; { const r = rng(57); for (let i = 0; i < BOKN; i++) bokSeed.push([r() * 26 - 13, r() * 9 + 0.5, -(r() * 12 + 7), r() * 6.28]); }
// paletas de fondo por escena: [cielo arriba, cielo abajo/niebla, bokeh]
const PALETA = {
  gancho: [0x5a1f7a, 0x170b2e, 0xff8fd0], capas: [0x4a1f8a, 0x160b30, 0xb98cff],
  salida: [0x0f6b62, 0x07201f, 0xfff04a], ligeras: [0x1b5f6e, 0x081a22, 0xfff07a],
  corazon: [0x7a1d63, 0x22081f, 0xff4f9a], fondo: [0x7a3d12, 0x241108, 0xffa23d],
  pesadas: [0x6b3a14, 0x1f1008, 0xffb060], ropa: [0x24307a, 0x0b0f2a, 0xffa23d],
  concentracion: [0x5a2a10, 0x180c06, 0xffc477], consejo: [0x1f5a6b, 0x071a20, 0xfff0a0],
  final: [0x7a1d63, 0x1c0a26, 0xff6fb0],
};

// ------------------------------------------------------------------ ingredientes estilizados
function petalRing(n, r, len, wid, color, tilt) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), std(color, { roughness: 0.55 }));
    p.scale.set(len, 0.05, wid);
    const a = i / n * Math.PI * 2;
    p.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    p.rotation.set(0, -a, tilt);
    g.add(p);
  }
  return g;
}
const ING = {
  limon: () => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 32, 24), std(0xf6d32b, { roughness: 0.6 })); m.scale.set(1.25, 1, 1); g.add(m);
    [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.18, 16), std(0xf6d32b)); c.rotation.z = -s * Math.PI / 2; c.position.x = s * 0.6; g.add(c); }); return g; },
  bergamota: () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), std(0xb5cf45, { roughness: 0.6 })));
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 8), std(0x2f8a3a)); l.scale.set(1, 0.15, 0.5); l.position.set(0.12, 0.42, 0); g.add(l); return g; },
  toronja: () => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), std(0xf28a5b, { roughness: 0.6 })); g.add(m);
    return g; },
  jazmin: () => { const g = petalRing(5, 0.32, 0.36, 0.17, 0xfff8ea, 0.15); const c = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), std(0xf2c94c)); g.add(c); g.rotation.x = 1.1; return g; },
  rosa: () => { const g = new THREE.Group(); [[7, 0.36, 0.3, 0.2, 0.5], [6, 0.22, 0.24, 0.17, 0.9], [5, 0.1, 0.18, 0.13, 1.3]].forEach(([n, r, l, w, tl], k) => {
      const ring = petalRing(n, r, l, w, 0xd8325f, tl); ring.position.y = k * 0.08; ring.rotation.y = k * 0.4; g.add(ring); }); g.rotation.x = 0.9; return g; },
  lavanda: () => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.4, 8), std(0x4f8a4a)); g.add(st);
    for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), std(0x8e6bd6, { roughness: 0.5 })); const a = i * 2.4; b.position.set(Math.cos(a) * 0.07, 0.2 + i * 0.033, Math.sin(a) * 0.07); g.add(b); }
    g.rotation.z = 0.35; return g; },
  vainilla: () => { const g = new THREE.Group(); [-0.08, 0.1].forEach((x, k) => { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 1.4, 6, 12), std(0x3a2214, { roughness: 0.7 })); p.position.x = x; p.rotation.z = (k ? -1 : 1) * 0.12 + Math.PI / 2; g.add(p); }); return g; },
  sandalo: () => { const g = new THREE.Group(); const log = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 1.1, 24), std(0x8a5530, { roughness: 0.8 })); log.rotation.z = Math.PI / 2; g.add(log);
    [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24), std(0xd2a06a)); e.position.x = s * 0.551; e.rotation.y = s * Math.PI / 2; g.add(e); }); return g; },
  ambar: () => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), new THREE.MeshPhysicalMaterial({ color: 0xffa21f, transmission: 0.6, thickness: 0.6, roughness: 0.08, ior: 1.5, emissive: 0x7a3a00, emissiveIntensity: 0.5 })); m.scale.set(1, 1.2, 0.9); g.add(m); return g; },
};
const ingSets = {
  salida: [['limon', V(-1.0, 3.75, 2.2)], ['bergamota', V(0, 4.15, 2.5)], ['toronja', V(1.0, 3.75, 2.2)]],
  corazon: [['jazmin', V(-1.05, 2.4, 2.6)], ['rosa', V(0, 2.8, 2.9)], ['lavanda', V(1.05, 2.3, 2.6)]],
  fondo: [['vainilla', V(-1.1, 1.15, 3.0)], ['sandalo', V(0, 1.55, 3.3)], ['ambar', V(1.1, 1.15, 3.0)]],
};
const ingMeshes = {};
for (const [k, list] of Object.entries(ingSets)) {
  ingMeshes[k] = list.map(([name, p]) => { const m = ING[name](); m.position.copy(PYR).add(p); m.userData.base = m.position.clone(); m.traverse(o => (o.castShadow = true)); scene.add(m); return m; });
}
const LAYER_Y = [0.475, 1.425, 2.375];   // centro de cada capa sin separación
function setIngredients(set, t, cues, T) {
  const li = { fondo: 0, corazon: 1, salida: 2 }[set];
  ingMeshes[set].forEach((m, i) => {
    const c = cues[i];
    const p = c === undefined ? 0 : prog(t, c - 0.05, c + 0.55);
    m.visible = p > 0;
    m.scale.setScalar(Math.max(0.001, spring(p)) * 0.95);
    // órbita: cada ingrediente entra por el frente y gira alrededor de su capa
    const a = Math.PI / 2 + (i - 1) * 0.75 + 0.45 * Math.max(0, t - (c ?? 0)) ;
    const R = 2.5 + 0.2 * li;
    m.position.set(PYR.x + Math.cos(a) * R, LAYER_Y[li] + 0.45 * li + 0.6 + 0.12 * Math.sin(T * 2 + i), PYR.z + Math.sin(a) * R + 0.4);
    m.rotation.y = T * 0.8 + i; m.rotation.x = 0.2 * Math.sin(T + i);
  });
}

// ------------------------------------------------------------------ moléculas
const MOL = { salida: { n: 46, r: 0.085, c: 0xfff07a }, corazon: { n: 30, r: 0.13, c: 0xff7eb6 }, fondo: { n: 18, r: 0.21, c: 0xc0712f } };
const MOLN = MOL.salida.n + MOL.corazon.n + MOL.fondo.n;
const mol = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.12 }), MOLN);
mol.castShadow = true; mol.frustumCulled = false;
scene.add(mol);
const molInfo = [];
{
  const r = rng(9); let i = 0;
  for (const [tipo, M] of Object.entries(MOL)) for (let k = 0; k < M.n; k++) {
    const rr = 2.6 * Math.sqrt(r()), a = r() * 6.283;
    molInfo.push({ tipo, r: M.r, x: Math.cos(a) * rr, z: Math.sin(a) * rr, d: r(), w: r() * 6.28 });
    mol.setColorAt(i++, new THREE.Color(M.c));
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = V(0, 0, 0);
// estado(tipo) -> { show, leave (seg. en que empieza a irse o null), spread, drop (seg. en que cae o null) }
function setMolecules(t, center, surfaceY, estado) {
  let n = 0;
  for (const m of molInfo) {
    const e = estado(m.tipo);
    if (!e || !e.show) continue;
    let y = (typeof surfaceY === 'function' ? surfaceY(m.x, m.z) : surfaceY) + m.r * 0.85, s = m.r, x = m.x, z = m.z;
    if (e.drop !== undefined && e.drop !== null) {     // cae y rebota
      const td = e.drop + m.d * 0.5, a = t - td;
      if (a < 0) continue;
      const fall = 3.5 * Math.max(0, 1 - a / 0.45) ** 2;
      const bounce = a > 0.45 ? 0.25 * Math.exp(-(a - 0.45) * 7) * Math.abs(Math.sin((a - 0.45) * 14)) : 0;
      y += fall + bounce;
    }
    if (e.leave !== undefined && e.leave !== null) {   // se evapora: sube, ondula y se encoge
      const tl = e.leave + m.d * (e.spread ?? 1.2), a = t - tl;
      if (a > 0) {
        const dur = e.dur ?? 1.6, p = a / dur;
        if (p >= 1) continue;
        y += 4.5 * p * p + 0.6 * p;
        x += 0.3 * Math.sin(a * 5 + m.w); z += 0.3 * Math.cos(a * 4 + m.w);
        s *= 1 - p * 0.9;
      }
    }
    y += 0.04 * Math.sin(t * 3 + m.w);
    _p.set(center.x + x, y, center.z + z);
    _m.compose(_p, _q.identity(), V(s, s, s));
    mol.setMatrixAt(n, _m);
    mol.setColorAt(n, new THREE.Color(MOL[m.tipo].c));
    n++;
  }
  mol.count = n;
  mol.instanceMatrix.needsUpdate = true;
  if (mol.instanceColor) mol.instanceColor.needsUpdate = true;
}

// ------------------------------------------------------------------ piel, reloj, tela
const skin = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.3, 0.4, 96), new THREE.MeshStandardMaterial({ color: 0xd99c7e, roughness: 0.55 }));
skin.position.set(SKIN.x, 0.2, SKIN.z); skin.receiveShadow = skin.castShadow = true;
scene.add(skin);
const skinRing = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.05, 12, 128), GOLD);
skinRing.rotation.x = Math.PI / 2; skinRing.position.set(SKIN.x, 0.4, SKIN.z);
scene.add(skinRing);
const clock = new THREE.Group();
{
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 12, 96), GOLD); clock.add(ring);
  for (let i = 0; i < 12; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.04), GOLD); const a = i / 12 * Math.PI * 2; tk.position.set(Math.sin(a) * 0.72, Math.cos(a) * 0.72, 0); tk.rotation.z = -a; clock.add(tk); }
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.88, 64), new THREE.MeshStandardMaterial({ color: 0x1a1230, transparent: true, opacity: 0.75 })); face.position.z = -0.02; clock.add(face);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 0.04), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6 }));
  hand.geometry.translate(0, 0.28, 0.03); clock.add(hand); clock.userData.hand = hand;
}
scene.add(clock);
const fabGeo = new THREE.PlaneGeometry(6.5, 5, 70, 54);
const fabH = (x, y) => 0.18 * Math.sin(x * 1.6 + y * 0.4) + 0.1 * Math.sin(y * 2.3 - x) + 0.05 * Math.sin(x * 5);
{ const p = fabGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, fabH(x, y)); } fabGeo.computeVertexNormals(); }
const fabric = new THREE.Mesh(fabGeo, new THREE.MeshStandardMaterial({ color: 0x2b3470, roughness: 0.95, side: THREE.DoubleSide }));
fabric.rotation.x = -Math.PI / 2; fabric.position.set(FAB.x, 0.45, FAB.z); fabric.receiveShadow = true;
fabric.material.shadowSide = THREE.FrontSide;
scene.add(fabric);

// ------------------------------------------------------------------ fila de concentraciones
function textSprite(lines, w = 512, h = 220) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#ffffff'; x.font = '700 60px Inter, Arial, sans-serif'; x.fillText(lines[0], w / 2, 70);
  x.fillStyle = '#d8ab55'; x.font = '600 52px Inter, Arial, sans-serif'; x.fillText(lines[1], w / 2, 160);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  s.scale.set(1.9, 1.9 * h / w, 1);
  return s;
}
const ROWDEF = [['Colonia', '2–5 %', 0.16, 0xffe9a8], ['Eau de Toilette', '5–15 %', 0.4, 0xffc477], ['Eau de Parfum', '15–20 %', 0.62, 0xff9a4d], ['Extracto', '20–30 %', 0.95, 0xe4682a]];
const rowBottles = ROWDEF.map(([a, b, lvl, col], i) => {
  const g = makeBottle(col, ['COLOGNE', 'TOILETTE', 'PARFUM', 'EXTRAIT'][i]);
  g.scale.setScalar(0.8);
  g.position.set(ROW.x + (i - 1.5) * 3.0, 0, ROW.z);
  g.userData.level = lvl;
  const lab = textSprite([a, b]); lab.position.set(ROW.x + (i - 1.5) * 3.0, 0.5, ROW.z + 1.7); lab.scale.multiplyScalar(0.85);
  g.userData.label = lab;
  scene.add(g, lab);
  return g;
});
const spot = new THREE.SpotLight(0xffe2b0, 0, 12, 0.35, 0.6, 1);
scene.add(spot, spot.target);

// ------------------------------------------------------------------ tira de prueba (consejo)
const blotter = new THREE.Group();
{
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.6, 0.02), std(0xfbf7ef, { roughness: 0.9 }));
  strip.position.y = 1.5; strip.castShadow = true;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.25, 4), std(0xfbf7ef, { roughness: 0.9 })); tip.rotation.z = Math.PI; tip.position.y = 0.08; tip.scale.z = 0.1;
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.12, 48), GOLD); stand.position.y = 0.06;
  const pin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.06), GOLD); pin.position.y = 0.18;
  blotter.add(strip, stand, pin);
}
blotter.position.copy(BLOT); blotter.rotation.y = 0.35;
scene.add(blotter);
const blotBottle = makeBottle();
blotBottle.position.set(BLOT.x + 2.4, 0, BLOT.z + 0.3); blotBottle.rotation.y = -0.4; blotBottle.scale.setScalar(0.85);
scene.add(blotBottle);

// ================================================================== PERSONAJES Y UTILERÍA (video "en cada piel")
const BU = V(0, 0, 40), PANS = V(40, 0, 0), DUO = V(-40, 0, 0), GYM = V(0, 0, -40), WIN = V(14, 0, -40), BAC = V(40, 0, 40), NOSE = V(-40, 0, 40);

function text3d(str, size, mat, depth = 0.2) {
  const g = new TextGeometry(str, { font, size, depth, curveSegments: 6, bevelEnabled: true, bevelThickness: depth * 0.25, bevelSize: size * 0.03, bevelSegments: 3 });
  g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.max.x + b.min.x) / 2, 0, -(b.max.z + b.min.z) / 2);
  const m = new THREE.Mesh(g, mat); m.castShadow = true; return m;
}
const BLACK = new THREE.MeshStandardMaterial({ color: 0x111018, roughness: 0.3 });
const WHITE = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });

// ------------------------------------------------------------------ personaje "blob" con ojos grandes
function makeBuddy(color) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 0.8, 10, 32), mat); torso.position.y = 1.12; torso.castShadow = true; body.add(torso);
  const eyes = [], pupils = [], brows = [];
  [-1, 1].forEach(s => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 16), WHITE); e.position.set(s * 0.27, 1.62, 0.6); e.scale.z = 0.6; body.add(e); eyes.push(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), BLACK); p.position.set(s * 0.27, 1.62, 0.72); body.add(p); pupils.push(p);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.05), BLACK); br.position.set(s * 0.27, 1.92, 0.62); body.add(br); brows.push(br);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), new THREE.MeshStandardMaterial({ color: 0xff7aa8, roughness: 0.6, transparent: true, opacity: 0.8 }));
    ch.position.set(s * 0.47, 1.4, 0.55); ch.scale.set(1, 0.6, 0.3); body.add(ch);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 24, Math.PI), BLACK); smile.rotation.z = Math.PI; smile.position.set(0, 1.4, 0.69); body.add(smile);
  const frown = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 24, Math.PI), BLACK); frown.position.set(0, 1.28, 0.69); body.add(frown);
  const oMouth = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), BLACK); oMouth.scale.set(1, 1.3, 0.5); oMouth.position.set(0, 1.32, 0.7); body.add(oMouth);
  const arms = [-1, 1].map(s => {
    const piv = new THREE.Group(); piv.position.set(s * 0.68, 1.25, 0); body.add(piv);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.4, 6, 12), mat); a.position.set(s * 0.12, -0.28, 0); a.castShadow = true; piv.add(a);
    piv.rotation.z = s * 0.35; return piv;
  });
  const hand = new THREE.Group(); hand.position.set(0.18, -0.55, 0.1); arms[1].add(hand);
  const nose = new THREE.Group();
  { const tipN = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.35, clearcoat: 1 }));
    tipN.scale.set(1.15, 0.9, 1.0); nose.add(tipN);
    [-1, 1].forEach(s2 => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), BLACK); n.position.set(s2 * 0.07, -0.08, 0.12); n.scale.set(1.2, 0.6, 0.6); nose.add(n); }); }
  nose.position.set(0, 1.48, 0.76); nose.visible = false; body.add(nose);
  g.userData = { body, eyes, pupils, brows, smile, frown, oMouth, arms, hand, mat, nose };
  return g;
}
// o: { hop, squash, mood: 'smile'|'frown'|'o', look:[x,y], eye, blink, armR, armL, brow, shake, rotY }
function setBuddy(b, o = {}) {
  const u = b.userData, sq = o.squash ?? 0;
  b.visible = true;
  u.body.position.set(o.shake ? Math.sin(o.shake * 60) * 0.04 : 0, o.hop ?? 0, 0);
  u.body.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
  b.rotation.y = o.rotY ?? 0;
  const look = o.look ?? [0, 0], eye = o.eye ?? 1, blink = o.blink ?? 1;
  u.eyes.forEach((e, i) => { e.scale.set(eye, eye * blink, 0.6 * eye); });
  u.pupils.forEach((p, i) => { p.position.x = (i ? 0.27 : -0.27) + look[0] * 0.08; p.position.y = 1.62 + look[1] * 0.08; p.scale.setScalar(eye > 1.2 ? 1.25 : 1); p.visible = blink > 0.3; });
  const m = o.mood ?? 'smile';
  u.smile.visible = m === 'smile'; u.frown.visible = m === 'frown'; u.oMouth.visible = m === 'o';
  u.oMouth.scale.set(1, 1.3, 0.5).multiplyScalar(m === 'o' ? (o.mouthOpen ?? 1) : 1);
  const br = o.brow ?? 0; u.brows.forEach((x, i) => { x.rotation.z = (i ? -1 : 1) * br * 0.5; x.position.y = 1.92 + Math.abs(br) * 0.04; });
  u.arms[0].rotation.z = -0.35 - (o.armL ?? 0); u.arms[1].rotation.z = 0.35 + (o.armR ?? 0);
}
const you = makeBuddy(0x4f8dff);      // "tú"
const pal = makeBuddy(0xff6fb0);      // "tu amigo/a"
scene.add(you, pal);
const youBottle = makeBottle(0xff9ad0); youBottle.scale.setScalar(0.22); youBottle.rotation.z = -0.3; you.userData.hand.add(youBottle);
const palBottle = makeBottle(0xff9ad0); palBottle.scale.setScalar(0.22); palBottle.rotation.z = -0.3; pal.userData.hand.add(palBottle);

// corazones
const heartShape = new THREE.Shape();
heartShape.moveTo(0, 0.25); heartShape.bezierCurveTo(0, 0.3, -0.05, 0.4, -0.2, 0.4); heartShape.bezierCurveTo(-0.45, 0.4, -0.45, 0.12, -0.45, 0.12);
heartShape.bezierCurveTo(-0.45, -0.05, -0.3, -0.2, 0, -0.4); heartShape.bezierCurveTo(0.3, -0.2, 0.45, -0.05, 0.45, 0.12);
heartShape.bezierCurveTo(0.45, 0.12, 0.45, 0.4, 0.2, 0.4); heartShape.bezierCurveTo(0.08, 0.4, 0, 0.3, 0, 0.25);
const heartGeo = new THREE.ExtrudeGeometry(heartShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }); heartGeo.center();
const heartMat = new THREE.MeshStandardMaterial({ color: 0xff2d6f, roughness: 0.3, emissive: 0xff2d6f, emissiveIntensity: 0.35 });
const hearts = Array.from({ length: 6 }, () => { const h = new THREE.Mesh(heartGeo, heartMat); scene.add(h); return h; });
// center: punto de origen; t0: arranque; dur: vida
function setHearts(t, center, t0, n = 6, spread = 1.0) {
  hearts.forEach((h, i) => {
    const a = t - t0 - i * 0.12;
    if (i >= n || a < 0 || a > 2.2) { h.visible = false; return; }
    h.visible = true;
    const s = 0.55 * spring(a / 0.4) * (1 - clamp((a - 1.7) / 0.5));
    h.scale.setScalar(Math.max(0.001, s));
    h.position.set(center.x + Math.sin(i * 2.1) * spread * (0.5 + a * 0.3), center.y + a * 0.9, center.z + 0.2 + Math.cos(i * 1.7) * 0.3);
    h.rotation.set(0, Math.sin(a * 3 + i) * 0.5, Math.sin(a * 2 + i) * 0.2);
  });
}
// nube verde de "mal olor"
const stink = new THREE.Group();
{ const r = rng(13); for (let i = 0; i < 11; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35 + r() * 0.3, 20, 14), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x9ad04a : 0x7bbf3a, roughness: 0.8, emissive: 0x3a6a10, emissiveIntensity: 0.4, transparent: true, opacity: 0.88 })); m.userData.p = V(r() * 2 - 1, r() * 1.2, r() * 1 - 0.5); m.userData.ph = r() * 6.28; stink.add(m); } }
scene.add(stink);
function setStink(t, center, t0, size = 1) {
  const a = t - t0; stink.visible = a > 0;
  if (!stink.visible) return;
  stink.position.copy(center);
  stink.children.forEach((m, i) => {
    const s = spring(clamp((a - i * 0.03) / 0.5)) * size * (1 + 0.08 * Math.sin(t * 4 + m.userData.ph));
    m.scale.setScalar(Math.max(0.001, s));
    m.position.copy(m.userData.p).multiplyScalar(size * (1 + 0.3 * clamp(a / 2)));
    m.position.y += 0.15 * Math.sin(t * 2 + m.userData.ph);
  });
}
// botella de jarabe para la tos
function labelTex(text, bg, fg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, 512, 256); x.fillStyle = fg; x.font = '900 92px Inter, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 128);
  return new THREE.CanvasTexture(c);
}
const syrup = new THREE.Group();
{
  const prof = [[0, 0], [0.5, 0], [0.52, 0.05], [0.52, 1.2], [0.42, 1.45], [0.22, 1.6], [0.2, 1.8], [0, 1.8]].map(([r, y]) => new THREE.Vector2(r, y));
  const b = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), new THREE.MeshPhysicalMaterial({ color: 0x6b2c0a, roughness: 0.15, clearcoat: 1, transmission: 0.25, thickness: 0.4 }));
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.6, 48, 1, true), new THREE.MeshStandardMaterial({ map: labelTex('JARABE', '#ffffff', '#e0262e'), roughness: 0.6 }));
  lab.position.y = 0.65; lab.rotation.y = -Math.PI / 2;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.3, 32), new THREE.MeshStandardMaterial({ color: 0xe8262e, roughness: 0.4 })); cap.position.y = 1.9;
  syrup.add(b, lab, cap); syrup.traverse(o => (o.castShadow = true));
}
scene.add(syrup);

// ------------------------------------------------------------------ "química": matraz burbujeante
const flask = new THREE.Group();
{
  const prof = [[0, 0], [0.75, 0], [0.8, 0.08], [0.3, 1.1], [0.22, 1.5], [0.26, 1.55], [0, 1.55]].map(([r, y]) => new THREE.Vector2(r, y));
  flask.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 48), glassMat()));
  const liq = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.04], [0.68, 0.04], [0.5, 0.55], [0, 0.55]].map(([r, y]) => new THREE.Vector2(r, y)), 48), new THREE.MeshStandardMaterial({ color: 0x3affc8, emissive: 0x1aa080, emissiveIntensity: 0.6, roughness: 0.2 }));
  flask.add(liq); flask.userData.liq = liq;
}
scene.add(flask);
const bubbles = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 + (i % 3) * 0.03, 12, 8), new THREE.MeshPhysicalMaterial({ color: 0xbffff0, transmission: 0.6, roughness: 0.05, emissive: 0x3affc8, emissiveIntensity: 0.3 })); scene.add(m); return m; });

// ------------------------------------------------------------------ sartenes ("tu piel es la cocina")
function makePan(skinColor) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.1, 0.3, 64), new THREE.MeshStandardMaterial({ color: 0x24242c, metalness: 0.7, roughness: 0.35 })); base.position.y = 0.15; g.add(base);
  const rimP = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 10, 96), new THREE.MeshStandardMaterial({ color: 0x3a3a46, metalness: 0.8, roughness: 0.3 })); rimP.rotation.x = Math.PI / 2; rimP.position.y = 0.3; g.add(rimP);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.22), new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.6 })); handle.position.set(1.9, 0.28, 0); g.add(handle);
  const skinIn = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.14, 0.04, 64), new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.55 })); skinIn.position.y = 0.3; g.add(skinIn);
  g.traverse(o => { o.castShadow = o.receiveShadow = true; });
  return g;
}
const pans = [makePan(0xf0c09c), makePan(0x9a5e3e)];
pans.forEach((p, i) => { p.position.copy(PANS).add(V(0, 0, 0)); p.position.y = i ? 0 : 2.6; p.rotation.y = i ? Math.PI : 0; scene.add(p); });
pans[0].position.set(PANS.x - 0.4, 2.7, PANS.z); pans[1].position.set(PANS.x + 0.4, 0, PANS.z + 0.6);
const drops = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xff9ad0, transmission: 0.5, roughness: 0.05, emissive: 0xff6fb0, emissiveIntensity: 0.4 })); m.scale.y = 1.3; scene.add(m); return m; });
const puffs = [0, 1].map(k => { const g = new THREE.Group(); const col = k ? 0xffd23a : 0xff6fd8; for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5, roughness: 0.6, transparent: true, opacity: 0.85 })); g.add(m); } scene.add(g); return g; });
function setPuff(g, t, t0, center) {
  const a = t - t0; g.visible = a > 0; if (!g.visible) return;
  g.position.copy(center);
  g.children.forEach((m, i) => { const ang = i / 7 * 6.283 + a; const r = 0.3 + a * 0.5; m.position.set(Math.cos(ang) * r, 0.3 + a * 0.55 + (i % 3) * 0.15, Math.sin(ang) * r); m.scale.setScalar(Math.max(0.001, spring(a / 0.4) * (1 - clamp((a - 1.4) / 0.8)))); });
}

// ------------------------------------------------------------------ piel grasosa vs. seca
const duoSkins = [
  new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.35, 80), new THREE.MeshPhysicalMaterial({ color: 0xe0a07c, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 })),
  new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.35, 80), new THREE.MeshStandardMaterial({ color: 0xe9c3a6, roughness: 0.98 })),
];
duoSkins.forEach((m, i) => { m.position.set(DUO.x + (i ? 1.6 : -1.6), 0.18, DUO.z); m.castShadow = m.receiveShadow = true; scene.add(m); });
const oilDrops = []; { const r = rng(17); for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.06 + r() * 0.06, 16, 10), new THREE.MeshPhysicalMaterial({ color: 0xfff2c8, transmission: 0.8, roughness: 0.02, thickness: 0.2 })); const a = r() * 6.28, rr = r() * 1.1; d.position.set(DUO.x - 1.6 + Math.cos(a) * rr, 0.37, DUO.z + Math.sin(a) * rr); d.scale.y = 0.5; scene.add(d); oilDrops.push(d); } }
const cracks = []; { const r = rng(19); for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.5 + r() * 0.5, 0.01, 0.025), new THREE.MeshStandardMaterial({ color: 0xa47a5c, roughness: 1 })); const a = r() * 6.28, rr = r() * 1.0; c.position.set(DUO.x + 1.6 + Math.cos(a) * rr, 0.36, DUO.z + Math.sin(a) * rr); c.rotation.y = r() * 3.14; scene.add(c); cracks.push(c); } }
// carita triste en la piel seca ("te deja plantado")
const dryFace = new THREE.Group();
{ [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 10), BLACK); e.position.set(s * 0.35, 0, -0.2); e.scale.y = 0.5; dryFace.add(e); });
  const fr = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 24, Math.PI), BLACK); fr.rotation.x = -Math.PI / 2; fr.position.set(0, 0, 0.35); dryFace.add(fr);
  const tear = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0x6fc8ff, emissive: 0x2a8aff, emissiveIntensity: 0.4 })); tear.position.set(0.38, 0.02, 0.0); tear.scale.set(1, 0.5, 1.4); dryFace.add(tear); }
dryFace.position.set(DUO.x + 1.6, 0.37, DUO.z); scene.add(dryFace);
const molB = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: 0xff7eb6, roughness: 0.25, emissive: 0xff4f9a, emissiveIntensity: 0.25 }), 60);
molB.castShadow = true; molB.frustumCulled = false; scene.add(molB);
const molBSeed = []; { const r = rng(23); for (let i = 0; i < 60; i++) molBSeed.push([r() * 6.28, Math.sqrt(r()) * 1.15, r(), r() * 6.28]); }

// ------------------------------------------------------------------ gym y frío
const thermo = new THREE.Group();
{ const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.4, 24), glassMat()); tube.position.y = 1.5; thermo.add(tube);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), new THREE.MeshStandardMaterial({ color: 0xff2a3a, emissive: 0xff2a3a, emissiveIntensity: 0.5 })); bulb.position.y = 0.3; thermo.add(bulb);
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 16), bulb.material); fill.geometry.translate(0, 0.5, 0); fill.position.y = 0.35; thermo.add(fill); thermo.userData.fill = fill; thermo.userData.bulb = bulb; }
scene.add(thermo);
const dumbbell = new THREE.Group();
{ const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 12), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.2 })); bar.rotation.z = Math.PI / 2; dumbbell.add(bar);
  [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 24), new THREE.MeshStandardMaterial({ color: 0x222228, metalness: 0.5, roughness: 0.4 })); w.rotation.z = Math.PI / 2; w.position.x = s * 0.4; dumbbell.add(w); }); }
const headband = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.07, 10, 48), new THREE.MeshStandardMaterial({ color: 0xff3a3a, roughness: 0.6 })); headband.rotation.x = Math.PI / 2; headband.position.y = 1.88;
const scarf = new THREE.Group();
{ const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.13, 12, 48), new THREE.MeshStandardMaterial({ color: 0xff4f6a, roughness: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 1.15; scarf.add(ring);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.55, 0.1), ring.material); tail.position.set(0.3, 0.85, 0.62); tail.rotation.z = 0.15; scarf.add(tail);
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3ad0ff, roughness: 0.8 })); hat.position.y = 1.95; scarf.add(hat);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); pom.position.y = 2.6; scarf.add(pom); }
const sweat = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0x7fd4ff, emissive: 0x2a8aff, emissiveIntensity: 0.4 })); m.scale.y = 1.4; scene.add(m); return m; });
// ondas de aroma (anillos que se expanden)
const waves = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 8, 96), new THREE.MeshBasicMaterial({ color: 0xff6fd8, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(m); return m; });
function setWaves(t, center, speed, maxR, color, strength) {
  waves.forEach((m, i) => {
    const ph = ((t * speed + i / waves.length) % 1);
    m.visible = strength > 0.01; m.position.copy(center); m.rotation.set(Math.PI / 2 + 0.25 * Math.sin(i), 0, 0);
    m.scale.setScalar(0.6 + ph * maxR); m.material.color.set(color); m.material.opacity = strength * (1 - ph);
  });
}
const SNOWN = 260, snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(SNOWN * 3), 3));
const snowPts = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, map: DOT, transparent: true, depthWrite: false }));
snowPts.frustumCulled = false; scene.add(snowPts);
const snowSeed = []; { const r = rng(41); for (let i = 0; i < SNOWN; i++) snowSeed.push([r() * 10 - 5, r() * 7, r() * 8 - 5, r() * 6.28]); }

// ------------------------------------------------------------------ bacterias simpáticas
const bacSurf = new THREE.Mesh((() => { const g = new THREE.PlaneGeometry(14, 14, 90, 90); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.12 * Math.sin(x * 2.1) * Math.cos(y * 1.7) + 0.06 * Math.sin(x * 5 + y * 3)); } g.computeVertexNormals(); return g; })(),
  new THREE.MeshStandardMaterial({ color: 0xe8a58a, roughness: 0.7 }));
bacSurf.rotation.x = -Math.PI / 2; bacSurf.position.set(BAC.x, 0.2, BAC.z); bacSurf.receiveShadow = true; scene.add(bacSurf);
const bugs = [];
{ const cols = [0x3ad0a0, 0x9ad04a, 0xb06bff, 0x3aa0ff, 0xffb03a, 0x3ad0a0, 0xb06bff];
  cols.forEach((c, i) => {
    const g = new THREE.Group();
    const bod = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.5, 8, 20), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1, transmission: 0.15 }));
    bod.rotation.z = Math.PI / 2; g.add(bod);
    [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), WHITE); e.position.set(0.25 + s * 0.0, 0.12, s * 0.14); g.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), BLACK); p.position.set(0.32, 0.12, s * 0.14); g.add(p); });
    for (let k = 0; k < 6; k++) { const cil = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 6), bod.material); cil.position.set(-0.3 + k * 0.12, -0.3, 0); g.add(cil); }
    g.traverse(o => (o.castShadow = true));
    scene.add(g); bugs.push(g);
  }); }

// ------------------------------------------------------------------ la gran nariz
const noseSet = new THREE.Group(); noseSet.position.copy(NOSE); scene.add(noseSet);
{ const skinM = new THREE.MeshPhysicalMaterial({ color: 0xf0b08c, roughness: 0.45, clearcoat: 0.6 });
  const bridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.6, 12, 32), skinM); bridge.position.set(0, 3.1, 0); bridge.rotation.x = 0.35; noseSet.add(bridge);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.85, 40, 28), skinM); tip.position.set(0, 2.1, 0.55); noseSet.add(tip);
  [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 20), skinM); w.position.set(s * 0.75, 1.85, 0.25); noseSet.add(w);
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshStandardMaterial({ color: 0x3a1410, roughness: 0.9 })); n.position.set(s * 0.42, 1.55, 0.75); n.scale.set(1.2, 0.6, 0.8); noseSet.add(n); });
  noseSet.traverse(o => (o.castShadow = true)); }
const scentShapes = [
  new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshStandardMaterial({ color: 0xfff04a, emissive: 0xffd000, emissiveIntensity: 0.4, roughness: 0.3 })),
  new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: 0xff6fb0, emissive: 0xff3d8b, emissiveIntensity: 0.4, roughness: 0.3 })),
  new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), new THREE.MeshStandardMaterial({ color: 0xb06bff, emissive: 0x7a3aff, emissiveIntensity: 0.5, roughness: 0.3 })),
];
scentShapes.forEach(m => { m.castShadow = true; scene.add(m); });
const qMark = text3d('?', 0.9, new THREE.MeshStandardMaterial({ color: 0xffd27a, metalness: 0.8, roughness: 0.25, emissive: 0xffa53a, emissiveIntensity: 0.4 }));
scene.add(qMark);

// ------------------------------------------------------------------ medidor "cuánto te hueles"
const meter = new THREE.Group();
{ const frameM = new THREE.Mesh(new RoundedBoxGeometry(0.5, 2.6, 0.5, 4, 0.08), glassMat()); frameM.position.y = 1.3; meter.add(frameM);
  const fill = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1, 0.36), new THREE.MeshStandardMaterial({ color: 0x5aff8a, emissive: 0x2acf5a, emissiveIntensity: 0.5 })); fill.geometry.translate(0, 0.5, 0); fill.position.y = 0.08; meter.add(fill); meter.userData.fill = fill;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), new THREE.MeshStandardMaterial({ color: 0xf0b08c, roughness: 0.5 })); nose.position.y = 2.85; meter.add(nose); }
scene.add(meter);
const zzz = text3d('z z z', 0.32, new THREE.MeshStandardMaterial({ color: 0xbfd8ff, emissive: 0x6fa0ff, emissiveIntensity: 0.5 }), 0.06); scene.add(zzz);

// ------------------------------------------------------------------ palomita final del consejo
const checkShape = new THREE.Shape(); checkShape.moveTo(-0.6, 0.05); checkShape.lineTo(-0.2, -0.35); checkShape.lineTo(0.65, 0.5); checkShape.lineTo(0.5, 0.65); checkShape.lineTo(-0.2, -0.05); checkShape.lineTo(-0.45, 0.2); checkShape.lineTo(-0.6, 0.05);
const check = new THREE.Mesh(new THREE.ExtrudeGeometry(checkShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3 }), new THREE.MeshStandardMaterial({ color: 0x3aff7a, emissive: 0x1acf4a, emissiveIntensity: 0.5, roughness: 0.3 }));
check.geometry.center(); check.castShadow = true; scene.add(check);

// ================================================================== BAÑO vs. CAJÓN
const BATH = V(0, 0, 170), ROOM = V(40, 0, 170), ZOOM = V(-130, 0, 0), DUO2 = V(0, 0, 210);

function tileTex(c1, c2, n = 8) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = c2; x.fillRect(0, 0, 256, 256); const s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = c1; x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// los dos frascos (idénticos al inicio)
const bathBottle = makeBottle(0xffc46b, 'PARFUM'), roomBottle = makeBottle(0xffc46b, 'PARFUM');
scene.add(bathBottle, roomBottle);
const GOODC = new THREE.Color(0xffc46b), BADC = new THREE.Color(0x7a4a14);

// ------------------------------------------------------------------ baño (piso grueso para que no parpadee con el suelo)
let EXPO = 1.1;
const bath = new THREE.Group();
{ const wall = new THREE.Mesh(new THREE.BoxGeometry(10, 7.5, 0.2), new THREE.MeshStandardMaterial({ map: (() => { const t = tileTex('#9fcfdc', '#6fa2b4'); t.repeat.set(3.4, 2.6); return t; })(), roughness: 0.25, metalness: 0.05 }));
  wall.position.set(0, 3.7, -2.1); bath.add(wall);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 12), new THREE.MeshStandardMaterial({ map: (() => { const t = tileTex('#a9b3bc', '#7d8792', 6); t.repeat.set(5, 4); return t; })(), roughness: 0.3, metalness: 0.1 }));
  fl.position.set(0, 0.06, 3.9); fl.receiveShadow = true; bath.add(fl);
  const white = new THREE.MeshStandardMaterial({ color: 0xf6f6f2, roughness: 0.25 });
  const shelf = new THREE.Mesh(new RoundedBoxGeometry(2.8, 0.12, 0.8, 4, 0.04), white); shelf.position.set(0.2, 1.2, -1.6); bath.add(shelf);
  [-1.0, 1.4].forEach(x => { const br = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.5), GOLD); br.position.set(x, 1.0, -1.75); bath.add(br); });
  // regadera con mampara de vidrio
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.95, roughness: 0.15 });
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.15, 32), chrome); head.position.set(-3.0, 5.0, -1.3); head.rotation.x = 0.3; bath.add(head);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 12), chrome); pipe.position.set(-3.0, 5.5, -1.8); pipe.rotation.x = 1.0; bath.add(pipe);
  const tub = new THREE.Mesh(new RoundedBoxGeometry(3.0, 1.0, 1.7, 6, 0.3), white); tub.position.set(-3.4, 0.62, -1.0); bath.add(tub);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.6, 1.7), new THREE.MeshPhysicalMaterial({ color: 0xe6f6ff, transmission: 0.9, roughness: 0.05, thickness: 0.05 })); panel.position.set(-1.85, 2.9, -1.0); bath.add(panel);
  const panelEdge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.6, 0.06), chrome); panelEdge.position.set(-1.85, 2.9, -0.15); bath.add(panelEdge);
  // ventana con marco
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: 0xfff1b8 })); win.position.set(2.9, 4.3, -1.99); bath.add(win);
  [[2.9, 5.03, 1.75, 0.08], [2.9, 3.57, 1.75, 0.08], [2.07, 4.3, 0.08, 1.5], [3.73, 4.3, 0.08, 1.5], [2.9, 4.3, 0.06, 1.4]].forEach(([x, y, w, h]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), white); f.position.set(x, y, -1.95); bath.add(f); });
  // espejo redondeado con marco dorado
  const mirror = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.9, 0.05, 4, 0.25), new THREE.MeshStandardMaterial({ color: 0xbcd8ec, metalness: 0.9, roughness: 0.08 })); mirror.position.set(0.2, 2.55, -1.97); bath.add(mirror);
  const mframe = new THREE.Mesh(new RoundedBoxGeometry(1.85, 2.05, 0.04, 4, 0.3), GOLD); mframe.position.set(0.2, 2.55, -2.0); bath.add(mframe);
  // toallero con toalla
  const rack = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 12), GOLD); rack.rotation.z = Math.PI / 2; rack.position.set(2.7, 2.35, -1.85); bath.add(rack);
  const towel = new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.3, 0.12, 4, 0.05), new THREE.MeshStandardMaterial({ color: 0xff9ab8, roughness: 0.95 })); towel.position.set(2.7, 1.75, -1.8); bath.add(towel);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.1, 0.13), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); stripe.position.set(2.7, 1.3, -1.8); bath.add(stripe);
  // tapete, maceta y cosas en la repisa
  const mat = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.06, 1.3, 4, 0.03), new THREE.MeshStandardMaterial({ color: 0x6fc0b0, roughness: 1 })); mat.position.set(-0.6, 0.15, 0.9); bath.add(mat);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.6, 24), new THREE.MeshStandardMaterial({ color: 0xe0a070, roughness: 0.7 })); pot.position.set(3.4, 0.42, -0.9); bath.add(pot);
  for (let i = 0; i < 7; i++) { const lf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.1, 8), new THREE.MeshStandardMaterial({ color: 0x3aa05a, roughness: 0.6 })); const a = i / 7 * 6.28; lf.position.set(3.4 + Math.cos(a) * 0.15, 1.15, -0.9 + Math.sin(a) * 0.15); lf.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); bath.add(lf); }
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.38, 20), new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.3 })); cup.position.set(-0.9, 1.45, -1.6); bath.add(cup);
  [[0xff6a8a, -0.05], [0x6ad0ff, 0.06]].forEach(([c, x]) => { const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 8), new THREE.MeshStandardMaterial({ color: c })); tb.position.set(-0.9 + x, 1.7, -1.6); tb.rotation.z = x * 3; bath.add(tb); });
  const soap = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.16, 0.26, 4, 0.07), new THREE.MeshStandardMaterial({ color: 0xffd0e0, roughness: 0.4 })); soap.position.set(1.1, 1.34, -1.55); bath.add(soap);
  bath.traverse(o => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = o !== fl && o !== wall; } }); }
bath.position.copy(BATH); scene.add(bath);
// sol que entra por la ventana: luz real, no un cono
const sun = new THREE.SpotLight(0xffe2a0, 0, 14, 0.5, 0.7, 1);
sun.position.copy(BATH).add(V(3.6, 5.0, 0.5)); sun.target.position.copy(BATH).add(V(0.2, 1.2, -1.4)); sun.castShadow = true; sun.shadow.mapSize.set(512, 512);
scene.add(sun, sun.target);
const sunbeam = new THREE.Group(); scene.add(sunbeam);   // (se mantiene por compatibilidad; ya no se dibuja)
const water = Array.from({ length: 22 }, () => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.14, 4, 8), new THREE.MeshStandardMaterial({ color: 0xbfe8ff, emissive: 0x3a9aff, emissiveIntensity: 0.35, roughness: 0.1 })); scene.add(m); return m; });
// vapor suave (sprites difuminados en lugar de esferas)
const steamB = Array.from({ length: 22 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false })); scene.add(m); return m; });
function setSteam(T, amount) {
  steamB.forEach((m, i) => { const a = (T * 0.18 + i / 22) % 1; m.visible = amount > 0.01;
    m.position.copy(BATH).add(V(-3.2 + Math.sin(i * 2.3 + T * 0.3) * 1.0 + a * 3.2, 1.2 + a * 4.2, -0.9 + Math.cos(i * 1.3) * 0.8)); m.scale.setScalar(1.4 + a * 3.0); m.material.opacity = 0.32 * amount * Math.sin(a * Math.PI); });
  water.forEach((m, i) => { const a = (T * 2.2 + i / 22) % 1; m.visible = amount > 0.01; m.position.copy(BATH).add(V(-3.0 + Math.sin(i * 1.7) * 0.35, 4.8 - a * 3.9, -1.2 + Math.cos(i * 2.1) * 0.3)); });
}

// ------------------------------------------------------------------ recámara con cajonera
const room = new THREE.Group();
{ const wall = new THREE.Mesh(new THREE.BoxGeometry(10, 7.5, 0.2), new THREE.MeshStandardMaterial({ color: 0x4a3458, roughness: 0.9 })); wall.position.set(0, 3.7, -2.1); room.add(wall);
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.04, 48), new THREE.MeshStandardMaterial({ color: 0xc86a8a, roughness: 1 })); rug.position.set(1.4, 0.14, 0.8); room.add(rug);
  const frameP = new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.0, 0.06, 4, 0.04), GOLD); frameP.position.set(-2.4, 3.6, -1.98); room.add(frameP);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ color: 0x6fa8d8 })); pic.position.set(-2.4, 3.6, -1.94); room.add(pic);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.5 })); fl.position.set(0, 0.06, 3.9); fl.receiveShadow = true; room.add(fl);
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.5 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(3.0, 2.2, 1.4, 4, 0.06), wood); body.position.set(0, 1.1, -1.2); room.add(body);
  [0.55, 1.65].forEach(y => { const k = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), GOLD); k.position.set(0, y, -0.48); room.add(k); });
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 0.5, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xffe0b0, emissive: 0xffc070, emissiveIntensity: 0.8, side: THREE.DoubleSide })); lamp.position.set(1.0, 2.78, -1.2); room.add(lamp);
  const lpole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.36, 10), GOLD); lpole.position.set(1.0, 2.4, -1.2); room.add(lpole);
  const lbase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.1, 24), GOLD); lbase.position.set(1.0, 2.25, -1.2); room.add(lbase);
  const bulbL = new THREE.PointLight(0xffc070, 3, 6, 1.5); bulbL.position.set(1.0, 2.7, -1.0); room.add(bulbL);
  room.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); }
room.position.copy(ROOM); scene.add(room);
const drawer = new THREE.Group();
{ const wood = new THREE.MeshStandardMaterial({ color: 0x9a6a40, roughness: 0.5 });
  const front = new THREE.Mesh(new RoundedBoxGeometry(2.7, 0.9, 0.1, 4, 0.04), wood); front.position.z = 0.65; drawer.add(front);
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 1.3), wood); bottom.position.y = -0.4; drawer.add(bottom);
  [-1.3, 1.3].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 1.3), wood); s.position.set(x, 0, 0); drawer.add(s); });
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), GOLD); knob.position.set(0, 0, 0.74); drawer.add(knob); }
scene.add(drawer);
const pbox = new THREE.Group();
{ const b = new THREE.Mesh(new RoundedBoxGeometry(0.9, 1.1, 0.7, 4, 0.04), new THREE.MeshStandardMaterial({ color: 0x15121c, roughness: 0.4 })); b.position.y = 0.55; pbox.add(b);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.72), GOLD); band.position.y = 0.75; pbox.add(band); }
scene.add(pbox);

// ------------------------------------------------------------------ villanos: Calor, Humedad y Luz (personajes propios)
const villains = [makeBuddy(0xff4a3a), makeBuddy(0x3a9aff), makeBuddy(0xffd23a)];
{ const flame = new THREE.Group(); [[0.35, 0.9, 0xff8a2a], [0.22, 0.6, 0xffd23a]].forEach(([r, h, c]) => { const f = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9 })); f.position.y = 2.15 + h / 2 - 0.1; flame.add(f); }); villains[0].userData.body.add(flame); villains[0].userData.acc = flame;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 24), villains[1].userData.mat); tip.position.y = 2.05; villains[1].userData.body.add(tip);
  const rays = new THREE.Group(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0xffe36a, emissive: 0xffc020, emissiveIntensity: 0.7 })); c.position.set(Math.cos(a) * 0.95, 1.35 + Math.sin(a) * 0.95, -0.1); c.rotation.z = a - Math.PI / 2; rays.add(c); } villains[2].userData.body.add(rays); villains[2].userData.acc = rays; }
villains.forEach(v => scene.add(v));
// botella de vinagre (para el chiste)
const vinegar = new THREE.Group();
{ const prof = [[0, 0], [0.42, 0], [0.44, 0.05], [0.44, 1.4], [0.3, 1.75], [0.14, 1.95], [0.13, 2.3], [0, 2.3]].map(([r, y]) => new THREE.Vector2(r, y));
  vinegar.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), new THREE.MeshPhysicalMaterial({ color: 0xc8a050, transmission: 0.35, roughness: 0.15, thickness: 0.4 })));
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.6, 40, 1, true), new THREE.MeshStandardMaterial({ map: labelTex('VINAGRE', '#fff6e0', '#7a3a10'), roughness: 0.6 })); lab.position.y = 0.75; lab.rotation.y = -Math.PI / 2; vinegar.add(lab);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 24), new THREE.MeshStandardMaterial({ color: 0x2a6a2a })); cap.position.y = 2.38; vinegar.add(cap); }
scene.add(vinegar);
// zoom: gota gigante con moléculas dentro
const bigDrop = new THREE.Mesh(new THREE.SphereGeometry(2.0, 48, 32), glassMat()); bigDrop.position.copy(ZOOM).add(V(0, 2.3, 0)); scene.add(bigDrop);
const zMol = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 0.25, emissive: 0xffffff, emissiveIntensity: 0.15 }), 40);
zMol.frustumCulled = false; scene.add(zMol);
const zSeed = []; { const r = rng(131); for (let i = 0; i < 40; i++) zSeed.push([r() * 6.28, r() * 3.14, 0.5 + r() * 1.1, i < 18 ? 0 : i < 30 ? 1 : 2, r()]); }
const ZCOL = [new THREE.Color(0xfff04a), new THREE.Color(0xff6fb0), new THREE.Color(0xe08a2a)];

// ================================================================== COCINA Y REFRI
const KIT = V(0, 0, 250), DRW = V(40, 0, 250);
const SHELF_Y = [0.9, 2.0, 3.1];

// ------------------------------------------------------------------ el perfume con carita (personaje propio)
const perfu = makeBottle(0xffc46b, 'PARFUM');
const face = new THREE.Group();
{ const eyes = [], pupils = [], brows = [];
  [-1, 1].forEach(s => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), WHITE); e.position.set(s * 0.26, 1.28, 0.5); e.scale.z = 0.5; face.add(e); eyes.push(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), BLACK); p.position.set(s * 0.26, 1.28, 0.58); face.add(p); pupils.push(p);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.04, 0.04), BLACK); b.position.set(s * 0.26, 1.5, 0.52); face.add(b); brows.push(b);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 20, Math.PI), BLACK); smile.rotation.z = Math.PI; smile.position.set(0, 1.08, 0.52); face.add(smile);
  const frown = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.028, 8, 20, Math.PI), BLACK); frown.position.set(0, 0.99, 0.52); face.add(frown);
  const oM = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), BLACK); oM.scale.set(1, 1.3, 0.5); oM.position.set(0, 1.02, 0.52); face.add(oM);
  face.userData = { eyes, pupils, brows, smile, frown, oM }; }
perfu.add(face);
const perfuScarf = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 10, 32), new THREE.MeshStandardMaterial({ color: 0xff4f6a, roughness: 0.8 })); perfuScarf.rotation.x = Math.PI / 2; perfuScarf.position.y = 2.12; perfu.add(perfuScarf);
scene.add(perfu);
function setFace(o = {}) {
  const u = face.userData, m = o.mood ?? 'smile', eye = o.eye ?? 1, look = o.look ?? [0, 0], blink = o.blink ?? 1;
  u.eyes.forEach(e => e.scale.set(eye, eye * blink, 0.5 * eye));
  u.pupils.forEach((p, i) => { p.position.x = (i ? 0.26 : -0.26) + look[0] * 0.05; p.position.y = 1.28 + look[1] * 0.05; p.visible = blink > 0.3; });
  u.smile.visible = m === 'smile'; u.frown.visible = m === 'frown'; u.oM.visible = m === 'o';
  const br = o.brow ?? 0; u.brows.forEach((x, i) => { x.rotation.z = (i ? -1 : 1) * br * 0.5; });
  perfuScarf.visible = !!o.scarf;
}

// ------------------------------------------------------------------ cocina y refri
const kitchen = new THREE.Group();
{ const wall = new THREE.Mesh(new THREE.BoxGeometry(12, 8, 0.2), new THREE.MeshStandardMaterial({ map: (() => { const t = tileTex('#f2c890', '#d89a60', 8); t.repeat.set(4, 3); return t; })(), roughness: 0.4 }));
  wall.position.set(0, 4, -1.9); kitchen.add(wall);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(16, 0.12, 12), new THREE.MeshStandardMaterial({ map: (() => { const t = tileTex('#e8e0d8', '#5a4a4a', 2); t.repeat.set(8, 6); return t; })(), roughness: 0.4 }));
  fl.position.set(0, 0.06, 3.9); fl.receiveShadow = true; kitchen.add(fl);
  const counter = new THREE.Mesh(new RoundedBoxGeometry(4.2, 1.9, 1.5, 4, 0.05), new THREE.MeshStandardMaterial({ color: 0x5a8ac0, roughness: 0.5 })); counter.position.set(-4.0, 0.95, -1.0); kitchen.add(counter);
  const top = new THREE.Mesh(new RoundedBoxGeometry(4.4, 0.12, 1.6, 4, 0.04), new THREE.MeshStandardMaterial({ color: 0xf5f2ec, roughness: 0.25 })); top.position.set(-4.0, 1.96, -1.0); kitchen.add(top);
  kitchen.traverse(o => { if (o.isMesh) o.receiveShadow = true; }); }
kitchen.position.copy(KIT); scene.add(kitchen);
const fridge = new THREE.Group();
const fridgeDoor = new THREE.Group();
{ const white = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.25, metalness: 0.1 });
  const inner = new THREE.MeshStandardMaterial({ color: 0xbfe0f2, roughness: 0.4 });
  const W2 = 2.8, H2 = 4.4, D2 = 1.7;
  [[W2, 0.12, D2, 0, H2, 0], [W2, 0.12, D2, 0, 0.18, 0], [0.12, H2, D2, -W2 / 2, H2 / 2, 0], [0.12, H2, D2, W2 / 2, H2 / 2, 0], [W2, H2, 0.12, 0, H2 / 2, -D2 / 2]].forEach(([w, h, d, x, y, z], k) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), k === 4 ? inner : white); m.position.set(x, y, z); fridge.add(m); });
  SHELF_Y.forEach(y => { const sh = new THREE.Mesh(new THREE.BoxGeometry(W2 - 0.2, 0.05, D2 - 0.2), new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, transmission: 0.7, roughness: 0.1, thickness: 0.05 })); sh.position.set(0, y, 0.05); fridge.add(sh); });
  const freezerLine = new THREE.Mesh(new THREE.BoxGeometry(W2, 0.1, 0.05), new THREE.MeshStandardMaterial({ color: 0xc0c8d0 })); freezerLine.position.set(0, 3.8, 0.86); fridge.add(freezerLine);
  // puerta con bisagra a la izquierda
  const door = new THREE.Mesh(new RoundedBoxGeometry(W2, H2 - 0.1, 0.18, 4, 0.08), white); door.position.set(W2 / 2, H2 / 2 + 0.05, 0); fridgeDoor.add(door);
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.12, 1.3, 0.12, 3, 0.05), new THREE.MeshStandardMaterial({ color: 0xc8ced6, metalness: 0.9, roughness: 0.2 })); handle.position.set(W2 - 0.25, 2.4, 0.16); fridgeDoor.add(handle);
  [0.8, 1.9, 3.0].forEach(y => { const bin = new THREE.Mesh(new THREE.BoxGeometry(W2 - 0.4, 0.3, 0.25), new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, transmission: 0.6, roughness: 0.1 })); bin.position.set(W2 / 2, y, -0.2); fridgeDoor.add(bin); });
  fridgeDoor.position.set(-W2 / 2, 0, D2 / 2 + 0.1); fridge.add(fridgeDoor);
  fridge.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }
fridge.position.copy(KIT).add(V(0, 0.12, -0.9)); scene.add(fridge);
const fridgeLight = new THREE.PointLight(0xdff2ff, 0, 5, 1.5); scene.add(fridgeLight);
// comida: jamón, gelatina, leche, cebolla (con carita), huevos
const ham = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xff9aa8, roughness: 0.6 }); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 32), m); s.position.set(i * 0.04, i * 0.06, 0); ham.add(s); const r = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 6, 32), new THREE.MeshStandardMaterial({ color: 0xffe0e6 })); r.rotation.x = Math.PI / 2; r.position.copy(s.position); ham.add(r); } }
const jelly = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 0.6, 32), new THREE.MeshPhysicalMaterial({ color: 0x3ad06a, transmission: 0.6, roughness: 0.05, thickness: 0.6, emissive: 0x1a8a3a, emissiveIntensity: 0.25 }));
const jellyPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.55, 0.05, 32), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));
const milk = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.5), new THREE.MeshStandardMaterial({ map: labelTex('LECHE', '#ffffff', '#2a6ad8'), roughness: 0.5 })); b.position.y = 0.45; milk.add(b); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.36, 0.28, 4), new THREE.MeshStandardMaterial({ color: 0xffffff })); r.rotation.y = Math.PI / 4; r.position.y = 1.04; milk.add(r); }
const onion = new THREE.Group();
{ const m = new THREE.MeshPhysicalMaterial({ color: 0xb04a9a, roughness: 0.35, clearcoat: 0.8 });
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 32, 24), m); b.scale.y = 0.9; b.position.y = 0.42; onion.add(b);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 12), m); tip.position.y = 0.95; onion.add(tip);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), WHITE); e.position.set(s * 0.15, 0.55, 0.38); onion.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), BLACK); p.position.set(s * 0.15 - 0.03, 0.55, 0.46); onion.add(p); });
  const grin = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 20, Math.PI), BLACK); grin.rotation.z = Math.PI; grin.position.set(0, 0.38, 0.42); onion.add(grin); }
const eggs = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xfff2dc, roughness: 0.5 }); for (let i = 0; i < 3; i++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), m); e.scale.y = 1.3; e.position.set(i * 0.3, 0.18, 0); eggs.add(e); } }
[ham, jelly, jellyPlate, milk, onion, eggs].forEach(o => { o.traverse(x => { if (x.isMesh) x.castShadow = true; }); scene.add(o); });
const iceBlock = new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.6, 0.8, 4, 0.1), new THREE.MeshPhysicalMaterial({ color: 0xcfeeff, transmission: 0.85, roughness: 0.15, thickness: 0.8, ior: 1.31 })); scene.add(iceBlock);
const warmWaves = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 64, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffa04a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(m); return m; });
const condensation = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, transmission: 0.8, roughness: 0.02, thickness: 0.1 })); m.scale.y = 1.4; scene.add(m); return m; });
const condSeed = []; { const r = rng(151); for (let i = 0; i < 14; i++) condSeed.push([r() * 1.2 - 0.6, r() * 1.4 + 0.3, r()]); }
const xMark = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xff3a4a, emissive: 0xff1a2a, emissiveIntensity: 0.5, roughness: 0.3 }); [1, -1].forEach(s => { const b = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.26, 0.2, 3, 0.08), m); b.rotation.z = s * Math.PI / 4; xMark.add(b); }); }
scene.add(xMark);
const sandwich = new THREE.Group(); { [[0xe8b86a, 0], [0x6ad04a, 0.09], [0xff9aa8, 0.15], [0xe8b86a, 0.24]].forEach(([c, y]) => { const s = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.08, 0.55, 3, 0.03), new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 })); s.position.y = y; sandwich.add(s); }); sandwich.scale.setScalar(0.8); }

// ================================================================== estado por escena
const PALK = {
  gancho: [0x2a6a8a, 0x0a1e2a, 0xbfe6ff], idea: [0x1f5a9a, 0x081a30, 0xcfeaff], pero: [0x8a4a1a, 0x261208, 0xffb060],
  gotas: [0x2a5a7a, 0x0a1a26, 0x9fdcff], congela: [0x3a7aa0, 0x0e2230, 0xffffff], cebolla: [0x6b2a6b, 0x1e0a1e, 0xd88ad8],
  veredicto: [0x2a6b4a, 0x0a1e14, 0x9affb0], final: [0x7a1d63, 0x1c0a26, 0xff8fd0],
};
const SETS = [hero, pedestal, pyr, skin, skinRing, clock, fabric, blotter, blotBottle, ...rowBottles, ...rowBottles.map(b => b.userData.label),
  you, pal, ...hearts, stink, syrup, flask, ...bubbles, ...pans, ...drops, ...puffs, ...duoSkins, ...oilDrops, ...cracks, dryFace, molB,
  thermo, dumbbell, headband, scarf, ...sweat, ...waves, snowPts, bacSurf, ...bugs, noseSet, ...scentShapes, qMark, meter, zzz, check,
  bathBottle, roomBottle, bath, sunbeam, ...water, ...steamB, room, drawer, pbox, ...villains, vinegar, bigDrop, zMol,
  perfu, kitchen, fridge, ham, jelly, jellyPlate, milk, onion, eggs, iceBlock, ...warmWaves, ...condensation, xMark];
function resetWorld() {
  SETS.forEach(o => (o.visible = false));
  Object.values(ingMeshes).flat().forEach(m => (m.visible = false));
  mol.count = 0; molB.count = 0;
  hideMist();
  glow.intensity = 0; spot.intensity = 0; sun.intensity = 0; fridgeLight.intensity = 0;
  sparks.visible = floorRing.visible = floorRing2.visible = false;
  [you, pal].forEach(b => { b.userData.body.remove(headband, scarf); b.userData.hand.remove(dumbbell, sandwich); b.scale.setScalar(1); });
  youBottle.visible = palBottle.visible = false; you.userData.nose.visible = false;
  perfu.scale.setScalar(1); perfu.rotation.set(0, 0, 0); perfu.userData.liquid.material.color.set(0xffc46b); perfu.userData.liquid.material.emissive.set(0xffc46b);
  fridgeDoor.rotation.y = 0;
  EXPO = 1.05;
  scene.fog.near = 22; scene.fog.far = 70;
}
function lightAt(c) { key.position.copy(c).add(V(-5, 10, 7)); key.target.position.copy(c); rim.position.copy(c).add(V(6, 4, -8)); rim.target.position.copy(c); }
const blinkAt = (T, seed) => { const ph = (T * 0.35 + seed) % 1; return ph < 0.04 ? 0.1 : 1; };
const hopF = (T, f = 3, a = 0.08) => Math.abs(Math.sin(T * f)) * a;
// refri abierto (0..1) con el perfume y la comida en las repisas
function fridgeScene(open, T) {
  lightAt(KIT); kitchen.visible = fridge.visible = true; EXPO = 0.78;
  fridgeDoor.rotation.y = -1.9 * open;
  fridgeLight.position.copy(fridge.position).add(V(0, 3.6, 0.3)); fridgeLight.intensity = 6 * open;
  const sy = fridge.position.y;
  perfu.visible = true; perfu.scale.setScalar(0.42); perfu.position.copy(fridge.position).add(V(0.15, SHELF_Y[1] + 0.03, 0.1));
  ham.visible = true; ham.position.copy(fridge.position).add(V(-0.8, SHELF_Y[1] + 0.05, 0.0));
  jelly.visible = jellyPlate.visible = true; jellyPlate.position.copy(fridge.position).add(V(0.95, SHELF_Y[1] + 0.05, 0.1));
  const wob = 1 + 0.06 * Math.sin(T * 14);
  jelly.position.copy(jellyPlate.position).add(V(0, 0.32, 0)); jelly.scale.set(1 / Math.sqrt(wob), wob, 1 / Math.sqrt(wob));
  milk.visible = true; milk.position.copy(fridge.position).add(V(-0.8, SHELF_Y[2] + 0.03, -0.2));
  eggs.visible = true; eggs.position.copy(fridge.position).add(V(0.4, SHELF_Y[2] + 0.03, 0.1));
  return sy;
}
const shotFridge = (p, z = 6.4, tx = 0.6) => ({ pos: lerpV(KIT.clone().add(V(tx + 0.4, 2.7, z)), KIT.clone().add(V(tx + 0.2, 2.6, z - 0.9)), p), tgt: KIT.clone().add(V(tx, 2.0, -0.8)), fov: 40 });
const shotClose = (p) => ({ pos: lerpV(KIT.clone().add(V(0.4, 2.85, 5.0)), KIT.clone().add(V(0.3, 2.8, 4.4)), p), tgt: KIT.clone().add(V(0.25, 2.55, -0.8)), fov: 40 });



// ================================================================== «¿perfumes de hombre y de mujer?» — estilo cómic
const DUO3 = V(60, 0, 210);
const PALG = {
  gancho: [0xffd23a, 0xff8a3a], quimica: [0x7ad0ff, 0x3a8ae0], antiguo: [0xe8c890, 0xa8784a], el: [0x6aa8ff, 0x2a5ad8], ella: [0xff9ad0, 0xe0508a],
  regla: [0x9ae08a, 0x3aa05a], ckone: [0xd0d0d8, 0x8a8a9a], hoy: [0xffb06a, 0xe0603a], final: [0xc89aff, 0x7a4ad8], nariz: [0xffd23a, 0xff8a3a],
};
// cielo de cómic: degradado de dos colores con puntos (semitono)
skyMat.fragmentShader = `uniform vec3 top, bot; varying vec3 vP;
  void main(){ float h = clamp(vP.y*0.5+0.5,0.,1.); vec3 base = mix(bot, top, smoothstep(0.35,0.9,h));
    vec2 g = mod(gl_FragCoord.xy, 30.) - 15.; float r = mix(9.5, 2.5, smoothstep(0.3,0.95,h));
    float d = 1. - smoothstep(r - 1., r + 1., length(g));
    gl_FragColor = vec4(mix(base, base * 1.18 + 0.06, d), 1.); }`;
skyMat.needsUpdate = true;
stars.visible = false; dust.visible = false; bokeh.visible = false; grid.visible = false;
ground.material.color.set(0xf3ece0);
const pedestal2 = pedestal.clone(); pedestal2.material = pedestal.material; scene.add(pedestal2);
const sideBottle = (c, l) => { const b = makeBottle(c, l); scene.add(b); return b; };
const blueB = sideBottle(0x5aa0ff, 'HOMME'), pinkB = sideBottle(0xff7ab8, 'FEMME'), uniB = sideBottle(0xe8e4d8, 'UNISEX');
function tagTex(lines, bg, fg) { const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(10, 12, 306, 164); x.fillStyle = bg; x.fillRect(0, 0, 306, 164); x.strokeStyle = '#000'; x.lineWidth = 8; x.strokeRect(4, 4, 298, 156);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 62px Inter, Arial, sans-serif'; x.fillText(lines[0], 153, 56); x.fillText(lines[1], 153, 118);
  return new THREE.CanvasTexture(c); }
const genderTag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.8), new THREE.MeshBasicMaterial({ map: tagTex(['¿ÉL?', '¿ELLA?'], '#ffffff', '#111111'), transparent: true }));
scene.add(genderTag);
// peluca del siglo XVIII y flor de violeta
const wig = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.8 });
  [[0, 2.05, 0, 0.42], [-0.45, 1.85, 0, 0.3], [0.45, 1.85, 0, 0.3], [-0.5, 1.5, -0.05, 0.26], [0.5, 1.5, -0.05, 0.26], [0, 1.95, -0.35, 0.35]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); s.position.set(x, y, z); wig.add(s); });
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.05, 8, 16), new THREE.MeshStandardMaterial({ color: 0x2a2a6a })); bow.position.set(0, 1.55, -0.55); wig.add(bow); }
const wig2 = wig.clone();
const violet = new THREE.Group(); { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0x3a8a3a })); st.position.y = 0.45; violet.add(st);
  const fl = petalRing(5, 0.16, 0.2, 0.12, 0x8a4ad8, 0.2); fl.position.y = 0.95; fl.rotation.x = 1.2; violet.add(fl);
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffd23a })); c.position.y = 0.97; violet.add(c); }
const rose2 = ING.rosa(); rose2.scale.setScalar(0.55); scene.add(rose2);
const vanillaPods = Array.from({ length: 5 }, () => { const v = ING.vainilla(); scene.add(v); return v; });
const year = text3d('1994', 0.9, new THREE.MeshStandardMaterial({ color: 0xffd23a, roughness: 0.4 }), 0.25); scene.add(year);
const tv = new THREE.Group(); { const box = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.1, 0.4, 4, 0.12), new THREE.MeshStandardMaterial({ color: 0x2a2a3a })); tv.add(box);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.7), new THREE.MeshBasicMaterial({ map: tagTex(['TU', 'ANUNCIO'], '#ff4fa0', '#ffffff') })); scr.position.z = 0.21; tv.add(scr);
  [-1, 1].forEach(s => { const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), new THREE.MeshStandardMaterial({ color: 0x2a2a3a })); ant.position.set(s * 0.4, 1.4, 0); ant.rotation.z = -s * 0.5; tv.add(ant); }); }
scene.add(tv);
// confeti
const CONFN = 140;
const confetti = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.12, 0.2), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CONFN); confetti.frustumCulled = false; scene.add(confetti);
const confSeed = []; { const r = rng(919); const cols = [0xff3a5a, 0xffd23a, 0x3aa0ff, 0x3ad07a, 0xb06bff]; for (let i = 0; i < CONFN; i++) { confSeed.push([r() * 7 - 3.5, r() * 3 - 1.5, r() * 0.8, r() * 6.28, r()]); confetti.setColorAt(i, new THREE.Color(cols[i % 5])); } }
function setConfetti(c, t, t0) { let n = 0; for (const [x, z, dl, a, s] of confSeed) { const tt = t - t0 - dl; if (tt < 0) continue; const y = 7 - 2.2 * tt;
    if (y < 0.05) continue; _m.compose(V(c.x + x + 0.3 * Math.sin(tt * 3 + a), c.y + y, c.z + z), _q.setFromEuler(new THREE.Euler(tt * 5 + a, tt * 3, a)), V(1, 1, 1)); confetti.setMatrixAt(n++, _m); }
  confetti.count = n; confetti.visible = n > 0; confetti.instanceMatrix.needsUpdate = true; if (confetti.instanceColor) confetti.instanceColor.needsUpdate = true; }
SETS.push(pedestal2, blueB, pinkB, uniB, genderTag, wig, violet, rose2, ...vanillaPods, year, tv, confetti);

const _resetC = resetWorld;
resetWorld = function () {
  _resetC();
  stars.visible = false; dust.visible = false; bokeh.visible = false; grid.visible = false;
  [blueB, pinkB, uniB].forEach(b => { b.scale.setScalar(1); b.rotation.set(0, 0, 0); });
  you.userData.body.remove(wig); pal.userData.body.remove(wig2); you.userData.hand.remove(violet); pal.userData.hand.remove(rose2);
  youBottle.userData.liquid.material.color.set(0xff9ad0); palBottle.userData.liquid.material.color.set(0xff9ad0);
  if (rose2.parent !== scene) scene.add(rose2);
  confetti.count = 0;
};
function ped(c, p2 = false) { lightAt(c); const pd = p2 ? pedestal2 : pedestal; pd.visible = true; pd.position.copy(c); }
const sh = (c, off, tOff, fov = 40) => ({ pos: c.clone().add(off), tgt: c.clone().add(tOff), fov });
// shot de media pantalla (relación 1080x960): más abierto
const half = (c, z = 7.6, ty = 1.2, x = 0) => ({ pos: c.clone().add(V(x, 2.0, z)), tgt: c.clone().add(V(x, ty, 0)), fov: 30 });
function pose(b, o) { b.visible = true; setBuddy(b, o); }

// ================================================================== FRANCIA: palacio, doctor, agua villana, regadera
const PAL = V(0, 0, 330), IRON = V(60, 0, 330);
Object.assign(PALG, {
  palacio: [0xe8c890, 0xa8784a], miedo: [0x7ad0ff, 0x3a8ae0], seco: [0xffd23a, 0xff8a3a], rey: [0xc89aff, 0x7a4ad8],
  antes: [0xe8c890, 0xa8784a], hoy: [0x7ad0ff, 0x3a8ae0], ironia: [0xffffff, 0xd0d8ff], final: [0xff9ad0, 0xe0508a],
});
// salón de palacio
const palace = new THREE.Group();
{ const fl = new THREE.Mesh(new THREE.BoxGeometry(18, 0.1, 14), new THREE.MeshStandardMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#2e2a3a' : '#f4ead8'; x.fillRect(i * 32, j * 32, 32, 32); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4.5, 3.5); t.magFilter = THREE.NearestFilter; return t; })() }));
  fl.position.set(0, 0.05, 2); palace.add(fl);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(18, 9, 0.3), new THREE.MeshStandardMaterial({ color: 0xf2e2c4 })); wall.position.set(0, 4.5, -3.2); palace.add(wall);
  for (let i = -3; i <= 3; i++) { const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, 8.5, 0.25), new THREE.MeshStandardMaterial({ color: 0xffc83a })); pil.position.set(i * 2.6, 4.3, -2.95); palace.add(pil); }
  [-1.3, 1.3].forEach(x => { const win = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 3.6), new THREE.MeshBasicMaterial({ color: 0xbfe6ff })); win.position.set(x * 2, 4.2, -3.03); palace.add(win);
    const arch = new THREE.Mesh(new THREE.CircleGeometry(0.85, 32, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xbfe6ff })); arch.position.set(x * 2, 6.0, -3.03); palace.add(arch);
    const fr = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.07, 8, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0xffc83a })); fr.position.set(x * 2, 6.0, -3.0); palace.add(fr); });
  // candelabro
  const ch = new THREE.Group(); const gold = new THREE.MeshStandardMaterial({ color: 0xffc83a });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.06, 8, 48), gold); ring.rotation.x = Math.PI / 2; ch.add(ring);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8), gold); rod.position.y = 0.8; ch.add(rod);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const cnd = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0xfff6e0 })); cnd.position.set(Math.cos(a), 0.18, Math.sin(a)); ch.add(cnd);
    const flm = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 8), new THREE.MeshBasicMaterial({ color: 0xffb030 })); flm.position.set(Math.cos(a), 0.4, Math.sin(a)); ch.add(flm); }
  ch.position.set(0, 6.6, -0.6); palace.add(ch);
  // jarrones con flores
  [-3.6, 3.6].forEach(x => { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.25, 0.9, 20), new THREE.MeshStandardMaterial({ color: 0x3a6ad8 })); v.position.set(x, 0.5, -2.3); palace.add(v);
    for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), new THREE.MeshStandardMaterial({ color: [0xff6fa0, 0xffd23a, 0xff3a5a][i % 3] })); f.position.set(x + Math.cos(i) * 0.3, 1.2 + (i % 3) * 0.15, -2.3 + Math.sin(i) * 0.25); palace.add(f); } }); }
palace.position.copy(PAL); scene.add(palace);
// sombrero y lentes de doctor
const docHat = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0x1a1a22 }); const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.05, 32), m); docHat.add(brim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.6, 24), m); top.position.y = 0.32; docHat.add(top); docHat.position.y = 1.95;
  [-1, 1].forEach(s => { const g = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), m); g.position.set(s * 0.27, -0.33, 0.7); docHat.add(g); }); }
// corona y camisa blanca
const crown2 = new THREE.Group(); { const g = new THREE.MeshStandardMaterial({ color: 0xffc83a }); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.3, 24, 1, true), g); r.material.side = THREE.DoubleSide; crown2.add(r);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const sp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 8), g); sp.position.set(Math.cos(a) * 0.47, 0.3, Math.sin(a) * 0.47); crown2.add(sp); }
  crown2.position.y = 2.42; }
function makeShirt() { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.1, 1.2, 0.35, 4, 0.12), m); g.add(body);
  [-1, 1].forEach(s => { const sl = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.5, 6, 12), m); sl.position.set(s * 0.7, 0.25, 0); sl.rotation.z = s * 1.0; g.add(sl); });
  const col = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 20), m); col.rotation.x = Math.PI / 2; col.position.y = 0.6; g.add(col); return g; }
const shirts = Array.from({ length: 4 }, () => { const s = makeShirt(); scene.add(s); return s; });
const rag = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.08, 0.4, 3, 0.03), new THREE.MeshStandardMaterial({ color: 0xf0e6d0 })); scene.add(rag);
const two = text3d('2', 1.6, new THREE.MeshStandardMaterial({ color: 0xffc83a }), 0.35); scene.add(two);
const y1872 = text3d('1872', 1.0, new THREE.MeshStandardMaterial({ color: 0x1a3aa0 }), 0.25); scene.add(y1872);
// bandera de Francia y regadera gigante
const flagFR = new THREE.Group(); [[0x1a3aa0, -1], [0xffffff, 0], [0xe8262e, 1]].forEach(([c, i]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 9), new THREE.MeshBasicMaterial({ color: c })); p.position.x = i * 3.0; flagFR.add(p); });
flagFR.position.copy(IRON).add(V(0, 4.5, -3)); scene.add(flagFR);
const showerG = new THREE.Group(); { const chrome = new THREE.MeshStandardMaterial({ color: 0xd8dde2 });
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.55, 0.3, 32), chrome); showerG.add(head);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const h = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), new THREE.MeshBasicMaterial({ color: 0x3a3a4a })); h.rotation.x = Math.PI / 2; h.position.set(Math.cos(a) * 0.5, -0.16, Math.sin(a) * 0.5); showerG.add(h); }
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.0, 12), chrome); pipe.position.set(0, 1.1, 0); showerG.add(pipe); }
scene.add(showerG);
const sDrops = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.25, 4, 8), new THREE.MeshStandardMaterial({ color: 0x6ac8ff })); scene.add(m); return m; });
function setDrops(c, T, n = 30, rad = 0.55, h = 3.2) { sDrops.forEach((m, i) => { const a = (T * 1.6 + i / n) % 1; m.visible = i < n; m.position.copy(c).add(V(Math.cos(i * 2.4) * rad * ((i % 3) / 3 + 0.3), -a * h, Math.sin(i * 2.4) * rad * ((i % 3) / 3 + 0.3))); }); }
const towel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.22, 12, 32), new THREE.MeshStandardMaterial({ color: 0xffffff })); towel.rotation.x = Math.PI / 2; towel.position.y = 2.0;
SETS.push(palace, two, y1872, flagFR, showerG, ...sDrops, ...shirts, rag);

const _resetF = resetWorld;
resetWorld = function () {
  _resetF();
  pal.userData.body.remove(docHat); you.userData.body.remove(crown2, towel); you.userData.body.remove(shirts[0]);
  if (shirts[0].parent !== scene) scene.add(shirts[0]);
  villains.forEach(v => v.scale.setScalar(0.5));
};
function inPalace(T) { lightAt(PAL); palace.visible = true; ground.visible = false; }
function bathOn(T) { lightAt(BATH); bath.visible = true; ground.visible = true; setSteam(T, 0.8); }
const dropV = villains[1];   // la gota de agua (villana)

// ------------------------------------------------------------------ utilería compartida (videos de marcas)
function cartel(lines, w = 1.6, h = 0.9, font = 62) { const c = document.createElement('canvas'); c.width = 400; c.height = 220; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(10, 12, 390, 208); x.fillStyle = '#fff'; x.fillRect(0, 0, 390, 206); x.strokeStyle = '#000'; x.lineWidth = 8; x.strokeRect(4, 4, 382, 198);
  x.fillStyle = '#111'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((l, i) => { let f = font; do { x.font = `900 ${f}px Inter, Arial, sans-serif`; f -= 2; } while (x.measureText(l).width > 350); x.fillText(l, 195, lines.length === 1 ? 104 : 66 + i * 76); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); scene.add(m); SETS.push(m); return m; }
const coinPile = new THREE.Group(); { for (let i = 0; i < 15; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 28), new THREE.MeshStandardMaterial({ color: 0xffc83a })); c.position.set((i % 5 - 2) * 0.85, 0.06 + Math.floor(i / 5) * 0.11, 0); coinPile.add(c); } }
const billsG = new THREE.Group(); { for (let i = 0; i < 6; i++) { const st = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.4, 0.55), new THREE.MeshStandardMaterial({ color: 0x4fb06a })); st.add(b);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.57), new THREE.MeshStandardMaterial({ color: 0xf6f0d0 })); st.add(band); st.position.set((i % 3 - 1) * 1.2, 0.22 + Math.floor(i / 3) * 0.42, 0); billsG.add(st); } }
scene.add(coinPile, billsG); SETS.push(coinPile, billsG);
const BILLN = 50, billRain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.02, 0.25), new THREE.MeshStandardMaterial({ color: 0x4fb06a }), BILLN); billRain.frustumCulled = false; scene.add(billRain);
const billSeed = []; { const r = rng(808); for (let i = 0; i < BILLN; i++) billSeed.push([r() * 6 - 3, r() * 2 - 1, r() * 1.2, r() * 6.28]); }
function setBillRain(c, t, t0) { let n = 0; for (const [x, z, dl, a] of billSeed) { const tt = t - t0 - dl; if (tt < 0) continue; const y = 7 - 1.6 * tt; if (y < 0.05) continue;
    _m.compose(V(c.x + x + 0.4 * Math.sin(tt * 3 + a), c.y + y, c.z + z), _q.setFromEuler(new THREE.Euler(0.4 * Math.sin(tt * 4 + a), a + tt, 0.4 * Math.cos(tt * 3 + a))), V(1, 1, 1)); billRain.setMatrixAt(n++, _m); }
  billRain.count = n; billRain.visible = n > 0; billRain.instanceMatrix.needsUpdate = true; }
SETS.push(billRain);
const _resetC2 = resetWorld;
resetWorld = function () { _resetC2(); billRain.count = 0; };
// ------------------------------------------------------------------ utilería compartida (tanda 3)
const P = (o, t, t0, s = 1, dur = 0.4) => { const k = spring(prog(t, t0, t0 + dur)); o.visible = k > 0.01; o.scale.setScalar(Math.max(0.001, k) * s); return k; };
const A = (o, x, y, z, c = DUO2) => { o.position.copy(c).add(V(x, y, z)); return o; };
const shot = (pal, z = 7.6, ty = 1.4, y = 2.3, x = 0) => ({ ...sh(DUO2, V(x, y, z), V(x * 0.9, ty, 0)), pal });
const splitShot = (pt, pb, z = 6.8, ty = 1.0) => ({ split: true, top: { ...half(DUO2, z, ty), pal: pt }, bot: { ...half(DUO3, z, ty), pal: pb }, pos: DUO2.clone().add(V(0, 2, 7)), tgt: DUO2.clone(), fov: 30 });
function bud(b, x, z, s, T, o = {}, c = DUO2) { b.visible = true; b.scale.setScalar(s); A(b, x, 0.18, z, c); setBuddy(b, { hop: hopF(T, 3, 0.05), mood: 'smile', eye: 1.1, look: [0, 0.2], blink: blinkAt(T, 0.3), ...o }); return b; }
function add(o) { scene.add(o); SETS.push(o); return o; }
function bigT(str, color = 0xffc83a, size = 1.0) { return add(text3d(str, size, new THREE.MeshStandardMaterial({ color, roughness: 0.4 }), size * 0.28)); }
function bottleG(color, label = 'PARFUM') { const b = makeBottle(color, label); return add(b); }
function spin(o, T, a = 0.3, f = 1) { o.rotation.y = a * Math.sin(T * f); }
function buddyG(color) { return add(makeBuddy(color)); }
// granos de café
function beanG() { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x5a3218, roughness: 0.6 }); const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), m); b.scale.set(1, 0.65, 1.35); g.add(b);
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.38), new THREE.MeshStandardMaterial({ color: 0x2a160a })); l.position.y = 0.1; g.add(l); return g; }
// tira de papel (mouillette)
function stripG(color = 0xffffff) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.4, 0.02), new THREE.MeshStandardMaterial({ color })); s.position.y = 0.7; g.add(s);
  const tip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.025), new THREE.MeshStandardMaterial({ color: 0xffd27a })); tip.position.y = 1.25; g.add(tip); return add(g); }
// flecha
function arrowG(color = 0xff3a4a) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color }); const s = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 0.2), m); s.position.y = 0.5; g.add(s);
  const h = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.5, 4), m); h.position.y = 1.25; h.rotation.y = Math.PI / 4; g.add(h); return add(g); }
// sol y copo
const sunG = add((() => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xffd23a }); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), m));
  for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 6), m); const a = i / 10 * Math.PI * 2; r.position.set(Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0); r.rotation.z = a - Math.PI / 2; g.add(r); } return g; })());
const snowG = add((() => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xbfe6ff }); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.12), m); b.rotation.z = i * Math.PI / 3; g.add(b);
  [-1, 1].forEach(s => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), m); t.position.set(s * 0.42, 0, 0); t.rotation.z = s * 0.8; b.add(t); }); } return g; })());
// cartel con texto en 3D sobre poste
function signPost(lines, w = 1.8, h = 0.9) { const g = new THREE.Group(); const c = cartel(lines, w, h); SETS.splice(SETS.indexOf(c), 1); scene.remove(c); c.position.y = 1.6; g.add(c);
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 8), new THREE.MeshStandardMaterial({ color: 0x8a5a34 })); p.position.y = 0.6; g.add(p); return add(g); }
// moléculas estilo "bolitas"
function moleculeG(cols = [0x3ad0a0, 0xff6fb0, 0xffd23a, 0x7ad0ff]) { const g = new THREE.Group(); const pts = [[0, 0, 0], [0.5, 0.3, 0], [-0.5, 0.25, 0.1], [0.1, -0.5, 0.2], [0.6, -0.3, -0.2]];
  pts.forEach((p, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), new THREE.MeshStandardMaterial({ color: cols[i % cols.length] })); s.position.set(...p); g.add(s);
    if (i) { const a = new THREE.Vector3(...pts[0]), b = new THREE.Vector3(...p); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, a.distanceTo(b), 8), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
      l.position.copy(a.clone().add(b).multiplyScalar(0.5)); l.lookAt(b); l.rotateX(Math.PI / 2); g.add(l); } }); return add(g); }

function flagG(cols, vertical) { const g = new THREE.Group(); cols.forEach((c, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(vertical ? 0.4 : 1.2, vertical ? 0.8 : 0.27), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
  if (vertical) p.position.x = (i - 1) * 0.4; else p.position.y = (1 - i) * 0.27; p.position.y += vertical ? 0 : 0; g.add(p); });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.0, 8), new THREE.MeshStandardMaterial({ color: 0xc0c0c8 })); pole.position.set(vertical ? -0.65 : -0.65, -0.6, 0); g.add(pole); return add(g); }
const gavel = add((() => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x8a5a34 }); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 14), m); h.rotation.z = Math.PI / 2; h.position.y = 0.9; g.add(h);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), m); st.position.y = 0.45; g.add(st); return g; })());
const block = add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.15, 20), new THREE.MeshStandardMaterial({ color: 0x6a3a1a })));
// ------------------------------------------------------------------ utilería compartida (tanda 4)
const M4 = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...o });
function grp(...ms) { const g = new THREE.Group(); ms.forEach(m => g.add(m)); return g; }
function mesh(geo, color, x = 0, y = 0, z = 0, o = {}) { const m = new THREE.Mesh(geo, M4(color, o)); m.position.set(x, y, z); return m; }
// letrero plano con texto (dos renglones)
function fitTex(lines, bg, fg) { const c = document.createElement('canvas'); c.width = 320; c.height = 180; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(10, 12, 306, 164); x.fillStyle = bg; x.fillRect(0, 0, 306, 164); x.strokeStyle = '#000'; x.lineWidth = 8; x.strokeRect(4, 4, 298, 156);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = lines.filter(l => l !== '');
  L.forEach((l, i) => { let f = L.length > 1 ? 58 : 70; do { x.font = `900 ${f}px Inter, Arial, sans-serif`; f -= 2; } while (x.measureText(l).width > 270); x.fillText(l, 153, L.length > 1 ? 56 + i * 62 : 86); });
  return new THREE.CanvasTexture(c); }
function plaque(lines, bg = '#ffffff', fg = '#111111', w = 1.4, h = 0.8) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: fitTex(lines, bg, fg), transparent: true })); }
function plaqueG(lines, bg, fg, w, h) { return add(plaque(lines, bg, fg, w, h)); }
// bolitas que suben (olor / humo / vapor)
function puffSet(n, color, r = 0.12) { return Array.from({ length: n }, () => add(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), M4(color, { transparent: true, opacity: 0.85 })))); }
function setPuffs(arr, T, c, speed = 0.5, h = 1.2, w = 0.6, n = arr.length) { arr.forEach((p, i) => { p.visible = i < n; if (i >= n) return; const a = (T * speed + i / n) % 1;
  p.position.set(c.x + Math.sin(i * 2.3 + a * 4) * w * (0.4 + a), c.y + a * h, c.z + Math.cos(i * 1.7) * 0.25); p.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI)) * (0.7 + 0.5 * a)); }); }
// cerebro (dos zonas que se iluminan)
function brainG() { const g = new THREE.Group(); const m = M4(0xff9ab8, { roughness: 0.7 });
  [[0, 0, 0, 1], [-0.55, 0.15, 0, 0.75], [0.55, 0.15, 0, 0.75], [-0.3, 0.45, 0.1, 0.7], [0.3, 0.45, 0.1, 0.7], [0, -0.3, 0.2, 0.6]].forEach(([x, y, z, s]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), m); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b); });
  const st = mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.6, 12), 0xe07a98, 0.15, -0.75, 0); g.add(st);
  const z1 = mesh(new THREE.SphereGeometry(0.2, 16, 12), 0xff3a5a, -0.25, -0.15, 0.62, { emissive: 0xff3a5a, emissiveIntensity: 0.2 });
  const z2 = mesh(new THREE.TorusGeometry(0.2, 0.08, 10, 20, Math.PI * 1.4), 0x3aa0ff, 0.3, -0.1, 0.62, { emissive: 0x3aa0ff, emissiveIntensity: 0.2 });
  g.add(z1, z2); g.userData = { z1, z2 }; return add(g); }
const brain4 = brainG();
// taza con galleta
const cup4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.06, 28), 0xffffff, 0, 0.03, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.45, 0.32, 0.55, 24), 0xffffff, 0, 0.33, 0)); g.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 24), 0xa8662a, 0, 0.58, 0));
  const h = mesh(new THREE.TorusGeometry(0.17, 0.05, 8, 16), 0xffffff, 0.48, 0.35, 0); g.add(h); return g; })());
const cookie4 = add((() => { const g = new THREE.Group(); const c = mesh(new THREE.SphereGeometry(0.3, 18, 12), 0xf2c060); c.scale.set(1, 0.4, 1.4); g.add(c);
  for (let i = 0; i < 5; i++) { const r = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.75), 0xd89a3a, (i - 2) * 0.1, 0.11, 0); r.rotation.y = (i - 2) * 0.15; g.add(r); } return g; })());
// cámara de fotos
const camera4 = add((() => { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.2, 0.75, 0.45, 3, 0.08), 0x2a2a3a, 0, 0.375, 0));
  const l = mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.3, 24), 0x8a8a9a, 0, 0.38, 0.32); l.rotation.x = Math.PI / 2; g.add(l);
  g.add(mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 20), 0x3a6aff, 0, 0.38, 0.48).rotateX(Math.PI / 2)); g.add(mesh(new THREE.BoxGeometry(0.25, 0.12, 0.2), 0xff3a4a, -0.4, 0.8, 0)); return g; })());
const flash4 = add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })));
// maleta
const suitcase4 = add((() => { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.1, 0.8, 0.4, 3, 0.08), 0xe0603a, 0, 0.5, 0));
  g.add(mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 16, Math.PI), 0x2a2a3a, 0, 0.92, 0)); [-0.3, 0.3].forEach(x => g.add(mesh(new THREE.BoxGeometry(0.06, 0.82, 0.42), 0xffd23a, x, 0.5, 0))); return g; })());
// nube de lluvia + gotas
function cloudG(color = 0xf4f6fb) { const g = new THREE.Group(); [[0, 0, 0, 0.6], [-0.6, -0.1, 0, 0.45], [0.6, -0.1, 0, 0.5], [-0.25, 0.3, 0, 0.45], [0.3, 0.25, 0, 0.45]].forEach(([x, y, z, r]) => g.add(mesh(new THREE.SphereGeometry(r, 18, 12), color, x, y, z))); return add(g); }
const rain4 = Array.from({ length: 24 }, () => { const d = mesh(new THREE.SphereGeometry(0.06, 10, 8), 0x5ab0ff); d.scale.y = 1.8; return add(d); });
function setRain(T, c, w = 2, h = 2.2, n = 24, speed = 1.2) { rain4.forEach((d, i) => { d.visible = i < n; if (i >= n) return; const a = (T * speed + (i * 0.37) % 1) % 1; d.position.set(c.x - w / 2 + ((i * 0.618) % 1) * w, c.y + h * (1 - a), c.z + ((i * 0.31) % 1) * 0.6 - 0.3); }); }
// rayo
const bolt4 = add((() => { const s = new THREE.Shape(); s.moveTo(0.1, 1.2); s.lineTo(-0.35, 0.1); s.lineTo(-0.02, 0.1); s.lineTo(-0.25, -1.0); s.lineTo(0.4, 0.35); s.lineTo(0.05, 0.35); s.lineTo(0.35, 1.2); s.lineTo(0.1, 1.2);
  return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.15, bevelEnabled: false }), M4(0xffe23a, { emissive: 0xffc800, emissiveIntensity: 0.3 })); })());
// suelo (tierra / pasto)
function slabG(color, w = 2.4, d = 1.4, h = 0.18) { return add(mesh(new RoundedBoxGeometry(w, h, d, 3, 0.06), color, 0, h / 2, 0)); }
// alberca
const pool4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(2.6, 0.3, 1.5), 0xffffff, 0, 0.15, 0)); g.add(mesh(new THREE.BoxGeometry(2.4, 0.05, 1.3), 0x3ab0ff, 0, 0.31, 0, { roughness: 0.1 }));
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.BoxGeometry(2.3, 0.02, 0.03), 0xffffff, 0, 0.34, -0.45 + i * 0.3)); return g; })());
// alambique
const still4 = add((() => { const g = new THREE.Group(); const cu = 0xd0783a; g.add(mesh(new THREE.SphereGeometry(0.5, 24, 16), cu, 0, 0.55, 0, { metalness: 0.5, roughness: 0.3 }));
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.4, 16), cu, 0, 1.15, 0, { metalness: 0.5 })); const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 10), cu, 0.55, 1.15, 0, { metalness: 0.5 }); p.rotation.z = -1.2; g.add(p);
  g.add(mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.2, 20), 0x4a4a5a, 0, 0.1, 0)); return g; })());
const clay4 = Array.from({ length: 4 }, () => add(mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.08, 18), 0xc0603a)));
// perro
const dog4 = add((() => { const g = new THREE.Group(); const c = 0xd8a060, m = 0x8a5a34; const b = mesh(new THREE.CapsuleGeometry(0.32, 0.7, 8, 16), c, 0, 0.6, 0); b.rotation.z = Math.PI / 2; g.add(b);
  [[-0.35, 0.2], [0.35, 0.2], [-0.35, -0.2], [0.35, -0.2]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.4, 10), c, x, 0.2, z)));
  const head = new THREE.Group(); head.position.set(0.75, 0.95, 0); head.add(mesh(new THREE.SphereGeometry(0.32, 18, 12), c));
  const sn = mesh(new THREE.CapsuleGeometry(0.13, 0.2, 6, 12), c, 0.3, -0.08, 0); sn.rotation.z = Math.PI / 2; head.add(sn); head.add(mesh(new THREE.SphereGeometry(0.08, 10, 8), 0x1a1a1a, 0.5, -0.05, 0));
  [-1, 1].forEach(s => { const e = mesh(new THREE.CapsuleGeometry(0.09, 0.25, 6, 10), m, -0.05, 0.05, s * 0.3); e.rotation.x = s * 0.3; head.add(e); head.add(mesh(new THREE.SphereGeometry(0.06, 10, 8), 0x1a1a1a, 0.22, 0.12, s * 0.13)); });
  g.add(head); const tail = mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.45, 8), c, -0.7, 0.85, 0); tail.rotation.z = 0.7; g.add(tail); g.userData = { head, tail }; return g; })());
// edificio / tienda con letrero
function shopG(color, lines, bg = '#ffffff') { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(2.2, 1.8, 1.0), color, 0, 0.9, 0));
  g.add(mesh(new THREE.BoxGeometry(0.6, 0.9, 0.05), 0x3a2a4a, 0, 0.45, 0.51)); [-0.7, 0.7].forEach(x => g.add(mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), 0xbfe6ff, x, 0.8, 0.51)));
  const awn = mesh(new THREE.BoxGeometry(2.3, 0.12, 0.4), 0xff3a5a, 0, 1.3, 0.6); awn.rotation.x = 0.3; g.add(awn);
  const p = plaque(lines, bg, '#111111', 1.6, 0.5); p.position.set(0, 1.62, 0.52); g.add(p); return add(g); }
function buildingG(color, lines) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(0.9, 2.2, 0.8), color, 0, 1.1, 0));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) g.add(mesh(new THREE.BoxGeometry(0.22, 0.22, 0.03), 0xbfe6ff, -0.2 + c * 0.4, 0.45 + r * 0.38, 0.41));
  if (lines) { const p = plaque(lines, '#ffffff', '#111111', 0.9, 0.5); p.position.set(0, 2.55, 0.2); g.add(p); } return add(g); }
// ducto de aire acondicionado
const vent4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.2, 0.5, 0.4), 0xd0d8e0, 0, 0, 0)); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.BoxGeometry(1.0, 0.04, 0.05), 0x6a7a8a, 0, -0.15 + i * 0.1, 0.21)); return g; })());
// avión
const plane4 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.3, 1.8, 8, 16), 0xffffff, 0, 0, 0); b.rotation.z = Math.PI / 2; g.add(b);
  g.add(mesh(new THREE.BoxGeometry(0.6, 0.06, 2.4), 0x3a6aff, 0, -0.05, 0)); g.add(mesh(new THREE.BoxGeometry(0.4, 0.6, 0.06), 0x3a6aff, -1.05, 0.35, 0)); g.add(mesh(new THREE.BoxGeometry(0.3, 0.05, 0.9), 0x3a6aff, -1.05, 0.05, 0));
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x3a6aff, -0.5 + i * 0.25, 0.12, 0.28)); return g; })());
// toallita enrollada
const towel4 = add((() => { const g = new THREE.Group(); const t = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.7, 16), 0xffffff, 0, 0.16, 0); t.rotation.z = Math.PI / 2; g.add(t); g.add(mesh(new THREE.BoxGeometry(0.9, 0.04, 0.5), 0x2a2a3a, 0, 0.02, 0)); return g; })());
// palomitas
const popcorn4 = add((() => { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { const s = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 6), i % 2 ? 0xff3a4a : 0xffffff, Math.cos(i / 8 * 6.28) * 0.32, 0.45, Math.sin(i / 8 * 6.28) * 0.32); g.add(s); }
  g.add(mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.9, 16), 0xffffff, 0, 0.45, 0)); for (let i = 0; i < 14; i++) g.add(mesh(new THREE.SphereGeometry(0.11, 8, 6), 0xfff2c0, Math.sin(i * 2.4) * 0.25, 0.95 + (i % 3) * 0.08, Math.cos(i * 2.4) * 0.25)); return g; })());
// carro
const car4 = add((() => { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.8, 0.45, 0.9, 3, 0.12), 0xff3a5a, 0, 0.45, 0)); g.add(mesh(new RoundedBoxGeometry(1.0, 0.4, 0.8, 3, 0.12), 0xff3a5a, -0.1, 0.8, 0));
  [-0.32, 0.22].forEach(x => g.add(mesh(new THREE.BoxGeometry(0.4, 0.28, 0.82), 0xbfe6ff, x, 0.82, 0))); [[-0.55, 0.45], [0.55, 0.45], [-0.55, -0.45], [0.55, -0.45]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 16), 0x2a2a2a, x, 0.2, z); w.rotation.x = Math.PI / 2; g.add(w); }); return g; })());
// árbol (con zona de resina)
function treeG() { const g = new THREE.Group(); const tr = mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.6, 14), 0x9a6a44, 0, 0.8, 0); g.add(tr);
  [[0, 2.0, 0, 0.75], [-0.55, 1.7, 0, 0.55], [0.55, 1.75, 0, 0.55], [0, 1.6, 0.4, 0.5]].forEach(([x, y, z, r]) => g.add(mesh(new THREE.SphereGeometry(r, 16, 12), 0x4aa04a, x, y, z)));
  const wound = mesh(new THREE.SphereGeometry(0.17, 12, 10), 0x3a1a0a, 0, 0.9, 0.24); wound.scale.z = 0.4; g.add(wound); const resin = mesh(new THREE.SphereGeometry(0.22, 12, 10), 0x5a2a10, 0, 0.9, 0.2, { roughness: 0.15 }); resin.scale.z = 0.5; g.add(resin);
  g.userData = { wound, resin }; return add(g); }
const tree4 = treeG();
function mushroomG(cap = 0xe0303a) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.3, 10), 0xfff2e0, 0, 0.15, 0));
  const c = mesh(new THREE.SphereGeometry(0.22, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), cap, 0, 0.28, 0); g.add(c); [[0.1, 0.42, 0.1], [-0.12, 0.4, 0.05], [0, 0.38, -0.14]].forEach(p => g.add(mesh(new THREE.SphereGeometry(0.04, 8, 6), 0xffffff, ...p))); return add(g); }
// tronco cortado
function logG(color = 0x9a6a44, inner = 0xe8c090) { const g = new THREE.Group(); const l = mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.2, 18), color, 0, 0.35, 0); l.rotation.z = Math.PI / 2; g.add(l);
  [-1, 1].forEach(s => { const f = mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.02, 18), inner, s * 0.61, 0.35, 0); f.rotation.z = Math.PI / 2; g.add(f); }); return add(g); }
// lingote
function goldBarG() { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.3, 4), new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 0.8, roughness: 0.25 })); m.rotation.y = Math.PI / 4; m.scale.set(1.4, 1, 0.8); m.position.y = 0.15; return add(grp(m)); }
// candado
function lockG(color = 0x3aa05a) { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(0.8, 0.65, 0.3, 3, 0.08), color, 0, 0.33, 0)); g.add(mesh(new THREE.TorusGeometry(0.26, 0.07, 10, 20, Math.PI), 0xb0b0c0, 0, 0.66, 0, { metalness: 0.6 }));
  g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), 0x1a1a1a, 0, 0.35, 0.16).rotateX(Math.PI / 2)); return add(g); }
// trofeo
const trophy4 = add((() => { const g = new THREE.Group(); const gm = { metalness: 0.8, roughness: 0.25 }; g.add(mesh(new THREE.BoxGeometry(0.6, 0.2, 0.6), 0x3a2a1a, 0, 0.1, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.4, 10), 0xffc83a, 0, 0.4, 0, gm)); g.add(mesh(new THREE.CylinderGeometry(0.4, 0.15, 0.55, 20), 0xffc83a, 0, 0.85, 0, gm));
  [-1, 1].forEach(s => g.add(mesh(new THREE.TorusGeometry(0.15, 0.04, 8, 16), 0xffc83a, s * 0.42, 0.9, 0, gm))); return g; })());
// casco de astronauta
const helmet4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.6, 24, 16), 0xffffff, 0, 0.75, 0)); const v = mesh(new THREE.SphereGeometry(0.5, 24, 16, -Math.PI / 2.2, Math.PI / 1.1, Math.PI / 3.5, Math.PI / 2.6), 0x1a2a5a, 0, 0.75, 0.12, { metalness: 0.6, roughness: 0.1 }); g.add(v);
  g.add(mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.2, 24), 0xc0c0c8, 0, 0.12, 0)); return g; })());
// órgano de perfumista (escritorio en escalones con frasquitos)
const organ4 = add((() => { const g = new THREE.Group(); const cols = [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a];
  for (let r = 0; r < 3; r++) { g.add(mesh(new THREE.BoxGeometry(2.4 - r * 0.4, 0.12, 0.45), 0x8a5a34, 0, 0.3 + r * 0.42, -r * 0.4)); g.add(mesh(new THREE.BoxGeometry(2.4 - r * 0.4, 0.3 + r * 0.42, 0.06), 0x6a3a1a, 0, (0.3 + r * 0.42) / 2, -r * 0.4 - 0.2));
    const n = 9 - r * 2; for (let i = 0; i < n; i++) g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 8), cols[(i + r) % 6], -(2.2 - r * 0.4) / 2 + 0.12 + i * ((2.2 - r * 0.4 - 0.24) / (n - 1)), 0.47 + r * 0.42, -r * 0.4, { transparent: true, opacity: 0.85 })); }
  return g; })());
// sobre (encargo)
const envelope4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.2, 0.8, 0.05), 0xfff2d0, 0, 0.4, 0)); const f = new THREE.Shape(); f.moveTo(-0.6, 0); f.lineTo(0.6, 0); f.lineTo(0, -0.42); f.lineTo(-0.6, 0);
  const fl = new THREE.Mesh(new THREE.ShapeGeometry(f), M4(0xf2d8a8, { side: THREE.DoubleSide })); fl.position.set(0, 0.8, 0.03); g.add(fl); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 16), 0xd02a2a, 0, 0.42, 0.04).rotateX(Math.PI / 2)); return g; })());
// rueda de familias (4 gajos)
const wheel4 = add((() => { const g = new THREE.Group(); const cols = [0xff9ad0, 0xffaa3a, 0xb07a4a, 0x7ad0ff];
  cols.forEach((c, i) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.15, 32, 1, false, i * Math.PI / 2 + 0.03, Math.PI / 2 - 0.06), M4(c)); s.rotation.x = Math.PI / 2; g.add(s); });
  g.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 20), 0xffffff, 0, 0, 0).rotateX(Math.PI / 2)); return g; })());
// helecho
function fernG() { const g = new THREE.Group(); for (let f = 0; f < 3; f++) { const fr = new THREE.Group(); fr.rotation.z = (f - 1) * 0.5; fr.position.y = 0.1; g.add(fr);
  fr.add(mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.3, 6), 0x2a8a3a, 0, 0.65, 0)); for (let i = 0; i < 8; i++) [-1, 1].forEach(s => { const l = mesh(new THREE.SphereGeometry(0.12 - i * 0.01, 8, 6), 0x3aaa4a, s * (0.14 - i * 0.008), 0.25 + i * 0.14, 0); l.scale.set(1.6, 0.4, 0.6); fr.add(l); }); } return add(g); }
// isla
const island4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.1, 28), 0x3ab0ff, 0, 0.05, 0)); const s = mesh(new THREE.SphereGeometry(0.8, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xf2d48a, 0, 0.08, 0); s.scale.y = 0.4; g.add(s);
  const tr = mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.0, 8), 0x8a5a34, 0.1, 0.7, 0); tr.rotation.z = -0.2; g.add(tr); for (let i = 0; i < 5; i++) { const l = mesh(new THREE.SphereGeometry(0.3, 10, 6), 0x3aa04a, 0.2 + Math.cos(i * 1.26) * 0.3, 1.2, Math.sin(i * 1.26) * 0.3); l.scale.set(1.3, 0.2, 0.5); l.rotation.y = -i * 1.26; g.add(l); } return g; })());
// caja de perfume con lista
function boxG(color = 0x2a2a4a, label = 'PARFUM') { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.1, 1.6, 0.6, 3, 0.04), color, 0, 0.8, 0));
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#d8ab55'; x.font = '600 52px Georgia, serif'; x.textAlign = 'center'; x.fillText(label, 128, 80);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); p.position.set(0, 0.95, 0.305); g.add(p); return add(g); }
function listTex(lines) { const c = document.createElement('canvas'); c.width = 400; c.height = 560; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 400, 560); x.strokeStyle = '#000'; x.lineWidth = 10; x.strokeRect(5, 5, 390, 550);
  x.fillStyle = '#111'; x.font = '800 36px Inter, Arial, sans-serif'; lines.forEach((l, i) => { x.fillStyle = l.startsWith('!') ? '#e02a4a' : '#111'; x.fillText(l.replace('!', ''), 24, 60 + i * 54); }); return new THREE.CanvasTexture(c); }
// lupa
const loupe4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(0.4, 0.07, 10, 28), 0x2a2a3a)); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.35 })); g.add(gl);
  const h = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.7, 10), 0x8a5a34, 0.45, -0.45, 0); h.rotation.z = Math.PI / 4; g.add(h); return g; })());
// barritas de nivel (porcentaje)
function barG(color) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.6, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })));
  g.children[0].position.y = 0.8; const f = mesh(new THREE.CylinderGeometry(0.2, 0.2, 1, 20), color); f.geometry.translate(0, 0.5, 0); g.add(f); g.add(mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 20), 0x2a2a3a, 0, 0.03, 0)); g.userData.fill = f; return add(g); }
// vaca (cabeza)
const cow4 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.5, 20, 14), 0xffffff, 0, 0.7, 0)); [[-0.25, 0.9, 0.35], [0.3, 0.6, 0.38], [0.1, 1.0, 0.3]].forEach(p => { const s = mesh(new THREE.SphereGeometry(0.15, 10, 8), 0x1a1a1a, ...p); s.scale.z = 0.4; g.add(s); });
  const sn = mesh(new THREE.SphereGeometry(0.28, 16, 10), 0xffa0b0, 0, 0.5, 0.35); sn.scale.set(1.2, 0.8, 0.8); g.add(sn); [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.07, 10, 8), 0x1a1a1a, s * 0.18, 0.85, 0.42)); const h = mesh(new THREE.ConeGeometry(0.07, 0.3, 8), 0xf2e8d0, s * 0.35, 1.18, 0); h.rotation.z = -s * 0.5; g.add(h); }); return g; })());
// matraz de laboratorio
function flaskG(color = 0x9ae08a) { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }))); g.children[0].position.y = 0.4;
  g.add(mesh(new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), color, 0, 0.4, 0)); g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }))); g.children[2].position.y = 0.95; return add(g); }
// número grande que cambia (pre-creado)
function numSet(strs, color = 0xffc83a, size = 0.6) { return strs.map(s => bigT(s, color, size)); }
function showOne(arr, i, x, y, z, s = 1) { arr.forEach((o, k) => { o.visible = k === i; if (k === i) { o.scale.setScalar(s); A(o, x, y, z); } }); }
// ------------------------------------------------------------------ utilería compartida (tanda 5)
// podio con 3 escalones
const podium5 = add((() => { const g = new THREE.Group(); [[0, 0.6, 0xffc83a], [-0.75, 0.4, 0xd0d8e0], [0.75, 0.28, 0xd89a5a]].forEach(([x, h, c]) => g.add(mesh(new THREE.BoxGeometry(0.7, h, 0.6), c, x, h / 2, 0))); return g; })());
function medalG(color) { return add(grp(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 20), color, 0, 0, 0, { metalness: 0.7, roughness: 0.25 }).rotateX(Math.PI / 2), mesh(new THREE.BoxGeometry(0.08, 0.35, 0.02), 0xe02a4a, 0, 0.25, -0.02))); }
// elefante
const elephant5 = add((() => { const g = new THREE.Group(); const c = 0x9aa0b0; const b = mesh(new THREE.SphereGeometry(0.7, 20, 14), c, 0, 0.95, 0); b.scale.set(1.3, 0.9, 0.9); g.add(b);
  [[-0.5, 0.3], [0.5, 0.3], [-0.5, -0.3], [0.5, -0.3]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.6, 12), c, x, 0.3, z)));
  const head = new THREE.Group(); head.position.set(0.85, 1.25, 0); head.add(mesh(new THREE.SphereGeometry(0.45, 18, 12), c));
  [-1, 1].forEach(s => { const e = mesh(new THREE.SphereGeometry(0.4, 14, 10), 0xb0b8c8, -0.1, 0.05, s * 0.42); e.scale.set(0.3, 1, 0.9); head.add(e); head.add(mesh(new THREE.SphereGeometry(0.06, 10, 8), 0x1a1a1a, 0.38, 0.12, s * 0.18)); });
  const trunk = new THREE.Group(); trunk.position.set(0.35, -0.15, 0); head.add(trunk); for (let i = 0; i < 6; i++) { const s = mesh(new THREE.SphereGeometry(0.13 - i * 0.012, 10, 8), c, 0.08 + i * 0.05, -i * 0.12, 0); trunk.add(s); }
  g.add(head); g.userData = { trunk, head }; return g; })());
// polilla
function mothG() { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.1, 0.4, 6, 10), 0x8a6a4a); b.rotation.x = Math.PI / 2; g.add(b);
  const wings = [-1, 1].map(s => { const w = mesh(new THREE.SphereGeometry(0.35, 14, 10), 0xd8c0a0, s * 0.35, 0.05, 0); w.scale.set(1, 0.1, 0.8); g.add(w); return w; });
  [-1, 1].forEach(s => { const a = mesh(new THREE.ConeGeometry(0.12, 0.45, 8), 0x6a4a2a, s * 0.12, 0.25, 0.28); a.rotation.x = 0.9; a.rotation.z = -s * 0.4; a.scale.z = 0.3; g.add(a); }); g.userData.wings = wings; return add(g); }
const moth5 = mothG();
// tiburón
const shark5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.4, 18, 12), 0x7a8aa0, 0, 0, 0); b.scale.set(2.2, 0.8, 0.8); g.add(b);
  g.add(mesh(new THREE.ConeGeometry(0.2, 0.45, 4), 0x7a8aa0, 0, 0.45, 0)); const t = mesh(new THREE.ConeGeometry(0.25, 0.5, 4), 0x7a8aa0, -0.95, 0.1, 0); t.rotation.z = Math.PI / 2; g.add(t);
  const belly = mesh(new THREE.SphereGeometry(0.38, 16, 10), 0xf2f2f2, 0.1, -0.08, 0); belly.scale.set(2, 0.5, 0.7); g.add(belly); [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x1a1a1a, 0.6, 0.08, s * 0.25))); return g; })());
// oso polar
const bear5 = add((() => { const g = new THREE.Group(); const c = 0xf8f8ff; const b = mesh(new THREE.SphereGeometry(0.55, 18, 12), c, 0, 0.65, 0); b.scale.set(1.4, 0.9, 0.9); g.add(b);
  [[-0.45, 0.25], [0.45, 0.25], [-0.45, -0.25], [0.45, -0.25]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.4, 10), c, x, 0.2, z)));
  const h = new THREE.Group(); h.position.set(0.8, 0.85, 0); h.add(mesh(new THREE.SphereGeometry(0.3, 16, 12), c)); const sn = mesh(new THREE.SphereGeometry(0.16, 12, 10), c, 0.25, -0.05, 0); h.add(sn); h.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, 0.4, 0, 0));
  [-1, 1].forEach(s => { h.add(mesh(new THREE.SphereGeometry(0.08, 8, 6), c, -0.05, 0.25, s * 0.18)); h.add(mesh(new THREE.SphereGeometry(0.04, 8, 6), 0x1a1a1a, 0.18, 0.1, s * 0.12)); }); g.add(h); return g; })());
const ice5 = add(mesh(new RoundedBoxGeometry(2.6, 0.2, 1.5, 3, 0.06), 0xd8f0ff, 0, 0.1, 0));
const seal5 = add(grp(mesh(new THREE.CapsuleGeometry(0.15, 0.4, 6, 10), 0x8a8a9a, 0, 0.15, 0).rotateZ(Math.PI / 2), mesh(new THREE.SphereGeometry(0.03, 6, 6), 0x111111, 0.3, 0.2, 0.08)));
// rata
const rat5 = add((() => { const g = new THREE.Group(); const c = 0x9a8a7a; const b = mesh(new THREE.SphereGeometry(0.3, 16, 12), c, 0, 0.3, 0); b.scale.set(1.6, 0.9, 0.9); g.add(b);
  g.add(mesh(new THREE.ConeGeometry(0.18, 0.4, 12), c, 0.6, 0.32, 0).rotateZ(-Math.PI / 2)); g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xff9ab0, 0.8, 0.32, 0));
  [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.1, 10, 8), 0xffb0c0, 0.35, 0.55, s * 0.15)); g.add(mesh(new THREE.SphereGeometry(0.03, 6, 6), 0x111111, 0.55, 0.4, s * 0.1)); });
  const t = mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.8, 6), 0xffb0c0, -0.75, 0.25, 0); t.rotation.z = 1.2; g.add(t); g.add(mesh(new THREE.BoxGeometry(0.4, 0.2, 0.62), 0xff8a3a, 0, 0.42, 0)); return g; })());
const mine5 = add(grp(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16), 0x4a5a3a, 0, 0.05, 0), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 10), 0xe02a4a, 0, 0.12, 0)));
// cama
const bed5 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.6, 0.35, 2.2), 0x8a5a34, 0, 0.18, 0)); g.add(mesh(new RoundedBoxGeometry(1.5, 0.2, 2.1, 3, 0.08), 0xffffff, 0, 0.45, 0));
  g.add(mesh(new RoundedBoxGeometry(1.0, 0.18, 0.45, 3, 0.08), 0xf2f2ff, 0, 0.62, -0.75)); g.add(mesh(new THREE.BoxGeometry(1.6, 0.9, 0.12), 0x8a5a34, 0, 0.6, -1.1));
  g.add(mesh(new RoundedBoxGeometry(1.55, 0.14, 1.3, 3, 0.06), 0x7a9aff, 0, 0.6, 0.35)); return g; })());
// alarma de humo
const alarm5 = add(grp(mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.15, 24), 0xffffff, 0, 0, 0), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), 0xe02a4a, 0, -0.09, 0, { emissive: 0xff0000, emissiveIntensity: 0.3 })));
const smoke5 = puffSet(12, 0x8a8a98, 0.14);
// pirámide, barca, ánfora
const pyramid5 = add((() => { const m = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.3, 4), M4(0xe8c070)); m.position.y = 0.65; m.rotation.y = Math.PI / 4; return grp(m); })());
const boat5 = add((() => { const g = new THREE.Group(); const h = mesh(new THREE.SphereGeometry(0.8, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xd8a030, 0, 0.35, 0, { metalness: 0.4 }); h.scale.set(1.6, 0.6, 0.6); g.add(h);
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8), 0x8a5a34, 0, 1.1, 0)); const s = mesh(new THREE.PlaneGeometry(1.1, 0.9), 0x9a3ac0, 0.02, 1.25, 0, { side: THREE.DoubleSide }); s.rotation.y = Math.PI / 2; g.add(s); return g; })());
function amphoraG(c = 0xc0703a) { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.3, 16, 12), c, 0, 0.4, 0); b.scale.y = 1.3; g.add(b); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.3, 12), c, 0, 0.85, 0)); g.add(mesh(new THREE.ConeGeometry(0.12, 0.2, 12), c, 0, 0.05, 0).rotateX(Math.PI));
  [-1, 1].forEach(s => g.add(mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12, Math.PI), c, s * 0.15, 0.85, 0).rotateZ(-s * Math.PI / 2))); return add(g); }
const shovel5 = add(grp(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), 0x8a5a34, 0, 0.7, 0), mesh(new THREE.BoxGeometry(0.28, 0.32, 0.04), 0xa0a0b0, 0, 0.1, 0, { metalness: 0.5 })));
const dates5 = Array.from({ length: 5 }, () => { const d = mesh(new THREE.SphereGeometry(0.1, 10, 8), 0x6a2a10); d.scale.y = 1.5; return add(d); });
const cinnamon5 = [0, 1].map(() => add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 10), 0x9a4a1a)));
const resin5 = Array.from({ length: 4 }, () => add(mesh(new THREE.DodecahedronGeometry(0.1, 0), 0xc0801a, 0, 0, 0, { roughness: 0.2 })));
// máscara de pico + sombrero (para ponerle a un personaje)
const beak5 = add((() => { const g = new THREE.Group(); const c = mesh(new THREE.ConeGeometry(0.28, 1.1, 16), 0xe8d8b0, 0, 0, 0.55); c.rotation.x = Math.PI / 2 + 0.25; g.add(c);
  [-1, 1].forEach(s => { const l = mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 16), 0x1a1a1a, s * 0.3, 0.1, 0.05); g.add(l); g.add(new THREE.Mesh(new THREE.CircleGeometry(0.15, 16), new THREE.MeshStandardMaterial({ color: 0xc8e0ff, metalness: 0.5 }))); g.children[g.children.length - 1].position.set(s * 0.3, 0.1, 0.07); }); return g; })());
const hat5 = add(grp(mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.05, 24), 0x1a1a1a, 0, 0, 0), mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.5, 20), 0x1a1a1a, 0, 0.27, 0)));
const cape5 = add(mesh(new THREE.ConeGeometry(0.95, 1.6, 20, 1, true), 0x2a2a2a, 0, 0, 0, { side: THREE.DoubleSide }));
function doctorOn(b, s) { const p = b.position, y = b.userData.body.position.y * s; beak5.visible = hat5.visible = cape5.visible = true;
  beak5.scale.setScalar(s); beak5.position.copy(p).add(V(0, 1.45 * s + y, 0.55 * s)); beak5.rotation.y = b.rotation.y;
  hat5.scale.setScalar(s); hat5.position.copy(p).add(V(0, 2.05 * s + y, 0)); cape5.scale.setScalar(s); cape5.position.copy(p).add(V(0, 0.85 * s + y, 0)); }
const pomander5 = add(grp(mesh(new THREE.SphereGeometry(0.3, 18, 12), 0xffc83a, 0, 0, 0, { metalness: 0.7, roughness: 0.25 }), ...Array.from({ length: 6 }, (_, i) => mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, Math.cos(i) * 0.26, Math.sin(i * 2) * 0.15, Math.sin(i) * 0.26)), mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.8, 4), 0x8a8a9a, 0, 0.55, 0)));
const flea5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.3, 14, 10), 0x6a3a1a, 0, 0.4, 0); b.scale.set(0.8, 1, 1.3); g.add(b);
  for (let i = 0; i < 3; i++) [-1, 1].forEach(s => { const l = mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.5, 6), 0x4a2a10, s * 0.25, 0.2, -0.2 + i * 0.2); l.rotation.z = s * 0.6; g.add(l); });
  g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xffffff, 0.12, 0.55, 0.32)); return g; })());
const vinegar5 = add(grp(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 16), 0xd8c070, 0, 0.4, 0, { transparent: true, opacity: 0.85 }), mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.25, 10), 0xd8c070, 0, 0.9, 0), mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 10), 0x8a5a34, 0, 1.06, 0)));
// orquídea de vainilla
const orchid5 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.4, 8), 0x3a9a3a, 0, 0.7, 0));
  [0.4, 0.8].forEach((y, i) => { const l = mesh(new THREE.SphereGeometry(0.22, 10, 8), 0x3aaa4a, (i ? -1 : 1) * 0.2, y, 0); l.scale.set(1.4, 0.3, 0.6); g.add(l); });
  const fl = new THREE.Group(); fl.position.set(0, 1.45, 0.05); for (let i = 0; i < 5; i++) { const p = mesh(new THREE.SphereGeometry(0.18, 10, 8), 0xf8f0b0, Math.cos(i / 5 * 6.28) * 0.18, Math.sin(i / 5 * 6.28) * 0.18, 0); p.scale.set(1, 0.6, 0.2); p.rotation.z = i / 5 * 6.28; fl.add(p); }
  fl.add(mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.2, 10), 0xf2d040, 0, 0, 0.1).rotateX(Math.PI / 2)); g.add(fl);
  const pods = [0, 1, 2].map(i => { const p = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), 0x5a9a3a, 0.25 + i * 0.07, 0.9, 0.1); p.rotation.z = 0.15; g.add(p); return p; }); g.userData = { fl, pods }; return g; })());
const pod5 = add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), 0x3a1a0a));
const bee5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.15, 12, 10), 0xffc83a); b.scale.set(1.4, 1, 1); g.add(b); [-0.06, 0.08].forEach(x => g.add(mesh(new THREE.TorusGeometry(0.13, 0.03, 6, 14), 0x1a1a1a, x, 0, 0).rotateY(Math.PI / 2)));
  [-1, 1].forEach(s => { const w = mesh(new THREE.SphereGeometry(0.12, 10, 8), 0xe8f4ff, 0, 0.14, s * 0.1, { transparent: true, opacity: 0.7 }); w.scale.set(0.6, 0.2, 1); g.add(w); }); return g; })());
const ship5 = add((() => { const g = new THREE.Group(); const h = mesh(new THREE.BoxGeometry(1.6, 0.35, 0.6), 0x8a5a34, 0, 0.2, 0); g.add(h); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 6), 0x6a3a1a, 0, 0.95, 0));
  const s = mesh(new THREE.PlaneGeometry(0.8, 0.8), 0xffffff, 0.03, 1.0, 0, { side: THREE.DoubleSide }); s.rotation.y = Math.PI / 2; g.add(s); return g; })());
const wand5 = add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 6), 0xd8b080));
// castor, civeta, damán
const beaver5 = add((() => { const g = new THREE.Group(); const c = 0x8a5a34; const b = mesh(new THREE.SphereGeometry(0.45, 16, 12), c, 0, 0.5, 0); b.scale.set(1, 1.15, 0.9); g.add(b);
  g.add(mesh(new THREE.SphereGeometry(0.3, 14, 10), c, 0, 1.05, 0.1)); g.add(mesh(new THREE.BoxGeometry(0.16, 0.12, 0.04), 0xffffff, 0, 0.92, 0.38)); [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, s * 0.12, 1.12, 0.36)); g.add(mesh(new THREE.SphereGeometry(0.07, 8, 6), c, s * 0.24, 1.3, 0.05)); });
  g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x2a1a0a, 0, 1.02, 0.4)); const t = mesh(new THREE.BoxGeometry(0.45, 0.06, 0.6), 0x4a3a2a, 0, 0.08, -0.5); g.add(t); return g; })());
const civet5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.22, 0.7, 6, 12), 0xb0a080, 0, 0.45, 0); b.rotation.z = Math.PI / 2; g.add(b);
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, -0.35 + i * 0.17, 0.58 + (i % 2) * 0.05, 0.18));
  const h = mesh(new THREE.ConeGeometry(0.2, 0.4, 12), 0xb0a080, 0.62, 0.5, 0); h.rotation.z = -Math.PI / 2; g.add(h); g.add(mesh(new THREE.SphereGeometry(0.2, 12, 10), 0x2a2a2a, 0.42, 0.52, 0));
  [-1, 1].forEach(s => g.add(mesh(new THREE.ConeGeometry(0.07, 0.15, 8), 0xb0a080, 0.45, 0.72, s * 0.1)));
  [[-0.3, 0.12], [0.3, 0.12], [-0.3, -0.12], [0.3, -0.12]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), 0x2a2a2a, x, 0.15, z)));
  const t = mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.7, 8), 0x2a2a2a, -0.7, 0.55, 0); t.rotation.z = 1.0; g.add(t); return g; })());
const hyrax5 = add((() => { const g = new THREE.Group(); const c = 0x9a7a5a; const b = mesh(new THREE.SphereGeometry(0.35, 16, 12), c, 0, 0.35, 0); b.scale.set(1.3, 0.9, 1); g.add(b);
  g.add(mesh(new THREE.SphereGeometry(0.22, 14, 10), c, 0.4, 0.5, 0)); [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.04, 6, 6), 0x111111, 0.58, 0.56, s * 0.09)); g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), c, 0.35, 0.7, s * 0.12)); });
  g.add(mesh(new THREE.SphereGeometry(0.04, 6, 6), 0x2a1a0a, 0.62, 0.48, 0)); return g; })());
const rock5 = add((() => { const g = new THREE.Group(); [0x8a7a6a, 0x6a4a2a, 0x9a8a7a, 0x5a3a1a].forEach((c, i) => g.add(mesh(new THREE.CylinderGeometry(1.0 - i * 0.12, 1.05 - i * 0.12, 0.18, 12), c, 0, 0.09 + i * 0.18, 0))); return g; })());
// decants y pipeta
const decants5 = [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a].map(c => add(grp(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })),
  mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.4, 14), c, 0, -0.05, 0), mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10), 0xc0c0c8, 0, 0.33, 0, { metalness: 0.6 })).translateY(0)));
decants5.forEach(d => d.children.forEach(m => m.position.y += 0.28));
const pipette5 = add(grp(mesh(new THREE.CylinderGeometry(0.04, 0.02, 0.9, 8), 0xe8f4ff, 0, 0, 0, { transparent: true, opacity: 0.6 }), mesh(new THREE.SphereGeometry(0.09, 10, 8), 0xe02a4a, 0, 0.5, 0)));
const kit5 = add(grp(mesh(new RoundedBoxGeometry(1.4, 0.25, 0.8, 3, 0.05), 0x2a2a4a, 0, 0.13, 0), ...[0, 1, 2, 3, 4].map(i => mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 10), [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff][i], -0.5 + i * 0.25, 0.4, 0))));
const priceTag5 = cartel(['$ 9 9 9', ''], 1.1, 0.55);
// globo terráqueo simple
const globe5 = add(grp(mesh(new THREE.SphereGeometry(0.7, 24, 16), 0x3a8ae0, 0, 0, 0), ...[[0.3, 0.3, 0.55], [-0.4, 0.1, 0.55], [0.1, -0.35, 0.6], [-0.2, 0.45, 0.45]].map(p => { const m = mesh(new THREE.SphereGeometry(0.22, 10, 8), 0x5ac05a, ...p); m.scale.z = 0.4; return m; })));
// queso con calcetín
const cheese5 = add(grp(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 3), 0xffd23a, 0, 0.18, 0), mesh(new THREE.SphereGeometry(0.07, 8, 6), 0xe0b020, 0.1, 0.36, 0.1), mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xe0b020, -0.15, 0.36, -0.05)));
const sock5 = add(grp(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.6, 12), 0xffffff, 0, 0.5, 0), mesh(new THREE.CapsuleGeometry(0.15, 0.25, 6, 10), 0xffffff, 0.15, 0.18, 0).rotateZ(Math.PI / 2), mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), 0xe02a4a, 0, 0.75, 0)));
// ------------------------------------------------------------------ personajes-frasco (tanda 6): frascos de perfume con ojos
// Misma «cara» que los personajes anteriores (ojos a 1.62, cejas a 1.92), así funcionan con setBuddy() y bud().
// forma: 'cuadrado' | 'redondo' | 'alto' | 'gota' | 'mini' ; tapa: 'cubo' | 'bola' | 'corona' | 'alta'
function makeBottleChar(color, forma = 'cuadrado', tapa = 'cubo', capColor = 0x1a1622, banda = 0xffffff) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 });
  let geo, cy = 1.05, front = 0.47, half = 0.7, top = 1.92;
  if (forma === 'redondo') { geo = new THREE.SphereGeometry(0.88, 40, 28); cy = 1.12; front = 0.72; half = 0.86; top = 1.98; }
  else if (forma === 'alto') { geo = new THREE.CylinderGeometry(0.58, 0.62, 1.95, 40); cy = 1.12; front = 0.6; half = 0.6; top = 2.1; }
  else if (forma === 'gota') { geo = new THREE.SphereGeometry(0.8, 40, 28); geo.scale(1, 1.15, 1); cy = 1.08; front = 0.65; half = 0.8; top = 2.0; }
  else if (forma === 'mini') { geo = new RoundedBoxGeometry(1.25, 1.55, 0.8, 5, 0.22); cy = 1.08; front = 0.41; half = 0.62; top = 1.86; }
  else geo = new RoundedBoxGeometry(1.45, 1.75, 0.9, 6, 0.2);
  const torso = new THREE.Mesh(geo, mat); torso.position.y = cy; body.add(torso);
  // brillo de vidrio y etiqueta (banda) bajo la cara
  const shine = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.9, 0.02), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })); shine.position.set(-half * 0.62, cy + 0.05, front + 0.02); body.add(shine);
  const lab = new THREE.Mesh(new THREE.BoxGeometry(half * 1.25, 0.2, 0.03), new THREE.MeshStandardMaterial({ color: banda })); lab.position.set(0, cy - 0.5, front + 0.01); body.add(lab);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.26, 24), GOLD); neck.position.y = top + 0.08; body.add(neck);
  const capM = new THREE.MeshPhysicalMaterial({ color: capColor, roughness: 0.25, clearcoat: 1 });
  let cap;
  if (tapa === 'bola') { cap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 20), capM); cap.position.y = top + 0.5; }
  else if (tapa === 'alta') { cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.8, 24), capM); cap.position.y = top + 0.6; }
  else if (tapa === 'corona') { cap = new THREE.Group(); cap.position.y = top + 0.3; cap.add(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 20), capM));
    for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 8), capM); const a = i / 5 * 6.28; sp.position.set(Math.cos(a) * 0.3, 0.22, Math.sin(a) * 0.3); cap.add(sp); } }
  else { cap = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.55, 0.7, 4, 0.08), capM); cap.position.y = top + 0.45; }
  cap.userData.y0 = cap.position.y; body.add(cap);
  const eyes = [], pupils = [], brows = [];
  [-1, 1].forEach(s => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 16), WHITE); e.position.set(s * 0.27, 1.62, front - 0.06); e.scale.z = 0.6; body.add(e); eyes.push(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), BLACK); p.position.set(s * 0.27, 1.62, front + 0.06); body.add(p); pupils.push(p);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.05), BLACK); br.position.set(s * 0.27, 1.92, front - 0.02); body.add(br); brows.push(br);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), new THREE.MeshStandardMaterial({ color: 0xff7aa8, roughness: 0.6, transparent: true, opacity: 0.8 }));
    ch.position.set(s * 0.46, 1.4, front - 0.08); ch.scale.set(1, 0.6, 0.3); body.add(ch);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 24, Math.PI), BLACK); smile.rotation.z = Math.PI; smile.position.set(0, 1.4, front + 0.04); body.add(smile);
  const frown = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 24, Math.PI), BLACK); frown.position.set(0, 1.28, front + 0.04); body.add(frown);
  const oMouth = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), BLACK); oMouth.scale.set(1, 1.3, 0.5); oMouth.position.set(0, 1.32, front + 0.05); body.add(oMouth);
  const arms = [-1, 1].map(s => {
    const piv = new THREE.Group(); piv.position.set(s * (half - 0.02), 1.2, 0); body.add(piv);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.38, 6, 12), mat); a.position.set(s * 0.12, -0.27, 0); piv.add(a);
    piv.rotation.z = s * 0.35; return piv;
  });
  const hand = new THREE.Group(); hand.position.set(0.18, -0.55, 0.1); arms[1].add(hand);
  const nose = new THREE.Group();
  { const tipN = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.35, clearcoat: 1 }));
    tipN.scale.set(1.15, 0.9, 1.0); nose.add(tipN); [-1, 1].forEach(s2 => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), BLACK); n.position.set(s2 * 0.06, -0.07, 0.11); n.scale.set(1.2, 0.6, 0.6); nose.add(n); }); }
  nose.position.set(0, 1.48, front + 0.12); nose.visible = false; body.add(nose);
  // brazos más cortos en el mini
  if (forma === 'mini') g.scale.setScalar(0.85);
  g.userData = { body, eyes, pupils, brows, smile, frown, oMouth, arms, hand, mat, nose, cap };
  return add(g);
}
// reparto: cada uno con su personalidad
const ROSA = makeBottleChar(0xff8fc0, 'redondo', 'bola', 0xffd23a);          // curiosa, pregunta todo
const CITRO = makeBottleChar(0xffd84a, 'alto', 'alta', 0x3aa05a);            // inquieto, fresco
const AMBAR = makeBottleChar(0xe0902a, 'cuadrado', 'corona', 0xffc83a);      // elegante, sabe mucho
const AQUA = makeBottleChar(0x6fc8ff, 'gota', 'bola', 0x2a5ad8);             // tranquilo
const OUD = makeBottleChar(0x6a3a8a, 'alto', 'cubo', 0x1a1622, 0xffc83a);     // misterioso
const MINI = makeBottleChar(0x9ae08a, 'mini', 'cubo', 0x2a2a3a);            // el pequeño (decant)
const CAST = [ROSA, CITRO, AMBAR, AQUA, OUD, MINI];
// ch: personaje; o: opciones de setBuddy; por defecto respira y parpadea
function bot(ch, x, z, s, T, o = {}, c = DUO2) { return bud(ch, x, z, s, T, { hop: hopF(T + x, 2.6, 0.06), ...o }, c); }
// olor que sale del frasco del personaje (desde la tapa)
function sprayFrom(ch, t, t0, dir = V(1, 0.4, 0.3), tint = [1, 0.8, 0.95]) { const p = ch.position.clone().add(V(0, (2.3) * ch.scale.x, 0)); setMist(t, p, dir.normalize(), t0, tint); }
// ================================================================== INGREDIENTES HECHOS POR LEVADURAS (personajes-frasco)
Object.assign(PALG, { y1: [0xffd23a, 0xff8a3a], y2: [0x9ae08a, 0x3aa05a], y3: [0x7ad0ff, 0x3a8ae0], y4: [0xffb06a, 0xc0603a], y5: [0xffe0a0, 0xe0a050], y6: [0xff9ad0, 0xe0508a] });
function yeastG() { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.4, 20, 14), 0xf2e08a, 0, 0.42, 0)); g.add(mesh(new THREE.SphereGeometry(0.18, 14, 10), 0xf2e08a, 0.32, 0.72, 0));
  [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.09, 12, 8), 0xffffff, s * 0.13, 0.52, 0.33)); g.add(mesh(new THREE.SphereGeometry(0.045, 8, 6), 0x111111, s * 0.13, 0.52, 0.41)); });
  const sm = mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12, Math.PI), 0x111111, 0, 0.38, 0.38); sm.rotation.z = Math.PI; g.add(sm); return add(g); }
const yeasts = Array.from({ length: 5 }, () => yeastG());
const bread = add(grp(mesh(new THREE.CapsuleGeometry(0.35, 0.7, 8, 16), 0xd89a4a, 0, 0.4, 0).rotateZ(Math.PI / 2), ...[-0.25, 0, 0.25].map(x => mesh(new THREE.BoxGeometry(0.05, 0.05, 0.5), 0xb0702a, x, 0.72, 0))));
const beer = add(grp(mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.8, 18), 0xffc83a, 0, 0.4, 0, { transparent: true, opacity: 0.9 }), mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.15, 18), 0xffffff, 0, 0.85, 0), mesh(new THREE.TorusGeometry(0.18, 0.05, 8, 14), 0xffc83a, 0.38, 0.45, 0)));
const sugar = Array.from({ length: 4 }, () => add(mesh(new RoundedBoxGeometry(0.22, 0.22, 0.22, 2, 0.03), 0xffffff)));
const molY = Array.from({ length: 3 }, () => moleculeG([0xffd23a, 0xff9ad0, 0x9ae08a]));
const whaleY = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.6, 18, 12), 0x5a6a8a); b.scale.set(1.8, 0.9, 0.9); g.add(b); const t = mesh(new THREE.ConeGeometry(0.3, 0.5, 4), 0x5a6a8a, -1.2, 0.15, 0); t.rotation.z = Math.PI / 2; g.add(t);
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, 0.85, 0.15, s * 0.35))); return g; })());
const cane = add(grp(...[-0.25, 0, 0.25].map(x => mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.6, 10), 0x8ac05a, x, 0.8, 0)), ...[-0.25, 0.25].map(x => { const l = mesh(new THREE.SphereGeometry(0.25, 10, 6), 0x3aa04a, x, 1.65, 0); l.scale.set(0.4, 1.4, 0.2); return l; })));
const oranges = Array.from({ length: 4 }, () => add(grp(mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xf29a2e), mesh(new THREE.CircleGeometry(0.27, 16), 0xffc870, 0, 0.001, 0).rotateX(-Math.PI / 2))));
const trash6 = add(grp(mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.8, 16), 0x6a7a8a, 0, 0.4, 0, { metalness: 0.4 }), mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 16), 0x5a6a7a, 0, 0.84, 0)));
const rice = add(grp(mesh(new THREE.SphereGeometry(0.45, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xe0e0f0), ...Array.from({ length: 12 }, (_, i) => { const r = mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xfff8e8, Math.cos(i * 2.4) * 0.25, 0.02, Math.sin(i * 2.4) * 0.25); r.scale.set(1.8, 0.7, 0.7); return r; })));
const vanY = add(ING.vainilla());
const natTag = plaqueG(['NATURAL', ''], '#3ac06a', '#ffffff', 0.9, 0.4);
function yeastsOn(t, T, t0, c = DUO2, n = 5, r = 0.9, y = 0.18) { yeasts.forEach((g, i) => { if (i >= n) return; P(g, t, t0 + i * 0.1, 0.55); const a = i / n * 6.28 + T * 0.4; A(g, Math.cos(a) * r, y + Math.abs(Math.sin(T * 4 + i)) * 0.1, Math.sin(a) * 0.4 + 0.2, c); g.rotation.y = -a + Math.PI / 2; }); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.cerveza ?? d * 0.25, tp = cue.perfume ?? d * 0.45, td = cue.diminutos ?? d * 0.75;
    ped(DUO2);
    P(bread, t, 0.05, 0.7); A(bread, -0.75, 0.18, 0.2); P(beer, t, tc - 0.3, 0.7); A(beer, 0, 0.18, 0.2);
    if (t > tp - 0.3) bot(ROSA, 0.75, 0.2, 0.35, T, { look: [-0.6, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.1) });
    if (t > td - 0.3) { yeasts.forEach((g, i) => { if (i > 2) return; P(g, t, td - 0.3 + i * 0.12, 0.35); A(g, -0.6 + i * 0.6, 1.4 + 0.1 * Math.sin(T * 3 + i), 0.5); }); }
    return shot('y1', 7.2, 1.2);
  },
  levaduras(t, d, cue, T) {
    const ta = cue.azucar ?? d * 0.25, tf = cue.fabrican ?? d * 0.45, tco = cue.cocina ?? d * 0.75;
    ped(DUO2);
    yeastsOn(t, T, 0.05, DUO2, 5, 0.9);
    if (t > ta - 0.3 && t < tf + 0.5) sugar.forEach((s, i) => { const k = clamp((t - ta + 0.3 - i * 0.12) / 0.7); s.visible = k > 0 && k < 1; A(s, Math.cos(i * 1.6) * 0.9 * (1 - k), 2.0 - k * 1.6, 0.3); s.rotation.set(T, T, 0); });
    if (t > tf - 0.3) molY.forEach((m, i) => { P(m, t, tf - 0.3 + i * 0.2, 0.3); const a = (T * 0.4 + i / 3) % 1; A(m, -0.6 + i * 0.6, 0.8 + a * 1.3, 0.3); m.rotation.y = T; });
    if (t > tco - 0.3) bot(AMBAR, 0.95, 0.7, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'smile', eye: 0.8 });
    return shot('y5', 7.2, 1.2);
  },
  ambar(t, d, cue, T) {
    const tb = cue.ballena ?? d * 0.3, tc = cue.cana ?? d * 0.65, tn = cue.ninguno ?? d * 0.85;
    if (t >= tb) { ped(DUO2); ped(DUO3, true);
      whaleY.visible = true; whaleY.scale.setScalar(0.45); A(whaleY, 0, 0.6, 0); bot(OUD, 0.85, 0.2, 0.32, T, { look: [-0.6, 0], rotY: -0.5, mood: 'frown', brow: 0.6 });
      if (t > tc - 0.3) { P(cane, t, tc - 0.3, 0.6); A(cane, -0.4, 0.18, 0, DUO3); yeastsOn(t, T, tc - 0.2, DUO3, 3, 0.7); bot(OUD, 0.7, 0.2, 0.32, T, { look: [-0.6, 0], rotY: -0.5, mood: 'smile' }, DUO3); }
      if (t > tn - 0.3) setHearts(t, DUO2.clone().add(V(0, 1.0, 0.3)), tn - 0.3, 3, 0.3);
      return splitShot('y3', 'y2', 7.6, 0.8); }
    ped(DUO2); bot(AQUA, -0.4, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile' }); setHearts(t, DUO2.clone().add(V(-0.4, 1.4, 0.3)), 0.3, 3, 0.3);
    flowers7.forEach((f, i) => { P(f, t, 0.2 + i * 0.1, 0.4); A(f, 0.4 + i * 0.3, 0.4, 0.3 - (i % 2) * 0.3); }); return shot('y2', 7.0, 1.2);
  },
  reciclar(t, d, cue, T) {
    const tn = cue.naranja ?? d * 0.25, ti = cue.ingredientes ?? d * 0.55, tb = cue.basura ?? d * 0.75, tf = cue.frasco ?? d * 0.9;
    ped(DUO2);
    if (t < ti - 0.3) { P(trash6, t, 0.05, 0.8); A(trash6, -0.5, 0.18, 0.1); oranges.forEach((o, i) => { P(o, t, tn - 0.3 + i * 0.1, 0.8); A(o, 0.3 + (i % 2) * 0.45, 0.25, 0.3 - Math.floor(i / 2) * 0.5); });
      bot(CITRO, 0.95, 0.7, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.5 }); return shot('y4', 7.0, 1.2); }
    P(still4, t, ti - 0.3, 0.8); A(still4, -0.4, 0.18, -0.1); oranges.forEach((o, i) => { if (i > 1) return; o.visible = true; o.scale.setScalar(0.7); A(o, -1.0 + i * 0.25, 0.25, 0.5); });
    if (t > tf - 0.3) bot(CITRO, 0.65, 0.4, 0.42, T, { look: [-0.5, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.12) }); else if (t > tb - 0.3) { P(trash6, t, tb - 0.3, 0.6); A(trash6, 0.7, 0.18, 0.2); }
    return shot('y4', 7.0, 1.2);
  },
  vainilla(t, d, cue, T) {
    const tv = cue.vainilla ?? d * 0.1, ta = cue.arroz ?? d * 0.45, tl = cue.legal ?? d * 0.7, tm = cue.microbio ?? d * 0.88;
    ped(DUO2);
    if (t < ta - 0.3) { P(vanY, t, tv - 0.2, 1.0); A(vanY, 0.55, 0.5, 0.2); vanY.rotation.y = T * 0.5; bot(ROSA, -0.5, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); ROSA.userData.nose.visible = true; return shot('y5', 7.0, 1.2); }
    if (t < tm - 0.3) { P(rice, t, ta - 0.3, 1.0); A(rice, -0.5, 0.6, 0.2); yeastsOn(t, T, ta, DUO2, 3, 0.5, 0.18); P(vanY, t, ta + 0.6, 0.8); A(vanY, 0.6, 0.5, 0.2);
      if (t > tl - 0.3) { P(natTag, t, tl - 0.3, 0.8); A(natTag, 0.6, 1.5, 0.4); } return shot('y5', 7.2, 1.2); }
    bot(ROSA, -0.45, 0.3, 0.5, T, { look: [0.6, -0.2], rotY: 0.4, mood: 'smile', eye: 0.9 }); const y = yeasts[0]; P(y, t, tm - 0.3, 0.7); A(y, 0.55, 0.18 + Math.abs(Math.sin(T * 5)) * 0.15, 0.3);
    setHearts(t, DUO2.clone().add(V(0.1, 1.1, 0.4)), tm - 0.2, 3, 0.3);
    return shot('y6', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    yeastsOn(t, T, 0.05, DUO2, 5, 1.0); bot(AMBAR, 0, -0.1, 0.45, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.5 });
    const ts = cue.sabias ?? d * 0.5; if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.4); }
    return shot('y1', 7.2, 1.2);
  },
};
const flowers7 = [add(ING.rosa()), add(ING.jazmin())];
const _resetY6 = resetWorld;
resetWorld = function () { _resetY6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
// ------------------------------------------------------------------ convertir todo a sombreado de cómic (toon) con contorno negro
const gradientMap = (() => { const d = new Uint8Array([90, 175, 255]); const tx = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); tx.minFilter = tx.magFilter = THREE.NearestFilter; tx.needsUpdate = true; return tx; })();
const toonCache = new Map();
function toToon(m) {
  if (!m || m.isMeshBasicMaterial || m.isShaderMaterial || m.isMeshToonMaterial) return m;
  if (toonCache.has(m)) return toonCache.get(m);
  const glass = (m.transmission ?? 0) > 0.3;
  const t = new THREE.MeshToonMaterial({ color: glass ? new THREE.Color(0xeaf6ff) : m.color ? m.color.clone() : new THREE.Color(0xffffff), map: m.map || null, gradientMap,
    transparent: glass || m.transparent, opacity: glass ? 0.5 : m.opacity, side: m.side, emissive: m.emissive ? m.emissive.clone() : new THREE.Color(0), emissiveIntensity: Math.min(0.25, m.emissiveIntensity ?? 0) });
  if (glass) { t.depthWrite = false; t.userData.outlineParameters = { visible: false }; }
  // que los cambios de color por escena (líquidos) sigan funcionando: compartir el mismo objeto de color
  if (m.color && !glass) t.color = m.color; if (m.emissive) t.emissive = m.emissive;
  toonCache.set(m, t); return t;
}
scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) o.material = Array.isArray(o.material) ? o.material.map(toToon) : toToon(o.material); });
sky.material.userData.outlineParameters = { visible: false };
ground.material.userData.outlineParameters = { visible: false };
scene.environmentIntensity = 0.25;
// sin sombras proyectadas (con sombreado de cómic se veían como parches que parpadeaban):
// en su lugar, una sombrita redonda fija bajo cada personaje, y pedestales claros con volumen
renderer.shadowMap.enabled = false;
scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.castShadow = false; o.receiveShadow = false; } });
pedestal.material.color.set(0xffffff); pedestal.material.emissive.set(0x000000);
ground.material.color.set(0xcdbfa8);
// el contorno del pedestal visto casi de lado se rompía y titilaba: se cambia por un aro negro sólido en la orilla
pedestal.material.userData.outlineParameters = { visible: false };
const pedRingGeo = new THREE.TorusGeometry(1.6, 0.035, 10, 160); pedRingGeo.rotateX(Math.PI / 2);
const pedRingBot = new THREE.TorusGeometry(1.75, 0.035, 10, 160); pedRingBot.rotateX(Math.PI / 2);
const ringMat = new THREE.MeshBasicMaterial({ color: 0x111111 }); ringMat.userData.outlineParameters = { visible: false };
[pedestal, pedestal2].forEach(pd => { const a = new THREE.Mesh(pedRingGeo, ringMat); a.position.y = 0.09; pd.add(a); const b = new THREE.Mesh(pedRingBot, ringMat); b.position.y = -0.085; pd.add(b); });
const blobGeo = new THREE.CircleGeometry(0.7, 40); blobGeo.rotateX(-Math.PI / 2);
const blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false });
blobMat.userData.outlineParameters = { visible: false };
const blobs = [you, pal].map(() => { const m = new THREE.Mesh(blobGeo, blobMat); m.renderOrder = 1; scene.add(m); return m; });
function updateBlobs() { [you, pal].forEach((b, i) => { const m = blobs[i]; m.visible = b.visible;
  if (!b.visible) return; const p = b.position; const onPed = [pedestal, pedestal2].some(pd => pd.visible && Math.hypot(p.x - pd.position.x, p.z - pd.position.z) < 1.65);
  m.position.set(p.x, (onPed ? 0.2 : 0.02), p.z); m.scale.setScalar(b.scale.x * (1 - 0.25 * Math.min(1, (b.userData.body.position.y || 0) * 2))); }); }
const outline = new OutlineEffect(renderer, { defaultThickness: 0.0045, defaultColor: [0, 0, 0], defaultAlpha: 1 });

function segAt(t) {
  const S = timeline.segments;
  for (let i = 0; i < S.length; i++) if (t < S[i].end || i === S.length - 1) return S[i];
}
function applyPal(name) { const p = PALG[name] || PALG.gancho; skyMat.uniforms.top.value.set(p[0]); skyMat.uniforms.bot.value.set(p[1]); scene.fog.color.set(p[1]); }
function place(shot, t, lt, aspect) {
  camera.aspect = aspect;
  camera.position.copy(shot.pos);   // sin temblor de cámara en mano: la base grande se veía vibrar
  camera.fov = shot.fov * (1 - 0.07 * (1 - easeOut(lt / 0.45)));
  camera.updateProjectionMatrix(); camera.lookAt(shot.tgt);
  sky.position.copy(camera.position);
}

window.renderAt = t => {
  resetWorld();
  const seg = segAt(t);
  const lt = t - seg.start, d = seg.end - seg.start;
  const cue = {};
  for (const [k, v] of Object.entries(seg.cues || {})) cue[k] = v - seg.start;
  const shot = SCENES[seg.scene](lt, d, cue, t);
  updateBlobs();
  renderer.toneMappingExposure = 1.15;
  scene.fog.near = 30; scene.fog.far = 90;
  if (shot.split) {
    renderer.setScissorTest(true);
    [[shot.top, H / 2], [shot.bot, 0]].forEach(([s, y]) => {
      applyPal(s.pal); place(s, t, lt, W / (H / 2));
      renderer.setViewport(0, y, W, H / 2); renderer.setScissor(0, y, W, H / 2);
      outline.render(scene, camera);
    });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H);
  } else {
    applyPal(shot.pal || seg.scene); place(shot, t, lt, W / H);
    outline.render(scene, camera);
  }
  return renderer.domElement.toDataURL('image/jpeg', 0.96);
};
window.ready = true;
