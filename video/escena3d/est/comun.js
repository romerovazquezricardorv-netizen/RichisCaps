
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
