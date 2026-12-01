// ================================================================== INGREDIENTES ANIMALES DEL PERFUME
Object.assign(PALG, { y1: [0xffd23a, 0xff8a3a], y2: [0xd8a878, 0x8a5a34], y3: [0x9ae08a, 0x3aa05a], y4: [0xff9ad0, 0xe0508a], y5: [0xe8c890, 0xa8784a], y6: [0x7ad0ff, 0x3a8ae0], y7: [0xc89aff, 0x7a4ad8] });
const vitrine = add(grp(mesh(new THREE.BoxGeometry(2.4, 0.1, 0.8), 0x8a5a34, 0, 0.05, 0), new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 0.8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 }))));
vitrine.children[1].position.y = 0.65;
const mus = ['CASTOR', 'CIVETA', 'DAMÁN', '???'].map((n, i) => ({ b: bottleG([0x8a5a34, 0x3a3a3a, 0x9a7a5a, 0xffd23a][i], n) }));
const logsA = [logG(0x8a5a34, 0xd8a870), logG(0x7a4a24, 0xc89860)];
const leatherA = add(grp(mesh(new RoundedBoxGeometry(0.8, 0.3, 0.55, 3, 0.08), 0x8a4a1a, 0, 0.25, 0), mesh(new RoundedBoxGeometry(0.8, 0.5, 0.12, 3, 0.05), 0x8a4a1a, 0, 0.55, -0.22)));
const smokeA = puffSet(8, 0x9a9aa8, 0.1);
const glassA = add(grp(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.3, 0.9, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })), mesh(new THREE.CylinderGeometry(0.32, 0.29, 0.6, 20), 0xe8f4ff, 0, -0.14, 0, { transparent: true, opacity: 0.7 })));
const dropA = add(mesh(new THREE.SphereGeometry(0.08, 10, 8), 0x3a2a1a));
const goodP = puffSet(8, 0xff9ad0, 0.09);
const bottleA = bottleG(0xc89aff, 'PARFUM');
const deerA = add(grp(mesh(new THREE.CapsuleGeometry(0.2, 0.6, 6, 12), 0xb07a4a, 0, 0.55, 0).rotateZ(Math.PI / 2), mesh(new THREE.SphereGeometry(0.18, 12, 10), 0xb07a4a, 0.5, 0.75, 0), ...[[-0.25, 0.12], [0.25, 0.12], [-0.25, -0.12], [0.25, -0.12]].map(([x, z]) => mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8), 0x8a5a34, x, 0.2, z))));
const tagLab = cartel(['NOTAS', 'ANIMÁLICAS'], 1.2, 0.7);
const labA = flaskG(0xc89aff);
const tagRules = cartel(['ÉTICA • PRECIO', 'REGLAS'], 1.3, 0.7);
const SCENES = {
  gancho(t, d, cue, T) {
    const tdo = cue.donde ?? d * 0.7;
    ped(DUO2);
    P(vitrine, t, 0.05, 0.85); A(vitrine, 0, 0.18, -0.1);
    mus.forEach(({ b }, i) => { P(b, t, 0.2 + i * 0.1, 0.2); A(b, -0.8 + i * 0.53, 0.27, -0.1); });
    if (t > tdo - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.38); A(qMark, 0, 1.75, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('y1', 7.2, 1.0);
  },
  castor(t, d, cue, T) {
    const tc = cue.castor ?? d * 0.15, tco = cue.castoreo ?? d * 0.4, tcu = cue.cuero ?? d * 0.65, ts = cue.siglos ?? d * 0.85;
    ped(DUO2);
    P(beaver5, t, tc - 0.3, 0.7); A(beaver5, -0.4, 0.18, 0.1); beaver5.rotation.y = 0.3 + 0.1 * Math.sin(T);
    logsA.forEach((l, i) => { P(l, t, tc + i * 0.1, 0.5); A(l, -0.6 + i * 0.45, 0.18, -0.6); l.rotation.y = 0.3 * i; });
    if (t > tco - 0.3) { P(mus[0].b, t, tco - 0.3, 0.26); A(mus[0].b, 0.55, 0.18, 0.4); }
    if (t > tcu - 0.3) { P(leatherA, t, tcu - 0.3, 0.7); A(leatherA, 1.0, 0.18, -0.2); setPuffs(smokeA, T, DUO2.clone().add(V(0.55, 0.8, 0.4)), 0.35, 0.8, 0.3, 6); }
    return shot('y2', 7.2, 1.1);
  },
  civeta(t, d, cue, T) {
    const tg = cue.gato ?? d * 0.3, th = cue.horrible ?? d * 0.5, tc = cue.calida ?? d * 0.85;
    if (t < th) { ped(DUO2); P(civet5, t, 0.05, 0.85); A(civet5, 0, 0.18, 0.1); civet5.rotation.y = -0.3 + 0.1 * Math.sin(T); return shot('y3', 7.0, 1.0); }
    ped(DUO2); ped(DUO3, true);
    mus[1].b.visible = true; mus[1].b.scale.setScalar(0.28); A(mus[1].b, 0.3, 0.18, 0); setStink(t, DUO2.clone().add(V(0.3, 1.0, 0)), th, 0.35);
    bud(you, -0.55, 0.3, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.8, eye: 0.6, shake: T });
    glassA.visible = true; glassA.scale.setScalar(0.8); A(glassA, 0.3, 0.55, 0, DUO3); if (t > tc - 0.3) setPuffs(goodP, T, DUO3.clone().add(V(0.3, 1.0, 0)), 0.35, 0.6, 0.3, 6);
    bud(pal, -0.55, 0.3, 0.4, T, { look: [0.6, 0.2], rotY: 0.4, mood: t > tc - 0.3 ? 'smile' : 'o', mouthOpen: 0.4, eye: t > tc - 0.3 ? 0.7 : 1 }, DUO3);
    if (t > tc - 0.3) setHearts(t, DUO3.clone().add(V(-0.55, 0.9, 0.3)), tc - 0.3, 2, 0.2);
    return splitShot('y3', 'y4', 7.8, 0.8);
  },
  diluir(t, d, cue, T) {
    const tp = cue.poquita ?? d * 0.45, tc = cue.cuerpo ?? d * 0.8;
    ped(DUO2);
    P(glassA, t, 0.05, 1.0); A(glassA, -0.4, 0.62, 0.2);
    if (t > tp - 0.3) { const k = clamp((t - tp + 0.3) / 0.6); dropA.visible = k < 1; A(dropA, -0.4, lerp(1.8, 0.8, k * k), 0.2); }
    if (t > tc - 0.3) { P(bottleA, t, tc - 0.3, 0.32); A(bottleA, 0.55, 0.18, 0.3); spin(bottleA, T); setSparks(T, DUO2.clone().add(V(0.55, 0.3, 0.3)), 0.5, 1.2, 0xffd23a, 0.6); }
    return shot('y4', 7.0, 1.1);
  },
  hyraceum(t, d, cue, T) {
    const th = cue.hyraceum ?? d * 0.15, tp = cue.petrificada ?? d * 0.35, tr = cue.rocas ?? d * 0.7, tt = cue.tocar ?? d * 0.88;
    ped(DUO2);
    P(rock5, t, 0.05, 0.75); A(rock5, 0, 0.18, -0.1);
    hyrax5.visible = true; hyrax5.scale.setScalar(0.8); A(hyrax5, t > tt - 0.3 ? 0.9 : 0.2, 0.18 + 0.72 * 0.75 * (t > tt - 0.3 ? 0 : 1), 0); hyrax5.rotation.y = t > tt - 0.3 ? 0.5 : -0.3;
    if (t > tp - 0.3) { qMark.visible = t < tr - 0.3; qMark.scale.setScalar(0.3); A(qMark, -0.6, 1.6, 0.3); }
    if (t > tr - 0.3) { clock.visible = true; clock.scale.setScalar(0.3); A(clock, -0.7, 1.6, 0.3); clock.userData.hand.rotation.z = -T * 8; }
    if (t > tt - 0.3) { check.visible = true; check.scale.setScalar(0.28); A(check, 0.9, 1.1, 0.4); }
    return shot('y5', 7.0, 1.0);
  },
  otros(t, d, cue, T) {
    const ta = cue.almizcle ?? d * 0.35, tb = cue.ballena ?? d * 0.7;
    ped(DUO2);
    if (true) { P(deerA, t, 0.1, 0.8); A(deerA, -0.55, 0.18, 0.1); }
    if (t > tb - 0.3) { P(whaleA, t, tb - 0.3, 0.55); A(whaleA, 0.55, 0.5, 0.0); whaleA.rotation.y = -0.4; }
    return shot('y6', 7.2, 1.1);
  },
  hoy(t, d, cue, T) {
    const tl = cue.laboratorio ?? d * 0.2, te = cue.eticas ?? d * 0.4, ta = cue.animalicas ?? d * 0.75;
    ped(DUO2);
    P(labA, t, tl - 0.3, 1.0); A(labA, -0.55, 0.18, 0.2);
    if (t > te - 0.3 && t < ta - 0.3) { P(tagRules, t, te - 0.3, 0.75); A(tagRules, 0.3, 1.85, 0.2); }
    if (t > ta - 0.3) { P(bottleA, t, ta - 0.3, 0.3); A(bottleA, 0.55, 0.18, 0.3); P(tagLab, t, ta - 0.2, 0.7); A(tagLab, 0.45, 1.85, 0.3); }
    return shot('y7', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    beaver5.visible = true; beaver5.scale.setScalar(0.45); A(beaver5, -0.8, 0.18, 0);
    civet5.visible = true; civet5.scale.setScalar(0.6); A(civet5, 0, 0.18, 0.3); civet5.rotation.y = -0.3;
    hyrax5.visible = true; hyrax5.scale.setScalar(0.65); A(hyrax5, 0.85, 0.18, 0); hyrax5.rotation.y = -0.4;
    const tc = cue.cual ?? d * 0.5; if (t > tc) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.6, 0.3); }
    return shot('y1', 7.2, 1.0);
  },
};
const whaleA = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.6, 18, 12), 0x5a6a8a, 0, 0, 0); b.scale.set(1.8, 0.9, 0.9); g.add(b);
  const t = mesh(new THREE.ConeGeometry(0.3, 0.5, 4), 0x5a6a8a, -1.2, 0.15, 0); t.rotation.z = Math.PI / 2; g.add(t); [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, 0.85, 0.15, s * 0.35))); return g; })());
const _resetY = resetWorld;
resetWorld = function () { _resetY(); };
