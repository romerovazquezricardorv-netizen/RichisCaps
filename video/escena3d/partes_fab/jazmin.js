
// ================================================================== VIDEO 4: EL OLOR DEL JAZMÍN (ENFLEURAGE)
const BROWN = 0xb08a5a, FAT = 0xfbf3dc, AMBER = 0xc9822a;
function jasFlower(s = 1, petal = COL.BLANCO, center = 0xffd23a) {
  const g = new THREE.Group();
  for (let k = 0; k < 5; k++) { const p = sph(0.2 * s, petal, 16); p.scale.set(0.55, 0.14, 1.25); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * 0.22 * s, 0, Math.sin(a) * 0.22 * s); p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.12; g.add(p); }
  const c = sph(0.07 * s, center, 12); c.position.y = 0.04 * s; g.add(c); return g;
}
function jasBranch(n = 5, h = 1.8) {
  const g = new THREE.Group(); const st = tube([[0, 0, 0], [0.05, h * 0.5, 0], [-0.05, h, 0]], 0.04, COL.HOJA, 16); g.add(st);
  const r = rng(n * 7 + 3);
  for (let i = 0; i < n; i++) { const f = jasFlower(0.8 + r() * 0.4); const a = i / n * Math.PI * 2; f.position.set(Math.cos(a) * 0.35 * (i ? 1 : 0), h + 0.1 + (i ? -0.15 : 0.05), Math.sin(a) * 0.3 * (i ? 1 : 0)); f.rotation.set(0.9, 0, 0); f.rotateY(a); g.add(f); }
  [[0.5, 1], [0.9, -1], [1.3, 1]].forEach(([y, sx]) => { const l = sph(0.16, COL.HOJA, 16); l.scale.set(1.6, 0.25, 0.7); l.position.set(sx * 0.2, y * h * 0.75, 0); l.rotation.z = sx * 0.45; g.add(l); });
  return g;
}
const scent = makeEmitter(40, 0xffffff, 0.06, { line: true });
const branch = reg(jasBranch(6, 1.9)); branch.add(blob(0.6));
const bell = reg(new THREE.Group());
{ const g = lathe([[0.9, 0], [0.9, 1.6], [0.8, 2.0], [0.5, 2.3], [0.001, 2.38]], glassMat(0xeaf6ff, 0.25), 48); g.renderOrder = 3; g.material.side = THREE.DoubleSide;
  const kn = sph(0.14, COL.MADERA); kn.position.y = 2.45; const rg = tor(0.9, 0.025, LINE); rg.rotation.x = Math.PI / 2;
  const sh = mesh(new THREE.PlaneGeometry(0.1, 1.2), flat(0xffffff, { transparent: true, opacity: 0.75 })); sh.position.set(-0.5, 1.1, 0.72); sh.rotation.y = -0.6; bell.add(g, kn, rg, sh); }
const flyAway = makeEmitter(24, 0xffffff, 0.07, { line: true });
// ---- olla
const pot = reg(makePot(0.85, 1.0)); pot.position.y = 0.8; keep(pot.userData.water); pot.userData.water.position.y = 0.72;
const potLegs = reg(new THREE.Group()); [[-1, -1], [1, -1], [0, 1]].forEach(([a, b]) => { const l = cyl(0.05, 0.05, 0.85, COL.NEGRO, 8); l.position.set(a * 0.7, 0.42, b * 0.55); potLegs.add(l); }); potLegs.add(blob(1.3));
const flames = [0, 1, 2, 3, 4].map(i => { const f = reg(makeFlame(0.75)); f.position.set((i - 2) * 0.3, 0.02, (i % 2) * 0.2 - 0.1); return f; });
const potFlowers = [0, 1, 2, 3, 4].map(i => { const w = reg(new THREE.Group()); w.add(jasFlower(1), (() => { const b = jasFlower(1, BROWN, 0x7a5a30); b.visible = false; return b; })()); return w; });
const badSmoke = makeEmitter(30, 0x8f7a5a, 0.14, { line: true });
const steam = makeEmitter(24, 0xffffff, 0.15, { line: true });
// ---- chasis: marco de madera, vidrio y grasa
function makeChassis() {
  const g = new THREE.Group();
  [[0, 0.8], [0, -0.8]].forEach(([x, z]) => { const b = box(2.6, 0.18, 0.14, COL.MADERA, 0.04); b.position.set(x, 0.09, z); g.add(b); });
  [[-1.25, 0], [1.25, 0]].forEach(([x, z]) => { const b = box(0.14, 0.18, 1.6, COL.MADERA, 0.04); b.position.set(x, 0.09, z); g.add(b); });
  const gl = box(2.4, 0.04, 1.5, toon(0xd7f0ff, { transparent: true, opacity: 0.7 }), 0.01); gl.position.y = 0.1; g.add(gl);
  for (const [x, z] of [[-1.25, -0.8], [1.25, -0.8], [-1.25, 0.8], [1.25, 0.8]]) { const sc = cyl(0.04, 0.04, 0.03, COL.ACERO, 10); sc.position.set(x, 0.19, z); g.add(sc); }
  return g;
}
const chassis = reg(makeChassis()); chassis.add(blob(1.6));
const fat = box(2.3, 0.08, 1.4, toon(FAT), 0.03); fat.position.y = 0.16; chassis.add(fat); keep(fat);
const FATM = fat.material = new THREE.MeshToonMaterial({ color: FAT, gradientMap }); hatch(FATM);
const spatula = reg(new THREE.Group()); { const b = box(0.6, 0.03, 0.5, COL.ACERO, 0.02); const h = box(0.1, 0.1, 1.0, COL.MADERA, 0.04); h.position.set(0, 0.2, 0.6); h.rotation.x = -0.4; spatula.add(b, h); }
const GRID = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) GRID.push([-0.85 + i * 0.57, -0.45 + j * 0.45]);
const fresh = GRID.map(() => reg(jasFlower(0.9))), wilted = GRID.map(() => reg(jasFlower(0.9, BROWN, 0x7a5a30)));
const shine = reg(mesh(new THREE.PlaneGeometry(0.14, 1.4), flat(0xffffff, { transparent: true, opacity: 0.8 })));
const intoFat = makeEmitter(30, 0xffffff, 0.05, { line: true });
// ---- refri y mantequilla (analogía)
const fridge = reg(new THREE.Group());
{ const body = box(2.0, 3.0, 1.4, COL.BLANCO, 0.15); body.position.y = 1.5; const inside = box(1.7, 2.6, 0.1, toon(0xdff1f8), 0.05); inside.position.set(0, 1.55, 0.66);
  const door = box(0.12, 3.0, 1.4, COL.BLANCO, 0.06); door.position.set(1.55, 1.5, 1.2); door.rotation.y = 1.2;
  const handle = box(0.08, 0.8, 0.08, COL.ACERO, 0.03); handle.position.set(1.9, 1.9, 1.55);
  [0.9, 1.7].forEach(y => { const sh = box(1.7, 0.05, 0.9, toon(0xffffff, { transparent: true, opacity: 0.6 }), 0.02); sh.position.set(0, y, 0.45); fridge.add(sh); });
  const dish = box(0.7, 0.06, 0.45, COL.AZUL, 0.03); dish.position.set(-0.35, 0.96, 0.8); const butter = box(0.5, 0.25, 0.3, 0xf8dc6a, 0.05); butter.position.set(-0.35, 1.12, 0.8);
  const onion = sph(0.22, 0x9b5aa8); onion.scale.y = 0.9; onion.position.set(0.45, 1.95, 0.8); const tip = mesh(new THREE.ConeGeometry(0.06, 0.2, 8), 0x9b5aa8); tip.position.set(0.45, 2.2, 0.8);
  const lights = mesh(new THREE.PlaneGeometry(1.5, 0.08), flat(0xfff6c8)); lights.position.set(0, 2.75, 0.73);
  fridge.add(body, inside, door, handle, dish, butter, onion, tip, lights, blob(1.4)); }
fridge.position.set(30, 0, 0);
const smellLines = [0, 1, 2].map(i => reg(tube([[0, 0, 0], [-0.15, -0.2, 0], [0, -0.4, 0], [-0.15, -0.6, 0]], 0.03, flat(0x58b85a), 16)));
// ---- calendario
const cal = reg(new THREE.Group());
const pages = [];
{ const b = box(1.5, 1.7, 0.15, COL.ROJO, 0.05); b.position.y = 0.85; cal.add(b);
  const top = box(1.5, 0.35, 0.18, COL.NEGRO, 0.05); top.position.y = 1.55; cal.add(top);
  [1, 2, 3, 7, 14, 21, 28].forEach((n, i) => { const pg = new THREE.Group(); const pl = label(String(n), 1.3, { bg: '#ffffff', w: 512, h: 460 }); pl.position.y = -0.6; pg.add(pl); pg.position.set(0, 1.38, 0.1 + i * 0.004); cal.add(pg); pages.push(pg); }); }
keep(...pages);
// ---- pomada
const jar = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.62, 0], [0.66, 0.06], [0.66, 0.95], [0.6, 1.0], [0.001, 1.0]], glassMat(0xeaf6ff, 0.3), 40); g.renderOrder = 3;
  const cream = lathe([[0.001, 0.04], [0.6, 0.04], [0.6, 0.75], [0.4, 0.86], [0.001, 0.9]], toon(0xfff0c2, { noLine: true }), 40);
  const lid = cyl(0.66, 0.66, 0.18, COL.ORO, 40); lid.position.set(-0.55, 0.09, -0.75);
  const lb = perfumeLabel(0.85, 0.45, 'POMADA', 'de jazmín'); lb.position.set(0, 0.45, 0.67); const rg = glassRings(0.66, 0.95); rg.position.y = 0.475;
  jar.add(cream, g, rg, lb, lid, blob(1.0)); }
const glowRing = reg(tor(0.9, 0.04, flat(0xffe14a)));
// ---- alcohol
const alcBottle = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.4, 0], [0.42, 0.06], [0.42, 1.1], [0.15, 1.35], [0.13, 1.6], [0.001, 1.6]], toon(0xdff4ff, { transparent: true, opacity: 0.85 }), 32);
  const lb = label('ALCOHOL', 0.75, { bg: '#ffffff', color: '#2f5fd0' }); lb.position.set(0, 0.6, 0.43); const cap = cyl(0.14, 0.14, 0.15, COL.AZUL, 16); cap.position.y = 1.65;
  alcBottle.add(g, lb, cap); }
const pour = makeEmitter(18, 0xdff4ff, 0.06, { line: true });
const beaker = reg(makeBeaker(0.7, 1.5));
const bAlc = layer(0.67, toon(0xf3e6b8, { noLine: true, transparent: true, opacity: 0.85 })); beaker.add(bAlc); keep(bAlc);
const bFat = layer(0.67, toon(FAT, { noLine: true })); beaker.add(bFat); keep(bFat);
const stir = reg(box(0.07, 1.9, 0.07, COL.ACERO, 0.03));
const noCream = reg(new THREE.Group()); { const r = tor(0.75, 0.08, flat(0xe0342a)); const b = box(1.35, 0.14, 0.05, flat(0xe0342a), 0.02); b.rotation.z = -0.78; noCream.add(r, b); }
const arrUp = reg(makeArrow(COL.ROJO, 0.6, 0.12)), arrDn = reg(makeArrow(0x2f5fd0, 0.6, 0.12));
const tagOlor = reg(label('OLOR', 0.8, { bg: '#ffffff', color: '#e0342a' })), tagGrasa = reg(label('GRASA', 0.85, { bg: '#ffffff', color: '#2f5fd0' }));
// ---- absoluto
const hotPlate = reg(new THREE.Group()); { const b = box(1.9, 0.3, 1.4, COL.NEGRO, 0.08); b.position.y = 0.15; const top = cyl(0.8, 0.8, 0.04, 0xe0342a, 40); top.position.y = 0.32; const kn = cyl(0.1, 0.1, 0.08, COL.ACERO, 16); kn.rotation.x = Math.PI / 2; kn.position.set(0.7, 0.15, 0.72); hotPlate.add(b, top, kn, blob(1.2)); }
const smallVial = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.25, 0], [0.27, 0.05], [0.27, 0.7], [0.12, 0.82], [0.12, 0.98], [0.001, 0.98]], glassMat(0xfff2c8, 0.35), 32); g.renderOrder = 3;
  const l = lathe([[0.001, 0.03], [0.24, 0.03], [0.24, 0.42], [0.001, 0.42]], toon(AMBER, { noLine: true }), 32); const c = cyl(0.14, 0.14, 0.2, COL.ORO, 20); c.position.y = 1.08;
  const t = label('ABSOLUTO', 0.6, { bg: '#ffffff' }); t.position.set(0, 0.55, 0.28); smallVial.add(l, g, c, t, blob(0.4)); }
const thickDrop = reg(sph(0.12, toon(AMBER)));
// ---- carísimo: torre de chasis
const stack = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const c = reg(makeChassis()); c.scale.setScalar(0.7); return c; });
const enfSign = reg(label('ENFLEURAGE', 1.6, { bg: '#ffffff', color: '#1c1c1c' }));
const dust = makeEmitter(30, 0xbdb39c, 0.08, { line: true });
const workClock = reg(makeClock());
// ---- solvente: tanque
const tank = reg(new THREE.Group());
{ const b = cyl(1.0, 1.0, 2.4, COL.ACERO, 40); b.position.y = 1.5; const top = lathe([[1.0, 0], [0.7, 0.35], [0.001, 0.45]], COL.ACERO, 40); top.position.y = 2.7;
  const win = mesh(new THREE.CircleGeometry(0.45, 40), toon(0xcfeefa, { noLine: true })); win.position.set(0, 1.5, 1.005);
  const wr = tor(0.47, 0.06, COL.NEGRO); wr.position.set(0, 1.5, 1.01); const lg = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, c]) => { const l = cyl(0.07, 0.07, 0.4, COL.NEGRO, 8); l.position.set(a * 0.65, 0.2, c * 0.65); return l; });
  const pipe = tube([[0.9, 2.2, 0], [1.4, 2.4, 0], [1.6, 3.1, 0]], 0.09, COL.ACERO); const lb = label('SOLVENTE', 1.1, { bg: '#ffffff', color: '#1c1c1c' }); lb.position.set(0, 2.25, 1.02);
  tank.add(b, top, win, wr, pipe, lb, ...lg, blob(1.4)); }
const winFlowers = [0, 1, 2].map(i => { const f = jasFlower(0.55); f.position.set(-0.2 + i * 0.2, 1.5, 1.02); f.rotation.x = Math.PI / 2; tank.add(f); return f; }); keep(...winFlowers);
const tankFlowers = [0, 1, 2, 3, 4, 5].map(() => reg(jasFlower(0.8)));
// ---- concreto
const concrete = reg(new THREE.Group());
{ const pl = cyl(1.0, 0.9, 0.08, COL.BLANCO, 40); const blk = box(1.1, 0.5, 0.8, toon(0xd99a3e), 0.2); blk.position.y = 0.3;
  const cut = box(0.35, 0.5, 0.8, toon(0xe8b05a), 0.15); cut.position.set(0.85, 0.3, 0.1); cut.rotation.y = 0.3;
  const knife = new THREE.Group(); const bl = box(0.9, 0.18, 0.03, COL.ACERO, 0.02); const hd = box(0.5, 0.12, 0.08, COL.NEGRO, 0.03); hd.position.x = 0.68; knife.add(bl, hd); knife.position.set(0.5, 0.75, 0.3); knife.rotation.z = -0.3;
  concrete.add(pl, blk, cut, knife, blob(1.1)); }
const arrowAlc = reg(makeArrow(COL.AZUL, 0.9, 0.14));
// ---- final
const pile = reg(lathe([[1.6, 0], [1.4, 0.4], [1.0, 1.0], [0.5, 1.45], [0.001, 1.55]], toon(0xffffff, { map: canvasTex(256, 256, (x, w, h) => { const r = rng(9); x.fillStyle = '#f6f6ee'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { const cx = r() * w, cy = r() * h; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 6, 3.5, a, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 1; x.stroke(); }
    x.fillStyle = '#ffd23a'; x.beginPath(); x.arc(cx, cy, 3, 0, 7); x.fill(); } }, [4, 2]) }), 40));
const rain = makeEmitter(40, 0xffffff, 0.1, { line: true });
const kgTag = reg(label('1 KG', 0.7, { bg: '#ffffff' }));

// ------------------------------------------------------------------ helpers
function std(lt, d, ty = 1.0, near = 5.6, far = 6.6, x = 0) { return camPush(lt, d, V(x, ty + 1.3, far), V(x + 0.2, ty + 1.1, near), V(x, ty, 0), V(x, ty, 0), 40); }
function top(lt, d, near = 6.6, far = 7.4) { return camPush(lt, d, V(0, 3.6, far), V(0.2, 3.3, near), V(0, 0.2, 0), V(0, 0.2, 0.1), 40); }
function setFlowers(lt, nShow, wiltP = 0, tStart = 0, step = 0.15) {
  GRID.forEach(([x, z], i) => { const f = fresh[i], w = wilted[i];
    if (i >= nShow) return; const t0 = tStart + i * step;
    if (lt < t0) return; const p = easeOut(prog(lt, t0, t0 + 0.35));
    const o = wiltP > 0.5 ? w : f; show(o); o.position.set(x, lerp(1.8, 0.24, p), z); o.rotation.set(0, i, 0);
    if (wiltP > 0.5) o.scale.set(0.85, 0.5, 0.85); });
}
function fatTint(p) { FATM.color.set(FAT).lerp(new THREE.Color(0xf7df9a), p); }

const SCENES = {
  gancho(lt, d, cue) {
    show(branch); branch.position.set(0, 0, 0); popIn(branch, lt, 0); branch.rotation.y = lt * 0.4; const ta = C(cue, 'atrapar', 4.5);
    emit(scent, lt, { t0: 0.4, origin: V(0, 2.0, 0), dir: V(0, 1, 0), speed: 0.6, spread: 0.9, life: 1.8, box: V(0.7, 0.3, 0.7), seed: 1 });
    if (lt > ta - 0.5) { show(bell); bell.position.set(0, 0, 0); dropIn(bell, lt, ta - 0.5, 3, 0.45);
      emit(flyAway, lt, { t0: ta - 0.1, origin: V(0, 2.2, 0), dir: V(1, 0.4, 0), speed: 2.0, spread: 1.5, life: 0.9, seed: 2 }); }
    return camPush(lt, d, V(0, 2.6, 4.6), V(0.2, 2.6, 6.0), V(0, 1.9, 0), V(0, 1.5, 0), 40);
  },
  calor(lt, d, cue) {
    show(pot, potLegs); flames.forEach((f, i) => { show(f); flicker(f, lt, i); }); const th = C(cue, 'hierve', 0.4), tt = C(cue, 't', 2.2);
    potFlowers.forEach((w, i) => { const t0 = th + i * 0.12; if (lt < t0) return; show(w); const p = easeIn(prog(lt, t0, t0 + 0.5));
      w.position.set(-0.5 + i * 0.25, lerp(3.0, 1.55, p), (i % 2) * 0.3 - 0.15); w.rotation.set(0.2, i, 0); const br = lt > tt - 0.4; w.children[0].visible = !br; w.children[1].visible = br; });
    emit(steam, lt, { t0: th, origin: V(0, 1.9, 0), dir: V(0, 1, 0), speed: 1.0, spread: 0.3, life: 1.4, grow: true, box: V(0.9, 0.1, 0.5), seed: 3 });
    if (lt > tt - 0.4) emit(badSmoke, lt, { t0: tt - 0.4, origin: V(0, 1.9, 0), dir: V(0, 1, 0), speed: 1.3, spread: 0.5, life: 1.3, grow: true, box: V(0.8, 0.1, 0.5), seed: 4 });
    return std(lt, d, 1.6, 5.4, 6.4);
  },
  grasa(lt, d, cue) {
    show(chassis); chassis.position.set(0, 0, 0); popIn(chassis, lt, 0.1); const tt = C(cue, 't', 2.6), tv = C(cue, 'vidrio', 3.6);
    const sp = easeIO(prog(lt, 0.9, tt + 0.3)); fat.scale.set(Math.max(0.01, sp), 1, 1); fat.position.x = -1.15 * (1 - sp); fatTint(0);
    if (lt > 0.8 && lt < tt + 0.6) { show(spatula); spatula.position.set(lerp(-1.1, 1.1, sp), 0.26, 0); spatula.rotation.y = 0.1; }
    if (lt > tv - 0.2) { show(shine); const p = prog(lt, tv - 0.2, tv + 0.6); shine.position.set(lerp(-1.3, 1.3, p), 0.22, 0); shine.rotation.set(-Math.PI / 2, 0, 0.5); }
    return top(lt, d);
  },
  flores(lt, d, cue) {
    const tu = C(cue, 'una', 1.9), to = C(cue, 'olor', 4.2), ta = to + 1.1;
    if (lt > ta) {
      show(fridge); fridge.position.set(0, 0, 0);
      smellLines.forEach((s, i) => { show(s); s.position.set(0.45 - i * 0.28, 2.1 - i * 0.12, 0.9); s.rotation.z = -1.1; s.scale.setScalar(spring(prog(lt, ta + i * 0.15, ta + 0.4 + i * 0.15))); });
      return { pos: V(0.4, 2.0, 4.9), tgt: V(0.1, 1.45, 0.5), fov: 40 };
    }
    show(chassis); chassis.position.set(0, 0, 0); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4 * prog(lt, to, ta));
    setFlowers(lt, 12, 0, tu - 0.9, 0.2);
    if (lt > to - 0.2) emit(intoFat, lt, { t0: to - 0.2, origin: V(0, 0.9, 0), dir: V(0, -1, 0), speed: 0.9, spread: 0.2, life: 0.7, box: V(2.0, 0.2, 1.2), seed: 5 });
    return top(lt, d, 6.4, 7.2);
  },
  marchita(lt, d, cue) {
    show(chassis); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4);
    const w = prog(lt, 0.3, 1.4); setFlowers(lt + 10, 12, w, 0, 0);
    if (w > 0.5) emit(dust, lt, { t0: 0.9, origin: V(0, 0.4, 0), dir: V(0, 1, 0), speed: 0.4, spread: 0.6, life: 1, box: V(2.0, 0.1, 1.2), seed: 6 });
    return top(lt, d, 6.0, 6.4);
  },
  semanas(lt, d, cue) {
    const tn = C(cue, 'nuevas', 1.6), tt = C(cue, 't', 3.7);
    show(chassis); fat.scale.set(1, 1, 1); fat.position.x = 0; fatTint(0.4 + 0.3 * prog(lt, 0, d));
    if (lt < tn) { GRID.forEach(([x, z], i) => { const o = wilted[i]; show(o); o.scale.set(0.85, 0.5, 0.85); const p = easeIn(prog(lt, 0.4, tn)); o.position.set(x - p * 4, 0.24 + p * 0.6, z); }); }
    else setFlowers(lt, 12, 0, tn, 0.08);
    show(cal); cal.position.set(0.3, 0.2, -1.4); popIn(cal, lt, 0.2); cal.rotation.y = -0.15;
    pages.forEach((pg, i) => { const k = pages.length - 1 - i; const tf = 0.9 + k * 0.45; pg.rotation.x = -Math.PI * 0.95 * easeIO(prog(lt, tf, tf + 0.3)); pg.visible = lt < tf + 0.3; });
    return camPush(lt, d, V(0.2, 3.6, 7.0), V(0.3, 3.3, 6.4), V(0.1, 0.9, -0.3), V(0.2, 0.9, -0.3), 40);
  },
  pomada(lt, d, cue) {
    show(jar); jar.position.set(0, 0, 0); popIn(jar, lt, 0); const tl = C(cue, 'llena', 1.2);
    if (lt > tl - 0.2) { show(glowRing); glowRing.position.set(0, 0.5, 0); glowRing.rotation.x = Math.PI / 2; glowRing.scale.setScalar(1 + 0.08 * Math.sin(lt * 8));
      emit(scent, lt, { t0: tl - 0.2, origin: V(0, 1.0, 0), dir: V(0, 1, 0), speed: 0.8, spread: 0.6, life: 1.4, box: V(0.8, 0.1, 0.8), seed: 7 }); }
    return camPush(lt, d, V(0, 1.9, 4.6), V(0.2, 1.6, 3.8), V(0, 0.6, 0), V(0, 0.6, 0), 40);
  },
  alcohol(lt, d, cue) {
    const tg = C(cue, 'grasa', 1.2), tt = C(cue, 't', 3.6), td = C(cue, 'deja', 5.7), t1 = tg + 1.2;
    if (lt < t1) { show(jar); jar.position.set(0, 0, 0); if (lt > tg - 0.2) { show(noCream); noCream.position.set(0, 0.6, 0.9); popIn(noCream, lt, tg - 0.2); }
      return { pos: V(0, 1.6, 4.0), tgt: V(0, 0.6, 0), fov: 40 }; }
    show(beaker); beaker.position.set(0, 0, 0); const fill = easeOut(prog(lt, t1, tt));
    if (lt < td - 0.5) { bFat.scale.y = 0.3; bAlc.position.y = 0.3; bAlc.scale.y = 0.001 + 0.7 * fill; }
    else { const s = easeIO(prog(lt, td - 0.5, td + 0.3)); bFat.scale.y = 0.3; bAlc.position.y = 0.3; bAlc.scale.y = 0.7; }
    if (lt < tt + 0.3) { show(alcBottle); alcBottle.position.set(-0.6, 2.2, 0); alcBottle.rotation.z = -2.0 * easeOut(prog(lt, t1, t1 + 0.4));
      emit(pour, lt, { t0: t1 + 0.3, t1: tt, origin: V(0.35, 2.0, 0), dir: V(0, -1, 0), speed: 1.2, spread: 0.05, life: 0.5, grav: 3, seed: 8 }); }
    else if (lt < td - 0.3) { show(stir); stir.position.set(Math.sin(lt * 7) * 0.3, 1.2, Math.cos(lt * 7) * 0.3); stir.rotation.z = Math.sin(lt * 7) * 0.2; }
    if (lt > td - 0.4) { show(arrUp, arrDn, tagOlor, tagGrasa); pointArrow(arrUp, V(1.6, 0.75, 0.3), V(0.85, 0.75, 0.3)); pointArrow(arrDn, V(1.6, 0.15, 0.3), V(0.85, 0.15, 0.3));
      tagOlor.position.set(1.25, 1.05, 0.5); tagGrasa.position.set(1.25, 0.45, 0.6); popIn(tagOlor, lt, td - 0.4); popIn(tagGrasa, lt, td - 0.2); }
    return camPush(lt, d - t1, V(0.4, 2.0, 6.8), V(0.45, 1.8, 6.2), V(0.4, 0.9, 0), V(0.45, 0.8, 0), 40);
  },
  absoluto(lt, d, cue) {
    const te = C(cue, 'evapora', 0.7), ts = C(cue, 'espesa', 3.1);
    show(hotPlate, beaker); hotPlate.position.set(0, 0, 0); beaker.position.set(0, 0.34, 0); bFat.scale.y = 0.001;
    bAlc.position.y = 0; bAlc.scale.y = lerp(0.7, 0.08, easeIO(prog(lt, te, ts))); bAlc.material.color.set(0xf3e6b8).lerp(new THREE.Color(AMBER), prog(lt, te, ts));
    emit(steam, lt, { t0: te, t1: ts, origin: V(0, 1.4, 0), dir: V(0, 1, 0), speed: 1.0, spread: 0.3, life: 1.2, grow: true, box: V(0.9, 0.1, 0.6), seed: 9 });
    if (lt > ts - 0.2) { show(smallVial); smallVial.position.set(1.05, 0, 0.6); popIn(smallVial, lt, ts - 0.2);
      show(thickDrop); const p = prog(lt, ts, ts + 0.9); thickDrop.position.set(1.05, lerp(1.8, 0.5, easeIn(p)), 0.6); thickDrop.scale.set(1, 1 + Math.sin(p * 6) * 0.25, 1); }
    return camPush(lt, d, V(0.4, 2.2, 6.4), V(0.5, 1.9, 5.8), V(0.4, 1.0, 0), V(0.5, 0.8, 0.2), 40);
  },
  carisimo(lt, d, cue) {
    const tt = C(cue, 't', 1.6), te = C(cue, 'enf', 4.2), tn = C(cue, 'nouse', 6.0);
    stack.forEach((c, i) => { const t0 = 0.1 + i * 0.35; if (lt < t0) return; show(c); c.position.set(0, 0, 0); dropIn(c, lt, t0, 3, 0.4); c.position.y = c.userData.p0.y + i * 0.2 + (c.position.y - c.userData.p0.y); });
    show(workClock); workClock.position.set(0.8, 2.95, 0.4); workClock.userData.set(lt * 3); popIn(workClock, lt, 0.4);
    if (lt > te - 0.2) { show(enfSign); enfSign.position.set(0, 2.2, 1.2); popIn(enfSign, lt, te - 0.2); }
    if (lt > tn - 0.3) emit(dust, lt, { t0: tn - 0.3, origin: V(0, 1.0, 0), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.2, box: V(1.8, 1.4, 1.0), seed: 10 });
    return camPush(lt, d, V(0, 2.6, 7.4), V(0.1, 2.4, 6.8), V(0, 1.5, 0), V(0, 1.5, 0), 40);
  },
  solvente(lt, d, cue) {
    const tt = C(cue, 't', 2.0), th = C(cue, 'horas', 3.7);
    show(tank); tank.position.set(-0.3, 0, -0.3); winFlowers.forEach((f, i) => { f.position.x = -0.2 + i * 0.2 + Math.sin(lt * 2 + i) * 0.15; f.rotation.z = lt * (i + 1); });
    tankFlowers.forEach((f, i) => { const t0 = 0.2 + i * 0.25; if (lt < t0 || lt > t0 + 0.8) return; show(f); const p = prog(lt, t0, t0 + 0.8); f.position.set(-0.3 + Math.sin(i) * 0.3, lerp(4.3, 3.0, p), -0.3); f.rotation.set(lt * 3, i, 0); });
    if (lt > th - 0.4) { show(workClock); workClock.position.set(0.85, 3.3, 0.8); popIn(workClock, lt, th - 0.4); workClock.userData.set(lt * 4); }
    return camPush(lt, d, V(0.2, 3.0, 7.6), V(0.3, 2.7, 6.8), V(0, 2.0, 0), V(0.1, 1.9, 0), 40);
  },
  concreto(lt, d, cue) {
    const tp = C(cue, 'pasta', 0.8), ta = C(cue, 'abs', 5.2);
    show(concrete); concrete.position.set(0, 0, 0); popIn(concrete, lt, tp - 0.3);
    if (lt > ta - 0.9) { show(arrowAlc); pointArrow(arrowAlc, V(0.4, 1.1, 0.4), V(1.25, 1.1, 0.4)); arrowAlc.scale.setScalar(easeOut(prog(lt, ta - 0.9, ta - 0.6)));
      show(smallVial); smallVial.position.set(1.7, 0, 0.3); popIn(smallVial, lt, ta - 0.4); }
    const p = easeIO(prog(lt, ta - 1.0, ta));
    return { pos: lerpV(V(0, 1.8, 3.8), V(0.85, 2.1, 6.0), p), tgt: lerpV(V(0, 0.4, 0), V(0.85, 0.6, 0.2), p), fov: 40 };
  },
  final(lt, d, cue) {
    const tk = C(cue, 'kilo', 1.0), tt = C(cue, 't', 3.1);
    show(smallVial); smallVial.position.set(0, 0, 1.4); popIn(smallVial, lt, 0.1); show(kgTag); kgTag.position.set(0, 1.45, 1.5); popIn(kgTag, lt, tk);
    show(pile); pile.position.set(0, 0, -0.8); const g = easeOut(prog(lt, tk + 0.4, tt + 0.8)); pile.scale.set(0.2 + g * 1.0, 0.05 + g * 1.7, 0.2 + g * 1.0);
    emit(rain, lt, { t0: tk + 0.4, origin: V(0, 5.2, -0.8), dir: V(0, -1, 0), speed: 2.4, spread: 0.2, life: 1.0, box: V(2.4, 0.2, 1.2), seed: 11 });
    return camPush(lt, d, V(0, 1.6, 5.8), V(0, 2.6, 7.4), V(0, 0.9, 0), V(0, 1.4, 0), 40);
  },
};
