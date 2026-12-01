// ================================================================== LOS DOCTORES DE LA PESTE
Object.assign(PALG, { x1: [0x8a8aa8, 0x3a3a5a], x2: [0x9ae08a, 0x3a7a3a], x3: [0xffd23a, 0xff8a3a], x4: [0xe8c890, 0xa8784a], x5: [0xff9ad0, 0xe0508a], x6: [0x7ad0ff, 0x3a8ae0], x7: [0xc89aff, 0x7a4ad8] });
const herbs = Array.from({ length: 10 }, (_, i) => { const m = mesh(new THREE.SphereGeometry(0.08, 8, 6), [0x3aa04a, 0x8a4a1a, 0xff9ad0, 0xc0801a][i % 4]); m.scale.set(1.4, 0.6, 1); return add(m); });
const tag1600 = cartel(['SIGLO XVII', '¡NO MEDIEVAL!'], 1.3, 0.7), tagFr = cartel(['MÉDICO', 'FRANCÉS'], 1.0, 0.6);
const thieves = [0, 1, 2, 3].map(() => add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CapsuleGeometry(0.25, 0.5, 6, 12), 0x2a2a3a, 0, 0.5, 0)); g.add(mesh(new THREE.BoxGeometry(0.52, 0.12, 0.1), 0x111111, 0, 0.82, 0.22));
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xffffff, s * 0.1, 0.83, 0.28))); g.add(mesh(new THREE.SphereGeometry(0.2, 10, 8), 0xe8d8b0, 0.3, 0.3, 0)); return g; })()));
const houseP = shopG(0xd8c0a0, ['CASA', '']);
const medFlask = flaskG(0x9ae08a);
const tagMed = cartel(['"MEDICINA"', 'CONTRA OLORES'], 1.4, 0.7);
const SCENES = {
  gancho(t, d, cue, T) {
    const tp = cue.perfume ?? d * 0.7;
    ped(DUO2);
    bud(pal, 0, 0.3, 0.55, T, { look: [0, 0.2], mood: 'smile', eye: 0.9 }); doctorOn(pal, 0.55);
    if (t > tp - 0.3) { P(bigBP, t, tp - 0.3, 0.28); A(bigBP, 0.85, 0.18, 0.4); spin(bigBP, T); }
    return shot('x1', 7.2, 1.3);
  },
  miasma(t, d, cue, T) {
    const ta = cue.apestoso ?? d * 0.3, tm = cue.miasma ?? d * 0.55, te = cue.enfermar ?? d * 0.8;
    ped(DUO2);
    setStink(t, DUO2.clone().add(V(-0.3, 0.8, -0.3)), ta - 0.3, 0.5);
    if (t > te - 0.3) bud(you, 0.75, 0.6, 0.4, T, { look: [-0.6, 0.4], rotY: -0.5, mood: 'frown', brow: 0.8, eye: 0.6, shake: T });
    else bud(you, 0.75, 0.6, 0.4, T, { look: [-0.6, 0.4], rotY: -0.5, mood: 'o', mouthOpen: 0.6 });
    return shot('x2', 7.2, 1.2);
  },
  pico(t, d, cue, T) {
    const th = cue.hierbas ?? d * 0.3, tf = cue.filtro ?? d * 0.85;
    ped(DUO2);
    beak5.visible = true; beak5.scale.setScalar(1.3); A(beak5, -0.2, 1.0, 0); beak5.rotation.y = -0.8 + 0.1 * Math.sin(T);
    herbs.forEach((h, i) => { if (t < th - 0.3 + i * 0.15) return; h.visible = true; const k = clamp((t - th + 0.3 - i * 0.15) / 0.6); A(h, lerp(1.2, 0.3, k), lerp(1.8, 1.25, k) + (i % 3) * 0.05, lerp(0.5, 0.4, k)); h.rotation.y = T + i; });
    if (t > tf - 0.3) setPuffs(sailPx, T, DUO2.clone().add(V(-0.3, 1.3, 0.2)), 0.4, 0.6, 0.3, 6);
    return shot('x3', 6.8, 1.1);
  },
  dato(t, d, cue, T) {
    const tde = cue.despues ?? d * 0.5, tf = cue.frances ?? d * 0.85;
    ped(DUO2);
    bud(pal, -0.4, 0.3, 0.5, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile' }); doctorOn(pal, 0.5);
    if (t > tde - 0.4) { P(tag1600, t, tde - 0.4, 0.75); A(tag1600, 0.55, 1.95, 0.3); }
    if (t > tf - 0.3) { P(flagFRp, t, tf - 0.3, 0.55); A(flagFRp, 0.8, 1.1, 0.0); }
    return shot('x4', 7.2, 1.3);
  },
  pomas(t, d, cue, T) {
    const tp = cue.pomas ?? d * 0.15, tc = cue.cuello ?? d * 0.6, te = cue.espantar ?? d * 0.85;
    ped(DUO2);
    pomander5.visible = true;
    if (t < tc - 0.3) { pomander5.scale.setScalar(Math.max(0.001, spring(prog(t, tp - 0.3, tp + 0.2))) * 1.3); A(pomander5, 0, 1.2, 0.2); pomander5.rotation.y = T; setPuffs(sailPx, T, DUO2.clone().add(V(0, 1.3, 0.3)), 0.3, 0.8, 0.4, 6); return shot('x5', 6.8, 1.1); }
    bud(you, 0, 0.3, 0.55, T, { look: [0, 0.2], mood: 'smile' }); pomander5.scale.setScalar(0.4); pomander5.position.copy(you.position).add(V(0, 0.62, 0.45)); pomander5.rotation.z = 0.2 * Math.sin(T * 2);
    if (t > te - 0.3) { setStink(t, DUO2.clone().add(V(-0.9, 1.3, -0.3)), te - 0.3, 0.3); stink.position.x -= (t - te) * 0.4; }
    return shot('x5', 7.0, 1.2);
  },
  realidad(t, d, cue, T) {
    const tn = cue.no ?? d * 0.15, tb = cue.bacteria ?? d * 0.4, tp = cue.pulgas ?? d * 0.65;
    ped(DUO2);
    if (t < tb - 0.3) { pomander5.visible = true; pomander5.scale.setScalar(0.9); A(pomander5, 0, 1.2, 0.2); if (t > tn - 0.2) { xMark.visible = true; xMark.scale.setScalar(0.5); A(xMark, 0, 1.2, 0.6); } return shot('x3', 7.0, 1.2); }
    if (t < tp - 0.3) { bugs.forEach((b, i) => { b.visible = true; b.scale.setScalar(0.45); const a = T * 0.6 + i * 1.2; A(b, Math.cos(a) * 0.7, 0.9 + Math.sin(a * 1.3) * 0.3, Math.sin(a) * 0.3); b.rotation.y = -a; }); return shot('x2', 7.0, 1.1); }
    P(flea5, t, tp - 0.3, 1.1); A(flea5, -0.1, 0.18 + Math.abs(Math.sin(T * 4)) * 0.3, 0.2); flea5.rotation.y = 0.6;
    P(loupe4, t, tp - 0.1, 0.9); A(loupe4, 0.45, 0.95, 0.9);
    return shot('x2', 7.0, 1.1);
  },
  ladrones(t, d, cue, T) {
    const tl = cue.ladrones ?? d * 0.2, tc = cue.contagiaban ?? d * 0.45, tv = cue.vinagre ?? d * 0.65;
    ped(DUO2);
    if (t < tv - 0.3) { P(houseP, t, 0.05, 0.6); A(houseP, -0.4, 0.18, -0.5);
      thieves.forEach((th, i) => { if (t < tl - 0.3 + i * 0.1) return; P(th, t, tl - 0.3 + i * 0.1, 0.75); A(th, 0.1 + i * 0.32 + 0.05 * Math.sin(T * 6 + i), 0.18, 0.4 + (i % 2) * 0.2); th.rotation.y = -0.5; });
      if (t > tc - 0.3) { check.visible = true; check.scale.setScalar(0.28); A(check, 0.6, 1.5, 0.5); } return shot('x7', 7.2, 1.1); }
    P(vinegar5, t, tv - 0.3, 0.9); A(vinegar5, 0, 0.18, 0.2); herbs.slice(0, 5).forEach((h, i) => { h.visible = true; A(h, -0.6 + i * 0.3, 0.3, 0.7); });
    thieves.forEach((th, i) => { th.visible = true; th.scale.setScalar(0.6); A(th, i < 2 ? -0.95 + i * 0.3 : 0.65 + (i - 2) * 0.3, 0.18, -0.2); th.rotation.y = i < 2 ? 0.5 : -0.5; });
    return shot('x7', 7.2, 1.1);
  },
  final(t, d, cue, T) {
    const tm = cue.medicina ?? d * 0.4, ts = cue.sabias ?? d * 0.85;
    ped(DUO2);
    bud(pal, -0.5, 0.3, 0.48, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile' }); doctorOn(pal, 0.48);
    if (t > tm - 0.3) { P(tagMed, t, tm - 0.3, 0.7); A(tagMed, 0.55, 1.9, 0.3); P(bigBP, t, tm - 0.2, 0.26); A(bigBP, 0.65, 0.18, 0.4); }
    if (t > ts - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, -0.1, 1.95, 0.4); }
    return shot('x1', 7.2, 1.2);
  },
};
const bigBP = bottleG(0x9ae08a, 'PARFUM');
const sailPx = puffSet(8, 0xffd0a0, 0.09);
const flagFRp = flagG([0x2a4ab0, 0xffffff, 0xe02a3a], true);
const _resetPx = resetWorld;
resetWorld = function () { _resetPx(); };
