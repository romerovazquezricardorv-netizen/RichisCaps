
// ================================================================== 07 · LÍNEA MÍNIMA · La raíz más cara del perfume
const bot = reg(makeBot(COL.MORADO));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const ACC = COL.ROSA, WH = COL.BLANCO;
// rizoma: tubo nudoso
function makeRhizome(s = 1, seed = 1) { const g = new THREE.Group(); const R = rng(seed); const pts = []; for (let i = 0; i < 6; i++) pts.push(V(-0.7 + i * 0.28, (R() - 0.5) * 0.12, (R() - 0.5) * 0.2));
  g.add(tube(pts, 0.13, WH, 24)); pts.forEach((p, i) => { if (i % 2) { const k = sph(0.17, WH, 12); k.position.copy(p); g.add(k); } if (i === 1 || i === 4) { const r = tube([p, p.clone().add(V((R() - 0.5) * 0.2, -0.22, 0.05))], 0.015, WH, 4); g.add(r); } });
  g.scale.setScalar(s); return g; }
const rhiz = reg(makeRhizome(1.2, 2)); rhiz.position.set(0.4, 0.4, 0);
const tag = reg(new THREE.Group()); { const t = box(0.7, 0.4, 0.04, ACC, 0.04); const l = label('$$$', 0.55, { color: '#ffffff', size: 140 }); l.position.z = 0.03; const s = tube([V(-0.35, 0.1, 0), V(-0.6, 0.3, 0)], 0.01, 0x222222, 4); tag.add(t, l, s); }
// iris (flor)
function makeIris() { const g = new THREE.Group(); const st = cyl(0.03, 0.035, 1.3, WH, 8); st.position.y = 0.65; g.add(st);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const up = mesh(PETAL_GEO, WH); up.scale.set(0.35, 0.6, 0.35); up.position.set(0, 1.35, 0); up.rotation.set(-0.3, a, 0); g.add(up);
    const dn = mesh(PETAL_GEO, WH); dn.scale.set(0.38, 0.6, 0.38); dn.position.set(0, 1.3, 0); dn.rotation.set(-2.2, a + Math.PI / 3, 0); g.add(dn); }
  const lf = mesh(new THREE.ConeGeometry(0.08, 1.1, 4), WH); lf.position.set(0.12, 0.55, 0); lf.rotation.z = -0.15; g.add(lf); return g; }
const iris = reg(makeIris()); iris.position.set(0.5, 0, 0);
const xMark = reg(label('✕', 0.8, { color: '#f26b5b', size: 180 }));
// tierra
const soil = reg(new THREE.Group()); { const b = box(3, 0.5, 1.4, WH, 0.02); b.position.y = -0.25; soil.add(b); }
// nariz
const nose = reg(makeNose(WH, 1.0));
const zero = reg(label('0', 0.7, { color: '#f26b5b', size: 180 }));
// secadero + calendario
const rack = reg(new THREE.Group()); { [-1.1, 1.1].forEach(x => { const p = box(0.06, 1.4, 0.06, WH, 0.01); p.position.set(x, 0.7, 0); rack.add(p); }); [0.5, 1.0].forEach(y => { const s = box(2.3, 0.04, 0.7, WH, 0.01); s.position.y = y; rack.add(s); });
  [[-0.6, 0.6], [0.1, 0.6], [0.7, 0.6], [-0.3, 1.1], [0.5, 1.1]].forEach(([x, y], i) => { const r = makeRhizome(0.4, i + 3); r.position.set(x, y, 0); rack.add(r); }); }
const cal = reg(new THREE.Group()); { const b = box(0.9, 1.0, 0.05, WH, 0.03); const top = box(0.9, 0.2, 0.06, ACC, 0.03); top.position.y = 0.42; cal.add(b, top); }
const calTag = reg(label('', 0.8, { size: 120 })); const yrs = ['1', '2', '3'].map(n => labelTex(`AÑO ${n}`, { size: 110 }));
// molécula (ironas)
const irone = reg(makeMol([[0, 0, 0, WH, 0.18], [0.35, 0.2, 0, WH, 0.18], [0.7, 0, 0, WH, 0.18], [0.7, -0.4, 0, WH, 0.18], [0.35, -0.6, 0, WH, 0.18], [0, -0.4, 0, WH, 0.18], [1.05, 0.2, 0, WH, 0.18], [1.4, 0, 0, ACC, 0.2], [-0.35, 0.2, 0, WH, 0.15]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [6, 7], [0, 8]]));
const glow = makeEmitter(16, ACC, 0.04);
// talco, violeta, labial
const puff = reg(new THREE.Group()); { const c = cyl(0.4, 0.4, 0.1, WH, 24); const k = sph(0.08, WH, 10); k.position.y = 0.08; puff.add(c, k); }
const violet = reg(new THREE.Group()); { for (let i = 0; i < 5; i++) { const p = sph(0.13, WH, 12); p.scale.set(1, 0.3, 0.7); p.position.set(Math.cos(i * 1.256) * 0.13, 0, Math.sin(i * 1.256) * 0.13); p.rotation.y = -i * 1.256; violet.add(p); } const c = sph(0.05, ACC, 8); violet.add(c); violet.rotation.x = 1.2; }
const lipstick = reg(new THREE.Group()); { const b = cyl(0.12, 0.12, 0.5, WH, 16); b.position.y = 0.25; const l = cyl(0.09, 0.09, 0.25, ACC, 16); l.position.y = 0.62; l.scale.z = 1; lipstick.add(b, l); }
const dust = makeEmitter(20, WH, 0.04, { line: true });
// alambique
const still = reg(new THREE.Group()); { const p = lathe([[0.001, 0], [0.5, 0.05], [0.55, 0.6], [0.3, 0.9], [0.12, 1.0]], WH, 24); const pipe = tube([V(0.1, 1.0, 0), V(0.6, 1.2, 0), V(1.0, 1.0, 0), V(1.1, 0.6, 0)], 0.04, WH, 16);
  const coil = helix(0.2, 0.5, 4, 0.025, WH); coil.position.set(1.1, 0.15, 0); still.add(p, pipe, coil); }
const butter = reg(new THREE.Group()); { const j = cyl(0.25, 0.25, 0.3, WH, 20); j.position.y = 0.15; const b = cyl(0.23, 0.23, 0.06, ACC, 20); b.position.y = 0.3; const lid = cyl(0.27, 0.27, 0.06, WH, 20); lid.position.y = 0.45; butter.add(j, b); }
// tonelada vs kilo
const pile = reg(new THREE.Group()); { const R = rng(9); for (let i = 0; i < 16; i++) { const r = makeRhizome(0.45, i + 10); r.position.set((R() - 0.5) * 1.6, 0.1 + Math.floor(i / 6) * 0.25, (R() - 0.5) * 0.8); r.rotation.y = R() * 3; pile.add(r); } }
const tagTon = reg(label('1 TONELADA', 1.3, { size: 110 })), tagKg = reg(label('1–2 KG', 0.7, { color: '#f26b5b', size: 120 }));
const tagBig = reg(new THREE.Group()); { const t = box(1.5, 0.7, 0.05, ACC, 0.05); const l = label('$$$$$', 1.2, { color: '#ffffff', size: 150 }); l.position.z = 0.04; tagBig.add(t, l); }
const flask = reg(new THREE.Group()); { const f = lathe([[0.001, 0], [0.45, 0.02], [0.45, 0.1], [0.14, 0.7], [0.12, 0.95], [0.14, 1.0]], toon(WH, { transparent: true, opacity: 0.9 }), 24); flask.add(f); }
const tagSmall = reg(new THREE.Group()); { const t = box(0.5, 0.3, 0.04, ACC, 0.03); const l = label('$', 0.3, { color: '#ffffff', size: 150 }); l.position.z = 0.03; tagSmall.add(t, l); }
// línea de tiempo
const tl = reg(new THREE.Group()); { const l = box(2.6, 0.02, 0.02, 0x222222, 0.005); l.position.y = 0.05; tl.add(l); }
const tlA = reg(makeIris()), tlB = reg(makeRhizome(0.5, 21)), tlC = reg(makeVial(WH, 0.9, WH, 'IRIS'));
const sixTag = reg(label('≈ 6 AÑOS', 1.2, { color: '#f26b5b', size: 120 }));
const perf = reg(makeVial(WH, 1.2, ACC, 'IRIS'));
const compact = reg(new THREE.Group()); { const b = cyl(0.35, 0.35, 0.08, WH, 24); const l = cyl(0.35, 0.35, 0.04, WH, 24); l.position.set(0, 0.25, -0.3); l.rotation.x = -1.1; const p = cyl(0.3, 0.3, 0.02, ACC, 24); p.position.y = 0.05; compact.add(b, l, p); }

const SCENES = {
  gancho(lt, d, cue) { popIn(rhiz, lt, C(cue, 't', 2) - 0.6); rhiz.rotation.y = Math.sin(lt * 0.8) * 0.4; const c = C(cue, 'caro', 1); popIn(tag, lt, c); tag.position.set(0.9, 1.3, 0.3); tag.rotation.z = Math.sin(lt * 2) * 0.1;
    HB(lt, -0.75, 0.4, 0.3, { look: [1, 0] }); return cam(lt, d, V(0.2, 1.1, 0), 7, 0.5); },
  flor(lt, d, cue) { popIn(iris, lt, 0.2); iris.rotation.y = lt * 0.3; const f = C(cue, 'flor', 3); popIn(xMark, lt, f); xMark.position.set(0.5, 1.35, 0.6); HB(lt, -0.8, 0.4, 0.3, { point: 1 }); return cam(lt, d, V(0.1, 1.1, 0), 7, 0.4); },
  raiz(lt, d, cue) { show(soil); soil.position.set(0.3, 0, 0); show(rhiz); const p = easeOut(prog(lt, C(cue, 'tierra', 1.5), C(cue, 'tierra', 1.5) + 1.2)); rhiz.position.set(0.3, lerp(-0.25, 0.7, p), 0.1); rhiz.rotation.y = 0;
    HB(lt, -0.8, 0.9, 0.4, { hold: p > 0.3 }); return cam(lt, d, V(0.1, 0.7, 0), 7, 0.6); },
  nohuele(lt, d) { show(rhiz); rhiz.position.set(0.6, 0.4, 0); rhiz.scale.setScalar(0.8); popIn(nose, lt, 0.3); nose.position.set(-0.3, 0.2, 0.2); popIn(zero, lt, 1.2); zero.position.set(0.2, 2.0, 0.3); return cam(lt, d, V(0.2, 1.0, 0), 6.5, 0.4); },
  secar(lt, d) { show(rack); rack.position.set(0.2, 0, -0.2); popIn(cal, lt, 0.6); cal.position.set(0.2, 2.2, 0); if (lt > 0.8) { show(calTag); calTag.material.map = yrs[Math.min(2, Math.floor((lt - 0.8) / Math.max(0.6, (d - 1.2) / 3)))]; calTag.position.set(0.2, 2.15, 0.04); }
    return cam(lt, d, V(0.2, 1.3, 0), 7.5, 0.4); },
  magia(lt, d, cue) { show(rhiz); rhiz.position.set(0.2, 0.3, 0.2); const m = C(cue, 'moleculas', 1.2); emit(glow, lt, { t0: m - 0.4, origin: V(0.2, 0.4, 0.2), dir: V(0, 1, 0), speed: 0.6, spread: 0.8, life: 1.5, seed: 3 });
    if (lt > m) { show(irone); const p = easeOut(prog(lt, m, m + 1)); irone.position.set(-0.3, lerp(0.6, 2.0, p), 0.2); irone.scale.setScalar(0.3 + 0.7 * p); irone.rotation.y = Math.sin(lt) * 0.4; }
    return cam(lt, d, V(0.2, 1.3, 0), 7, 0.4); },
  olor(lt, d, cue) { popIn(puff, lt, 0.2); puff.position.set(-0.6, 0.05, 0.3); emit(dust, lt, { t0: 0.4, origin: V(-0.6, 0.2, 0.3), dir: V(0, 1, 0), speed: 0.3, spread: 1.2, life: 2, seed: 4 });
    popIn(violet, lt, 1.4); violet.position.set(0.3, 0.8, 0.2); popIn(lipstick, lt, C(cue, 'labial', 3)); lipstick.position.set(1.0, 0, 0.3); return cam(lt, d, V(0.2, 0.8, 0), 6, 0.6); },
  destilar(lt, d, cue) { popIn(still, lt, C(cue, 'dest', 0.8) - 0.3); still.position.set(-0.45, 0, -0.2); popIn(butter, lt, C(cue, 't', 3) - 0.3); butter.position.set(1.0, 0, 0.6); return cam(lt, d, V(0.3, 0.8, 0), 7, 0.5); },
  poco(lt, d, cue) { popIn(pile, lt, C(cue, 'tonelada', 0.8)); pile.position.set(-0.3, 0, -0.3); popIn(tagTon, lt, C(cue, 'tonelada', 0.8) + 0.3); tagTon.position.set(-0.3, 1.4, 0);
    const k = C(cue, 't', 2.5); popIn(butter, lt, k - 0.4); butter.position.set(1.0, 0, 0.6); butter.scale.setScalar(0.6); popIn(tagKg, lt, k); tagKg.position.set(1.0, 0.7, 0.7); return cam(lt, d, V(0.2, 0.7, 0), 7, 0.8); },
  precio(lt, d) { popIn(tagBig, lt, 0.3); tagBig.position.set(0.2, 2.0, 0); tagBig.rotation.z = Math.sin(lt * 2) * 0.08; HB(lt, 0.0, 0.3, 0, { scared: lt > 1 }); return cam(lt, d, V(0.1, 1.4, 0), 7, 0.4); },
  lab(lt, d, cue) { popIn(flask, lt, 0.2); flask.position.set(0.5, 0, 0); const m = C(cue, 'menos', 2.5); popIn(tagSmall, lt, m); tagSmall.position.set(1.0, 1.2, 0.3); HB(lt, -0.8, 0.4, 0.3, { point: 1 }); return cam(lt, d, V(0.1, 1.0, 0), 7, 0.5); },
  paciencia(lt, d, cue) { show(tl); tl.position.set(0.1, 0, 0.3); popIn(tlA, lt, 0.3); tlA.position.set(-0.8, 0, 0.3); tlA.scale.setScalar(0.6); popIn(tlB, lt, 1.0); tlB.position.set(0.1, 0.15, 0.3);
    popIn(tlC, lt, C(cue, 'frasco', 2.5)); tlC.position.set(0.85, 0, 0.3); tlC.scale.setScalar(0.7); popIn(sixTag, lt, C(cue, 't', 1.5)); sixTag.position.set(0.05, 1.6, 0.3); return cam(lt, d, V(0.05, 0.8, 0), 7.2, 0.5); },
  perfumes(lt, d, cue) { popIn(perf, lt, 0.2); perf.position.set(0.3, 0, 0); perf.rotation.y = Math.sin(lt) * 0.3; popIn(compact, lt, C(cue, 'maquillaje', 2.5)); compact.position.set(1.0, 0.05, 0.6);
    HB(lt, -0.8, 0.5, 0.3, { talk: 1 }); return cam(lt, d, V(0.1, 1.0, 0), 7, 0.5); },
  final(lt, d, cue) { show(rhiz, perf); rhiz.position.set(-0.4, 0.4, 0.4); rhiz.scale.setScalar(0.8); rhiz.rotation.y = 0.5; perf.position.set(0.8, 0, 0); emit(dust, lt, { t0: 0.5, origin: V(0.8, 1.4, 0), dir: V(0, 1, 0), speed: 0.3, spread: 1.2, life: 2, seed: 5 });
    return cam(lt, d, V(0.2, 1.0, 0), 6.5, 0.5, -0.2, 0.2); },
};
