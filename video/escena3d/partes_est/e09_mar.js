
// ================================================================== 09 · LEGO · La molécula que inventó el olor a mar
const bot = reg(makeBot(0x0055bf));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const SEA = 0x1e88e5, SAND = 0xf2cd5c, ALGA = 0x237841, RED = 0xd01012, WHITE = 0xf2f2f2, BLACK = 0x1b1b1b;
// mar con playa
const sea = reg(new THREE.Group()); { const w = box(5, 0.14, 2.2, SEA, 0.01); w.position.set(0, 0.07, -1.2); const s = box(5, 0.16, 1.0, SAND, 0.01); s.position.set(0, 0.08, 0.4); sea.add(w, s); }
const wave = reg(new THREE.Group()); { const a = box(3.0, 0.14, 0.3, WHITE, 0.02); wave.add(a); }
const bottle = reg(makeVial(0x42a5f5, 1.2, WHITE, 'OCEAN'));
const qmark = reg(label('?', 0.6, { color: '#d01012', size: 180 }));
// algas, sal, bichitos
const algae = reg(new THREE.Group()); [[-0.6, 0], [-0.3, 0.2], [0.2, -0.1], [0.5, 0.15]].forEach(([x, z], i) => { const t = tube([V(0, 0, 0), V(0.1, 0.3, 0), V(-0.05, 0.6, 0), V(0.08, 0.9 + i * 0.1, 0)], 0.06, ALGA, 12); t.position.set(x, 0, z); algae.add(t); });
const saltC = reg(new THREE.Group()); for (let i = 0; i < 5; i++) { const c = box(0.16, 0.16, 0.16, WHITE, 0.01); c.position.set(i * 0.2, 0.08 + (i % 2) * 0.16, (i % 3) * 0.1); saltC.add(c); }
const plank = makeEmitter(20, 0x8bc34a, 0.05);
// frasco atrapa-olor + nube fuerte
const jar = reg(new THREE.Group()); { const g = cyl(0.35, 0.35, 0.7, glassMat(0xbfe6ff, 0.5), 20); g.position.y = 0.35; const l = cyl(0.37, 0.37, 0.12, RED, 20); l.position.y = 0.76; jar.add(g, l); }
const smell = reg(makePuff(0x7cb342, 6, 0.24, 3));
// laboratorio 1966
const lab = reg(new THREE.Group()); { const b = box(2.4, 1.4, 1.2, WHITE, 0.02); b.position.y = 0.7; const r = box(2.6, 0.16, 1.4, 0x7a7a7a, 0.02); r.position.y = 1.48; lab.add(b, r); [-0.7, 0, 0.7].forEach(x => { const w = box(0.4, 0.5, 0.05, 0x64b5f6, 0.01); w.position.set(x, 0.9, 0.62); lab.add(w); }); const dr = box(0.4, 0.6, 0.05, RED, 0.01); dr.position.set(0, 0.3, 0.62); lab.add(dr); }
const sign66 = reg(label('1966', 1.1, { bg: '#f6c90e', size: 150 }));
// calona (bolitas → bloques)
function makeCalone(s = 1) { const A = [], B = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; A.push([Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0, BLACK, 0.17]); B.push([i, (i + 1) % 6]); }
  A.push([0.9, 0.5, 0, RED, 0.17], [1.35, 0.25, 0, BLACK, 0.17], [1.35, -0.25, 0, BLACK, 0.17], [1.8, -0.4, 0, RED, 0.17], [0.9, -0.5, 0, RED, 0.17], [-0.9, 0.0, 0, BLACK, 0.16]);
  B.push([0, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 5], [3, 11]); const m = makeMol(A, B); m.scale.setScalar(s); return m; }
const calone = reg(makeCalone(1));
const tagCal = reg(label('CALONA', 1.2, { bg: '#ffffff', size: 120 }));
const melon = reg(new THREE.Group()); { const r = box(1.0, 0.5, 0.25, RED, 0.02); r.position.y = 0.4; const w = box(1.0, 0.12, 0.27, WHITE, 0.01); w.position.y = 0.1; const g = box(1.0, 0.1, 0.28, ALGA, 0.01); g.position.y = 0.02; melon.add(r, w, g);
  for (let i = 0; i < 5; i++) { const s = box(0.06, 0.08, 0.27, BLACK, 0.01); s.position.set(-0.36 + i * 0.18, 0.42 + (i % 2) * 0.12, 0.01); melon.add(s); } }
// bloques sueltos de átomos (para «armar»)
const atomBricks = [BLACK, BLACK, BLACK, WHITE, WHITE, RED, RED, BLACK, WHITE].map((c, i) => { const b = reg(box(0.28, 0.2, 0.28, c, 0.02)); b.position.set(-0.9 + (i % 5) * 0.45, 0.1, 0.5 + Math.floor(i / 5) * 0.4); return b; });
const keyTags = [['C', '#1b1b1b'], ['H', '#9a9a9a'], ['O', '#d01012']].map(([t, c]) => reg(label(t, 0.4, { color: c, bg: '#ffffff', size: 150 })));
// repisa olvidada
const shelf = reg(new THREE.Group()); { const s = box(2.0, 0.12, 0.6, 0x8a5a36, 0.02); s.position.y = 1.4; const b1 = box(0.1, 1.4, 0.5, 0x8a5a36, 0.02); b1.position.set(-0.9, 0.7, 0); const b2 = b1.clone(); b2.position.x = 0.9; shelf.add(s, b1, b2); }
const dust = makeEmitter(16, 0xbdbdbd, 0.04);
// años 90 + frascos azules
const sign90 = reg(label("AÑOS 90", 1.3, { bg: '#f6c90e', size: 130 }));
const blues = [0x1e88e5, 0x42a5f5, 0x64b5f6, 0x0d47a1, 0x29b6f6].map((c, i) => { const v = reg(makeVial(c, 0.8 + (i % 3) * 0.15, WHITE)); v.scale.setScalar(0.95); v.position.set(-0.8 + i * 0.4, 0, 0.3 - (i % 2) * 0.35); return v; });
// gotero + ondas
const dropper = reg(new THREE.Group()); { const g = cyl(0.1, 0.1, 0.5, glassMat(0xbfe6ff, 0.5), 12); g.position.y = 0.25; const b = sph(0.14, RED, 12); b.position.y = 0.6; dropper.add(g, b); }
const drop = reg(sph(0.08, 0x64b5f6, 10));
const rings = [0, 1, 2].map(() => { const r = reg(tor(0.4, 0.04, 0x64b5f6, 24)); r.rotation.x = Math.PI / 2; return r; });
const flask = reg(new THREE.Group()); { const f = lathe([[0.001, 0], [0.45, 0.02], [0.45, 0.1], [0.14, 0.7], [0.12, 0.95], [0.14, 1.0]], glassMat(0xbfe6ff, 0.5), 20); const l = layer(0.4, 0x42a5f5); l.scale.y = 0.2; flask.add(f, l); }
const bubbles = makeEmitter(16, 0x64b5f6, 0.06);

const SCENES = {
  gancho(lt, d, cue) { show(sea); popIn(bottle, lt, 0.2); bottle.position.set(0.4, 0.16, 0.4); bottle.rotation.y = Math.sin(lt) * 0.3; show(wave); wave.position.set(0, 0.16, -0.6 + Math.sin(lt * 1.5) * 0.15);
    popIn(qmark, lt, C(cue, 'nohuele', 2.5)); qmark.position.set(0.4, 1.9, 0.5); HB(lt, -0.8, 0.6, 0.4, { look: [1, 0] }); bot.position.y = 0.16; return cam(lt, d, V(0.1, 1.2, 0), 8, 0.9); },
  marreal(lt, d, cue) { show(sea); popIn(algae, lt, C(cue, 'algas', 1)); algae.position.set(-0.3, 0.16, 0.3); popIn(saltC, lt, C(cue, 'algas', 1) + 0.6); saltC.position.set(0.6, 0.16, 0.5);
    emit(plank, lt, { t0: C(cue, 'bichos', 2.5), origin: V(0.2, 0.7, -0.3), dir: V(0, 1, 0), speed: 0.12, spread: 3, life: 2, box: V(2, 0.6, 0.8), seed: 3 }); return cam(lt, d, V(0.1, 0.8, 0), 6.5, 1.1); },
  frasco(lt, d, cue) { show(sea); HB(lt, -0.4, 0.5, 0.3, { hold: 1 }); bot.position.y = 0.16; show(jar); jar.position.set(0.3, 0.75, 0.9); const f = C(cue, 'fuerte', 2);
    popIn(smell, lt, f); smell.position.set(0.3, 1.9, 0.9); smell.scale.multiplyScalar(1 + Math.sin(lt * 5) * 0.06); return cam(lt, d, V(0, 1.2, 0), 7.5, 0.6); },
  anio(lt, d, cue) { popIn(lab, lt, 0.2); lab.position.set(0.2, 0, -0.4); popIn(flask, lt, C(cue, 'farma', 1)); flask.position.set(1.1, 0, 0.6);
    return cam(lt, d, V(0.2, 1.1, 0), 8, 0.8); },
  calona(lt, d, cue) { popIn(calone, lt, 0.2); calone.position.set(-0.2, 1.6, 0); calone.rotation.y = Math.sin(lt) * 0.5; 
    popIn(melon, lt, C(cue, 'sandia', 1.8)); melon.position.set(0.7, 0, 0.6); melon.rotation.y = -0.3; HB(lt, -0.8, 0.8, 0.4, { cheer: lt > C(cue, 'sandia', 1.8) }); return cam(lt, d, V(0.1, 1.3, 0), 8, 0.6); },
  bloques(lt, d, cue) { const o = C(cue, 'orden', 2.5); atomBricks.forEach((b, i) => { popIn(b, lt, 0.2 + i * 0.12); if (lt > o) { const p = easeIO(prog(lt, o + i * 0.1, o + i * 0.1 + 0.6)); const tgt = V(-0.6 + (i % 3) * 0.3, 0.1 + Math.floor(i / 3) * 0.2, 0); b.position.lerp(tgt, p); } });
    keyTags.forEach((k, i) => { popIn(k, lt, 0.6 + i * 0.3); k.position.set(-0.6 + i * 0.6, 1.5, 0.4); k.scale.setScalar(1.5); }); return cam(lt, d, V(0, 0.8, 0.2), 6.8, 1.0); },
  olvidada(lt, d, cue) { show(shelf); shelf.position.set(0.3, 0, -0.3); show(calone); calone.position.set(0.3, 1.85, -0.3); calone.scale.setScalar(0.45); emit(dust, lt, { origin: V(0.3, 1.9, -0.3), dir: V(0, -1, 0), speed: 0.1, spread: 2, life: 2.5, box: V(1.4, 0.4, 0.3), seed: 4 });
    HB(lt, -0.8, 0.7, 0.4, { shrug: lt > C(cue, 'rara', 2) }); return cam(lt, d, V(0.1, 1.3, 0), 7.5, 0.5); },
  noventas(lt, d, cue) { blues.forEach((v, i) => popIn(v, lt, 0.4 + i * 0.25)); return cam(lt, d, V(0, 1.1, 0), 7, 0.6); },
  todos(lt, d) { blues.forEach((v, i) => { show(v); v.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.15; }); HB(lt, 0.1, 1.0, 0, { cheer: 1 }); bot.scale.setScalar(0.6); return cam(lt, d, V(0, 1.0, 0), 7, 0.7); },
  pizca(lt, d, cue) { show(bottle); bottle.position.set(0.3, 0, 0); bottle.rotation.y = 0; show(dropper); dropper.position.set(0.3, 2.0, 0); const t0 = 0.6; if (lt > t0) { const p = prog(lt, t0, t0 + 0.6); if (p < 1) { show(drop); drop.position.set(0.3, lerp(1.9, 1.4, easeIn(p)), 0); } }
    const po = C(cue, 'potente', 2); rings.forEach((r, i) => { const k = ((lt - po) * 0.7 + i / 3) % 1; if (lt > po) { show(r); r.position.set(0.3, 1.0, 0); r.scale.setScalar(0.5 + k * 3); } });
    HB(lt, -0.8, 0.6, 0.4, { scared: lt > po }); return cam(lt, d, V(0.1, 1.2, 0), 7.5, 0.6); },
  inventado(lt, d, cue) { popIn(flask, lt, 0.2); flask.position.set(0.4, 0, 0.2); emit(bubbles, lt, { t0: C(cue, 'lab', 2.5), origin: V(0.4, 1.0, 0.2), dir: V(0, 1, 0), speed: 0.6, spread: 0.6, life: 1.6, seed: 5 });
    show(wave); wave.position.set(0.4, 2.0, 0); wave.scale.setScalar(0.4); wave.visible = lt > C(cue, 'lab', 2.5) + 0.8; HB(lt, -0.8, 0.6, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.2, 0), 7, 0.6); },
  sandia(lt, d, cue) { popIn(melon, lt, 0.2); melon.position.set(0.5, 0.2, 0.3); melon.rotation.y = -0.2; melon.scale.setScalar(1.4); HB(lt, -0.6, 0.5, 0.4, { nose: lt > C(cue, 'cerca', 1) }); return cam(lt, d, V(0, 1.0, 0), 6.5, 0.6); },
  final(lt, d, cue) { show(sea, bottle, wave); bottle.position.set(0.4, 0.16, 0.4); bottle.rotation.y = lt * 0.5; wave.position.set(0, 0.16, -0.6 + Math.sin(lt * 1.5) * 0.15); HB(lt, -0.7, 0.6, 0.4, { wave: 1 }); bot.position.y = 0.16;
    return cam(lt, d, V(0.1, 1.1, 0), 7.5, 1.0, 0.25, -0.1); },
};
