// ================================================================== ¿POR QUÉ EL OLOR A HUMO NO TE DESPIERTA?
Object.assign(PALG, { d1: [0x5a6ab0, 0x1a2a6a], d2: [0x7ad0ff, 0x3a8ae0], d3: [0xffd23a, 0xff8a3a], d4: [0xd0d8e0, 0x8a96a6], d5: [0xff8a5a, 0xc04a2a], d6: [0xc89aff, 0x7a4ad8], d7: [0x9ae08a, 0x3aa05a], d8: [0xff9ad0, 0xe0508a] });
const mint = Array.from({ length: 4 }, () => { const l = mesh(new THREE.SphereGeometry(0.18, 10, 8), 0x3ac06a); l.scale.set(1, 0.3, 1.6); return add(l); });
const fish = add(grp(mesh(new THREE.SphereGeometry(0.3, 14, 10), 0x8a9a7a), mesh(new THREE.ConeGeometry(0.2, 0.35, 4), 0x8a9a7a, -0.55, 0, 0).rotateZ(Math.PI / 2)));
fish.children[0].scale.set(1.6, 0.8, 0.5);
const roseD = add(ING.rosa());
const egg = add(grp(mesh(new THREE.SphereGeometry(0.3, 16, 12), 0xd8e0b0), mesh(new THREE.SphereGeometry(0.12, 10, 8), 0x9ab03a, 0.12, 0.15, 0.2)));
egg.children[0].scale.y = 1.25;
const dreamA = cloudG(0xffffff), dreamB = cloudG(0xffffff);
const bookD = add(grp(mesh(new THREE.BoxGeometry(0.8, 0.14, 0.6), 0xe0603a, 0, 0.07, 0), mesh(new THREE.BoxGeometry(0.75, 0.1, 0.55), 0xfff8e8, 0.03, 0.07, 0)));
const ringW = Array.from({ length: 3 }, () => add(mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 24), 0xff3a4a)));
const muteSign = plaqueG(['NARIZ', 'EN SILENCIO'], '#ffffff', '#111111', 1.1, 0.6);
const batt = add(grp(mesh(new THREE.BoxGeometry(0.25, 0.5, 0.15), 0x2a2a3a, 0, 0.25, 0), mesh(new THREE.BoxGeometry(0.25, 0.15, 0.16), 0xffc83a, 0, 0.42, 0), mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), 0xb0b0c0, 0, 0.53, 0)));
const pillowP = puffSet(8, 0xff9ad0, 0.08);
function sleeper(T, c = DUO2, awake = false, jump = 0) { bed5.visible = true; bed5.scale.setScalar(0.65); A(bed5, 0, 0.18, -0.1, c);
  bud(you, 0, -0.35, 0.42, T, { look: [0, 0.6], mood: awake ? 'o' : 'smile', mouthOpen: 0.9, eye: awake ? 1.4 : 1, blink: awake ? 1 : 0.06, hop: 0 }, c);
  you.position.y += 0.35 + jump; you.rotation.x = awake ? 0 : -1.25; if (!awake) you.position.z += 0.25;
  if (!awake) { zzz.visible = true; zzz.scale.setScalar(0.8); A(zzz, 0.4, 1.3 + 0.08 * Math.sin(T * 2), 0.0, c); } }
const SCENES = {
  gancho(t, d, cue, T) {
    const th = cue.humo ?? d * 0.3;
    ped(DUO2); sleeper(T);
    if (t > th - 0.3) setPuffs(smoke5, T, DUO2.clone().add(V(-0.6, 0.6, 0.6)), 0.3, 1.3, 0.8);
    return shot('d1', 7.2, 1.0);
  },
  estudio(t, d, cue, T) {
    const tm = cue.menta ?? d * 0.55, tp = cue.podrido ?? d * 0.8;
    ped(DUO2); sleeper(T);
    if (t > tm - 0.3 && t < tp - 0.3) mint.forEach((m, i) => { P(m, t, tm - 0.3 + i * 0.08, 1); A(m, 0.7 + (i % 2) * 0.25, 1.0 + Math.floor(i / 2) * 0.25, 0.6); m.rotation.y = T + i; });
    if (t > tp - 0.3) { P(fish, t, tp - 0.3, 0.6); A(fish, 0.7, 1.1, 0.6); fish.rotation.z = 0.2 * Math.sin(T * 3); setStink(t, DUO2.clone().add(V(0.7, 1.1, 0.4)), tp - 0.2, 0.3); }
    return shot('d2', 7.2, 1.0);
  },
  resultado(t, d, cue, T) {
    const tn = cue.nadie ?? d * 0.3, ts = cue.sonido ?? d * 0.6, tb = cue.brincaban ?? d * 0.8;
    ped(DUO2);
    if (t < ts - 0.3) { sleeper(T); if (t > tn - 0.3) { check.visible = true; check.scale.setScalar(0.3); A(check, -0.8, 1.4, 0.4); } return shot('d1', 7.2, 1.0); }
    const j = t > tb - 0.3 ? 0.6 * Math.max(0, Math.sin(clamp((t - tb + 0.3) / 0.6) * Math.PI)) : 0; sleeper(T, DUO2, t > tb - 0.3, j);
    alarm5.visible = true; alarm5.scale.setScalar(0.7); A(alarm5, 0.8, 1.55, -0.3); alarm5.rotation.z = 0.1 * Math.sin(T * 40);
    ringW.forEach((r, i) => { const a = (T * 1.5 + i / 3) % 1; r.visible = true; r.scale.setScalar(0.4 + a * 1.2); r.material.opacity = 1 - a; A(r, 0.8, 1.45, -0.3); });
    return shot('d5', 7.2, 1.0);
  },
  nariz(t, d, cue, T) {
    const ts = cue.silencio ?? d * 0.7;
    ped(DUO2);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile', blink: 0.06 }); you.userData.nose.visible = true;
    P(brainD, t, 0.1, 0.45); A(brainD, 0.6, 1.7, 0); brainD.rotation.y = 0.3 * Math.sin(T);
    if (t > ts - 0.3) { P(muteSign, t, ts - 0.3, 0.8); A(muteSign, 0.6, 0.8, 0.5); xMark.visible = true; xMark.scale.setScalar(0.22); A(xMark, -0.35, 1.2, 0.6); }
    return shot('d4', 7.0, 1.2);
  },
  alarma(t, d, cue, T) {
    const tc = cue.casa ?? d * 0.5, tp = cue.pila ?? d * 0.88;
    ped(DUO2);
    alarm5.visible = true; alarm5.scale.setScalar(1.0); A(alarm5, 0, 1.6, 0); alarm5.rotation.z = 0.08 * Math.sin(T * 40);
    ringW.forEach((r, i) => { const a = (T * 1.5 + i / 3) % 1; r.visible = true; r.scale.setScalar(0.5 + a * 1.4); A(r, 0, 1.5, 0); });
    if (t > tc - 0.3) { bud(you, -0.75, 0.6, 0.4, T, { look: [0.6, 0.6], rotY: 0.4, mood: 'smile', armR: 2.4 }); }
    if (t > tp - 0.3) { P(batt, t, tp - 0.3, 1.0); A(batt, 0.7, 0.18, 0.6); }
    return shot('d5', 7.2, 1.2);
  },
  suenos(t, d, cue, T) {
    const ts = cue.suenos ?? d * 0.25, tr = cue.rosa ?? d * 0.5;
    if (t < tr) { ped(DUO2); sleeper(T); if (t > ts - 0.3) { P(dreamA, t, ts - 0.3, 0.55); A(dreamA, 0.5, 1.9, -0.2); } return shot('d6', 7.2, 1.0); }
    ped(DUO2); ped(DUO3, true);
    sleeper(T, DUO2); P(roseD, t, tr, 0.55); A(roseD, 0.75, 0.9, 0.5); setHearts(t, DUO2.clone().add(V(0, 0.9, 0.3)), tr + 0.2, 3, 0.3);
    bed5.visible = true; // segunda cama no hay: el de abajo con huevo y nube verde
    bud(pal, 0, 0.0, 0.45, T, { look: [0, 0.3], mood: 'frown', brow: 0.8, blink: 0.06 }, DUO3);
    egg.visible = true; egg.scale.setScalar(0.7); A(egg, 0.75, 0.5, 0.3, DUO3); setStink(t, DUO3.clone().add(V(0.6, 0.9, 0.2)), tr + 0.3, 0.3);
    return splitShot('d8', 'd7', 8.0, 0.8);
  },
  memoria(t, d, cue, T) {
    const ta = cue.aprendieron ?? d * 0.25, to = cue.olian ?? d * 0.55, tm = cue.mejor ?? d * 0.85;
    ped(DUO2);
    if (t < to - 0.3) { bud(you, -0.5, 0.3, 0.5, T, { look: [0.5, -0.3], rotY: 0.3, mood: 'smile' }); P(bookD, t, ta - 0.4, 1.0); A(bookD, 0.4, 0.18, 0.5); P(roseD, t, ta - 0.1, 0.5); A(roseD, 0.85, 0.5, 0.3); return shot('d3', 7.0, 1.1); }
    sleeper(T); P(roseD, t, to - 0.3, 0.45); A(roseD, 0.7, 0.85, -0.3); setPuffs(pillowP, T, DUO2.clone().add(V(0.6, 0.9, -0.2)), 0.3, 0.6, 0.3, 5);
    if (t > tm - 0.3) { P(brainD, t, tm - 0.3, 0.35); A(brainD, -0.5, 1.6, 0); setSparks(T, DUO2.clone().add(V(-0.5, 1.2, 0)), 0.5, 1.0, 0xffd23a, 0.6); }
    return shot('d3', 7.2, 1.0);
  },
  final(t, d, cue, T) {
    const ta = cue.almohada ?? d * 0.7;
    ped(DUO2); sleeper(T);
    if (t > ta - 0.3) { P(roseD, t, ta - 0.3, 0.4); A(roseD, -0.5, 0.85, -0.3); qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.6, 1.8, 0.2); }
    return shot('d6', 7.2, 1.0);
  },
};
const brainD = brainG();
const _resetD = resetWorld;
resetWorld = function () { _resetD(); you.rotation.x = 0; you.userData.nose.visible = false; };
