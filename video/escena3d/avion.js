// Escena generada con armar_mg.sh (motion graphics). No editar a mano: se edita partes_mg/avion.js
// ================================================================== MOTOR DE MOTION GRAPHICS (tanda 6)
// Cada segmento del guion es una lista de "tomas" (beats) que cambian con las palabras clave.
// Una toma = fondo (papel, oscuro, neón, collage o 3D de lujo) + elementos animados (textos, números,
// tarjetas, celulares, etiquetas, íconos…). Entre tomas hay transiciones (empuje, zoom, barrido, glitch,
// papel). Los subtítulos y el regalo del gancho «Santa Claus» también se dibujan aquí.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const timeline = await (await fetch(Q.get('tl'))).json();
async function loadFont(fam, url, desc = {}) { const b = await (await fetch(url)).arrayBuffer(); const f = new FontFace(fam, b, desc); await f.load(); document.fonts.add(f); }
await Promise.all([loadFont('Serif', '/escena3d/fuentes/instrument-serif-latin-400-italic.woff2'), loadFont('SerifR', '/escena3d/fuentes/instrument-serif-latin-400-normal.woff2'),
  loadFont('Anton', '/escena3d/fuentes/anton-latin-400-normal.woff2'), document.fonts.load('900 40px Inter'), document.fonts.load('800 40px Inter'), document.fonts.load('600 40px Inter')]);

// ------------------------------------------------------------------ utilidades
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = x => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eOut = x => 1 - Math.pow(1 - clamp(x), 3);
const back = x => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function rng(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
const RED = '#e3263b', INK = '#17131a', PAPER = '#efe9e4', PURP = '#5b2bd6', GOLD = '#d8b56a', CYAN = '#38f2ff', MAG = '#ff3bd4', KRAFT = '#d6bf98';

const out = document.createElement('canvas'); out.width = W; out.height = H;
let ctx = out.getContext('2d');
const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
const tctx = tmp.getContext('2d');
function off(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }

// ------------------------------------------------------------------ fondos (pre-dibujados)
const HALF = off(W, H, (x) => { x.fillStyle = PAPER; x.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 18) for (let i = 0; i < W; i += 18) { const ox = (y / 18) % 2 ? 9 : 0;
    const d = Math.min(Math.hypot(i - 0, y - H), Math.hypot(i - W, y - 0)) / 1300; const r = clamp(1 - d) * 5.2;
    if (r > 0.3) { x.fillStyle = 'rgba(200,120,140,0.45)'; x.beginPath(); x.arc(i + ox, y, r, 0, 7); x.fill(); } }
  const g = x.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.45, 1200); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(1, 'rgba(120,90,100,0.25)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
const DARK = off(W, H, (x) => { x.fillStyle = '#0d090c'; x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(W / 2, H * 0.42, 50, W / 2, H * 0.42, 900); g.addColorStop(0, 'rgba(120,20,40,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 16) for (let i = 0; i < W; i += 16) { const d = Math.hypot(i - W / 2, y - H * 0.42); if (d > 330 && d < 520) { const r = 2.4 * (1 - Math.abs(d - 425) / 95); if (r > 0.2) { x.fillStyle = 'rgba(227,38,59,0.5)'; x.beginPath(); x.arc(i, y, r, 0, 7); x.fill(); } } }
  x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 2; [[160, 300, 300], [780, 300, 920], [120, 1330, 260], [820, 1330, 960]].forEach(([a, y, b]) => { x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.stroke(); }); });
const KRAFTBG = off(W, H, (x) => { x.fillStyle = KRAFT; x.fillRect(0, 0, W, H); const r = rng(7);
  for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(90,60,30,0.10)' : 'rgba(255,250,240,0.12)'; x.fillRect(r() * W, r() * H, 2 + r() * 3, 1 + r() * 2); } });
const GRAIN = off(W, H, (x) => { const r = rng(3); for (let i = 0; i < 14000; i++) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.04})`; x.fillRect(r() * W, r() * H, 2, 2); } });

function bgPaper(t) { ctx.drawImage(HALF, -20 + Math.sin(t * 0.3) * 20, -20 + Math.cos(t * 0.25) * 20, W + 40, H + 40); }
function bgDark(t) { ctx.drawImage(DARK, 0, 0); }
function bgNeon(t) { ctx.fillStyle = '#05030a'; ctx.fillRect(0, 0, W, H);
  const hy = 980; const g = ctx.createLinearGradient(0, hy - 500, 0, hy); g.addColorStop(0, 'rgba(255,59,212,0)'); g.addColorStop(1, 'rgba(255,59,212,0.22)'); ctx.fillStyle = g; ctx.fillRect(0, hy - 500, W, 500);
  ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(56,242,255,0.55)'; ctx.shadowColor = CYAN; ctx.shadowBlur = 8;
  for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 18, hy); ctx.lineTo(W / 2 + i * 260, H + 50); ctx.stroke(); }
  for (let k = 0; k < 14; k++) { const z = ((k + (t * 1.2) % 1) / 14); const y = hy + Math.pow(z, 2.2) * (H - hy + 60); ctx.globalAlpha = clamp(z * 2); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore(); ctx.globalAlpha = 1; const r = rng(11);
  for (let i = 0; i < 60; i++) { const x = r() * W, y0 = r() * hy, sp = 20 + r() * 60; const y = (y0 - t * sp) % hy; ctx.fillStyle = i % 2 ? 'rgba(56,242,255,0.7)' : 'rgba(255,59,212,0.7)'; ctx.fillRect(x, y < 0 ? y + hy : y, 3, 3); } }
function bgCollage(t) { ctx.drawImage(KRAFTBG, 0, 0); const ts = Math.floor(t * 8) / 8; const r = rng(21);
  const cols = ['#f3eee6', '#e3263b', '#17131a', '#f2c94c', '#6fb3d2'];
  for (let i = 0; i < 6; i++) { const x = r() * W, y = r() * H, w = 260 + r() * 420, h = 120 + r() * 260, rot = (r() - 0.5) * 0.6 + Math.sin(ts * 2 + i) * 0.015;
    torn(x, y, w, h, rot, cols[i % cols.length], 0.85, i + 1); } }
function torn(x, y, w, h, rot, col, alpha = 1, seed = 1) { const r = rng(seed * 97 + 5); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; tornPath(w, h, r, 8, 10); ctx.fill(); const r2 = rng(seed * 97 + 5); ctx.fillStyle = col; tornPath(w, h, r2, 0, 0); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; }
function tornPath(w, h, r, dx, dy) { ctx.beginPath(); const n = 18; ctx.moveTo(-w / 2 + dx, -h / 2 + dy);
  for (let i = 1; i <= n; i++) ctx.lineTo(-w / 2 + w * i / n + dx, -h / 2 + (r() - 0.5) * 12 + dy);
  for (let i = 1; i <= n; i++) ctx.lineTo(w / 2 + (r() - 0.5) * 12 + dx, -h / 2 + h * i / n + dy);
  for (let i = 1; i <= n; i++) ctx.lineTo(w / 2 - w * i / n + dx, h / 2 + (r() - 0.5) * 12 + dy);
  for (let i = 1; i <= n; i++) ctx.lineTo(-w / 2 + (r() - 0.5) * 12 + dx, h / 2 - h * i / n + dy); ctx.closePath(); }

// ------------------------------------------------------------------ 3D de lujo (frascos de cristal)
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false); renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.9;
const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 200);
const bgTex = (top, bot) => new THREE.CanvasTexture(off(8, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h); }));
const BG3 = { lujo: bgTex('#1a1016', '#050304'), oro: bgTex('#2a1d0c', '#070402'), rosa: bgTex('#3a1424', '#0b0306'), azul: bgTex('#0c1830', '#02040a') };
BG3.lujo.colorSpace = BG3.oro.colorSpace = BG3.rosa.colorSpace = BG3.azul.colorSpace = THREE.SRGBColorSpace;
const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 80), new THREE.MeshPhysicalMaterial({ color: 0x0a0809, roughness: 0.18, metalness: 0.2, clearcoat: 1 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
const ped3 = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.3, 0.22, 96), new THREE.MeshPhysicalMaterial({ color: 0x111014, roughness: 0.25, metalness: 0.6, clearcoat: 1 })); ped3.position.y = 0.11; scene.add(ped3);
const pedRim = new THREE.Mesh(new THREE.TorusGeometry(1.27, 0.018, 8, 120), new THREE.MeshStandardMaterial({ color: 0xd8b56a, metalness: 1, roughness: 0.25 })); pedRim.rotation.x = Math.PI / 2; pedRim.position.y = 0.22; scene.add(pedRim);
const key = new THREE.SpotLight(0xffffff, 90, 30, 0.5, 0.6); key.position.set(2.5, 7, 4); scene.add(key); key.target.position.set(0, 1, 0); scene.add(key.target);
const rim = new THREE.DirectionalLight(0xffd9b0, 2.2); rim.position.set(-4, 3, -4); scene.add(rim);
const fill = new THREE.DirectionalLight(0xb8c8ff, 0.6); fill.position.set(3, 1, 5); scene.add(fill);
const GOLDM = new THREE.MeshStandardMaterial({ color: 0xd8b56a, metalness: 1, roughness: 0.22 });
function labelTex(txt, sub = 'EAU DE PARFUM') { return new THREE.CanvasTexture(off(512, 160, (x) => { x.fillStyle = '#d8b56a'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '400 70px SerifR'; x.fillText(txt, 256, 66); x.font = '600 26px Inter'; x.fillText(sub, 256, 128); })); }
function bottle3(liq = 0xffb0c8, label = 'PARFUM', shape = 0) {
  const g = new THREE.Group();
  const geo = shape === 1 ? new THREE.CylinderGeometry(0.62, 0.62, 1.9, 64) : shape === 2 ? new THREE.SphereGeometry(0.9, 64, 40) : new RoundedBoxGeometry(1.5, 1.9, 0.9, 6, 0.16);
  const body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.28, clearcoat: 1, clearcoatRoughness: 0.05, depthWrite: false }));
  body.position.y = shape === 2 ? 0.95 : 0.98; body.renderOrder = 2; g.add(body);
  const lg = shape === 1 ? new THREE.CylinderGeometry(0.54, 0.54, 1.3, 48) : shape === 2 ? new THREE.SphereGeometry(0.8, 48, 32, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65) : new RoundedBoxGeometry(1.3, 1.3, 0.72, 4, 0.1);
  const liquid = new THREE.Mesh(lg, new THREE.MeshPhysicalMaterial({ color: liq, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.9, emissive: liq, emissiveIntensity: 0.18 }));
  liquid.position.y = shape === 2 ? 0.9 : 0.75; g.add(liquid);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.25, 32), GOLDM); neck.position.y = 2.02; g.add(neck);
  const cap = new THREE.Mesh(shape === 2 ? new THREE.SphereGeometry(0.36, 40, 30) : new RoundedBoxGeometry(0.8, 0.7, 0.8, 4, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x15101a, metalness: 0.7, roughness: 0.15, clearcoat: 1 }));
  cap.position.y = 2.45; g.add(cap);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.1, 40), GOLDM); band.position.y = 2.12; g.add(band);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.31), new THREE.MeshBasicMaterial({ map: labelTex(label), transparent: true })); plate.position.set(0, 1.05, shape === 1 ? 0.63 : shape === 2 ? 0.92 : 0.46); g.add(plate);
  g.userData = { liquid }; scene.add(g); g.visible = false; return g;
}
const BOT3 = [bottle3(0xffb0c8, 'PARFUM', 0), bottle3(0xf2c46a, 'OR', 1), bottle3(0x9fd6ff, 'AQUA', 2), bottle3(0xc79bff, 'NUIT', 0), bottle3(0xff8a5a, 'ROUGE', 1)];
const sparkN = 90, sparkG = new THREE.BufferGeometry(), sparkP = new Float32Array(sparkN * 3); sparkG.setAttribute('position', new THREE.BufferAttribute(sparkP, 3));
const sparkSeed = Array.from({ length: sparkN }, (_, i) => { const r = rng(i + 3); return [r() * 6 - 3, r() * 4, r() * 4 - 2, r()]; });
const sparks = new THREE.Points(sparkG, new THREE.PointsMaterial({ color: 0xffe2a8, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false })); scene.add(sparks);
const EXTRA3 = {};   // las partes pueden registrar objetos 3D propios aquí
// toma 3D: { bottles:[[idx, x, z, s]], orbit, dist, h, ty, bg, liq, spin, dolly }
function render3D(b, bt, T) {
  scene.background = BG3[b.bg || 'lujo'];
  BOT3.forEach(o => o.visible = false); Object.values(EXTRA3).forEach(o => o.visible = false);
  (b.bottles || [[0, 0, 0, 1]]).forEach(([i, x, z, s, liq]) => { const o = BOT3[i]; o.visible = true; o.position.set(x, 0.22, z); o.scale.setScalar(s); o.rotation.y = (b.spin ?? 0.35) * T + i;
    if (liq) o.userData.liquid.material.color.set(liq); });
  (b.extra || []).forEach(k => { if (EXTRA3[k]) { EXTRA3[k].visible = true; EXTRA3[k].userData.anim?.(bt, T); } });
  ped3.visible = pedRim.visible = b.ped !== false;
  const a = (b.orbit ?? 0.5) * bt + (b.a0 ?? -0.4), d0 = (b.dist ?? 7.5) * 1.55, dist = lerp(d0, d0 * (b.dolly ?? 0.86), eOut(bt / 3));
  camera.position.set(Math.sin(a) * dist, b.h ?? 3.0, Math.cos(a) * dist); camera.lookAt(0, b.ty ?? 2.3, 0); camera.fov = b.fov ?? 32; camera.updateProjectionMatrix();
  for (let i = 0; i < sparkN; i++) { const [x, y, z, s] = sparkSeed[i]; sparkP[i * 3] = x + 0.2 * Math.sin(T * 0.5 + i); sparkP[i * 3 + 1] = (y + T * 0.15 * (0.5 + s)) % 4; sparkP[i * 3 + 2] = z; }
  sparkG.attributes.position.needsUpdate = true; sparks.visible = b.sparks !== false;
  renderer.render(scene, camera); ctx.drawImage(renderer.domElement, 0, 0);
}

// ------------------------------------------------------------------ texto con formato: _cursiva roja_  *negrita roja*  normal
function tokens(s) { const out = []; const re = /(_[^_]+_|\*[^*]+\*|\n|[^_*\n]+)/g; let m;
  while ((m = re.exec(s))) { const v = m[0]; if (v === '\n') out.push({ br: 1 }); else if (v[0] === '_') v.slice(1, -1).split(' ').forEach(w => w && out.push({ w, st: 'serif' }));
    else if (v[0] === '*') v.slice(1, -1).split(' ').forEach(w => w && out.push({ w, st: 'acc' })); else v.split(' ').forEach((w, j) => { if (!w) return; const glue = j === 0 && v[0] !== ' ' && out.length && /^[?!.,:;»)…]/.test(w); out.push({ w, st: 'n', glue }); }); } return out; }
function fontOf(st, size, wt = 800) { return st === 'serif' ? `400 ${Math.round(size * 1.22)}px Serif` : st === 'anton' ? `400 ${size}px Anton` : `${st === 'acc' ? 900 : wt} ${size}px Inter`; }
function layoutRich(s, size, maxw, wt) { const tk = tokens(s); const lines = [[]]; let cw = 0; ctx.save();
  for (const k of tk) { if (k.br) { lines.push([]); cw = 0; continue; } ctx.font = fontOf(k.st, size, wt); k.wd = ctx.measureText(k.w).width; const sp = k.glue ? size * 0.04 : size * 0.26;
    if (lines[lines.length - 1].length && cw + sp + k.wd > maxw) { lines.push([]); cw = 0; } const ln = lines[lines.length - 1]; k.x = ln.length ? cw + sp : 0; cw = k.x + k.wd; ln.push(k); ln.w = cw; }
  ctx.restore(); return lines; }
// anim: 'rise' (palabra por palabra), 'pop', 'type', 'none'
function richText(s, x, y, size, o = {}, bt = 9) {
  const lines = layoutRich(s, size, o.w ?? 920, o.wt ?? 800); const lh = size * (o.lh ?? 1.18); let idx = 0;
  const col = o.color ?? (o.tone === 'dark' ? '#ffffff' : INK), acc = o.acc ?? RED;
  lines.forEach((ln, li) => { const lw = ln.w || 0; const x0 = (o.align ?? 'center') === 'center' ? x - lw / 2 : x;
    ln.forEach(k => { const d = (o.at ?? 0) + idx * (o.step ?? 0.07); idx++; const p = clamp((bt - d) / 0.35); if (p <= 0) return;
      ctx.save(); ctx.font = fontOf(k.st, size, o.wt ?? 800); ctx.textBaseline = 'alphabetic'; ctx.fillStyle = k.st === 'n' ? col : acc;
      const yy = y + li * lh + (o.anim === 'pop' ? 0 : (1 - eOut(p)) * size * 0.5); ctx.globalAlpha = eOut(p) * (o.alpha ?? 1);
      if (o.anim === 'pop') { const s2 = back(p); ctx.translate(x0 + k.x + k.wd / 2, yy - size * 0.35); ctx.scale(s2, s2); ctx.translate(-(x0 + k.x + k.wd / 2), -(yy - size * 0.35)); }
      if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4; }
      if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 16; }
      ctx.fillText(k.w, x0 + k.x, yy); ctx.restore(); }); });
  return lines.length * lh;
}
const fmt = (v, dec = 0) => v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ------------------------------------------------------------------ elementos
function shadowCard(x, y, w, h, r, fillCol, dots = true) { ctx.save();
  if (dots) { ctx.fillStyle = 'rgba(30,20,25,0.55)'; for (let yy = y + 16; yy < y + h + 16; yy += 9) for (let xx = x + 16; xx < x + w + 16; xx += 9) if (xx > x + w - 4 || yy > y + h - 4) { ctx.beginPath(); ctx.arc(xx, yy, 1.8, 0, 7); ctx.fill(); } }
  ctx.fillStyle = fillCol; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.restore(); }
function scribble(cx, cy, rx, ry, p, col = RED, lw = 7) { if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
  const n = Math.floor(90 * clamp(p)); for (let i = 0; i <= n; i++) { const a = -2.6 + i / 90 * Math.PI * 2.25; const k = 1 + 0.06 * Math.sin(i * 0.3); const px = cx + Math.cos(a) * rx * k, py = cy + Math.sin(a) * ry * k * (1 + i / 900);
    if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
function phoneFrame(cx, cy, s, f) { const w = 500 * s, h = 960 * s, x = cx - w / 2, y = cy - h / 2; ctx.save(); shadowCard(x, y, w, h, 60 * s, '#0b0a0d');
  const ix = x + 20 * s, iy = y + 20 * s, iw = w - 40 * s, ih = h - 40 * s; ctx.save(); ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 44 * s); ctx.clip();
  const g = ctx.createLinearGradient(0, iy, 0, iy + ih); g.addColorStop(0, '#2a0f18'); g.addColorStop(1, '#120a0e'); ctx.fillStyle = g; ctx.fillRect(ix, iy, iw, ih);
  ctx.translate(ix, iy); ctx.scale(iw / 460, iw / 460); f(ih * 460 / iw); ctx.restore();
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(cx - 70 * s, y + 32 * s, 140 * s, 30 * s, 15 * s); ctx.fill(); ctx.restore(); }
function sticker(a, b, x, y, rot, p, s = 1) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const k = back(p) * s; ctx.scale(k, k);
  ctx.font = '800 34px Inter'; const wa = ctx.measureText(a).width; ctx.font = '400 44px Serif'; const wb = b ? ctx.measureText(b).width : 0; const w = Math.max(wa, wb) + 46, h = b ? 112 : 70;
  ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 7, -h / 2 + 8, w, h); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.font = '800 34px Inter'; ctx.fillText(a, 0, b ? -10 : 12); if (b) { ctx.fillStyle = RED; ctx.font = '400 44px Serif'; ctx.fillText(b, 0, 38); } ctx.restore(); }
function giftIcon(x, y, s, open = 0, wig = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(wig); ctx.scale(s, s);
  ctx.fillStyle = '#f6dfe3'; ctx.beginPath(); ctx.roundRect(-70, -70, 140, 140, 22); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-38, -8, 76, 52); ctx.fillStyle = '#fff'; ctx.fillRect(-6, -8, 12, 52);
  ctx.save(); ctx.translate(0, -14 - open * 60); ctx.rotate(-open * 0.5); ctx.fillStyle = RED; ctx.fillRect(-44, -12, 88, 20); ctx.fillStyle = '#fff'; ctx.fillRect(-6, -12, 12, 20);
  ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(-16, -24, 15, 10, -0.5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(16, -24, 15, 10, 0.5, 0, 7); ctx.stroke(); ctx.restore();
  if (open > 0.2) { const r = rng(5); for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = 40 + open * 120 * r(); ctx.fillStyle = ['#f2c94c', RED, '#fff', PURP][i % 4]; ctx.globalAlpha = clamp(1.4 - open); ctx.fillRect(Math.cos(a) * d - 5, -40 + Math.sin(a) * d - 5, 10, 10); } }
  ctx.restore(); }
// íconos planos (tamaño base 100 px)
const ICON = {
  bottle(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-40, -20, 80, 80, 14); ctx.fill(); ctx.fillStyle = GOLD; ctx.fillRect(-10, -36, 20, 16); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-22, -62, 44, 28, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-30, -10, 10, 58); },
  drop(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -55); ctx.bezierCurveTo(30, -10, 42, 10, 42, 22); ctx.arc(0, 22, 42, 0, Math.PI); ctx.bezierCurveTo(-42, 10, -30, -10, 0, -55); ctx.fill(); },
  plane(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(10, -50, 10, -20); ctx.lineTo(60, 10); ctx.lineTo(60, 22); ctx.lineTo(10, 8); ctx.lineTo(8, 40); ctx.lineTo(24, 52); ctx.lineTo(24, 60); ctx.lineTo(0, 54); ctx.lineTo(-24, 60); ctx.lineTo(-24, 52); ctx.lineTo(-8, 40); ctx.lineTo(-10, 8); ctx.lineTo(-60, 22); ctx.lineTo(-60, 10); ctx.lineTo(-10, -20); ctx.quadraticCurveTo(-10, -50, 0, -60); ctx.fill(); },
  snow(c) { ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(0, 55); ctx.moveTo(-16, -40); ctx.lineTo(0, -26); ctx.lineTo(16, -40); ctx.moveTo(-16, 40); ctx.lineTo(0, 26); ctx.lineTo(16, 40); ctx.stroke(); ctx.restore(); } },
  thermo(c) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-14, -60, 28, 90, 14); ctx.fill(); ctx.beginPath(); ctx.arc(0, 40, 26, 0, 7); ctx.fill(); ctx.fillStyle = c; ctx.fillRect(-7, -20, 14, 60); ctx.beginPath(); ctx.arc(0, 40, 18, 0, 7); ctx.fill(); },
  molecule(c) { const P = [[0, 0], [-40, -30], [42, -26], [10, 46], [-44, 38]]; ctx.strokeStyle = c; ctx.lineWidth = 7; P.slice(1).forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x, y); ctx.stroke(); });
    P.forEach(([x, y], i) => { ctx.fillStyle = i ? c : '#fff'; ctx.beginPath(); ctx.arc(x, y, i ? 14 : 20, 0, 7); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke(); }); },
  flask(c) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.moveTo(-12, -60); ctx.lineTo(12, -60); ctx.lineTo(12, -15); ctx.lineTo(48, 50); ctx.quadraticCurveTo(50, 60, 38, 60); ctx.lineTo(-38, 60); ctx.quadraticCurveTo(-50, 60, -48, 50); ctx.lineTo(-12, -15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-30, 18); ctx.lineTo(30, 18); ctx.lineTo(48, 50); ctx.quadraticCurveTo(50, 60, 38, 60); ctx.lineTo(-38, 60); ctx.quadraticCurveTo(-50, 60, -48, 50); ctx.closePath(); ctx.fill(); },
  leaf(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-40, 50); ctx.quadraticCurveTo(-50, -40, 45, -55); ctx.quadraticCurveTo(50, 40, -40, 50); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-40, 50); ctx.lineTo(30, -40); ctx.stroke(); },
  cell(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(-8, 6, 46, 38, 0.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(40, -32, 20, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-12, 4, 14, 0, 7); ctx.fill(); },
  chip(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-40, -40, 80, 80, 10); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 7; for (let i = -1; i <= 1; i++) { [[i * 22, -40, i * 22, -58], [i * 22, 40, i * 22, 58], [-40, i * 22, -58, i * 22], [40, i * 22, 58, i * 22]].forEach(([a, b, d, e]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(d, e); ctx.stroke(); }); }
    ctx.fillStyle = '#fff'; ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.fillText('IA', 0, 12); },
  sparkle(c) { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 16 : 58; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); },
  diamond(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-50, -18); ctx.lineTo(-28, -44); ctx.lineTo(28, -44); ctx.lineTo(50, -18); ctx.lineTo(0, 52); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, -18); ctx.lineTo(50, -18); ctx.moveTo(-18, -44); ctx.lineTo(-12, -18); ctx.lineTo(0, 52); ctx.lineTo(12, -18); ctx.lineTo(18, -44); ctx.stroke(); },
  refill(c) { ctx.strokeStyle = c; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 44, -2.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 44, 0.54, 3.7); ctx.stroke();
    ctx.fillStyle = c; [[0.6, 1], [3.7, -1]].forEach(([a]) => { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(44 - 18, 0); ctx.lineTo(44 + 18, 0); ctx.lineTo(44, 22); ctx.fill(); ctx.restore(); }); },
  eiffel(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(8, -20); ctx.lineTo(22, 20); ctx.lineTo(44, 62); ctx.lineTo(22, 62); ctx.quadraticCurveTo(0, 30, -22, 62); ctx.lineTo(-44, 62); ctx.lineTo(-22, 20); ctx.lineTo(-8, -20); ctx.closePath(); ctx.fill();
    ctx.fillRect(-26, 14, 52, 8); ctx.fillRect(-14, -24, 28, 6); },
  money(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-58, -34, 116, 68, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.fillText('$', 0, 16); },
  clock(c) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 54, 0, 7); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.stroke(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -32); ctx.moveTo(0, 0); ctx.lineTo(24, 10); ctx.stroke(); },
  check(c) { ctx.strokeStyle = c; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, 30); ctx.lineTo(45, -32); ctx.stroke(); },
  cross(c) { ctx.strokeStyle = c; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-36, -36); ctx.lineTo(36, 36); ctx.moveTo(36, -36); ctx.lineTo(-36, 36); ctx.stroke(); },
  bag(c) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-55, -50, 110, 110, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = c; ctx.fillRect(-55, -50, 110, 14); },
  suitcase(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-55, -30, 110, 80, 12); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-20, -52, 40, 26, 8); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-30, -30, 10, 80); ctx.fillRect(20, -30, 10, 80); },
  crown(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-55, 40); ctx.lineTo(-55, -30); ctx.lineTo(-28, 0); ctx.lineTo(0, -45); ctx.lineTo(28, 0); ctx.lineTo(55, -30); ctx.lineTo(55, 40); ctx.closePath(); ctx.fill(); },
  resin(c) { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, r = 40 + (i % 2) * 14; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.arc(-12, -12, 12, 0, 7); ctx.fill(); },
  nose(c) { ctx.fillStyle = '#f2c6a8'; ctx.beginPath(); ctx.moveTo(-18, -62); ctx.quadraticCurveTo(-4, -10, 26, 22); ctx.quadraticCurveTo(40, 40, 18, 46); ctx.quadraticCurveTo(6, 58, -10, 46); ctx.quadraticCurveTo(-30, 44, -26, 26); ctx.lineTo(-34, -62); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(4, 40, 9, 5, 0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); const y = -30 + i * 26; ctx.moveTo(48, y); ctx.bezierCurveTo(60, y - 10, 70, y + 10, 82, y); ctx.stroke(); } },
  cane(c) { ctx.strokeStyle = c; ctx.lineWidth = 16; ctx.lineCap = 'round'; for (const x of [-26, 0, 26]) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x + 4, -50); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 8, -10, 16, 5); ctx.fillRect(x - 8, 26, 16, 5); } },
  orange(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 52, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * 0.785) * 44, Math.sin(i * 0.785) * 44); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 44, 0, 7); ctx.stroke(); },
  whale(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(-6, 6, 58, 34, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(44, 0); ctx.lineTo(72, -24); ctx.lineTo(66, 6); ctx.lineTo(74, 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-34, -2, 5, 0, 7); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, -28); ctx.quadraticCurveTo(-20, -52, -36, -56); ctx.moveTo(-14, -28); ctx.quadraticCurveTo(-6, -52, 8, -56); ctx.stroke(); },
  rice(c) { ctx.fillStyle = c; for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(((i % 3) - 1) * 30, (Math.floor(i / 3) - 1) * 28); ctx.rotate(i * 0.7); ctx.beginPath(); ctx.ellipse(0, 0, 16, 7, 0, 0, 7); ctx.fill(); ctx.restore(); } },
  heart(c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 50); ctx.bezierCurveTo(-70, 0, -40, -60, 0, -22); ctx.bezierCurveTo(40, -60, 70, 0, 0, 50); ctx.fill(); },
};
function icon(name, x, y, s, c, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); (ICON[name] || ICON.sparkle)(c); ctx.restore(); }

// encabezado tipo «DATO 02/04»
function header(lab, n, of, t1, y, bt, tone, size = 56) { const p = eOut(bt / 0.4); ctx.save(); ctx.globalAlpha = p;
  for (let i = 0; i < of; i++) { const x = W / 2 - (of - 1) * 16 + i * 32 - (i === n - 1 ? 0 : 0); ctx.fillStyle = i === n - 1 ? RED : (tone === 'dark' ? '#fff' : INK);
    if (i === n - 1) { ctx.beginPath(); ctx.roundRect(x - 18, y - 122, 36, 10, 5); ctx.fill(); } else { ctx.beginPath(); ctx.arc(x, y - 117, 6, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = ctx.fillStyle; ctx.stroke(); } }
  ctx.textAlign = 'center'; ctx.fillStyle = RED; ctx.font = `900 ${size * 1.35}px Inter`; ctx.fillText(`${lab} ${String(n).padStart(2, '0')}`, W / 2, y - 14 + (1 - p) * 30); ctx.restore();
  if (t1) richText(t1, W / 2, y + size * 0.95, size, { tone, at: 0.15 }, bt); }

// ------------------------------------------------------------------ elementos de una toma
const EL = {
  txt(e, bt, tone) { richText(e.s, e.x ?? W / 2, e.y, e.size ?? 84, { ...e, tone: e.tone ?? tone }, bt); },
  head(e, bt, tone) { header(e.lab ?? 'DATO', e.n, e.of, e.t, e.y ?? 330, bt - (e.at ?? 0), tone, e.size ?? 56); },
  num(e, bt, tone) { const p = clamp((bt - (e.at ?? 0)) / (e.dur ?? 0.9)); if (bt < (e.at ?? 0)) return; const v = e.v * eOut(p);
    ctx.save(); ctx.textAlign = 'center'; ctx.font = `400 ${e.size ?? 230}px Anton`; ctx.fillStyle = e.color ?? RED; const s = 1 + 0.08 * (1 - eOut(clamp(p * 3)));
    ctx.translate(e.x ?? W / 2, e.y); ctx.scale(s, s); ctx.fillText((e.pre ?? '') + fmt(v, e.dec ?? 0) + (e.suf ?? ''), 0, 0); ctx.restore();
    if (e.sub) richText(e.sub, e.x ?? W / 2, e.y + (e.size ?? 230) * 0.38 + 30, e.subSize ?? 58, { tone, at: (e.at ?? 0) + 0.3 }, bt); },
  circle(e, bt) { scribble(e.x, e.y, e.rx, e.ry, (bt - (e.at ?? 0)) / 0.6, e.color ?? RED, e.lw ?? 7); },
  card(e, bt, tone) { const p = eOut((bt - (e.at ?? 0)) / 0.45); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; ctx.translate(0, (1 - p) * 80);
    shadowCard(e.x, e.y, e.w, e.h, 26, e.dark ? '#121014' : '#ffffff'); ctx.fillStyle = e.dark ? '#fff' : INK; ctx.textAlign = 'left';
    if (e.title) { ctx.font = '700 34px Inter'; ctx.fillStyle = e.dark ? 'rgba(255,255,255,0.75)' : 'rgba(20,20,20,0.6)'; ctx.fillText(e.title, e.x + 40, e.y + 62); }
    (e.rows || []).forEach(([a, b], i) => { const yy = e.y + (e.title ? 130 : 80) + i * (e.rh ?? 96); const q = eOut((bt - (e.at ?? 0) - 0.25 - i * 0.18) / 0.35); ctx.globalAlpha = p * q;
      ctx.font = '600 32px Inter'; ctx.fillStyle = e.dark ? 'rgba(255,255,255,0.7)' : 'rgba(20,20,20,0.6)'; ctx.fillText(a, e.x + 40, yy);
      ctx.font = '800 46px Inter'; ctx.fillStyle = b.startsWith('!') ? RED : (e.dark ? '#fff' : INK); ctx.textAlign = 'right'; ctx.fillText(b.replace('!', ''), e.x + e.w - 40, yy + 4); ctx.textAlign = 'left'; });
    if (e.big) { ctx.globalAlpha = p; ctx.font = `400 ${e.bigSize ?? 120}px Anton`; ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.fillText(e.big, e.x + e.w / 2, e.y + e.h - 60); }
    ctx.restore(); },
  phone(e, bt, tone) { const p = eOut((bt - (e.at ?? 0)) / 0.5); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p;
    phoneFrame(e.x ?? W / 2, (e.y ?? 880) + (1 - p) * 140, e.s ?? 0.82, (ih) => { (e.inner || []).forEach(el => { ctx.save(); EL[el.k](el, bt - (e.at ?? 0), 'dark', ih); ctx.restore(); }); }); ctx.restore(); },
  bubble(e, bt) { const p = back((bt - (e.at ?? 0)) / 0.35); if (p <= 0) return; ctx.save(); ctx.translate(e.x, e.y); ctx.scale(p, p); ctx.font = `700 ${e.size ?? 30}px Inter`;
    const lines = e.s.split('\n'); const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 44, h = lines.length * (e.size ?? 30) * 1.3 + 28;
    ctx.fillStyle = e.me ? RED : '#2c2830'; ctx.beginPath(); ctx.roundRect(e.me ? -w : 0, 0, w, h, 22); ctx.fill(); ctx.fillStyle = '#fff'; lines.forEach((l, i) => ctx.fillText(l, (e.me ? -w : 0) + 22, 22 + (i + 0.8) * (e.size ?? 30) * 1.3 - 6)); ctx.restore(); },
  gift(e, bt) { const p = back((bt - (e.at ?? 0)) / 0.45); if (p <= 0) return; const op = e.open != null ? eOut((bt - e.open) / 0.6) : 0;
    giftIcon(e.x, e.y, (e.s ?? 1) * p, op, Math.sin(bt * 9) * 0.06 * (e.shake ?? 1) * (op > 0 ? 0 : 1)); },
  sticker(e, bt) { sticker(e.a, e.b, e.x, e.y, e.rot ?? -0.06, (bt - (e.at ?? 0)) / 0.35, e.s ?? 1); },
  icon(e, bt) { const p = back((bt - (e.at ?? 0)) / 0.4); if (p <= 0) return; const fl = e.float ? Math.sin(bt * 2 + (e.x ?? 0)) * 10 : 0;
    const br = e.still ? 0 : Math.sin(bt * 2.2 + (e.x ?? 0) * 0.01); icon(e.name, e.x, e.y + fl + br * 6, (e.s ?? 1) * p * (1 + br * 0.025), e.c ?? RED, (e.rot ?? 0) + (e.spin ? bt * e.spin : br * 0.04)); },
  bars(e, bt, tone) { const n = e.vals.length, bw = e.w / n * 0.62, mx = Math.max(...e.vals);
    e.vals.forEach((v, i) => { const p = eOut((bt - (e.at ?? 0) - i * 0.15) / 0.6); const h = e.h * v / mx * p, x = e.x + i * e.w / n + (e.w / n - bw) / 2;
      ctx.fillStyle = i === e.hi ? RED : (tone === 'dark' ? 'rgba(255,255,255,0.85)' : INK); ctx.beginPath(); ctx.roundRect(x, e.y - h, bw, h, 10); ctx.fill();
      ctx.textAlign = 'center'; ctx.font = '700 30px Inter'; ctx.fillStyle = tone === 'dark' ? '#fff' : INK; ctx.globalAlpha = p; ctx.fillText(e.labels[i], x + bw / 2, e.y + 44);
      if (e.vlab) { ctx.font = '800 36px Inter'; ctx.fillText(e.vlab[i], x + bw / 2, e.y - h - 16); } ctx.globalAlpha = 1; }); },
  list(e, bt, tone) { e.items.forEach((it, i) => { const p = eOut((bt - (e.at ?? 0) - i * (e.step ?? 0.35)) / 0.35); if (p <= 0) return; const y = e.y + i * (e.gap ?? 110);
    ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * -60, 0); const ok = !it.startsWith('!'); icon(ok ? 'check' : 'cross', (e.x ?? 160), y - 18, 0.55, ok ? '#2bb673' : RED);
    ctx.restore(); richText(it.replace('!', ''), (e.x ?? 160) + 70, y, e.size ?? 52, { tone, align: 'left', w: 800, at: (e.at ?? 0) + i * (e.step ?? 0.35), step: 0.03 }, bt); }); },
  ring(e, bt, tone) { const p = eOut((bt - (e.at ?? 0)) / 1.0); ctx.save(); ctx.lineWidth = e.lw ?? 26; ctx.lineCap = 'round'; ctx.strokeStyle = tone === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
    ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.stroke(); ctx.strokeStyle = e.c ?? PURP; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (e.v ?? 1) * p); ctx.stroke(); ctx.restore(); },
  paper(e, bt) { const ts = Math.floor(bt * 8) / 8; const p = eOut((bt - (e.at ?? 0)) / 0.3); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p;
    torn(e.x, e.y + (1 - p) * -60, e.w, e.h, (e.rot ?? 0) + Math.sin(ts * 3 + e.x) * 0.012, e.c ?? '#f3eee6', 1, e.seed ?? 3); ctx.restore();
    if (e.tape) { ctx.save(); ctx.globalAlpha = p * 0.75; ctx.translate(e.x - e.w * 0.3, e.y - e.h / 2); ctx.rotate(-0.5); ctx.fillStyle = '#f5e9b8'; ctx.fillRect(-60, -18, 120, 36); ctx.restore(); } },
  neon(e, bt) { const p = eOut((bt - (e.at ?? 0)) / 0.3); if (p <= 0) return; const fl = (Math.floor(bt * 18) % 23 === 0) ? 0.5 : 1; ctx.save(); ctx.globalAlpha = p * fl; ctx.textAlign = 'center';
    ctx.font = `${e.serif ? `400 ${Math.round((e.size ?? 110) * 1.2)}px Serif` : `900 ${e.size ?? 110}px Inter`}`; ctx.lineWidth = 5; ctx.strokeStyle = e.c ?? CYAN; ctx.shadowColor = e.c ?? CYAN; ctx.shadowBlur = 22;
    ctx.strokeText(e.s, e.x ?? W / 2, e.y); ctx.shadowBlur = 8; ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillText(e.s, e.x ?? W / 2, e.y); ctx.restore(); },
  smoke(e, bt) { const r = rng(e.seed ?? 6); for (let i = 0; i < (e.n ?? 12); i++) { const ph = (bt * (0.25 + r() * 0.2) + r()) % 1; const x = (e.x ?? W / 2) + Math.sin(ph * 6 + i) * 60 * ph + (r() - 0.5) * 80, y = e.y - ph * (e.h ?? 520);
    ctx.fillStyle = e.c ?? 'rgba(180,180,190,0.45)'; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.beginPath(); ctx.arc(x, y, 18 + ph * 60, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; },
  frame3d() {},
  line(e, bt, tone) { const p = eOut((bt - (e.at ?? 0)) / 0.5); ctx.save(); ctx.strokeStyle = e.c ?? RED; ctx.lineWidth = e.lw ?? 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(e.x1, e.y1); ctx.lineTo(lerp(e.x1, e.x2, p), lerp(e.y1, e.y2, p)); ctx.stroke(); ctx.restore(); },
  orbit(e, bt) { const n = e.names.length; e.names.forEach((nm, i) => { const p = back((bt - (e.at ?? 0) - i * 0.12) / 0.4); if (p <= 0) return; const a = i / n * Math.PI * 2 + bt * (e.sp ?? 0.4);
    icon(nm, e.x + Math.cos(a) * e.r, e.y + Math.sin(a) * e.r * 0.55, (e.s ?? 0.8) * p, (e.cols || [RED])[i % (e.cols || [RED]).length]); }); },
  rain(e, bt) { const r = rng(e.seed ?? 9); for (let i = 0; i < (e.n ?? 24); i++) { const x = r() * W, sp = 200 + r() * 300, y = ((r() * H + bt * sp) % (H + 200)) - 100; icon(e.name, x, y, (e.s ?? 0.4) * (0.6 + r() * 0.6), (e.cols || [RED])[i % (e.cols || [RED]).length], bt * (r() - 0.5) * 3); } },
};

// ------------------------------------------------------------------ tomas, cámara y transiciones
function drawBeat(b, bt, T) {
  const tone = b.tone ?? ({ paper: 'light', collage: 'light' }[b.bg] || 'dark');
  if (b.bg === 'lujo') render3D(b.d3 || {}, bt, T); else ({ paper: bgPaper, dark: bgDark, neon: bgNeon, collage: bgCollage }[b.bg] || bgPaper)(T);
  ctx.save(); const z = 1 + (b.push ?? 0.05) * eOut(bt / 4), px = (b.pan ?? 0) * bt * 20;   // cámara 2D: acercamiento lento y paneo
  ctx.translate(W / 2 + px, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  (b.els || []).forEach(e => { ctx.save(); EL[e.k](e, bt, tone); ctx.restore(); });
  ctx.restore();
  if (b.bg === 'collage' || b.bg === 'paper') { ctx.globalAlpha = 0.6; ctx.drawImage(GRAIN, 0, 0); ctx.globalAlpha = 1; }
  return tone;
}
const TR = 0.32;
function transition(kind, k, drawA, drawB) {   // k: 0→1 progreso; dibuja A (saliente) y B (entrante)
  const e = ease(k);
  if (kind === 'push') { ctx.save(); ctx.translate(0, -e * H); drawA(); ctx.restore(); ctx.save(); ctx.translate(0, (1 - e) * H); drawB(); ctx.restore(); return; }
  if (kind === 'left') { ctx.save(); ctx.translate(-e * W, 0); drawA(); ctx.restore(); ctx.save(); ctx.translate((1 - e) * W, 0); drawB(); ctx.restore(); return; }
  if (kind === 'zoom') { drawA(); tctx.clearRect(0, 0, W, H); const s = lerp(1.35, 1, e); drawInto(tctx, drawB); ctx.save(); ctx.globalAlpha = e; ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(tmp, -W / 2, -H / 2); ctx.restore(); return; }
  if (kind === 'wipe') { drawB(); drawInto(tctx, drawA); ctx.save(); ctx.beginPath(); const x = lerp(-300, W + 300, e); ctx.moveTo(x, 0); ctx.lineTo(W + 600, 0); ctx.lineTo(W + 600, H); ctx.lineTo(x - 300, H); ctx.closePath(); ctx.clip(); ctx.drawImage(tmp, 0, 0); ctx.restore();
    ctx.save(); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x - 40, 0); ctx.lineTo(x + 40, 0); ctx.lineTo(x - 260, H); ctx.lineTo(x - 340, H); ctx.closePath(); ctx.fill(); ctx.restore(); return; }
  if (kind === 'glitch') { (k < 0.5 ? drawA : drawB)(); drawInto(tctx, () => ctx.drawImage(out, 0, 0)); const r = rng(Math.floor(k * 40) + 1); const amt = Math.sin(k * Math.PI);
    for (let i = 0; i < 14; i++) { const y = r() * H, h = 20 + r() * 120, dx = (r() - 0.5) * 160 * amt; ctx.drawImage(tmp, 0, y, W, h, dx, y, W, h); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35 * amt; ctx.fillStyle = MAG; ctx.fillRect(0, r() * H, W, 8); ctx.fillStyle = CYAN; ctx.fillRect(0, r() * H, W, 6); ctx.restore(); return; }
  if (kind === 'tear') { drawA(); drawInto(tctx, drawB); ctx.save(); const y = lerp(H + 100, -100, e); ctx.beginPath(); ctx.moveTo(0, H); const r = rng(4);
    for (let i = 0; i <= 24; i++) ctx.lineTo(i * W / 24, y + (r() - 0.5) * 60); ctx.lineTo(W, H); ctx.closePath(); ctx.clip(); ctx.drawImage(tmp, 0, 0); ctx.restore(); return; }
  if (kind === 'flash') { (k < 0.5 ? drawA : drawB)(); ctx.fillStyle = `rgba(255,255,255,${Math.sin(k * Math.PI) * 0.6})`; ctx.fillRect(0, 0, W, H); return; }
  drawB();
}
function drawInto(c2, f) { const prev = ctx; ctx = c2; c2.save(); c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, W, H); f(); c2.restore(); ctx = prev; }

// ------------------------------------------------------------------ subtítulos (abajo, palabra por palabra)
const CH = (() => { const o = []; let cur = []; for (const w of timeline.words) { if (cur.length && (cur[cur.length - 1].frase !== w.frase || (cur.map(x => x.w).join(' ') + ' ' + w.w).length > 24)) { o.push(cur); cur = []; } cur.push(w); } if (cur.length) o.push(cur); return o; })();
function captions(t, tone) {
  let ch = null; for (let k = 0; k < CH.length; k++) { const c = CH[k]; let fin = k + 1 < CH.length ? CH[k + 1][0].start : c[c.length - 1].end + 0.6; if (k + 1 >= CH.length || c[c.length - 1].frase !== CH[k + 1][0].frase) fin = Math.min(fin, c[c.length - 1].end + 0.7);
    if (c[0].start - 0.03 <= t && t < fin) { ch = c; break; } }
  if (!ch) return; const size = 60, y = 1470; ctx.save(); ctx.font = `800 ${size}px Inter`; const sp = size * 0.27;
  const ws = ch.map(w => ({ w, wd: ctx.measureText(w.w.replace(/[*_]/g, '')).width })); const tot = ws.reduce((a, b) => a + b.wd, 0) + sp * (ws.length - 1);
  let x = W / 2 - tot / 2; const light = tone !== 'dark';
  ws.forEach(({ w, wd }) => { const p = clamp((t - w.start + 0.03) / 0.14); if (p > 0) { const cur = t >= w.start && t < w.end + 0.05;
    ctx.fillStyle = w.key ? RED : (light ? INK : '#fff'); ctx.globalAlpha = p * (cur || w.key ? 1 : 0.88);
    if (!light) { ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 14; } else { ctx.shadowColor = 'rgba(255,255,255,0.9)'; ctx.shadowBlur = 12; }
    const s = 1 + 0.12 * (1 - eOut(p)); ctx.save(); ctx.translate(x + wd / 2, y); ctx.scale(s, s); ctx.fillText(w.w, -wd / 2, 0); ctx.restore(); }
    x += wd + sp; }); ctx.restore(); }

// ------------------------------------------------------------------ bucle principal
function segAt(t) { const S = timeline.segments; for (let i = 0; i < S.length; i++) if (t < S[i].end || i === S.length - 1) return [S[i], i]; }
function beatsOf(seg) { const cue = {}; for (const [k, v] of Object.entries(seg.cues || {})) cue[k] = v - seg.start; const d = seg.end - seg.start;
  return (BEATS[seg.scene] || (() => [{ bg: 'paper', els: [] }]))(cue, d).map(b => ({ ...b, at: Math.max(0, b.at ?? 0) })).filter(b => Number.isFinite(b.at)).sort((a, b) => a.at - b.at); }
function beatAt(t) { const [seg, si] = segAt(t); const bs = beatsOf(seg); const lt = t - seg.start; let i = 0; for (let k = 0; k < bs.length; k++) if (lt >= bs[k].at) i = k;
  return { seg, si, b: bs[i], start: seg.start + bs[i].at, prev: i > 0 ? { b: bs[i - 1], start: seg.start + bs[i - 1].at } : (si > 0 ? lastBeatOf(si - 1) : null) }; }
function lastBeatOf(si) { const seg = timeline.segments[si]; const bs = beatsOf(seg); const b = bs[bs.length - 1]; return { b, start: seg.start + b.at }; }
const DEF_TR = { paper: 'push', dark: 'zoom', neon: 'glitch', collage: 'tear', lujo: 'flash' };

window.renderAt = t => {
  ctx = out.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const cur = beatAt(t); const bt = t - cur.start; let tone;
  if (bt < TR && cur.prev) { const kind = cur.b.tr ?? DEF_TR[cur.b.bg] ?? 'push'; let tB;
    transition(kind, bt / TR, () => drawBeat(cur.prev.b, t - cur.prev.start, t), () => { tB = drawBeat(cur.b, bt, t); }); tone = tB ?? (cur.b.tone ?? ({ paper: 'light', collage: 'light' }[cur.b.bg] || 'dark')); }
  else tone = drawBeat(cur.b, bt, t);
  // regalo del gancho: pequeño en la esquina mientras no llega el final
  const last = timeline.segments.length - 1, regalo = timeline.segments.findIndex(s => s.scene === 'regalo');
  if (cur.si > 0 && (regalo < 0 || cur.si < regalo)) { const w = (t % 6) < 0.5 ? Math.sin(t * 40) * 0.18 : 0; giftIcon(990, 205, 0.42, 0, w);
    ctx.save(); ctx.font = '800 22px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = tone === 'dark' ? '#fff' : INK; ctx.fillText('AL FINAL', 990, 262); ctx.restore(); }
  captions(t, tone);
  return out.toDataURL('image/jpeg', 0.94);
};
// ------------------------------------------------------------------ plantillas de tomas compartidas (tanda 6)
const H6 = {
  // gancho «Santa Claus»: pregunta → «3 datos» → promesa del regalo al final
  gancho(c, d, o) {
    const b = [{ at: 0, bg: o.bg ?? 'lujo', d3: o.d3 ?? { bottles: [[0, 0, 0, 1]], orbit: 0.45, dist: 7.2 }, tone: 'dark', push: 0.04,
      els: [{ k: 'txt', s: o.q, y: o.qy ?? 360, size: o.qs ?? 86, tone: 'dark', shadow: true, step: 0.05 }, ...(o.els ?? [])] }];
    if (c.tres != null) b.push({ at: c.tres - 0.15, bg: 'dark', els: [
      { k: 'num', v: 3, y: 900, size: 520, dur: 0.4 }, { k: 'txt', s: o.tresTxt ?? '_datos_ que no sabías', y: 1090, size: 80, tone: 'dark', at: 0.2 },
      { k: 'circle', x: 540, y: 740, rx: 250, ry: 270, at: 0.35 }] });
    const tr = c.final ?? c.regalo;
    if (tr != null) b.push({ at: tr - 0.2, bg: 'paper', els: [
      { k: 'txt', s: 'Quédate hasta el _final_', y: 330, size: 78 },
      { k: 'phone', y: 860, s: 0.74, inner: [
        { k: 'txt', s: 'Hay un *regalo*\nal final', x: 230, y: 230, size: 46, tone: 'dark', at: 0.3 },
        { k: 'gift', x: 230, y: 520, s: 1.3, at: 0.5 },
        { k: 'line', x1: 40, y1: 800, x2: 380, y2: 800, at: 0.6, c: RED, lw: 8 }, { k: 'gift', x: 410, y: 800, s: 0.32, at: 1.0 }] },
      { k: 'sticker', a: 'Tu regalo', b: 'te espera', x: 790, y: 1180, rot: -0.07, at: 0.9 }] });
    return b;
  },
  // encabezado de dato: DATO 0n + título + elementos
  dato(n, t, els = [], o = {}) { return { at: o.at ?? 0, bg: o.bg ?? 'paper', tr: o.tr, d3: o.d3, push: 0.06,
    els: [{ k: 'head', lab: o.lab ?? 'DATO', n, of: 3, t, y: o.y ?? 360 }, ...els] }; },
  // el regalo se abre
  regalo(t, els = [], o = {}) { return { at: 0, bg: 'dark', tr: 'zoom', push: 0.05, els: [
    { k: 'gift', x: 540, y: 760, s: 2.2, at: 0, open: 0.55, shake: 2 },
    { k: 'txt', s: 'El _regalo_', y: 360, size: 110, tone: 'dark' },
    { k: 'txt', s: t, y: 1120, size: 64, tone: 'dark', at: 0.7 }, ...els] }; },
  // cierre con pregunta y llamada a comentar
  final(q, o = {}) { return [{ at: 0, bg: o.bg ?? 'collage', tr: 'tear', els: [
    { k: 'paper', x: 540, y: 620, w: 920, h: 520, c: '#f7f2ea', rot: -0.03, tape: true, seed: 8 },
    { k: 'txt', s: q, y: 560, size: 74, w: 820 },
    { k: 'sticker', a: o.a ?? 'Comenta', b: o.b ?? 'aquí abajo', x: 540, y: 1080, rot: 0.05, at: 0.6, s: 1.3 },
    { k: 'gift', x: 860, y: 260, s: 0.8, at: 0.2, open: 0.3 }] }]; },
};
// ================================================================== ¿PUEDES SUBIR TU PERFUME AL AVIÓN?
const BEATS = {
  gancho: (c, d) => [
    { at: 0, bg: 'neon', els: [{ k: 'neon', s: '¿PERFUME', y: 470, size: 120, c: CYAN }, { k: 'neon', s: 'en el avión?', y: 640, size: 110, c: MAG, serif: true, at: 0.2 },
      { k: 'icon', name: 'plane', x: 540, y: 1000, s: 2.4, c: '#ffffff', at: 0.3, float: true }, { k: 'icon', name: 'bottle', x: 800, y: 1150, s: 1.1, c: '#ff8ad8', at: 0.6, float: true }] },
    { at: c.reglas - 0.15, bg: 'dark', els: [{ k: 'num', v: 3, y: 900, size: 520, dur: 0.4 }, { k: 'txt', s: '_reglas_ que casi nadie sabe', y: 1090, size: 72, tone: 'dark', at: 0.2 }, { k: 'circle', x: 540, y: 740, rx: 250, ry: 270, at: 0.35 }] },
    ...H6.gancho({ final: c.final }, d, {}).slice(1),
  ],
  dato1: (c, d) => [
    H6.dato(1, 'En la _maleta de mano_', [{ k: 'icon', name: 'suitcase', x: 540, y: 880, s: 3, c: INK, at: 0.3 }], { lab: 'REGLA' }),
    { at: c.cien - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Máximo', y: 520, size: 80, tone: 'dark' }, { k: 'num', v: 100, suf: ' ml', y: 880, size: 300, at: 0.1 }, { k: 'txt', s: 'por _frasco_', y: 1040, size: 86, tone: 'dark', at: 0.4 }] },
    { at: c.bolsa - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Todo en una bolsa\n_transparente_', y: 340, size: 84 }, { k: 'icon', name: 'bag', x: 540, y: 880, s: 4.2, c: '#6fb3d2', at: 0.2 },
      { k: 'icon', name: 'bottle', x: 440, y: 900, s: 1.2, c: '#ffb0c8', at: 0.4 }, { k: 'icon', name: 'drop', x: 620, y: 920, s: 0.9, c: '#9fd6ff', at: 0.5 }, { k: 'sticker', a: '~1 litro', b: 'en total', x: 820, y: 1200, at: 0.7 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'El frasco _a la mitad_', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 3.6, c: '#c79bff', at: 0.3 }], { lab: 'REGLA', bg: 'paper' }),
    { at: c.nopasa - 0.3, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 760, h: 560, c: '#f7f2ea', rot: -0.03, tape: true, seed: 6 },
      { k: 'num', v: 200, suf: ' ml', y: 760, size: 220, color: INK }, { k: 'icon', name: 'cross', x: 540, y: 700, s: 3.2, c: RED, at: 0.35 }, { k: 'sticker', a: 'NO PASA', x: 540, y: 1100, rot: 0.06, at: 0.5, s: 1.4 }] },
    { at: c.dice - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Cuenta lo que _dice_\nel frasco', y: 360, size: 86 },
      { k: 'card', x: 190, y: 620, w: 700, h: 520, title: 'ETIQUETA DEL FRASCO', rows: [['Capacidad', '!200 ml'], ['Lo que queda', '90 ml'], ['¿Cuál cuenta?', '!la etiqueta']], at: 0.2 }, { k: 'circle', x: 760, y: 765, rx: 150, ry: 60, at: 0.9 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Maleta _documentada_', [{ k: 'icon', name: 'suitcase', x: 540, y: 860, s: 3.2, c: RED, at: 0.3 }, { k: 'icon', name: 'check', x: 760, y: 1080, s: 1.4, c: '#2bb673', at: 0.6 }], { lab: 'REGLA' }),
    { at: c.dutyfree - 0.2, bg: 'lujo', d3: { bottles: [[3, -0.9, 0, 0.7, 0xc79bff], [0, 0.9, 0, 0.7, 0xffb0c8]], orbit: 0.4, dist: 8 }, tone: 'dark', els: [{ k: 'txt', s: '*Duty free*', y: 360, size: 110, tone: 'dark', shadow: true }, { k: 'txt', s: 'después de la revisión', y: 470, size: 60, tone: 'dark', shadow: true, at: 0.2 }] },
    { at: c.sellado - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Bolsa _sellada_', y: 340, size: 96 }, { k: 'icon', name: 'bag', x: 540, y: 870, s: 4, c: RED, at: 0.2 }, { k: 'icon', name: 'bottle', x: 540, y: 900, s: 1.6, c: '#c79bff', at: 0.35 },
      { k: 'sticker', a: 'Sí sube', b: 'al avión', x: 800, y: 1200, at: 0.6 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('Que no se te _derrame_'),
    { at: c.presion - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'PRESIÓN', y: 520, size: 150, c: CYAN }, { k: 'icon', name: 'plane', x: 540, y: 860, s: 1.8, c: '#ffffff', at: 0.2, rot: -0.3 },
      { k: 'rain', name: 'drop', n: 16, s: 0.4, cols: ['#ff8ad8', '#38f2ff'], seed: 2 }, { k: 'txt', s: 'el perfume se puede _salir_', y: 1180, size: 62, tone: 'dark', at: 0.4 }] },
    { at: c.cinta - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 800, h: 640, c: '#f7f2ea', rot: 0.02, seed: 9 }, { k: 'icon', name: 'bottle', x: 540, y: 780, s: 3, c: '#ffb0c8', at: 0.1 },
      { k: 'paper', x: 540, y: 600, w: 260, h: 70, c: '#f5e9b8', rot: -0.2, at: 0.4, seed: 12 }, { k: 'txt', s: '_cinta_ en la tapa', y: 1160, size: 76, at: 0.3 }] },
    { at: c.cierre - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Y en bolsa\n_con cierre_', y: 340, size: 90 }, { k: 'icon', name: 'bag', x: 540, y: 900, s: 4, c: '#6fb3d2', at: 0.2 }, { k: 'icon', name: 'bottle', x: 540, y: 930, s: 1.6, c: '#ffb0c8', at: 0.3 },
      { k: 'sticker', a: 'Llega', b: 'completo', x: 800, y: 1220, at: 0.7 }] },
  ],
  final: (c, d) => [
    { at: 0, bg: 'dark', els: [{ k: 'txt', s: 'Las reglas cambian\nsegún el _país_', y: 520, size: 84, tone: 'dark' }, { k: 'icon', name: 'plane', x: 540, y: 950, s: 2, c: '#ffffff', at: 0.3, float: true }] },
    ...(c.carisimo != null ? [{ at: c.carisimo - 0.2, bg: 'lujo', d3: { bottles: [[1, 0, 0, 0.9, 0xf2c46a]], orbit: 0.6, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: 'Si es carísimo:\n_frasquito de viaje_', y: 360, size: 84, tone: 'dark', shadow: true }] }] : []),
    ...H6.final('¿Ya te quitaron un\nperfume en el _aeropuerto_?').map(b => ({ ...b, at: c.quitaron != null ? c.quitaron - 0.3 : d * 0.7 })),
  ],
};
window.ready = true;
