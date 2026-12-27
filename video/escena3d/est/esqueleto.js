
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
