// ================================================================== prueba de física real (Rapier)
ambiente({ cielo: 0xd8ecff, piso: 0xeee6d6, colinas: [0xb8d8a0, 0xc6dca8, 0xaed09a, 0xbcd6a2, 0xb4d29c], rim: 0xffffff });
const bot = reg(makeChar({ color: 0x3f7fd0 }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xf28cb8, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 0.7);
const rngF = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
const VS = 0.6, VH = 1.2;     // frascos a escala 0.6
const COLS = [0xe0503a, 0x8e5bd8, 0x47b39a, 0xffb347, 0x5aa9e6, 0xf28cb8, 0xd8642a];
const mkFrasco = (i, kz = 1) => { const g = reg(makeVial(COLS[i % COLS.length], VH, COL.ORO)); g.scale.set(VS, VS, VS * kz); g.userData.off = V(0, -VH * VS / 2, 0); return g; };
const mkPildora = (c1, c2, r = 0.13, h = 0.3) => { const g = reg(new THREE.Group());
  [[c1, 1], [c2, -1]].forEach(([c, k]) => { const cy = cyl(r, r, h / 2, c, 24); cy.position.y = k * h / 4; const s = sph(r, c, 24); s.position.y = k * h / 2; g.add(cy, s); }); return g; };
// cuerpo del frasco: botella + tapa
const fFrasco = (w, F, o, kz = 1) => F.compuesto(w, [[0.7 * VS, VH * VS, 0.45 * VS * kz], [0.36 * VS, 0.38 * VS, 0.36 * VS * kz, 0, VH * VS / 2 + 0.2 * VS, 0]], { masa: 0.6, friccion: 0.5, rebote: 0.2, ...o });

// 1) lluvia de frascos y píldoras
const L_obj = [...[0, 1, 2, 3, 4].map(i => mkFrasco(i)), ...[[0xe0342a, 0xfff1e0], [0x47b39a, 0xfff1e0], [0xffb347, 0x8e5bd8], [0x5aa9e6, 0xfff1e0]].map(c => mkPildora(...c))];
const L_sim = () => simula('lluvia', (w, F) => L_obj.map((o, i) => {
  const p = { x: -0.95 + ((i * 5) % 9) / 8 * 1.9, y: 3.0, z: 0.05 + rngF() * 0.5, rot: [rngF() * 6, rngF() * 6, rngF() * 6], t0: 0.2 + i * 0.24 };
  const b = i < 5 ? fFrasco(w, F, p) : F.capsula(w, 0.13, 0.3, { masa: 0.12, rebote: 0.45, friccion: 0.6, ...p });
  b.setAngvel({ x: rngF() * 3 - 1.5, y: rngF() * 3 - 1.5, z: rngF() * 3 - 1.5 }, true); return b; }), 4.6);

// 2) dominó de frascos planos en curva
const D_N = 8, DX = i => -1.25 + i * 0.42, DZ = i => 0.2 - Math.sin(i / (D_N - 1) * Math.PI) * 0.45;
const D_obj = Array.from({ length: D_N }, (_, i) => mkFrasco(i + 2, 0.5));
const D_dir = i => { const a = Math.max(0, i - 1), b = Math.min(D_N - 1, i + 1); const dx = DX(b) - DX(a), dz = DZ(b) - DZ(a), l = Math.hypot(dx, dz); return [dx / l, dz / l]; };
const D_sim = () => simula('domino', (w, F) => {
  const cs = D_obj.map((_, i) => { const [ux, uz] = D_dir(i); return fFrasco(w, F, { x: DX(i), y: VH * VS / 2 + 0.002, z: DZ(i), rot: [0, Math.atan2(ux, uz), 0] }, 0.5); });
  const [ux, uz] = D_dir(0);
  return { cuerpos: cs, en: [[1.0, (c, F) => F.empuja(c[0], 0.3 * ux, 0, 0.3 * uz, 0, 0.3, 0)]] }; }, 4.6);

// 3) boliche: una bola tumba 10 frascos
const PINS = []; [1, 2, 3, 4].forEach((n, r) => { for (let i = 0; i < n; i++) PINS.push([0.2 + r * 0.42, (i - (n - 1) / 2) * 0.46]); });
const B_obj = PINS.map((_, i) => mkFrasco(i, 0.7));
const bola = reg(sph(0.3, 0x2a2a3a, 32)); const brillo = sph(0.05, 0xffffff, 10); brillo.position.set(-0.1, 0.12, 0.17); bola.add(brillo); keep(brillo);
const B_sim = () => simula('boliche', (w, F) => {
  const cs = PINS.map(([x, z], i) => fFrasco(w, F, { x, y: VH * VS / 2 + 0.002, z, rot: [0, 0.25 * ((i * 7) % 5 - 2) / 2, 0], friccion: 0.9, masa: 0.45 }, 0.7));
  const bl = F.esfera(w, 0.3, { masa: 7, x: -2.8, y: 0.3, z: 0.1, t0: 0.7, amort: 0.01, amortGiro: 0.01, friccion: 0.3, rebote: 0.1 }); cs.push(bl);
  return { cuerpos: cs, en: [[0.7, (c, F) => { F.vel(c[PINS.length], 5.6, 0, -0.06); F.giro(c[PINS.length], 0, 0, -21); }]] }; }, 4.6);

// 4) torre de cajas y píldora lanzada
const CJ = [], T_obj = [];
[4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) { const b = reg(box(0.5, 0.36, 0.36, [0xf6efe0, 0xe8d6b8, 0xd9c4a0][(r + i) % 3], 0.04)); const l = box(0.5, 0.06, 0.37, 0xe0342a, 0.01); b.add(l); keep(l); T_obj.push(b); CJ.push([-0.2 + (i - (n - 1) / 2) * 0.52, 0.18 + r * 0.36]); } });
const proyectil = mkPildora(0x8e5bd8, 0xfff1e0, 0.14, 0.32); T_obj.push(proyectil);
const T_sim = () => simula('torre', (w, F) => {
  const cs = CJ.map(([x, y]) => F.caja(w, 0.5, 0.36, 0.36, { masa: 0.2, x, y: y + 0.001, z: 0, friccion: 0.4, rebote: 0.1 }));
  const p = F.capsula(w, 0.14, 0.32, { masa: 1.4, x: -2.2, y: 0.62, z: 0, rot: [0, 0, Math.PI / 2], t0: 1.05, rebote: 0.4 }); cs.push(p);
  return { cuerpos: cs, en: [[1.05, (c, F) => { F.vel(c[c.length - 1], 7, 0.8, 0); F.giro(c[c.length - 1], 0, 0, -8); }]] }; }, 4.6);

const SCENES = {
  lluvia(lt, d) { L_sim().aplica(lt, L_obj);
    HB(lt, -0.8, -1.3, 0.25, { scared: lt > 1.0 && lt < 3.0, shrug: lt > 3.3 }); HP(lt, 0.85, -1.35, -0.3, { scared: lt > 1.2 && lt < 3.2, cheer: lt > 3.4 });
    return cam(lt, d, V(0, 0.9, 0), 7.0, 1.4, -0.12, 0.12); },
  domino(lt, d) { D_sim().aplica(lt, D_obj);
    HP(lt, -1.75, -0.2, 0.8, { point: lt > 0.5 && lt < 1.2, cheer: lt > 3.4 }); HB(lt, 1.6, -1.1, -0.5, { scared: lt > 2.2 && lt < 3.0, shrug: lt > 3.3 });
    return cam(lt, d, V(0.25, 0.5, 0), 7.8, 2.3, 0.28, 0.1); },
  boliche(lt, d) { B_sim().aplica(lt, [...B_obj, bola]); if (lt < 0.7) bola.visible = false;
    HP(lt, 2.7, -1.15, -1.9, { scared: lt > 1.2 && lt < 1.9, cheer: lt > 2.2 }); HB(lt, 2.7, 1.2, -1.25, { scared: lt > 1.2 && lt < 2.0, shrug: lt > 2.6 });
    return cam(lt, d, V(0.9, 0.55, 0), 7.2, 1.3, -1.32, -1.08); },
  torre(lt, d) { T_sim().aplica(lt, T_obj); if (lt < 1.05) proyectil.visible = false;
    HP(lt, -1.05, 1.1, 0.6, { point: lt > 0.5 && lt < 1.3, cheer: lt > 2.6 });
    return cam(lt, d, V(0.55, 0.65, 0), 7.4, 1.2, -0.06, 0.08); },
};
