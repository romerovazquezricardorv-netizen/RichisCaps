// ================================================================== EL OUD
Object.assign(PALG, { u1: [0xffd23a, 0xc08a2a], u2: [0x9ae08a, 0x3aa05a], u3: [0x8a6a4a, 0x4a2a1a], u4: [0xffc83a, 0xe0a020], u5: [0x7ad0ff, 0x3a8ae0], u6: [0xffb06a, 0xc0603a], u7: [0xc89aff, 0x7a4ad8], u8: [0xd0d8e0, 0x8a96a6] });
const goldA = goldBarG(), goldB = goldBarG();
const chip = add(mesh(new RoundedBoxGeometry(0.55, 0.3, 0.35, 2, 0.06), 0x3a1a0a, 0, 0.15, 0, { roughness: 0.4 }));
const treeB = treeG();
const shrooms = [mushroomG(0xe0303a), mushroomG(0xc89a3a), mushroomG(0xe0303a)];
const tagAsia = cartel(['SUDESTE', 'DE ASIA'], 1.2, 0.7);
const oudB = bottleG(0x5a2a10, 'OUD');
const vial = add(grp(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 14), 0x5a2a10, 0, 0.25, 0, { transparent: true, opacity: 0.9 }), mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 10), 0xffc83a, 0, 0.56, 0, { metalness: 0.7 })));
const money = cartel(['$ $ $ $', ''], 1.0, 0.55);
const lockU = lockG();
const plantation = [0, 1, 2, 3, 4, 5].map(() => treeG());
const axe = add(grp(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), 0x8a5a34, 0, 0.45, 0), mesh(new THREE.BoxGeometry(0.3, 0.22, 0.05), 0xb0b0c0, 0.12, 0.82, 0, { metalness: 0.6 })));
const smokeU = puffSet(10, 0x9a9aa8, 0.12);
const leather = add(grp(mesh(new RoundedBoxGeometry(0.9, 0.35, 0.6, 3, 0.08), 0x8a4a1a, 0, 0.3, 0), mesh(new RoundedBoxGeometry(0.9, 0.6, 0.15, 3, 0.06), 0x8a4a1a, 0, 0.6, -0.25)));
const burner = add(grp(mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.3, 16), 0xc08a3a, 0, 0.15, 0, { metalness: 0.5 }), mesh(new THREE.ConeGeometry(0.32, 0.35, 16), 0xc08a3a, 0, 0.5, 0, { metalness: 0.5 })));
const oudBox = boxG(0x2a1a0a, 'OUD');
const labF = flaskG(0x8a5a34);
const tagCaja = cartel(['DE', 'LABORATORIO'], 1.2, 0.7);
const SCENES = {
  gancho(t, d, cue, T) {
    const te = cue.enfermo ?? d * 0.7;
    ped(DUO2);
    if (t < te - 0.3) { P(goldA, t, 0.05, 0.8); A(goldA, -0.55, 0.18, 0.2); P(goldB, t, 0.2, 0.8); A(goldB, -0.5, 0.45, 0.2); goldB.rotation.y = 0.3;
      P(chip, t, 0.4, 1.0); A(chip, 0.6, 0.18, 0.3); chip.rotation.y = T * 0.5; setSparks(T, DUO2.clone().add(V(0, 0.3, 0.2)), 1.0, 1.2, 0xffd23a, 0.5); return shot('u1', 6.8, 1.0); }
    P(tree4, t, te - 0.3, 0.75); A(tree4, 0, 0.18, 0); tree4.userData.resin.visible = false;
    bud(you, 0.85, 0.6, 0.35, T, { look: [-0.6, 0.4], rotY: -0.5, mood: 'o', mouthOpen: 0.6, eye: 1.3 });
    return shot('u2', 7.2, 1.3);
  },
  arbol(t, d, cue, T) {
    const to = cue.oud ?? d * 0.15, ta = cue.asia ?? d * 0.7;
    ped(DUO2);
    P(tree4, t, 0.05, 0.75); A(tree4, -0.35, 0.18, -0.1); tree4.userData.resin.visible = false; spin(tree4, T, 0.1);
    P(chip, t, to - 0.2, 0.9); A(chip, 0.7, 0.18, 0.5); chip.rotation.y = T * 0.4;
    if (t > ta - 0.3) { P(tagAsia, t, ta - 0.3, 0.75); A(tagAsia, 0.6, 1.9, 0.3); }
    return shot('u2', 7.2, 1.3);
  },
  hongo(t, d, cue, T) {
    const th = cue.hongo ?? d * 0.3, tr = cue.resina ?? d * 0.6, tm = cue.madera ?? d * 0.85;
    ped(DUO2);
    tree4.visible = true; tree4.scale.setScalar(0.68); A(tree4, 0, 0.18, -0.1); tree4.rotation.y = 0;
    tree4.userData.wound.scale.setScalar(1.3);
    if (t > th - 0.3) shrooms.forEach((m, i) => { P(m, t, th - 0.3 + i * 0.15, 0.9); A(m, -0.45 + i * 0.35, 0.18, 0.45 - (i % 2) * 0.1); });
    const k = easeOut(prog(t, tr - 0.3, tm + 0.6)); tree4.userData.resin.visible = t > tr - 0.3; tree4.userData.resin.scale.set(1 + k * 1.6, 1 + k * 3.5, 0.5);
    return shot('u3', 7.2, 1.1);
  },
  raro(t, d, cue, T) {
    const tp = cue.pocos ?? d * 0.45, tn = cue.nada ?? d * 0.85;
    if (t < tn - 0.12) {
      if (t < tp - 0.3) { ped(DUO2); plantation.forEach((p, i) => { P(p, t, 0.1 + i * 0.06, 0.3); A(p, -1.0 + (i % 3) * 1.0, 0.18, -0.4 + Math.floor(i / 3) * 0.7); p.userData.resin.visible = i === 4; p.userData.resin.scale.set(2, 3, 0.5); });
        return shot('u2', 7.4, 1.0); }
      ped(DUO2); ped(DUO3, true);
      tree4.visible = true; tree4.scale.setScalar(0.48); A(tree4, 0, 0.18, 0); tree4.userData.resin.visible = true; tree4.userData.resin.scale.set(2.6, 4.5, 0.5); setPuffs(smokeU, T, DUO2.clone().add(V(0, 0.6, 0.4)), 0.3, 0.6, 0.4, 5);
      smokeU.forEach(p => p.material.color.setHex(0xd8a878));
      treeB.visible = true; treeB.scale.setScalar(0.48); A(treeB, 0, 0.18, 0, DUO3); treeB.userData.resin.visible = false; treeB.userData.wound.visible = false;
      return splitShot('u3', 'u2', 7.4, 0.8);
    }
    ped(DUO2); treeB.visible = true; treeB.scale.setScalar(0.75); A(treeB, -0.3, 0.18, 0); treeB.userData.resin.visible = false; treeB.userData.wound.visible = false;
    bud(you, 0.75, 0.5, 0.4, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'frown', brow: 0.5 }); you.userData.nose.visible = true;
    return shot('u2', 7.2, 1.2);
  },
  precio(t, d, cue, T) {
    const tb = cue.bueno ?? d * 0.15, tm = cue.miles ?? d * 0.4, to = cue.oro2 ?? d * 0.85;
    ped(DUO2);
    if (t < to - 0.5) { P(vial, t, tb - 0.3, 1.3); A(vial, -0.3, 0.18, 0.3); spin(vial, T);
      if (t > tm - 0.3) { coinPile.visible = true; coinPile.scale.setScalar(Math.max(0.001, spring(prog(t, tm - 0.3, tm + 0.2))) * 0.6); A(coinPile, 0.6, 0.18, 0.2); P(money, t, tm - 0.2, 0.8); A(money, 0.2, 2.0, 0.3); }
      return shot('u4', 7.0, 1.2); }
    P(chip, t, to - 0.5, 1.0); A(chip, -0.55, 0.18, 0.3); chip.rotation.y = T * 0.4;
    P(goldA, t, to - 0.3, 0.8); A(goldA, 0.55, 0.18, 0.3);
    P(gtSign, t, to, 1.0); A(gtSign, 0, 0.35, 0.5);
    return shot('u4', 7.0, 1.1);
  },
  protegido(t, d, cue, T) {
    const tt = cue.tala ?? d * 0.15, tp = cue.protegidos ?? d * 0.4, tpl = cue.plantaciones ?? d * 0.65;
    ped(DUO2);
    if (t < tpl - 0.3) { P(tree4, t, 0.05, 0.7); A(tree4, -0.2, 0.18, -0.1); tree4.userData.resin.visible = false; tree4.userData.wound.scale.setScalar(1);
      P(axe, t, tt - 0.3, 0.9); A(axe, 0.75, 0.18, 0.4); axe.rotation.z = t < tp - 0.3 ? 0.5 + 0.4 * Math.sin(T * 6) : 0.5;
      if (t > tp - 0.3) { P(lockU, t, tp - 0.3, 0.8); A(lockU, -0.2, 0.75, 0.6); xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.75, 1.3, 0.6); }
      return shot('u5', 7.0, 1.2); }
    plantation.forEach((p, i) => { P(p, t, tpl - 0.3 + i * 0.08, 0.32); A(p, -1.0 + (i % 3) * 1.0, 0.18, -0.4 + Math.floor(i / 3) * 0.7); p.userData.resin.visible = t > (cue.proposito ?? d * 0.85) - 0.2; p.userData.resin.scale.set(2, 3, 0.5); });
    return shot('u2', 7.4, 1.0);
  },
  olor(t, d, cue, T) {
    const th = cue.humo ?? d * 0.2, te = cue.establo ?? d * 0.45, ts = cue.siglos ?? d * 0.65, ti = cue.incienso ?? d * 0.85;
    ped(DUO2);
    if (t < te - 0.3) { P(chip, t, 0.05, 1.0); A(chip, -0.6, 0.18, 0.3); P(leather, t, th - 0.4, 0.8); A(leather, 0.55, 0.18, 0); setPuffs(smokeU, T, DUO2.clone().add(V(-0.6, 0.5, 0.3)), 0.4, 1.2, 0.3, t > th - 0.3 ? 8 : 0); return shot('u6', 7.0, 1.1); }
    if (t < ts - 0.3) { P(cow4, t, te - 0.3, 0.9); A(cow4, 0.45, 0.18, 0); cow4.rotation.y = -0.3 + 0.2 * Math.sin(T * 2);
      bud(you, -0.6, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.8, eye: 1.3 }); return shot('u6', 7.0, 1.1); }
    P(burner, t, ts - 0.3, 0.9); A(burner, -0.4, 0.18, 0.2); setPuffs(smokeU, T, DUO2.clone().add(V(-0.4, 0.8, 0.2)), 0.35, 1.3, 0.35, 8);
    bud(pal, 0.65, 0.2, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); if (t > ti - 0.3) { P(shirtU, t, ti - 0.3, 0.6); A(shirtU, 0.1, 0.4, 0.6); }
    return shot('u7', 7.0, 1.1);
  },
  sintetico(t, d, cue, T) {
    const tc = cue.caja ?? d * 0.3, tl = cue.laboratorio ?? d * 0.55, tca = cue.carisimo ?? d * 0.85;
    ped(DUO2);
    P(oudBox, t, 0.05, 0.6); A(oudBox, -0.55, 0.18, 0); oudBox.rotation.y = 0.3;
    if (t > tl - 0.3) { P(labF, t, tl - 0.3, 1.0); A(labF, 0.45, 0.18, 0.3); P(tagCaja, t, tl - 0.2, 0.75); A(tagCaja, 0.4, 1.7, 0.3); }
    if (t > tca - 0.3) { P(vial, t, tca - 0.3, 1.2); A(vial, 1.0, 0.18, 0.6); setSparks(T, DUO2.clone().add(V(1.0, 0.2, 0.6)), 0.3, 0.8, 0xffd23a, 0.6); }
    return shot('u8', 7.2, 1.1);
  },
  final(t, d, cue, T) {
    const to = cue.oliste ?? d * 0.3, te = cue.establo2 ?? d * 0.8;
    ped(DUO2);
    oudB.visible = true; oudB.scale.setScalar(0.36); A(oudB, 0.15, 0.18, 0.1); spin(oudB, T);
    bud(you, -0.75, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: t > te ? 'o' : 'smile', mouthOpen: 0.7 });
    if (t > te - 0.2) { P(cow4, t, te - 0.2, 0.55); A(cow4, 0.85, 0.18, 0.4); cow4.rotation.y = -0.4; }
    if (t > to) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, to, to + 0.4))) * 0.38); A(qMark, -0.75, 1.75, 0.4); }
    return shot('u1', 7.0, 1.1);
  },
};
const gtSign = bigT('>', 0xff3a5a, 0.6);
const shirtU = add(grp(mesh(new THREE.BoxGeometry(0.7, 0.8, 0.12), 0xf2e8d0, 0, 0.4, 0)));
const _resetU = resetWorld;
resetWorld = function () { _resetU(); you.userData.nose.visible = false; smokeU.forEach(p => p.material.color.setHex(0x9a9aa8));
  [tree4, treeB, ...plantation].forEach(tr => { tr.userData.resin.visible = true; tr.userData.resin.scale.set(1, 1, 0.5); tr.userData.wound.visible = true; tr.userData.wound.scale.setScalar(1); }); };
