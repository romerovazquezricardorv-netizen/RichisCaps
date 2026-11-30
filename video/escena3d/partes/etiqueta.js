// ================================================================== CÓMO LEER LA CAJA DE TU PERFUME
Object.assign(PALG, { e1: [0xffd23a, 0xff8a3a], e2: [0x9ae08a, 0x3aa05a], e3: [0x2a3a6a, 0x101830], e4: [0xff9ad0, 0xe0508a], e5: [0x7ad0ff, 0x3a8ae0], e6: [0xffb06a, 0xc0603a], e7: [0x9ad8ff, 0x5a8ad8], e8: [0xc89aff, 0x7a4ad8] });
const pBox = boxG(0x2a2a4a, 'PARFUM');
const ingList = add(new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.8), new THREE.MeshBasicMaterial({ map: listTex(['INGREDIENTS:', '!ALCOHOL DENAT.', 'PARFUM', 'AQUA', 'LINALOOL', 'LIMONENE', 'CITRAL', 'GERANIOL', 'COUMARIN']), transparent: true })));
const alcB = add(grp(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 18), 0xe8f4ff, 0, 0.45, 0, { transparent: true, opacity: 0.6 }), mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.3, 12), 0xe8f4ff, 0, 1.05, 0), mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12), 0xe02a4a, 0, 1.25, 0)));
const alcTag = plaqueG(['ALCOHOL', 'DENAT.'], '#ffffff', '#111111', 0.8, 0.45);
const sweetB = bottleG(0xffb060, 'CARAMEL');
const parfumW = bigT('PARFUM', 0xffc83a, 0.4);
const safe = add(grp(mesh(new RoundedBoxGeometry(1.2, 1.2, 0.9, 3, 0.06), 0x6a7a8a, 0, 0.6, 0, { metalness: 0.5 }), mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 20), 0x2a2a3a, 0.2, 0.65, 0.46).rotateX(Math.PI / 2), mesh(new THREE.BoxGeometry(0.06, 0.3, 0.06), 0xc0c0c8, -0.3, 0.65, 0.48)));
const lockE = lockG(0xffc83a);
const minis = Array.from({ length: 12 }, (_, i) => add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.25, 8), [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a][i % 6])));
const lawTag = cartel(['LA LEY', 'LO PERMITE'], 1.2, 0.7);
const limE = add(ING.limon()), rosaE = add(ING.rosa()), lavE = add(ING.lavanda());
const molTags = ['LINALOOL', 'LIMONENE', 'CITRAL'].map(n => plaqueG([n], '#ffffff', '#111111', 0.85, 0.35));
const euFlag = add((() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.95), new THREE.MeshBasicMaterial({ color: 0x1a3aa8, side: THREE.DoubleSide })));
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd23a })); s.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.02); g.add(s); }
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.0, 8), new THREE.MeshStandardMaterial({ color: 0xc0c0c8 })); pole.position.set(-0.72, -0.5, 0); g.add(pole); return g; })());
const longList = add(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshBasicMaterial({ map: listTex(['ALÉRGENOS:', 'LINALOOL', 'LIMONENE', 'CITRAL', 'GERANIOL', 'EUGENOL', 'COUMARIN', '...', '!+80']), transparent: true })));
const lotSide = add((() => { const g = new THREE.Group(); g.add(mesh(new RoundedBoxGeometry(1.1, 1.6, 0.6, 3, 0.04), 0x2a2a4a, 0, 0.8, 0));
  const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 160); x.fillStyle = '#111';
  for (let i = 0; i < 40; i++) x.fillRect(14 + i * 5.7, 14, (i * 7) % 3 + 1, 80); x.font = '800 34px Inter, Arial, sans-serif'; x.fillText('LOT 23A05', 30, 140);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.53), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) })); p.position.set(0, 0.5, 0.305); g.add(p); return g; })());
const factoryT = cartel(['HECHO EN:', 'MAYO 2023'], 1.2, 0.7);
const jar = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.4, 0.35, 0.6, 20), 0xffffff, 0, 0.3, 0)); const lid = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 20), 0x3a8ae0, -0.2, 0.75, 0); lid.rotation.z = 0.6; g.add(lid);
  const p = plaque(['36M'], '#ffffff', '#111111', 0.6, 0.34); p.position.set(0, 0.3, 0.38); g.add(p); return g; })());
const calE = add(grp(mesh(new THREE.BoxGeometry(0.8, 0.9, 0.08), 0xffffff, 0, 0.45, 0), mesh(new THREE.BoxGeometry(0.8, 0.22, 0.1), 0xe02a4a, 0, 0.82, 0)));
const SCENES = {
  gancho(t, d, cue, T) {
    const tv = cue.voltea ?? d * 0.15, tl = cue.lista ?? d * 0.5, tc = cue.cosas ?? d * 0.85;
    ped(DUO2);
    const k = easeIO(prog(t, tv - 0.2, tv + 0.6)); pBox.visible = true; pBox.scale.setScalar(0.7); A(pBox, 0, 0.18, 0); pBox.rotation.y = k * Math.PI + 0.2 * Math.sin(T);
    if (t > tl - 0.3) { P(ingList, t, tl - 0.3, 0.75); A(ingList, 0.15, 1.3, 0.6); }
    if (t > tc - 0.3) { P(loupe4, t, tc - 0.3, 0.65); A(loupe4, -0.45, 1.3 + 0.05 * Math.sin(T * 2), 0.9); }
    return shot('e1', 7.0, 1.2);
  },
  alcohol(t, d, cue, T) {
    const ta = cue.amargo ?? d * 0.55, tc = cue.caramelo ?? d * 0.88;
    ped(DUO2);
    P(alcB, t, 0.05, 0.9); A(alcB, -0.55, 0.18, 0.2); P(alcTag, t, 0.2, 0.85); A(alcTag, -0.55, 0.65, 0.55);
    if (t > ta - 0.3) { bud(you, 0.6, 0.4, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'frown', brow: 0.8, eye: 0.6, shake: T }); setStink(t, DUO2.clone().add(V(0.6, 1.4, 0.4)), ta - 0.3, 0.25); }
    if (t > tc - 0.3) { P(sweetB, t, tc - 0.3, 0.28); A(sweetB, 0.05, 0.18, 0.6); xMark.visible = true; xMark.scale.setScalar(0.28); A(xMark, 0.05, 1.2, 0.8); }
    return shot('e2', 7.0, 1.2);
  },
  parfum(t, d, cue, T) {
    const tp = cue.parfum ?? d * 0.15, tc = cue.cientos ?? d * 0.4, ts = cue.secreta ?? d * 0.7, tpe = cue.permite ?? d * 0.9;
    ped(DUO2);
    if (t < tc - 0.3) { P(parfumW, t, tp - 0.3, 1.0); A(parfumW, 0, 1.2, 0.3); spin(parfumW, T, 0.2); return shot('e3', 7.0, 1.2); }
    P(safe, t, tc - 0.3, 0.8); A(safe, 0, 0.18, -0.2);
    minis.forEach((m, i) => { if (t < ts - 0.3) { P(m, t, tc - 0.2 + i * 0.05, 1.2); const a = i / 12 * 6.28 + T * 0.6; A(m, Math.cos(a) * 0.9, 1.0 + Math.sin(i) * 0.4, 0.4 + Math.sin(a) * 0.3); } });
    if (t > ts - 0.3) { P(lockE, t, ts - 0.3, 0.75); A(lockE, 0, 0.85, 0.55); }
    if (t > tpe - 0.3) { P(lawTag, t, tpe - 0.3, 0.7); A(lawTag, 0.6, 2.0, 0.2); }
    return shot('e3', 7.2, 1.2);
  },
  alergenos(t, d, cue, T) {
    const tl = cue.linalool ?? d * 0.1, tm = cue.malvados ?? d * 0.45, tf = cue.flores ?? d * 0.65, ta = cue.alergia ?? d * 0.88;
    ped(DUO2);
    molTags.forEach((g, i) => { const t0 = [tl, cue.limonene ?? d * 0.2, cue.citral ?? d * 0.3][i] - 0.3; P(g, t, t0, 0.85); A(g, -0.75 + i * 0.75, 1.75 - (i % 2) * 0.35, 0.4); });
    if (t > tm - 0.3 && t < tf - 0.3) { bud(you, 0, 0.2, 0.45, T, { look: [0, 0.5], mood: 'smile', eye: 1.1 }); check.visible = true; check.scale.setScalar(0.28); A(check, 0.6, 0.9, 0.5); }
    if (t > tf - 0.3) { [limE, rosaE, lavE].forEach((o, i) => { P(o, t, tf - 0.3 + i * 0.12, 0.65); A(o, -0.7 + i * 0.7, 0.45, 0.4); o.rotation.y = 0.4 * Math.sin(T + i); }); }
    if (t > ta - 0.3) { bud(pal, 0.95, 0.7, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.7, eye: 1.2 }); }
    return shot('e4', 7.2, 1.2);
  },
  europa(t, d, cue, T) {
    const tl = cue.larga ?? d * 0.5, to = cue.ochenta ?? d * 0.85;
    ped(DUO2);
    P(euFlag, t, 0.05, 0.8); A(euFlag, -0.4, 1.7, -0.2); euFlag.rotation.y = 0.15 * Math.sin(T * 2);
    if (t > tl - 0.4) { const k = easeOut(prog(t, tl - 0.4, to)); longList.visible = true; longList.scale.set(0.9, 0.2 + 0.8 * k, 1); A(longList, 0.55, 0.3 + 0.63 * (0.2 + 0.8 * k), 0.4); }
    return shot('e5', 7.2, 1.2);
  },
  lote(t, d, cue, T) {
    const tn = cue.numerito ?? d * 0.15, tl = cue.lote ?? d * 0.35, tf = cue.fabrico ?? d * 0.65, to = cue.original ?? d * 0.88;
    ped(DUO2);
    P(lotSide, t, 0.05, 0.75); A(lotSide, -0.2, 0.18, 0); lotSide.rotation.y = 0.15;
    if (t > tn - 0.3) { P(loupe4, t, tn - 0.3, 0.6); A(loupe4, -0.05 + 0.05 * Math.sin(T * 2), 0.6, 0.7); }
    if (t > tf - 0.3) { P(factoryT, t, tf - 0.3, 0.7); A(factoryT, 0.65, 1.85, 0.3); }
    if (t > to - 0.3) { check.visible = true; check.scale.setScalar(0.3); A(check, 0.8, 0.9, 0.5); }
    return shot('e6', 7.0, 1.1);
  },
  pao(t, d, cue, T) {
    const tm = cue.meses ?? d * 0.6;
    ped(DUO2);
    P(jar, t, 0.1, 1.0); A(jar, -0.35, 0.18, 0.2); spin(jar, T, 0.2);
    if (t > tm - 0.3) { P(calE, t, tm - 0.3, 0.8); A(calE, 0.65, 0.18, 0.2); P(pBox, t, tm - 0.1, 0.35); A(pBox, 0.6, 0.18, 0.75); pBox.rotation.y = 0.3; }
    return shot('e7', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    const th = cue.habla ?? d * 0.3, tl = cue.lees ?? d * 0.8;
    ped(DUO2);
    pBox.visible = true; pBox.scale.setScalar(0.6); A(pBox, 0.45, 0.18, 0); pBox.rotation.y = -0.3 + 0.2 * Math.sin(T);
    if (t > th - 0.3) { qMark.visible = false; bud(you, -0.6, 0.4, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.6, eye: 1.2 }); }
    if (t > tl - 0.2) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tl - 0.2, tl + 0.2))) * 0.38); A(qMark, -0.6, 1.75, 0.4); }
    return shot('e8', 7.0, 1.1);
  },
};
const _resetE4 = resetWorld;
resetWorld = function () { _resetE4(); you.userData.nose.visible = false; };
