// ================================================================== CLEOPATRA Y EL PERFUME DE EGIPTO
Object.assign(PALG, { g1: [0xffd23a, 0xe0a020], g2: [0xffc070, 0xc0703a], g3: [0x7ad0ff, 0x3a8ae0], g4: [0xc89aff, 0x7a4ad8], g5: [0xe8c890, 0xa8784a], g6: [0xff9ad0, 0xe0508a], g7: [0x9ae08a, 0x3aa05a] });
const wig5 = add(grp(mesh(new THREE.SphereGeometry(0.82, 20, 14, 0, Math.PI * 2, 0, Math.PI / 1.7), 0x1a1a2a, 0, 0, -0.05), mesh(new THREE.TorusGeometry(0.8, 0.06, 8, 24), 0xffc83a, 0, 0.05, 0, { metalness: 0.7 }).rotateX(Math.PI / 2), mesh(new THREE.SphereGeometry(0.1, 10, 8), 0x3a8ae0, 0, 0.1, 0.8)));
function cleoOn(b, s) { wig5.visible = true; wig5.scale.setScalar(s); wig5.position.copy(b.position).add(V(0, 1.75 * s + b.userData.body.position.y * s, 0)); wig5.rotation.y = b.rotation.y; }
const nile = add(mesh(new RoundedBoxGeometry(2.6, 0.15, 1.0, 3, 0.05), 0x3a8ae0, 0, 0.08, 0, { roughness: 0.1 }));
const sand = slabG(0xe8c890, 2.6, 1.5, 0.12);
const amph = [amphoraG(0xc0703a), amphoraG(0xb0602a), amphoraG(0xd0804a)];
const mummy = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.3, 0.9, 8, 14), 0xf2ead0, 0, 0.75, 0); g.add(b); for (let i = 0; i < 6; i++) { const r = mesh(new THREE.TorusGeometry(0.31, 0.025, 6, 20), 0xd8c8a0, 0, 0.4 + i * 0.15, 0); r.rotation.x = Math.PI / 2 + (i % 2 ? 0.15 : -0.15); g.add(r); }
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x1a1a1a, s * 0.1, 1.3, 0.27))); return g; })());
const crown = add(grp(...[0, 1, 2, 3, 4].map(i => mesh(new THREE.ConeGeometry(0.08, 0.3, 6), 0xffc83a, -0.3 + i * 0.15, 0.15, 0, { metalness: 0.7 })), mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 20), 0xffc83a, 0, 0, 0, { metalness: 0.7 })));
const sailP = puffSet(10, 0xff9ad0, 0.1);
const lab5 = add(grp(mesh(new THREE.BoxGeometry(2.0, 0.08, 0.9), 0xd8d8e0, 0, 0.75, 0), mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), 0x8a8a9a, -0.9, 0.37, 0.35), mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), 0x8a8a9a, 0.9, 0.37, 0.35)));
const tagGr = cartel(['RECETA', 'EN GRIEGO'], 1.2, 0.7), tagEp = cartel(['EL MÁS FAMOSO', 'DE SU ÉPOCA'], 1.4, 0.7);
const oldB = add(grp(mesh(new THREE.SphereGeometry(0.3, 16, 12), 0x3a9ab0, 0, 0.35, 0, { roughness: 0.3 }), mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.3, 12), 0x3a9ab0, 0, 0.75, 0), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 12), 0xffc83a, 0, 0.92, 0, { metalness: 0.7 })));
const modB = bottleG(0xc0703a, 'MIRRA');
const ancP = puffSet(8, 0xe0a050, 0.09);
const SCENES = {
  gancho(t, d, cue, T) {
    const ta = cue.arqueologos ?? d * 0.6;
    ped(DUO2);
    P(pyramid5, t, 0.05, 0.7); A(pyramid5, 0.6, 0.18, -0.5);
    bud(pal, -0.4, 0.3, 0.5, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile', eye: 0.8 }); cleoOn(pal, 0.5); setPuffs(sailP, T, DUO2.clone().add(V(-0.4, 1.0, 0.3)), 0.3, 0.8, 0.4, 6);
    if (t > ta - 0.3) { P(shovel5, t, ta - 0.3, 0.8); A(shovel5, 1.0, 0.18, 0.5); shovel5.rotation.z = 0.3; }
    return shot('g1', 7.2, 1.2);
  },
  egipto(t, d, cue, T) {
    const tdi = cue.dioses ?? d * 0.3, tc = cue.cuerpo ?? d * 0.45, tp = cue.presumir ?? d * 0.6, tm = cue.momias ?? d * 0.8;
    ped(DUO2);
    if (t < tm - 0.3) { P(burnerE, t, 0.05, 0.9); A(burnerE, -0.7, 0.18, 0.2); setPuffs(ancP, T, DUO2.clone().add(V(-0.7, 0.8, 0.2)), 0.35, 1.2, 0.3);
      if (t > tc - 0.3) { bud(pal, 0.4, 0.2, 0.45, T, { look: [-0.4, 0.2], rotY: -0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); cleoOn(pal, 0.45); }
      if (t > tp - 0.3) { P(crown, t, tp - 0.3, 0.6); A(crown, 0.4, 1.55, 0.2); }
      return shot('g2', 7.0, 1.1); }
    P(mummy, t, tm - 0.3, 0.8); A(mummy, 0, 0.18, 0.1); setPuffs(ancP, T, DUO2.clone().add(V(0, 0.9, 0.3)), 0.3, 1.0, 0.4, 6);
    P(amph[0], t, tm - 0.2, 0.8); A(amph[0], -0.75, 0.18, 0.3);
    return shot('g5', 7.0, 1.1);
  },
  velas(t, d, cue, T) {
    const tv = cue.velas ?? d * 0.4, tw = cue.vientos ?? d * 0.8;
    ped(DUO2);
    nile.visible = true; A(nile, 0, 0.18, 0.1);
    P(boat5, t, 0.05, 0.75); A(boat5, -0.1 + 0.1 * Math.sin(T * 0.6), 0.25 + 0.03 * Math.sin(T * 2), 0.1);
    bud(pal, -0.5, 0.1, 0.3, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile' }); pal.position.y += 0.2; cleoOn(pal, 0.3);
    if (t > tv - 0.3) setPuffs(sailP, T, DUO2.clone().add(V(0.1, 1.0, 0.1)), 0.35, 1.0, 0.6);
    if (t > tw - 0.3) setHearts(t, DUO2.clone().add(V(0.6, 1.4, 0.2)), tw - 0.3, 5, 0.6);
    return shot('g3', 7.2, 1.1);
  },
  mendes(t, d, cue, T) {
    const tm = cue.mendes ?? d * 0.3, tt = cue.taller ?? d * 0.75;
    ped(DUO2);
    if (t < tt - 0.5) { sand.visible = true; A(sand, 0, 0.18, 0); P(pyramid5, t, 0.05, 0.55); A(pyramid5, -0.6, 0.25, -0.3); amph.forEach((a, i) => { P(a, t, tm - 0.3 + i * 0.12, 0.6); A(a, 0.3 + i * 0.35, 0.25, 0.3 - (i % 2) * 0.3); }); return shot('g5', 7.2, 1.1); }
    sand.visible = true; A(sand, 0, 0.18, 0); P(shovel5, t, tt - 0.5, 0.8); A(shovel5, -0.7, 0.25, 0.3); shovel5.rotation.z = 0.4 + 0.2 * Math.sin(T * 5);
    amph.forEach((a, i) => { P(a, t, tt - 0.3 + i * 0.15, 0.55); A(a, 0.05 + i * 0.4, 0.25, 0.2); a.rotation.z = i === 1 ? 0.6 : 0; });
    bud(you, 0.9, 0.6, 0.32, T, { look: [-0.6, 0.0], rotY: -0.5, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    return shot('g5', 7.2, 1.0);
  },
  receta(t, d, cue, T) {
    const tg = cue.griego ?? d * 0.1, tr = cue.recrearon ?? d * 0.3, ts = [cue.datil ?? d * 0.45, cue.mirra ?? d * 0.6, cue.canela ?? d * 0.72, cue.pino ?? d * 0.85];
    ped(DUO2);
    if (t < tr - 0.2) { P(tagGr, t, tg - 0.3, 0.85); A(tagGr, 0, 1.6, 0.2); P(scrollE, t, tg - 0.2, 0.8); A(scrollE, 0, 0.3, 0.3); return shot('g4', 7.0, 1.1); }
    P(lab5, t, tr - 0.2, 0.9); A(lab5, 0, 0.18, -0.2);
    dates5.forEach((o, i) => { if (t > ts[0] - 0.3) { P(o, t, ts[0] - 0.3 + i * 0.05, 0.8); A(o, -0.8 + (i % 3) * 0.12, 0.95, 0.0 + Math.floor(i / 3) * 0.12); } });
    if (t > ts[1] - 0.3) resin5.forEach((o, i) => { P(o, t, ts[1] - 0.3 + i * 0.05, 1); A(o, -0.3 + (i % 2) * 0.15, 0.93, 0.0 + Math.floor(i / 2) * 0.12); });
    if (t > ts[2] - 0.3) cinnamon5.forEach((o, i) => { P(o, t, ts[2] - 0.3 + i * 0.08, 0.8); A(o, 0.25 + i * 0.12, 0.95, 0.05); o.rotation.z = Math.PI / 2; o.rotation.y = 0.3; });
    if (t > ts[3] - 0.3) { P(pineCone, t, ts[3] - 0.3, 0.7); A(pineCone, 0.75, 0.88, 0.05); }
    return shot('g4', 7.0, 1.0);
  },
  olor(t, d, cue, T) {
    const ti = cue.intenso ?? d * 0.4, tdu = cue.duraba ?? d * 0.75;
    ped(DUO2);
    P(oldB, t, 0.05, 0.9); A(oldB, 0.5, 0.18, 0.3); setPuffs(ancP, T, DUO2.clone().add(V(0.5, 1.1, 0.3)), 0.3, 0.9, 0.4);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: t > ti - 0.3 ? 'o' : 'smile', mouthOpen: 0.6, eye: t > ti - 0.3 ? 1.3 : 0.8 }); you.userData.nose.visible = true;
    if (t > tdu - 0.3) { clock.visible = true; clock.scale.setScalar(0.3); A(clock, -0.5, 1.75, 0.3); clock.userData.hand.rotation.z = -T * 3; }
    return shot('g6', 7.0, 1.2);
  },
  ojo(t, d, cue, T) {
    const tn = cue.nadie ?? d * 0.2, te = cue.epoca ?? d * 0.55;
    ped(DUO2);
    bud(pal, -0.4, 0.3, 0.5, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile' }); cleoOn(pal, 0.5);
    if (t < te - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.4); A(qMark, 0.6, 1.5, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    else { P(oldB, t, te - 0.3, 0.8); A(oldB, 0.6, 0.18, 0.3); P(tagEp, t, te - 0.2, 0.75); A(tagEp, 0.4, 1.85, 0.3); }
    return shot('g4', 7.0, 1.2);
  },
  hoy(t, d, cue, T) {
    ped(DUO2); ped(DUO3, true);
    oldB.visible = true; oldB.scale.setScalar(0.8); A(oldB, -0.3, 0.18, 0); amph[0].visible = true; amph[0].scale.setScalar(0.6); A(amph[0], 0.5, 0.18, 0);
    modB.visible = true; modB.scale.setScalar(0.3); A(modB, -0.3, 0.18, 0, DUO3); spin(modB, T); cinnamon5[0].visible = true; cinnamon5[0].scale.setScalar(0.8); A(cinnamon5[0], 0.55, 0.3, 0.2, DUO3); cinnamon5[0].rotation.z = Math.PI / 2;
    return splitShot('g5', 'g6', 7.8, 0.8);
  },
  final(t, d, cue, T) {
    const tp = cue.pondrias ?? d * 0.3, tt = cue.tuyo ?? d * 0.75;
    ped(DUO2);
    P(oldB, t, 0.05, 0.75); A(oldB, -0.1, 0.18, 0.3);
    bud(pal, -0.8, 0.3, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); cleoOn(pal, 0.4);
    if (t > tt - 0.3) { P(modB, t, tt - 0.3, 0.28); A(modB, 0.7, 0.18, 0.3); }
    if (t > tp) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.3, 1.6, 0.3); }
    return shot('g1', 7.0, 1.1);
  },
};
const burnerE = add(grp(mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.3, 16), 0xc08a3a, 0, 0.15, 0, { metalness: 0.5 }), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8), 0xc08a3a, 0, 0.45, 0, { metalness: 0.5 }), mesh(new THREE.CylinderGeometry(0.25, 0.15, 0.12, 14), 0xc08a3a, 0, 0.7, 0, { metalness: 0.5 })));
const scrollE = add((() => { const g = new THREE.Group(); const p = plaque(['ΜΥΡΡΑ', 'ΚΙΝΝΑΜΩΜΟΝ'], '#f2e0b0', '#5a3a1a', 1.2, 0.9); p.position.y = 0.6; g.add(p);
  [-1, 1].forEach(s => { const r = mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 12), 0xc8a060, 0, 0.6 + s * 0.47, 0.02); r.rotation.z = Math.PI / 2; g.add(r); }); return g; })());
const pineCone = add(grp(...Array.from({ length: 4 }, (_, i) => mesh(new THREE.ConeGeometry(0.15 - i * 0.03, 0.12, 8), 0x8a5a34, 0, i * 0.08, 0))));
const _resetG = resetWorld;
resetWorld = function () { _resetG(); you.userData.nose.visible = false; amph.forEach(a => a.rotation.z = 0); cinnamon5.forEach(c => c.rotation.set(0, 0, 0)); };
