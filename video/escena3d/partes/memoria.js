// ================================================================== ¿POR QUÉ UN OLOR TE REGRESA A TU INFANCIA?
Object.assign(PALG, { m1: [0xffd23a, 0xff8a3a], m2: [0xff9ad0, 0xe0508a], m3: [0x7ad0ff, 0x3a8ae0], m4: [0xffb06a, 0xc0603a], m5: [0x9ae08a, 0x3aa05a], m6: [0xc89aff, 0x7a4ad8], m7: [0xffe0a0, 0xe0a050] });
const brainB = brainG();
const memB = bottleG(0xffb0d0, 'PARFUM');
const memPuffs = puffSet(10, 0xff9ad0, 0.1);
const kitchenT = add(mesh(new RoundedBoxGeometry(2.2, 0.12, 1.1, 3, 0.04), 0xc08a5a, 0, 0.75, 0));
const kitchenLegs = [-0.9, 0.9].map(x => add(mesh(new THREE.BoxGeometry(0.1, 0.75, 0.1), 0x8a5a34, 0, 0.37, 0)));
const street = buildingG(0xb0b8d0, null), street2 = buildingG(0xe0a080, null);
const recSign = plaqueG(['RECEPCIÓN', '→'], '#ffffff', '#111111', 1.3, 0.75);
const queue = [0x3a8ae0, 0xffd23a, 0x9ae08a].map(c => add(mesh(new RoundedBoxGeometry(0.35, 0.5, 0.35, 3, 0.1), c)));
const queueLbl = [['VISTA', ''], ['OÍDO', ''], ['TACTO', '']].map(l => plaqueG(l, '#ffffff', '#111111', 0.55, 0.32));
const thought = cloudG(0xffffff);
const tag1913 = cartel(['PARÍS', '1913'], 1.2, 0.7);
const book = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.0, 0.18, 0.75), 0x7a3a8a, 0, 0.09, 0)); g.add(mesh(new THREE.BoxGeometry(0.95, 0.14, 0.7), 0xfff8e8, 0.03, 0.09, 0)); return g; })());
const photos = [0xffd23a, 0x7ad0ff, 0xff9ad0].map((c, i) => add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(0.8, 0.95, 0.04), 0xffffff)); g.add(mesh(new THREE.BoxGeometry(0.66, 0.66, 0.05), c, 0, 0.08, 0)); g.add(mesh(new THREE.SphereGeometry(0.13, 12, 8), 0x4f8dff, 0, 0.05, 0.04)); return g; })()));
const ten = bigT('< 10', 0xffc83a, 0.55);
const cake = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 24), 0xff9ad0, 0, 0.2, 0)); g.add(mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.08, 24), 0xffffff, 0, 0.42, 0));
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), 0x7ad0ff, Math.cos(a) * 0.3, 0.57, Math.sin(a) * 0.3)); g.add(mesh(new THREE.SphereGeometry(0.04, 8, 6), 0xffa020, Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.3, { emissive: 0xff8000, emissiveIntensity: 0.6 })); } return g; })());
const tagEmo = cartel(['SE VENDEN', 'EMOCIONES'], 1.4, 0.8);
const memIsland = island4;
function pulse(o, T, s, k = 0.12) { o.scale.setScalar(s * (1 + k * Math.sin(T * 8))); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.calle ?? d * 0.1, ta = cue.abuela ?? d * 0.4, tp = cue.porque ?? d * 0.8;
    ped(DUO2);
    if (t < ta - 0.2) {
      street.visible = street2.visible = true; street.scale.setScalar(0.7); street2.scale.setScalar(0.6); A(street, -1.3, 0, -1.2); A(street2, 1.3, 0, -1.4);
      bud(you, -0.2, 0.4, 0.55, T, { look: [0.6, 0.3], rotY: 0.3, mood: t > tc ? 'o' : 'smile', mouthOpen: 0.5, eye: t > tc ? 1.25 : 1 });
      you.userData.nose.visible = t > tc;
      setPuffs(memPuffs, T, DUO2.clone().add(V(0.9, 0.6, 0.4)), 0.6, 1.0, 0.4); memPuffs.forEach(p => { p.position.x -= (p.position.y - 0.6) * 0.6; });
      return shot('m1', 7.2, 1.3);
    }
    kitchenT.visible = true; A(kitchenT, 0, 0.75, -0.2); kitchenLegs.forEach((l, i) => { l.visible = true; A(l, i ? 0.9 : -0.9, 0.37, -0.2); });
    P(cup4, t, ta - 0.2, 0.55); A(cup4, 0.5, 0.82, -0.1); P(cookie4, t, ta, 0.6); A(cookie4, -0.1, 0.86, 0); cookie4.rotation.y = 0.6;
    bud(pal, -0.75, -0.5, 0.5, T, { look: [0.5, 0.2], rotY: 0.4, mood: 'smile' }); setHearts(t, DUO2.clone().add(V(-0.75, 1.0, -0.3)), ta, 2, 0.3);
    if (t > tp) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tp, tp + 0.4))) * 0.4); A(qMark, 0.7, 1.8, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('m7', 7.0, 1.2);
  },
  cerebro(t, d, cue, T) {
    const tr = cue.recepcion ?? d * 0.4, tf = cue.fila ?? d * 0.7, tz = cue.zonas ?? d * 0.9;
    ped(DUO2);
    P(brain4, t, 0.1, 0.7); A(brain4, 0.55, 1.5, 0); brain4.rotation.y = -0.3 + 0.15 * Math.sin(T);
    if (t > tr - 0.3) {
      P(recSign, t, tr - 0.3, 0.8); A(recSign, -0.8, 1.6, 0.0);
      queue.forEach((q, i) => { P(q, t, tr - 0.2 + i * 0.1, 1); A(q, -1.1 + i * 0.4, 0.43, 0.6); q.position.y += 0.03 * Math.abs(Math.sin(T * 5 + i)); });
      queueLbl.forEach((l, i) => { P(l, t, tr + i * 0.1, 0.8); A(l, -1.1 + i * 0.4, 0.95, 0.75); l.scale.multiplyScalar(0.8); });
    }
    if (t > tf - 0.4) { const k = prog(t, tf - 0.4, tf + 0.6); memPuffs.forEach((p, i) => { p.visible = true; const kk = clamp(k * 1.4 - i * 0.05); const x = lerp(-1.4, 0.4, kk), y = 0.6 + Math.sin(kk * Math.PI) * 1.4 + kk * 0.8;
      p.position.copy(DUO2).add(V(x, y, 0.5 + (i % 3) * 0.1)); p.scale.setScalar(0.9); }); }
    if (t > tz - 0.2) { pulse(brain4.userData.z1, T, 1, 0.3); pulse(brain4.userData.z2, T, 1, 0.3); }
    return shot('m2', 7.4, 1.3);
  },
  zonas(t, d, cue, T) {
    const th = cue.hipocampo ?? d * 0.45, ts = cue.sentir ?? d * 0.85;
    brain4.userData.z1.scale.setScalar(1); brain4.userData.z2.scale.setScalar(1);
    if (t < th - 0.12) {
      ped(DUO2); ped(DUO3, true);
      brain4.visible = true; brain4.scale.setScalar(0.6); A(brain4, 0, 1.0, 0); brain4.rotation.y = 0; pulse(brain4.userData.z1, T, 1.6, 0.25);
      setHearts(t, DUO2.clone().add(V(-0.9, 0.5, 0.4)), 0.3, 3, 0.4);
      brainB.visible = true; brainB.scale.setScalar(0.6); A(brainB, 0, 1.0, 0, DUO3); brainB.rotation.y = 0; pulse(brainB.userData.z2, T, 1.6, 0.25);
      photos.forEach((p, i) => { P(p, t, 0.5 + i * 0.15, 0.4); A(p, -1.0 + i * 1.0, 0.45, 0.6, DUO3); p.rotation.z = (i - 1) * 0.2; });
      return splitShot('m2', 'm3', 6.2, 1.0);
    }
    ped(DUO2);
    brain4.visible = true; brain4.scale.setScalar(0.85); A(brain4, 0, 1.4, 0); brain4.rotation.y = 0.2 * Math.sin(T);
    pulse(brain4.userData.z1, T, 1.4, 0.25); pulse(brain4.userData.z2, T, 1.4, 0.25);
    if (t > ts - 0.3) { bud(you, 0.95, 0.5, 0.42, T, { look: [-0.6, 0.4], rotY: -0.4, mood: 'smile', eye: 1.2 }); setHearts(t, DUO2.clone().add(V(0, 2.0, 0.3)), ts - 0.3, 6, 0.8); }
    return shot('m2', 7.4, 1.4);
  },
  proust(t, d, cue, T) {
    const tn = cue.nombre ?? d * 0.1, tp = cue.proust ?? d * 0.25, tg = cue.galleta ?? d * 0.6, tgo = cue.golpe ?? d * 0.88;
    ped(DUO2);
    if (t < tg - 0.4) { P(book, t, 0.1, 1.0); A(book, -0.4, 0.18, 0.2); book.rotation.y = 0.3; P(tag1913, t, tp - 0.2, 0.75); A(tag1913, 0.55, 1.6, 0.2);
      bud(pal, 0.7, -0.3, 0.45, T, { look: [-0.6, 0.0], rotY: -0.4, mood: 'smile' }); return shot('m4', 7.0, 1.1); }
    P(cup4, t, tg - 0.4, 0.9); A(cup4, 0.2, 0.18, 0);
    const k = easeIO(prog(t, tg - 0.2, tg + 0.8)); cookie4.visible = true; cookie4.scale.setScalar(0.9); A(cookie4, lerp(-0.9, 0.15, k), lerp(1.4, 0.85, k), 0.1); cookie4.rotation.z = lerp(0, -1.1, k);
    if (t > tgo - 0.3) { setConfetti(DUO2.clone().add(V(0, -4.2, 0)), t, tgo - 0.3); bud(you, -0.85, 0.5, 0.45, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'o', mouthOpen: 0.8, eye: 1.3 });
      P(thought, t, tgo - 0.2, 0.5); A(thought, -0.5, 2.0, 0.3); P(cake, t, tgo, 0.45); A(cake, -0.5, 1.8, 0.6); }
    return shot('m4', 6.8, 1.0);
  },
  infancia(t, d, cue, T) {
    const ta = cue.antiguos ?? d * 0.45, td = cue.diez ?? d * 0.85;
    ped(DUO2);
    photos.forEach((p, i) => { P(p, t, 0.15 + i * 0.2, 0.6); A(p, -0.9 + i * 0.9, 1.1 + (i % 2) * 0.15, -0.2); p.rotation.z = (i - 1) * 0.15; spin(p, T + i, 0.15); });
    if (t > ta - 0.3) { bud(you, -0.5, 0.6, 0.35, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile', eye: 1.2, hop: hopF(T, 4, 0.1) }); P(cake, t, ta - 0.2, 0.55); A(cake, 0.45, 0.18, 0.6); }
    if (t > td - 0.3) { P(ten, t, td - 0.3, 1.0); A(ten, 0.05, 2.0, 0.4); }
    return shot('m7', 7.4, 1.3);
  },
  perfume(t, d, cue, T) {
    const ts = cue.saber ?? d * 0.15, ta = cue.alguien ?? d * 0.35, tg = cue.guarda ?? d * 0.55, te = cue.emociones ?? d * 0.88;
    ped(DUO2);
    bud(you, -0.5, 0.3, 0.55, T, { look: [0.6, 0.3], rotY: 0.35, mood: 'smile', eye: 0.8, blink: 0.5, armR: 1.3 }); you.userData.nose.visible = true; youBottle.visible = true;
    setHearts(t, DUO2.clone().add(V(-0.5, 1.1, 0.4)), ts, 3, 0.3);
    if (t > ta - 0.3 && t < te - 0.3) { P(thought, t, ta - 0.3, 0.75); A(thought, 0.6, 2.0, -0.1); bud(pal, 0.6, 0.15, 0.3, T, { look: [-0.4, 0.2], mood: 'smile' }); pal.position.y += 1.65; }
    if (t > tg - 0.3 && t < te - 0.3) { P(memB, t, tg - 0.3, 0.32); A(memB, 0.85, 0.18, 0.5); spin(memB, T); }
    if (t > te - 0.3) { P(tagEmo, t, te - 0.3, 0.85); A(tagEmo, 0.55, 2.05, 0.2); setHearts(t, DUO2.clone().add(V(0.4, 0.6, 0.6)), te - 0.3, 6, 0.6); }
    return shot('m2', 7.2, 1.3);
  },
  truco(t, d, cue, T) {
    const tv = cue.viaje ?? d * 0.2, tr = cue.regresar ?? d * 0.55, tf = cue.foto ?? d * 0.85;
    ped(DUO2);
    if (t < tr - 0.3) { P(suitcase4, t, tv - 0.3, 0.8); A(suitcase4, -0.5, 0.18, 0.2); P(memB, t, tv, 0.3); A(memB, 0.55, 0.18, 0.4); spin(memB, T);
      bud(you, 0.0, -0.4, 0.5, T, { look: [0, 0.2], mood: 'smile', hop: hopF(T, 3, 0.08) }); return shot('m3', 7.2, 1.2); }
    P(memIsland, t, tr - 0.3, 0.75); A(memIsland, -0.3, 0.2, -0.2); bud(you, 0.65, 0.4, 0.45, T, { look: [-0.6, 0.4], rotY: -0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    if (t > tf - 0.4) { P(camera4, t, tf - 0.4, 0.7); A(camera4, 0.0, 1.7, 0.6); camera4.rotation.y = -0.2; const k = prog(t, tf, tf + 0.35); flash4.visible = k > 0 && k < 1; flash4.scale.setScalar(0.3 + k * 1.2); flash4.material.opacity = 0.8 * (1 - k); A(flash4, 0.0, 2.0, 1.0); }
    return shot('m3', 7.4, 1.3);
  },
  final(t, d, cue, T) {
    const ti = cue.infancia ?? d * 0.4, tc = cue.comentarios ?? d * 0.8;
    ped(DUO2);
    bud(you, -0.45, 0.3, 0.55, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'o', mouthOpen: 0.6 });
    P(cup4, t, 0.1, 0.5); A(cup4, 0.7, 0.18, 0.4); P(cookie4, t, 0.25, 0.5); A(cookie4, 0.7, 0.55, 0.4); cookie4.rotation.y = T;
    if (t > ti - 0.2) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, ti - 0.2, ti + 0.2))) * 0.45); A(qMark, -0.45, 2.0, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('m6', 7.0, 1.2);
  },
};
const _resetM = resetWorld;
resetWorld = function () { _resetM(); you.userData.nose.visible = false; brain4.userData.z1.scale.setScalar(1); brain4.userData.z2.scale.setScalar(1); };
