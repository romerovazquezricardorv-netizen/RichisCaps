
// ================================================================== VIDEO 3: EL OLOR DE UNA ROSA (DESTILACIÓN)
const PINK = 0xf06a9a, OIL = 0xf5c542, WATER = 0x8fd3f5;
// ---- rosas
const heroRose = reg(makeRose(PINK, 1.8));
const field = [];
{ const r = rng(77); for (let i = 0; i < 26; i++) { const ro = reg(makeRose([PINK, 0xe24a80, 0xf59ab8][i % 3], 0.9 + r() * 0.8)); ro.position.set((r() - 0.5) * 9, 0, -1 - r() * 6); ro.rotation.y = r() * 6; ro.userData.t = r(); field.push(ro); } }
const pBottle = reg(new THREE.Group());
{ const gl = lathe([[0.001, 0], [0.7, 0], [0.75, 0.08], [0.75, 1.3], [0.68, 1.42], [0.25, 1.5], [0.22, 1.72], [0.001, 1.72]], glassMat(0xffe0ec, 0.3), 48); gl.renderOrder = 3;
  const liq = lathe([[0.001, 0.06], [0.68, 0.06], [0.68, 1.05], [0.001, 1.05]], toon(PINK, { noLine: true }), 48); liq.renderOrder = 1;
  const rg = glassRings(0.75, 1.3); rg.position.y = 0.69; const cap = cyl(0.3, 0.3, 0.5, COL.ORO, 32); cap.position.y = 1.95;
  const lb = perfumeLabel(0.9, 0.5, 'ROSA', 'eau de parfum'); lb.position.set(0, 0.6, 0.77);
  pBottle.add(liq, gl, rg, cap, lb, blob(0.9)); pBottle.scale.setScalar(0.7); }
const scent = makeEmitter(40, PINK, 0.07);
// ---- olla, fuego, vapor
const rig = reg(new THREE.Group());
const pot = makePot(0.85, 1.0); pot.position.set(0, 0.8, 0); rig.add(pot);
[[-1, -1], [1, -1], [0, 1]].forEach(([a, b]) => { const l = cyl(0.05, 0.05, 0.85, COL.NEGRO, 8); l.position.set(a * 0.7, 0.42, b * 0.55); rig.add(l); });
const ring = tor(0.75, 0.05, COL.NEGRO); ring.rotation.x = Math.PI / 2; ring.position.y = 0.82; rig.add(ring); rig.add(blob(1.4));
const flames = [0, 1, 2, 3, 4].map(i => { const f = makeFlame(0.75); f.position.set((i - 2) * 0.3, 0.02, (i % 2) * 0.2 - 0.1); rig.add(f); return f; });
keep(...flames, pot.userData.water);
const petalsIn = makeEmitter(26, PINK, 0.1, { geo: PETAL_P, line: true });
const steam = makeEmitter(30, 0xffffff, 0.16, { line: true });
const lid = reg(lathe([[0.95, 0], [0.9, 0.18], [0.7, 0.42], [0.4, 0.58], [0.2, 0.62], [0.001, 0.63]], COL.COBRE, 48)); lid.position.set(0, 1.85, 0);
const NECK = [[0, 2.45, 0], [0.05, 2.95, 0], [0.5, 3.25, 0], [1.4, 3.15, 0], [2.3, 2.7, 0], [2.75, 2.35, 0]];
const neck = reg(tube(NECK, 0.12, COL.COBRE));
const neckCurve = new THREE.CatmullRomCurve3(NECK.map(p => V(...p)));
const gasDots = makeEmitter(22, 0xffffff, 0.09, { line: true });
const gasDotsP = makeEmitter(14, PINK, 0.07);
const puffOut = makeEmitter(18, 0xffffff, 0.2, { line: true });
// ---- condensador
const tank = reg(new THREE.Group());
{ const w = box(1.6, 2.1, 1.3, glassMat(0xd7f0ff, 0.25), 0.1); w.renderOrder = 3; const fr = glassFrame(1.6, 2.1, 1.3, 0.1);
  const wat = box(1.5, 1.75, 1.2, toon(0x7cc9ef, { transparent: true, opacity: 0.55, noLine: true }), 0.08); wat.position.y = -0.15; wat.renderOrder = 2;
  const coil = helix(0.45, 1.5, 4, 0.07, COL.COBRE); coil.position.y = -0.85;
  const out = tube([[0.45, -0.85, 0], [0.75, -0.95, 0], [1.0, -1.0, 0]], 0.07, COL.COBRE);
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const l = cyl(0.05, 0.05, 0.6, COL.NEGRO, 8); l.position.set(a * 0.7, -1.35, b * 0.55); return l; });
  const lab = label('AGUA FRÍA', 1.1, { bg: '#ffffff', color: '#2f5fd0' }); lab.position.set(0, 0.62, 0.66);
  const ice = [0, 1, 2].map(i => { const c = box(0.25, 0.25, 0.25, toon(0xffffff, { transparent: true, opacity: 0.85 }), 0.05); c.position.set(-0.4 + i * 0.4, 0.62, -0.2 + i * 0.15); c.rotation.set(i, i * 2, 0); return c; });
  tank.add(wat, coil, out, w, fr, lab, ...legs, ...ice); }
tank.position.set(3.4, 1.65, 0);
const drip = makeEmitter(10, WATER, 0.07, { line: true });
const DRIP_P = V(4.4, 0.65, 0);
// ---- vaso receptor con capas
const beaker = reg(makeBeaker(0.5, 1.0)); beaker.position.set(4.45, 0, 0);
const bWater = layer(0.47, toon(WATER, { noLine: true, transparent: true, opacity: 0.85 })); beaker.add(bWater); keep(bWater);
const bOil = layer(0.47, toon(OIL, { noLine: true })); beaker.add(bOil); keep(bOil);
const oilDrops = makeEmitter(12, OIL, 0.06);
// ---- analogía: tapa de olla escurriendo
const anaPot = reg(new THREE.Group());
{ const p = makePot(0.9, 0.8); const l = lathe([[0.95, 0], [0.85, 0.12], [0.5, 0.25], [0.001, 0.3]], toon(0xdfe6ea, { transparent: true, opacity: 0.55 }), 48); l.material = toon(0xdfe6ea); l.position.set(0.45, 1.45, 0.2); l.rotation.z = 0.55; l.rotation.x = 0.25;
  const kn = sph(0.1, COL.NEGRO); kn.position.set(0, 0.3, 0); l.add(kn); anaPot.add(p, l, blob(1.2)); anaPot.userData.lid = l; }
anaPot.position.set(30, 0, 0);
const anaDrops = makeEmitter(10, WATER, 0.06, { line: true });
// ---- separador (vaso florentino)
const flor = reg(new THREE.Group());
const FH = 2.2;
{ const g = mesh(new THREE.CylinderGeometry(0.55, 0.6, FH, 40, 1, true), glassMat(0xeaf6ff, 0.22)); g.position.y = FH / 2; g.renderOrder = 3;
  const rg = glassRings(0.58, FH); rg.position.y = FH / 2;
  const arm = tube([[0.55, 0.2, 0], [0.85, 0.2, 0], [0.9, 1.5, 0], [1.0, 1.6, 0], [1.35, 1.6, 0]], 0.07, glassMat(0xeaf6ff, 0.35));
  const armL = tube([[0.55, 0.2, 0], [0.85, 0.2, 0], [0.9, 1.5, 0], [1.0, 1.6, 0], [1.35, 1.6, 0]], 0.03, toon(WATER, { noLine: true }));
  const st = makeStand(2.6, 1.8); st.position.y = -0.34; flor.add(st, g, rg, arm, armL); }
const fWater = layer(0.53, toon(WATER, { noLine: true, transparent: true, opacity: 0.85 })); flor.add(fWater); keep(fWater);
const fOil = layer(0.53, toon(OIL, { noLine: true })); flor.add(fOil); keep(fOil);
const fArrowUp = reg(makeArrow(COL.ROJO, 0.7, 0.12)), fArrowDn = reg(makeArrow(0x2f5fd0, 0.7, 0.12));
const fStream = makeEmitter(14, WATER, 0.06, { line: true });
const oilTag = reg(label('ACEITE', 1.0, { bg: '#ffffff', color: '#1c1c1c' })), waterTag = reg(label('AGUA', 0.9, { bg: '#ffffff', color: '#2f5fd0' }));
// ---- agua de rosas
const rwBottle = reg(new THREE.Group());
{ const gl = lathe([[0.001, 0], [0.55, 0], [0.6, 0.08], [0.6, 1.6], [0.5, 1.75], [0.2, 1.85], [0.18, 2.1], [0.001, 2.1]], glassMat(0xe8f6ff, 0.3), 40); gl.renderOrder = 3;
  const lq = lathe([[0.001, 0.05], [0.55, 0.05], [0.55, 1.4], [0.001, 1.4]], toon(0xd6efff, { noLine: true }), 40); lq.renderOrder = 1;
  const rg = glassRings(0.6, 1.55); rg.position.y = 0.82; const cap = cyl(0.22, 0.22, 0.35, COL.MADERA, 24); cap.position.y = 2.25;
  const lb = perfumeLabel(0.85, 0.55, 'AGUA DE ROSAS', '250 ml'); lb.position.set(0, 0.8, 0.62);
  const minirose = makeRose(PINK, 0.01); minirose.scale.setScalar(0.5); minirose.position.set(0, 2.42, 0); rwBottle.add(lq, gl, rg, cap, lb, minirose, blob(0.8)); }
const face = reg(new THREE.Group());
{ const d = cyl(0.75, 0.75, 0.12, 0xffd9b8, 48); d.rotation.x = Math.PI / 2;
  const e1 = sph(0.08, COL.NEGRO), e2 = sph(0.08, COL.NEGRO); e1.position.set(-0.25, 0.15, 0.08); e2.position.set(0.25, 0.15, 0.08);
  const sm = tube([[-0.28, -0.2, 0.08], [0, -0.36, 0.08], [0.28, -0.2, 0.08]], 0.03, flat(0x1c1c1c), 16);
  const ch1 = mesh(new THREE.CircleGeometry(0.12, 20), flat(0xf59ab8)), ch2 = ch1.clone(); ch1.position.set(-0.45, -0.08, 0.07); ch2.position.set(0.45, -0.08, 0.07);
  face.add(d, e1, e2, sm, ch1, ch2); face.scale.setScalar(0.65); }
const flan = reg(new THREE.Group());
{ const plt = cyl(0.8, 0.7, 0.06, COL.BLANCO, 40); const b = lathe([[0.001, 0], [0.55, 0], [0.45, 0.5], [0.001, 0.5]], 0xf6d27a, 40); b.position.y = 0.03;
  const top = cyl(0.45, 0.45, 0.05, 0xb5621e, 40); top.position.y = 0.55; const pt = mesh(PETAL_GEO, PINK); pt.scale.setScalar(0.4); pt.position.set(0.05, 0.62, 0); pt.rotation.x = -1.2;
  flan.add(plt, b, top, pt); flan.scale.setScalar(0.7); }
const mist = makeEmitter(24, 0xd6efff, 0.07);
// ---- balanza
const scale = reg(new THREE.Group());
const beamG = new THREE.Group(); beamG.position.y = 3.0;
const panL = new THREE.Group(), panR = new THREE.Group();
{ const post = cyl(0.12, 0.16, 3.0, COL.ORO, 24); post.position.y = 1.5; const foot = cyl(0.9, 1.0, 0.18, COL.MADERA, 40); foot.position.y = 0.09;
  const bm = box(4.4, 0.14, 0.18, COL.ORO, 0.05); const pv = sph(0.16, COL.ORO); beamG.add(bm, pv);
  [[panL, -2.1], [panR, 2.1]].forEach(([p, x]) => { p.position.x = x;
    [-1, 0, 1].forEach(k => { const s = cyl(0.015, 0.015, 1.4, COL.NEGRO, 6); s.position.set(k * 0.45, -0.7, k === 0 ? 0.4 : -0.2); s.rotation.z = -k * 0.3; p.add(s); });
    const dish = lathe([[0.001, 0], [0.8, 0.02], [0.9, 0.2], [0.85, 0.22], [0.001, 0.08]], COL.ORO, 40); dish.position.y = -1.45; p.add(dish); beamG.add(p); });
  scale.add(foot, post, beamG, blob(1.5)); scale.scale.setScalar(0.75); }
keep(beamG, panL, panR);
const vial = new THREE.Group();
{ const g = lathe([[0.001, 0], [0.22, 0], [0.24, 0.05], [0.24, 0.55], [0.1, 0.65], [0.1, 0.78], [0.001, 0.78]], glassMat(0xfff2c8, 0.35), 32); g.renderOrder = 3;
  const l = lathe([[0.001, 0.03], [0.21, 0.03], [0.21, 0.45], [0.001, 0.45]], toon(OIL, { noLine: true }), 32); const c = cyl(0.12, 0.12, 0.18, COL.ORO, 20); c.position.y = 0.86;
  const t = label('1 KG', 0.5, { bg: '#ffffff' }); t.position.set(0, 0.28, 0.25); vial.add(l, g, c, t); }
vial.position.y = -1.43; vial.scale.setScalar(1.5); panL.add(vial); keep(vial);
const petalPile = lathe([[1.3, 0], [1.2, 0.3], [0.85, 0.9], [0.4, 1.3], [0.001, 1.4]], toon(PINK, { map: canvasTex(256, 256, (x, w, h) => { const r = rng(5); x.fillStyle = '#f06a9a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { x.fillStyle = ['#e24a80', '#f59ab8', '#ffc2d6'][i % 3]; x.beginPath(); x.ellipse(r() * w, r() * h, 10 + r() * 8, 6 + r() * 4, r() * 3, 0, 7); x.fill(); x.strokeStyle = 'rgba(120,20,60,0.5)'; x.lineWidth = 2; x.stroke(); } }, [3, 2]) }), 40);
petalPile.position.y = -1.43; panR.add(petalPile); keep(petalPile);
const pileRain = makeEmitter(40, PINK, 0.12, { geo: PETAL_P, line: true });
const tonTag = reg(label('3,000-5,000 KG', 1.9, { bg: '#ffffff', color: '#e0342a' }));
// ---- cosecha
const basket = reg(new THREE.Group());
{ const b = lathe([[0.001, 0], [0.8, 0], [1.05, 0.75], [1.1, 0.8], [1.0, 0.82], [0.75, 0.08], [0.001, 0.08]], COL.MADERA, 40);
  const h = tor(0.9, 0.05, COL.MADERA); h.position.y = 0.8; h.rotation.y = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const r = tor(0.82 + i * 0.07, 0.025, toon(0xb07a42), 40); r.rotation.x = Math.PI / 2; r.position.y = 0.15 + i * 0.18; b.add(r); }
  const fill = lathe([[1.0, 0], [0.8, 0.2], [0.001, 0.3]], PINK, 40); fill.position.y = 0.55; basket.add(b, h, fill, blob(1.2)); basket.userData.fill = fill; }
keep(basket.userData.fill);
const scissors = reg(new THREE.Group());
const bladeA = new THREE.Group(), bladeB = new THREE.Group();
{ [[bladeA, 1], [bladeB, -1]].forEach(([b, s]) => { const bl = box(1.0, 0.1, 0.04, COL.ACERO, 0.03); bl.position.x = 0.5; const rg = tor(0.17, 0.05, COL.ROJO); rg.position.set(-0.3, s * 0.15, 0); b.add(bl, rg); scissors.add(b); });
  const pin = sph(0.05, COL.NEGRO); scissors.add(pin); }
keep(bladeA, bladeB);
const moon = reg(new THREE.Group());
{ const m = mesh(new THREE.CircleGeometry(0.6, 40), flat(0xfff1a8)); const cut = mesh(new THREE.CircleGeometry(0.55, 40), flat(0x2b3a67)); cut.position.set(0.3, 0.15, 0.01);
  const sky = mesh(new THREE.CircleGeometry(1.6, 48), flat(0x2b3a67)); sky.position.z = -0.02; const rim = tor(1.6, 0.05, flat(0x1c1c1c)); rim.position.z = -0.01;
  moon.scale.setScalar(0.55); moon.add(sky, rim, m, cut); for (let i = 0; i < 6; i++) { const s = mesh(new THREE.CircleGeometry(0.05, 5), flat(0xffffff)); const a = i * 1.1; s.position.set(Math.cos(a) * 1.1, Math.sin(a) * 1.0, 0.01); moon.add(s); } }
const fallRoses = [0, 1, 2, 3].map(() => { const r = reg(makeRose(PINK, 0.6)); return r; });
// ---- dinero y laboratorio
const bigVial = reg(new THREE.Group());
{ const v = vial.clone(); v.position.y = 0; v.scale.setScalar(2.2); bigVial.add(v, blob(0.6)); }
const coins = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const c = reg(cyl(0.3, 0.3, 0.06, COL.ORO, 28)); return c; });
const priceTag = reg(label('MILES DE USD', 1.6, { bg: '#ffffff', color: '#1e5a2a' }));
const labFlask = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.75, 0], [0.8, 0.1], [0.75, 0.5], [0.25, 1.3], [0.22, 1.8], [0.27, 1.85], [0.001, 1.85]], glassMat(0xeaf6ff, 0.3), 40); g.renderOrder = 3;
  const l = lathe([[0.001, 0.04], [0.74, 0.04], [0.78, 0.1], [0.72, 0.5], [0.55, 0.72], [0.001, 0.72]], toon(PINK, { noLine: true }), 40);
  const mol = new THREE.Group(); const at = [[0, 0, 0], [0.45, 0.25, 0], [-0.4, 0.3, 0.1], [0.1, -0.45, 0.1], [0.8, -0.05, 0]];
  at.forEach(([x, y, z], i) => { const s = sph(0.14, i % 2 ? COL.BLANCO : COL.ROJO); s.position.set(x, y, z); mol.add(s); });
  [[0, 1], [0, 2], [0, 3], [1, 4]].forEach(([a, b]) => { const s = tube([at[a], at[b]], 0.035, COL.NEGRO, 4); mol.add(s); });
  mol.position.set(0.85, 1.55, 0.3); mol.userData.isMol = true;
  labFlask.add(l, g, mol, blob(1.0)); labFlask.userData.mol = mol; }
keep(labFlask.userData.mol);
const labTag = reg(label('LABORATORIO', 1.5, { bg: '#ffffff', color: '#2f5fd0' }));
// ---- jazmín (final)
const jas = reg(new THREE.Group());
{ const st = cyl(0.04, 0.05, 1.6, COL.HOJA, 10); st.position.y = 0.8; jas.add(st);
  const head = new THREE.Group(); head.position.y = 1.6; [[0, 0, 0], [0.35, -0.15, 0.1], [-0.3, -0.2, -0.1]].forEach(([x, y, z], i) => { const f = makeJasmine(i ? 0.8 : 1.1); f.position.set(x, y, z); f.rotation.x = 0.5; head.add(f); });
  [[0.6, 1], [1.1, -1]].forEach(([y, s]) => { const l = sph(0.18, COL.HOJA, 16); l.scale.set(1.5, 0.25, 0.7); l.position.set(s * 0.18, y, 0); l.rotation.z = s * 0.5; jas.add(l); });
  jas.add(head, blob(0.7)); jas.userData.head = head; }
keep(jas.userData.head);
const jasFlames = [0, 1, 2].map(i => reg(makeFlame(0.9)));

// ------------------------------------------------------------------ helpers
function fire(lt) { flames.forEach((f, i) => flicker(f, lt, i)); }
function waterLevel(p) { const w = pot.userData.water; w.position.y = lerp(0.3, 0.72, p) * pot.userData.h; }
function alongCurve(im, curve, lt, t0, speed = 0.5, seed = 1, wob = 0.04) {   // partículas que viajan por el tubo
  const n = im.userData.n, r = rng(seed); if (lt < t0) { im.visible = false; return; } im.visible = true;
  for (let i = 0; i < n; i++) { const ph = r(), a = r() * 6; const u = ((lt - t0) * speed + ph) % 1; const born = (lt - t0) * speed + ph >= 1 || ph <= (lt - t0) * speed;
    if (!born && u > (lt - t0) * speed) { _m4.makeScale(0, 0, 0); im.setMatrixAt(i, _m4); continue; }
    _p.copy(curve.getPointAt(u)); _p.x += Math.sin(a + lt * 7) * wob; _p.y += Math.cos(a + lt * 5) * wob; _s.setScalar(0.8 + 0.3 * Math.sin(a)); _m4.compose(_p, _q, _s); im.setMatrixAt(i, _m4); }
  im.instanceMatrix.needsUpdate = true;
}
function rigOn(lt, lidOn = true) { show(rig); fire(lt); waterLevel(0.9); if (lidOn) { show(lid, neck); lid.position.set(0, 1.85, 0); } }
function steamUp(lt, t0, y = 1.95) { emit(steam, lt, { t0, origin: V(0, y, 0), dir: V(0, 1, 0), speed: 1.1, spread: 0.35, life: 1.5, grow: true, box: V(1.0, 0.1, 0.6), seed: 3 }); }
function scentUp(lt, t0, y = 1.95, spread = 0.4) { emit(scent, lt, { t0, origin: V(0, y, 0), dir: V(0, 1, 0), speed: 1.0, spread, life: 1.6, box: V(0.9, 0.1, 0.5), seed: 4 }); }

const SCENES = {
  gancho(lt, d, cue) {
    const tr = C(cue, 'rosa', 1.2), tt = C(cue, 't', 3.4);
    show(heroRose); heroRose.position.set(0, 0, 0.6); heroRose.scale.setScalar(spring(prog(lt, 0, 0.6))); heroRose.rotation.y = lt * 0.6;
    field.forEach((f, i) => popIn(f, lt, tr + f.userData.t * 1.6, 0.35));
    if (lt > tt - 0.5) { show(pBottle); pBottle.position.set(0.6, 0, 1.6); popIn(pBottle, lt, tt - 0.5); emit(scent, lt, { t0: tt - 0.3, origin: V(0.6, 1.5, 1.6), dir: V(-0.3, 1, 0), speed: 0.8, spread: 0.6, life: 1.5, seed: 1 }); }
    return camPush(lt, d, V(0, 2.4, 5.2), V(0.3, 2.3, 6.6), V(0, 1.8, 0), V(0.3, 1.5, 0.5), 42);
  },
  hervir(lt, d, cue) {
    show(rig); fire(lt); waterLevel(0.9); const tp = C(cue, 'petalos', 0.7);
    emit(petalsIn, lt, { t0: tp - 0.3, t1: tp + 1.2, origin: V(0, 3.2, 0), dir: V(0, -1, 0), speed: 1.4, spread: 0.3, life: 0.9, box: V(1.0, 0.2, 0.6), seed: 2 });
    steamUp(lt, tp + 0.4); scentUp(lt, tp + 0.8);
    return camPush(lt, d, V(0, 3.4, 6.2), V(0, 3.0, 5.2), V(0, 1.6, 0), V(0, 2.0, 0), 40);
  },
  escapa(lt, d, cue) {
    show(rig); fire(lt); waterLevel(0.9); steamUp(lt, -2);
    emit(scent, lt, { t0: -2, origin: V(0, 2.0, 0), dir: V(0.6, 1, 0.2), speed: 2.2, spread: 0.9, life: 1.3, box: V(0.9, 0.1, 0.5), seed: 5 });
    show(heroRose); heroRose.position.set(-1.6, 1.0, 0.5); heroRose.scale.setScalar(0.7); const w = easeIO(prog(lt, 0.3, 2.0));
    heroRose.userData.head.rotation.z = w * 1.4; heroRose.rotation.z = w * 0.15;
    return camPush(lt, d, V(0.4, 3.0, 6.0), V(0.2, 3.6, 7.2), V(0, 2.0, 0), V(0, 2.6, 0), 40);
  },
  alambique(lt, d, cue) {
    show(rig); fire(lt); waterLevel(0.9); const ta = C(cue, 'tapa', 1.1), tb = C(cue, 'tubo', 2.2);
    if (lt < ta + 0.2) steamUp(lt, -2);
    show(lid); lid.position.set(0, 1.85, 0); dropIn(lid, lt, ta - 0.3, 2.5, 0.45); if (lt < ta - 0.3) lid.visible = false; else wobble(lid, lt, ta + 0.15);
    if (lt > tb - 0.2) { show(neck); const p = easeOut(prog(lt, tb - 0.2, tb + 0.4)); neck.scale.setScalar(Math.max(0.001, p)); }
    const p = easeIO(prog(lt, tb - 0.4, tb + 0.8));
    return { pos: lerpV(V(0, 2.6, 6.0), V(1.0, 3.0, 9.8), p), tgt: lerpV(V(0, 1.8, 0), V(1.0, 2.2, 0), p), fov: 40 };
  },
  gas(lt, d, cue) {
    rigOn(lt); alongCurve(gasDots, neckCurve, lt, -1, 0.7, 6, 0.05);
    
    emit(puffOut, lt, { t0: 0, origin: V(2.75, 2.35, 0), dir: V(1, 0.4, 0), speed: 1.0, spread: 0.4, life: 1.1, grow: true, seed: 7 });
    return camPush(lt, d, V(1.0, 3.0, 9.6), V(1.3, 2.9, 8.8), V(1.0, 2.3, 0), V(1.4, 2.4, 0), 40);
  },
  serpentin(lt, d, cue) {
    const tg = C(cue, 'gotas', 3.7), tt = C(cue, 't', 2.2), to = Math.max(tg + 1.0, C(cue, 'olla', 5.9) - 0.9);
    if (lt > to) {   // analogía: la tapa de la olla escurre
      show(anaPot); anaPot.position.set(0, 0, 0);
      emit(anaDrops, lt, { t0: to, origin: V(1.2, 0.95, 0.4), dir: V(0, -1, 0), speed: 0.2, spread: 0.1, life: 0.8, grav: 6, box: V(0.2, 0.1, 0.5), seed: 8 });
      emit(steam, lt, { t0: to - 1, origin: V(0, 0.8, 0), dir: V(0.3, 1, 0), speed: 0.7, spread: 0.3, life: 1.2, grow: true, box: V(0.8, 0.1, 0.5), seed: 3 });
      return { pos: V(0.5, 2.3, 5.6), tgt: V(0.4, 1.0, 0), fov: 40 };
    }
    rigOn(lt); show(tank); alongCurve(gasDots, neckCurve, lt, -1, 0.7, 6, 0.05); show(beaker); beaker.position.set(4.45, 0, 0); bWater.scale.y = 0.05 + 0.15 * prog(lt, tg, d); bOil.scale.y = 0.001;
    emit(drip, lt, { t0: tg - 0.2, origin: DRIP_P, dir: V(0, -1, 0), speed: 0.3, spread: 0.05, life: 0.5, grav: 6, seed: 9 });
    const p = easeIO(prog(lt, 0.2, tt + 0.4)), q = easeIO(prog(lt, tg - 0.8, tg));
    let pos = lerpV(V(1.4, 3.0, 9.8), V(3.3, 2.2, 7.4), p), tgt = lerpV(V(1.6, 2.2, 0), V(3.4, 1.6, 0), p);
    pos = lerpV(pos, V(4.0, 1.5, 4.8), q); tgt = lerpV(tgt, V(4.2, 0.8, 0), q);
    return { pos, tgt, fov: 40 };
  },
  aceite(lt, d, cue) {
    show(beaker); beaker.position.set(0, 0, 0); const tf = C(cue, 'flota', 2.2);
    bWater.scale.y = lerp(0.2, 0.62, easeOut(prog(lt, 0, 1.8))); bOil.position.y = bWater.scale.y; bOil.scale.y = 0.001 + 0.07 * easeOut(prog(lt, tf, tf + 1.2));
    if (lt > tf - 0.6) emit(oilDrops, lt, { t0: tf - 0.6, t1: tf + 0.8, origin: V(0, 0.2, 0), dir: V(0, 1, 0), speed: 0.5, spread: 0.1, life: 0.8, box: V(0.6, 0.1, 0.5), seed: 10 });
    emit(drip, lt, { t0: -1, t1: tf, origin: V(0, 1.6, 0), dir: V(0, -1, 0), speed: 0.3, spread: 0.05, life: 0.4, grav: 6, seed: 9 });
    return camPush(lt, d, V(0, 1.2, 3.6), V(0, 0.95, 2.6), V(0, 0.55, 0), V(0, 0.62, 0), 40);
  },
  separador(lt, d, cue) {
    show(flor); flor.position.set(0, 0.34, 0); const ta = C(cue, 'arriba', 2.7), tb = C(cue, 'abajo', 4.3);
    fWater.scale.y = 1.4; fOil.position.y = 1.4; fOil.scale.y = 0.28 + 0.05 * prog(lt, 0, d);
    emit(drip, lt, { t0: -1, origin: V(0, 3.0, 0), dir: V(0, -1, 0), speed: 0.3, spread: 0.05, life: 0.5, grav: 6, seed: 9 });
    if (lt > ta - 0.3) { show(fArrowUp, oilTag); pointArrow(fArrowUp, V(-1.35, 2.06, 0.3), V(-0.65, 2.06, 0.3)); popIn(oilTag, lt, ta - 0.3); oilTag.position.set(-0.95, 2.6, 0.6); }
    if (lt > tb - 0.3) { show(fArrowDn, waterTag); pointArrow(fArrowDn, V(1.45, 2.7, 0.3), V(1.45, 2.05, 0.3)); popIn(waterTag, lt, tb - 0.3); waterTag.position.set(1.4, 0.9, 0.6);
      emit(fStream, lt, { t0: tb - 0.3, origin: V(1.38, 1.94, 0), dir: V(1, 0, 0), speed: 0.6, spread: 0.1, life: 0.7, grav: 5, seed: 11 }); }
    return camPush(lt, d, V(0.2, 2.4, 8.6), V(0.2, 2.2, 7.8), V(0.15, 1.5, 0), V(0.15, 1.5, 0), 40);
  },
  aguarosa(lt, d, cue) {
    const tt = C(cue, 't', 2.3), tc = C(cue, 'cara', 3.4), tp = C(cue, 'postres', 4.0);
    show(flor); flor.position.set(-0.8, 0.34, -0.5); fWater.scale.y = 1.4; fOil.position.y = 1.4; fOil.scale.y = 0.33;
    emit(fStream, lt, { t0: -1, t1: 1.6, origin: V(0.58, 2.28, -0.5), dir: V(1, 0, 0), speed: 0.6, spread: 0.1, life: 0.7, grav: 5, seed: 11 });
    show(rwBottle); rwBottle.position.set(0.9, 0, 0.6); popIn(rwBottle, lt, 1.0); rwBottle.rotation.y = Math.sin(lt) * 0.2;
    if (lt > tc - 0.2) { show(face); face.position.set(-0.5, 3.4, 1.2); popIn(face, lt, tc - 0.2); emit(mist, lt, { t0: tc, origin: V(0.3, 3.4, 1.2), dir: V(-1, 0, 0), speed: 1.4, spread: 0.3, life: 0.5, seed: 12 }); }
    if (lt > tp - 0.2) { show(flan); flan.position.set(0.95, 3.1, 1.0); popIn(flan, lt, tp - 0.2); }
    return camPush(lt, d, V(0.2, 2.4, 7.8), V(0.4, 2.6, 7.2), V(0.2, 1.8, 0), V(0.4, 2.2, 0.5), 40);
  },
  toneladas(lt, d, cue) {
    show(scale); const tk = C(cue, 'kilo', 2.5), tt = C(cue, 't', 5.5);
    const pile = easeOut(prog(lt, tk + 0.4, tt)); petalPile.scale.set(0.15 + pile * 0.55, 0.05 + pile * 1.1, 0.15 + pile * 0.55);
    vial.scale.setScalar(1.5 * (lt > tk - 0.3 ? spring(prog(lt, tk - 0.3, tk + 0.2)) : 0.001));
    const tilt = lt < tk ? 0 : lt < tk + 0.4 ? -0.18 * easeOut(prog(lt, tk, tk + 0.3)) : lerp(-0.18, 0.12, easeIO(prog(lt, tk + 0.4, tt)));
    beamG.rotation.z = tilt; panL.rotation.z = -tilt; panR.rotation.z = -tilt;
    emit(pileRain, lt, { t0: tk + 0.3, t1: tt, origin: V(1.58, 3.6, 0), dir: V(0, -1, 0), speed: 2, spread: 0.2, life: 0.8, box: V(1.2, 0.2, 0.6), seed: 13 });
    
    return camPush(lt, d, V(0, 2.3, 9.6), V(0.2, 2.2, 8.9), V(0, 1.7, 0), V(0.1, 1.7, 0), 40);
  },
  mano(lt, d, cue) {
    const tm = C(cue, 'madrugada', 1.4);
    show(basket); basket.position.set(0, 0, 0); basket.userData.fill.position.y = lerp(0.35, 0.62, prog(lt, 0, d));
    fallRoses.forEach((r, i) => { const t0 = 0.2 + i * 0.8; if (lt < t0) return; show(r); const p = prog(lt, t0, t0 + 0.7);
      r.position.set(lerp(1.4, 0.1 * i - 0.15, p), lerp(2.6, 0.75, easeIn(p)), 0.1); r.rotation.z = lerp(0.3, 1.4, p); r.rotation.y = i; });
    show(scissors); scissors.position.set(0.9, 2.5, 0.6); scissors.rotation.z = -0.4; const sn = Math.abs(Math.sin(lt * 5)) * 0.35; bladeA.rotation.z = sn; bladeB.rotation.z = -sn;
    if (lt > tm - 0.2) { show(moon); moon.position.set(-0.8, 3.3, -0.5); popIn(moon, lt, tm - 0.2); }
    return camPush(lt, d, V(0.2, 2.4, 6.6), V(0.2, 2.2, 5.8), V(0, 1.6, 0), V(0, 1.7, 0), 40);
  },
  caro(lt, d, cue) {
    const tt = C(cue, 't', 2.4), tl = C(cue, 'lab', 5.1);
    if (lt > tl - 0.4) { show(labFlask); labFlask.position.set(0, 0, 0); popIn(labFlask, lt, tl - 0.4); labFlask.userData.mol.rotation.set(lt, lt * 1.3, 0);
      show(labTag); labTag.position.set(0, 2.05, 0.6); popIn(labTag, lt, tl - 0.2);
      return { pos: V(0.3, 1.9, 6.0), tgt: V(0.2, 1.45, 0), fov: 40 }; }
    show(bigVial); bigVial.position.set(0, 0, 0); bigVial.rotation.y = lt * 0.5;
    coins.forEach((c, i) => { const t0 = 0.2 + i * 0.22; if (lt < t0) return; show(c); const p = prog(lt, t0, t0 + 0.6);
      c.position.set(-1.1 + (i % 4) * 0.7, lerp(3.6, 0.03 + Math.floor(i / 4) * 0.065 + (i % 4 === 1 ? 0.0 : 0), easeIn(p)), 1.0 + (i % 2) * 0.3); c.rotation.x = (1 - p) * 4; });
    if (lt > tt - 0.2) { show(priceTag); priceTag.position.set(0, 1.8, 1.0); popIn(priceTag, lt, tt - 0.2); }
    return camPush(lt, d, V(0, 1.9, 6.4), V(0, 1.7, 5.4), V(0, 1.0, 0), V(0, 1.1, 0.3), 40);
  },
  final(lt, d, cue) {
    const tc = C(cue, 'calor', 1.5), tt = C(cue, 't', 4.4);
    show(jas); jas.position.set(0, 0, 0); popIn(jas, lt, 0.1);
    if (lt > tc - 0.2) { jasFlames.forEach((f, i) => { show(f); f.position.set((i - 1) * 0.55, 0.02, 0.6); f.scale.copy(f.userData.s0).multiplyScalar(spring(prog(lt, tc - 0.2, tc + 0.2))); flicker(f, lt, i); });
      const w = easeIO(prog(lt, tc + 0.3, tc + 2.2)); jas.userData.head.rotation.z = w * 1.5; jas.userData.head.position.x = w * 0.2; jas.userData.head.position.y = 1.6 - w * 0.25; }
    return camPush(lt, d, V(0, 1.9, 5.4), V(0.3, 1.7, 4.2), V(0, 1.3, 0), V(0, 1.2, 0), 40);
  },
};
