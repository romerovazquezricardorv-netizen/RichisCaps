// ================================================================== ¿POR QUÉ HUELE LA LLUVIA?
Object.assign(PALG, { l1: [0x9ab8d8, 0x5a7aa8], l2: [0xffd23a, 0xff8a3a], l3: [0xc8a070, 0x8a5a34], l4: [0x7ad0ff, 0x3a8ae0], l5: [0x8a8aa8, 0x3a3a5a], l6: [0xffb06a, 0xc0603a], l7: [0xc89aff, 0x7a4ad8], l8: [0x9ae08a, 0x3aa05a] });
const rainCloud = cloudG(0xe8ecf4), darkCloud = cloudG(0x6a6a80), darkCloud2 = cloudG(0x7a7a90);
const soil = slabG(0xa8784a, 2.4, 1.4, 0.2), wetSoil = slabG(0x6a4a2a, 2.4, 1.4, 0.2), grass = slabG(0x5ab04a, 2.6, 1.6, 0.12);
const cracksL = Array.from({ length: 5 }, (_, i) => add(mesh(new THREE.BoxGeometry(0.5, 0.02, 0.04), 0x6a4a2a)));
const glassW = add(grp(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.3, 0.9, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })), mesh(new THREE.CylinderGeometry(0.32, 0.29, 0.6, 20), 0x9ad8ff, 0, -0.14, 0, { transparent: true, opacity: 0.8 })));
const tagAus = cartel(['AUSTRALIA', '1964'], 1.3, 0.75);
const stone = add(mesh(new THREE.DodecahedronGeometry(0.45, 0), 0x9a9aa8)); stone.scale.y = 0.7;
const ichor = puffSet(8, 0xffd23a, 0.09);
const petri = bigT('PETRICOR', 0xffc83a, 0.42);
const geoMol = moleculeG([0x6a4a2a, 0x9ae08a, 0xffffff, 0x3aa05a]);
const beet = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.4, 20, 14), 0x8a1a4a, 0, 0.42, 0); b.scale.y = 0.95; g.add(b); g.add(mesh(new THREE.ConeGeometry(0.1, 0.3, 8), 0x8a1a4a, 0, 0.05, 0).rotateX(Math.PI));
  for (let i = 0; i < 3; i++) { const l = mesh(new THREE.SphereGeometry(0.18, 10, 8), 0x3aa04a, (i - 1) * 0.15, 1.0, 0); l.scale.set(0.6, 1.6, 0.3); l.rotation.z = (i - 1) * 0.4; g.add(l); } return g; })());
const bubbles4 = puffSet(14, 0xbfe6ff, 0.06);
const bigDropL = add(mesh(new THREE.SphereGeometry(0.25, 16, 12), 0x5ab0ff)); bigDropL.scale.y = 1.4;
const splash = Array.from({ length: 6 }, () => add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x9ad8ff)));
const ozone = moleculeG([0x7ad0ff, 0x7ad0ff, 0x7ad0ff]);
const windP = puffSet(10, 0xe8f4ff, 0.1);
const oilJar = add(grp(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.6, 18), 0xffe0a0, 0, 0.3, 0, { transparent: true, opacity: 0.85 }), mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 18), 0x8a5a34, 0, 0.66, 0)));
const sandalLog = logG(0xc8905a, 0xf2d0a0);
const tagIndia = cartel(['KANAUJ', 'INDIA'], 1.2, 0.7);
const rainB = bottleG(0x9ad8ff, 'PETRICOR');
const SCENES = {
  gancho(t, d, cue, T) {
    const ta = cue.agua ?? d * 0.55, tn = cue.nohuele ?? d * 0.8;
    ped(DUO2);
    P(rainCloud, t, 0.05, 0.55); A(rainCloud, 0, 2.3, -0.2); setRain(T, DUO2.clone().add(V(0, 0.2, 0.1)), 1.8, 2.0, 18);
    bud(you, -0.6, 0.5, 0.5, T, { look: [0.3, 0.7], rotY: 0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    if (t > ta - 0.3) { P(glassW, t, ta - 0.3, 0.8); A(glassW, 0.75, 0.62, 0.4); }
    if (t > tn - 0.2) { xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.75, 1.5, 0.6); }
    return shot('l1', 7.2, 1.3);
  },
  nombre(t, d, cue, T) {
    const tp = cue.petricor ?? d * 0.15, ta = cue.australia ?? d * 0.4, tpi = cue.piedra ?? d * 0.65, tdi = cue.dioses ?? d * 0.85;
    ped(DUO2);
    P(petri, t, tp - 0.2, 0.55); A(petri, 0, 1.75, 0.3); spin(petri, T, 0.15);
    if (t < tpi - 0.3) { P(tagAus, t, ta - 0.3, 0.8); A(tagAus, 0.6, 0.9, 0.3); bud(pal, -0.6, 0.3, 0.45, T, { look: [0.5, 0.4], rotY: 0.3, mood: 'smile' }); bud(you, -0.15, 0.6, 0.38, T, { look: [0.5, 0.4], rotY: 0.2, mood: 'smile' }); }
    else { P(stone, t, tpi - 0.3, 1.0); A(stone, -0.55, 0.45, 0.2); stone.rotation.y = T * 0.3;
      if (t > tdi - 0.3) setPuffs(ichor, T, DUO2.clone().add(V(0.6, 0.3, 0.3)), 0.5, 1.0, 0.3); }
    return shot('l2', 7.2, 1.3);
  },
  bacterias(t, d, cue, T) {
    const tt = cue.tierra ?? d * 0.3, tg = cue.geosmina ?? d * 0.6, tb = cue.betabel ?? d * 0.85;
    ped(DUO2);
    if (t < tb - 0.3) {
      soil.visible = true; A(soil, 0, 0.18, 0); cracksL.forEach((c, i) => { c.visible = true; A(c, -0.8 + i * 0.4, 0.4, -0.2 + (i % 2) * 0.4); c.rotation.y = i * 0.8; });
      bugs.forEach((b, i) => { if (t > tt - 0.3 + i * 0.1) { b.visible = true; b.scale.setScalar(0.32); const a = T * 0.7 + i * 1.1; A(b, Math.cos(a) * 0.8, 0.42 + 0.05 * Math.abs(Math.sin(T * 6 + i)), Math.sin(a) * 0.4); b.rotation.y = -a; } });
      if (t > tg - 0.3) { P(geoMol, t, tg - 0.3, 0.6); A(geoMol, 0, 1.6 + 0.1 * Math.sin(T * 2), 0.2); geoMol.rotation.y = T; }
      return shot('l3', 6.8, 1.0);
    }
    P(beet, t, tb - 0.3, 0.9); A(beet, -0.4, 0.18, 0.3); spin(beet, T); P(geoMol, t, tb - 0.3, 0.45); A(geoMol, 0.65, 1.3, 0.2); geoMol.rotation.y = T;
    bud(you, 0.8, -0.2, 0.42, T, { look: [-0.6, 0.0], rotY: -0.4, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    return shot('l3', 7.0, 1.1);
  },
  gotas(t, d, cue, T) {
    const tg = cue.gota ?? d * 0.3, tb = cue.burbujas ?? d * 0.55, tn = cue.nariz ?? d * 0.85;
    ped(DUO2);
    soil.visible = true; A(soil, 0, 0.18, 0);
    const k = prog(t, tg - 0.6, tg); bigDropL.visible = k < 1; A(bigDropL, 0, lerp(2.1, 0.55, k * k), 0.2);
    if (t > tg) { splash.forEach((s, i) => { const a = clamp((t - tg) / 0.6); s.visible = a < 1; const an = i / 6 * 6.28; A(s, Math.cos(an) * a * 0.6, 0.45 + Math.sin(a * Math.PI) * 0.4, 0.2 + Math.sin(an) * a * 0.3); }); }
    if (t > tb - 0.3) setPuffs(bubbles4, T, DUO2.clone().add(V(0, 0.45, 0.2)), 0.4, 1.6, 0.5);
    if (t > tn - 0.4) { bud(you, 0.85, 0.4, 0.45, T, { look: [-0.7, 0.2], rotY: -0.5, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true; }
    return shot('l4', 7.0, 1.2);
  },
  alberca(t, d, cue, T) {
    const tp = cue.poco ?? d * 0.45, ta = cue.alberca ?? d * 0.75;
    ped(DUO2);
    if (t < tp - 0.3) { bud(you, 0, 0.3, 0.55, T, { look: [0, 0.3], mood: 'smile', eye: 1.3 }); you.userData.nose.visible = true; you.userData.nose.scale.setScalar(1 + 0.4 * spring(prog(t, 0.3, 0.8))); return shot('l4', 7.0, 1.2); }
    P(pool4, t, tp - 0.3, 0.9); A(pool4, 0, 0.18, 0);
    const k = prog(t, ta - 0.5, ta + 0.2); bigDropL.visible = k < 1; bigDropL.scale.set(0.35, 0.5, 0.35); A(bigDropL, 0.3, lerp(2.0, 0.5, k * k), 0.2);
    if (t > ta + 0.2) { splash.forEach((s, i) => { const a = clamp((t - ta - 0.2) / 0.5); s.visible = a < 1; s.scale.setScalar(0.5); const an = i / 6 * 6.28; A(s, 0.3 + Math.cos(an) * a * 0.3, 0.5 + Math.sin(a * Math.PI) * 0.2, 0.2 + Math.sin(an) * a * 0.2); }); }
    return shot('l4', 7.0, 1.0);
  },
  tormenta(t, d, cue, T) {
    const to = cue.ozono ?? d * 0.4, tr = cue.rayos ?? d * 0.65, tv = cue.viento ?? d * 0.85;
    ped(DUO2);
    P(darkCloud, t, 0.05, 0.6); A(darkCloud, -0.4, 1.95, -0.3); P(darkCloud2, t, 0.2, 0.5); A(darkCloud2, 0.6, 2.05, -0.5);
    bud(you, 0.6, 0.6, 0.42, T, { look: [-0.4, 0.8], rotY: -0.3, mood: 'o', mouthOpen: 0.5, eye: 1.2 });
    if (t > to - 0.3) { P(ozone, t, to - 0.3, 0.45); A(ozone, -0.6, 1.0, 0.4); ozone.rotation.y = T; }
    if (t > tr - 0.2) { const f = (T * 3) % 1 < 0.6; bolt4.visible = f; bolt4.scale.setScalar(0.7); A(bolt4, -0.3, 1.2, -0.1); }
    if (t > tv - 0.3) { setPuffs(windP, T, DUO2.clone().add(V(-1.2, 0.8, 0.3)), 0.6, 0.6, 0.3); windP.forEach(p => { p.position.x += ((p.position.y - 0.8) / 0.6) * 1.8; }); }
    return shot('l5', 7.2, 1.3);
  },
  perfume(t, d, cue, T) {
    const ti = cue.india ?? d * 0.15, tm = cue.mitti ?? d * 0.4, tb = cue.barro ?? d * 0.65, ts = cue.sandalo ?? d * 0.85;
    ped(DUO2);
    if (t < tm - 0.3) { P(tagIndia, t, ti - 0.3, 0.9); A(tagIndia, 0, 1.7, 0.2); bud(pal, -0.5, 0.3, 0.45, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile' }); P(rainB, t, ti, 0.3); A(rainB, 0.6, 0.18, 0.4); spin(rainB, T); return shot('l6', 7.0, 1.2); }
    P(still4, t, tm - 0.3, 0.9); A(still4, -0.3, 0.18, -0.1);
    if (t > tb - 0.3) clay4.forEach((c, i) => { P(c, t, tb - 0.3 + i * 0.1, 1); A(c, -1.05 + (i % 2) * 0.3, 0.22 + Math.floor(i / 2) * 0.09, 0.6); });
    if (t > ts - 0.3) { P(oilJar, t, ts - 0.3, 0.8); A(oilJar, 0.8, 0.18, 0.3); P(sandalLog, t, ts - 0.1, 0.55); A(sandalLog, 0.75, 0.18, 0.9); setPuffs(ichor, T, DUO2.clone().add(V(-0.3, 1.4, 0)), 0.3, 0.7, 0.2, 5); }
    return shot('l6', 7.2, 1.2);
  },
  final(t, d, cue, T) {
    const te = cue.embotellar ?? d * 0.3, tg = cue.gustaria ?? d * 0.75;
    ped(DUO2);
    P(rainCloud, t, 0.05, 0.4); A(rainCloud, 0.6, 2.1, -0.2); setRain(T, DUO2.clone().add(V(0.6, 0.3, -0.1)), 1.0, 1.6, 10);
    P(rainB, t, 0.1, 0.38); A(rainB, 0.6, 0.18, 0.2); spin(rainB, T);
    bud(you, -0.55, 0.4, 0.5, T, { look: [0.6, 0.3], rotY: 0.3, mood: t > te ? 'smile' : 'o', mouthOpen: 0.5 });
    if (t > tg) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tg, tg + 0.4))) * 0.4); A(qMark, -0.55, 1.9, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('l7', 7.0, 1.2);
  },
};
const _resetL = resetWorld;
resetWorld = function () { _resetL(); you.userData.nose.visible = false; you.userData.nose.scale.setScalar(1); bigDropL.scale.set(1, 1.4, 1); splash.forEach(s => s.scale.setScalar(1)); };
