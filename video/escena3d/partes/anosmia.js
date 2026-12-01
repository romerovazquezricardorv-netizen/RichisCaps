// ================================================================== ¿QUÉ PASA CUANDO PIERDES EL OLFATO?
Object.assign(PALG, { n1: [0xd0d8e0, 0x8a96a6], n2: [0x7ad0ff, 0x3a8ae0], n3: [0x9ae08a, 0x3aa05a], n4: [0xffd23a, 0xff8a3a], n5: [0xff8a5a, 0xc04a2a], n6: [0xc89aff, 0x7a4ad8], n7: [0xff9ad0, 0xe0508a] });
const perfN = bottleG(0xff9ad0, 'PARFUM');
const coffeeN = add(grp(mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.6, 20), 0xffffff, 0, 0.3, 0), mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.04, 20), 0x5a3218, 0, 0.58, 0), mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 14), 0xffffff, 0.42, 0.32, 0)));
const coffeeP = puffSet(8, 0xa0785a, 0.08);
const trash = add(grp(mesh(new THREE.CylinderGeometry(0.4, 0.33, 0.8, 16), 0x6a7a8a, 0, 0.4, 0, { metalness: 0.4 }), mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 16), 0x5a6a7a, 0, 0.84, 0), mesh(new THREE.BoxGeometry(0.2, 0.06, 0.06), 0x4a5a6a, 0, 0.92, 0)));
const muteN = add(grp(mesh(new THREE.TorusGeometry(0.4, 0.07, 8, 24), 0xe02a4a), mesh(new THREE.BoxGeometry(0.8, 0.09, 0.09), 0xe02a4a, 0, 0, 0).rotateZ(-Math.PI / 4)));
const tagCovid = cartel(['VIRUS • GOLPES', 'SINUSITIS • EDAD'], 1.4, 0.7);
const candy = add(grp(mesh(new THREE.SphereGeometry(0.22, 14, 10), 0xff3a8a), mesh(new THREE.ConeGeometry(0.15, 0.25, 8), 0xff3a8a, 0.3, 0, 0).rotateZ(Math.PI / 2), mesh(new THREE.ConeGeometry(0.15, 0.25, 8), 0xff3a8a, -0.3, 0, 0).rotateZ(-Math.PI / 2)));
const clip = add(mesh(new THREE.BoxGeometry(0.35, 0.12, 0.12), 0xffd23a));
const stove = add(grp(mesh(new THREE.BoxGeometry(1.2, 0.9, 0.8), 0xe8e8f0, 0, 0.45, 0), mesh(new THREE.BoxGeometry(1.2, 0.05, 0.8), 0x2a2a3a, 0, 0.92, 0), ...[-0.3, 0.3].map(x => mesh(new THREE.TorusGeometry(0.15, 0.03, 6, 16), 0x4a4a5a, x, 0.96, 0).rotateX(Math.PI / 2)), mesh(new THREE.BoxGeometry(0.8, 0.4, 0.04), 0x2a2a3a, 0, 0.45, 0.41)));
const gasP = puffSet(10, 0xb0e070, 0.12);
const badFood = add(grp(mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.08, 20), 0xffffff, 0, 0.04, 0), mesh(new THREE.SphereGeometry(0.25, 12, 10), 0x8a9a3a, 0, 0.18, 0)));
const jars = [['ROSA', 0xff6fa0], ['LIMÓN', 0xffd23a], ['CLAVO', 0x8a4a2a], ['EUCALIPTO', 0x3ac08a]].map(([n, c]) => ({ b: bottleG(c, n), l: plaqueG([n], '#ffffff', '#111111', 0.75, 0.32) }));
const calN = add(grp(mesh(new THREE.BoxGeometry(0.8, 0.9, 0.08), 0xffffff, 0, 0.45, 0), mesh(new THREE.BoxGeometry(0.8, 0.22, 0.1), 0xe02a4a, 0, 0.82, 0)));
const tagMeses = cartel(['2 VECES AL DÍA', 'POR MESES'], 1.3, 0.7);
const steth = add(grp(mesh(new THREE.TorusGeometry(0.35, 0.03, 6, 20, Math.PI), 0x2a2a3a, 0, 0, 0).rotateZ(Math.PI), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 14), 0xb0b0c0, 0.05, -0.55, 0.05, { metalness: 0.6 }).rotateX(Math.PI / 2)));
const crossN = add(grp(mesh(new THREE.BoxGeometry(0.5, 0.15, 0.1), 0xe02a4a), mesh(new THREE.BoxGeometry(0.15, 0.5, 0.1), 0xe02a4a)));
function muteOn(b, s) { muteN.visible = true; muteN.scale.setScalar(s * 0.55); muteN.position.copy(b.position).add(V(0, 1.3 * s + b.userData.body.position.y * s, 0.85 * s)); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tp = cue.perfume ?? d * 0.6, tc = cue.cafe ?? d * 0.85;
    ped(DUO2);
    bud(you, -0.4, 0.3, 0.5, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'o', mouthOpen: 0.5, eye: 1.2 }); you.userData.nose.visible = true;
    if (t > tp - 0.3) { P(perfN, t, tp - 0.3, 0.28); A(perfN, 0.5, 0.18, 0.3); xMark.visible = true; xMark.scale.setScalar(0.22); A(xMark, 0.5, 1.15, 0.5); }
    if (t > tc - 0.3) { P(coffeeN, t, tc - 0.3, 0.7); A(coffeeN, 1.0, 0.18, 0.6); }
    return shot('n1', 7.0, 1.2);
  },
  nombre(t, d, cue, T) {
    const ta = cue.anosmia ?? d * 0.2, tc = cue.causas ?? d * 0.75;
    ped(DUO2);
    bud(you, 0, 0.3, 0.55, T, { look: [0, 0.2], mood: 'frown', brow: 0.5 }); you.userData.nose.visible = true;
    if (t > ta - 0.2) muteOn(you, 0.55);
    if (t > tc - 0.3) { P(tagCovid, t, tc - 0.3, 0.75); A(tagCovid, 0, 2.15, 0.2); }
    return shot('n2', 7.0, 1.2);
  },
  parosmia(t, d, cue, T) {
    const tm = cue.mal ?? d * 0.4, tb = cue.basura ?? d * 0.8;
    if (t < tm) { ped(DUO2); P(coffeeN, t, 0.1, 0.9); A(coffeeN, 0, 0.18, 0.2); setPuffs(coffeeP, T, DUO2.clone().add(V(0, 0.8, 0.2)), 0.4, 0.8, 0.3); qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.75, 1.3, 0.2); return shot('n3', 7.0, 1.0); }
    ped(DUO2); ped(DUO3, true);
    coffeeN.visible = true; coffeeN.scale.setScalar(0.75); A(coffeeN, 0.3, 0.18, 0.2); setPuffs(coffeeP, T, DUO2.clone().add(V(0.3, 0.7, 0.2)), 0.4, 0.7, 0.3, 6);
    bud(you, -0.5, 0.3, 0.42, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 });
    if (t > tb - 0.4) { P(trash, t, tb - 0.4, 0.7); A(trash, 0.3, 0.18, 0.2, DUO3); setStink(t, DUO3.clone().add(V(0.3, 0.8, 0.2)), tb - 0.3, 0.3); }
    else { coffeeN.visible = true; }
    bud(pal, -0.5, 0.3, 0.42, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.8, eye: 0.7, shake: t > tb - 0.3 ? T : 0 }, DUO3);
    return splitShot('n4', 'n3', 7.8, 0.8);
  },
  sabor(t, d, cue, T) {
    const ts = cue.sabe ?? d * 0.15, to = cue.olor ?? d * 0.35, td = cue.dulce ?? d * 0.55, tq = cue.deque ?? d * 0.88;
    ped(DUO2);
    if (t < td - 0.3) { P(badFood, t, 0.05, 0.9); A(badFood, 0.5, 0.18, 0.4); bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, -0.2], rotY: 0.3, mood: 'frown', brow: 0.4 });
      if (t > to - 0.3) { P(tagSabor, t, to - 0.3, 0.75); A(tagSabor, 0.35, 1.8, 0.2); } return shot('n4', 7.0, 1.1); }
    bud(you, -0.2, 0.3, 0.55, T, { look: [0.4, 0.2], rotY: 0.2, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    clip.visible = true; clip.scale.setScalar(1); clip.position.copy(you.position).add(V(0, 1.45 * 0.55 + you.userData.body.position.y * 0.55, 0.62 * 0.55)); you.userData.nose.visible = true;
    P(candy, t, td - 0.3, 0.9); A(candy, 0.7, 0.9 + 0.08 * Math.sin(T * 3), 0.4); candy.rotation.y = T;
    if (t > tq - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.2, 1.9, 0.4); }
    return shot('n4', 7.0, 1.2);
  },
  peligro(t, d, cue, T) {
    const tg = cue.gas ?? d * 0.35, th = cue.humo2 ?? d * 0.6, tp = cue.perder ?? d * 0.85;
    ped(DUO2);
    P(stove, t, 0.05, 0.6); A(stove, -0.45, 0.18, -0.2);
    if (t > tg - 0.3) setPuffs(gasP, T, DUO2.clone().add(V(-0.45, 0.8, 0)), 0.35, 1.2, 0.6);
    bud(you, 0.75, 0.5, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', eye: 0.9 }); if (t > tg - 0.2) muteOn(you, 0.42);
    if (t > tp - 0.3) { P(badFood, t, tp - 0.3, 0.6); A(badFood, 0.1, 0.18, 0.8); }
    return shot('n5', 7.2, 1.1);
  },
  entrenar(t, d, cue, T) {
    const tc = cue.cuatro ?? d * 0.35, tm = cue.meses ?? d * 0.65;
    ped(DUO2);
    if (t < tm - 0.3) { jars.forEach(({ b, l }, i) => { P(b, t, tc - 0.4 + i * 0.12, 0.24); A(b, -0.95 + i * 0.63, 0.18, 0.3); P(l, t, tc - 0.3 + i * 0.12, 0.8); A(l, -0.95 + i * 0.63, 1.0 + (i % 2) * 0.32, 0.6); });
      if (t < tc - 0.4) { bud(you, 0, 0.3, 0.5, T, { look: [0, 0.3], mood: 'smile', armR: 2.2, armL: 2.2, hop: hopF(T, 3, 0.1) }); } return shot('n6', 7.2, 1.1); }
    jars.forEach(({ b }, i) => { b.visible = true; b.scale.setScalar(0.18); A(b, 0.3 + (i % 2) * 0.4, 0.18, 0.6 - Math.floor(i / 2) * 0.4); });
    bud(you, -0.6, 0.3, 0.45, T, { look: [0.6, 0.0], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    P(calN, t, tm - 0.3, 0.7); A(calN, 0.6, 0.18, -0.6); P(tagMeses, t, tm - 0.1, 0.7); A(tagMeses, 0, 2.15, 0.1);
    return shot('n6', 7.2, 1.1);
  },
  medico(t, d, cue, T) {
    const tm = cue.medico ?? d * 0.5;
    ped(DUO2);
    bud(you, -0.6, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'o', mouthOpen: 0.4 }); you.userData.nose.visible = true;
    if (t > tm - 0.4) { bud(pal, 0.6, 0.2, 0.48, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile' }); steth.visible = true; steth.scale.setScalar(0.48); steth.position.copy(pal.position).add(V(0, 1.15 * 0.48 + 0.3, 0.75 * 0.48));
      P(crossN, t, tm - 0.3, 0.7); A(crossN, 0.6, 1.75, 0.2); }
    return shot('n2', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    const tdi = cue.disfrutalo ?? d * 0.4, tv = cue.vez ?? d * 0.8;
    ped(DUO2);
    bud(you, -0.45, 0.3, 0.55, T, { look: [0.6, 0.2], rotY: 0.3, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true; youBottle.visible = true;
    if (t > tdi - 0.3) setHearts(t, DUO2.clone().add(V(-0.45, 1.0, 0.4)), tdi - 0.3, 4, 0.4);
    if (t > tv - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.6, 1.6, 0.3); }
    return shot('n7', 7.0, 1.2);
  },
};
const tagSabor = cartel(['SABOR', '= OLOR'], 1.0, 0.6);
const _resetN = resetWorld;
resetWorld = function () { _resetN(); you.userData.nose.visible = false; };
