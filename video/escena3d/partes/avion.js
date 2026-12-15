// ================================================================== ¿PUEDES SUBIR TU PERFUME AL AVIÓN? (personajes-frasco)
Object.assign(PALG, { v1: [0x7ad0ff, 0x3a8ae0], v2: [0xffd23a, 0xff8a3a], v3: [0xff8a5a, 0xc04a2a], v4: [0x9ae08a, 0x3aa05a], v5: [0xc89aff, 0x7a4ad8], v6: [0xd0d8e0, 0x8a96a6], v7: [0xff9ad0, 0xe0508a] });
const arch = add(grp(mesh(new THREE.BoxGeometry(0.3, 2.4, 0.6), 0xb0b8c8, -1.0, 1.2, 0), mesh(new THREE.BoxGeometry(0.3, 2.4, 0.6), 0xb0b8c8, 1.0, 1.2, 0), mesh(new THREE.BoxGeometry(2.3, 0.35, 0.6), 0x8a96a6, 0, 2.55, 0), mesh(new THREE.SphereGeometry(0.1, 12, 8), 0xff3a4a, 0, 2.8, 0.2, { emissive: 0xff0000, emissiveIntensity: 0.4 })));
const belt = add(grp(mesh(new THREE.BoxGeometry(2.6, 0.5, 0.9), 0x3a3a4a, 0, 0.25, 0), mesh(new THREE.BoxGeometry(2.6, 0.05, 0.85), 0x1a1a22, 0, 0.52, 0)));
const bagT = add(new THREE.Mesh(new RoundedBoxGeometry(1.4, 1.2, 0.5, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.35 })));
const zipT = add(mesh(new THREE.BoxGeometry(1.42, 0.08, 0.52), 0x3a8ae0));
const minis6 = [0xff9ad0, 0xffd23a, 0x7ad0ff].map(c => bottleG(c, 'TRAVEL'));
const tag100 = plaqueG(['100 ml', 'máximo'], '#ffffff', '#111111', 1.0, 0.55), tag200 = plaqueG(['200 ml', ''], '#ffffff', '#e02a4a', 1.0, 0.45);
const bigFull = bottleG(0xc89aff, '200 ML');
const sealBag = add(grp(new THREE.Mesh(new RoundedBoxGeometry(1.3, 1.6, 0.6, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0xff3a5a, transparent: true, opacity: 0.35 })), mesh(new THREE.BoxGeometry(1.32, 0.12, 0.62), 0xff3a5a, 0, 0.8, 0)));
const tape6 = add(mesh(new THREE.BoxGeometry(0.9, 0.12, 0.05), 0xf5e9b8));
const cloudsP = [cloudG(0xffffff), cloudG(0xf0f4ff)];
const leak = puffSet(8, 0xc89aff, 0.08);
function shake6(T, k) { return k * 0.05 * Math.sin(T * 30); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tq = cue.quitan ?? d * 0.5, ts = cue.saber ?? d * 0.85;
    ped(DUO2);
    if (t < tq - 0.3) { P(arch, t, 0.05, 0.55); A(arch, 0, 0.18, -0.5); bot(ROSA, -0.3, 0.4, 0.45, T, { look: [0.4, 0.3], rotY: 0.2, mood: 'smile', armR: 1.2 }); youBottle.visible = true; ROSA.userData.hand.add(youBottle);
      return shot('v1', 7.2, 1.3); }
    P(arch, t, 0, 0.55); A(arch, 0, 0.18, -0.5); arch.children[3].material.emissiveIntensity = 0.4 + 0.4 * Math.sin(T * 12);
    bot(ROSA, -0.65, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.9, eye: 1.35, shake: T });
    bot(OUD, 0.6, 0.2, 0.5, T, { look: [-0.6, 0.0], rotY: -0.4, mood: 'frown', brow: 0.7, armR: 1.8 }); OUD.userData.hand.add(youBottle); youBottle.visible = true;
    if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, -0.65, 1.7, 0.5); }
    return shot('v3', 7.2, 1.3);
  },
  mano(t, d, cue, T) {
    const tc = cue.cien ?? d * 0.45, tb = cue.bolsa ?? d * 0.8;
    ped(DUO2);
    P(suitcase4, t, 0.05, 0.8); A(suitcase4, -0.65, 0.18, 0.1);
    bot(CITRO, 0.6, 0.3, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 1.5 });
    if (t > tc - 0.3) { P(tag100, t, tc - 0.3, 0.8); A(tag100, -0.1, 2.0, 0.3); }
    if (t > tb - 0.4) { bagT.visible = zipT.visible = true; bagT.scale.setScalar(Math.max(0.001, spring(prog(t, tb - 0.4, tb)))); A(bagT, -0.1, 0.9, 0.6); A(zipT, -0.1, 1.5, 0.6);
      minis6.forEach((m, i) => { m.visible = true; m.scale.setScalar(0.13); A(m, -0.45 + i * 0.35, 0.5, 0.6); }); }
    return shot('v2', 7.2, 1.2);
  },
  mitad(t, d, cue, T) {
    const tm = cue.mitad ?? d * 0.35, tn = cue.nopasa ?? d * 0.55, tdc = cue.dice ?? d * 0.75;
    ped(DUO2);
    P(bigFull, t, 0.05, 0.42); A(bigFull, -0.1, 0.18, 0.1); bigFull.userData.liquid.scale.y = t > tm - 0.3 ? lerp(1, 0.45, easeOut(prog(t, tm - 0.3, tm + 0.6))) : 1;
    bot(MINI, 0.85, 0.6, 0.32, T, { look: [-0.6, 0.3], rotY: -0.5, mood: t > tn - 0.2 ? 'frown' : 'o', mouthOpen: 0.6, brow: t > tn - 0.2 ? 0.7 : 0, shake: t > tn - 0.2 && t < tn + 0.6 ? T : 0 });
    if (t > tn - 0.2) { xMark.visible = true; xMark.scale.setScalar(0.5); A(xMark, -0.1, 1.2, 0.8); }
    if (t > tdc - 0.3) { P(tag200, t, tdc - 0.3, 0.8); A(tag200, -0.1, 2.15, 0.4); }
    return shot('v3', 7.0, 1.2);
  },
  documentada(t, d, cue, T) {
    const td = cue.dutyfree ?? d * 0.45, tsl = cue.sellado ?? d * 0.75;
    if (t < td - 0.12) { ped(DUO2); ped(DUO3, true);
      suitcase4.visible = true; suitcase4.scale.setScalar(0.55); A(suitcase4, 0, 0.18, 0); bagT.visible = true; bagT.scale.setScalar(0.6); A(bagT, 0.75, 0.6, 0.3);
      belt.visible = true; belt.scale.setScalar(0.55); A(belt, 0, 0.18, 0, DUO3); P(bigFull, t, 0.4, 0.3); A(bigFull, -0.3, 0.5, 0, DUO3); bigFull.userData.liquid.scale.y = 1;
      check.visible = true; check.scale.setScalar(0.3); A(check, 0.5, 1.2, 0.3, DUO3);
      return splitShot('v2', 'v4', 7.6, 0.8); }
    ped(DUO2);
    if (t < tsl - 0.3) { bot(AMBAR, -0.4, 0.3, 0.5, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile', hop: hopF(T, 4, 0.1) }); P(dfShop, t, td - 0.12, 0.6); A(dfShop, 0.5, 0.18, -0.6); return shot('v5', 7.2, 1.2); }
    P(sealBag, t, tsl - 0.3, 0.9); A(sealBag, 0.55, 0.9, 0.3); minis6[0].visible = true; minis6[0].scale.setScalar(0.2); A(minis6[0], 0.55, 0.4, 0.3);
    bot(AMBAR, -0.55, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.4 });
    if (t > (cue.subir ?? d * 0.9) - 0.3) { P(plane4, t, (cue.subir ?? d * 0.9) - 0.3, 0.45); A(plane4, 0, 2.0, -0.6); plane4.rotation.y = -0.4; }
    return shot('v5', 7.2, 1.2);
  },
  presion(t, d, cue, T) {
    const tp = cue.presion ?? d * 0.25, ts = cue.salir ?? d * 0.5, tc = cue.cinta ?? d * 0.7, tci = cue.cierre ?? d * 0.88;
    ped(DUO2);
    if (t < tc - 0.3) { cloudsP.forEach((c, i) => { c.visible = true; c.scale.setScalar(0.5); A(c, (i ? 0.9 : -0.9) - ((T * 0.6 + i) % 2.4) + 1.2, 2.0 - i * 0.3, -0.8); });
      plane4.visible = true; plane4.scale.setScalar(0.4); A(plane4, 0.2, 2.1 + 0.05 * Math.sin(T * 2), -0.5); plane4.rotation.y = -0.4;
      bot(ROSA, -0.1, 0.3, 0.5, T, { look: [0, 0.3], mood: t > ts - 0.2 ? 'o' : 'frown', mouthOpen: 0.8, brow: 0.6, squash: t > tp - 0.2 ? 0.08 + 0.05 * Math.sin(T * 10) : 0, shake: t > ts - 0.2 ? T : 0 });
      if (t > ts - 0.2) setPuffs(leak, T, DUO2.clone().add(V(-0.1, 1.6, 0.3)), 0.6, 0.6, 0.3); return shot('v6', 7.2, 1.3); }
    bot(ROSA, -0.3, 0.3, 0.5, T, { look: [0.3, 0.2], rotY: 0.2, mood: 'smile' });
    P(tape6, t, tc - 0.3, 0.9); A(tape6, -0.3, 0.18 + 2.45 * 0.5, 0.25); tape6.rotation.z = 0.2;
    if (t > tci - 0.3) { bagT.visible = zipT.visible = true; bagT.scale.setScalar(Math.max(0.001, spring(prog(t, tci - 0.3, tci + 0.1))) * 1.3); A(bagT, -0.3, 0.95, 0.5); zipT.scale.setScalar(1.3); A(zipT, -0.3, 1.75, 0.5);
      check.visible = true; check.scale.setScalar(0.3); A(check, 0.7, 1.6, 0.4); }
    return shot('v4', 7.2, 1.3);
  },
  final(t, d, cue, T) {
    const tc = cue.carisimo ?? d * 0.4, ta = cue.alguno ?? d * 0.85;
    ped(DUO2);
    if (t < tc - 0.3) { globe5.visible = true; globe5.scale.setScalar(0.8); A(globe5, 0, 1.4, -0.2); globe5.rotation.y = T * 0.5; plane4.visible = true; plane4.scale.setScalar(0.3); A(plane4, Math.cos(T) * 1.0, 1.4 + Math.sin(T) * 0.3, Math.sin(T) * 0.6); plane4.rotation.y = -T - Math.PI / 2; return shot('v1', 7.2, 1.3); }
    bot(AMBAR, -0.5, 0.2, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.2 }); bot(MINI, 0.55, 0.5, 0.3, T, { look: [-0.6, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.12) });
    if (t > ta - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('v7', 7.0, 1.2);
  },
};
const dfShop = shopG(0xffe8b0, ['DUTY FREE', '']);
const _resetV6 = resetWorld;
resetWorld = function () { _resetV6(); CAST.forEach(c => { c.userData.nose.visible = false; if (youBottle.parent === c.userData.hand) c.userData.hand.remove(youBottle); }); you.userData.hand.add(youBottle); bigFull.userData.liquid.scale.y = 1;
  [bagT, zipT].forEach(o => o.scale.setScalar(1)); };
