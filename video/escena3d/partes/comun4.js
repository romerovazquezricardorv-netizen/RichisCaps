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
