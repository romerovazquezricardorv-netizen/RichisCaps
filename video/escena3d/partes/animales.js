// ================================================================== LOS ANIMALES CON MEJOR OLFATO
Object.assign(PALG, { a1: [0xffd23a, 0xff8a3a], a2: [0xd0d8e0, 0x8a96a6], a3: [0xd8a878, 0x8a5a34], a4: [0xc89aff, 0x7a4ad8], a5: [0x7ad0ff, 0x2a6ac0], a6: [0xe0f4ff, 0x7ab0e0], a7: [0x9ae08a, 0x3aa05a], a8: [0xff9ad0, 0xe0508a] });
const med = [0xffc83a, 0xd0d8e0, 0xd89a5a].map(c => medalG(c));
const buckets = [0.6, 0.35].map(s => add(grp(mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.4, 16), 0x7ad0ff, 0, 0.2, 0), ...Array.from({ length: Math.round(s * 10) }, (_, i) => mesh(new THREE.SphereGeometry(0.07, 8, 6), 0xff8a3a, Math.cos(i * 2.1) * 0.12, 0.42 + (i % 3) * 0.05, Math.sin(i * 2.1) * 0.12)))));
const tracks = Array.from({ length: 8 }, () => add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10), 0x6a4a2a)));
const femMoth = mothG();
const water5 = add(mesh(new RoundedBoxGeometry(2.6, 0.25, 1.4, 3, 0.06), 0x3a8ae0, 0, 0.12, 0, { roughness: 0.1 }));
const dropS = add(mesh(new THREE.SphereGeometry(0.08, 10, 8), 0xe02a4a));
const tagKm = cartel(['+1 KM', ''], 0.8, 0.45);
const dirt = slabG(0xa8784a, 2.4, 1.4, 0.15);
const brainH = brainG();
const ANP = puffSet(8, 0xffc0d8, 0.08);
function podiumShow(t, T, t0) { P(podium5, t, t0, 0.9); A(podium5, 0, 0.18, -0.2); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tn = cue.nogana ?? d * 0.7;
    ped(DUO2); podiumShow(t, T, 0.05);
    dog4.visible = true; dog4.scale.setScalar(0.55); A(dog4, t < tn - 0.2 ? 0 : 0.75, t < tn - 0.2 ? 0.72 : 0.43, -0.2); dog4.rotation.y = -0.4; dog4.userData.tail.rotation.x = 0.5 * Math.sin(T * 12);
    if (t < tn - 0.2) { med[0].visible = true; med[0].scale.setScalar(0.8); A(med[0], 0.1, 1.55, 0.3); }
    else { xMark.visible = true; xMark.scale.setScalar(0.28); A(xMark, 0, 1.6, 0.3); qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.15, 0.1); }
    return shot('a1', 7.2, 1.1);
  },
  elefante(t, d, cue, T) {
    const td = cue.dosmil ?? d * 0.2, tdo = cue.doble ?? d * 0.4, tc = cue.cinco ?? d * 0.6, tcu = cue.cubeta ?? d * 0.8;
    const ele = (c, s, x) => { elephant5.visible = true; elephant5.scale.setScalar(s); A(elephant5, x, 0.18, 0, c); elephant5.rotation.y = -0.3; elephant5.userData.trunk.rotation.z = 0.2 * Math.sin(T * 2); };
    if (t < tdo) { ped(DUO2); podiumShow(t, T, 0); ele(DUO2, 0.45, -0.2); elephant5.position.y += 0.42; P(med[0], t, 0.2, 0.8); A(med[0], 0.0, 1.75, 0.4); return shot('a2', 7.4, 1.2); }
    ped(DUO2); ped(DUO3, true);
    if (t > tcu - 0.3) { ele(DUO2, 0.5, -0.5); buckets.forEach((b, i) => { P(b, t, tcu - 0.3 + i * 0.1, 0.9); A(b, 0.4 + i * 0.6, 0.18, 0.4); }); elephant5.userData.trunk.rotation.z = -0.4 + 0.2 * Math.sin(T * 3); }
    else ele(DUO2, 0.5, -0.2);
    dog4.visible = true; dog4.scale.setScalar(0.6); A(dog4, -0.2, 0.18, 0, DUO3); dog4.rotation.y = -0.4; dog4.userData.tail.rotation.x = 0.4 * Math.sin(T * 10);
    if (t > tc - 0.3) { bud(you, 0.9, 0.3, 0.32, T, { look: [-0.6, 0.2], rotY: -0.5, mood: 'o', mouthOpen: 0.5 }, DUO3); }
    return splitShot('a2', 'a3', 7.8, 0.8);
  },
  perro(t, d, cue, T) {
    const tc = cue.celulas ?? d * 0.25, tdi = cue.dias ?? d * 0.55, te = cue.enfermedades ?? d * 0.85;
    ped(DUO2);
    dog4.visible = true; dog4.scale.setScalar(0.7); dog4.userData.tail.rotation.x = 0.5 * Math.sin(T * 12);
    if (t < tdi - 0.3) { A(dog4, -0.2, 0.18, 0.2); dog4.rotation.y = -0.3; you.visible = false;
      if (t > tc - 0.3) { P(tagCel, t, tc - 0.3, 0.75); A(tagCel, 0.55, 1.75, 0.2); } return shot('a3', 7.0, 1.1); }
    const k = (T * 0.25) % 1; A(dog4, lerp(-1.0, 0.8, k), 0.18, 0.2); dog4.rotation.y = 0; dog4.userData.head.rotation.z = -0.4;
    tracks.forEach((tr, i) => { tr.visible = true; A(tr, -1.1 + i * 0.3, 0.2, 0.35 + (i % 2) * 0.15); });
    if (t > te - 0.3) { P(flaskG_a, t, te - 0.3, 0.7); A(flaskG_a, 0.9, 0.18, -0.4); }
    return shot('a3', 7.2, 1.0);
  },
  polilla(t, d, cue, T) {
    const ta = cue.antenas ?? d * 0.35, tl = cue.lejos ?? d * 0.6;
    ped(DUO2);
    moth5.visible = true; moth5.scale.setScalar(0.9); A(moth5, -0.5, 1.2 + 0.1 * Math.sin(T * 3), 0.2); moth5.rotation.y = 0.6; moth5.userData.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * 0.5 * Math.sin(T * 18));
    if (t > tl - 0.3) { P(femMoth, t, tl - 0.3, 0.45); A(femMoth, 1.0, 1.9, -1.2); femMoth.rotation.y = -0.6; setHearts(t, DUO2.clone().add(V(0.4, 1.3, -0.4)), tl - 0.3, 4, 0.4); }
    if (t > ta - 0.3) setPuffs(ANP, T, DUO2.clone().add(V(1.0, 1.5, -1.2)), 0.4, 0.6, 0.2, 6), ANP.forEach(p => { const a = (p.position.y - DUO2.y - 1.5) / 0.6; p.position.x -= a * 1.2; });
    return shot('a4', 7.2, 1.3);
  },
  tiburon(t, d, cue, T) {
    const ts = cue.sangre ?? d * 0.35, tg = cue.gota ?? d * 0.6, te = cue.exagerado ?? d * 0.85;
    ped(DUO2);
    water5.visible = true; A(water5, 0, 0.18, 0);
    shark5.visible = true; shark5.scale.setScalar(0.55); A(shark5, -0.3 + 0.3 * Math.sin(T * 0.8), 0.55, 0); shark5.rotation.y = 0.3 * Math.cos(T * 0.8);
    if (t > ts - 0.3) { dropS.visible = true; A(dropS, 0.8, 0.5, 0.3); }
    if (t > te - 0.3) { xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.5, 1.6, 0.4); }
    return shot('a5', 7.2, 1.1);
  },
  oso(t, d, cue, T) {
    const tf = cue.foca ?? d * 0.4, tk = cue.kilometro ?? d * 0.75;
    ped(DUO2);
    ice5.visible = true; A(ice5, 0, 0.18, 0); bear5.visible = true; bear5.scale.setScalar(0.75); A(bear5, -0.5, 0.35, 0); bear5.rotation.y = -0.2;
    if (t > tf - 0.3) { P(seal5, t, tf - 0.3, 1.0); A(seal5, 1.0, 0.35, -0.3); setPuffs(ANP, T, DUO2.clone().add(V(1.0, 0.5, -0.3)), 0.3, 0.5, 0.1, 6); ANP.forEach(p => { const a = (p.position.y - DUO2.y - 0.5) / 0.5; p.position.x -= a * 0.8; }); }
    if (t > tk - 0.3) { P(tagKm, t, tk - 0.3, 0.9); A(tagKm, 0.3, 1.8, 0.3); }
    return shot('a6', 7.2, 1.1);
  },
  rata(t, d, cue, T) {
    const tr = cue.ratas ?? d * 0.3, tm = cue.minas ?? d * 0.65;
    ped(DUO2);
    dirt.visible = true; A(dirt, 0, 0.18, 0);
    if (true) { const k = clamp((t - tr) / 3); rat5.visible = true; rat5.scale.setScalar(0.6); A(rat5, lerp(-1.0, 0.1, k), 0.33, 0.2); }
    if (t > tm - 0.3) { P(mine5, t, tm - 0.3, 1.0); A(mine5, 0.75, 0.33, 0.2); check.visible = true; check.scale.setScalar(0.3); A(check, 0.75, 1.1, 0.4); setConfetti(DUO2.clone().add(V(0, -4.4, 0)), t, tm); }
    return shot('a7', 7.0, 1.0);
  },
  humano(t, d, cue, T) {
    const tm = cue.menos ?? d * 0.25, tn = cue.nombre ?? d * 0.55, ti = cue.invento ?? d * 0.85;
    ped(DUO2);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.5, 0.4], rotY: 0.3, mood: 'smile' }); you.userData.nose.visible = true;
    if (t > tn - 0.3) { P(brainH, t, tn - 0.3, 0.45); A(brainH, 0.55, 1.6, 0); brainH.rotation.y = 0.3 * Math.sin(T); }
    if (t > ti - 0.3) { P(bigBottleA, t, ti - 0.3, 0.3); A(bigBottleA, 0.65, 0.18, 0.4); spin(bigBottleA, T); }
    return shot('a8', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2); podiumShow(t, T, 0.05);
    elephant5.visible = true; elephant5.scale.setScalar(0.32); A(elephant5, -0.1, 0.78, -0.2); elephant5.rotation.y = -0.3;
    dog4.visible = true; dog4.scale.setScalar(0.4); A(dog4, -0.75, 0.58, -0.2); dog4.rotation.y = -0.4;
    rat5.visible = true; rat5.scale.setScalar(0.5); A(rat5, 0.75, 0.46, -0.2);
    const ts = cue.sorprendio ?? d * 0.6; if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.9, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('a1', 7.2, 1.1);
  },
};
const tagCel = cartel(['PERRO: ~300 MILL.', 'TÚ: ~6 MILL.'], 1.4, 0.7);
const flaskG_a = flaskG(0x9ae08a);
const bigBottleA = bottleG(0xff9ad0, 'PARFUM');
const _resetA5 = resetWorld;
resetWorld = function () { _resetA5(); you.userData.nose.visible = false; dog4.userData.head.rotation.z = 0; };
