// ================================================================== LAS TIENDAS QUE HUELEN A PROPÓSITO
Object.assign(PALG, { t1: [0xff9ad0, 0xe0508a], t2: [0xffd23a, 0xff8a3a], t3: [0xc89aff, 0x7a4ad8], t4: [0x7ad0ff, 0x3a8ae0], t5: [0xffb06a, 0xc0603a], t6: [0x9ae08a, 0x3aa05a], t7: [0xd0d8e0, 0x8a96a6] });
const shopA = shopG(0xffc0d8, ['TIENDA', '']), shopRopa = shopG(0x9ad0ff, ['ROPA', '']);
const scentP = puffSet(12, 0xff9ad0, 0.1), scentP2 = puffSet(12, 0xc89aff, 0.12);
const hotel = buildingG(0xe8d8b0, ['HOTEL', '']);
const hotelB = bottleG(0xe8d8b0, 'HOTEL');
const desk = add(grp(mesh(new RoundedBoxGeometry(1.8, 0.8, 0.6, 3, 0.06), 0x8a5a34, 0, 0.4, 0), mesh(new THREE.BoxGeometry(1.9, 0.06, 0.7), 0xf2e0c0, 0, 0.82, 0)));
const bell = add(grp(mesh(new THREE.SphereGeometry(0.14, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0xffc83a, 0, 0.05, 0, { metalness: 0.7 }), mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 14), 0x2a2a2a)));
const notes = cartel(['♪ ♫ ♪', ''], 1.0, 0.55);
const logoTag = cartel(['OLOR =', 'MARCA'], 1.2, 0.7);
const crewB = bottleG(0x7ad0ff, 'CREW');
const hall = slabG(0xd8d0c8, 2.6, 1.6, 0.08);
const shirtR = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(0.7, 0.8, 0.12), 0xff3a5a, 0, 0.4, 0)); [-1, 1].forEach(s => { const a = mesh(new THREE.BoxGeometry(0.3, 0.2, 0.12), 0xff3a5a, s * 0.45, 0.7, 0); a.rotation.z = -s * 0.5; g.add(a); });
  g.add(mesh(new THREE.TorusGeometry(0.12, 0.02, 6, 12, Math.PI), 0x8a8a9a, 0, 0.88, 0)); return g; })());
const freshener = add((() => { const s = new THREE.Shape(); s.moveTo(0, 0.7); s.lineTo(0.3, 0.3); s.lineTo(0.15, 0.3); s.lineTo(0.35, 0); s.lineTo(0.05, 0); s.lineTo(0.05, -0.15); s.lineTo(-0.05, -0.15); s.lineTo(-0.05, 0); s.lineTo(-0.35, 0); s.lineTo(-0.15, 0.3); s.lineTo(-0.3, 0.3); s.lineTo(0, 0.7);
  return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), M4(0x3ac05a)); })());
const tagAgencia = cartel(['OLOR A', 'AGENCIA'], 1.2, 0.7);
const butterP = puffSet(10, 0xfff2c0, 0.1);
const SCENES = {
  gancho(t, d, cue, T) {
    const ti = cue.igual ?? d * 0.4, tc = cue.casualidad ?? d * 0.8;
    ped(DUO2);
    shopA.visible = true; shopA.scale.setScalar(0.75); A(shopA, 0, 0.18, -0.4);
    bud(you, 0.75, 0.6, 0.42, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'smile', eye: 0.8, blink: 0.6 }); you.userData.nose.visible = true;
    setPuffs(scentP, T, DUO2.clone().add(V(0, 0.4, 0.2)), 0.4, 1.0, 0.6, t > ti - 0.3 ? 12 : 6);
    if (t > tc - 0.2) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tc - 0.2, tc + 0.2))) * 0.35); A(qMark, 0.75, 1.55, 0.6); }
    return shot('t1', 7.4, 1.2);
  },
  marketing(t, d, cue, T) {
    const ta = cue.aire ?? d * 0.3, tr = cue.relaciones ?? d * 0.6, tc = cue.cancion ?? d * 0.85;
    ped(DUO2);
    if (t < tr - 0.3) {
      P(vent4, t, 0.1, 1.0); A(vent4, 0, 1.8, -0.2);
      if (t > ta - 0.4) setPuffs(scentP, T, DUO2.clone().add(V(0, 0.4, 0)), 0.5, 1.4, 0.8); scentP.forEach(p => { p.position.y = DUO2.y + 1.75 - (p.position.y - DUO2.y - 0.4); });
      bud(you, 0, 0.5, 0.45, T, { look: [0, 0.8], mood: 'smile', eye: 0.8, blink: 0.6 }); you.userData.nose.visible = true;
      return shot('t2', 7.4, 1.4);
    }
    P(logoTag, t, tr - 0.3, 0.85); A(logoTag, -0.45, 1.5, 0.2); P(hotelB, t, tr - 0.2, 0.35); A(hotelB, 0.6, 0.18, 0.3); spin(hotelB, T);
    if (t > tc - 0.3) { P(notes, t, tc - 0.3, 0.75); A(notes, 0.6, 1.9 + 0.08 * Math.sin(T * 4), 0.3); }
    return shot('t2', 7.2, 1.3);
  },
  hotel(t, d, cue, T) {
    const tf = cue.firma ?? d * 0.35, tb = cue.botella ?? d * 0.8;
    ped(DUO2);
    if (t < tb - 0.4) { P(hotel, t, 0.05, 0.6); A(hotel, -0.8, 0.18, -0.5); P(desk, t, 0.15, 0.7); A(desk, 0.3, 0.18, 0.1); P(bell, t, 0.3, 0.7); A(bell, 0.6, 0.78, 0.2);
      if (t > tf - 0.3) setPuffs(scentP2, T, DUO2.clone().add(V(0.2, 0.8, 0.1)), 0.35, 1.0, 0.6, 8); return shot('t3', 7.2, 1.2); }
    P(hotelB, t, tb - 0.4, 0.45); A(hotelB, 0.3, 0.18, 0.2); spin(hotelB, T);
    bud(you, -0.6, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    return shot('t3', 7.0, 1.1);
  },
  avion(t, d, cue, T) {
    const ta = cue.aerolinea ?? d * 0.2, tt = cue.tripulacion ?? d * 0.55, ti = cue.instante ?? d * 0.85;
    ped(DUO2);
    if (t < tt - 0.4) { P(plane4, t, ta - 0.4, 0.75); A(plane4, 0, 1.5 + 0.08 * Math.sin(T * 2), 0); plane4.rotation.y = -0.4; plane4.rotation.z = 0.05 * Math.sin(T * 1.5);
      P(towel4, t, ta + 0.4, 0.8); A(towel4, 0, 0.18, 0.5); setPuffs(scentP2, T, DUO2.clone().add(V(0, 0.4, 0.5)), 0.5, 0.8, 0.3, 6); return shot('t4', 7.2, 1.3); }
    bud(pal, 0.55, 0.0, 0.5, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 1.2 }); P(crewB, t, tt - 0.3, 0.3); A(crewB, 0.95, 0.18, 0.4);
    bud(you, -0.6, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: t > ti - 0.3 ? 'o' : 'smile', mouthOpen: 0.6, eye: t > ti - 0.3 ? 1.3 : 1 }); you.userData.nose.visible = true;
    if (t > ti - 0.3) { check.visible = true; check.scale.setScalar(0.3); A(check, -0.6, 1.5, 0.5); }
    setPuffs(scentP2, T, DUO2.clone().add(V(0.4, 0.7, 0.2)), 0.4, 0.6, 0.3, 6); scentP2.forEach(p => p.position.x -= (p.position.y - DUO2.y - 0.7) * 1.3);
    return shot('t4', 7.2, 1.2);
  },
  ropa(t, d, cue, T) {
    const tr = cue.ropa ?? d * 0.3, tp = cue.pasillo ?? d * 0.75;
    ped(DUO2);
    if (t < tp - 0.4) { shopRopa.visible = true; shopRopa.scale.setScalar(0.75); A(shopRopa, 0, 0.18, -0.4); P(shirtR, t, 0.2, 0.6); A(shirtR, -0.5, 0.25, 0.5);
      if (t > tr - 0.3) setPuffs(scentP, T, DUO2.clone().add(V(0, 0.3, 0.2)), 0.6, 1.5, 0.9); return shot('t5', 7.4, 1.2); }
    hall.visible = true; A(hall, 0, 0.18, 0); shopRopa.visible = true; shopRopa.scale.setScalar(0.5); A(shopRopa, -0.9, 0.18, -0.6);
    setStink(t, DUO2.clone().add(V(-0.3, 0.5, -0.1)), tp - 0.4, 0.75); stink.children.forEach(m => m.material.color.setHex(0xff9ad0));
    bud(you, 0.8, 0.6, 0.42, T, { look: [-0.7, 0.2], rotY: -0.5, mood: 'o', mouthOpen: 0.8, eye: 1.3, shake: T });
    return shot('t5', 7.4, 1.1);
  },
  parque(t, d, cue, T) {
    const tp = cue.palomitas ?? d * 0.25, th = cue.hambre ?? d * 0.45, tc = cue.carro ?? d * 0.65, ta = cue.agencia ?? d * 0.9;
    ped(DUO2);
    if (t < tc - 0.4) { P(popcorn4, t, tp - 0.3, 0.8); A(popcorn4, 0.55, 0.18, 0); setPuffs(butterP, T, DUO2.clone().add(V(0.55, 1.1, 0)), 0.5, 0.9, 0.4);
      if (t > th - 0.3) { bud(you, -0.6, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.9, eye: 1.3 }); you.userData.nose.visible = true; }
      return shot('t6', 7.0, 1.1); }
    P(car4, t, tc - 0.4, 0.8); A(car4, -0.1, 0.18, 0); car4.rotation.y = -0.3;
    P(freshener, t, tc, 0.6); A(freshener, 0.15, 1.25 + 0.03 * Math.sin(T * 3), 0.4); freshener.rotation.z = 0.2 * Math.sin(T * 2);
    if (t > ta - 0.4) { P(tagAgencia, t, ta - 0.4, 0.7); A(tagAgencia, 0.6, 2.0, 0.2); }
    return shot('t6', 7.0, 1.1);
  },
  funciona(t, d, cue, T) {
    const tt = cue.tiempo ?? d * 0.25, tdf = cue.diferencia ?? d * 0.6, ta = cue.acuerdo ?? d * 0.85;
    if (t >= tt && t < ta - 0.12) {
      ped(DUO2); ped(DUO3, true);
      bud(you, -0.4, 0.2, 0.42, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.8, blink: 0.6 }); setPuffs(scentP, T, DUO2.clone().add(V(0.3, 0.3, 0)), 0.4, 0.6, 0.3, 6);
      clock.visible = true; clock.scale.setScalar(0.28); A(clock, 0.7, 0.6, 0.2); clock.userData.hand.rotation.z = -T * 3;
      if (t > tdf - 0.3) { bud(pal, 0, 0.2, 0.42, T, { look: [0, 0.2], mood: 'frown', brow: 0.5 }, DUO3); }
      return splitShot('t6', 't7', 7.0, 0.8);
    }
    ped(DUO2);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: t < tt ? 'o' : 'frown', mouthOpen: 0.5, brow: t < tt ? 0 : 0.5 });
    qMark.visible = true; qMark.scale.setScalar(0.4); A(qMark, 0.55, 1.5, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3);
    return shot('t7', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    const tt = cue.tienda ?? d * 0.5, tc = cue.cual ?? d * 0.85;
    ped(DUO2);
    P(thoughtT, t, tt - 0.3, 0.75); A(thoughtT, 0.45, 2.0, -0.2); if (t > tt - 0.2) { shopA.visible = true; shopA.scale.setScalar(0.28); A(shopA, 0.45, 1.75, 0.15); }
    bud(you, -0.45, 0.3, 0.55, T, { look: [0.6, 0.5], rotY: 0.3, mood: 'smile', eye: 0.8, blink: 0.6 }); you.userData.nose.visible = true;
    if (t > tc - 0.1) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tc - 0.1, tc + 0.3))) * 0.4); A(qMark, -0.45, 2.0, 0.4); }
    return shot('t2', 7.0, 1.2);
  },
};
const thoughtT = cloudG(0xffffff);
const _resetT = resetWorld;
resetWorld = function () { _resetT(); you.userData.nose.visible = false; stink.children.forEach((m, i) => m.material.color.setHex(i % 2 ? 0x9ad04a : 0x7bbf3a)); };
