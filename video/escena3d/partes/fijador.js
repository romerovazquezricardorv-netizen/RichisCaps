// ================================================================== ¿QUÉ ES EL FIJADOR? (personajes-frasco)
Object.assign(PALG, { j1: [0xffd23a, 0xff8a3a], j2: [0x7ad0ff, 0x3a8ae0], j3: [0xe8c890, 0xa8784a], j4: [0xff8a5a, 0xc04a2a], j5: [0xff9ad0, 0xe0508a], j6: [0xc89aff, 0x7a4ad8], j7: [0x9ae08a, 0x3aa05a] });
const shopE = shopG(0xfff0d0, ['ESENCIAS', '']);
const fixB = bottleG(0xffe08a, 'FIJADOR');
const anchor = add((() => { const g = new THREE.Group(); const m = 0x5a6a8a; g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 10), m, 0, 0.8, 0)); g.add(mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 16), m, 0, 1.5, 0));
  g.add(mesh(new THREE.BoxGeometry(0.6, 0.08, 0.08), m, 0, 1.2, 0)); const arc = mesh(new THREE.TorusGeometry(0.45, 0.07, 8, 24, Math.PI), m, 0, 0.55, 0); arc.rotation.z = Math.PI; g.add(arc);
  [-1, 1].forEach(s => { const c = mesh(new THREE.ConeGeometry(0.12, 0.25, 8), m, s * 0.45, 0.6, 0); c.rotation.z = -s * 0.6; g.add(c); }); return g; })());
const fastP = puffSet(10, 0xfff2a0, 0.1), slowP = puffSet(6, 0xd8a060, 0.13);
const whaleF = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.6, 18, 12), 0x5a6a8a); b.scale.set(1.8, 0.9, 0.9); g.add(b); const t = mesh(new THREE.ConeGeometry(0.3, 0.5, 4), 0x5a6a8a, -1.2, 0.15, 0); t.rotation.z = Math.PI / 2; g.add(t);
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, 0.85, 0.15, s * 0.35))); return g; })());
const deerF = add(grp(mesh(new THREE.CapsuleGeometry(0.2, 0.6, 6, 12), 0xb07a4a, 0, 0.55, 0).rotateZ(Math.PI / 2), mesh(new THREE.SphereGeometry(0.18, 12, 10), 0xb07a4a, 0.5, 0.78, 0), ...[[-0.25, 0.12], [0.25, 0.12], [-0.25, -0.12], [0.25, -0.12]].map(([x, z]) => mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), 0x8a5a34, x, 0.2, z))));
const labF = flaskG(0x9ae08a);
const limF6 = add(ING.limon()), vanF6 = add(ING.vainilla());
const jar6 = add(grp(mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.45, 24), 0xffffff, 0, 0.22, 0), mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.15, 24), 0xff9ad0, 0, 0.52, 0)));
const tagsH = [['ÁMBAR GRIS', ''], ['ALMIZCLE', ''], ['BENJUÍ', '']].map(l => plaqueG(l, '#ffffff', '#111111', 0.9, 0.4));
const SCENES = {
  gancho(t, d, cue, T) {
    const tf = cue.fijador ?? d * 0.35, tq = cue.quees ?? d * 0.6;
    ped(DUO2);
    shopE.visible = true; shopE.scale.setScalar(0.6); A(shopE, 0, 0.18, -0.6);
    bot(AMBAR, -0.6, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: t > tf - 0.3 ? 2.0 : 0.6 });
    if (t > tf - 0.3) { P(fixB, t, tf - 0.3, 0.25); A(fixB, -0.1, 0.18, 0.6); }
    bot(ROSA, 0.65, 0.5, 0.4, T, { look: [-0.6, 0.2], rotY: -0.4, mood: t > tq - 0.2 ? 'o' : 'smile', mouthOpen: 0.5, brow: t > tq - 0.2 ? 0.6 : 0 });
    if (t > tq - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0.65, 1.6, 0.6); }
    return shot('j1', 7.2, 1.2);
  },
  que(t, d, cue, T) {
    const tr = cue.rapido ?? d * 0.3, ta = cue.ancla ?? d * 0.8;
    ped(DUO2);
    if (t < ta - 0.3) { bot(CITRO, -0.55, 0.3, 0.45, T, { look: [0, 0.6], rotY: 0.3, mood: 'o', mouthOpen: 0.6 }); setPuffs(fastP, T, DUO2.clone().add(V(-0.55, 1.4, 0.2)), 1.2, 1.4, 0.5);
      bot(AMBAR, 0.55, 0.3, 0.45, T, { look: [0, 0.5], rotY: -0.3, mood: 'smile' }); setPuffs(slowP, T, DUO2.clone().add(V(0.55, 1.4, 0.2)), 0.2, 0.6, 0.3);
      if (t > tr - 0.3) { clock.visible = true; clock.scale.setScalar(0.25); A(clock, 0, 2.0, 0.2); clock.userData.hand.rotation.z = -T * 6; } return shot('j2', 7.2, 1.3); }
    P(anchor, t, ta - 0.3, 0.9); A(anchor, 0.55, 0.18, 0.1); anchor.rotation.z = 0.1 * Math.sin(T * 2);
    bot(AMBAR, -0.45, 0.3, 0.5, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', armR: 1.6 });
    return shot('j2', 7.0, 1.2);
  },
  historia(t, d, cue, T) {
    const ta = cue.ambargris ?? d * 0.25, tb = cue.ballena ?? d * 0.5, tl = cue.laboratorio ?? d * 0.75;
    ped(DUO2);
    if (t < tb - 0.3) { resin5.forEach((r, i) => { P(r, t, 0.1 + i * 0.1, 1.5); A(r, -0.8 + i * 0.5, 0.35, 0.3); r.rotation.y = T + i; });
      tagsH.forEach((g, i) => { P(g, t, [cue.ambargris, cue.almizcle, cue.benjui][i] - 0.2, 0.85); A(g, -0.65 + i * 0.65, 1.7 - (i % 2) * 0.4, 0.4); }); return shot('j3', 7.2, 1.2); }
    if (t < tl - 0.3) { P(whaleF, t, tb - 0.3, 0.5); A(whaleF, -0.55, 0.55, 0); P(deerF, t, (cue.venado ?? tb + 1) - 0.3, 0.9); A(deerF, 0.7, 0.18, 0.2); return shot('j2', 7.2, 1.1); }
    P(labF, t, tl - 0.3, 1.0); A(labF, -0.5, 0.18, 0.2); bot(MINI, 0.55, 0.4, 0.4, T, { look: [-0.6, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.1) });
    if (t > (cue.animales ?? d) - 0.3) { setHearts(t, DUO2.clone().add(V(0, 1.2, 0.3)), (cue.animales ?? d) - 0.3, 4, 0.5); }
    return shot('j7', 7.0, 1.2);
  },
  milagros(t, d, cue, T) {
    const tc = cue.citrico ?? d * 0.3, tm = cue.moleculas ?? d * 0.6, tl = cue.ligeras ?? d * 0.75;
    if (t >= tc && t < tm - 0.12) { ped(DUO2); ped(DUO3, true);
      P(limF6, t, tc, 0.8); A(limF6, 0.4, 0.6, 0.2); bot(CITRO, -0.45, 0.2, 0.42, T, { look: [0.6, 0], rotY: 0.4, mood: 'frown', brow: 0.5 }); clock.visible = true; clock.scale.setScalar(0.22); A(clock, 0.4, 1.3, 0.2); clock.userData.hand.rotation.z = -T * 8;
      P(vanF6, t, tc + 0.2, 0.8); A(vanF6, 0.4, 0.6, 0.2, DUO3); bot(AMBAR, -0.45, 0.2, 0.42, T, { look: [0.6, 0], rotY: 0.4, mood: 'smile' }, DUO3);
      return splitShot('j7', 'j3', 7.6, 0.8); }
    ped(DUO2);
    if (t < tc) { bot(ROSA, -0.3, 0.3, 0.5, T, { look: [0.5, 0.6], rotY: 0.3, mood: 'o', mouthOpen: 0.7, eye: 1.3 }); P(fixB, t, 0.1, 0.3); A(fixB, 0.6, 0.18, 0.3); spin(fixB, T); xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.6, 1.3, 0.5); return shot('j4', 7.0, 1.2); }
    setPuffs(fastP, T, DUO2.clone().add(V(-0.5, 0.6, 0.2)), 1.3, 2.0, 0.4); setPuffs(slowP, T, DUO2.clone().add(V(0.5, 0.4, 0.2)), 0.15, 0.4, 0.3);
    P(lightTag, t, tl - 0.3, 0.75); A(lightTag, -0.5, 0.5, 0.5); P(heavyTag, t, (cue.pesadas ?? tl + 1) - 0.3, 0.75); A(heavyTag, 0.5, 0.25, 0.6);
    return shot('j6', 7.0, 1.2);
  },
  casa(t, d, cue, T) {
    const th = cue.hidratada ?? d * 0.2, tc = cue.crema ?? d * 0.4, tf = cue.frotes ?? d * 0.65, tr = cue.ropa ?? d * 0.88;
    ped(DUO2);
    if (t < tf - 0.3) { bot(ROSA, -0.45, 0.3, 0.5, T, { look: [0.6, 0.1], rotY: 0.4, mood: 'smile', eye: t > th ? 0.7 : 1, blink: 0.6 });
      if (t > tc - 0.3) { P(jar6, t, tc - 0.3, 0.8); A(jar6, 0.55, 0.18, 0.3); } if (t > th - 0.3) setHearts(t, DUO2.clone().add(V(-0.45, 1.3, 0.4)), th - 0.3, 3, 0.3); return shot('j5', 7.0, 1.2); }
    bot(CITRO, 0, 0.3, 0.5, T, { look: [0, 0], mood: t < tr - 0.3 ? 'frown' : 'smile', armL: t < tr - 0.3 ? 1.2 + 0.3 * Math.sin(T * 14) : 0.3, armR: t < tr - 0.3 ? 1.2 - 0.3 * Math.sin(T * 14) : 0.3 });
    if (t < tr - 0.3) { thermo.visible = true; thermo.scale.setScalar(0.45); A(thermo, 0.75, 0.18, 0.2); thermo.userData.fill.scale.y = 1.6; xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0, 1.6, 0.6); }
    else { check.visible = true; check.scale.setScalar(0.3); A(check, 0.7, 1.5, 0.4); }
    return shot('j4', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    bot(AMBAR, -0.5, 0.3, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.6 }); P(fixB, t, 0.1, 0.25); A(fixB, 0.55, 0.18, 0.3); spin(fixB, T);
    const tp = cue.pones ?? d * 0.5; if (t > tp - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.4); }
    return shot('j1', 7.0, 1.2);
  },
};
const lightTag = plaqueG(['LIGERAS:', 'se van'], '#ffffff', '#111111', 0.9, 0.5), heavyTag = plaqueG(['PESADAS:', 'se quedan'], '#ffffff', '#111111', 0.9, 0.5);
const _resetJ6 = resetWorld;
resetWorld = function () { _resetJ6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
