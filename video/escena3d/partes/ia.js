// ================================================================== PERFUMES HECHOS CON IA (personajes-frasco)
Object.assign(PALG, { i1: [0x7ad0ff, 0x3a5ad8], i2: [0x9ae08a, 0x3aa05a], i3: [0xc89aff, 0x7a4ad8], i4: [0xffd23a, 0xff8a3a], i5: [0xff9ad0, 0xe0508a], i6: [0x38d8ff, 0x1a3a8a] });
const robot = add((() => { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.2, 1.0, 0.9, 4, 0.15), 0xb8c4d8, 0, 0.7, 0, { metalness: 0.4 })); const scr = mesh(new RoundedBoxGeometry(0.95, 0.6, 0.05, 3, 0.08), 0x1a2a4a, 0, 0.75, 0.46); g.add(scr);
  const eyesR = [-1, 1].map(s => { const e = mesh(new THREE.SphereGeometry(0.09, 12, 10), 0x38f2ff, s * 0.2, 0.78, 0.5, { emissive: 0x38f2ff, emissiveIntensity: 0.6 }); g.add(e); return e; });
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), 0x8a96a6, 0, 1.35, 0)); const bulb = mesh(new THREE.SphereGeometry(0.08, 10, 8), 0xff3a4a, 0, 1.55, 0, { emissive: 0xff0000, emissiveIntensity: 0.5 }); g.add(bulb);
  [-1, 1].forEach(s => { const a = mesh(new THREE.CapsuleGeometry(0.08, 0.4, 4, 8), 0xb8c4d8, s * 0.72, 0.6, 0); a.rotation.z = s * 0.4; g.add(a); }); g.add(mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.25, 16), 0x6a7a8a, 0, 0.12, 0));
  g.userData = { eyesR, bulb }; return g; })());
const ibmTag = plaqueG(['CASA DE FRAGANCIAS', '+ IBM'], '#ffffff', '#1a3a8a', 1.2, 0.6), brTag = plaqueG(['BRASIL', '2019'], '#3ac06a', '#ffffff', 0.9, 0.5);
const formulasR = Array.from({ length: 14 }, (_, i) => add(plaque([['RECETA', '#' + (100 + i * 37)][0], '#' + (100 + i * 37)], '#ffffff', '#111111', 0.5, 0.3)));
const newB = bottleG(0x9b6bff, 'NUEVO');
const mapDots = Array.from({ length: 24 }, (_, i) => add(mesh(new THREE.SphereGeometry(0.06, 8, 6), [0xff3bd4, 0x38f2ff, 0xffd23a, 0x3ac06a][i % 4], 0, 0, 0, { emissive: [0xff3bd4, 0x38f2ff, 0xffd23a, 0x3ac06a][i % 4], emissiveIntensity: 0.4 })));
const phoneI = add(grp(mesh(new RoundedBoxGeometry(0.75, 1.4, 0.08, 3, 0.1), 0x1a1622, 0, 0.7, 0), mesh(new THREE.BoxGeometry(0.62, 1.15, 0.02), 0x2a3a6a, 0, 0.72, 0.05)));
const smellMsg = puffSet(10, 0xff9ad0, 0.1);
const molI = moleculeG([0x9b6bff, 0x38f2ff, 0xffffff]);
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.computadora ?? d * 0.4;
    ped(DUO2);
    if (t < tc - 0.3) { bot(ROSA, 0, 0.3, 0.55, T, { look: [0, 0.6], mood: 'smile', eye: 0.8 }); sprayFrom(ROSA, t, 0.2, V(0.5, 1, 0.3)); return shot('i5', 7.0, 1.4); }
    P(robot, t, tc - 0.3, 0.9); A(robot, -0.4, 0.18, 0); robot.userData.bulb.material.emissiveIntensity = 0.3 + 0.5 * Math.abs(Math.sin(T * 6));
    P(newB, t, tc, 0.3); A(newB, 0.6, 0.18, 0.4); spin(newB, T); setSparks(T, DUO2.clone().add(V(0.6, 0.3, 0.4)), 0.5, 1.2, 0xc89aff, 0.6);
    return shot('i6', 7.0, 1.2);
  },
  brasil(t, d, cue, T) {
    const tb = cue.brasil ?? d * 0.3, ti = cue.ibm ?? d * 0.55, ta = cue.aprendio ?? d * 0.75;
    ped(DUO2);
    if (t < ta - 0.3) { P(brTag, t, 0.1, 0.8); A(brTag, -0.55, 2.0, 0.2); bot(CITRO, -0.55, 0.3, 0.45, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', hop: hopF(T, 4, 0.1) });
      if (t > ti - 0.3) { P(ibmTag, t, ti - 0.3, 0.75); A(ibmTag, 0.5, 1.95, 0.2); P(robot, t, ti - 0.2, 0.55); A(robot, 0.55, 0.18, 0); } return shot('i2', 7.2, 1.3); }
    P(robot, t, 0, 0.7); A(robot, 0, 0.18, 0);
    formulasR.forEach((f, i) => { const a = i / 14 * 6.28 + T * 0.5; f.visible = true; f.scale.setScalar(0.9); A(f, Math.cos(a) * 1.1, 1.3 + Math.sin(a * 2) * 0.5, Math.sin(a) * 0.5); f.lookAt(camera.position); });
    return shot('i6', 7.4, 1.3);
  },
  nohuele(t, d, cue, T) {
    const tf = cue.formulas ?? d * 0.3, tc = cue.combinaciones ?? d * 0.55, to = cue.ocurrido ?? d * 0.85;
    ped(DUO2);
    if (t < tf - 0.3) { P(robot, t, 0, 0.75); A(robot, 0, 0.18, 0); xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0, 1.6, 0.5); bot(AQUA, 0.95, 0.6, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.6 }); return shot('i1', 7.0, 1.2); }
    if (t < to - 0.3) { robot.visible = true; robot.scale.setScalar(0.6); A(robot, -0.6, 0.18, 0); formulasR.forEach((f, i) => { if (i > 7) return; const k = clamp((t - tf + 0.3 - i * 0.15) / 0.6); f.visible = k > 0; f.scale.setScalar(0.8); A(f, lerp(1.2, -0.6, k), 1.6 + (i % 3) * 0.2 - k * 0.6, 0.3); });
      if (t > tc - 0.3) { P(molI, t, tc - 0.3, 0.45); A(molI, 0.6, 1.3, 0.3); molI.rotation.y = T; } return shot('i3', 7.2, 1.3); }
    P(newB, t, to - 0.3, 0.32); A(newB, 0.3, 0.18, 0.2); spin(newB, T); bot(ROSA, -0.6, 0.4, 0.42, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'o', mouthOpen: 0.8, eye: 1.35 });
    return shot('i3', 7.0, 1.2);
  },
  perfumista(t, d, cue, T) {
    const tp = cue.propone ?? d * 0.25, th = cue.herramienta ?? d * 0.8;
    ped(DUO2);
    if (t < tp) { bot(AMBAR, 0, 0.3, 0.55, T, { look: [0, 0.3], mood: 'smile', armR: 2.2 }); return shot('i4', 7.0, 1.3); }
    robot.visible = true; robot.scale.setScalar(0.55); A(robot, -0.6, 0.18, 0); bot(AMBAR, 0.55, 0.2, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', eye: 0.8 }); AMBAR.userData.nose.visible = true;
    if (t < th - 0.3) { newB.visible = true; newB.scale.setScalar(0.18); A(newB, 0, 0.3 + 0.1 * Math.sin(T * 3), 0.6); }
    else { check.visible = true; check.scale.setScalar(0.3); A(check, 0.55, 1.65, 0.4); }
    return shot('i4', 7.2, 1.2);
  },
  mapa(t, d, cue, T) {
    const tm = cue.mapa ?? d * 0.15, tf = cue.forma ?? d * 0.4, ti = cue.internet ?? d * 0.6, tim = cue.imagina ?? d * 0.85;
    ped(DUO2);
    if (t < ti - 0.3) { globe5.visible = true; globe5.scale.setScalar(0.8); A(globe5, 0, 1.3, -0.2); globe5.rotation.y = T * 0.4;
      mapDots.forEach((m, i) => { const a = i * 2.4 + T * 0.4, b = (i * 1.3) % 3.14 - 1.57; m.visible = t > tm - 0.3 + i * 0.03; A(m, Math.cos(a) * Math.cos(b) * 0.62, 1.3 + Math.sin(b) * 0.62, Math.sin(a) * Math.cos(b) * 0.62 - 0.2); });
      if (t > tf - 0.3) { P(molI, t, tf - 0.3, 0.4); A(molI, 0.85, 0.6, 0.4); molI.rotation.y = T; } return shot('i6', 7.2, 1.3); }
    P(phoneI, t, ti - 0.3, 0.9); A(phoneI, -0.1, 0.4, 0.3); setPuffs(smellMsg, T, DUO2.clone().add(V(-0.1, 1.2, 0.4)), 0.5, 0.8, 0.4);
    bot(ROSA, 0.75, 0.4, 0.4, T, { look: [-0.6, 0.3], rotY: -0.5, mood: t > tim - 0.2 ? 'smile' : 'o', mouthOpen: 0.6, eye: 0.8 }); ROSA.userData.nose.visible = true;
    if (t > tim - 0.2) setHearts(t, DUO2.clone().add(V(0.75, 1.3, 0.4)), tim - 0.2, 3, 0.3);
    return shot('i5', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    robot.visible = true; robot.scale.setScalar(0.55); A(robot, 0.55, 0.18, 0); robot.userData.bulb.material.emissiveIntensity = 0.3 + 0.5 * Math.abs(Math.sin(T * 6));
    bot(ROSA, -0.5, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.5 });
    const tp = cue.pondrias ?? d * 0.5; if (t > tp - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.75, 0.4); }
    return shot('i1', 7.0, 1.2);
  },
};
const _resetI6 = resetWorld;
resetWorld = function () { _resetI6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
