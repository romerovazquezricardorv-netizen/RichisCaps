
// ================================================================== VIDEO 5: UN PERFUME DESDE CERO
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
{ const pl = plate('PIEZA × PIEZA', 1.3); pl.position.set(0, 0.11, 1.215); stand.add(pl); }
const Y0 = stand.userData.topY;
const LIMON = 0xf2d63a, ROSA = 0xf06a9a, MADERA_L = 0x9a5a2e, ALC = 0xeaf6ff;
// ---- frasco principal con capas
const BR = 0.95, BH = 2.1;
const bottle = reg(new THREE.Group());
const bGlass = mesh(new THREE.CylinderGeometry(BR, BR, BH, 48, 1, true), glassMat(0xeaf6ff, 0.22)); bGlass.position.y = BH / 2; bGlass.renderOrder = 3;
const bRings = glassRings(BR, BH, 0.025); bRings.position.y = BH / 2;
const bBottom = cyl(BR, BR, 0.12, toon(0xdff1fb, { transparent: true, opacity: 0.6 }), 48); bBottom.position.y = 0.06;
const shoulder = lathe([[BR, 0], [BR * 0.8, 0.25], [0.32, 0.38], [0.32, 0.62], [0.001, 0.62]], toon(0xdff1fb, { transparent: true, opacity: 0.5 }), 48); shoulder.position.y = BH; shoulder.renderOrder = 3;
const sh1 = mesh(new THREE.PlaneGeometry(0.12, BH * 0.7), flat(0xffffff, { transparent: true, opacity: 0.75 })); sh1.position.set(-BR * 0.6, BH * 0.5, BR * 0.78); sh1.rotation.y = -0.6;
bottle.add(bBottom, bGlass, bRings, shoulder, sh1);
const LS = layer(BR - 0.04, toon(LIMON, { noLine: true, transparent: true, opacity: 0.9 })), LC = layer(BR - 0.04, toon(ROSA, { noLine: true, transparent: true, opacity: 0.9 })), LF = layer(BR - 0.04, toon(MADERA_L, { noLine: true }));
const LA = layer(BR - 0.04, toon(ALC, { noLine: true, transparent: true, opacity: 0.55 }));
bottle.add(LS, LC, LF, LA); keep(LS, LC, LF, LA);
const cap = reg(new THREE.Group()); { const c = cyl(0.42, 0.42, 0.75, COL.ORO, 40); c.position.y = 0.375; const t = cyl(0.3, 0.42, 0.12, COL.ORO, 40); t.position.y = 0.81; cap.add(c, t); }
const bLabel = reg(perfumeLabel(1.1, 0.6, 'TU PERFUME', 'eau de parfum'));
// alturas de capas: fondo abajo (pesado), corazón en medio, salida arriba
function layers(s, c, f, a = 0) {
  let y = 0.12; [[LF, f], [LC, c], [LS, s], [LA, a]].forEach(([m, h]) => { m.visible = h > 0.005; m.position.y = y; m.scale.y = Math.max(0.001, h); y += h; });
}
const scent = makeEmitter(36, LIMON, 0.06);
const scentP = makeEmitter(36, ROSA, 0.06);
const scentW = makeEmitter(30, MADERA_L, 0.06);
const sparkles = makeEmitter(26, 0xffe14a, 0.06, { line: true });
// ---- limón, gotero y muñeca
TEX.limon = canvasTex(256, 256, (x, w, h) => { const r = rng(61); x.fillStyle = '#f2d63a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { x.fillStyle = r() < 0.5 ? 'rgba(200,160,20,0.5)' : 'rgba(255,250,190,0.6)'; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2, 0, 7); x.fill(); } });
const lemon = reg(new THREE.Group());
{ const b = sph(0.55, toon(0xffffff, { map: TEX.limon })); b.scale.set(1.35, 1, 1); const n1 = sph(0.12, toon(0xffffff, { map: TEX.limon })); n1.position.x = 0.75; const n2 = n1.clone(); n2.position.x = -0.75;
  const leaf = sph(0.18, COL.HOJA, 16); leaf.scale.set(1.6, 0.25, 0.7); leaf.position.set(-0.2, 0.55, 0); leaf.rotation.z = 0.4; lemon.add(b, n1, n2, leaf); }
const dropper = reg(new THREE.Group());
{ const g = cyl(0.08, 0.08, 0.9, glassMat(0xeaf6ff, 0.4), 16); const l = cyl(0.06, 0.06, 0.4, toon(LIMON, { noLine: true }), 16); l.position.y = -0.2;
  const tip = mesh(new THREE.ConeGeometry(0.08, 0.25, 16), glassMat(0xeaf6ff, 0.4)); tip.rotation.x = Math.PI; tip.position.y = -0.57; const bulb = sph(0.16, COL.NEGRO); bulb.scale.y = 1.4; bulb.position.y = 0.6;
  dropper.add(l, g, tip, bulb); }
const drop = reg(sph(0.1, toon(LIMON)));
const arm = reg(new THREE.Group());
{ const SKIN = 0xe9b48a; const fa = cyl(0.42, 0.36, 2.4, SKIN, 32); fa.rotation.z = Math.PI / 2; fa.position.set(-0.7, 0, 0);
  const hand = box(0.9, 0.3, 0.85, SKIN, 0.14); hand.position.set(0.85, 0, 0);
  for (let i = 0; i < 4; i++) { const f = cyl(0.08, 0.08, 0.5, SKIN, 10); f.rotation.z = Math.PI / 2; f.position.set(1.5, 0.02, -0.3 + i * 0.2); arm.add(f); }
  const th = cyl(0.09, 0.09, 0.4, SKIN, 10); th.rotation.set(0, 0.6, Math.PI / 2); th.position.set(1.0, 0, 0.55);
  const cuff = cyl(0.45, 0.45, 0.5, COL.AZUL, 32); cuff.rotation.z = Math.PI / 2; cuff.position.set(-1.9, 0, 0);
  arm.add(fa, hand, th, cuff); }
const wristSpot = reg(mesh(new THREE.CircleGeometry(0.16, 30), toon(LIMON, { noLine: true })));
const clock = reg(makeClock());
const minTag = reg(label('15 MIN', 0.9, { bg: '#ffffff', color: '#e0342a' })), hrTag = reg(label('3-4 HORAS', 1.2, { bg: '#ffffff', color: '#e0342a' }));
// ---- ingredientes
const roseI = reg(makeRose(ROSA, 0.5)), jasI = reg(new THREE.Group()); { const f = makeJasmine(1.2); jasI.add(f); }
const log = reg(new THREE.Group()); { const c = cyl(0.3, 0.3, 1.2, COL.MADERA, 24); c.rotation.z = Math.PI / 2; const e1 = mesh(new THREE.CircleGeometry(0.29, 24), toon(0xe9c08a, { noLine: true })); e1.position.x = 0.61; e1.rotation.y = Math.PI / 2;
  for (let i = 1; i < 4; i++) { const r = tor(i * 0.07, 0.008, flat(0x8a5a2a), 24); r.position.x = 0.615; r.rotation.y = Math.PI / 2; log.add(r); } log.add(c, e1); }
const vanilla = reg(new THREE.Group()); { const p = tube([[-0.6, 0, 0], [-0.2, 0.08, 0], [0.2, 0.04, 0], [0.6, -0.06, 0]], 0.06, 0x3b2414, 20); const f = makeJasmine(0.8); f.position.set(-0.45, 0.25, 0); f.rotation.x = 0.6; vanilla.add(p, f); }
const musk = reg(new THREE.Group()); { for (let i = 0; i < 5; i++) { const c = mesh(new THREE.OctahedronGeometry(0.16), toon(0xf4f1ea)); c.position.set((i % 3 - 1) * 0.22, Math.floor(i / 3) * 0.2, (i % 2) * 0.12); c.rotation.set(i, i * 2, 0); musk.add(c); }
  const t = label('ALMIZCLE', 0.9, { bg: '#ffffff' }); t.position.set(0, -0.32, 0.2); musk.add(t); }
const ingTags = [['MADERAS', log], ['VAINILLA', vanilla]].map(([t, o]) => { const l = label(t, 0.9, { bg: '#ffffff' }); l.position.set(0, -0.4, 0.3); o.add(l); return l; });
const supportArrows = [0, 1].map(() => reg(makeArrow(COL.ROJO, 0.5, 0.1)));
// ---- pirámide
const pyr = reg(new THREE.Group());
const tiers = [[LIMON, 'SALIDA', 0.7, 0.0, 1.45], [ROSA, 'CORAZÓN', 1.35, 0.7, 0.75], [MADERA_L, 'FONDO', 2.0, 1.35, 0.0]].map(([c, t, rb, rt, y]) => {
  const g = new THREE.Group(); const m = mesh(new THREE.CylinderGeometry(rt * 0.9 + 0.001, rb * 0.9, 0.7, 4), c); m.rotation.y = Math.PI / 4; m.position.y = 0.35; g.add(m);
  const l = label(t, 0.95, { bg: '#ffffff' }); l.position.set(0, 0.35, rb * 0.5 + 0.25); g.add(l); g.position.y = y; pyr.add(g); return g; });
keep(...tiers);
const pyrUp = reg(makeArrow(COL.ROJO, 0.6, 0.12));
// ---- camisa (mancha)
const shirt = reg(new THREE.Group());
{ const b = box(2.6, 0.06, 2.0, toon(0xffffff), 0.03); const col1 = box(0.8, 0.07, 0.3, toon(0xdfe6ea), 0.02); col1.position.set(0, 0.02, -0.9);
  for (let i = 0; i < 3; i++) { const bt = cyl(0.06, 0.06, 0.03, COL.AZUL, 12); bt.position.set(0, 0.05, -0.5 + i * 0.45); shirt.add(bt); } shirt.add(b, col1, blob(1.6)); }
const stain = reg(mesh(new THREE.CircleGeometry(0.4, 40), toon(0xd9b25a, { noLine: true, transparent: true, opacity: 0.85 })));
const oilDrop = reg(sph(0.16, toon(0xc9a030)));
// ---- alcohol
const alcBottle = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.4, 0], [0.42, 0.06], [0.42, 1.1], [0.15, 1.35], [0.13, 1.6], [0.001, 1.6]], toon(0xdff4ff, { transparent: true, opacity: 0.85 }), 32);
  const lb = label('ALCOHOL', 0.75, { bg: '#ffffff', color: '#2f5fd0' }); lb.position.set(0, 0.6, 0.43); const c = cyl(0.14, 0.14, 0.15, COL.AZUL, 16); c.position.y = 1.65; alcBottle.add(g, lb, c); }
const pour = makeEmitter(18, ALC, 0.06, { line: true });
const mist = makeEmitter(40, 0xffffff, 0.06, { line: true });
const atom = reg(new THREE.Group()); { const a = box(0.5, 0.35, 0.5, COL.LIMA, 0.1); a.position.y = 0.17; const n = cyl(0.06, 0.06, 0.08, COL.NEGRO, 12); n.rotation.z = Math.PI / 2; n.position.set(0.26, 0.2, 0); const s = cyl(0.08, 0.08, 0.3, COL.ACERO, 12); s.position.y = -0.1; atom.add(a, n, s); }
// ---- porcentaje
const pctTagE = reg(label('ESENCIA 15-20 %', 1.6, { bg: '#ffffff', color: '#9a5a2e' })), pctTagA = reg(label('ALCOHOL ~80 %', 1.5, { bg: '#ffffff', color: '#2f5fd0' }));
const brace = reg(makeArrow(COL.NEGRO, 0.5, 0.08)), brace2 = reg(makeArrow(COL.NEGRO, 0.5, 0.08));
// ---- áspero
const spikes = [0, 1, 2, 3, 4].map(i => reg(tube([[0, 0, 0], [0.12, 0.2, 0], [-0.08, 0.4, 0], [0.12, 0.6, 0], [-0.04, 0.8, 0]], 0.035, flat(0xe0342a), 24)));
// ---- reposo
const cal = reg(new THREE.Group()); cal.scale.setScalar(0.75); const pages = [];
{ const b = box(1.3, 1.5, 0.15, COL.ROJO, 0.05); b.position.y = 0.75; cal.add(b); const t = box(1.3, 0.3, 0.18, COL.NEGRO, 0.05); t.position.y = 1.38; cal.add(t);
  ['SEM 1', 'SEM 2', 'SEM 3', 'SEM 4', 'SEM 6', 'SEM 8'].forEach((n, i) => { const pg = new THREE.Group(); const pl = label(n, 1.15, { bg: '#ffffff', w: 512, h: 440 }); pl.position.y = -0.52; pg.add(pl); pg.position.set(0, 1.22, 0.09 + i * 0.004); cal.add(pg); pages.push(pg); }); }
keep(...pages);
const stew = reg(new THREE.Group());
{ const p = lathe([[0.001, 0], [0.9, 0], [1.05, 0.5], [1.1, 0.6], [1.0, 0.62], [0.001, 0.62]], toon(0xb5542a), 40); const s = cyl(0.98, 0.98, 0.05, toon(0xc8781e), 40); s.position.y = 0.52;
  [[0.3, 0.2, COL.ROJO], [-0.3, 0.1, 0xf2a03a], [0.05, -0.35, COL.HOJA], [-0.45, -0.3, 0xf2a03a]].forEach(([x, z, c]) => { const b = sph(0.13, c, 14); b.position.set(x, 0.56, z); stew.add(b); });
  const spoon = box(0.08, 0.06, 1.4, COL.MADERA, 0.03); spoon.position.set(0.4, 0.8, 0.2); spoon.rotation.set(0.5, 0.5, 0); stew.add(p, s, spoon, blob(1.3)); }
const steam = makeEmitter(24, 0xffffff, 0.15, { line: true });
const yum = reg(label('MÁS RICO', 1.1, { bg: '#ffffff', color: '#1e5a2a' }));
// ---- filtro
const gauge = reg(makeGauge('°C', 0x2f8be0));
const snow = makeEmitter(40, 0xffffff, 0.05, { line: true });
const funnel = reg(new THREE.Group());
{ const f = lathe([[0.08, 0], [0.08, 0.5], [0.85, 1.4], [0.9, 1.45]], toon(0xdfe6ea, { side: THREE.DoubleSide }), 40); const paper = lathe([[0.001, 0.55], [0.75, 1.38]], toon(0xffffff, { side: THREE.DoubleSide }), 40);
  const liq = lathe([[0.001, 0.6], [0.6, 1.2], [0.001, 1.2]], toon(0xf0a8c4, { noLine: true }), 40); funnel.add(f, paper, liq); funnel.userData.liq = liq; }
keep(funnel.userData.liq);
const fDrip = makeEmitter(10, 0xf6c3d6, 0.05);
const clean = reg(new THREE.Group()); { const g = lathe([[0.001, 0], [0.6, 0], [0.62, 0.05], [0.62, 1.0], [0.3, 1.15], [0.001, 1.15]], glassMat(0xeaf6ff, 0.3), 40); g.renderOrder = 3; clean.add(g); }
const cleanLiq = layer(0.58, toon(0xf6c3d6, { noLine: true, transparent: true, opacity: 0.9 })); clean.add(cleanLiq); keep(cleanLiq);

// ------------------------------------------------------------------ helpers
function std(lt, d, near = 6.8, far = 8.2, ty = Y0 + 1.3) { return camPush(lt, d, V(0, ty + 1.1, far), V(0.2, ty + 0.9, near), V(0, ty, 0), V(0, ty, 0), 40); }
function onStand(lt) { show(stand, bottle); bottle.position.set(0, Y0, 0); LA.material.color.set(ALC); }
function puff(im, lt, t0, t1, seed, color) { emit(im, lt, { t0, t1, origin: V(0, Y0 + BH + 0.6, 0), dir: V(0, 1, 0), speed: 0.9, spread: 0.6, life: 1.4, box: V(0.4, 0.1, 0.4), seed }); }
function dropInto(o, lt, t0, x = 0) { if (lt < t0) return false; show(o); const p = prog(lt, t0, t0 + 0.7); o.position.set(lerp(x, 0, p), lerp(Y0 + BH + 2.6, Y0 + BH * 0.6, easeIn(p)), 0); o.rotation.z = p * 2; o.scale.setScalar(p > 0.85 ? Math.max(0.001, 1 - (p - 0.85) / 0.15) : 1); return true; }

const SCENES = {
  gancho(lt, d, cue) {
    onStand(lt); const tr = C(cue, 'real', 1.6), tt = C(cue, 't', 4.1); const ex = easeOut(prog(lt, tr, tr + 0.7)), back = easeIO(prog(lt, tt - 0.8, tt));
    layers(0.35 * (1 - ex), 0.35 * (1 - ex), 0.35 * (1 - ex), 0.7 * (1 - ex));
    show(cap, bLabel); cap.position.set(0, Y0 + BH + 0.62 + ex * 2.4 * (1 - back), 0); cap.rotation.z = ex * 1.2 * (1 - back); bLabel.position.set(-ex * 2.2 * (1 - back), Y0 + 0.9, BR + 0.02 + ex * 0.8);
    bottle.rotation.y = lt * 0.5; bottle.position.y = Y0 + Math.sin(prog(lt, tr, tr + 0.5) * Math.PI) * 0.3;
    if (lt > tr) emit(sparkles, lt, { t0: tr, t1: tr + 0.8, origin: V(0, Y0 + 1.5, 0), dir: V(0, 1, 0), speed: 2.5, spread: 1.6, life: 0.8, seed: 1 });
    return camOrbit(lt, d, V(0, Y0 + 1.6, 0), 7.6, -0.35, 0.3, 1.1, 40);
  },
  limon(lt, d, cue) {
    const tl = C(cue, 'limon', 1.7), tm = C(cue, 'muneca', 2.2);
    show(arm); arm.position.set(-0.2, 0.9, 0); arm.rotation.set(0.25, 0.15, 0);
    show(lemon); lemon.position.set(-0.55, 2.5, -0.8); popIn(lemon, lt, 0.2); lemon.rotation.y = lt * 0.6;
    show(dropper); const p = easeIO(prog(lt, tl - 0.6, tl)); dropper.position.set(lerp(-0.2, 0.45, p), 2.0, lerp(-0.8, 0.1, p)); popIn(dropper, lt, 0.5);
    if (lt > tm - 0.4 && lt < tm) { show(drop); drop.position.set(0.45, lerp(1.35, 1.15, prog(lt, tm - 0.4, tm)), 0.1); }
    if (lt > tm) { show(wristSpot); wristSpot.position.set(0.45, 1.06, 0.1); wristSpot.rotation.x = -Math.PI / 2 + 0.25; wristSpot.scale.setScalar(spring(prog(lt, tm, tm + 0.3)));
      emit(scent, lt, { t0: tm, origin: V(0.45, 1.2, 0.1), dir: V(0, 1, 0), speed: 0.7, spread: 0.5, life: 1.5, seed: 2 }); }
    return camPush(lt, d, V(0.2, 2.9, 6.2), V(0.35, 2.6, 5.6), V(0.1, 1.6, 0), V(0.3, 1.5, 0), 40);
  },
  sefue(lt, d, cue) {
    const tr = C(cue, 'reloj', 0.8), tt = C(cue, 't', 3.2);
    show(arm); arm.position.set(-0.2, 0.9, 0); arm.rotation.set(0.25, 0.15, 0); show(wristSpot); wristSpot.position.set(0.45, 1.06, 0.1); wristSpot.rotation.x = -Math.PI / 2 + 0.25;
    const fade = easeIO(prog(lt, tr + 0.4, tt)); wristSpot.scale.setScalar(Math.max(0.001, 1 - fade));
    emit(scent, lt, { t0: -2, t1: tt - 0.6, origin: V(0.45, 1.2, 0.1), dir: V(0, 1, 0), speed: 0.7, spread: 0.5, life: 1.5, seed: 2 });
    show(clock); clock.position.set(-0.15, 2.85, -0.3); popIn(clock, lt, tr - 0.3); clock.userData.set(0.25 * easeIO(prog(lt, tr, tt)));
    if (lt > tr + 0.3) { show(minTag); minTag.position.set(-0.15, 2.0, 0.1); popIn(minTag, lt, tr + 0.3); }
    return camPush(lt, d, V(0.25, 2.6, 6.0), V(0.2, 2.5, 5.6), V(0.2, 1.8, 0), V(0.2, 1.9, 0), 40);
  },
  corazon(lt, d, cue) {
    onStand(lt); const tf = C(cue, 'flores', 3.6);
    const h = easeOut(prog(lt, tf + 0.3, tf + 1.6)); layers(0.35, 0.45 * h, 0);
    puff(scent, lt, -1, 1e9, 3);
    [[jasI, tf - 0.5, -0.7], [roseI, tf - 0.1, 0.7]].forEach(([o, t0, x]) => { if (lt < t0 + 0.5) { show(o); o.position.set(x, Y0 + BH + 1.0, 0.4); popIn(o, lt, t0 - 1.2, 0.35); } else dropInto(o, lt, t0 + 0.5, x); });
    if (lt > tf + 0.5) puff(scentP, lt, tf + 0.5, 1e9, 4);
    return std(lt, d);
  },
  horas(lt, d, cue) {
    onStand(lt); const tr = C(cue, 'reloj', 0.6); const f = easeIO(prog(lt, tr, d)); layers(0.35 * (1 - f), 0.45 * (1 - f * 0.9), 0);
    show(clock); clock.position.set(0.95, Y0 + 3.0, 0.6); popIn(clock, lt, tr - 0.3); clock.userData.set(lt * 3);
    show(hrTag); hrTag.position.set(0.85, Y0 + 2.2, 0.9); popIn(hrTag, lt, tr);
    return std(lt, d, 7.2, 8.0, Y0 + 1.6);
  },
  fondo(lt, d, cue) {
    onStand(lt); const tm = C(cue, 'maderas', 1.9), tv = C(cue, 'vainilla', 2.6), ta = C(cue, 'almizcle', 3.4), tt = C(cue, 't', 8.8);
    const h = easeOut(prog(lt, tm + 0.2, ta + 1.4)); layers(0.35, 0.45, 0.55 * h);
    [[log, tm - 0.5, -0.8], [vanilla, tv - 0.5, 0.8], [musk, ta - 0.5, 0]].forEach(([o, t0, x]) => {
      if (lt < t0 + 0.9) { show(o); o.position.set(x, Y0 + BH + 1.0, 0.4); popIn(o, lt, t0, 0.35); }
      else dropInto(o, lt, t0 + 0.9, x); });
    if (lt > ta + 2.0) { [0, 1].forEach(i => { const a = supportArrows[i]; show(a); const x = i ? 0.55 : -0.55; pointArrow(a, V(x, Y0 + 0.4, BR + 0.2), V(x, Y0 + 1.05, BR + 0.2)); a.scale.setScalar(spring(prog(lt, ta + 2.0 + i * 0.2, ta + 2.5 + i * 0.2))); }); }
    if (lt > ta + 1.2) puff(scentW, lt, ta + 1.2, 1e9, 5);
    const p = easeIO(prog(lt, ta + 1.6, ta + 3));
    return { pos: lerpV(V(0, Y0 + 3.0, 8.6), V(0.4, Y0 + 1.6, 6.4), p), tgt: lerpV(V(0, Y0 + 2.0, 0), V(0, Y0 + 0.9, 0), p), fov: 40 };
  },
  piramide(lt, d, cue) {
    const ta = C(cue, 'arriba', 0.9), tq = C(cue, 'queda', 2.4);
    show(pyr); pyr.position.set(0, 0, 0); tiers.forEach((t, i) => { dropIn(t, lt, 0.05 + (2 - i) * 0.2, 2.5, 0.4); });
    if (lt > ta - 0.2 && lt < tq) { tiers[0].position.y += Math.sin((lt - ta) * 10) * 0.05 + easeOut(prog(lt, ta, ta + 0.6)) * 0.4; emit(scent, lt, { t0: ta, origin: V(0, 2.4, 0), dir: V(0, 1, 0), speed: 1.4, spread: 0.6, life: 1.2, seed: 6 }); }
    if (lt > tq) { const s = 1 + 0.05 * Math.sin((lt - tq) * 12) * (1 - prog(lt, tq, tq + 1)); tiers[2].scale.set(s, 1, s); }
    return camPush(lt, d, V(0, 2.6, 7.2), V(0.3, 2.3, 6.6), V(0, 1.2, 0), V(0, 1.2, 0), 40);
  },
  mancha(lt, d, cue) {
    show(shirt); shirt.position.set(0, 0.03, 0); const te = C(cue, 'espeso', 1.0);
    const p = prog(lt, 0.2, te + 0.3); if (p < 1) { show(oilDrop); oilDrop.position.set(0.2, lerp(2.5, 0.2, easeIn(p)), 0.2); oilDrop.scale.set(1, 1 + 0.4 * Math.sin(p * 9), 1); }
    else { show(stain); stain.position.set(0.2, 0.065, 0.2); stain.rotation.x = -Math.PI / 2; stain.scale.setScalar(0.2 + easeOut(prog(lt, te + 0.3, d)) * 1.3); }
    return camPush(lt, d, V(0, 3.4, 3.6), V(0.1, 3.0, 3.0), V(0, 0.2, 0), V(0.1, 0.2, 0.1), 40);
  },
  alcohol(lt, d, cue) {
    onStand(lt); const tt = C(cue, 't', 1.2), tai = C(cue, 'aire', 4.0);
    const a = easeOut(prog(lt, 0.6, tai - 0.6)); layers(0.08, 0.1, 0.12, 1.3 * a);
    if (lt < tai - 0.4) { show(alcBottle); alcBottle.position.set(-0.9, Y0 + BH + 1.3, 0); alcBottle.rotation.z = -2.0 * easeOut(prog(lt, 0.2, 0.6));
      emit(pour, lt, { t0: 0.5, t1: tai - 0.6, origin: V(0.05, Y0 + BH + 1.1, 0), dir: V(0, -1, 0), speed: 1.4, spread: 0.05, life: 0.6, grav: 3, seed: 7 }); }
    else { show(atom); atom.position.set(0, Y0 + BH + 0.7, 0); popIn(atom, lt, tai - 0.4);
      emit(mist, lt, { t0: tai, origin: V(0.3, Y0 + BH + 0.9, 0), dir: V(1, 0.15, 0), speed: 3, spread: 0.4, life: 0.6, seed: 8 });
      emit(scentP, lt, { t0: tai, origin: V(0.5, Y0 + BH + 0.9, 0), dir: V(1, 0.4, 0), speed: 1.8, spread: 0.9, life: 1.0, seed: 9 }); }
    return std(lt, d, 7.0, 8.2, Y0 + 1.7);
  },
  cuanto(lt, d, cue) {
    onStand(lt); const te = C(cue, 'edp', 0.5), tt = C(cue, 't', 3.4), tr = C(cue, 'resto', 6.7);
    const e = easeOut(prog(lt, te, tt)); layers(0.1 * e, 0.11 * e, 0.12 * e, 1.3 * easeOut(prog(lt, tt, tr)));
    if (lt > tt - 0.4) { show(pctTagE, brace); pctTagE.position.set(-0.1, Y0 + 0.25, BR + 0.6); popIn(pctTagE, lt, tt - 0.4); }
    if (lt > tr - 0.6) { show(pctTagA); pctTagA.position.set(0, Y0 + 1.5, BR + 0.6); popIn(pctTagA, lt, tr - 0.6); }
    brace.visible = false;
    return std(lt, d, 6.2, 7.2, Y0 + 1.2);
  },
  aspero(lt, d, cue) {
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3);
    const tm = C(cue, 'mezcla', 0.6);
    spikes.forEach((s, i) => { if (lt < tm + i * 0.12) return; show(s); const a = (i - 2) * 0.35; s.position.set(Math.sin(a) * 0.5, Y0 + BH + 0.65, 0.2); s.rotation.z = -a; s.scale.setScalar(spring(prog(lt, tm + i * 0.12, tm + i * 0.12 + 0.3)) * (1 + 0.1 * Math.sin(lt * 20 + i))); });
    shake(bottle, lt, 0.02 * prog(lt, tm, tm + 0.3), 40);
    return std(lt, d, 6.4, 7.2, Y0 + 1.8);
  },
  reposo(lt, d, cue) {
    const ts = C(cue, 'semanas', 1.5), tg = C(cue, 'guisado', 3.9), tt = C(cue, 't', 5.6);
    if (lt > tg - 0.5 && lt < tt - 0.3) { show(stew); stew.position.set(0, 0, 0); popIn(stew, lt, tg - 0.5);
      emit(steam, lt, { t0: tg - 0.4, origin: V(0, 0.7, 0), dir: V(0, 1, 0), speed: 0.8, spread: 0.3, life: 1.3, grow: true, box: V(1.2, 0.1, 0.8), seed: 10 });
      show(yum); yum.position.set(0, 2.0, 0.6); popIn(yum, lt, tg + 0.2);
      return { pos: V(0, 2.6, 4.8), tgt: V(0, 0.9, 0), fov: 40 }; }
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3); show(cap); cap.position.set(0, Y0 + BH + 0.62, 0);
    show(cal); cal.position.set(-0.95, Y0 + 2.4, -0.9); popIn(cal, lt, ts - 0.5); cal.rotation.y = 0.2;
    pages.forEach((pg, i) => { const tf = ts + i * 0.4; pg.rotation.x = -Math.PI * 0.95 * easeIO(prog(lt, tf, tf + 0.3)); pg.visible = i === pages.length - 1 || lt < tf + 0.3; });
    LA.material.opacity = 0.55;
    return std(lt, d, 7.0, 7.8, Y0 + 1.7);
  },
  filtro(lt, d, cue) {
    const tf = C(cue, 'frio', 1.2), tt = C(cue, 't', 1.6);
    if (lt < tt + 0.3) { onStand(lt); layers(0.1, 0.11, 0.12, 1.3); show(cap); cap.position.set(0, Y0 + BH + 0.62, 0);
      show(gauge); gauge.position.set(1.0, Y0 + 2.9, 0.8); gauge.userData.set(lerp(0.5, 0.05, easeIO(prog(lt, tf - 0.3, tt + 0.3))));
      emit(snow, lt, { t0: tf - 0.5, origin: V(0, Y0 + 4.4, 0), dir: V(0, -1, 0), speed: 1.2, spread: 0.3, life: 2.2, box: V(3.2, 0.2, 1.6), seed: 11 });
      return std(lt, d, 7.0, 7.4, Y0 + 1.7); }
    show(funnel, clean); funnel.position.set(0, 1.4, 0); clean.position.set(0, 0, 0);
    funnel.userData.liq.scale.set(1, lerp(1, 0.3, prog(lt, tt, d)), 1); funnel.userData.liq.position.y = lerp(0, 0.4, prog(lt, tt, d));
    cleanLiq.scale.y = lerp(0.1, 0.75, prog(lt, tt, d));
    emit(fDrip, lt, { t0: tt + 0.3, origin: V(0, 1.35, 0), dir: V(0, -1, 0), speed: 0.4, spread: 0.05, life: 0.4, grav: 6, seed: 12 });
    emit(snow, lt, { t0: -2, origin: V(0, 4.0, 0), dir: V(0, -1, 0), speed: 1.0, spread: 0.3, life: 2.5, box: V(3.0, 0.2, 1.6), seed: 11 });
    return camPush(lt - tt, d - tt, V(0, 2.4, 5.4), V(0.2, 2.2, 4.8), V(0, 1.4, 0), V(0, 1.4, 0), 40);
  },
  final(lt, d, cue) {
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3); LA.material.color.set(0xf8d2e2); show(cap, bLabel); cap.position.set(0, Y0 + BH + 0.62, 0); bLabel.position.set(0, Y0 + 0.9, BR + 0.02);
    dropIn(cap, lt, 0.2, 2, 0.5); bottle.rotation.y = Math.sin(lt * 0.8) * 0.3;
    if (lt > 0.6) emit(sparkles, lt, { t0: 0.6, origin: V(0, Y0 + 1.5, 0), dir: V(0, 1, 0), speed: 0.8, spread: 1.6, life: 1.2, box: V(2.4, 2.4, 0.6), seed: 13 });
    return camOrbit(lt, d, V(0, Y0 + 1.5, 0), 7.4, 0.3, -0.3, 1.2, 40);
  },
};
