// ================================================================== PERFUMES RECARGABLES (personajes-frasco)
Object.assign(PALG, { g1: [0x9ae08a, 0x3aa05a], g2: [0xd0d8e0, 0x8a96a6], g3: [0xffd23a, 0xff8a3a], g4: [0xff8a5a, 0xc04a2a], g5: [0x7ad0ff, 0x3a8ae0], g6: [0xc89aff, 0x7a4ad8] });
const trashR = add(grp(mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.8, 16), 0x6a7a8a, 0, 0.4, 0, { metalness: 0.4 }), mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 16), 0x5a6a7a, 0, 0.84, 0)));
const refillB = add(grp(mesh(new THREE.CylinderGeometry(0.4, 0.42, 1.5, 20), 0x9fd6ff, 0, 0.75, 0, { transparent: true, opacity: 0.85 }), mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.25, 14), 0xffffff, 0, 1.6, 0), mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.15, 14), 0x2a5ad8, 0, 1.78, 0)));
const refTag = plaqueG(['RECARGA', 'más ml, menos $'], '#ffffff', '#111111', 1.1, 0.55);
const partsT = [['VIDRIO', ''], ['TAPA', ''], ['CAJA', '']].map(l => plaqueG(l, '#ffffff', '#111111', 0.8, 0.35));
const capR = add(mesh(new RoundedBoxGeometry(0.6, 0.5, 0.6, 3, 0.08), 0x1a1622));
const boxR = boxG(0x2a2a4a, 'PARFUM');
const funnel = add(grp(mesh(new THREE.CylinderGeometry(0.35, 0.05, 0.5, 16, 1, true), 0xd0d8e0, 0, 0.25, 0, { side: THREE.DoubleSide }), mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), 0xd0d8e0, 0, -0.15, 0)));
const pour = puffSet(8, 0x9fd6ff, 0.06);
const fountain = add(grp(mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.4, 24), 0xe8d8b0, 0, 0.2, 0), mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.0, 12), 0xe8d8b0, 0, 0.9, 0), mesh(new THREE.SphereGeometry(0.35, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xffc83a, 0, 1.4, 0, { metalness: 0.6 })));
const tag1992 = bigT('1992', 0xffc83a, 0.5);
const recycl = add(mesh(new THREE.TorusGeometry(0.4, 0.07, 8, 28), 0x3ac06a));
const SCENES = {
  gancho(t, d, cue, T) {
    const tt = cue.tiras ?? d * 0.4, tr = cue.rellenalo ?? d * 0.8;
    ped(DUO2);
    if (t < tr - 0.3) { bot(AQUA, -0.3, 0.3, 0.5, T, { look: [0.5, -0.2], rotY: 0.3, mood: 'frown', brow: 0.6, eye: 0.9 }); AQUA.userData.body.scale.y = 1 - 0.1 * clamp(t / 2);
      if (t > tt - 0.3) { P(trashR, t, tt - 0.3, 0.8); A(trashR, 0.7, 0.18, 0.1); } return shot('g2', 7.0, 1.2); }
    bot(AQUA, -0.4, 0.3, 0.5, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', hop: hopF(T, 5, 0.12) }); P(refillB, t, tr - 0.3, 0.7); A(refillB, 0.6, 0.18, 0.1);
    recycl.visible = true; recycl.scale.setScalar(0.8); A(recycl, 0, 1.9, 0.2); recycl.rotation.z = T * 2;
    return shot('g1', 7.0, 1.3);
  },
  frasco(t, d, cue, T) {
    const tv = cue.vidrio ?? d * 0.3, tp = cue.pequeno ?? d * 0.6, trc = cue.reciclan ?? d * 0.8;
    ped(DUO2);
    if (t < tp - 0.3) { bot(AMBAR, -0.6, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.6 });
      [cue.vidrio, cue.tapa, cue.caja].forEach((tt, i) => { P(partsT[i], t, (tt ?? tv + i * 0.5) - 0.2, 0.75); A(partsT[i], 0.55, 2.0 - i * 0.5, 0.3); });
      P(capR, t, (cue.tapa ?? tv + 0.5) - 0.2, 0.7); A(capR, 0.1, 0.3, 0.6); P(boxR, t, (cue.caja ?? tv + 1) - 0.2, 0.35); A(boxR, 0.95, 0.18, 0.2); return shot('g2', 7.2, 1.3); }
    if (t < trc - 0.3) { bot(MINI, 0, 0.3, 0.35, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.5 }); P(boxR, t, 0, 0.6); A(boxR, -0.7, 0.18, -0.2); P(capR, t, 0, 1.2); A(capR, 0.75, 0.3, 0); return shot('g3', 7.0, 1.0); }
    bot(OUD, 0, 0.3, 0.5, T, { look: [0, 0.2], mood: 'frown', brow: 0.6 }); xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.7, 1.5, 0.4);
    return shot('g4', 7.0, 1.2);
  },
  recargas(t, d, cue, T) {
    const tb = cue.baratas ?? d * 0.4, tr = cue.rellenar ?? d * 0.6, to = cue.otra ?? d * 0.85;
    ped(DUO2);
    P(refillB, t, 0.05, 0.8); A(refillB, -0.55, 0.18, 0);
    if (t > tb - 0.3) { P(refTag, t, tb - 0.3, 0.75); A(refTag, -0.55, 1.95, 0.3); }
    bot(ROSA, 0.6, 0.3, 0.45, T, { look: [-0.6, 0.4], rotY: -0.4, mood: 'smile', hop: t > tr - 0.3 ? hopF(T, 4, 0.12) : 0 });
    if (t > tr - 0.3 && t < to - 0.3) setPuffs(pour, T, DUO2.clone().add(V(0.1, 1.6, 0.2)), 1.2, -0.4, 0.05, 6);
    if (t > to - 0.3) { boxR.visible = true; boxR.scale.setScalar(0.35); A(boxR, 0, 0.18, 0.7); xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0, 0.8, 0.9); }
    return shot('g5', 7.2, 1.2);
  },
  ojo(t, d, cue, T) {
    const th = cue.hecho ?? d * 0.15, ts = cue.sellada ?? d * 0.55, te = cue.embudo ?? d * 0.8;
    if (t >= th && t < ts - 0.12) { ped(DUO2); ped(DUO3, true);
      bot(AMBAR, 0, 0.2, 0.42, T, { look: [0, 0.3], mood: 'smile', armL: 1.8 }); AMBAR.userData.cap.position.y = AMBAR.userData.cap.userData.y0 + 0.25 * Math.abs(Math.sin(T * 2)); check.visible = true; check.scale.setScalar(0.25); A(check, 0.7, 1.2, 0.3);
      bot(CITRO, 0, 0.2, 0.42, T, { look: [0, 0.3], mood: 'frown', brow: 0.5 }, DUO3); xMark.visible = true; xMark.scale.setScalar(0.25); A(xMark, 0.7, 1.2, 0.3, DUO3);
      return splitShot('g1', 'g4', 7.6, 0.8); }
    ped(DUO2);
    if (t < th) { bot(OUD, 0, 0.3, 0.5, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.5, brow: 0.6, armR: 2.4 }); return shot('g6', 7.0, 1.3); }
    if (t < te - 0.3) { bot(CITRO, 0, 0.3, 0.5, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.9, eye: 1.3, shake: T }); xMark.visible = true; xMark.scale.setScalar(0.4); A(xMark, 0.7, 1.4, 0.4); return shot('g4', 7.0, 1.3); }
    bot(ROSA, -0.1, 0.3, 0.5, T, { look: [0.3, 0.6], rotY: 0.2, mood: 'smile' }); P(funnel, t, te - 0.3, 0.8); A(funnel, -0.1, 2.15, 0.3); setPuffs(pour, T, DUO2.clone().add(V(-0.1, 2.3, 0.3)), 1.4, -0.3, 0.03, 6);
    return shot('g5', 7.2, 1.4);
  },
  mugler(t, d, cue, T) {
    const ta = cue.anio ?? d * 0.3, tf = cue.fuentes ?? d * 0.5, th = cue.hoy ?? d * 0.85;
    ped(DUO2);
    if (t < tf - 0.3) { bot(AMBAR, -0.5, 0.3, 0.5, T, { look: [0.5, 0.4], rotY: 0.3, mood: 'o', mouthOpen: 0.5, eye: 1.2 }); if (t > ta - 0.3) { P(tag1992, t, ta - 0.3, 1.0); A(tag1992, 0.5, 1.6, 0.3); } return shot('g3', 7.0, 1.3); }
    if (t < th - 0.3) { P(fountain, t, tf - 0.3, 0.9); A(fountain, 0, 0.18, -0.2); setPuffs(pour, T, DUO2.clone().add(V(0, 1.8, -0.2)), 1.0, -0.6, 0.3, 8); bot(OUD, -0.85, 0.5, 0.35, T, { look: [0.6, 0.3], rotY: 0.5, mood: 'smile', armR: 1.4 }); bot(MINI, 0.85, 0.5, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'smile', hop: hopF(T, 4, 0.12) });
      return shot('g6', 7.2, 1.2); }
    [ROSA, AMBAR, AQUA].forEach((ch, i) => bot(ch, -0.8 + i * 0.8, 0.2, 0.38, T, { look: [0, 0.3], mood: 'smile', hop: hopF(T + i, 4, 0.1) })); refillB.visible = true; refillB.scale.setScalar(0.5); A(refillB, 0, 0.18, -0.7);
    return shot('g1', 7.2, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    bot(AQUA, -0.5, 0.3, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); refillB.visible = true; refillB.scale.setScalar(0.6); A(refillB, 0.6, 0.18, 0.2);
    const tr = cue.rellenarias ?? d * 0.5; if (t > tr - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.4); }
    return shot('g1', 7.0, 1.2);
  },
};
const _resetG6 = resetWorld;
resetWorld = function () { _resetG6(); CAST.forEach(c => { c.userData.nose.visible = false; c.userData.body.scale.set(1, 1, 1); }); AMBAR.userData.cap.position.y = AMBAR.userData.cap.userData.y0; };
