
// ================================================================== 01 · PIXEL · El olor que le ponen al gas
const bot = reg(makeBot(COL.MORADO));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const GREEN = 0x9bd34a, GASC = 0xbfe8ff;
// estufa
const stove = reg(new THREE.Group()); { const b = box(1.6, 0.9, 1.0, COL.BLANCO, 0.05); b.position.y = 0.45; const top = box(1.6, 0.06, 1.0, COL.NEGRO, 0.02); top.position.y = 0.93;
  const door = box(1.1, 0.5, 0.04, COL.NEGRO, 0.03); door.position.set(0, 0.42, 0.51); stove.add(b, top, door);
  [-0.4, 0.4].forEach(x => { const r = tor(0.18, 0.04, COL.ACERO, 16); r.rotation.x = Math.PI / 2; r.position.set(x, 0.98, 0); stove.add(r); });
  [-0.5, -0.17, 0.17, 0.5].forEach(x => { const k = cyl(0.06, 0.06, 0.06, COL.ROJO, 10); k.rotation.x = Math.PI / 2; k.position.set(x, 0.78, 0.52); stove.add(k); }); }
stove.position.set(0.7, 0, 0);
const stink = reg(makePuff(GREEN, 7, 0.28, 4)); stink.position.set(0.7, 1.7, 0.2);
// tanque de gas
const tank = reg(new THREE.Group()); { const c = cyl(0.55, 0.55, 1.5, 0xd9d4c8, 24); c.position.y = 0.85; const t = sph(0.55, 0xd9d4c8, 24); t.position.y = 1.6; t.scale.y = 0.5;
  const v = cyl(0.12, 0.12, 0.25, COL.ACERO, 12); v.position.y = 1.95; const h = tor(0.2, 0.04, COL.ACERO, 16); h.rotation.x = Math.PI / 2; h.position.y = 2.1; const b = cyl(0.5, 0.5, 0.1, 0x9a8f7f, 24); b.position.y = 0.05;
  const l = label('GAS', 0.7, { bg: '#ffffff', size: 110 }); l.position.set(0, 0.95, 0.56); tank.add(c, t, v, h, b, l); }
tank.position.set(0.8, 0, -0.2);
const leak = makeEmitter(40, GASC, 0.09);
// escuela
const school = reg(new THREE.Group()); { const b = box(2.6, 1.3, 1.2, 0xd8644a, 0.03); b.position.y = 0.65; const r = mesh(new THREE.ConeGeometry(1.9, 0.7, 4), 0x6b4a3a); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.6); r.position.y = 1.65;
  const tw = box(0.5, 0.7, 0.5, 0xd8644a, 0.03); tw.position.y = 2.2; const tr = mesh(new THREE.ConeGeometry(0.42, 0.5, 4), 0x6b4a3a); tr.rotation.y = Math.PI / 4; tr.position.y = 2.8;
  const dr = box(0.45, 0.7, 0.05, 0x5a3a2a, 0.02); dr.position.set(0, 0.35, 0.61); school.add(b, r, tw, tr, dr);
  [-0.9, -0.5, 0.5, 0.9].forEach(x => [0.5, 1.0].forEach(y => { const w = box(0.26, 0.28, 0.04, 0xbfe8ff, 0.02); w.position.set(x, y, 0.61); school.add(w); })); }
const sign37 = reg(makeSign('1937', 1.2)); sign37.position.set(-1.5, 0, 0.6);
const boom = makeEmitter(50, COL.NARANJA, 0.14); const smoke = makeEmitter(30, 0x8d8d8d, 0.22);
// gotero, huevo, col
const dropper = reg(new THREE.Group()); { const g = cyl(0.12, 0.12, 0.6, glassMat(0xe2f4ff, 0.5), 12); g.position.y = 0.3; const liq = cyl(0.1, 0.1, 0.35, GREEN, 12); liq.position.y = 0.2; const bulb = sph(0.16, COL.ROJO, 14); bulb.position.y = 0.72; const tip = cyl(0.02, 0.06, 0.2, glassMat(), 8); tip.position.y = -0.1; dropper.add(g, liq, bulb, tip); }
dropper.position.set(0.8, 2.9, -0.2);
const drop = reg(sph(0.07, GREEN, 10)); drop.position.set(0.8, 2.7, -0.2); drop.scale.y = 1.4;
const tagM = reg(label('MERCAPTANO', 1.6, { bg: '#ffe14a', size: 90 })); tagM.position.set(0.5, 3.15, 0.3);
const egg = reg(new THREE.Group()); { const e = sph(0.32, 0xfff4dc, 20); e.scale.y = 1.25; e.position.y = 0.4; const y = sph(0.16, 0xf6c400, 12); y.position.set(0, 0.5, 0.25); egg.add(e, y); } egg.position.set(-0.4, 0, 1.1);
const cabbage = reg(new THREE.Group()); { const c = sph(0.38, 0x8fcf5a, 16); c.position.y = 0.38; const l1 = sph(0.3, 0x6fb44a, 14); l1.position.set(0.18, 0.42, 0.1); cabbage.add(c, l1); } cabbage.position.set(1.4, 0, 1.0);
// alberca
const pool = reg(new THREE.Group()); { const rim = box(3.6, 0.3, 2.2, COL.BLANCO, 0.04); rim.position.y = 0.15; const w = box(3.3, 0.06, 1.9, 0x3aa0e8, 0.02); w.position.y = 0.31; pool.add(rim, w);
  [-1.2, -0.6, 0, 0.6, 1.2].forEach(x => { const l = box(0.04, 0.02, 1.8, COL.BLANCO, 0.01); l.position.set(x, 0.35, 0); pool.add(l); }); }
pool.position.set(0.3, 0, -0.6);
const bigDrop = reg(sph(0.1, GREEN, 10)); bigDrop.position.set(0.6, 2.6, -0.4); bigDrop.scale.y = 1.4;
const ring = reg(tor(0.3, 0.03, 0x9fe0ff, 24)); ring.rotation.x = Math.PI / 2; ring.position.set(0.6, 0.36, -0.4);
// molécula con azufre (amarillo) + nariz
const molS = reg(makeMol([[0, 0, 0, 0xf2d43a, 0.38], [0.6, 0.35, 0, COL.GRIS, 0.24], [1.15, 0.0, 0, COL.GRIS, 0.24], [-0.45, -0.35, 0, COL.BLANCO, 0.16], [0.6, 0.9, 0, COL.BLANCO, 0.14], [1.6, 0.3, 0, COL.BLANCO, 0.14]], [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]]));
molS.position.set(0.1, 1.9, 0);
const tagS = reg(label('S = AZUFRE', 1.4, { bg: '#ffe14a', size: 90 })); tagS.position.set(0.5, 3.0, 0.2);
const nose = reg(makeNose(0xf0b393, 1.1)); nose.position.set(1.2, 0.0, 0.3);
const arrowS = reg(makeArrow(COL.ROJO, 0.7, 0.1)); arrowS.position.set(0.0, 1.0, 0.5);
// zorrillo
const skunk = reg(new THREE.Group()); { const b = box(1.0, 0.55, 0.5, COL.NEGRO, 0.12); b.position.y = 0.45; const st = box(0.9, 0.08, 0.2, COL.BLANCO, 0.03); st.position.y = 0.74;
  const h = box(0.42, 0.4, 0.42, COL.NEGRO, 0.1); h.position.set(0.62, 0.55, 0); const sn = box(0.14, 0.12, 0.14, 0xf28cb8, 0.03); sn.position.set(0.86, 0.5, 0);
  [-1, 1].forEach(k => { const e = box(0.08, 0.1, 0.03, COL.BLANCO, 0.02); e.position.set(0.8, 0.62, k * 0.1); const ea = box(0.1, 0.12, 0.08, COL.NEGRO, 0.02); ea.position.set(0.55, 0.8, k * 0.14); skunk.add(e, ea); });
  const t1 = box(0.3, 0.7, 0.3, COL.NEGRO, 0.1); t1.position.set(-0.6, 0.9, 0); t1.rotation.z = 0.4; const t2 = box(0.12, 0.6, 0.12, COL.BLANCO, 0.04); t2.position.set(-0.62, 0.95, 0.12); t2.rotation.z = 0.4;
  [-0.35, 0.35].forEach(x => [-0.15, 0.15].forEach(z => { const l = box(0.12, 0.2, 0.12, COL.NEGRO, 0.03); l.position.set(x, 0.1, z); skunk.add(l); })); skunk.add(b, st, h, sn, t1, t2); }
skunk.position.set(-0.3, 0, 0); skunk.rotation.y = 0.3;
const spray = makeEmitter(40, GREEN, 0.1); const spS = makeEmitter(8, 0xf2d43a, 0.13);
// comida podrida + alarma
const apple = reg(new THREE.Group()); { const a = sph(0.4, 0x8a6a2a, 16); a.position.y = 0.4; const sp = sph(0.12, 0x4f3a16, 8); sp.position.set(0.2, 0.55, 0.25); const st = cyl(0.03, 0.03, 0.2, 0x5a3a2a, 6); st.position.y = 0.86; apple.add(a, sp, st); }
apple.position.set(-0.2, 0, 0.6);
const flies = makeEmitter(6, COL.NEGRO, 0.05);
const siren = reg(new THREE.Group()); { const b = cyl(0.3, 0.35, 0.15, COL.NEGRO, 16); b.position.y = 0.07; const d = sph(0.28, COL.ROJO, 16); d.position.y = 0.2; d.scale.y = 1.1; siren.add(b, d); siren.userData.d = d; keep(d); }
siren.position.set(1.0, 2.0, 0.3);
// perfume + toronja
const perfume = reg(makeVial(COL.ROSA, 1.2, COL.ORO, 'EDP')); perfume.position.set(0.7, 0, 0.2);
const grape = reg(new THREE.Group()); { const g = sph(0.55, 0xf08a5a, 24); g.position.y = 0.55; const cut = cyl(0.53, 0.53, 0.04, 0xf27a8a, 24); cut.rotation.x = Math.PI / 2; cut.position.set(0, 0.55, 0.42);
  for (let i = 0; i < 8; i++) { const sg = box(0.03, 0.42, 0.01, 0xfbd0c8, 0.005); sg.rotation.z = i / 8 * Math.PI; sg.position.set(0, 0.55, 0.45); grape.add(sg); } grape.add(g, cut); }
grape.position.set(-0.1, 0, 0.5);
const tankMini = reg(tank.clone()); tankMini.scale.setScalar(0.7); tankMini.position.set(1.5, 0, -0.3);
const primos = reg(label('PRIMOS', 1.3, { bg: '#ffffff', size: 100 })); primos.position.set(0.7, 2.6, 0.3);
const tinyMol = reg(makeMol([[0, 0, 0, 0xf2d43a, 0.3], [0.45, 0.3, 0, COL.GRIS, 0.2], [-0.4, 0.25, 0, COL.BLANCO, 0.14]], [[0, 1], [0, 2]])); tinyMol.position.set(-0.1, 1.6, 0.6);
// coladera
const sewer = reg(new THREE.Group()); { const f = cyl(0.65, 0.65, 0.06, COL.GRIS, 24); f.position.y = 0.03; sewer.add(f); for (let i = -2; i <= 2; i++) { const b = box(1.0, 0.05, 0.08, 0x444444, 0.01); b.position.set(0, 0.07, i * 0.2); sewer.add(b); } }
sewer.position.set(0.9, 0, 1.1);
const stinkP = reg(makePuff(GREEN, 6, 0.22, 9)); stinkP.position.set(0.7, 1.8, 0.2);
// casa (ventana) + cerillo
const house = reg(new THREE.Group()); { const w = box(2.6, 2.4, 0.2, 0xf2e2c0, 0.03); w.position.y = 1.2; const fr = box(1.2, 1.0, 0.1, COL.MADERA, 0.02); fr.position.set(0.3, 1.5, 0.12);
  const gl = box(1.0, 0.85, 0.04, 0x9fd8ff, 0.01); gl.position.set(0.3, 1.5, 0.15); house.add(w, fr, gl); const sash = box(1.0, 0.42, 0.06, COL.MADERA, 0.02); sash.position.set(0.3, 1.25, 0.2); house.add(sash); house.userData.sash = sash; keep(sash); }
house.position.set(0.2, 0, -1.0);
const match = reg(new THREE.Group()); { const s = box(0.06, 0.6, 0.06, COL.MADERA, 0.01); s.position.y = 0.3; const h = sph(0.07, COL.ROJO, 10); h.position.y = 0.63; match.add(s, h); } match.position.set(1.3, 0.8, 0.5); match.rotation.z = 0.5;
const noX = reg(label('✕', 0.9, { color: '#e0342a', size: 170 })); noX.position.set(1.3, 1.15, 0.6);
// balanza final
const scale = reg(new THREE.Group()); { const p = box(0.12, 1.8, 0.12, COL.ORO, 0.03); p.position.y = 0.9; const base = box(1.0, 0.12, 0.6, COL.ORO, 0.03); base.position.y = 0.06;
  const beam = new THREE.Group(); beam.position.y = 1.8; const bm = box(2.4, 0.08, 0.08, COL.ORO, 0.02); beam.add(bm);
  [-1, 1].forEach(k => { const pan = cyl(0.42, 0.32, 0.1, COL.ORO, 20); pan.position.set(k * 1.1, -0.7, 0); const c = box(0.02, 0.62, 0.02, COL.NEGRO, 0.005); c.position.set(k * 1.1, -0.36, 0); beam.add(pan, c); });
  scale.add(p, base, beam); scale.userData.beam = beam; keep(beam); }
scale.position.set(0.45, 0, -0.2); scale.scale.setScalar(0.75);
const sL = reg(makePuff(GREEN, 4, 0.16, 2)); sL.position.set(-0.8, 1.35, -0.2);
const sR = reg(new THREE.Group()); { const f = makeRose(COL.PETALO, 0.6); f.scale.setScalar(0.6); sR.add(f); } sR.position.set(1.4, 1.17, -0.2);
const coins = makeEmitter(14, COL.ORO, 0.1, { geo: new THREE.CylinderGeometry(0.1, 0.1, 0.03, 8) });

const SCENES = {
  gancho(lt, d, cue) { show(stove); HB(lt, -0.8, 0.2, 0.3, lt > C(cue, 'feo', 1.5) ? { scared: 1 } : { nose: 1 });
    const f = C(cue, 'feo', 1.5); popIn(stink, lt, f); if (lt > f) { stink.position.y += Math.sin(lt * 3) * 0.08; stink.rotation.y = lt; }
    return cam(lt, d, V(0, 1.2, 0), 8.5, 1.0); },
  peligro(lt, d, cue) { show(tank); HB(lt, -1.0, 0.3, 0.2, { look: [-1, 0] });
    const f = C(cue, 'fuga', 2); emit(leak, lt, { t0: f, origin: V(0.8, 2.0, -0.2), dir: V(-0.4, 0.5, 0.3), speed: 0.7, spread: 0.8, life: 2.2, grow: true, seed: 3 });
    if (lt > f) leak.material.opacity = 0.35, leak.material.transparent = true;
    return cam(lt, d, V(0, 1.3, 0), 8.5, 1.0, 0.2, -0.1); },
  escuela(lt, d, cue) { show(school); school.position.set(0.3, 0, -0.6); popIn(sign37, lt, 0.2);
    const tb = d * 0.55; emit(boom, lt, { t0: tb, t1: tb + 0.5, origin: V(0.3, 1.0, -0.4), dir: V(0, 1, 0), speed: 2.5, spread: 1.6, life: 0.9, grav: 2, seed: 5 });
    emit(smoke, lt, { t0: tb, origin: V(0.3, 1.5, -0.6), dir: V(0, 1, 0), speed: 0.8, spread: 0.6, life: 2.5, grow: true, seed: 7 });
    if (lt > tb && lt < tb + 0.6) shake(school, lt, 0.06, 60);
    return cam(lt, d, V(0, 1.3, 0), 9.5, 1.2, -0.15, 0.1); },
  mercaptano(lt, d, cue) { show(tank); HB(lt, -1.1, 0.4, 0.3, { point: 1 });
    const q = C(cue, 'quim', 0.5); dropIn(dropper, lt, q, 2); popIn(tagM, lt, q + 0.2);
    const k = ((lt - q - 0.6) % 0.9) / 0.9; if (lt > q + 0.6) { show(drop); drop.position.y = lerp(2.7, 2.0, easeIn(k)); }
    const h = C(cue, 'huevo', 2.5); popIn(egg, lt, h); popIn(cabbage, lt, h + 0.25);
    return cam(lt, d, V(0.2, 1.6, 0), 9.5, 1.0); },
  ppb(lt, d, cue) { show(pool); HB(lt, -1.1, 1.0, 0.4, { point: 1 });
    const g = C(cue, 'gota', 1.5); if (lt > g) { show(bigDrop); const p = prog(lt, g, g + 0.8); bigDrop.position.y = lerp(2.6, 0.4, easeIn(p)); if (p >= 1) bigDrop.visible = false;
      const r = prog(lt, g + 0.8, g + 2.0); if (r > 0 && r < 1) { show(ring); ring.scale.setScalar(1 + r * 4); } }
    const a = C(cue, 'alberca', 2.5);
    return cam(lt, d, V(0.2, 0.8, -0.3), lt > a ? 10 : 8, lt > a ? 3.5 : 1.6, -0.1, 0.1, 40, 0); },
  azufre(lt, d, cue) { popIn(molS, lt, 0.1); popIn(tagS, lt, 0.5); molS.rotation.y = lt * 0.6; popIn(nose, lt, C(cue, 'rapido', 2.5)); HB(lt, -1.2, 0.4, 0.3, { talk: 1 });
    const r = C(cue, 'rapido', 2.5); if (lt > r) { show(arrowS); const p = easeOut(prog(lt, r, r + 0.4)); arrowS.position.set(lerp(-0.2, 0.5, p), 1.0, 0.6); }
    return cam(lt, d, V(0.1, 1.6, 0), 9, 0.6); },
  zorrillo(lt, d, cue) { show(skunk); HB(lt, 1.2, 0.5, -0.5, { scared: lt > 1 });
    const a = C(cue, 'azufre', 1.5); emit(spray, lt, { t0: 0.6, origin: V(-0.9, 1.0, 0), dir: V(-0.1, 0.8, 0.4), speed: 1.4, spread: 0.7, life: 1.6, grow: true, seed: 2 });
    emit(spS, lt, { t0: a, origin: V(-0.9, 1.0, 0), dir: V(-0.1, 0.8, 0.4), speed: 1.2, spread: 0.6, life: 1.6, seed: 4 });
    skunk.rotation.y = 0.3 + Math.sin(lt * 2) * 0.05;
    return cam(lt, d, V(0.4, 1.0, 0), 8, 1.0, 0.1, -0.1); },
  alarma(lt, d, cue) { const p = C(cue, 'podrida', 1.2); popIn(apple, lt, p); emit(flies, lt, { t0: p, origin: V(-0.2, 1.1, 0.6), dir: V(0, 1, 0), speed: 0.2, spread: 3, life: 1.2, seed: 8 });
    show(nose); nose.position.set(1.0, 0, 0.2); HB(lt, -1.15, 0.2, 0.4, { scared: lt > p + 0.5 });
    popIn(siren, lt, p + 1.0); siren.userData.d.material = (Math.floor(lt * 6) % 2) ? toon(COL.ROJO) : toon(0xffe14a);
    return cam(lt, d, V(0, 1.2, 0), 9, 1.0); },
  perfume(lt, d) { popIn(perfume, lt, 0.2); HB(lt, -0.8, 0.3, 0.3, { jump: lt > 1.2, look: [1, 0] }); perfume.rotation.y = Math.sin(lt) * 0.3;
    return cam(lt, d, V(0, 1.1, 0), 7.5, 0.8); },
  toronja(lt, d, cue) { popIn(grape, lt, 0.1); const pr = C(cue, 'primo', 2); popIn(tankMini, lt, pr); popIn(primos, lt, pr + 0.2); HB(lt, -1.15, 0.6, 0.4, { point: 1 });
    const di = C(cue, 'diminuta', 3.5); if (lt > di) { show(tinyMol); tinyMol.scale.setScalar(lerp(1, 0.25, easeOut(prog(lt, di, di + 0.8)))); tinyMol.rotation.y = lt; }
    return cam(lt, d, V(0.1, 1.2, 0), 9, 0.9); },
  dosis(lt, d, cue) { show(perfume); perfume.rotation.y = 0; HB(lt, -1.2, 0.4, 0.3, lt > C(cue, 'mas', 1.5) + 0.4 ? { scared: 1 } : { look: [1, 1] });
    const m = C(cue, 'mas', 1.5); show(dropper); dropper.position.set(0.7, 2.4, 0.2); const k = ((lt) % 0.8) / 0.8; show(drop); drop.position.set(0.7, lerp(2.2, 1.5, easeIn(k)), 0.2);
    popIn(stinkP, lt, m + 0.3); if (lt > m) stinkP.scale.multiplyScalar(1 + Math.min(1, (lt - m) * 0.3)); popIn(sewer, lt, m + 0.6);
    return cam(lt, d, V(0, 1.3, 0), 8.5, 1.0); },
  casa(lt, d, cue) { show(house); const n = C(cue, 'nada', 2); house.userData.sash.position.y += easeOut(prog(lt, 0.3, 1.2)) * 0.45;
    popIn(match, lt, n); popIn(noX, lt, n + 0.2); HB(lt, lerp(-0.4, -2.6, prog(lt, n + 1.2, d)), 0.6, lt > n + 1.2 ? -Math.PI / 2 : 0.3, lt > n + 1.2 ? { walk: 1 } : { talk: 1 });
    return cam(lt, d, V(0, 1.3, 0), 9, 0.8); },
  final(lt, d, cue) { show(scale, sL, sR); const tilt = Math.sin(lt * 1.6) * 0.18; scale.userData.beam.rotation.z = tilt;
    sL.position.set(0.45 - 0.82, 1.0 - Math.sin(tilt) * 0.82, -0.2); sR.position.set(0.45 + 0.82, 0.88 + Math.sin(tilt) * 0.82, -0.2); sL.scale.setScalar(0.8); sR.scale.setScalar(0.8);
    HB(lt, -1.2, 0.9, 0.4, { cheer: lt > C(cue, 'dosis', 3) });
    emit(coins, lt, { t0: C(cue, 'dosis', 3), origin: V(0.3, 2.6, 0), dir: V(0, 1, 0), speed: 2, spread: 1.4, life: 1.3, grav: 4, seed: 1 });
    return cam(lt, d, V(0.1, 1.3, 0), 9, 0.9); },
};
