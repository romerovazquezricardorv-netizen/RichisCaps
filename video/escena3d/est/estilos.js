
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
