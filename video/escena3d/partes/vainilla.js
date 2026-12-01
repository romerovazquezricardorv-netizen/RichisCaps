// ================================================================== LA VAINILLA
Object.assign(PALG, { w1: [0x9ae08a, 0x3aa05a], w2: [0xffe0a0, 0xe0a050], w3: [0x7ad0ff, 0x3a8ae0], w4: [0xffb06a, 0xc0603a], w5: [0xc89aff, 0x7a4ad8], w6: [0xd0d8e0, 0x8a96a6], w7: [0xff9ad0, 0xe0508a] });
const tagMx = cartel(['MÉXICO', ''], 1.0, 0.5), tagPap = cartel(['PAPANTLA', 'VERACRUZ'], 1.2, 0.7), tag1841 = cartel(['ISLA REUNIÓN', '1841'], 1.3, 0.7), tag1874 = cartel(['LABORATORIO', '1874'], 1.3, 0.7);
const tajin = add((() => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) g.add(mesh(new THREE.BoxGeometry(1.4 - i * 0.24, 0.22, 1.4 - i * 0.24), i % 2 ? 0xb0905a : 0xc8a870, 0, 0.11 + i * 0.22, 0)); g.add(mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), 0x8a6a4a, 0, 1.2, 0)); return g; })());
const choc = add(grp(mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.5, 18), 0xc0703a, 0, 0.25, 0), mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.04, 18), 0x4a2010, 0, 0.49, 0)));
const chocP = puffSet(6, 0xc8a080, 0.07);
const isl = island4;
const pods = Array.from({ length: 5 }, () => add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 8), 0x3a1a0a)));
const flowersV = Array.from({ length: 6 }, () => add(grp(...[0, 1, 2, 3, 4].map(i => { const p = mesh(new THREE.SphereGeometry(0.12, 8, 6), 0xf8f0b0, Math.cos(i * 1.26) * 0.12, Math.sin(i * 1.26) * 0.12, 0); p.scale.set(1, 0.6, 0.25); return p; }), mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xf2d040, 0, 0, 0.05))));
const coinV = coinPile;
const vanFlask = flaskG(0xfff0c0), molV = moleculeG([0xfff0c0, 0xffd23a, 0xffffff]);
const shelfV = Array.from({ length: 6 }, (_, i) => bottleG([0xfff0c0, 0xffe0a0, 0xffc8a0][i % 3], 'VAINILLA'));
const sadTag = cartel(['RECONOCIDO', 'MUCHO DESPUÉS'], 1.4, 0.7);
const SCENES = {
  gancho(t, d, cue, T) {
    const tm = cue.mexico ?? d * 0.6;
    ped(DUO2);
    P(orchid5, t, 0.05, 0.9); A(orchid5, -0.3, 0.18, 0); orchid5.userData.fl.rotation.z = 0.1 * Math.sin(T);
    if (t > tm - 0.3) { P(tagMx, t, tm - 0.3, 0.85); A(tagMx, 0.55, 1.6, 0.3); P(tajin, t, tm - 0.2, 0.45); A(tajin, 0.65, 0.18, -0.3); }
    return shot('w1', 7.0, 1.2);
  },
  orquidea(t, d, cue, T) {
    const tt = cue.totonacas ?? d * 0.35, tc = cue.chocolate ?? d * 0.8;
    ped(DUO2);
    if (t < tt - 0.3) { orchid5.visible = true; orchid5.scale.setScalar(1.0); A(orchid5, 0, 0.18, 0); orchid5.userData.pods.forEach(p => p.visible = true); return shot('w1', 6.8, 1.1); }
    P(tajin, t, tt - 0.3, 0.7); A(tajin, -0.45, 0.18, -0.3); P(tagPap, t, tt - 0.2, 0.75); A(tagPap, -0.3, 2.0, 0.2);
    if (t > tc - 0.3) { P(choc, t, tc - 0.3, 0.9); A(choc, 0.65, 0.18, 0.4); setPuffs(chocP, T, DUO2.clone().add(V(0.65, 0.7, 0.4)), 0.4, 0.7, 0.2); P(pods[0], t, tc - 0.1, 1); A(pods[0], 0.75, 0.6, 0.45); pods[0].rotation.z = 0.4; }
    return shot('w2', 7.2, 1.2);
  },
  problema(t, d, cue, T) {
    const te = cue.europeos ?? d * 0.1, tv = cue.vainas ?? d * 0.55, ta = cue.abejas ?? d * 0.8;
    ped(DUO2);
    if (t < tv - 0.6) { P(ship5, t, 0.05, 0.75); A(ship5, lerp(-0.6, 0.6, clamp(t / (tv - 0.6))), 0.18 + 0.05 * Math.sin(T * 2), 0); ship5.rotation.z = 0.05 * Math.sin(T * 2); P(orchid5, t, te, 0.35); A(orchid5, lerp(-0.6, 0.6, clamp(t / (tv - 0.6))), 0.4, 0.2); return shot('w3', 7.2, 1.1); }
    orchid5.visible = true; orchid5.scale.setScalar(0.9); A(orchid5, -0.3, 0.18, 0); orchid5.userData.pods.forEach(p => p.visible = false);
    xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.0, 1.0, 0.4);
    if (t > ta - 0.3) { bee5.visible = true; bee5.scale.setScalar(1.6); A(bee5, 0.6 + 0.2 * Math.sin(T * 2), 1.5 + 0.1 * Math.sin(T * 5), 0.3); bee5.rotation.y = Math.sin(T * 2); P(tagMxB, t, ta - 0.2, 0.6); A(tagMxB, 0.65, 2.1, 0.2); }
    return shot('w3', 7.0, 1.2);
  },
  edmond(t, d, cue, T) {
    const ti = cue.isla ?? d * 0.1, te = cue.edmond ?? d * 0.35, tm = cue.mano ?? d * 0.7;
    ped(DUO2);
    if (t < te - 0.3) { P(isl, t, ti - 0.3, 0.8); A(isl, 0, 0.2, 0); P(tag1841, t, ti - 0.1, 0.75); A(tag1841, 0, 1.95, 0.2); return shot('w3', 7.2, 1.2); }
    orchid5.visible = true; orchid5.scale.setScalar(0.9); A(orchid5, 0.5, 0.18, -0.1); orchid5.userData.pods.forEach(p => p.visible = false);
    bud(you, -0.45, 0.3, 0.38, T, { look: [0.6, 0.6], rotY: 0.4, mood: 'smile', eye: 1.15, armR: t > tm - 0.3 ? 2.4 : 0.6 });
    if (t > tm - 0.3) { wand5.visible = true; const k = Math.sin(T * 5) * 0.06; A(wand5, 0.2 + k, 1.35, 0.15); wand5.rotation.z = -0.9; setSparks(T, DUO2.clone().add(V(0.45, 1.2, 0.1)), 0.3, 0.6, 0xffd23a, 0.7); }
    return shot('w2', 7.0, 1.2);
  },
  hoy(t, d, cue, T) {
    const tf = cue.flor ?? d * 0.15, th = cue.horas ?? d * 0.35, tp = cue.pobre ?? d * 0.7;
    ped(DUO2);
    if (t < th - 0.3) { flowersV.forEach((f, i) => { P(f, t, tf - 0.3 + i * 0.1, 1.2); A(f, -0.9 + (i % 3) * 0.9, 0.9 + Math.floor(i / 3) * 0.6, 0.2); f.rotation.z = T * 0.2 + i; }); return shot('w1', 7.2, 1.2); }
    if (t < tp - 0.3) { flowersV[0].visible = true; const k = clamp((t - th) / 2.5); flowersV[0].scale.setScalar(2.2 * (1 - k * 0.7)); A(flowersV[0], -0.4, 1.2, 0.2); clock.visible = true; clock.scale.setScalar(0.4); A(clock, 0.6, 1.2, 0.2); clock.userData.hand.rotation.z = -T * 8;
      bud(you, 0.0, 0.6, 0.32, T, { look: [-0.4, 0.4], mood: 'o', mouthOpen: 0.6, hop: hopF(T, 6, 0.15) }); return shot('w6', 7.0, 1.2); }
    bud(you, -0.4, 0.3, 0.4, T, { look: [0.4, 0.0], rotY: 0.3, mood: 'frown', brow: 0.6, eye: 0.8 }); P(sadTag, t, tp, 0.75); A(sadTag, 0.45, 1.75, 0.3);
    return shot('w6', 7.0, 1.1);
  },
  vainillina(t, d, cue, T) {
    const tl = cue.laboratorio ?? d * 0.3, tc = cue.comes ?? d * 0.6;
    if (t < tc) { ped(DUO2); P(vanFlask, t, 0.05, 1.0); A(vanFlask, -0.4, 0.18, 0.2); P(tag1874, t, tl - 0.3, 0.75); A(tag1874, 0.3, 1.95, 0.2); P(molV, t, tl, 0.45); A(molV, 0.6, 1.0, 0.3); molV.rotation.y = T; return shot('w5', 7.0, 1.2); }
    ped(DUO2); ped(DUO3, true);
    pods.forEach((p, i) => { if (i > 1) return; p.visible = true; A(p, -0.2 + i * 0.3, 0.3, 0.1); p.rotation.z = Math.PI / 2; p.rotation.y = 0.3 * i; });
    vanFlask.visible = true; vanFlask.scale.setScalar(1.0); A(vanFlask, -0.2, 0.18, 0, DUO3); molV.visible = true; molV.scale.setScalar(0.4); A(molV, 0.5, 0.8, 0.3, DUO3); molV.rotation.y = T;
    return splitShot('w1', 'w5', 7.8, 0.8);
  },
  perfume(t, d, cue, T) {
    ped(DUO2);
    shelfV.forEach((b, i) => { P(b, t, 0.05 + i * 0.08, 0.22); A(b, -0.8 + (i % 3) * 0.8, 0.18, 0.4 - Math.floor(i / 3) * 0.7); });
    return shot('w2', 7.4, 1.1);
  },
  final(t, d, cue, T) {
    const te = cue.edmond2 ?? d * 0.5, ts = cue.sabias ?? d * 0.85;
    ped(DUO2);
    orchid5.visible = true; orchid5.scale.setScalar(0.75); A(orchid5, 0.55, 0.18, -0.1); orchid5.userData.pods.forEach(p => p.visible = true);
    bud(you, -0.45, 0.3, 0.5, T, { look: [0.6, 0.3], rotY: 0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    if (t > te - 0.3) setHearts(t, DUO2.clone().add(V(0.1, 1.2, 0.3)), te - 0.3, 3, 0.3);
    if (t > ts - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.32); A(qMark, -0.45, 1.75, 0.3); }
    return shot('w7', 7.0, 1.2);
  },
};
const tagMxB = cartel(['¿SOLO ABEJAS', 'DE MÉXICO?'], 1.3, 0.7);
const _resetW = resetWorld;
resetWorld = function () { _resetW(); you.userData.nose.visible = false; orchid5.userData.pods.forEach(p => p.visible = true); pods.forEach(p => p.rotation.set(0, 0, 0)); };
