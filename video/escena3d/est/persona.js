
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
