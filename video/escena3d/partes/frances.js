// ================================================================== ¿POR QUÉ LOS PERFUMES TIENEN NOMBRES EN FRANCÉS? (personajes-frasco)
Object.assign(PALG, { r1: [0x7ad0ff, 0x3a5ad8], r2: [0xe8c890, 0xa8784a], r3: [0x9ae08a, 0x3aa05a], r4: [0xc89aff, 0x7a4ad8], r5: [0xffd23a, 0xff8a3a], r6: [0xff9ad0, 0xe0508a], r7: [0xffb06a, 0xc0603a] });
const tagsFr = [['EAU DE', 'TOILETTE'], ['PARFUM', ''], ['POUR', 'HOMME']].map(l => plaqueG(l, '#ffffff', '#1a2a8a', 1.1, 0.6));
const flagF = flagG([0x2a4ab0, 0xffffff, 0xe02a3a], true);
const glove = add((() => { const g = new THREE.Group(); const m = 0x8a5a34; g.add(mesh(new RoundedBoxGeometry(0.6, 0.7, 0.2, 3, 0.08), m, 0, 0.35, 0));
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.06, 0.3, 4, 8), m, -0.21 + i * 0.14, 0.88, 0)); const th = mesh(new THREE.CapsuleGeometry(0.06, 0.25, 4, 8), m, 0.36, 0.45, 0); th.rotation.z = -0.8; g.add(th); return g; })());
const flowers6 = [...Array.from({ length: 4 }, () => add(ING.rosa())), ...Array.from({ length: 3 }, () => add(ING.lavanda())), ...Array.from({ length: 2 }, () => add(ING.jazmin()))];
const field = slabG(0x7ac05a, 2.6, 1.5, 0.1);
const brands = [['NEW YORK', 'PARFUM'], ['MADRID', 'EAU DE'], ['¿?', 'POUR...']].map(l => plaqueG(l, '#ffffff', '#111111', 0.95, 0.5));
const burner6 = add(grp(mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.3, 16), 0xc08a3a, 0, 0.15, 0, { metalness: 0.5 }), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8), 0xc08a3a, 0, 0.45, 0, { metalness: 0.5 }), mesh(new THREE.CylinderGeometry(0.28, 0.16, 0.14, 14), 0xc08a3a, 0, 0.72, 0, { metalness: 0.5 })));
const incense = puffSet(12, 0xb8b8c8, 0.13);
const latin = cartel(['PER FUMUM', '«a través del humo»'], 1.5, 0.8);
const SCENES = {
  gancho(t, d, cue, T) {
    const tf = cue.frances ?? d * 0.5, ts = cue.significa ?? d * 0.85;
    ped(DUO2);
    if (t < tf - 0.3) { [cue.toilette, cue.parfum, cue.homme].forEach((tt, i) => { P(tagsFr[i], t, (tt ?? i) - 0.2, 0.85); A(tagsFr[i], [-0.65, 0.7, -0.5][i], [1.9, 1.5, 1.05][i], 0.3); tagsFr[i].rotation.z = [0.1, -0.08, 0.06][i]; });
      bot(AQUA, 0.55, 0.2, 0.42, T, { look: [-0.5, 0.4], rotY: -0.3, mood: 'o', mouthOpen: 0.5 }); return shot('r1', 7.2, 1.3); }
    P(flagF, t, tf - 0.3, 0.7); A(flagF, 0.6, 1.9, -0.3); flagF.rotation.y = 0.2 * Math.sin(T * 2);
    bot(AMBAR, -0.4, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile', armR: 2.2 + 0.2 * Math.sin(T * 5) });
    if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.4, 1.95, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('r1', 7.2, 1.3);
  },
  grasse(t, d, cue, T) {
    const tg = cue.guantes ?? d * 0.25, th = cue.horrible ?? d * 0.45, tr = cue.rosas ?? d * 0.7;
    ped(DUO2);
    if (t < tr - 0.3) { P(glove, t, tg - 0.3, 0.9); A(glove, 0.55, 0.18, 0.2); glove.rotation.y = 0.3 * Math.sin(T);
      bot(CITRO, -0.55, 0.3, 0.45, T, { look: [0.6, 0], rotY: 0.4, mood: t > th - 0.2 ? 'frown' : 'smile', brow: t > th - 0.2 ? 0.8 : 0, shake: t > th - 0.2 ? T : 0 });
      if (t > th - 0.3 && t < th + 1.5) setStink(t, DUO2.clone().add(V(0.55, 0.9, 0.2)), th - 0.3, 0.35);
      if (t > th + 1.2) sprayFrom(CITRO, t, th + 1.2, V(1, 0, 0.3)); return shot('r2', 7.0, 1.2); }
    field.visible = true; A(field, 0, 0.18, 0);
    flowers6.forEach((f, i) => { P(f, t, tr - 0.3 + i * 0.06, 0.45); A(f, -1.0 + (i % 5) * 0.5, 0.45, -0.4 + Math.floor(i / 5) * 0.6); f.rotation.y = 0.3 * Math.sin(T + i); });
    bot(ROSA, 0.85, 0.7, 0.32, T, { look: [-0.5, 0.3], rotY: -0.5, mood: 'smile', eye: 0.7, blink: 0.5 });
    return shot('r3', 7.2, 1.0);
  },
  corte(t, d, cue, T) {
    const tp = cue.perfumada ?? d * 0.45, tm = cue.mundo ?? d * 0.8;
    ped(DUO2);
    bot(AMBAR, -0.15, 0.2, 0.55, T, { look: [0.3, 0.3], rotY: 0.1, mood: 'smile', eye: 0.8, armR: 1.4 }); AMBAR.userData.body.add(wig); wig.visible = true; wig.position.set(0, 0.25, 0); wig.scale.setScalar(1.05);
    if (t > tp - 0.3) sprayFrom(AMBAR, t, tp - 0.3, V(0.8, 0.5, 0.4), [1, 0.85, 1]);
    if (t > tm - 0.3) { bot(ROSA, -1.0, 0.7, 0.3, T, { look: [0.6, 0.4], rotY: 0.5, mood: 'o', mouthOpen: 0.6, eye: 1.3 }); bot(MINI, 0.95, 0.7, 0.28, T, { look: [-0.6, 0.4], rotY: -0.5, mood: 'o', mouthOpen: 0.6, eye: 1.3, hop: hopF(T, 5, 0.1) });
      setHearts(t, DUO2.clone().add(V(-0.15, 1.6, 0.3)), tm - 0.3, 4, 0.6); }
    return shot('r4', 7.2, 1.3);
  },
  lujo(t, d, cue, T) {
    const td = cue.donde ?? d * 0.3, tv = cue.vende ?? d * 0.7, tp = cue.pronunciar ?? d * 0.88;
    ped(DUO2);
    bot(OUD, -0.6, 0.2, 0.48, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', eye: 0.8 });
    if (t > td - 0.3) brands.forEach((b, i) => { P(b, t, td - 0.3 + i * 0.3, 0.75); A(b, 0.55, 2.05 - i * 0.55, 0.3); b.rotation.z = (i - 1) * 0.06; });
    if (t > tv - 0.3) { coinPile.visible = true; coinPile.scale.setScalar(Math.max(0.001, spring(prog(t, tv - 0.3, tv + 0.2))) * 0.3); A(coinPile, -0.1, 0.18, 0.7); }
    if (t > tp - 0.3) { bot(MINI, 0.2, 0.8, 0.3, T, { look: [0.4, 0.6], mood: 'o', mouthOpen: 0.9, brow: 0.8, eye: 1.3 }); qMark.visible = true; qMark.scale.setScalar(0.25); A(qMark, 0.2, 1.05, 0.9); }
    return shot('r5', 7.2, 1.3);
  },
  palabra(t, d, cue, T) {
    const tf = cue.fumum ?? d * 0.2, tq = cue.quemaban ?? d * 0.65, tdd = cue.dioses ?? d * 0.88;
    ped(DUO2);
    if (t < tq - 0.3) { P(latin, t, tf - 0.3, 0.85); A(latin, 0, 1.9, 0.2); bot(AQUA, -0.5, 0.4, 0.42, T, { look: [0.5, 0.5], rotY: 0.3, mood: 'o', mouthOpen: 0.6 }); bot(ROSA, 0.55, 0.4, 0.42, T, { look: [-0.5, 0.5], rotY: -0.3, mood: 'smile' });
      return shot('r7', 7.2, 1.3); }
    P(burner6, t, tq - 0.3, 1.0); A(burner6, 0.1, 0.18, 0.1); setPuffs(incense, T, DUO2.clone().add(V(0.1, 0.95, 0.1)), 0.3, 1.8, 0.5);
    bot(OUD, -0.75, 0.5, 0.4, T, { look: [0.6, 0.6], rotY: 0.5, mood: 'smile', eye: 0.7, blink: 0.5 }); OUD.userData.nose.visible = true;
    if (t > tdd - 0.3) setSparks(T, DUO2.clone().add(V(0.1, 1.8, 0)), 0.6, 0.8, 0xffd27a, 0.7);
    return shot('r7', 7.0, 1.3);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    P(burner6, t, 0.05, 0.7); A(burner6, 0.6, 0.18, 0.2); setPuffs(incense, T, DUO2.clone().add(V(0.6, 0.7, 0.2)), 0.3, 1.2, 0.3, 8);
    bot(ROSA, -0.45, 0.3, 0.5, T, { look: [0.6, 0.4], rotY: 0.4, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    const ts = cue.sabias ?? d * 0.5; if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.45, 1.85, 0.4); }
    return shot('r6', 7.0, 1.2);
  },
};
const _resetR6 = resetWorld;
resetWorld = function () { _resetR6(); CAST.forEach(c => { c.userData.nose.visible = false; }); if (wig.parent === AMBAR.userData.body) AMBAR.userData.body.remove(wig); wig.position.set(0, 0, 0); wig.scale.setScalar(1); };
