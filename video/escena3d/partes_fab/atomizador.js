
// ================================================================== VIDEO 1: EL ATOMIZADOR, PIEZA POR PIEZA
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
{ const pl = plate('PIEZA × PIEZA', 1.3); pl.position.set(0, 0.11, 1.215); stand.add(pl); }
const Y0 = stand.userData.topY;

// ---- frasco en corte (vidrio transparente con contorno)
const bottle = reg(new THREE.Group());
const glass = mesh(new RoundedBoxGeometry(2.4, 2.6, 1.5, 4, 0.32), glassMat(0xeaf6ff, 0.2)); glass.position.y = Y0 + 1.3; glass.renderOrder = 3;
const neck = mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.36, 40, 1, true), glassMat(0xdff2ff, 0.3)); neck.position.y = Y0 + 2.78; neck.renderOrder = 3;
const liqGeo = new RoundedBoxGeometry(2.18, 1, 1.28, 3, 0.2); liqGeo.translate(0, 0.5, 0);
const LIQ = new THREE.MeshToonMaterial({ color: COL.MORADO, gradientMap });
const liquid = mesh(liqGeo, LIQ); liquid.position.y = Y0 + 0.11; liquid.scale.y = 1.55; liquid.renderOrder = 1;
bottle.add(glass, neck, liquid);
const lab = perfumeLabel(1.15, 0.62); lab.position.set(0, Y0 + 0.55, 0.765); bottle.add(lab);
const bubbles = makeEmitter(18, 0xffffff, 0.05, { line: true });
const gf = glassFrame(2.4, 2.6, 1.5, 0.32); gf.position.y = Y0 + 1.3; bottle.add(gf);
const nr = glassRings(0.36, 0.36, 0.02, false); nr.position.y = Y0 + 2.78; bottle.add(nr);
const LIQ0 = new THREE.Color(COL.MORADO), LIQBAD = new THREE.Color(0x7a5a3a);

// ---- atomizador antiguo: popote, tubo para soplar y perilla
const straw = reg(cyl(0.075, 0.075, 3.05, toon(0xffffff, { map: TEX_RAYAS }), 20)); straw.position.set(0.25, Y0 + 1.62, 0);
const strawLiq = reg(cyl(0.05, 0.05, 1, COL.MORADO, 16)); strawLiq.geometry.translate(0, 0.5, 0); strawLiq.position.set(0.25, Y0 + 1.66, 0);
const blowTube = reg(cyl(0.085, 0.085, 1.8, COL.BLANCO, 20)); blowTube.rotation.z = Math.PI / 2; blowTube.position.set(-0.75, Y0 + 3.22, 0);
const bulb = reg(sph(0.48, COL.ROJO)); bulb.scale.set(1, 1.15, 1); bulb.position.set(-2.05, Y0 + 3.22, 0);
const tassel = reg(new THREE.Group());
{ const cord = cyl(0.015, 0.015, 0.6, COL.ORO, 6); cord.position.y = -0.3; const knot = sph(0.06, COL.ORO); knot.position.y = -0.62; const fr = mesh(new THREE.ConeGeometry(0.11, 0.32, 12), COL.ORO); fr.position.y = -0.82; tassel.add(cord, knot, fr); }
tassel.position.set(-2.05, Y0 + 2.75, 0.2);
const hose = reg(cyl(0.1, 0.1, 0.5, COL.ROJO, 16)); hose.rotation.z = Math.PI / 2; hose.position.set(-1.6, Y0 + 3.22, 0);
const puff = makeEmitter(26, COL.BLANCO, 0.12, { line: true });
const mist = makeEmitter(140, 0xd9c8ff, 0.045);
const stars = reg(new THREE.Group());
{ const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.07 : 0.17; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false });
  for (let i = 0; i < 3; i++) stars.add(mesh(g, COL.AMBAR)); }
const airGauge = reg(makeGauge('AIRE', COL.ROJO)); airGauge.position.set(1.35, Y0 + 3.6, 0.8); airGauge.scale.setScalar(0.85);

// ---- aire que entra
const air = makeEmitter(40, 0xbfe8ff, 0.09, { line: true });
const airArrows = [0, 1].map(i => reg(makeArrow(COL.ROJO, 0.7, 0.11)));

// ---- bomba moderna
const pump = reg(new THREE.Group());
const chamber = mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.15, 32, 1, true), glassMat(0xffffff, 0.35)); chamber.position.y = Y0 + 2.3; chamber.renderOrder = 4;
const chamberBot = cyl(0.17, 0.1, 0.16, COL.ACERO, 24); chamberBot.position.y = Y0 + 1.66;
const chLiq = cyl(0.14, 0.14, 1, COL.MORADO, 24); chLiq.geometry.translate(0, 0.5, 0); chLiq.position.y = Y0 + 1.74; chLiq.renderOrder = 2;
const stem = cyl(0.055, 0.055, 1.35, COL.BLANCO, 16); stem.geometry.translate(0, 0.675, 0);
const pistonHead = cyl(0.15, 0.15, 0.08, COL.BLANCO, 24);
const actuator = box(0.62, 0.5, 0.62, COL.LIMA, 0.16);
const nozzleHole = cyl(0.07, 0.07, 0.06, COL.NEGRO, 16); nozzleHole.rotation.z = Math.PI / 2; nozzleHole.position.set(0.31, 0.06, 0);
actuator.add(nozzleHole);
{ const cap = cyl(0.36, 0.36, 0.06, COL.NEGRO, 32); cap.position.y = -0.27; actuator.add(cap);
  [-1, 1].forEach(sz => { for (let i = 0; i < 4; i++) { const g = box(0.38, 0.03, 0.02, COL.NEGRO, 0.008); g.position.set(-0.02, 0.12 - i * 0.08, sz * 0.315); actuator.add(g); } }); }
const stemG = new THREE.Group(); stemG.add(stem, pistonHead, actuator);   // se mueve junta al apretar
pistonHead.position.y = 0.0; stem.position.y = 0; actuator.position.y = 1.5;
stemG.position.y = Y0 + 2.2;
const chR = glassRings(0.17, 1.15, 0.015); chR.position.y = Y0 + 2.3;
pump.add(chamber, chamberBot, chLiq, stemG, chR);
const ball = reg(sph(0.11, COL.ACERO)); ball.position.y = Y0 + 1.82;
const resorte = reg(helix(0.12, 0.5, 6, 0.022, toon(COL.ACERO))); resorte.position.y = Y0 + 1.86;
const dip = reg(tube([[0, Y0 + 1.6, 0], [0.04, Y0 + 1.0, 0], [0.22, Y0 + 0.45, 0.02], [0.55, Y0 + 0.15, 0.05]], 0.05, toon(COL.BLANCO)));
const ferrule = reg(cyl(0.46, 0.46, 0.3, COL.ORO, 40)); ferrule.position.y = Y0 + 2.86;
const thread = reg(helix(0.42, 0.26, 4, 0.03, toon(COL.ORO))); thread.position.y = Y0 + 2.72;
const stream = makeEmitter(40, COL.MORADO, 0.05);
const upArrow = reg(makeArrow(COL.ROJO, 0.6, 0.1)); const downArrow = reg(makeArrow(COL.ROJO, 0.6, 0.1));
const drips = makeEmitter(10, COL.MORADO, 0.07, { line: true });
// máquina engargoladora
const jawL = reg(box(0.9, 0.6, 1.0, COL.AZUL, 0.08)); jawL.position.set(-1.5, Y0 + 2.86, 0);
const jawR = reg(box(0.9, 0.6, 1.0, COL.AZUL, 0.08)); jawR.position.set(1.5, Y0 + 2.86, 0);
const pressTop = reg(box(3.6, 0.35, 1.0, COL.AZUL, 0.08)); pressTop.position.set(0, Y0 + 4.4, 0);
const rods = [-1.5, 1.5].map(x => { const r = reg(cyl(0.08, 0.08, 1.4, COL.ACERO, 12)); r.position.set(x, Y0 + 3.6, 0); return r; });
const clacLines = [0, 1, 2, 3].map(i => { const l = reg(box(0.35, 0.06, 0.06, COL.NEGRO, 0.02)); return l; });
// boquilla en corte (remolino)
const swirlDisk = reg(new THREE.Group());
{ const disk = cyl(0.9, 0.9, 0.2, COL.LIMA, 48); disk.rotation.x = Math.PI / 2; swirlDisk.add(disk);
  for (let i = 0; i < 4; i++) { const pts = []; for (let k = 0; k <= 20; k++) { const a = i * Math.PI / 2 + k / 20 * 1.6, r = 0.78 - k / 20 * 0.62; pts.push(V(Math.cos(a) * r, Math.sin(a) * r, 0.11)); }
    swirlDisk.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 8), toon(COL.NEGRO))); }
  const hole = cyl(0.1, 0.1, 0.05, COL.NEGRO, 20); hole.rotation.x = Math.PI / 2; hole.position.z = 0.12; swirlDisk.add(hole); }
const swirlDrops = makeEmitter(24, COL.MORADO, 0.06);
// puerta que solo abre hacia un lado (analogía de la válvula)
const door = reg(new THREE.Group());
const postL = box(0.22, 2.6, 0.3, COL.MADERA, 0.04), postR = box(0.22, 2.6, 0.3, COL.MADERA, 0.04), lintel = box(1.9, 0.24, 0.32, COL.MADERA, 0.04);
postL.position.set(-0.85, 1.3, 0); postR.position.set(0.85, 1.3, 0); lintel.position.set(0, 2.66, 0);
const hinge = new THREE.Group(); hinge.position.set(-0.72, 0, 0);
const panel = box(1.42, 2.4, 0.12, COL.AZUL, 0.04); panel.position.set(0.71, 1.25, 0); hinge.add(panel);
const knob = sph(0.07, COL.ORO); knob.position.set(1.25, 1.25, 0.1); hinge.add(knob);
const stop = box(0.12, 2.4, 0.1, COL.ROJO, 0.02); stop.position.set(0.8, 1.25, -0.12);
door.add(postL, postR, lintel, hinge, stop, blob(1.2));
const doorArrowG = reg(makeArrow(COL.VERDE, 0.9, 0.14)), doorArrowR = reg(makeArrow(COL.ROJO, 0.9, 0.14));
keep(chamber, chamberBot, chLiq, stemG, hinge, chR);
const timer = reg(makeClock()); timer.position.set(1.5, Y0 + 3.8, 0.4); timer.scale.setScalar(0.7);

// ---- funciones de armado
const TOP = Y0 + 3.22;   // altura de la boquilla
function base(lt = 0) { show(stand, bottle); liquid.scale.y = 1.55; LIQ.color.copy(LIQ0);
  emit(bubbles, lt, { t0: -5, origin: V(0, Y0 + 0.3, 0), dir: V(0, 1, 0), speed: 0.35, spread: 0.1, life: 3.2, box: V(1.8, 0.1, 0.9), seed: 21 }); }
function modern(o = {}) {   // bomba completa según lo que ya se armó
  show(pump); chamber.visible = chamberBot.visible = chLiq.visible = true;
  chLiq.scale.y = o.ch ?? 0.001; chLiq.visible = (o.ch ?? 0) > 0.01;
  stemG.position.y = Y0 + 2.2 - (o.press || 0) * 0.35;
  if (o.ball) show(ball);
  if (o.spring) { show(resorte); resorte.scale.y = 1 - (o.press || 0) * 0.55; }
  if (o.dip) show(dip);
  if (o.ferrule) show(ferrule);
}
function mistAt(lt, t0, t1, seed = 1, k = 1) {
  emit(mist, lt, { t0, t1, origin: V(0.34, TOP + 0.06 - (k ? 0 : 0), 0), dir: V(1, 0.08, 0), speed: 3.2, spread: 0.42, life: 0.7, grow: true, seed });
}

const SCENES = {
  gancho(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ferrule: 1, ch: 0.8 });
    // vista explotada: las piezas se separan en «bomba»
    const e = easeOut(prog(lt, C(cue, 'bomba', 0.6), C(cue, 'bomba', 0.6) + 0.7));
    stemG.position.y += e * 1.6; resorte.position.y += e * 1.0; ball.position.y += e * 0.45; ferrule.position.y += e * 1.1;
    chamber.position.y += e * 0.6; chR.position.y += e * 0.6; chamberBot.position.y += e * 0.6; chLiq.position.y += e * 0.6; dip.position.y -= e * 0.0;
    bottle.rotation.y = pump.rotation.y = lt * 0.25 - 0.3;
    return camOrbit(lt, d, V(0, Y0 + 2.6, 0), 10.5, -0.35, 0.25, 0.8, 40);
  },
  popote(lt, d, cue) {
    base(lt); show(straw, blowTube);
    const s = prog(lt, C(cue, 'sube', 1.5), C(cue, 'sube', 1.5) + 0.6);
    show(strawLiq); strawLiq.scale.y = lerp(0.001, 1.5, easeOut(s));
    emit(puff, lt, { t0: C(cue, 'popote', 0.6), origin: V(-1.6, TOP, 0), dir: V(1, 0, 0), speed: 2.2, spread: 0.15, life: 0.8, seed: 3 });
    mistAt(lt, C(cue, 'gotas', 2.5), 99, 2);
    const f = prog(lt, 0, d);
    return camPush(lt, d, V(-0.4, Y0 + 3.0, 9.5), V(0.3, Y0 + 3.3, 6.5), V(0, Y0 + 2.3, 0), V(0.3, Y0 + 2.9, 0));
  },
  soplar(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq, airGauge); strawLiq.scale.y = 1.5;
    shake(blowTube, lt, 0.03, 40);
    airGauge.userData.set(lerp(1, 0.05, easeIO(prog(lt, 0.2, d * 0.8))));
    const m = prog(lt, C(cue, 'mareo', 1.2) - 0.1, C(cue, 'mareo', 1.2) + 0.3);
    if (m > 0) { show(stars); stars.position.set(-1.4, TOP + 0.6, 0); stars.children.forEach((s, i) => { const a = lt * 5 + i * 2.1; s.position.set(Math.cos(a) * 0.5, Math.sin(a * 2) * 0.08, Math.sin(a) * 0.5); s.rotation.y = lt * 4; }); stars.scale.setScalar(spring(m)); }
    emit(puff, lt, { t0: 0, t1: d * 0.5, origin: V(-1.6, TOP, 0), dir: V(1, 0, 0), speed: 1.2, spread: 0.2, life: 0.6, seed: 4 });
    return camPush(lt, d, V(-0.6, TOP + 0.3, 5.2), V(-0.9, TOP + 0.2, 4.4), V(-0.4, TOP, 0), V(-0.6, TOP, 0), 40);
  },
  perilla(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq); strawLiq.scale.y = 1.5;
    const tb = C(cue, 't', 0.6);
    slideIn(bulb, lt, tb, V(-2, 0, 0)); slideIn(hose, lt, tb, V(-2, 0, 0)); slideIn(tassel, lt, tb, V(-2, 0, 0)); tassel.rotation.z = Math.sin(lt * 3) * 0.15;
    // aprietes periódicos desde «aprieta»
    const ta = C(cue, 'aprieta', 1.6); let sq = 0;
    if (lt > ta) { const ph = ((lt - ta) % 0.9) / 0.9; sq = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    bulb.scale.set(1 + sq * 0.25, 1.15 * (1 - sq * 0.45), 1 + sq * 0.25);
    emit(puff, lt, { t0: ta, origin: V(-1.5, TOP, 0), dir: V(1, 0, 0), speed: 2.4, spread: 0.12, life: 0.6, seed: 5 });
    mistAt(lt, ta + 0.15, 99, 6);
    return camPush(lt, d, V(-0.9, TOP - 0.2, 8.2), V(-0.6, TOP, 7.0), V(-0.6, Y0 + 2.4, 0), V(-0.5, Y0 + 2.7, 0));
  },
  aire(lt, d, cue) {
    base(lt); show(straw, blowTube, strawLiq, bulb, hose, tassel); strawLiq.scale.y = 1.5;
    emit(air, lt, { t0: C(cue, 't', 0.4), origin: V(0, Y0 + 3.6, 0), dir: V(0, -1, 0), speed: 1.4, spread: 0.25, life: 1.1, seed: 7 });
    airArrows.forEach((a, i) => { const from = V(i ? 0.9 : -0.9, Y0 + 4.0, 0.3), to = V(i ? 0.25 : -0.25, Y0 + 3.0, 0.3); pointArrow(a, from, to); a.scale.setScalar(0.9 * easeOut(prog(lt, C(cue, 't', 0.4), C(cue, 't', 0.4) + 0.3))); a.visible = lt > C(cue, 't', 0.4); });
    const e = easeIO(prog(lt, C(cue, 'echa', 1.6), C(cue, 'echa', 1.6) + 1.2));
    LIQ.color.copy(LIQ0).lerp(LIQBAD, e);
    return camPush(lt, d, V(0.8, Y0 + 3.6, 8.5), V(0.4, Y0 + 3.2, 7.2), V(0, Y0 + 2.4, 0), V(0, Y0 + 2.0, 0));
  },
  bomba(lt, d, cue) {
    base(lt); const tb = C(cue, 't', 0.8);
    if (lt < tb) { show(straw, blowTube, strawLiq, bulb, hose, tassel); strawLiq.scale.y = 1.5; }
    else { modern({ ch: 0.1 }); dropIn(pump, lt, tb, 2.2, 0.6); }
    const te = C(cue, 'empuja', 2.6);
    let press = 0; if (lt > te) { const ph = ((lt - te) % 1.2) / 1.2; press = ph < 0.3 ? easeOut(ph / 0.3) : 1 - easeIO((ph - 0.3) / 0.6); }
    if (lt > tb) { stemG.position.y = Y0 + 2.2 - press * 0.35; chLiq.visible = true; chLiq.scale.y = lerp(0.1, 0.95, lt > te ? Math.min(1, (lt - te) * 2) : 0); }
    if (lt > te) { emit(stream, lt, { t0: te + 0.1, origin: V(0.34, TOP + 0.05 - press * 0.35, 0), dir: V(1, 0.05, 0), speed: 2.6, spread: 0.08, life: 0.5, grav: 3, seed: 8 });
      show(upArrow); pointArrow(upArrow, V(0.55, Y0 + 1.9, 0.5), V(0.55, Y0 + 2.7, 0.5)); }
    const tp = C(cue, 'piston', 1.6);
    const close = easeIO(prog(lt, tp, tp + 0.6));
    return { pos: lerpV(V(0, Y0 + 2.6, 9.4), V(0.4, Y0 + 2.6, 5.4), close), tgt: lerpV(V(0, Y0 + 2.3, 0), V(0.1, Y0 + 2.4, 0), close), fov: 38 };
  },
  regresa(lt, d, cue) {
    base(lt); const ts = C(cue, 'suelta', 0.5);
    const up = easeOut(prog(lt, ts, ts + 0.4));
    modern({ ch: lerp(0.95, 0.05, easeIO(prog(lt, ts + 0.2, ts + 1.4))), press: 1 - up });
    show(downArrow); pointArrow(downArrow, V(0.55, Y0 + 2.6, 0.5), V(0.55, Y0 + 1.7, 0.5)); downArrow.visible = lt > ts + 0.2;
    return camPush(lt, d, V(0.6, Y0 + 2.5, 5.0), V(0.4, Y0 + 2.3, 4.3), V(0, Y0 + 2.3, 0), V(0, Y0 + 2.2, 0));
  },
  valvula(lt, d, cue) {
    const tp = C(cue, 'puerta', 1.6), tt = C(cue, 't', d - 1);
    if (lt >= tp - 0.15 && lt < tt - 0.1) {   // analogía: puerta de un solo sentido
      show(door); const q = lt - tp; const half = (tt - tp) / 2;
      if (q < half) { const p = prog(q, 0, half * 0.8); hinge.rotation.y = -1.3 * Math.sin(Math.min(1, p * 1.6) * Math.PI / 2) * (1 - easeIO(prog(q, half * 0.8, half))); show(doorArrowG); pointArrow(doorArrowG, V(0, 1.2, 3 - p * 4.5), V(0, 1.2, -5)); }
      else { const p = prog(q, half, half * 2); const hit = Math.min(1, p * 2.5); show(doorArrowR); pointArrow(doorArrowR, V(0, 1.2, -3 + hit * 2.7), V(0, 1.2, 5)); hinge.rotation.y = p > 0.4 ? Math.sin((p - 0.4) * 40) * 0.03 * (1 - p) : 0; }
      return { pos: V(3.6, 2.2, 4.2), tgt: V(0, 1.3, 0), fov: 40 };
    }
    base(lt); modern({ ch: 0.5 }); dropIn(ball, lt, C(cue, 'bolita', 0.5), 1.4, 0.5);
    const sh = lt > tt ? Math.sin((lt - tt) * 30) * 0.02 * Math.max(0, 1 - (lt - tt)) : 0; ball.position.x += sh;
    return camPush(lt, d, V(0.3, Y0 + 2.0, 3.6), V(0.2, Y0 + 1.95, 3.0), V(0, Y0 + 1.9, 0), V(0, Y0 + 1.85, 0), 38);
  },
  resorte(lt, d, cue) {
    base(lt); const ts = C(cue, 't', 1.2);
    let press = 0; if (lt > ts) { const ph = ((lt - ts) % 0.8) / 0.8; press = Math.sin(ph * Math.PI) ** 2; }
    modern({ ball: 1, ch: 0.6, press, spring: lt > ts - 0.1 });
    if (lt > ts - 0.1) popIn(resorte, lt, ts - 0.1, 0.4), resorte.scale.y *= 1 - press * 0.55;
    const tsu = C(cue, 'sube', 0.6);
    return camPush(lt, d, V(0.9, Y0 + 2.7, 4.6), V(0.6, Y0 + 2.4, 3.6), V(0, Y0 + 2.4, 0), V(0, Y0 + 2.2, 0));
  },
  abajo(lt, d, cue) {
    base(lt); liquid.scale.y = 0.55; modern({ ball: 1, spring: 1, ch: 0.05 });
    const p = easeOut(prog(lt, 0.2, 0.8));
    show(downArrow, upArrow);
    pointArrow(downArrow, V(-0.65, Y0 + 1.25, 0.6), V(-0.65, Y0 + 0.75, 0.6)); downArrow.scale.setScalar(p * 0.8);
    pointArrow(upArrow, V(-0.65, Y0 + 1.15, 0.6), V(-0.65, Y0 + 1.65, 0.6)); upArrow.scale.setScalar(p * 0.8);
    return camPush(lt, d, V(0, Y0 + 2.0, 6.2), V(0, Y0 + 1.8, 8.2), V(0, Y0 + 1.6, 0), V(0, Y0 + 1.6, 0));
  },
  tubo(lt, d, cue) {
    base(lt); liquid.scale.y = 0.55; modern({ ball: 1, spring: 1, ch: 0.3 });
    slideIn(dip, lt, C(cue, 't', 0.6), V(0, 1.8, 0), 0.6);
    if (lt > C(cue, 'fondo', 3)) wobble(dip, lt, C(cue, 'fondo', 3), 0.1);
    const tc = C(cue, 'chueco', 2);
    const close = easeIO(prog(lt, tc - 0.2, tc + 0.5));
    return { pos: lerpV(V(0, Y0 + 2.0, 8.2), V(1.1, Y0 + 0.8, 3.6), close), tgt: lerpV(V(0, Y0 + 1.6, 0), V(0.3, Y0 + 0.6, 0), close), fov: 38 };
  },
  boquilla(lt, d, cue) {
    const tr = C(cue, 'remolino', 1.5), tg = C(cue, 'gotas', 3);
    if (lt > tr - 0.3 && lt < tg - 0.1) {
      show(swirlDisk); swirlDisk.position.set(0, 2, 0); swirlDisk.rotation.z = -(lt - tr) * 5;
      emit(swirlDrops, lt, { t0: tr - 0.3, origin: V(0, 2, 0.2), dir: V(0, 0, 1), speed: 0.2, spread: 0.1, life: 1, seed: 9, box: V(1.4, 1.4, 0) });
      return { pos: V(0, 2, 4.2), tgt: V(0, 2, 0), fov: 38 };
    }
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.9 });
    let press = 0; if (lt > tg) { const ph = ((lt - tg) % 0.7) / 0.7; press = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    stemG.position.y -= press * 0.35;
    mistAt(lt, tg, 99, 10);
    return camPush(lt, d, V(1.6, TOP + 0.3, 4.0), V(2.2, TOP + 0.2, 3.2), V(0.4, TOP - 0.1, 0), V(0.8, TOP, 0));
  },
  afloja(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.6 }); show(thread);
    const ta = C(cue, 't', 0.6); const lo = easeOut(prog(lt, ta, ta + 0.8));
    pump.rotation.y = lo * 1.6 + Math.sin(lt * 18) * 0.04 * lo; pump.position.y = lo * 0.22; thread.rotation.y = pump.rotation.y; thread.position.y = Y0 + 2.72 + lo * 0.22;
    emit(drips, lt, { t0: C(cue, 'gotea', 1.5), origin: V(0.4, Y0 + 2.66, 0.4), dir: V(0, -1, 0), speed: 0.4, spread: 0.05, life: 1.0, grav: 2.5, seed: 11 });
    return camPush(lt, d, V(1.4, Y0 + 3.2, 4.2), V(1.0, Y0 + 3.0, 3.4), V(0, Y0 + 2.6, 0), V(0, Y0 + 2.6, 0));
  },
  engargolado(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ch: 0.6 });
    const tm = C(cue, 'maquina', 0.4), tp = C(cue, 't', 1.4);
    slideIn(pressTop, lt, tm, V(0, 3, 0), 0.5); rods.forEach(r => slideIn(r, lt, tm, V(0, 3, 0), 0.5));
    show(jawL, jawR); const c = easeIn(prog(lt, tp - 0.35, tp));
    jawL.position.x = lerp(-2.6, -0.92, c); jawR.position.x = lerp(2.6, 0.92, c);
    jawL.visible = jawR.visible = lt > tm;
    if (lt > tp - 0.1) { show(ferrule); ferrule.scale.set(1 - 0.12 * c, 1, 1 - 0.12 * c); }
    if (lt > tp) { const k = prog(lt, tp, tp + 0.35); clacLines.forEach((l, i) => { show(l); const a = i * Math.PI / 2 + Math.PI / 4; l.position.set(Math.cos(a) * (1.4 + k * 0.6), Y0 + 2.86 + Math.sin(a) * (0.5 + k * 0.4), 0.6); l.rotation.z = a; l.scale.setScalar(1 - k); }); }
    if (lt > tp + 0.5) { jawL.position.x = lerp(-0.92, -2.6, easeOut(prog(lt, tp + 0.5, tp + 0.9))); jawR.position.x = -jawL.position.x; }
    return camPush(lt, d, V(0, Y0 + 3.4, 6.2), V(0, Y0 + 3.1, 5.0), V(0, Y0 + 2.9, 0), V(0, Y0 + 2.8, 0));
  },
  final(lt, d, cue) {
    base(lt); modern({ ball: 1, spring: 1, dip: 1, ferrule: 1, ch: 0.9 });
    const tt = C(cue, 'todo', 0.4);
    let press = 0; if (lt > tt) { const ph = ((lt - tt) % 0.8) / 0.8; press = ph < 0.25 ? easeOut(ph / 0.25) : 1 - easeIO((ph - 0.25) / 0.5); }
    stemG.position.y -= press * 0.35; resorte.scale.y = 1 - press * 0.55;
    mistAt(lt, tt, 99, 12);
    const tm = C(cue, 't', 2); if (lt > tm) { popIn(timer, lt, tm); timer.userData.set(prog(lt, tm, tm + 0.9) * 1); }
    bottle.rotation.y = pump.rotation.y = Math.sin(lt * 0.5) * 0.15;
    return camOrbit(lt, d, V(0.3, Y0 + 2.5, 0), 9.6, 0.35, -0.2, 0.6, 40);
  },
};
