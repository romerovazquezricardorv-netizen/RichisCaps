// ================================================================== COLONIA, EDT, EDP, PARFUM
Object.assign(PALG, { c1: [0xffd23a, 0xff8a3a], c2: [0x7ad0ff, 0x3a8ae0], c3: [0x9ae08a, 0x3aa05a], c4: [0xff9ad0, 0xe0508a], c5: [0xffc83a, 0xc0803a], c6: [0xc89aff, 0x7a4ad8], c7: [0xff8a5a, 0xc04a2a] });
const CC = [0x7ad0ff, 0x9ae08a, 0xff9ad0, 0xffc83a], CN = ['COLONIA', 'EDT', 'EDP', 'PARFUM'], CP = [0.12, 0.33, 0.6, 0.9];
const cBot = CC.map((c, i) => bottleG(c, CN[i]));
const cBar = CC.map(c => barG(c));
const cLbl = CN.map((n, i) => plaqueG([n, ['2–5 %', '5–15 %', '15–20 %', '20–30 %'][i]], '#ffffff', '#111111', 0.9, 0.5));
const oilF = flaskG(0xffc83a), alcF = flaskG(0xe8f4ff);
const oilL = plaqueG(['ACEITE', 'AROMÁTICO'], '#ffd23a', '#111111', 0.9, 0.5), alcL = plaqueG(['ALCOHOL', 'Y AGUA'], '#ffffff', '#111111', 0.9, 0.5);
const money = cartel(['$ $ $', ''], 1.0, 0.55);
const sun4 = sunG, moon4 = add(mesh(new THREE.SphereGeometry(0.35, 18, 12), 0xf2f2d0));
const pfP = puffSet(12, 0xff9ad0, 0.1), pfP2 = puffSet(12, 0xffc83a, 0.1);
const tagLey = cartel(['CADA MARCA', 'PONE LOS SUYOS'], 1.4, 0.75);
const cBox = boxG(0x2a2a4a, 'EDP');
function lineup(t, T, hi = -1, z = 0, t0 = 0) {
  cBot.forEach((b, i) => { P(b, t, t0 + i * 0.12, i === hi ? 0.36 : 0.28); A(b, -1.05 + i * 0.7, 0.18, z); if (i === hi) { spin(b, T); b.position.y += 0.05 * Math.abs(Math.sin(T * 4)); } else b.rotation.y = 0; });
}
function bars(t, T, upto, hi, t0) {
  cBar.forEach((b, i) => { if (i > upto) return; P(b, t, t0 + i * 0.1, 0.75); A(b, -0.93 + i * 0.62, 0.18, 0.2); b.userData.fill.scale.y = Math.max(0.001, CP[i] * 1.6 * easeOut(prog(t, t0 + 0.2, t0 + 1.0)));
    cLbl[i].visible = true; cLbl[i].scale.setScalar(i === hi ? 0.78 : 0.62); A(cLbl[i], -0.93 + i * 0.62, 1.45 + (i % 2) * 0.38, 0.4 + (i === hi ? 0.1 : 0)); });
}
const SCENES = {
  gancho(t, d, cue, T) {
    const tv = cue.varias ?? d * 0.3, td = cue.doble ?? d * 0.75;
    ped(DUO2); lineup(t, T, t > td - 0.3 ? 3 : (t > tv - 0.3 ? Math.floor(T * 2) % 4 : -1), 0, 0.05);
    if (t > td - 0.3) { P(money, t, td - 0.3, 0.75); A(money, 0.95, 1.6, 0.3); }
    return shot('c1', 7.4, 1.2);
  },
  secreto(t, d, cue, T) {
    const tc = cue.concentracion ?? d * 0.3, ta = cue.aceite ?? d * 0.6, tal = cue.alcohol ?? d * 0.85;
    ped(DUO2);
    if (t < ta - 0.3) { cBot[2].visible = true; cBot[2].scale.setScalar(0.5); A(cBot[2], 0, 0.18, 0); spin(cBot[2], T); return shot('c6', 7.0, 1.2); }
    P(oilF, t, ta - 0.3, 0.9); A(oilF, -0.55, 0.18, 0.2); P(oilL, t, ta - 0.2, 0.9); A(oilL, -0.55, 1.6, 0.3);
    if (t > tal - 0.3) { P(alcF, t, tal - 0.3, 1.3); A(alcF, 0.55, 0.18, 0.2); P(alcL, t, tal - 0.2, 0.9); A(alcL, 0.6, 1.95, 0.3); }
    return shot('c6', 7.0, 1.1);
  },
  colonia(t, d, cue, T) { const tp = cue.poquito ?? d * 0.8; ped(DUO2); bars(t, T, 0, 0, 0.1);
    if (t > tp - 0.3) { clock.visible = true; clock.scale.setScalar(0.3); A(clock, 0.6, 1.0, 0.3); clock.userData.hand.rotation.z = -T * 6; } return shot('c2', 7.4, 1.2); },
  edt(t, d, cue, T) { const td = cue.dia ?? d * 0.8; ped(DUO2); bars(t, T, 1, 1, -1);
    if (t > td - 0.3) { sun4.visible = true; sun4.scale.setScalar(0.35); A(sun4, 1.0, 1.0, 0.0); sun4.rotation.z = T * 0.5; } return shot('c3', 7.4, 1.2); },
  edp(t, d, cue, T) { const tr = cue.rico ?? d * 0.8; ped(DUO2); bars(t, T, 2, 2, -1);
    if (t > tr - 0.3) setHearts(t, DUO2.clone().add(V(0.6, 1.0, 0.4)), tr - 0.3, 3, 0.3); return shot('c4', 7.4, 1.2); },
  parfum(t, d, cue, T) { const tc = cue.caro ?? d * 0.8; ped(DUO2); bars(t, T, 3, 3, -1);
    if (t > tc - 0.3) { P(money, t, tc - 0.3, 0.7); A(money, 0.55, 2.15, 0.3); } return shot('c5', 7.4, 1.2); },
  dura(t, d, cue, T) {
    const tdp = cue.depende ?? d * 0.3, th = cue.horas ?? d * 0.6, tt = cue.todo ?? d * 0.85;
    ped(DUO2);
    if (t < th - 0.3) { bud(you, -0.3, 0.3, 0.5, T, { look: [0.4, 0.3], rotY: 0.2, mood: 'o', mouthOpen: 0.5 }); youBottle.visible = true;
      clock.visible = true; clock.scale.setScalar(0.4); A(clock, 0.7, 1.4, 0.2); clock.userData.hand.rotation.z = -T * 2; return shot('c6', 7.0, 1.2); }
    cBot[0].visible = true; cBot[0].scale.setScalar(0.3); A(cBot[0], -0.6, 0.18, 0.2); setPuffs(pfP, T, DUO2.clone().add(V(-0.6, 0.9, 0.2)), 0.9, 0.9, 0.3, t > tt ? 3 : 8);
    clock.visible = true; clock.scale.setScalar(0.28); A(clock, -0.6, 2.0, 0.1); clock.userData.hand.rotation.z = -T * 6;
    if (t > tt - 0.3) { P(cBot[3], t, tt - 0.3, 0.3); A(cBot[3], 0.6, 0.18, 0.2); setPuffs(pfP2, T, DUO2.clone().add(V(0.6, 0.9, 0.2)), 0.25, 0.7, 0.3, 8);
      P(sun4, t, tt - 0.2, 0.25); A(sun4, 0.4, 2.0, 0); P(moon4, t, tt, 0.6); A(moon4, 0.9, 2.0, 0); }
    return shot('c3', 7.2, 1.2);
  },
  ojo(t, d, cue, T) {
    const tl = cue.ley ?? d * 0.15, tm = cue.marca ?? d * 0.3, tf = cue.fuerte ?? d * 0.5, tp = cue.pegadito ?? d * 0.92;
    if (t >= tf && t < tp - 0.12) {
      ped(DUO2); ped(DUO3, true);
      cBot[2].visible = true; cBot[2].scale.setScalar(0.3); A(cBot[2], 0, 0.18, 0); setPuffs(pfP, T, DUO2.clone().add(V(0, 0.7, 0.2)), 0.5, 0.9, 0.9);
      cBot[3].visible = true; cBot[3].scale.setScalar(0.3); A(cBot[3], 0, 0.18, 0, DUO3); setPuffs(pfP2, T, DUO3.clone().add(V(0, 0.8, 0.2)), 0.3, 0.6, 0.35);
      return splitShot('c4', 'c5', 6.8, 0.8);
    }
    ped(DUO2);
    if (t < tf) { bars(t, T, 3, -1, -2); if (t > tl - 0.3) { xMark.visible = true; xMark.scale.setScalar(0.45); A(xMark, 0, 1.0, 0.8); }
      if (t > tm - 0.3) { P(tagLey, t, tm - 0.3, 0.8); A(tagLey, 0, 2.2, 0.4); } return shot('c7', 7.6, 1.3); }
    cBot[3].visible = true; cBot[3].scale.setScalar(0.35); A(cBot[3], 0.5, 0.18, 0.2); setPuffs(pfP2, T, DUO2.clone().add(V(0.5, 0.9, 0.2)), 0.3, 0.5, 0.3, 8);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, 0.0], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    return shot('c5', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    const tr = cue.truco ?? d * 0.2, tdi = cue.distinto ?? d * 0.45, te = cue.etiqueta ?? d * 0.7, tp = cue.prefieres ?? d * 0.9;
    ped(DUO2);
    if (t < te - 0.3) { P(cBox, t, tr - 0.5, 0.55); A(cBox, -0.5, 0.18, 0); cBox.rotation.y = 0.3; P(cBot[2], t, tr - 0.3, 0.3); A(cBot[2], 0.5, 0.18, 0.3); spin(cBot[2], T);
      if (t > tdi - 0.3) { bud(you, 0.95, 0.6, 0.35, T, { look: [-0.6, 0.2], rotY: -0.5, mood: 'smile', eye: 0.7 }); you.userData.nose.visible = true; } return shot('c1', 7.0, 1.1); }
    lineup(t, T, Math.floor(T * 1.5) % 4, 0, te - 0.8);
    if (t > tp - 0.2) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tp - 0.2, tp + 0.2))) * 0.4); A(qMark, 0, 1.6, 0.4); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('c1', 7.4, 1.2);
  },
};
const _resetCC = resetWorld;
resetWorld = function () { _resetCC(); you.userData.nose.visible = false; };
