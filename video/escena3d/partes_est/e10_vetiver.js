
// ================================================================== 10 · EXPLICATIVO 3D · Vetiver: la raíz que detiene derrumbes
const bot = reg(makeBot(0x5cc46a));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const GRASS = 0x7fb24a, SOIL = 0xa0704a, ROOT = 0xd9b070, ROCK = 0x9a9a9a, OIL = 0x6a3a12;
const tuftL = reg(makeTuft(GRASS, 16, 1.3, 2));
// ladera
const hill = reg(new THREE.Group()); { const g = new THREE.BufferGeometry(); const sh = new THREE.Shape(); sh.moveTo(-1.6, 0); sh.lineTo(1.6, 0); sh.lineTo(1.6, 1.6); sh.lineTo(-1.6, 0.2); sh.lineTo(-1.6, 0);
  const ex = mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }), SOIL); ex.position.z = -0.7; hill.add(ex); const top = mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }), GRASS); top.scale.set(1, 1.0, 1); top.position.set(0, 0.04, -0.7); hill.add(top); }
const rocks = [0, 1, 2, 3].map(i => { const r = reg(mesh(new THREE.DodecahedronGeometry(0.16 + i * 0.03), ROCK)); return r; });
const tufts = [0, 1, 2].map(i => { const t = reg(makeTuft(GRASS, 9, 0.7, i + 5)); return t; });
// corte del suelo con raíces
const ground = reg(new THREE.Group()); { const g = box(2.6, 2.6, 1.0, SOIL, 0.04); g.position.y = -1.3; const t = box(2.62, 0.1, 1.02, GRASS, 0.03); t.position.y = 0.0; ground.add(g, t); [[-0.7, -0.5], [0.4, -1.4], [-0.2, -2.1]].forEach(([x, y]) => { const s = sph(0.15, ROCK, 10); s.position.set(x, y, 0.45); ground.add(s); }); }
const rootBundle = reg(new THREE.Group()); { const R = rng(4); for (let i = 0; i < 12; i++) { const x0 = (R() - 0.5) * 0.3; const pts = [V(x0, 0, 0.52)]; for (let k = 1; k <= 6; k++) pts.push(V(x0 + (R() - 0.5) * 0.25 + (i - 6) * 0.03 * k, -k * 0.38, 0.52)); rootBundle.add(tube(pts, 0.022, ROOT, 20)); } }
const meter = reg(new THREE.Group()); { const b = box(0.08, 2.3, 0.04, 0xffffff, 0.01); b.position.y = -1.15; meter.add(b); for (let i = 0; i <= 4; i++) { const t = box(0.18, 0.03, 0.05, 0x333333, 0.005); t.position.set(0.05, -i * 0.57, 0); meter.add(t); } }
const tagM = reg(label('3–4 m', 0.8, { bg: '#ffffff', size: 120, border: false }));
// malla vs varilla
const mesh2 = reg(new THREE.Group()); { for (let i = 0; i < 6; i++) { const v = tube([V(-0.8 + i * 0.32, 0.6, 0), V(-0.8 + i * 0.32 + 0.1, -0.1, 0), V(-0.8 + i * 0.32 - 0.05, -0.8, 0)], 0.03, ROOT, 10); mesh2.add(v); }
  for (let j = 0; j < 4; j++) { const h = tube([V(-0.9, 0.4 - j * 0.38, 0), V(0, 0.45 - j * 0.38, 0.05), V(0.9, 0.38 - j * 0.38, 0)], 0.02, ROOT, 12); mesh2.add(h); } }
const concrete = reg(new THREE.Group()); { const c = box(1.0, 1.0, 0.5, 0xc8c8c0, 0.04); c.position.y = 0.5; concrete.add(c); [-0.3, 0, 0.3].forEach(x => { const r = cyl(0.03, 0.03, 1.3, 0x8a4a2a, 8); r.position.set(x, 0.6, 0.27); concrete.add(r); }); }
// carretera + lluvia
const road = reg(new THREE.Group()); { const r = box(3.5, 0.06, 0.9, 0x555555, 0.02); r.position.set(0, 0.03, 0.9); road.add(r); for (let i = 0; i < 5; i++) { const l = box(0.35, 0.065, 0.06, 0xffffff, 0.01); l.position.set(-1.4 + i * 0.7, 0.035, 0.9); road.add(l); } }
const rain = makeEmitter(50, 0x8fc8f0, 0.025, { geo: new THREE.CylinderGeometry(0.012, 0.012, 0.18, 4) });
// olor
const rootPile = reg(new THREE.Group()); { const R = rng(7); for (let i = 0; i < 10; i++) { const t = tube([V(-0.5, 0.1, 0), V(0, 0.15 + R() * 0.1, (R() - 0.5) * 0.3), V(0.5, 0.1, (R() - 0.5) * 0.3)], 0.03, ROOT, 10); t.position.y = i * 0.03; rootPile.add(t); } }
const pE = makeEmitter(8, SOIL, 0.06), pW = makeEmitter(8, 0xc89a6a, 0.06), pS = makeEmitter(8, 0xb0b0b0, 0.08);
// cosecha / destilación
const basin = reg(new THREE.Group()); { const b = lathe([[0.001, 0], [0.6, 0.02], [0.7, 0.35], [0.72, 0.38]], toon(0x6aa0c8, { side: THREE.DoubleSide }), 24); const w = cyl(0.66, 0.66, 0.02, 0x9fd3f0, 24); w.position.y = 0.3; basin.add(b, w); }
const still = reg(new THREE.Group()); { const p = cyl(0.5, 0.55, 1.0, COL.COBRE ?? 0xd2783c, 24); p.position.y = 0.5; const d = sph(0.5, COL.COBRE ?? 0xd2783c, 24); d.scale.y = 0.5; d.position.y = 1.0; const pipe = tube([V(0, 1.2, 0), V(0.5, 1.4, 0), V(0.9, 1.1, 0), V(1.0, 0.6, 0)], 0.05, COL.ACERO, 16); still.add(p, d, pipe); }
const steam = makeEmitter(14, 0xffffff, 0.1);
const fire = reg(makeFlame(0.8));
// Haití
const village = reg(new THREE.Group()); [[-0.9, -0.5, 0xf28cb8], [0.0, -0.8, 0x8fd3f0], [0.9, -0.5, 0xf6d06b]].forEach(([x, z, c]) => { const h = box(0.7, 0.55, 0.6, c, 0.05); h.position.set(x, 0.28, z); const r = mesh(new THREE.ConeGeometry(0.55, 0.4, 4), 0xc8573a); r.rotation.y = Math.PI / 4; r.position.set(x, 0.75, z); village.add(h, r); });
const signH = reg(makeSign('HAITÍ', 1.0, '#ffffff'));
const minis = [0x5cc46a, 0xe9a23b, 0x8e5bd8].map(c => reg(makeBot(c, 0.4)));
// aceite
const flask = reg(new THREE.Group()); { const f = lathe([[0.001, 0], [0.4, 0.02], [0.4, 0.1], [0.12, 0.6], [0.1, 0.85], [0.12, 0.9]], glassMat(0xe6f6ff, 0.35), 24); const l = layer(0.36, OIL); l.scale.y = 0.2; flask.add(f, l); }
const vial = reg(makeVial(OIL, 0.9, COL.ORO, 'VETIVER'));
const honey = reg(new THREE.Group()); { const j = cyl(0.3, 0.3, 0.5, glassMat(0xffe0a0, 0.5), 20); j.position.y = 0.25; const h = cyl(0.27, 0.27, 0.4, 0xc8781a, 20); h.position.y = 0.22; const lid = cyl(0.32, 0.32, 0.1, 0xd9a66a, 20); lid.position.y = 0.55; honey.add(j, h, lid); }
const stream = reg(cyl(0.03, 0.03, 1, OIL, 8));
// fijador: notas atadas
const notes = [0xf28cb8, 0xf6d06b, 0x8fd3f0, 0xc8a0f0].map(c => reg(sph(0.16, c, 16)));
const tethers = notes.map(() => reg(cyl(0.012, 0.012, 1, ROOT, 6)));
const anchor = reg(makeVial(OIL, 0.8, COL.ORO, 'VETIVER'));
// cortina en la India
const win = reg(new THREE.Group()); { const f = box(1.8, 2.0, 0.12, 0xffffff, 0.04); f.position.y = 1.4; const hole = box(1.5, 1.7, 0.14, 0x9fd3f0, 0.02); hole.position.y = 1.4; win.add(f, hole);
  for (let i = 0; i < 14; i++) { const s = box(0.1, 1.6, 0.04, 0xc8a060, 0.02); s.position.set(-0.68 + i * 0.105, 1.4, 0.12); win.add(s); } }
const drips = makeEmitter(20, 0x6ab8f0, 0.03); const cool = makeEmitter(16, 0xd0f0ff, 0.06);
const mountain = reg(new THREE.Group()); { const m = mesh(new THREE.ConeGeometry(1.4, 1.8, 7), SOIL); m.position.y = 0.9; const cap = mesh(new THREE.ConeGeometry(1.15, 1.3, 7), GRASS); cap.position.y = 1.2; mountain.add(m, cap);
  for (let i = 0; i < 8; i++) { const t = makeTuft(0x5a9a3a, 6, 0.35, i); const a = i / 8 * Math.PI * 2; t.position.set(Math.cos(a) * 0.9, 0.55, Math.sin(a) * 0.9); mountain.add(t); } }

const SCENES = {
  gancho(lt, d, cue) { show(hill); hill.position.set(0.2, 0, -0.3); const dr = C(cue, 'derrumbes', 2); rocks.forEach((r, i) => { show(r); const p = lt > dr ? easeIn(prog(lt, dr + i * 0.2, dr + i * 0.2 + 1.2)) : 0; r.position.set(lerp(1.2 - i * 0.25, -1.4 - i * 0.2, p), lerp(1.4 - i * 0.12, 0.15, p) + 0.12, 0.1 + i * 0.12); r.rotation.z = p * 8; });
    show(tuftL); tuftL.position.set(-0.3, 0.42, 0); tuftL.scale.setScalar(0.7); return cam(lt, d, V(0.1, 1.0, 0), 8, 0.8); },
  pasto(lt, d) { popIn(tuftL, lt, 0.2); tuftL.position.set(0.3, 0, 0.2); tuftL.scale.setScalar(1); tuftL.rotation.y = lt * 0.3; HB(lt, -0.8, 0.5, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.0, 0), 7, 0.6); },
  raices(lt, d, cue) { show(ground, tuftL); ground.position.set(0, 2.65, 0); tuftL.position.set(0, 2.7, 0.3); tuftL.scale.setScalar(0.8); const b = C(cue, 'bajan', 0.6); show(rootBundle); rootBundle.position.set(0, 2.7, 0); rootBundle.scale.set(1, Math.max(0.01, easeOut(prog(lt, b, b + 2.5))), 1);
    popIn(meter, lt, C(cue, 't', 3) - 0.5); meter.position.set(1.0, 2.7, 0.55); popIn(tagM, lt, C(cue, 't', 3)); tagM.position.set(0.6, 1.5, 0.6); return cam(lt, d, V(0.1, 1.9, 0), 8.5, 0.6); },
  malla(lt, d, cue) { popIn(mesh2, lt, 0.2); mesh2.position.set(-0.2, 1.3, 0.2); const v = C(cue, 'varilla', 2.5); popIn(concrete, lt, v); concrete.position.set(0.9, 0, 0.3); concrete.scale.setScalar(0.7); return cam(lt, d, V(0.2, 1.1, 0), 6.5, 0.4); },
  erosion(lt, d, cue) { show(hill, road); hill.position.set(0.2, 0, -0.5); road.position.set(0.2, 0, -0.1); tufts.forEach((t, i) => { popIn(t, lt, C(cue, 't', 1.5) + i * 0.2); t.position.set(-0.4 + i * 0.6, 0.45 + i * 0.35, -0.3); });
    emit(rain, lt, { t0: C(cue, 'deslave', 3) - 0.5, origin: V(0.2, 3.5, 0), dir: V(0, -1, 0), speed: 3, spread: 0.05, life: 1.2, box: V(3, 0.5, 2), seed: 2 }); return cam(lt, d, V(0.1, 0.9, 0), 8, 1.0); },
  olor(lt, d, cue) { popIn(rootPile, lt, 0.2); rootPile.position.set(0.3, 0, 0.3); const o = V(0.3, 0.4, 0.3);
    emit(pE, lt, { t0: 0.6, origin: o, dir: V(-0.3, 1, 0), speed: 0.5, spread: 0.5, life: 2, seed: 1 }); emit(pW, lt, { t0: 1.4, origin: o, dir: V(0, 1, 0), speed: 0.5, spread: 0.5, life: 2, seed: 2 }); emit(pS, lt, { t0: C(cue, 'humo', 2.5), origin: o, dir: V(0.3, 1, 0), speed: 0.5, spread: 0.5, life: 2, grow: true, seed: 3 });
    HB(lt, -0.8, 0.5, 0.4, { nose: 1 }); return cam(lt, d, V(0.1, 1.0, 0), 6.5, 0.6); },
  cosecha(lt, d, cue) { const a = C(cue, 'arranca', 1); HB(lt, -0.5, 0.2, 0.4, { hold: 1 }); show(tuftL, rootBundle); const up = easeOut(prog(lt, a, a + 1.0)) * 0.9; tuftL.position.set(0.25, up, 0.5); tuftL.scale.setScalar(0.7); rootBundle.position.set(0.25, up, -0.02); rootBundle.scale.set(0.8, 0.5, 0.8);
    return cam(lt, d, V(0, 1.0, 0), 6.5, 0.5); },
  destila(lt, d, cue) { popIn(basin, lt, 0.2); basin.position.set(-0.8, 0, 0.6); basin.scale.setScalar(0.7); const s = C(cue, 'secan', 1); popIn(rootPile, lt, s); rootPile.position.set(-0.8, 0.3, 0.6); rootPile.scale.setScalar(0.6);
    popIn(still, lt, s + 0.6); still.position.set(0.25, 0, -0.2); show(fire); fire.position.set(0.25, 0.02, 0.4); flicker(fire, lt); emit(steam, lt, { t0: s + 1, origin: V(1.25, 0.7, -0.2), dir: V(0, 1, 0), speed: 0.5, spread: 0.4, life: 1.8, grow: true, seed: 4 });
    return cam(lt, d, V(0.1, 0.9, 0), 7, 0.7); },
  haiti(lt, d, cue) { show(village); village.position.set(0.2, 0, -0.3); popIn(signH, lt, 0.3); signH.position.set(-0.8, 0, 0.6); const f = C(cue, 'familias', 2.5); minis.forEach((m, i) => { m.position.set(0.0 + i * 0.45, 0, 0.6); if (popIn(m, lt, f + i * 0.2)) pose(m, lt + i, { wave: i === 1 }); });
    return cam(lt, d, V(0.1, 0.8, 0), 7, 0.9); },
  aceite(lt, d, cue) { show(flask); flask.position.set(-0.2, 1.3, 0.2); flask.rotation.z = -1.0; show(vial); vial.position.set(0.5, 0, 0.2); show(stream); stream.position.set(0.45, 1.15, 0.2); stream.scale.y = 0.5;
    popIn(honey, lt, C(cue, 'miel', 2)); honey.position.set(1.15, 0, 0.6); return cam(lt, d, V(0.3, 1.1, 0), 6.5, 0.5); },
  fijador(lt, d, cue) { show(anchor); anchor.position.set(0.3, 0, 0.2); const r = C(cue, 'rapido', 2.5); notes.forEach((n, i) => { show(n, tethers[i]); const a = i / 4 * Math.PI * 2 + lt * 0.6; const R = lt > r ? 0.9 + Math.sin(lt * 3 + i) * 0.1 : 0.9 + (lt * 0.5); const p = V(0.3 + Math.cos(a) * R, 1.5 + Math.sin(a) * 0.4 + i * 0.1, 0.2 + Math.sin(a) * 0.3); n.position.copy(p);
      const from = V(0.3, 1.0, 0.2); const mid = from.clone().add(p).multiplyScalar(0.5); tethers[i].position.copy(mid); tethers[i].scale.y = from.distanceTo(p); tethers[i].quaternion.setFromUnitVectors(V(0, 1, 0), p.clone().sub(from).normalize()); tethers[i].visible = lt > r; });
    HB(lt, -0.8, 0.6, 0.4, { point: 1 }); return cam(lt, d, V(0.2, 1.2, 0), 7, 0.4); },
  india(lt, d, cue) { show(win); win.position.set(0.2, 0, -0.4); emit(drips, lt, { t0: 0.6, origin: V(0.2, 2.2, -0.2), dir: V(0, -1, 0), speed: 1, spread: 0.05, life: 1.6, box: V(1.4, 0.1, 0.05), seed: 5 });
    emit(cool, lt, { t0: C(cue, 'cuarto', 3), origin: V(0.2, 1.3, -0.1), dir: V(0, 0, 1), speed: 0.6, spread: 0.6, life: 2, grow: true, seed: 6 }); HB(lt, -0.8, 0.8, 0.3, { cheer: lt > C(cue, 'cuarto', 3) }); return cam(lt, d, V(0.1, 1.3, 0), 7.5, 0.4); },
  final(lt, d, cue) { popIn(mountain, lt, 0.2); mountain.position.set(-0.3, 0, -0.6); popIn(vial, lt, 1.2); vial.position.set(0.9, 0, 0.4); HB(lt, 0.2, 0.7, 0, { wave: lt > 2 }); bot.scale.setScalar(0.7);
    return cam(lt, d, V(0.1, 1.1, 0), 7.5, 0.7, -0.15, 0.15); },
};
