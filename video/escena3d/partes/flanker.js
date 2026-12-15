// ================================================================== ¿QUÉ ES UN FLANKER? (personajes-frasco)
Object.assign(PALG, { k1: [0xffd23a, 0xff8a3a], k2: [0xc89aff, 0x7a4ad8], k3: [0x9ae08a, 0x3aa05a], k4: [0xff9ad0, 0xe0508a], k5: [0x7ad0ff, 0x3a8ae0], k6: [0xd0d8e0, 0x8a96a6] });
// la familia del original (AMBAR): mismos frascos, otros colores
const INT = makeBottleChar(0xb0401a, 'cuadrado', 'corona', 0x1a1622, 0xffc83a);
const SPO = makeBottleChar(0x4ab0ff, 'cuadrado', 'corona', 0xffffff, 0xffffff);
const ELX = makeBottleChar(0x2a1a2a, 'cuadrado', 'corona', 0xffc83a, 0xffc83a);
const ABS = makeBottleChar(0xf0e0c0, 'cuadrado', 'corona', 0xc89a6a, 0x8a5a34);
const FAM = [INT, ELX, AMBAR, SPO, ABS];
const famTags = ['INTENSE', 'ELIXIR', 'ORIGINAL', 'SPORT', 'ABSOLU'].map(n => plaqueG([n], '#ffffff', '#111111', 0.8, 0.32));
const cashF = puffSet(6, 0x3ac05a, 0.12);
const shelf6 = add(grp(mesh(new THREE.BoxGeometry(2.6, 0.12, 0.7), 0x8a5a34, 0, 0.75, 0), mesh(new THREE.BoxGeometry(2.6, 0.12, 0.7), 0x8a5a34, 0, 0.06, 0), mesh(new THREE.BoxGeometry(0.1, 0.8, 0.7), 0x6a3a1a, -1.25, 0.4, 0), mesh(new THREE.BoxGeometry(0.1, 0.8, 0.7), 0x6a3a1a, 1.25, 0.4, 0)));
const SCENES = {
  gancho(t, d, cue, T) {
    const ts = [cue.intense, cue.elixir, cue.parfum, cue.absolu], tv = cue.versiones ?? d * 0.65, tc = cue.casualidad ?? d * 0.9;
    ped(DUO2);
    const order = [INT, ELX, SPO, ABS];
    order.forEach((ch, i) => { const t0 = (ts[i] ?? i * 0.6) - 0.25; if (t < t0) return; const k = spring(prog(t, t0, t0 + 0.4)); bot(ch, [-1.0, -0.4, 0.4, 1.0][i], -0.1, 0.36 * Math.max(0.001, k), T, { look: [0, 0.3], mood: 'smile', hop: hopF(T + i, 3, 0.08) }); });
    if (t > tv - 0.3) { bot(AMBAR, 0, 0.7, 0.42, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.7, eye: 1.3, shake: T }); }
    if (t > tc - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0, 1.75, 0.8); }
    return shot('k1', 7.4, 1.2);
  },
  nombre(t, d, cue, T) {
    const tf = cue.flankers ?? d * 0.2, tl = cue.lados ?? d * 0.6;
    ped(DUO2);
    bot(AMBAR, 0, 0.3, 0.5, T, { look: [0, 0.3], mood: 'smile', eye: 1.1 }); setSparks(T, DUO2.clone().add(V(0, 0.4, 0.3)), 0.7, 1.4, 0xffd27a, 0.5);
    if (t > tl - 0.3) { const k = easeOut(prog(t, tl - 0.3, tl + 0.5)); bot(INT, lerp(0, -0.95, k), 0.0, 0.38, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); bot(SPO, lerp(0, 0.95, k), 0.0, 0.38, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile' }); }
    else if (t > tf - 0.3) { FAM.forEach((ch, i) => { if (i === 2) return; bot(ch, -1.0 + i * 0.5, -0.6, 0.28, T, { look: [0, 0.3], mood: 'smile', hop: hopF(T + i, 4, 0.1) }); }); }
    return shot('k2', 7.2, 1.2);
  },
  conviene(t, d, cue, T) {
    const tn = cue.nombre ?? d * 0.25, tm = cue.menos ?? d * 0.6, ta = cue.atencion ?? d * 0.85;
    ped(DUO2);
    if (t < ta - 0.3) { bot(OUD, -0.55, 0.3, 0.48, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', brow: -0.4, armR: 1.4 }); bot(AMBAR, 0.55, 0.0, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile' });
      if (t > tn - 0.3) { check.visible = true; check.scale.setScalar(0.28); A(check, 0.55, 1.6, 0.3); }
      if (t > tm - 0.3) { coinPile.visible = true; coinPile.scale.setScalar(Math.max(0.001, spring(prog(t, tm - 0.3, tm + 0.2))) * 0.28); A(coinPile, -0.05, 0.18, 0.8); setPuffs(cashF, T, DUO2.clone().add(V(-0.05, 0.4, 0.8)), 0.6, 0.8, 0.3); }
      return shot('k3', 7.2, 1.2); }
    P(shelf6, t, ta - 0.3, 0.9); A(shelf6, 0, 0.18, -0.4);
    bot(AMBAR, -0.4, -0.4, 0.3, T, { look: [0, 0.3], mood: 'smile' }); AMBAR.position.y += 0.75; bot(INT, 0.4, -0.4, 0.3, T, { look: [0, 0.3], mood: 'smile', hop: hopF(T, 5, 0.12) }); INT.position.y += 0.75;
    bot(ROSA, 0.95, 0.7, 0.32, T, { look: [-0.6, 0.6], rotY: -0.5, mood: 'o', mouthOpen: 0.6, eye: 1.3 });
    return shot('k1', 7.2, 1.3);
  },
  huele(t, d, cue, T) {
    const tdl = cue.dulce ?? d * 0.3, tn = cue.nada ?? d * 0.65, to = cue.odia ?? d * 0.85;
    if (t >= tdl && t < tn - 0.12) { ped(DUO2); ped(DUO3, true);
      bot(INT, -0.4, 0.2, 0.42, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile' }); setHearts(t, DUO2.clone().add(V(0.4, 0.8, 0.3)), tdl, 3, 0.3); P(vanFl, t, tdl, 0.6); A(vanFl, 0.55, 0.45, 0.3);
      bot(SPO, -0.4, 0.2, 0.42, T, { look: [0.4, 0.2], rotY: 0.3, mood: 'smile' }, DUO3); P(limFl, t, tdl + 0.3, 0.6); A(limFl, 0.55, 0.45, 0.3, DUO3);
      return splitShot('k4', 'k5', 7.6, 0.8); }
    ped(DUO2);
    if (t < tdl) { bot(ROSA, 0, 0.3, 0.5, T, { look: [0, 0.5], mood: 'o', mouthOpen: 0.5, brow: 0.6 }); ROSA.userData.nose.visible = true; return shot('k6', 7.0, 1.3); }
    if (t < to - 0.3) { bot(AMBAR, -0.55, 0.3, 0.45, T, { look: [0.6, 0], rotY: 0.4, mood: 'o', mouthOpen: 0.7, eye: 1.3 }); bot(ELX, 0.55, 0.3, 0.45, T, { look: [-0.6, 0], rotY: -0.4, mood: 'smile', brow: -0.5 });
      xMark.visible = true; xMark.scale.setScalar(0.3); A(xMark, 0, 1.6, 0.5); return shot('k2', 7.2, 1.3); }
    bot(ROSA, -0.6, 0.3, 0.42, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'frown', brow: 0.7 }); bot(ELX, 0.6, 0.3, 0.42, T, { look: [-0.6, 0.2], rotY: -0.4, mood: 'smile' }); setHearts(t, DUO2.clone().add(V(0.6, 1.4, 0.3)), to - 0.3, 4, 0.4);
    return shot('k4', 7.2, 1.3);
  },
  truco(t, d, cue, T) {
    const tm = cue.muneca ?? d * 0.25, tt = cue.tenias ?? d * 0.5, tdu = cue.durar ?? d * 0.7, tc = cue.cuesta ?? d * 0.88;
    if (t >= tm && t < tt - 0.12) { ped(DUO2); ped(DUO3, true);
      bot(AMBAR, 0, 0.2, 0.45, T, { look: [0, 0.3], mood: 'smile' }); bot(INT, 0, 0.2, 0.45, T, { look: [0, 0.3], mood: 'smile' }, DUO3);
      return splitShot('k1', 'k4', 7.6, 0.8); }
    ped(DUO2);
    if (t < tm) { bot(ROSA, -0.5, 0.3, 0.45, T, { look: [0.6, 0.3], rotY: 0.4, mood: 'smile', armR: 1.4 }); bot(MINI, 0.55, 0.4, 0.35, T, { look: [-0.6, 0.3], rotY: -0.4, mood: 'o', mouthOpen: 0.5 }); return shot('k3', 7.0, 1.2); }
    if (t < tdu - 0.3) { bot(AMBAR, 0, 0.3, 0.55, T, { look: [0, 0.3], mood: 'smile', eye: 0.8, hop: hopF(T, 4, 0.1) }); setHearts(t, DUO2.clone().add(V(0, 1.6, 0.3)), tt - 0.1, 5, 0.6); setSparks(T, DUO2.clone().add(V(0, 0.5, 0.3)), 0.8, 1.6, 0xffd27a, 0.6); return shot('k1', 7.0, 1.4); }
    bot(ELX, -0.5, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); clock.visible = true; clock.scale.setScalar(0.3); A(clock, -0.5, 1.75, 0.3); clock.userData.hand.rotation.z = -T * 2;
    if (t > tc - 0.3) { coinPile.visible = true; coinPile.scale.setScalar(Math.max(0.001, spring(prog(t, tc - 0.3, tc + 0.2))) * 0.25); A(coinPile, 0.6, 0.18, 0.3); }
    return shot('k2', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    FAM.forEach((ch, i) => { bot(ch, -1.0 + i * 0.5, i === 2 ? 0.4 : 0, i === 2 ? 0.38 : 0.3, T, { look: [0, 0.3], mood: 'smile', hop: hopF(T + i, 3, 0.1) }); famTags[i].visible = true; famTags[i].scale.setScalar(0.55); A(famTags[i], -1.0 + i * 0.5, 0.35 + (i % 2) * 0.12, i === 2 ? 0.9 : 0.5); });
    const te = cue.eres ?? d * 0.6; if (t > te - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.75, 0.4); }
    return shot('k6', 7.4, 1.1);
  },
};
const vanFl = add(ING.vainilla()), limFl = add(ING.limon());
const _resetK6 = resetWorld;
resetWorld = function () { _resetK6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
