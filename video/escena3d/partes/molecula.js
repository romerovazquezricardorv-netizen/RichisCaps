// ================================================================== LA MOLÉCULA QUE ALGUNOS NO PUEDEN OLER
Object.assign(PALG, { q1: [0xd0d8e0, 0x8a96a6], q2: [0xffd23a, 0xff8a3a], q3: [0x7ad0ff, 0x3a8ae0], q4: [0xc89aff, 0x7a4ad8], q5: [0x9ae08a, 0x3aa05a], q6: [0xff9ad0, 0xe0508a], q7: [0xd8a878, 0x8a5a34] });
const ghostB = bottleG(0xe8eef8, 'MOLÉCULA');
const isoMol = moleculeG([0xb07a4a, 0xd8a878, 0xffffff, 0x8a5a34]);
const velvetLog = logG(0x8a4a7a, 0xd8a0c8);
const manyB = Array.from({ length: 10 }, (_, i) => bottleG([0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff][i % 5], 'PARFUM'));
const tagLab = cartel(['LABORATORIO', '1973'], 1.3, 0.7);
const isoP = puffSet(10, 0xd8a878, 0.1), isoP2 = puffSet(10, 0xd8a878, 0.1);
const homeQ = shopG(0xffe0b0, ['TU CASA', '']);
const tinyIso = add(mesh(new THREE.SphereGeometry(0.12, 14, 10), 0xffc83a, 0, 0, 0, { emissive: 0xffa000, emissiveIntensity: 0.3 }));
const tagImp = cartel(['¡POQUITA', 'CANTIDAD!'], 1.2, 0.7);
const stripM = stripG(0xffffff);
function blinkB(b, T) { b.visible = (T * 2.2) % 1 < 0.55; }
const SCENES = {
  gancho(t, d, cue, T) {
    const tf = cue.famoso ?? d * 0.7;
    ped(DUO2);
    ghostB.visible = true; ghostB.scale.setScalar(0.45); A(ghostB, 0, 0.18, 0); spin(ghostB, T); if (t < tf - 0.3) blinkB(ghostB, T);
    bud(you, -0.85, 0.6, 0.38, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'o', mouthOpen: 0.5, eye: 1.2 }); you.userData.nose.visible = true;
    if (t > tf - 0.3) setSparks(T, DUO2.clone().add(V(0, 0.5, 0)), 1.2, 2.0, 0xffd23a, 0.6);
    return shot('q1', 7.0, 1.2);
  },
  ingrediente(t, d, cue, T) {
    const ts = cue.solo ?? d * 0.3, ti = cue.iso ?? d * 0.75;
    ped(DUO2);
    ghostB.visible = true; ghostB.scale.setScalar(0.38); A(ghostB, -0.6, 0.18, 0.2);
    if (t > ts - 0.3) { P(isoMol, t, ts - 0.3, 0.75); A(isoMol, 0.45, 1.3 + 0.1 * Math.sin(T * 2), 0.3); isoMol.rotation.y = T; isoMol.rotation.x = 0.3 * Math.sin(T); }
    return shot('q2', 7.0, 1.2);
  },
  historia(t, d, cue, T) {
    const tl = cue.lab ?? d * 0.2, tt = cue.terciopelo ?? d * 0.5, tm = cue.miles ?? d * 0.85;
    ped(DUO2);
    if (t < tt - 0.3) { P(tagLab, t, tl - 0.4, 0.8); A(tagLab, 0, 1.9, 0.2); P(flaskM, t, tl - 0.2, 1.0); A(flaskM, -0.5, 0.18, 0.3); P(isoMol, t, tl, 0.5); A(isoMol, 0.5, 1.0, 0.3); isoMol.rotation.y = T; return shot('q3', 7.0, 1.2); }
    if (t < tm - 0.3) { P(velvetLog, t, tt - 0.3, 1.0); A(velvetLog, 0, 0.35, 0.2); velvetLog.rotation.y = 0.3 * Math.sin(T); setPuffs(isoP, T, DUO2.clone().add(V(0, 0.8, 0.2)), 0.3, 1.0, 0.5, 7); return shot('q7', 6.8, 1.0); }
    manyB.forEach((b, i) => { P(b, t, tm - 0.3 + i * 0.05, 0.18); A(b, -1.0 + (i % 5) * 0.5, 0.18, 0.5 - Math.floor(i / 5) * 0.7); });
    return shot('q7', 7.2, 1.0);
  },
  raro(t, d, cue, T) {
    const tp = cue.perfecto ?? d * 0.3;
    if (t < tp) { ped(DUO2); P(isoMol, t, 0, 0.6); A(isoMol, 0, 1.3, 0.2); isoMol.rotation.y = T; return shot('q4', 7.0, 1.2); }
    ped(DUO2); ped(DUO3, true);
    bud(you, -0.4, 0.2, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    setPuffs(isoP, T, DUO2.clone().add(V(0.6, 0.4, 0.2)), 0.4, 0.9, 0.3, 7); setHearts(t, DUO2.clone().add(V(-0.4, 0.9, 0.3)), tp, 3, 0.3);
    bud(pal, -0.4, 0.2, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.6 }, DUO3); pal.userData.nose.visible = true;
    setPuffs(isoP2, T, DUO3.clone().add(V(0.6, 0.4, 0.2)), 0.4, 0.9, 0.3, 7);
    qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0.4, 1.3, 0.3, DUO3); qMark.rotation.y = 0.3 * Math.sin(T * 3);
    return splitShot('q5', 'q1', 7.4, 0.8);
  },
  efecto(t, d, cue, T) {
    const tdj = cue.dejan ?? d * 0.2, tn = cue.notan ?? d * 0.35, ta = cue.acostumbra ?? d * 0.55, tc = cue.casa ?? d * 0.72, ti = cue.invisible ?? d * 0.9;
    ped(DUO2);
    if (t < ta - 0.3 || t > ti - 0.4) {
      bud(you, 0, 0.3, 0.48, T, { look: [0, 0.2], mood: 'frown', eye: 0.9, brow: 0.4 }); you.userData.nose.visible = true;
      setPuffs(isoP, T, DUO2.clone().add(V(0, 0.4, 0.3)), 0.3, 1.2, 0.7, 8);
      if (t > tn - 0.3) { bud(pal, -0.95, -0.2, 0.36, T, { look: [0.6, 0.0], rotY: 0.6, mood: 'o', mouthOpen: 0.6, eye: 1.3 }); pal.userData.nose.visible = true;
        setHearts(t, DUO2.clone().add(V(-0.95, 0.9, -0.1)), tn - 0.3, 2, 0.2); }
      if (t > ti - 0.4) { ghostB.visible = true; ghostB.scale.setScalar(0.28); A(ghostB, 0.85, 0.18, 0.4); blinkB(ghostB, T); }
      return shot('q6', 7.2, 1.2);
    }
    P(homeQ, t, ta - 0.3, 0.6); A(homeQ, -0.2, 0.18, -0.3);
    bud(you, 0.75, 0.5, 0.4, T, { look: [-0.5, 0.2], rotY: -0.4, mood: 'smile', eye: 0.8 }); you.userData.nose.visible = true;
    if (t > tc - 0.3) { zzz.visible = true; zzz.scale.setScalar(1); A(zzz, 0.75, 1.6 + 0.1 * Math.sin(T * 2), 0.6); }
    return shot('q6', 7.2, 1.1);
  },
  piel(t, d, cue, T) {
    const tdi = cue.distinto ?? d * 0.4, tm = cue.mejorada ?? d * 0.85;
    ped(DUO2);
    bud(you, -0.65, 0.2, 0.42, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile' });
    if (t > tdi - 0.3) { bud(pal, 0.65, 0.2, 0.42, T, { look: [-0.4, 0.2], rotY: -0.3, mood: 'smile' }); }
    setPuffs(isoP, T, DUO2.clone().add(V(-0.65, 0.9, 0.3)), 0.3, 0.8, 0.3, 5); if (t > tdi - 0.3) setPuffs(isoP2, T, DUO2.clone().add(V(0.65, 0.9, 0.3)), 0.3, 0.8, 0.3, 5);
    isoP2.forEach(p => p.material.color.setHex(0xc89aff));
    if (t > tm - 0.3) setSparks(T, DUO2.clone().add(V(0, 0.5, 0.2)), 1.3, 1.8, 0xffd23a, 0.5);
    return shot('q4', 7.2, 1.2);
  },
  secreto(t, d, cue, T) {
    const tp = cue.poquita ?? d * 0.55, ti = cue.impureza ?? d * 0.88;
    ped(DUO2);
    P(isoMol, t, 0.1, 0.8); A(isoMol, -0.35, 1.2, 0); isoMol.rotation.y = T * 0.6;
    if (t > tp - 0.4) { P(tinyIso, t, tp - 0.4, 1.0); A(tinyIso, 0.7, 0.75, 0.6); P(loupe4, t, tp - 0.2, 0.75); A(loupe4, 0.7 + 0.05 * Math.sin(T * 2), 0.85, 0.85); }
    if (t > ti - 0.3) { P(tagImp, t, ti - 0.3, 0.7); A(tagImp, 0.55, 2.0, 0.3); setSparks(T, DUO2.clone().add(V(0.7, 0.5, 0.6)), 0.4, 1.0, 0xffd23a, 0.7); }
    return shot('q2', 7.0, 1.2);
  },
  probar(t, d, cue, T) {
    const tt = cue.tira ?? d * 0.2, tp = cue.pielp ?? d * 0.4, tti = cue.tiempo ?? d * 0.55, ta = cue.alguien ?? d * 0.8;
    ped(DUO2);
    if (t < tp - 0.3) { P(stripM, t, tt - 0.4, 0.9); A(stripM, 0.3, 0.18, 0.3); xMark.visible = t > tt; xMark.scale.setScalar(0.3); A(xMark, 0.3, 1.8, 0.5); bud(you, -0.6, 0.3, 0.45, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'frown', brow: 0.4 }); return shot('q5', 7.0, 1.2); }
    bud(you, -0.5, 0.3, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.4 }); you.userData.nose.visible = true; check.visible = t < tti - 0.3; check.scale.setScalar(0.28); A(check, -0.5, 1.6, 0.4);
    if (t > tti - 0.3) { clock.visible = true; clock.scale.setScalar(0.3); A(clock, -0.5, 1.75, 0.3); clock.userData.hand.rotation.z = -T * 4; }
    if (t > ta - 0.3) { bud(pal, 0.65, 0.2, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'o', mouthOpen: 0.6 }); pal.userData.nose.visible = true; }
    return shot('q5', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    const te = cue.eres ?? d * 0.5;
    ped(DUO2);
    ghostB.visible = true; ghostB.scale.setScalar(0.36); A(ghostB, 0.6, 0.18, 0.2); spin(ghostB, T); blinkB(ghostB, T);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.3, mood: 'o', mouthOpen: 0.5 }); you.userData.nose.visible = true;
    if (t > te - 0.3) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, te - 0.3, te + 0.1))) * 0.4); A(qMark, -0.5, 1.9, 0.4); }
    return shot('q1', 7.0, 1.2);
  },
};
const flaskM = flaskG(0xd8a878);
const _resetQ = resetWorld;
resetWorld = function () { _resetQ(); you.userData.nose.visible = false; pal.userData.nose.visible = false; isoP2.forEach(p => p.material.color.setHex(0xd8a878)); };
