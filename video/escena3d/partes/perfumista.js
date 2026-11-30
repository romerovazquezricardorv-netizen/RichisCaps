// ================================================================== ¿QUIÉN HACE TU PERFUME?
Object.assign(PALG, { p1: [0xffd23a, 0xff8a3a], p2: [0x7ad0ff, 0x3a8ae0], p3: [0x9ae08a, 0x3aa05a], p4: [0xff9ad0, 0xe0508a], p5: [0xc89aff, 0x7a4ad8], p6: [0x2a3a6a, 0x101830], p7: [0xffb06a, 0xc0603a], p8: [0xd0d8e0, 0x8a96a6] });
const desB = bottleG(0x3a3a4a, 'DESIGNER');
const labs = [0xd0e0ff, 0xffe0d0, 0xe0ffd8, 0xf0d8ff].map((c, i) => buildingG(c, [['CASA A'], ['CASA B'], ['CASA C'], ['CASA D']][i]));
const briefT = cartel(['FRESCO • JOVEN', 'VERANO'], 1.4, 0.8);
const racers = [0xff9ad0, 0x7ad0ff, 0x9ae08a].map((c, i) => bottleG(c, ['A', 'B', 'C'][i]));
const finish = add(grp(...Array.from({ length: 8 }, (_, i) => mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), i % 2 ? 0x111111 : 0xffffff, -1.05 + i * 0.3, 0.02, 0))));
const tagNez = bigT('LE NEZ', 0xffc83a, 0.4);
const coat = add(grp(mesh(new THREE.CylinderGeometry(0.76, 0.86, 0.7, 20, 1, true), 0xffffff, 0, 0.6, 0, { side: THREE.DoubleSide })));
const vials = Array.from({ length: 12 }, (_, i) => add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 8), [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a][i % 6])));
const book4 = add(grp(mesh(new THREE.BoxGeometry(0.9, 0.16, 0.65), 0x3a6aff, 0, 0.08, 0), mesh(new THREE.BoxGeometry(0.85, 0.12, 0.6), 0xfff8e8, 0.03, 0.08, 0)));
const blindP = add(mesh(new THREE.BoxGeometry(1.0, 0.18, 0.5), 0x1a1a1a));
const stripsP = Array.from({ length: 14 }, (_, i) => stripG([0xffffff, 0xfff2d0, 0xffe0f0][i % 3]));
const counter = numSet(['#1', '#58', '#143', '#237'], 0xffc83a, 0.45);
const calendarP = add(grp(mesh(new THREE.BoxGeometry(0.9, 1.0, 0.08), 0xffffff, 0, 0.5, 0), mesh(new THREE.BoxGeometry(0.9, 0.25, 0.1), 0xe02a4a, 0, 0.9, 0)));
const tagAnios = cartel(['MESES', 'O AÑOS'], 1.1, 0.65);
const SCENES = {
  gancho(t, d, cue, T) {
    const tn = cue.nolohizo ?? d * 0.6;
    if (t < tn - 0.12) { ped(DUO2); ped(DUO3, true);
      desB.visible = true; desB.scale.setScalar(0.38); A(desB, 0, 0.18, 0); spin(desB, T);
      labs[0].visible = true; labs[0].scale.setScalar(0.5); A(labs[0], -0.4, 0.18, -0.2, DUO3); qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0.5, 0.9, 0.3, DUO3); qMark.rotation.y = 0.3 * Math.sin(T * 3);
      return splitShot('p1', 'p2', 7.4, 0.8); }
    ped(DUO2);
    desB.visible = true; desB.scale.setScalar(0.32); A(desB, -0.6, 0.18, 0.3);
    bud(pal, 0.55, 0.0, 0.5, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 1.0 }); coatOn(pal, 0.5); pal.userData.nose.visible = true;
    return shot('p2', 7.0, 1.2);
  },
  casas(t, d, cue, T) {
    const te = cue.empresas ?? d * 0.2, tc = cue.casas ?? d * 0.5, t4 = cue.cuatro ?? d * 0.8;
    ped(DUO2);
    labs.forEach((l, i) => { const show = i === 0 || t > t4 - 0.3; if (!show) return; P(l, t, i === 0 ? 0.05 : t4 - 0.3 + i * 0.12, 0.5); A(l, -1.05 + i * 0.7, 0.18, -0.2); });
    if (t > tc - 0.3 && t < t4 - 0.3) { desB.visible = true; desB.scale.setScalar(0.3); A(desB, 0.6, 0.18, 0.5); spin(desB, T); }
    return shot('p3', 7.4, 1.2);
  },
  concurso(t, d, cue, T) {
    const tp = cue.pide ?? d * 0.1, tv = cue.verano ?? d * 0.3, tc = cue.compiten ?? d * 0.5, tg = cue.gana ?? d * 0.68, to = cue.otra ?? d * 0.9;
    ped(DUO2);
    if (t < tc - 0.3) { P(envelope4, t, tp - 0.3, 0.9); A(envelope4, -0.5, 0.25, 0.3); envelope4.rotation.y = 0.2; if (t > tv - 0.6) { P(briefT, t, tv - 0.6, 0.8); A(briefT, 0.4, 1.6, 0.3); } return shot('p4', 7.0, 1.2); }
    finish.visible = true; A(finish, 0, 0.19, -0.55);
    racers.forEach((b, i) => { b.visible = true; b.scale.setScalar(0.22); const sp = [1.0, 0.8, 0.9][i]; const k = clamp((t - tc + 0.3) / (tg - tc + 0.3) * sp); A(b, -0.7 + i * 0.7, 0.18 + 0.05 * Math.abs(Math.sin(T * 10 + i)), lerp(0.9, -0.4, k)); });
    if (t > tg - 0.2 && t < to - 0.2) { P(trophy4, t, tg - 0.2, 0.6); A(trophy4, -0.7, 1.0, -0.4); }
    if (t > to - 0.2) { P(trophy4, t, to - 0.2, 0.6); A(trophy4, 0.7, 1.0, -0.4); bud(you, -0.95, 0.6, 0.32, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'frown', brow: 0.6 }); }
    return shot('p4', 7.2, 1.1);
  },
  nariz(t, d, cue, T) {
    const tn = cue.nez ?? d * 0.3, te = cue.escritorio ?? d * 0.6, to = cue.organo ?? d * 0.85;
    ped(DUO2);
    if (t < te - 0.3) { bud(pal, 0, 0.3, 0.55, T, { look: [0, 0.3], mood: 'smile' }); coatOn(pal, 0.55); pal.userData.nose.visible = true; pal.userData.nose.scale.setScalar(1 + 0.8 * spring(prog(t, tn - 0.2, tn + 0.3)));
      if (t > tn - 0.2) { P(tagNez, t, tn - 0.2, 0.9); A(tagNez, 0, 1.95, 0.4); } return shot('p5', 7.0, 1.2); }
    P(organ4, t, te - 0.3, 0.8); A(organ4, 0, 0.18, -0.4);
    bud(pal, 0.85, 0.5, 0.38, T, { look: [-0.6, 0.0], rotY: -0.5, mood: 'smile' }); coatOn(pal, 0.38); pal.userData.nose.visible = true;
    return shot('p5', 7.2, 1.0);
  },
  escuela(t, d, cue, T) {
    const tq = cue.quimica ?? d * 0.1, tc = cue.cientos ?? d * 0.55, to = cue.ojos ?? d * 0.85;
    ped(DUO2);
    if (t < tc - 0.3) { P(book4, t, tq - 0.3, 1.0); A(book4, -0.5, 0.18, 0.4); P(flaskG_, t, tq, 0.8); A(flaskG_, 0.5, 0.18, 0.3); bud(you, 0, -0.4, 0.42, T, { look: [0, 0.0], mood: 'smile', eye: 0.8 });
      clock.visible = true; clock.scale.setScalar(0.3); A(clock, 0.85, 1.6, 0.2); clock.userData.hand.rotation.z = -T * 5; return shot('p6', 7.0, 1.1); }
    vials.forEach((v, i) => { P(v, t, tc - 0.3 + i * 0.04, 1.4); A(v, -1.0 + (i % 6) * 0.4, 0.35 + Math.floor(i / 6) * 0.45, -0.4 - Math.floor(i / 6) * 0.3); });
    bud(you, 0, 0.5, 0.48, T, { look: [0, 0.3], mood: 'smile', eye: 0.7, blink: 0.4 }); you.userData.nose.visible = true;
    if (t > to - 0.3) { blindP.visible = true; blindP.scale.setScalar(0.48); blindP.position.copy(you.position).add(V(0, 1.62 * 0.48 + you.userData.body.position.y * 0.48, 0.17)); }
    return shot('p6', 7.2, 1.1);
  },
  pocos(t, d, cue, T) {
    const ta = cue.astronautas ?? d * 0.3, tc = cue.cuenta ?? d * 0.6, tp = cue.poquisimos ?? d * 0.85;
    ped(DUO2);
    bud(pal, -0.6, 0.2, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); coatOn(pal, 0.45); pal.userData.nose.visible = true;
    if (t > ta - 0.4) { P(helmet4, t, ta - 0.4, 0.75); A(helmet4, 0.6, 0.18, 0.1); helmet4.rotation.y = -0.3 + 0.1 * Math.sin(T); }
    if (t > tc - 0.2 && t < tp - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('p7', 7.2, 1.2);
  },
  pruebas(t, d, cue, T) {
    const tp = cue.pruebas ?? d * 0.2, ti = cue.idea ?? d * 0.7;
    ped(DUO2);
    if (t < ti - 0.4) { stripsP.forEach((s, i) => { P(s, t, tp - 0.3 + i * 0.08, 0.5); A(s, -1.0 + (i % 7) * 0.33, 0.18, 0.4 - Math.floor(i / 7) * 0.6); s.rotation.z = 0.1 * Math.sin(T * 2 + i); });
      const k = Math.min(3, Math.floor(clamp((t - tp + 0.3) / (ti - tp)) * 4)); showOne(counter, k, 0, 1.7, 0.3, 0.9); return shot('p8', 7.4, 1.2); }
    P(calendarP, t, ti - 0.4, 0.8); A(calendarP, -0.5, 0.18, 0); P(tagAnios, t, ti - 0.2, 0.75); A(tagAnios, 0.5, 1.6, 0.3);
    P(desB, t, ti, 0.3); A(desB, 0.6, 0.18, 0.5); spin(desB, T);
    return shot('p8', 7.0, 1.1);
  },
  final(t, d, cue, T) {
    const th = cue.hizo ?? d * 0.5, tg = cue.gustaria ?? d * 0.8;
    ped(DUO2);
    bud(you, -0.55, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.3, mood: 'smile' }); youBottle.visible = true;
    if (t > th - 0.4) { bud(pal, 0.65, -0.2, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', armL: 2.2 }); coatOn(pal, 0.42); pal.userData.nose.visible = true; setHearts(t, DUO2.clone().add(V(0.05, 1.0, 0.3)), th - 0.2, 3, 0.3); }
    if (t > tg) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, tg, tg + 0.4))) * 0.4); A(qMark, -0.55, 1.9, 0.4); }
    return shot('p1', 7.0, 1.2);
  },
};
const flaskG_ = flaskG(0x9ae08a);
function coatOn(b, s) { coat.visible = true; coat.scale.setScalar(s); coat.position.copy(b.position).add(V(0, (b.userData.body.position.y) * s, 0)); }
const _resetP = resetWorld;
resetWorld = function () { _resetP(); you.userData.nose.visible = false; pal.userData.nose.visible = false; pal.userData.nose.scale.setScalar(1); };
