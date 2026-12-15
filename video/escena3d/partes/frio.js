// ================================================================== ¿POR QUÉ EL PERFUME SE SIENTE FRÍO? (personajes-frasco)
Object.assign(PALG, { f1: [0x9ad8ff, 0x3a8ae0], f2: [0xffd23a, 0xff8a3a], f3: [0xff8a5a, 0xc04a2a], f4: [0x9ae08a, 0x3aa05a], f5: [0xc89aff, 0x7a4ad8], f6: [0xff9ad0, 0xe0508a], f7: [0xd0d8e0, 0x8a96a6] });
const fridge6 = add(grp(mesh(new RoundedBoxGeometry(1.2, 2.2, 1.0, 4, 0.1), 0xf4f6fb, 0, 1.1, 0), mesh(new THREE.BoxGeometry(1.18, 0.04, 1.02), 0xb0b8c8, 0, 1.45, 0), mesh(new THREE.BoxGeometry(0.06, 0.5, 0.08), 0x8a96a6, 0.45, 1.9, 0.52), mesh(new THREE.BoxGeometry(0.06, 0.6, 0.08), 0x8a96a6, 0.45, 0.9, 0.52)));
const snows = Array.from({ length: 6 }, () => add(snowG.clone()));
const cBars = [0xbfe6ff, 0xffc83a, 0x7ad0ff].map(c => barG(c));
const cLbls = [['ALCOHOL', '~80 %'], ['ACEITES', '~15 %'], ['AGUA', '~5 %']].map(l => plaqueG(l, '#ffffff', '#111111', 0.9, 0.5));
const vap = puffSet(12, 0xdff2ff, 0.12);
const gelB = add(grp(mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.8, 18), 0x8ad8a8, 0, 0.4, 0, { transparent: true, opacity: 0.9 }), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10), 0xffffff, 0, 0.95, 0)));
const molA = moleculeG([0xbfe6ff, 0xffffff, 0x9ad8ff]), molW = moleculeG([0x3a8ae0, 0xffffff, 0x3a8ae0]);
const tagA = plaqueG(['ALCOHOL', ''], '#bfe6ff', '#111111', 0.9, 0.4), tagW = plaqueG(['AGUA', ''], '#3a8ae0', '#ffffff', 0.9, 0.4);
const notasT = [['SALIDA', 'minutos'], ['CORAZÓN', 'horas'], ['FONDO', 'muchas horas']].map(l => plaqueG(l, '#ffffff', '#111111', 1.1, 0.6));
const shop6 = shopG(0xffd6e8, ['PERFUMERÍA', '']);
const strip6 = stripG(0xffffff);
function snowAround(t, T, t0, c = DUO2, n = 6, r = 1.1, y = 1.5) { snows.forEach((s, i) => { if (i >= n || t < t0) return; s.visible = true; s.scale.setScalar(0.22); const a = T * 0.6 + i * 1.05; A(s, Math.cos(a) * r, y + 0.4 * Math.sin(T + i), Math.sin(a) * 0.4 + 0.3, c); s.rotation.z = T + i; }); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tf = cue.frio ?? d * 0.25, tr = cue.refri ?? d * 0.5, te = cue.entonces ?? d * 0.85;
    ped(DUO2);
    if (t < tr - 0.3) { bot(ROSA, 0, 0.3, 0.6, T, { mood: t > tf ? 'o' : 'smile', mouthOpen: 0.7, eye: t > tf ? 1.3 : 1, shake: t > tf ? T : 0, armR: t < tf ? 2.4 : 0.4 });
      if (t < tf + 0.4) sprayFrom(ROSA, t, 0.2, V(0.3, -0.6, 0.6)); snowAround(t, T, tf - 0.1); return shot('f1', 7.0, 1.4); }
    P(fridge6, t, tr - 0.3, 0.8); A(fridge6, 0.7, 0.18, -0.3);
    bot(ROSA, -0.55, 0.4, 0.5, T, { look: [0.7, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.5, brow: t > te - 0.2 ? 0.7 : 0 });
    if (t > te - 0.2) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, te - 0.2, te + 0.2))) * 0.4); A(qMark, -0.55, 2.0, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('f1', 7.2, 1.3);
  },
  alcohol(t, d, cue, T) {
    const tp = cue.porciento ?? d * 0.45, ta = cue.aceites ?? d * 0.7;
    ped(DUO2);
    if (t < tp - 0.4) { bot(AMBAR, -0.5, 0.3, 0.55, T, { look: [0.5, 0.2], rotY: 0.3, armR: 1.8 + 0.3 * Math.sin(T * 4) }); P(molA, t, 0.3, 0.6); A(molA, 0.7, 1.4, 0.3); molA.rotation.y = T; return shot('f2', 7.0, 1.3); }
    cBars.forEach((b, i) => { const show = i === 0 || t > ta - 0.3; if (!show) return; P(b, t, i === 0 ? tp - 0.4 : ta - 0.3 + i * 0.12, 0.8); A(b, -0.75 + i * 0.75, 0.18, 0.1);
      b.userData.fill.scale.y = Math.max(0.001, [1.45, 0.3, 0.12][i] * easeOut(prog(t, i === 0 ? tp - 0.2 : ta - 0.1 + i * 0.12, (i === 0 ? tp : ta) + 0.9)));
      cLbls[i].visible = true; cLbls[i].scale.setScalar(0.65); A(cLbls[i], -0.75 + i * 0.75, 1.85 + (i % 2) * 0.32, 0.4); });
    bot(MINI, 1.05, 0.7, 0.3, T, { look: [-0.6, 0.4], rotY: -0.5, mood: 'o', mouthOpen: 0.6, eye: 1.3 });
    return shot('f2', 7.4, 1.2);
  },
  evapora(t, d, cue, T) {
    const tv = cue.evapora ?? d * 0.2, te = cue.energia ?? d * 0.5, tc = cue.calor ?? d * 0.8;
    ped(DUO2);
    bot(ROSA, -0.45, 0.3, 0.55, T, { look: [0.5, 0.6], rotY: 0.3, mood: t > tc - 0.2 ? 'o' : 'smile', mouthOpen: 0.6, shake: t > tc - 0.2 ? T : 0 });
    if (t > tv - 0.3) setPuffs(vap, T, DUO2.clone().add(V(-0.2, 1.0, 0.6)), 0.9, 1.8, 0.5);
    if (t > te - 0.3) { P(thermo, t, te - 0.3, 0.55); A(thermo, 0.8, 0.18, 0.2); thermo.userData.fill.scale.y = Math.max(0.05, 1.6 - 1.4 * easeOut(prog(t, tc - 0.3, tc + 1.0))); }
    if (t > tc - 0.2) snowAround(t, T, tc - 0.2, DUO2, 4, 0.9, 1.6);
    return shot('f3', 7.0, 1.3);
  },
  gel(t, d, cue, T) {
    const tb = cue.banarte ?? d * 0.3, tr = cue.rapido ?? d * 0.6;
    if (t < tr - 0.12) { ped(DUO2); ped(DUO3, true);
      bot(CITRO, -0.4, 0.2, 0.45, T, { look: [0.5, 0], rotY: 0.3, mood: 'o', mouthOpen: 0.6, shake: T }); P(gelB, t, 0.1, 0.8); A(gelB, 0.55, 0.18, 0.2); snowAround(t, T, 0.4, DUO2, 3, 0.9, 1.5);
      bot(AQUA, -0.4, 0.2, 0.45, T, { look: [0.5, 0], rotY: 0.3, mood: 'o', mouthOpen: 0.6, shake: T }, DUO3); towel4.visible = true; towel4.scale.setScalar(0.8); A(towel4, 0.55, 0.18, 0.3, DUO3);
      sweat.forEach((s, i) => { s.visible = i < 4; const a = (T * 1.2 + i / 4) % 1; A(s, -0.7 + i * 0.2, 1.3 - a * 0.7, 0.5, DUO3); });
      return splitShot('f4', 'f1', 7.4, 0.8); }
    ped(DUO2);
    const k1 = easeOut(prog(t, tr, tr + 1.2)), k2 = easeOut(prog(t, tr, tr + 4));
    P(molA, t, tr - 0.1, 0.4); A(molA, -0.55, 0.6 + k1 * 1.2, 0.3); molA.rotation.y = T * 2; P(tagA, t, tr, 0.6); A(tagA, -0.55, 0.3, 0.6);
    P(molW, t, tr - 0.1, 0.4); A(molW, 0.55, 0.6 + k2 * 1.2, 0.3); molW.rotation.y = T; P(tagW, t, tr + 0.1, 0.6); A(tagW, 0.55, 0.3, 0.6);
    return shot('f1', 7.2, 1.3);
  },
  notas(t, d, cue, T) {
    const ts = cue.salida ?? d * 0.35, tc = cue.corazon ?? d * 0.7, tf = cue.fondo ?? d * 0.85;
    ped(DUO2);
    if (t < ts - 0.3) { bot(OUD, 0, 0.3, 0.55, T, { look: [0, 0.4], mood: 'smile', eye: 1.2 }); sprayFrom(OUD, t, 0.1, V(0.2, 1, 0.3), [1, 0.9, 0.6]); return shot('f5', 7.2, 1.5); }
    [ts, tc, tf].forEach((tt, i) => { P(notasT[i], t, tt - 0.3, 0.8); A(notasT[i], 0.45, 2.1 - i * 0.62, 0.3); });
    bot(OUD, -0.75, 0.3, 0.45, T, { look: [0.6, 0.4], rotY: 0.4, mood: 'smile' });
    if (t < tc) setPuffs(vap, T, DUO2.clone().add(V(-0.75, 1.3, 0.3)), 0.8, 1.2, 0.3, 8);
    clock.visible = t > tc - 0.3; clock.scale.setScalar(0.3); A(clock, -0.75, 2.1, 0.3); clock.userData.hand.rotation.z = -T * 3;
    return shot('f5', 7.2, 1.3);
  },
  consejo(t, d, cue, T) {
    const tdc = cue.decidir ?? d * 0.25, tdz = cue.diez ?? d * 0.45, tv = cue.verdad ?? d * 0.7, tp = cue.piel ?? d * 0.9;
    ped(DUO2);
    if (t < tdz - 0.3) { shop6.visible = true; shop6.scale.setScalar(0.6); A(shop6, 0, 0.18, -0.6);
      bot(MINI, -0.5, 0.5, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: t > tdc ? 'frown' : 'o', brow: t > tdc ? 0.6 : 0 }); MINI.userData.nose.visible = true; P(strip6, t, 0.2, 0.55); A(strip6, 0.15, 0.18, 0.6);
      if (t > tdc) { xMark.visible = true; xMark.scale.setScalar(0.28); A(xMark, 0.6, 1.4, 0.6); } return shot('f3', 7.2, 1.2); }
    if (t < tv - 0.3) { clock.visible = true; clock.scale.setScalar(0.7); A(clock, 0, 1.4, 0); clock.userData.hand.rotation.z = -T * 6; bot(MINI, -0.85, 0.6, 0.35, T, { look: [0.6, 0.5], rotY: 0.5, mood: 'smile', hop: hopF(T, 6, 0.12) }); return shot('f2', 7.0, 1.3); }
    bot(AMBAR, -0.4, 0.3, 0.55, T, { look: [0.5, 0.1], rotY: 0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); AMBAR.userData.nose.visible = true; setHearts(t, DUO2.clone().add(V(-0.4, 1.4, 0.4)), tv - 0.2, 4, 0.4);
    if (t > tp - 0.3) { P(strip6, t, tp - 0.3, 0.55); A(strip6, 0.7, 0.18, 0.5); xMark.visible = true; xMark.scale.setScalar(0.22); A(xMark, 0.7, 1.15, 0.7); }
    return shot('f6', 7.0, 1.3);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    CAST.slice(0, 5).forEach((ch, i) => bot(ch, -1.0 + i * 0.5, 0.25 - Math.abs(i - 2) * 0.15, 0.32, T, { look: [0, 0.3], mood: i % 2 ? 'o' : 'smile', mouthOpen: 0.5, hop: hopF(T + i, 3, 0.1) }));
    const ti = cue.instante ?? d * 0.6; if (t > ti - 0.3) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, ti - 0.3, ti + 0.1))) * 0.4); A(qMark, 0, 1.75, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('f7', 7.2, 1.2);
  },
};
const _resetF6 = resetWorld;
resetWorld = function () { _resetF6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
