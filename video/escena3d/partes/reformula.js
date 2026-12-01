// ================================================================== ¿POR QUÉ TU PERFUME YA NO HUELE IGUAL?
Object.assign(PALG, { r1: [0xffd23a, 0xff8a3a], r2: [0xd0d8e0, 0x8a96a6], r3: [0xff8a5a, 0xc04a2a], r4: [0x7ad0ff, 0x3a8ae0], r5: [0x9ae08a, 0x3aa05a], r6: [0xc89aff, 0x7a4ad8], r7: [0xe8c890, 0xa8784a], r8: [0xff9ad0, 0xe0508a] });
const oldR = bottleG(0x7ad0ff, 'FAVORITO'), newR = bottleG(0x7ad0ff, 'FAVORITO');
const oldP = puffSet(8, 0x7ad0ff, 0.1), newP = puffSet(8, 0xb0b8c0, 0.1);
const recipe = add(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshBasicMaterial({ map: listTex(['RECETA:', 'BERGAMOTA', '!MUSGO', 'ROSA', '!LILIAL', 'CEDRO', 'ÁMBAR']), transparent: true })));
const folder = add(grp(mesh(new THREE.BoxGeometry(1.1, 1.4, 0.08), 0x3a6aff, 0, 0.7, 0), mesh(new THREE.BoxGeometry(0.4, 0.15, 0.08), 0x3a6aff, -0.3, 1.45, 0)));
const tagRegla = plaqueG(['REGLAS', 'INTERNACIONALES'], '#ffffff', '#111111', 1.0, 0.55);
const ver = numSet(['V1', 'V2', 'V3'], 0xffc83a, 0.4);
const mossLog = logG(0x6a4a2a, 0xc89860);
const moss = Array.from({ length: 7 }, (_, i) => add(mesh(new THREE.SphereGeometry(0.12, 8, 6), 0x5a9a3a)));
const lily = add((() => { const g = new THREE.Group(); const st = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), 0x3a9a3a, 0, 0.6, 0); st.rotation.z = 0.2; g.add(st);
  [0, 1, 2, 3].forEach(i => { const b = mesh(new THREE.SphereGeometry(0.12, 12, 10, 0, Math.PI * 2, 0, Math.PI / 1.6), 0xffffff, 0.05 + i * 0.1, 1.15 - i * 0.18, 0); b.rotation.x = Math.PI; g.add(b); });
  const l = mesh(new THREE.SphereGeometry(0.3, 12, 8), 0x3aa04a, -0.15, 0.3, 0); l.scale.set(0.4, 1.3, 0.2); g.add(l); return g; })());
const lockR = lockG(0xe02a4a);
const manyR = Array.from({ length: 10 }, (_, i) => bottleG([0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff][i % 5], 'PARFUM'));
const scaleR = add(grp(mesh(new THREE.BoxGeometry(1.8, 0.06, 0.12), 0x6a6a7a, 0, 1.0, 0), mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.0, 8), 0x6a6a7a, 0, 0.5, 0), mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.08, 16), 0x6a6a7a, 0, 0.04, 0)));
const panL = add(mesh(new THREE.CylinderGeometry(0.35, 0.3, 0.08, 16), 0xb0b0c0)), panR = add(mesh(new THREE.CylinderGeometry(0.35, 0.3, 0.08, 16), 0xb0b0c0));
const roseR = add(ING.rosa()), flaskR = flaskG(0x9ae08a);
const brainR = brainG();
const lotsR = [bottleG(0x7ad0ff, 'LOTE A'), bottleG(0x8ad8ff, 'LOTE B')];
const chest = add(grp(mesh(new RoundedBoxGeometry(1.2, 0.6, 0.7, 3, 0.05), 0x8a5a34, 0, 0.3, 0), mesh(new THREE.BoxGeometry(1.22, 0.1, 0.72), 0xffc83a, 0, 0.45, 0, { metalness: 0.6 })));
const vintR = bottleG(0xffb060, 'VINTAGE');
const moneyR = cartel(['$ $ $ $', ''], 1.0, 0.55);
const SCENES = {
  gancho(t, d, cue, T) {
    const ti = cue.igual ?? d * 0.4, tl = cue.loco ?? d * 0.85;
    if (t < ti) { ped(DUO2); P(oldR, t, 0.05, 0.35); A(oldR, 0.45, 0.18, 0.2); spin(oldR, T); bud(you, -0.55, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', hop: hopF(T, 3, 0.08) }); setHearts(t, DUO2.clone().add(V(-0.55, 0.8, 0.3)), 0.3, 2, 0.25); return shot('r1', 7.0, 1.2); }
    ped(DUO2); ped(DUO3, true);
    oldR.visible = true; oldR.scale.setScalar(0.3); A(oldR, 0.3, 0.18, 0); setPuffs(oldP, T, DUO2.clone().add(V(0.3, 0.9, 0)), 0.4, 0.8, 0.4, 6);
    newR.visible = true; newR.scale.setScalar(0.3); A(newR, 0.3, 0.18, 0, DUO3); setPuffs(newP, T, DUO3.clone().add(V(0.3, 0.9, 0)), 0.4, 0.8, 0.4, 6);
    bud(you, -0.5, 0.3, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); bud(pal, -0.5, 0.3, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.7 }, DUO3);
    if (t > tl - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.25); A(qMark, -0.5, 0.95, 0.3, DUO3); }
    return splitShot('r1', 'r2', 7.8, 0.8);
  },
  reformular(t, d, cue, T) {
    const tr = cue.receta ?? d * 0.5, ta = cue.avisarte ?? d * 0.85;
    ped(DUO2);
    P(recipe, t, 0.1, 0.9); A(recipe, -0.3, 1.0, 0.3); recipe.rotation.y = 0.15 * Math.sin(T);
    if (t > tr - 0.3) { const k = Math.min(2, Math.floor((t - tr + 0.3) * 2)); showOne(ver, k, 0.7, 1.3, 0.3, 0.9); }
    if (t > ta - 0.3) { bud(you, 0.8, 0.6, 0.32, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.7, eye: 1.3 }); }
    return shot('r3', 7.0, 1.1);
  },
  reglas(t, d, cue, T) {
    const tr = cue.reglas ?? d * 0.2, ta = cue.alergias ?? d * 0.55, tc = cue.cambia ?? d * 0.85;
    ped(DUO2);
    P(folder, t, tr - 0.3, 0.8); A(folder, -0.4, 0.18, 0); P(tagRegla, t, tr - 0.2, 0.9); A(tagRegla, -0.4, 0.75, 0.1);
    if (t > ta - 0.3) { bud(pal, 0.65, 0.3, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'frown', brow: 0.5, eye: 0.7 }); setPuffs(newP, T, DUO2.clone().add(V(0.65, 1.0, 0.4)), 0.5, 0.5, 0.2, 4); }
    if (t > tc - 0.3) { const k = Math.floor(T * 2) % 3; showOne(ver, k, 0.1, 1.95, 0.3, 0.9); }
    return shot('r4', 7.0, 1.1);
  },
  musgo(t, d, cue, T) {
    const tc = cue.clasicos ?? d * 0.3, tr = cue.reducir ?? d * 0.6, tp = cue.prohibieron ?? d * 0.85;
    ped(DUO2);
    P(mossLog, t, 0.05, 0.75); A(mossLog, -0.2, 0.18, 0.1);
    moss.forEach((m, i) => { const shrink = t > tr - 0.3 ? 1 - 0.75 * clamp((t - tr + 0.3) / 0.8) : 1; P(m, t, 0.2 + i * 0.05, shrink); A(m, -0.55 + i * 0.12, 0.62, 0.1 + (i % 2) * 0.1); });
    if (t > tc - 0.3 && t < tp - 0.3) { P(oldR, t, tc - 0.3, 0.26); A(oldR, 0.75, 0.18, 0.3); }
    if (t > tp - 0.3) { xMark.visible = true; xMark.scale.setScalar(0.35); A(xMark, -0.2, 1.3, 0.5); }
    return shot('r5', 7.0, 1.1);
  },
  lilial(t, d, cue, T) {
    const tl = cue.lilial ?? d * 0.2, tc = cue.cientos ?? d * 0.7;
    ped(DUO2);
    if (t < tc - 0.3) { P(lily, t, 0.05, 1.0); A(lily, -0.2, 0.18, 0.1); lily.rotation.y = 0.2 * Math.sin(T); if (t > tl - 0.2) { P(lockR, t, tl - 0.2, 0.8); A(lockR, 0.55, 0.6, 0.4); } return shot('r6', 7.0, 1.1); }
    manyR.forEach((b, i) => { P(b, t, tc - 0.3 + i * 0.05, 0.18); A(b, -1.0 + (i % 5) * 0.5, 0.18, 0.4 - Math.floor(i / 5) * 0.7); b.rotation.z = 0.1 * Math.sin(T * 6 + i); });
    return shot('r6', 7.2, 1.0);
  },
  dinero(t, d, cue, T) {
    const tdn = cue.dinero ?? d * 0.2, te = cue.escasea ?? d * 0.55, tb = cue.barato ?? d * 0.85;
    ped(DUO2);
    P(scaleR, t, 0.05, 0.9); A(scaleR, 0, 0.18, 0);
    const tilt = t > tb - 0.3 ? -0.25 : (t > te - 0.3 ? 0.25 : 0); scaleR.rotation.z = 0;
    panL.visible = panR.visible = true; A(panL, -0.8, 1.15 - tilt, 0); A(panR, 0.8, 1.15 + tilt, 0);
    roseR.visible = true; roseR.scale.setScalar(0.45); A(roseR, -0.8, 1.35 - tilt, 0);
    if (t > tdn - 0.3) { coinPile.visible = true; coinPile.scale.setScalar(t > tb - 0.3 ? 0.15 : 0.22); A(coinPile, 0.75, 1.2 + tilt, 0); }
    if (t > tb - 0.3) { P(flaskR, t, tb - 0.3, 0.55); A(flaskR, -0.8, 1.2 - tilt, 0.3); roseR.visible = false; }
    return shot('r7', 7.0, 1.2);
  },
  nariz(t, d, cue, T) {
    const tn = cue.tunariz ?? d * 0.3, tr = cue.recuerdo ?? d * 0.45, tl = cue.lotes ?? d * 0.8;
    ped(DUO2);
    if (t < tl - 0.3) { bud(you, -0.4, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'o', mouthOpen: 0.5 }); you.userData.nose.visible = true; you.userData.nose.scale.setScalar(1 + 0.5 * spring(prog(t, tn - 0.2, tn + 0.3)));
      if (t > tr - 0.3) { P(brainR, t, tr - 0.3, 0.4); A(brainR, 0.6, 1.6, 0); brainR.rotation.y = 0.3 * Math.sin(T); qMark.visible = true; qMark.scale.setScalar(0.25); A(qMark, 0.6, 2.2, 0.2); } return shot('r8', 7.0, 1.2); }
    lotsR.forEach((b, i) => { P(b, t, tl - 0.3 + i * 0.1, 0.3); A(b, -0.45 + i * 0.9, 0.18, 0.2); });
    P(loupe4, t, tl - 0.1, 0.6); A(loupe4, 0 + 0.3 * Math.sin(T), 1.0, 0.8);
    return shot('r8', 7.0, 1.1);
  },
  vintage(t, d, cue, T) {
    const ta = cue.antes ?? d * 0.4, tp = cue.pagan ?? d * 0.75;
    ped(DUO2);
    P(chest, t, 0.05, 0.8); A(chest, -0.4, 0.18, 0.2); P(vintR, t, 0.3, 0.3); A(vintR, -0.4, 0.65, 0.2); spin(vintR, T); setSparks(T, DUO2.clone().add(V(-0.4, 0.6, 0.2)), 0.5, 1.2, 0xffd23a, 0.6);
    if (t > tp - 0.3) { P(moneyR, t, tp - 0.3, 0.8); A(moneyR, 0.55, 1.8, 0.3); bud(pal, 0.75, 0.4, 0.38, T, { look: [-0.6, 0.2], rotY: -0.5, mood: 'smile', eye: 1.2, hop: hopF(T, 4, 0.1) }); }
    return shot('r7', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    const tp = cue.pasado ?? d * 0.5;
    ped(DUO2);
    newR.visible = true; newR.scale.setScalar(0.32); A(newR, 0.55, 0.18, 0.2); spin(newR, T);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.5 }); you.userData.nose.visible = true;
    if (t > tp - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.5, 1.75, 0.3); }
    return shot('r1', 7.0, 1.2);
  },
};
const _resetR = resetWorld;
resetWorld = function () { _resetR(); you.userData.nose.visible = false; you.userData.nose.scale.setScalar(1); };
