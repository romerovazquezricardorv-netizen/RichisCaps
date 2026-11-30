// ================================================================== LAS FAMILIAS DE LOS PERFUMES
Object.assign(PALG, { f1: [0xffd23a, 0xff8a3a], f2: [0xc89aff, 0x7a4ad8], f3: [0xff9ad0, 0xe0508a], f4: [0xffb03a, 0xc0603a], f5: [0xd8a878, 0x8a5a34], f6: [0x7ad0ff, 0x3a8ae0], f7: [0x9ae08a, 0x3aa05a], f8: [0xffe0a0, 0xe0a050] });
const rosaF = add(ING.rosa()), jazF = add(ING.jazmin()), vainF = add(ING.vainilla()), sandF = add(ING.sandalo()), limF = add(ING.limon()), bergF = add(ING.bergamota()), lavF = add(ING.lavanda()), ambF = add(ING.ambar());
const jaz2 = add(ING.rosa());
const cedarF = logG(0xb07a4a, 0xe8b880), vetF = fernG();
const fernF = fernG();
const chocoF = add(grp(mesh(new RoundedBoxGeometry(0.9, 0.12, 0.5, 2, 0.03), 0x5a3218, 0, 0.06, 0), ...[0, 1, 2].map(i => mesh(new THREE.BoxGeometry(0.02, 0.14, 0.5), 0x3a2010, -0.15 + i * 0.15, 0.07, 0))));
const beanF = [0, 1, 2].map(() => add(beanG()));
const waveF = [0, 1, 2].map(i => add(mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 20, Math.PI), 0x3ab0ff)));
const cinnF = [0, 1].map(() => add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 10), 0x9a4a1a)));
const famB = ['FLORAL', 'ÁMBAR', 'MADERA', 'FRESCO'].map((n, i) => bottleG([0xff9ad0, 0xffaa3a, 0xb07a4a, 0x7ad0ff][i], n));
const floB = [famB[0], bottleG(0xff6fa0, 'FLORAL'), bottleG(0xffb0e0, 'FLORAL')];
const treeLines = [0, 1, 2].map(() => add(mesh(new THREE.BoxGeometry(0.05, 0.6, 0.05), 0x2a2a3a)));
const tag83 = cartel(['AÑOS', '80'], 0.9, 0.55), tag1917 = cartel(['CHIPRE', '1917'], 1.0, 0.6);
const famTags = ['FLORAL', 'ÁMBAR', 'AMADERADO', 'FRESCO'].map((n, i) => plaqueG([n], ['#ff9ad0', '#ffaa3a', '#d8a878', '#7ad0ff'][i], '#111111', 0.9, 0.45));
function wheelOn(t, T, hi, x = 0, y = 1.4, s = 0.75, t0 = 0) { P(wheel4, t, t0, s); A(wheel4, x, y, -0.2); wheel4.rotation.z = hi < 0 ? T * 0.4 : -hi * Math.PI / 2 - Math.PI / 4 + 0.05 * Math.sin(T * 2);
  wheel4.children.forEach((c, i) => { if (i < 4) c.scale.set(i === hi ? 1.12 : 1, i === hi ? 1.5 : 1, i === hi ? 1.12 : 1); }); }
function ingRow(t, items, t0, y = 0.4, sc = 0.7) { items.forEach((o, i) => { P(o, t, t0 + i * 0.15, sc); A(o, -0.7 + i * 0.7, y, 0.5); o.rotation.y = 0.4 * Math.sin(t + i); }); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tti = cue.ti ?? d * 0.75;
    ped(DUO2);
    bud(you, -0.3, 0.3, 0.55, T, { look: [0.5, 0.3], rotY: 0.2, mood: t > tti - 0.3 ? 'smile' : 'frown', brow: t > tti - 0.3 ? 0 : 0.6 }); youBottle.visible = true;
    qMark.visible = t < tti - 0.3; qMark.scale.setScalar(0.4); A(qMark, -0.3, 2.0, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3);
    if (t > tti - 0.3) { P(wheel4, t, tti - 0.3, 0.45); A(wheel4, 0.8, 1.6, 0); wheel4.rotation.z = T; }
    return shot('f1', 7.0, 1.2);
  },
  rueda(t, d, cue, T) {
    const tf = cue.familias ?? d * 0.15, ta = cue.arbol ?? d * 0.35, tr = cue.rueda ?? d * 0.55, to = cue.ochenta ?? d * 0.75, tc = cue.cuatro ?? d * 0.9;
    ped(DUO2);
    if (t < tr - 0.3) { famB.forEach((b, i) => { P(b, t, tf - 0.3 + i * 0.12, 0.25); A(b, -0.9 + i * 0.6, 0.18, 0.3); });
      if (t > ta - 0.3) { bud(you, 0, -0.6, 0.38, T, { look: [0, 0.4], mood: 'smile' }); you.position.y += 1.2; treeLines.forEach((l, i) => { l.visible = true; A(l, -0.6 + i * 0.6, 1.0, -0.1); }); }
      return shot('f2', 7.2, 1.2); }
    wheelOn(t, T, -1, 0, 1.25, 0.7, tr - 0.3);
    if (t > to - 0.3) { P(tag83, t, to - 0.3, 0.7); A(tag83, 0.95, 2.1, 0.3); }
    if (t > tc - 0.3) famTags.forEach((g, i) => { P(g, t, tc - 0.3 + i * 0.1, 0.75); A(g, i % 2 ? 0.75 : -0.75, i < 2 ? 0.55 : 2.15, 0.5); });
    return shot('f2', 7.4, 1.3);
  },
  floral(t, d, cue, T) { const tr = cue.rosa ?? d * 0.3, tp = cue.populares ?? d * 0.75; ped(DUO2); wheelOn(t, T, 0, 0, 1.75, 0.55);
    ingRow(t, [rosaF, jazF, jaz2], Math.min(tr - 0.3, 0.2)); if (t > tp - 0.3) setHearts(t, DUO2.clone().add(V(0.8, 1.0, 0.5)), tp - 0.3, 3, 0.3); return shot('f3', 7.2, 1.2); },
  ambar(t, d, cue, T) {
    const tv = cue.vainilla ?? d * 0.2, tg = cue.gourmand ?? d * 0.6, tc = cue.caramelo ?? d * 0.8;
    ped(DUO2); wheelOn(t, T, 1, 0, 1.75, 0.55);
    if (t < tg - 0.3) { ingRow(t, [vainF, cinnF[0], ambF], Math.min(tv - 0.3, 0.2)); cinnF[0].rotation.z = 1.2; return shot('f4', 7.2, 1.2); }
    P(cookie4, t, tg - 0.3, 0.8); A(cookie4, -0.7, 0.4, 0.5); cookie4.rotation.y = T * 0.5;
    if (t > tc - 0.3) { P(chocoF, t, tc - 0.3, 0.9); A(chocoF, 0, 0.3, 0.5); chocoF.rotation.y = 0.4; beanF.forEach((b, i) => { P(b, t, tc + i * 0.1, 0.9); A(b, 0.55 + i * 0.2, 0.35, 0.5 + (i % 2) * 0.15); }); }
    bud(you, 0.8, -0.3, 0.38, T, { look: [-0.5, -0.2], rotY: -0.4, mood: 'o', mouthOpen: 0.8, eye: 1.2 });
    return shot('f4', 7.2, 1.2);
  },
  madera(t, d, cue, T) {
    const tc = cue.cedro ?? d * 0.2, th = cue.hombre ?? d * 0.6, tm = cue.mujeres ?? d * 0.85;
    ped(DUO2); wheelOn(t, T, 2, 0, 1.75, 0.55);
    if (t < th - 0.3) { ingRow(t, [cedarF, sandF, vetF], Math.min(tc - 0.3, 0.2), 0.3, 0.6); return shot('f5', 7.2, 1.2); }
    P(famB[2], t, th - 0.3, 0.32); A(famB[2], 0, 0.18, 0.2); spin(famB[2], T);
    bud(you, -0.75, 0.3, 0.42, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' });
    if (t > tm - 0.3) bud(pal, 0.75, 0.3, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile', hop: hopF(T, 3, 0.08) });
    return shot('f5', 7.2, 1.1);
  },
  fresco(t, d, cue, T) {
    const tc = cue.citricos ?? d * 0.3, tb = cue.banado ?? d * 0.8;
    ped(DUO2); wheelOn(t, T, 3, 0, 1.75, 0.55);
    if (t < tb - 0.3) { ingRow(t, [limF, bergF, lavF], Math.min(tc - 0.3, 0.2)); waveF.forEach((w, i) => { P(w, t, tc + 0.3 + i * 0.1, 0.6); A(w, -0.6 + i * 0.6, 0.18, -0.3); w.position.y += 0.05 * Math.sin(T * 3 + i); }); return shot('f6', 7.2, 1.2); }
    bud(you, 0, 0.3, 0.42, T, { look: [0, 0.3], mood: 'smile', eye: 0.8, blink: 0.6 }); sweat.forEach((s, i) => { s.visible = i < 4; const a = (T * 1.2 + i / 4) % 1; A(s, -0.4 + i * 0.25, 1.3 - a * 0.6, 0.5); });
    return shot('f6', 7.0, 1.1);
  },
  curiosos(t, d, cue, T) {
    const th = cue.helecho ?? d * 0.3, tn = cue.nohuelen ?? d * 0.5, tc = cue.chipre ?? d * 0.7, ti = cue.isla ?? d * 0.9;
    if (t < th) { ped(DUO2); bud(you, 0, 0.3, 0.5, T, { look: [0, 0.4], mood: 'o', mouthOpen: 0.5 }); qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.6, 1.6, 0.3); return shot('f7', 7.0, 1.2); }
    ped(DUO2); ped(DUO3, true);
    fernF.visible = true; fernF.scale.setScalar(0.65); A(fernF, -0.3, 0.18, 0); fernF.rotation.y = 0.3 * Math.sin(T);
    if (t > tn - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0.55, 0.9, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    if (t > tc - 0.3) { P(island4, t, tc - 0.3, 0.6); A(island4, -0.3, 0.2, 0, DUO3); P(tag1917, t, tc, 0.6); A(tag1917, 0.75, 0.9, 0.3, DUO3); }
    return splitShot('f7', 'f6', 6.8, 0.8);
  },
  truco(t, d, cue, T) {
    const tf = cue.favoritos ?? d * 0.2, tr = cue.repite ?? d * 0.55, tb = cue.buscar ?? d * 0.85;
    ped(DUO2);
    bud(you, -0.75, 0.4, 0.42, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile' });
    floB.forEach((b, i) => { P(b, t, tf - 0.3 + i * 0.15, 0.24); A(b, 0.0 + i * 0.5, 0.18, 0.3); });
    if (t > tr - 0.3) { wheelOn(t, T, 0, 0.25, 1.8, 0.45, tr - 0.3); }
    if (t > tb - 0.3) { check.visible = true; check.scale.setScalar(0.3); A(check, -0.75, 1.6, 0.5); }
    return shot('f8', 7.2, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    famB.forEach((b, i) => { P(b, t, 0.1 + i * 0.12, i === Math.floor(T * 1.2) % 4 ? 0.3 : 0.24); A(b, -0.95 + i * 0.63, 0.18, 0.3); });
    wheelOn(t, T, -1, 0, 1.65, 0.5);
    const te = cue.eres ?? d * 0.6; if (t > te) { qMark.visible = true; qMark.scale.setScalar(Math.max(0.001, spring(prog(t, te, te + 0.4))) * 0.35); A(qMark, 0.9, 1.6, 0.4); }
    return shot('f1', 7.2, 1.2);
  },
};
const _resetF4 = resetWorld;
resetWorld = function () { _resetF4(); };
