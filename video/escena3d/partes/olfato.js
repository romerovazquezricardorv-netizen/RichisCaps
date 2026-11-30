// ================================================================== ¿CUÁNTOS OLORES PUEDE DISTINGUIR TU NARIZ?
Object.assign(PALG, { o1: [0xffd23a, 0xff8a3a], o2: [0xe8c890, 0xa8784a], o3: [0x7ad0ff, 0x3a8ae0], o4: [0xd0d8e0, 0x8a96a6], o5: [0xc89aff, 0x7a4ad8], o6: [0x9ae08a, 0x3aa05a], o7: [0xff9ad0, 0xe0508a] });
const nums = numSet(['1 000', '10 000'], 0xffc83a, 0.5);
const scroll = add((() => { const g = new THREE.Group(); const p = plaque(['10 000', 'OLORES'], '#f2e0b0', '#5a3a1a', 1.2, 0.9); p.position.y = 0.6; g.add(p);
  [-1, 1].forEach(s => { const r = mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 12), 0xc8a060, 0, 0.6 + s * 0.47, 0.02); r.rotation.z = Math.PI / 2; g.add(r); }); return g; })());
const tag1927 = cartel(['AÑO', '1927'], 1.0, 0.6);
const tagPrej = cartel(['¿OLFATO', 'MALO?'], 1.2, 0.7);
const bigNum = bigT('1 000 000 000 000', 0xffc83a, 0.2);
const tagSci = cartel(['ESTUDIO', '2014'], 1.2, 0.7);
const balloon = add(grp(mesh(new THREE.SphereGeometry(0.5, 20, 14), 0xff3a5a, 0, 0.9, 0, { roughness: 0.25 }), mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.6, 4), 0x2a2a2a, 0, 0.3, 0)));
const piano = add((() => { const g = new THREE.Group(); const keys = []; for (let i = 0; i < 8; i++) { const k = mesh(new THREE.BoxGeometry(0.26, 0.12, 0.8), 0xffffff, -0.95 + i * 0.27, 0.06, 0); g.add(k); keys.push(k); }
  for (let i = 0; i < 7; i++) if (i !== 2 && i !== 6) g.add(mesh(new THREE.BoxGeometry(0.14, 0.12, 0.45), 0x1a1a1a, -0.82 + i * 0.27, 0.14, -0.17)); g.add(mesh(new THREE.BoxGeometry(2.3, 0.4, 0.2), 0x2a1a3a, 0, 0.2, -0.5)); g.userData.keys = keys; return g; })());
const KEYC = [0xff6fb0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a];
const recMols = [0, 1, 2].map(i => moleculeG([KEYC[i], KEYC[i + 2], 0xffffff]));
const grassO = slabG(0x5ab04a, 2.6, 1.6, 0.12);
const choco = Array.from({ length: 10 }, () => add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x5a3218)));
const blind = add(mesh(new THREE.BoxGeometry(1.0, 0.18, 0.5), 0x1a1a1a));
const strips = Array.from({ length: 5 }, (_, i) => stripG([0xffffff, 0xfff2d0, 0xffe0f0, 0xe0f2ff, 0xf0ffe0][i]));
function blindOn(b, s) { blind.visible = true; blind.scale.setScalar(s); blind.position.copy(b.position).add(V(0, 1.62 * s, 0.35 * s)); blind.rotation.y = b.rotation.y; }
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.cuantos ?? d * 0.2, tm = cue.mil ?? d * 0.6, td = cue.diezmil ?? d * 0.8;
    ped(DUO2);
    bud(you, -0.5, 0.3, 0.55, T, { look: [0.4, 0.4], rotY: 0.3, mood: 'o', mouthOpen: 0.5, eye: 1.2 }); you.userData.nose.visible = true; you.userData.nose.scale.setScalar(1 + 0.3 * spring(prog(t, tc, tc + 0.5)));
    if (t > tm - 0.2) showOne(nums, t > td - 0.2 ? 1 : 0, 0.35, 1.6, 0.2, 0.6 + 0.1 * spring(prog(t, t > td - 0.2 ? td - 0.2 : tm - 0.2, (t > td - 0.2 ? td : tm) + 0.3)));
    return shot('o1', 7.2, 1.3);
  },
  mito(t, d, cue, T) {
    const tdz = cue.diez ?? d * 0.15, tp = cue.pruebas ?? d * 0.45, tm = cue.malisimo ?? d * 0.7, tpr = cue.prejuicio ?? d * 0.9;
    ped(DUO2);
    if (t < tm - 0.3) { P(scroll, t, tdz - 0.3, 0.9); A(scroll, -0.4, 0.4, 0); spin(scroll, T, 0.15); P(tag1927, t, tp - 0.6, 0.75); A(tag1927, 0.75, 1.0, 0.3);
      if (t > tp - 0.1) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tp - 0.1, tp + 0.3))) * 0.35); A(qMark, 0.75, 1.75, 0.3); } return shot('o2', 7.0, 1.2); }
    bud(you, -0.4, 0.3, 0.55, T, { look: [0.5, 0.2], rotY: 0.3, mood: t > tpr - 0.2 ? 'smile' : 'frown', brow: t > tpr - 0.2 ? 0 : 0.6 }); you.userData.nose.visible = true;
    P(tagPrej, t, tm - 0.3, 0.8); A(tagPrej, 0.7, 1.4, 0.2); if (t > tpr - 0.2) { xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0.7, 1.4, 0.5); }
    return shot('o2', 7.0, 1.2);
  },
  billon(t, d, cue, T) {
    const ts = cue.science ?? d * 0.2, tb = cue.billon ?? d * 0.55, tm = cue.millones ?? d * 0.85;
    ped(DUO2);
    if (t < tb - 0.3) { P(tagSci, t, ts - 0.3, 0.85); A(tagSci, 0, 1.6, 0.2); bud(pal, 0, 0.2, 0.5, T, { look: [0, 0.4], mood: 'smile' }); return shot('o3', 7.0, 1.2); }
    P(bigNum, t, tb - 0.3, 0.8); A(bigNum, 0, 1.6, 0.4); spin(bigNum, T, 0.1);
    bud(you, 0, 0.0, 0.5, T, { look: [0, 0.8], mood: 'o', mouthOpen: 0.9, eye: 1.35 }); setConfetti(DUO2.clone().add(V(0, -4.4, 0)), t, tb);
    return shot('o3', 7.2, 1.3);
  },
  critica(t, d, cue, T) {
    const ti = cue.inflado ?? d * 0.35, te = cue.exacto ?? d * 0.65, tmu = cue.muchisimos ?? d * 0.9;
    ped(DUO2);
    bud(pal, -0.7, 0.3, 0.45, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'frown', brow: 0.6 });
    if (t < te) { const k = easeOut(prog(t, ti - 0.6, ti + 0.4)); balloon.visible = true; balloon.scale.setScalar(0.4 + k * 0.9); A(balloon, 0.4, 0.2, 0); }
    else { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, te, te + 0.4))) * 0.45); A(qMark, 0.4, 1.0, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    if (t > tmu - 0.3) { bigNum.visible = true; bigNum.scale.setScalar(0.65); A(bigNum, 0, 1.9, 0.2); }
    return shot('o4', 7.2, 1.3);
  },
  receptores(t, d, cue, T) {
    const tr = cue.receptores ?? d * 0.3, tc = cue.combinacion ?? d * 0.6, tp = cue.piano ?? d * 0.85;
    ped(DUO2);
    if (t < tp - 0.4) {
      bud(you, -0.45, 0.2, 0.55, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile' }); you.userData.nose.visible = true; you.userData.nose.scale.setScalar(1.3);
      if (t > tr - 0.3) recMols.forEach((m, i) => { const tt = tc - 0.3 + i * 0.25; if (t > tt) { P(m, t, tt, 0.3); A(m, 0.4 + i * 0.35, 1.0 + (i % 2) * 0.5, 0.3); m.rotation.y = T + i; } });
      if (t > tr - 0.3) { P(tagCount, t, tr - 0.3, 0.7); A(tagCount, 0.65, 2.05, 0.1); }
      return shot('o5', 7.2, 1.3);
    }
    P(piano, t, tp - 0.4, 0.8); A(piano, 0, 0.3, 0.2); piano.rotation.x = 0.35;
    piano.userData.keys.forEach((k, i) => { const on = Math.floor(T * 4 + i * 0.7) % 3 === 0; k.material.color.setHex(on ? KEYC[i % 6] : 0xffffff); k.position.y = on ? 0.02 : 0.06; });
    return shot('o5', 6.6, 0.8);
  },
  perro(t, d, cue, T) {
    const tc = cue.celulas ?? d * 0.2, tm = cue.mal ?? d * 0.4, tch = cue.chocolate ?? d * 0.75, tg = cue.gatas ?? d * 0.92;
    if (t < tc) { ped(DUO2); dog4.visible = true; dog4.scale.setScalar(0.8); A(dog4, 0, 0.18, 0.2); dog4.rotation.y = -0.5; dog4.userData.tail.rotation.x = 0.5 * Math.sin(T * 12); return shot('o6', 6.8, 1.0); }
    if (t < tm - 0.12) { ped(DUO2); ped(DUO3, true);
      dog4.visible = true; dog4.scale.setScalar(0.75); A(dog4, -0.2, 0.18, 0.2); dog4.rotation.y = -0.4; dog4.userData.tail.rotation.x = 0.5 * Math.sin(T * 12); dog4.userData.head.rotation.z = 0.1 * Math.sin(T * 6);
      bud(you, 0, 0.2, 0.5, T, { look: [0, 0.2], mood: 'frown', eye: 0.9 }, DUO3); you.userData.nose.visible = true;
      return splitShot('o6', 'o4', 6.4, 0.9); }
    ped(DUO2);
    grassO.visible = true; A(grassO, 0, 0.18, 0);
    choco.forEach((c, i) => { c.visible = t > tch - 0.4 + i * 0.03; A(c, -1.1 + i * 0.25, 0.27, 0.3 + 0.25 * Math.sin(i * 0.9)); });
    if (t > tch - 0.4) { const k = clamp((t - tch + 0.4) / (d - tch + 0.4)); bud(you, lerp(-1.0, 0.6, k), 0.3 + 0.25 * Math.sin(lerp(-1.0, 0.6, k) * 3.6 + 1), 0.42, T, { look: [0.4, -0.6], rotY: 0.9, mood: 'smile', squash: 0.12 });
      you.userData.nose.visible = true; blindOn(you, 0.42); blind.position.y -= 0.12 * 0.42 * 1.6; }
    else bud(you, -0.6, 0.3, 0.42, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile' });
    return shot('o6', 7.0, 0.9);
  },
  perfume(t, d, cue, T) {
    const te = cue.entrenan ?? d * 0.2, tc = cue.cientos ?? d * 0.7;
    ped(DUO2);
    bud(pal, -0.6, 0.2, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); pal.userData.nose.visible = true;
    strips.forEach((s, i) => { P(s, t, te - 0.2 + i * 0.15, 0.55); A(s, 0.1 + i * 0.25, 0.18, 0.3 - i * 0.05); s.rotation.z = -0.1 + 0.05 * Math.sin(T * 2 + i); });
    if (t > tc - 0.3) { P(organ4, t, tc - 0.3, 0.6); A(organ4, 0.3, 0.18, -0.9); }
    return shot('o7', 7.2, 1.2);
  },
  final(t, d, cue, T) {
    const tc = cue.crees ?? d * 0.3, to = cue.olfato ?? d * 0.8;
    ped(DUO2);
    bud(you, -0.3, 0.3, 0.58, T, { look: [0.3, 0.2], rotY: 0.2, mood: 'smile', hop: hopF(T, 3, 0.08) }); you.userData.nose.visible = true;
    if (t > tc - 0.3) { check.visible = true; check.scale.setScalar(0.35); A(check, 0.75, 1.5, 0.3); }
    if (t > to) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, to, to + 0.4))) * 0.4); A(qMark, -0.3, 2.0, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('o1', 7.0, 1.2);
  },
};
const tagCount = cartel(['~400', 'RECEPTORES'], 1.2, 0.7);
const _resetO = resetWorld;
resetWorld = function () { _resetO(); you.userData.nose.visible = false; you.userData.nose.scale.setScalar(1); pal.userData.nose.visible = false; you.userData.body.rotation.x = 0; you.rotation.z = 0; };
