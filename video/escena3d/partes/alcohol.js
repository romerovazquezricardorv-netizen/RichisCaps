// ================================================================== ¿QUÉ ES EL ALCOHOL PARA PERFUME (PERFUMOL)? (personajes-frasco)
Object.assign(PALG, { a1: [0xffd23a, 0xff8a3a], a2: [0x7ad0ff, 0x3a8ae0], a3: [0xff9ad0, 0xe0508a], a4: [0x9ae08a, 0x3aa05a], a5: [0xc89aff, 0x7a4ad8], a6: [0xd0d8e0, 0x8a96a6] });
const jug = add(grp(mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.2, 20), 0xe8f6ff, 0, 0.6, 0, { transparent: true, opacity: 0.75 }), mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.3, 14), 0xe8f6ff, 0, 1.35, 0, { transparent: true, opacity: 0.75 }), mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 14), 0x3a8ae0, 0, 1.56, 0)));
const jugTag = plaqueG(['PERFUMOL', 'alcohol para perfume'], '#ffffff', '#111111', 1.0, 0.5);
const tag96 = plaqueG(['~96 %', 'etílico'], '#ffffff', '#3a5ad8', 1.0, 0.55);
const molE = moleculeG([0xbfe6ff, 0xffffff, 0x9ad8ff]);
const oilDropsA = Array.from({ length: 6 }, (_, i) => { const m = mesh(new THREE.SphereGeometry(0.1, 12, 10), [0xffd23a, 0xff9ad0, 0x9ae08a][i % 3]); m.scale.y = 1.3; return add(m); });
const aroma = puffSet(12, 0xffb0d8, 0.11);
const cleaner = add(grp(mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.0, 18), 0xffffff, 0, 0.5, 0), mesh(new THREE.BoxGeometry(0.5, 0.4, 0.02), 0xe02a4a, 0, 0.55, 0.33), mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.25, 10), 0xe02a4a, 0, 1.12, 0)));
const bottleTurb = bottleG(0xd8d0c0, 'CASERO'), bottleClear = bottleG(0xffd0e0, 'CASERO');
const darkBox = add(grp(mesh(new THREE.BoxGeometry(1.3, 1.2, 0.9), 0x3a2a4a, 0, 0.6, 0), mesh(new THREE.BoxGeometry(1.32, 0.08, 0.92), 0x2a1a3a, 0, 1.22, 0)));
const calA = add(grp(mesh(new THREE.BoxGeometry(0.8, 0.9, 0.08), 0xffffff, 0, 0.45, 0), mesh(new THREE.BoxGeometry(0.8, 0.22, 0.1), 0xe02a4a, 0, 0.82, 0)));
const SCENES = {
  gancho(t, d, cue, T) {
    const tp = cue.perfumol ?? d * 0.35, tt = cue.turbia ?? d * 0.85;
    ped(DUO2);
    bot(MINI, -0.6, 0.4, 0.4, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', eye: 1.2, hop: hopF(T, 4, 0.1) });
    if (t > tp - 0.3) { P(jug, t, tp - 0.3, 0.8); A(jug, 0.5, 0.18, 0); P(jugTag, t, tp - 0.1, 0.75); A(jugTag, 0.5, 1.75, 0.4); }
    if (t > tt - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.6, 1.5, 0.5); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('a1', 7.0, 1.2);
  },
  que(t, d, cue, T) {
    const te = cue.etilico ?? d * 0.3, tn = cue.noventa ?? d * 0.5, tt = cue.tome ?? d * 0.85;
    ped(DUO2);
    P(jug, t, 0.05, 0.8); A(jug, -0.5, 0.18, 0);
    if (t > te - 0.3) { P(molE, t, te - 0.3, 0.45); A(molE, 0.55, 1.5, 0.2); molE.rotation.y = T; }
    if (t > tn - 0.3) { P(tag96, t, tn - 0.3, 0.75); A(tag96, 0.55, 2.15, 0.3); }
    if (t > tt - 0.3) { bot(CITRO, 0.75, 0.6, 0.32, T, { look: [-0.6, 0.2], rotY: -0.5, mood: 'frown', brow: 0.8, shake: T }); xMark.visible = true; xMark.scale.setScalar(0.25); A(xMark, 0.75, 1.0, 0.8); }
    return shot('a2', 7.0, 1.2);
  },
  vehiculo(t, d, cue, T) {
    const tdi = cue.disuelve ?? d * 0.25, ta = cue.aire ?? d * 0.5, tdp = cue.desaparece ?? d * 0.85;
    ped(DUO2);
    if (t < ta - 0.3) { P(jug, t, 0.05, 0.8); A(jug, 0, 0.18, 0); oilDropsA.forEach((o, i) => { const k = clamp((t - tdi + 0.3 - i * 0.12) / 0.8); o.visible = k > 0; A(o, Math.cos(i) * 0.6 * (1 - k), lerp(2.2, 0.8, k), 0.5); o.scale.setScalar(1 - k * 0.6); });
      bot(AQUA, 0.85, 0.6, 0.32, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.5 }); return shot('a3', 7.0, 1.2); }
    bot(ROSA, -0.2, 0.3, 0.55, T, { look: [0.4, 0.5], rotY: 0.2, mood: 'smile', eye: 0.8 });
    if (t < tdp - 0.2) { sprayFrom(ROSA, t, ta - 0.3, V(0.6, 0.8, 0.4)); setPuffs(aroma, T, DUO2.clone().add(V(0.4, 1.4, 0.2)), 0.5, 1.2, 0.7); }
    else { setPuffs(aroma, T, DUO2.clone().add(V(0.4, 1.4, 0.2)), 0.5, 1.2, 0.7, 5); setHearts(t, DUO2.clone().add(V(0.6, 1.2, 0.3)), tdp - 0.2, 3, 0.4); }
    return shot('a3', 7.2, 1.3);
  },
  isopropilico(t, d, cue, T) {
    const tm = cue.mala ?? d * 0.3, tf = cue.fuerte ?? d * 0.55, tfa = cue.farmacia ?? d * 0.85;
    ped(DUO2);
    P(cleaner, t, 0.05, 0.9); A(cleaner, 0.5, 0.18, 0.1);
    bot(OUD, -0.55, 0.3, 0.5, T, { look: [0.6, 0.1], rotY: 0.4, mood: t > tm - 0.2 ? 'frown' : 'o', mouthOpen: 0.5, brow: t > tm - 0.2 ? 0.8 : 0, shake: t > tf - 0.2 ? T : 0 }); OUD.userData.nose.visible = t > tf - 0.3;
    if (t > tf - 0.3) setStink(t, DUO2.clone().add(V(0.3, 1.3, 0.2)), tf - 0.3, 0.4);
    if (t > tfa - 0.3) { P(pharm, t, tfa - 0.3, 0.6); A(pharm, 1.0, 0.18, -0.5); }
    return shot('a6', 7.0, 1.3);
  },
  turbio(t, d, cue, T) {
    const ta = cue.agua ?? d * 0.15, tm = cue.mezclan ?? d * 0.35, tg = cue.graduacion ?? d * 0.6, tr = cue.reposar ?? d * 0.78;
    if (t >= tm && t < tg - 0.12) { ped(DUO2); ped(DUO3, true);
      bottleTurb.visible = true; bottleTurb.scale.setScalar(0.32); A(bottleTurb, 0.3, 0.18, 0); bot(CITRO, -0.5, 0.2, 0.42, T, { look: [0.6, 0], rotY: 0.4, mood: 'frown', brow: 0.6 });
      bottleClear.visible = true; bottleClear.scale.setScalar(0.32); A(bottleClear, 0.3, 0.18, 0, DUO3); bot(ROSA, -0.5, 0.2, 0.42, T, { look: [0.6, 0], rotY: 0.4, mood: 'smile' }, DUO3); setSparks(T, DUO3.clone().add(V(0.3, 0.3, 0)), 0.5, 1.0, 0xffffff, 0.6);
      return splitShot('a6', 'a3', 7.6, 0.8); }
    ped(DUO2);
    if (t < tm) { P(bottleTurb, t, 0.05, 0.4); A(bottleTurb, 0.4, 0.18, 0); if (t > ta - 0.3) { sweat.forEach((s, i) => { s.visible = i < 4; const a = (T * 1.2 + i / 4) % 1; A(s, 0.4 + (i - 1.5) * 0.25, 2.0 - a * 1.0, 0.6); }); }
      bot(AMBAR, -0.6, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.5, armR: 1.6 }); return shot('a2', 7.0, 1.2); }
    if (t < tr - 0.3) { P(jug, t, tg - 0.12, 0.8); A(jug, -0.4, 0.18, 0); P(tag96, t, tg, 0.7); A(tag96, -0.4, 1.75, 0.4); bot(AMBAR, 0.6, 0.3, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 1.4 }); return shot('a4', 7.0, 1.2); }
    P(darkBox, t, tr - 0.3, 0.8); A(darkBox, -0.35, 0.18, 0); P(bottleClear, t, tr - 0.1, 0.22); A(bottleClear, -0.35, 1.3, 0.1); P(calA, t, tr, 0.7); A(calA, 0.65, 0.18, 0.3);
    return shot('a5', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    bot(MINI, -0.5, 0.4, 0.42, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', hop: hopF(T, 4, 0.12) }); P(bottleClear, t, 0.1, 0.3); A(bottleClear, 0.5, 0.18, 0.3); spin(bottleClear, T);
    const th = cue.hiciste ?? d * 0.4; if (t > th - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.5, 1.6, 0.5); }
    return shot('a1', 7.0, 1.2);
  },
};
const pharm = shopG(0xe8fff0, ['FARMACIA', '']);
const _resetA6 = resetWorld;
resetWorld = function () { _resetA6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
