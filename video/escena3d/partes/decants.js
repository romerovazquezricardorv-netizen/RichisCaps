// ================================================================== DECANTS Y MUESTRAS
Object.assign(PALG, { k1: [0xffd23a, 0xff8a3a], k2: [0xc89aff, 0x7a4ad8], k3: [0x9ae08a, 0x3aa05a], k4: [0xff9ad0, 0xe0508a], k5: [0xd0d8e0, 0x8a96a6], k6: [0xff8a5a, 0xc04a2a], k7: [0x7ad0ff, 0x3a8ae0] });
const bigK = bottleG(0x2a2a4a, 'LUXE');
const tagMl = cartel(['2 a 10 ML', ''], 0.9, 0.5), tag100 = cartel(['100 ML', '$ $ $ $'], 1.0, 0.6), tagFr = cartel(['UNA FRACCIÓN', 'DEL PRECIO'], 1.3, 0.7);
const giftTag = cartel(['¡GRATIS!', ''], 0.9, 0.5);
const blindK = add(mesh(new THREE.BoxGeometry(1.0, 0.18, 0.5), 0x1a1a1a));
const phoneK = add(grp(mesh(new RoundedBoxGeometry(0.5, 0.9, 0.06, 3, 0.05), 0x1a1a2a, 0, 0, 0), new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.75), new THREE.MeshBasicMaterial({ map: fitTex(['¡CÓMPRALO!', ''], '#ff4fa0', '#ffffff') }))));
phoneK.children[1].position.z = 0.035;
const pK = puffSet(8, 0xc89aff, 0.09), pK2 = puffSet(8, 0x9aa060, 0.1);
const tips = add(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshBasicMaterial({ map: listTex(['CONSEJOS:', '✓ REPUTACIÓN', '✓ FRASCO ORIGINAL', '!✗ MUY BARATO', '✓ SIN CALOR', '✓ SIN LUZ']), transparent: true })));
const sunK = sunG;
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.completo ?? d * 0.7;
    ped(DUO2);
    P(bigK, t, 0.05, 0.55); A(bigK, 0.25, 0.18, -0.1); spin(bigK, T, 0.2); P(priceTag5, t, 0.3, 0.85); A(priceTag5, 0.3, 2.15, 0.2);
    bud(you, -0.8, 0.5, 0.38, T, { look: [0.6, 0.5], rotY: 0.5, mood: 'o', mouthOpen: 0.9, eye: 1.35, shake: t > tc - 0.3 ? T : 0 });
    return shot('k1', 7.2, 1.3);
  },
  decant(t, d, cue, T) {
    const tp = cue.poquito ?? d * 0.35, ta = cue.atomizador ?? d * 0.6, tdz = cue.diez ?? d * 0.85;
    ped(DUO2);
    bigK.visible = true; bigK.scale.setScalar(0.4); A(bigK, -0.55, 0.18, -0.1);
    if (t > tp - 0.3) { const k = (T * 0.8) % 1; P(pipette5, t, tp - 0.3, 1.0); A(pipette5, lerp(-0.55, 0.45, Math.min(1, k * 1.5)), 1.25 + 0.2 * Math.sin(k * Math.PI), 0.2); pipette5.rotation.z = 0.3; }
    if (t > ta - 0.3) { P(decants5[2], t, ta - 0.3, 1.2); A(decants5[2], 0.55, 0.18, 0.2); }
    if (t > tdz - 0.3) { P(tagMl, t, tdz - 0.3, 0.85); A(tagMl, 0.55, 1.15, 0.5); }
    return shot('k2', 7.0, 1.1);
  },
  ventaja(t, d, cue, T) {
    const tc = cue.cien ?? d * 0.2, tv = cue.varios ?? d * 0.45, tf = cue.fraccion ?? d * 0.65, tn = cue.nopasa ?? d * 0.88;
    ped(DUO2);
    if (t < tv - 0.3) { P(bigK, t, 0.05, 0.45); A(bigK, 0, 0.18, 0); if (t > tc - 0.3) { P(tag100, t, tc - 0.3, 0.8); A(tag100, 0.6, 1.8, 0.3); } return shot('k3', 7.0, 1.2); }
    decants5.forEach((dc, i) => { P(dc, t, tv - 0.3 + i * 0.08, 1.1); A(dc, -0.95 + i * 0.38, 0.18, 0.3); });
    if (t > tf - 0.3) { P(tagFr, t, tf - 0.3, 0.75); A(tagFr, 0, 1.8, 0.2); }
    if (t > tn - 0.3) { bud(you, 0.95, -0.3, 0.32, T, { look: [-0.5, 0.2], rotY: -0.4, mood: 'smile' }); }
    return shot('k3', 7.2, 1.1);
  },
  muestras(t, d, cue, T) {
    const ts = cue.sets ?? d * 0.3, tp = cue.pides ?? d * 0.8;
    ped(DUO2);
    if (t < tp - 0.3) { decants5.slice(0, 3).forEach((dc, i) => { P(dc, t, 0.05 + i * 0.1, 0.7); A(dc, -0.9 + i * 0.25, 0.18, 0.4); });
      if (t > ts - 0.3) { P(kit5, t, ts - 0.3, 0.9); A(kit5, 0.35, 0.18, 0); } return shot('k4', 7.0, 1.0); }
    bud(you, -0.5, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.6 }); bud(pal, 0.6, 0.0, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 1.6 });
    decants5[0].visible = true; decants5[0].scale.setScalar(0.6); A(decants5[0], 0.05, 0.9, 0.4); P(giftTag, t, tp - 0.2, 0.75); A(giftTag, 0.05, 1.8, 0.3);
    return shot('k4', 7.0, 1.2);
  },
  ciegas(t, d, cue, T) {
    const tb = cue.blind ?? d * 0.25, to = cue.olido ?? d * 0.6, tv = cue.video ?? d * 0.85;
    ped(DUO2);
    bud(you, -0.4, 0.3, 0.5, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile' });
    if (t > tb - 0.3) { blindK.visible = true; blindK.scale.setScalar(0.5); blindK.position.copy(you.position).add(V(0, 1.62 * 0.5 + you.userData.body.position.y * 0.5, 0.17)); blindK.rotation.y = you.rotation.y; }
    if (t > to - 0.3) { P(bigK, t, to - 0.3, 0.3); A(bigK, 0.55, 0.18, 0.3); }
    if (t > tv - 0.3) { P(phoneK, t, tv - 0.3, 0.9); A(phoneK, 0.65, 1.6, 0.2); phoneK.rotation.z = 0.1 * Math.sin(T * 3); }
    return shot('k5', 7.0, 1.2);
  },
  riesgo(t, d, cue, T) {
    const tpi = cue.piel ?? d * 0.3, tf = cue.funcionar ?? d * 0.8;
    if (t < tpi) { ped(DUO2); bud(you, 0, 0.3, 0.5, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.4 }); bigK.visible = true; bigK.scale.setScalar(0.3); A(bigK, 0.7, 0.18, 0.3); return shot('k6', 7.0, 1.2); }
    ped(DUO2); ped(DUO3, true);
    bud(pal, -0.3, 0.2, 0.45, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); setPuffs(pK, T, DUO2.clone().add(V(-0.3, 0.9, 0.3)), 0.3, 0.7, 0.4, 6); setHearts(t, DUO2.clone().add(V(-0.3, 0.9, 0.3)), tpi + 0.2, 2, 0.2);
    bud(you, -0.3, 0.2, 0.45, T, { look: [0.5, 0.2], rotY: 0.3, mood: t > tf - 0.3 ? 'frown' : 'o', brow: 0.6, mouthOpen: 0.4 }, DUO3); setPuffs(pK2, T, DUO3.clone().add(V(-0.3, 0.9, 0.3)), 0.3, 0.7, 0.4, 6);
    return splitShot('k4', 'k6', 7.8, 0.8);
  },
  consejos(t, d, cue, T) {
    const tc = cue.consejos ?? d * 0.05, tl = cue.luz ?? d * 0.85;
    ped(DUO2);
    P(tips, t, tc - 0.1, 0.95); A(tips, -0.3, 1.05, 0.3); tips.rotation.y = 0.1 * Math.sin(T);
    decants5.slice(3).forEach((dc, i) => { P(dc, t, 0.4 + i * 0.1, 0.9); A(dc, 0.6 + i * 0.25, 0.18, 0.3); });
    if (t > tl - 0.3) { sunK.visible = true; sunK.scale.setScalar(0.3); A(sunK, 0.9, 1.6, 0.0); xMark.visible = true; xMark.scale.setScalar(0.25); A(xMark, 0.9, 1.6, 0.4); }
    return shot('k7', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    const tg = cue.grande ?? d * 0.25, tc = cue.chiquito ?? d * 0.45, th = cue.has ?? d * 0.85;
    ped(DUO2);
    P(bigK, t, tg - 0.3, 0.42); A(bigK, -0.55, 0.18, 0);
    if (t > tc - 0.3) { P(decants5[4], t, tc - 0.3, 1.0); A(decants5[4], 0.45, 0.18, 0.4); check.visible = true; check.scale.setScalar(0.28); A(check, 0.45, 1.1, 0.5); }
    if (t > th - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.32); A(qMark, 0, 1.9, 0.3); }
    return shot('k1', 7.0, 1.1);
  },
};
const _resetK = resetWorld;
resetWorld = function () { _resetK(); };
