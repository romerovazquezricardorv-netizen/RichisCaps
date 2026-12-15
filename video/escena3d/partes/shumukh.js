// ================================================================== EL PERFUME MÁS CARO DEL MUNDO (personajes-frasco)
Object.assign(PALG, { s1: [0xffd23a, 0xc08a2a], s2: [0xffe0a0, 0xe0a050], s3: [0x7ad0ff, 0x3a5ad8], s4: [0xc89aff, 0x7a4ad8], s5: [0xff9ad0, 0xe0508a], s6: [0x9ae08a, 0x3aa05a] });
const SHU = makeBottleChar(0xffc83a, 'alto', 'corona', 0xffe08a, 0xffffff);   // el frasco de lujo
const prices = numSet(['$1,000', '$10,000', '+$1,000,000'], 0xffc83a, 0.42);
const house = add(grp(mesh(new THREE.BoxGeometry(1.1, 0.8, 0.8), 0xf2e8d0, 0, 0.4, 0), mesh(new THREE.ConeGeometry(0.85, 0.6, 4), 0xc04a2a, 0, 1.1, 0).rotateY(Math.PI / 4), mesh(new THREE.BoxGeometry(0.25, 0.4, 0.05), 0x8a5a34, 0, 0.2, 0.41)));
const tagD = plaqueG(['DUBÁI', '2019'], '#ffffff', '#111111', 0.9, 0.5), tagG = plaqueG(['RÉCORD', 'GUINNESS'], '#ffd23a', '#111111', 1.0, 0.5);
const meterS = add(grp(mesh(new THREE.BoxGeometry(0.08, 3.4, 0.08), 0x2a2a3a, 0, 1.7, 0), ...[0, 1, 2, 3, 4].map(i => mesh(new THREE.BoxGeometry(0.25, 0.04, 0.04), 0x2a2a3a, 0.1, i * 0.85, 0))));
const tagM = plaqueG(['~2 m', ''], '#ffffff', '#111111', 0.6, 0.35);
const gems = Array.from({ length: 14 }, (_, i) => add(mesh(new THREE.OctahedronGeometry(0.08, 0), [0xbfe6ff, 0xffffff, 0xff9ad0][i % 3], 0, 0, 0, { metalness: 0.3, roughness: 0.1 })));
const pearls = Array.from({ length: 8 }, () => add(mesh(new THREE.SphereGeometry(0.06, 10, 8), 0xfff8f0, 0, 0, 0, { roughness: 0.15 })));
const ingS = [add(ING.rosa()), add(ING.sandalo()), add(ING.ambar())];
const tagL = plaqueG(['3 LITROS', ''], '#ffffff', '#111111', 0.9, 0.4), tagP = plaqueG(['~500', 'pruebas'], '#ffffff', '#111111', 0.8, 0.45);
const shelfS = add(grp(mesh(new THREE.BoxGeometry(2.6, 0.1, 0.6), 0x8a5a34, 0, 0.7, 0), mesh(new THREE.BoxGeometry(2.6, 0.1, 0.6), 0x8a5a34, 0, 0.05, 0)));
const smallB = [0xff9ad0, 0x7ad0ff, 0x9ae08a, 0xffd23a, 0xc89aff, 0xff8a5a].map(c => bottleG(c, 'PARFUM'));
function gemsOn(ch, T, s) { gems.forEach((g, i) => { g.visible = true; const a = i / 14 * 6.28 + T * 0.4; g.position.copy(ch.position).add(V(Math.cos(a) * 0.62 * s / 0.55, (0.6 + (i % 5) * 0.32) * s / 0.55, Math.sin(a) * 0.62 * s / 0.55 + 0.1)); g.rotation.y = T * 2 + i; g.scale.setScalar(s / 0.55); }); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tm = cue.mil ?? d * 0.4, tz = cue.diezmil ?? d * 0.55, tc = cue.cerca ?? d * 0.72, th = cue.casas ?? d * 0.85;
    ped(DUO2);
    if (t < tc - 0.3) { bot(ROSA, -0.55, 0.3, 0.45, T, { look: [0.6, 0.5], rotY: 0.4, mood: 'o', mouthOpen: 0.5 }); if (t > tm - 0.3) showOne(prices, t > tz - 0.3 ? 1 : 0, 0.35, 1.6, 0.2, 0.75); return shot('s1', 7.0, 1.3); }
    bot(SHU, 0, -0.2, 0.62, T, { look: [0, 0.3], mood: 'smile', eye: 0.8, brow: -0.4 }); gemsOn(SHU, T, 0.62); setSparks(T, DUO2.clone().add(V(0, 0.3, 0)), 1.0, 2.2, 0xffe08a, 0.7);
    if (t > th - 0.3) { P(house, t, th - 0.3, 0.5); A(house, 0.95, 0.18, 0.6); }
    return shot('s1', 7.2, 1.4);
  },
  nombre(t, d, cue, T) {
    const tdb = cue.dubai ?? d * 0.2, tm = cue.millon ?? d * 0.4, tg = cue.guinness ?? d * 0.6, ts = cue.significa ?? d * 0.8;
    ped(DUO2);
    bot(SHU, -0.45, 0.0, 0.55, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile', eye: 0.8 }); gemsOn(SHU, T, 0.55);
    if (t > tdb - 0.3 && t < tm - 0.3) { P(tagD, t, tdb - 0.3, 0.8); A(tagD, 0.6, 1.9, 0.3); }
    if (t > tm - 0.3) { showOne(prices, 2, 0.1, 2.05, 0.3, 0.5); coinPile.visible = true; coinPile.scale.setScalar(Math.max(0.001, spring(prog(t, tm - 0.3, tm + 0.2))) * 0.25); A(coinPile, 0.6, 0.18, 0.5); }
    if (t > tg - 0.3) { P(tagG, t, tg - 0.3, 0.75); A(tagG, 0.6, 1.35, 0.4); P(trophy4, t, tg - 0.2, 0.5); A(trophy4, 1.0, 0.18, 0.1); }
    if (t > ts - 0.3) { P(crownS, t, ts - 0.3, 0.6); A(crownS, -0.45, 2.15, 0.2); }
    return shot('s2', 7.2, 1.3);
  },
  frasco(t, d, cue, T) {
    const tm = cue.metros ?? d * 0.2, td = cue.diamantes ?? d * 0.45, tpe = cue.perlas ?? d * 0.6, te = cue.escultura ?? d * 0.85;
    ped(DUO2);
    bot(SHU, 0, 0.0, 0.72, T, { look: [0, 0.3], mood: 'smile', eye: 0.8 });
    if (t > tm - 0.3 && t < td) { P(meterS, t, tm - 0.3, 0.75); A(meterS, -1.1, 0.18, 0.2); P(tagM, t, tm, 0.9); A(tagM, -0.75, 2.5, 0.4); bot(MINI, 0.95, 0.7, 0.25, T, { look: [-0.4, 0.9], rotY: -0.5, mood: 'o', mouthOpen: 0.7, eye: 1.3 }); }
    if (t > td - 0.3) gemsOn(SHU, T, 0.72);
    if (t > tpe - 0.3) pearls.forEach((p, i) => { p.visible = true; const a = i / 8 * 6.28 - T * 0.5; A(p, Math.cos(a) * 0.6, 1.6, Math.sin(a) * 0.6); });
    if (t > te - 0.3) setSparks(T, DUO2.clone().add(V(0, 0.4, 0)), 1.1, 2.6, 0xffe08a, 0.8);
    return shot('s3', 8.4, 1.6, 2.4);
  },
  dentro(t, d, cue, T) {
    const tl = cue.litros ?? d * 0.15, to = cue.oud ?? d * 0.35, tp = cue.pruebas ?? d * 0.75, tw = cue.mundo ?? d * 0.9;
    ped(DUO2);
    if (t < tp - 0.3) { P(flaskS, t, 0.05, 1.6); A(flaskS, -0.55, 0.18, 0.2); P(tagL, t, tl - 0.3, 0.75); A(tagL, 0.55, 2.1, 0.3);
      if (t > to - 0.3) ingS.forEach((o, i) => { P(o, t, to - 0.3 + i * 0.35, 0.5); const a = T * 0.6 + i * 2.1; A(o, 0.6 + Math.cos(a) * 0.4, 1.0 + i * 0.35, Math.sin(a) * 0.3); }); return shot('s4', 7.0, 1.3); }
    bot(OUD, -0.5, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', armR: 1.6 }); P(tagP, t, tp - 0.3, 0.75); A(tagP, 0.5, 1.9, 0.3);
    strips5.forEach((s, i) => { P(s, t, tp - 0.2 + i * 0.08, 0.4); A(s, 0.2 + i * 0.18, 0.18, 0.5 - i * 0.05); s.rotation.z = 0.1 * Math.sin(T * 2 + i); });
    if (t > tw - 0.3) { globe5.visible = true; globe5.scale.setScalar(0.4); A(globe5, 0.9, 1.2, -0.2); globe5.rotation.y = T; }
    return shot('s4', 7.0, 1.2);
  },
  caro(t, d, cue, T) {
    const tf = cue.frasco2 ?? d * 0.2, tm = cue.miles ?? d * 0.45, tb = cue.mejor ?? d * 0.65, ta = cue.ati ?? d * 0.85;
    ped(DUO2);
    if (t < tm - 0.3) { bot(SHU, -0.4, 0.0, 0.55, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile', brow: -0.4 }); gemsOn(SHU, T, 0.55);
      if (t > tf - 0.3) { P(loupe4, t, tf - 0.3, 0.7); A(loupe4, 0.55, 1.2, 0.6); } return shot('s2', 7.2, 1.3); }
    if (t < ta - 0.3) { P(shelfS, t, tm - 0.3, 0.9); A(shelfS, 0, 0.18, -0.4); smallB.forEach((b, i) => { P(b, t, tm - 0.2 + i * 0.06, 0.16); A(b, -0.9 + (i % 3) * 0.9 + (i > 2 ? 0.3 : 0), i > 2 ? 0.93 : 0.28, -0.4); });
      if (t > tb - 0.3) { bot(ROSA, 0.9, 0.6, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'smile', hop: hopF(T, 4, 0.12) }); } return shot('s6', 7.2, 1.1); }
    bot(ROSA, -0.3, 0.3, 0.55, T, { look: [0.4, 0.2], rotY: 0.2, mood: 'smile', eye: 0.7, blink: 0.5 }); ROSA.userData.nose.visible = true; setHearts(t, DUO2.clone().add(V(-0.3, 1.5, 0.4)), ta - 0.2, 5, 0.5);
    return shot('s5', 7.0, 1.3);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    bot(SHU, -0.5, 0.0, 0.48, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile' }); gemsOn(SHU, T, 0.48); bot(MINI, 0.6, 0.4, 0.32, T, { look: [-0.6, 0.4], rotY: -0.4, mood: 'o', mouthOpen: 0.6, eye: 1.2 });
    const tp = cue.pagarias ?? d * 0.5; if (t > tp - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.6, 1.4, 0.5); }
    return shot('s1', 7.2, 1.3);
  },
};
const flaskS = flaskG(0xffc83a), crownS = add(grp(...[0, 1, 2, 3, 4].map(i => mesh(new THREE.ConeGeometry(0.08, 0.28, 6), 0xffc83a, -0.3 + i * 0.15, 0.14, 0, { metalness: 0.7 })), mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 20), 0xffc83a, 0, 0, 0, { metalness: 0.7 })));
const strips5 = Array.from({ length: 5 }, () => stripG(0xffffff));
const _resetS6 = resetWorld;
resetWorld = function () { _resetS6(); CAST.forEach(c => { c.userData.nose.visible = false; }); SHU.userData.nose.visible = false; };
