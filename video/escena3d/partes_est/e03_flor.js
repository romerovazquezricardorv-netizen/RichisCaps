
// ================================================================== 03 · NEÓN · Cómo atrapan el olor de una flor viva
const bot = reg(makeBot(COL.MORADO));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const PINKN = 0xff4fb0, CYAN = 0x2fe6ff, YEL = 0xffe14a;
// flor en maceta
const potF = reg(new THREE.Group()); { const p = cyl(0.42, 0.32, 0.6, 0xff7a2a, 20); p.position.y = 0.3; const s = cyl(0.4, 0.4, 0.04, 0x5a3a2a, 20); s.position.y = 0.58; const r = makeRose(PINKN, 1.1); r.position.y = 0.58; potF.add(p, s, r); }
const cutRose = reg(makeRose(PINKN, 1.1));
const scissors = reg(new THREE.Group()); { [-1, 1].forEach(k => { const b = box(0.7, 0.07, 0.04, COL.ACERO, 0.02); b.position.x = 0.35; const r = tor(0.12, 0.03, COL.ROJO, 12); r.position.x = -0.12; const g = new THREE.Group(); g.add(b, r); g.rotation.z = k * 0.25; scissors.add(g); g.userData.k = k; keep(g); }); }
// campana de vidrio
const bell = reg(new THREE.Group()); { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push([0.75 * Math.cos(a) + 0.001, 1.4 + 0.5 * Math.sin(a)]); } pts.unshift([0.75, 0]);
  const d = lathe(pts.reverse(), glassMat(0xcff6ff, 0.25), 32); const k = sph(0.1, CYAN, 12); k.position.y = 1.95; const ring = tor(0.75, 0.03, CYAN, 40); ring.rotation.x = Math.PI / 2; ring.position.y = 0.02; bell.add(d, k, ring); }
const base = reg(cyl(0.9, 0.95, 0.1, 0x334, 32)); base.position.set(0, 0.05, 0);
const scent = makeEmitter(24, YEL, 0.05);
// bomba + tubo + trampa
const pump = reg(new THREE.Group()); { const b = box(0.6, 0.45, 0.45, 0x3a3a5a, 0.06); b.position.y = 0.22; const led = sph(0.05, 0x55ff88, 8); led.position.set(0.18, 0.35, 0.23); const f = cyl(0.12, 0.12, 0.05, CYAN, 16); f.rotation.x = Math.PI / 2; f.position.set(-0.08, 0.24, 0.23); pump.add(b, led, f); pump.userData.f = f; keep(f); }
pump.position.set(1.4, 0, 0.2);
const hose = reg(tube([V(0.05, 1.95, 0), V(0.3, 2.3, 0.1), V(1.0, 1.9, 0.2), V(1.25, 0.9, 0.2), V(1.3, 0.5, 0.2)], 0.035, CYAN));
const hosePath = new THREE.CatmullRomCurve3([V(0.05, 1.95, 0), V(0.3, 2.3, 0.1), V(1.0, 1.9, 0.2), V(1.25, 0.9, 0.2), V(1.3, 0.5, 0.2)]);
const trap = reg(new THREE.Group()); { const g = cyl(0.12, 0.12, 0.7, glassMat(0xcff6ff, 0.35), 16); const pw = cyl(0.1, 0.1, 0.35, 0xf2f2f2, 16); const c1 = cyl(0.13, 0.13, 0.06, CYAN, 16); c1.position.y = 0.36; const c2 = c1.clone(); c2.position.y = -0.36; trap.add(g, pw, c1, c2); }
const travel = makeEmitter(10, YEL, 0.05);
function onCurve(im, lt, t0, curve, n, sp = 0.5, off = V(0, 0, 0)) { if (lt < t0) { im.visible = false; return; } im.visible = true; const M = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const u = ((lt - t0) * sp + i / n) % 1; const p = curve.getPointAt(u).add(off); M.makeTranslation(p.x, p.y, p.z); im.setMatrixAt(i, M); } im.instanceMatrix.needsUpdate = true; }
// cromatógrafo
const gc = reg(new THREE.Group()); { const b = box(1.9, 1.4, 0.9, 0x2a2a44, 0.06); b.position.y = 0.7; const win = box(1.3, 0.9, 0.04, glassMat(0x9fe8ff, 0.3), 0.03); win.position.set(0, 0.8, 0.46);
  const coil = helix(0.32, 0.6, 5, 0.025, CYAN); coil.rotation.x = Math.PI / 2; coil.position.set(0, 0.8, 0.1); gc.add(b, win, coil); }
gc.position.set(0.5, 0, -0.1); gc.scale.setScalar(0.85);
const gcCurve = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const a = i / 59 * 5 * Math.PI * 2; return V(0.5 + Math.cos(a) * 0.27, 0.68 + Math.sin(a) * 0.27, -0.1 + 0.1 + (i / 59) * 0.5 - 0.25); }));
const mA = makeEmitter(5, PINKN, 0.06), mB = makeEmitter(5, YEL, 0.06), mC = makeEmitter(5, 0x55ff88, 0.06);
// gráfica de picos
const chart = reg(new THREE.Group()); { const ax = box(2.4, 0.03, 0.03, 0xe8f6ff, 0.01); ax.position.y = 0; const ay = box(0.03, 1.8, 0.03, 0xe8f6ff, 0.01); ay.position.set(-1.2, 0.9, 0); chart.add(ax, ay); }
const PEAKS = [[-0.9, 0.6, PINKN], [-0.5, 1.5, YEL], [-0.15, 0.4, CYAN], [0.25, 1.1, 0x55ff88], [0.6, 0.7, PINKN], [0.95, 1.7, YEL]].map(([x, h, c]) => { const g = new THREE.Group(); const m = mesh(new THREE.ConeGeometry(0.12, 1, 4), c); m.position.y = 0.5; g.add(m); g.position.set(x, 0, 0); g.userData.h = h; chart.add(g); keep(g); return g; });
chart.position.set(0.4, 0.8, 0); chart.scale.setScalar(0.85);
// receta: frasquitos
const vials = [PINKN, YEL, CYAN, 0x55ff88, 0xff8a2a].map((c, i) => { const v = reg(makeVial(c, 0.6, COL.ACERO)); v.scale.setScalar(0.7); v.position.set(-0.25 + i * 0.33, 0, 0.4 - Math.abs(i - 2) * 0.15); return v; });
const flask = reg(new THREE.Group()); { const f = lathe([[0.001, 0], [0.45, 0.02], [0.45, 0.1], [0.15, 0.7], [0.12, 0.95], [0.14, 1.0]], glassMat(0xcff6ff, 0.35), 24); const l = layer(0.4, PINKN); l.scale.y = 0.15; flask.add(f, l); }
flask.position.set(0.2, 0, -0.5);
// letrero
const tagHS = reg(label('HEADSPACE', 1.7, { color: '#ffffff', size: 120 })); const arrowUp = reg(makeArrow(YEL, 0.6, 0.09));
// selva y campo
const jungle = reg(new THREE.Group()); [[-1.3, -0.6, 1.3], [1.4, -0.9, 1.1], [-0.4, -1.6, 1.6], [0.9, -1.8, 1.5]].forEach(([x, z, s]) => { const t = makeTree(1.1 * s, 0.55 * s, 0x2fe08a, 0x8a5a3a); t.position.set(x * 1.1, 0, z - 1.0); jungle.add(t); });
[[-0.8, 0.4], [1.0, 0.2]].forEach(([x, z]) => { const l = makeTuft(0x2fe08a, 7, 0.9, x * 10 | 0); l.position.set(x, 0, z); jungle.add(l); });
const field = reg(new THREE.Group()); for (let r = 0; r < 4; r++) { const row = box(3, 0.15, 0.25, 0x6b4a2a, 0.04); row.position.set(0, 0.07, -r * 0.6); field.add(row); for (let k = 0; k < 6; k++) { const s = makeTuft(0x55ff88, 4, 0.3, r * 7 + k); s.position.set(-1.25 + k * 0.5, 0.12, -r * 0.6); field.add(s); } }
const noX = reg(label('✕', 1.3, { color: '#ff2a6d', size: 180 }));
// fuga
const escP = makeEmitter(12, YEL, 0.05);
// perfume
const perf = reg(makeVial(PINKN, 1.3, COL.ORO, 'EXÓTICA'));
const miniBell = reg(bell.clone()); miniBell.scale.setScalar(0.45);
const arrowR = reg(makeArrow(CYAN, 0.6, 0.1));

function bellOver(lt, at, x = 0, z = 0) { show(potF, base); potF.position.set(x, 0.1, z); base.position.set(x, 0.05, z); if (at == null) return; dropIn(bell, lt, at, 2.5, 0.6); bell.position.x = x; bell.position.z = z; bell.position.y += 0.1; }
const SCENES = {
  gancho(lt, d, cue) { show(potF); potF.position.set(0.5, 0, 0); potF.rotation.y = lt * 0.4; HB(lt, -0.9, 0.3, 0.4, { look: [1, 0.5] });
    const t = C(cue, 't', 2.5); if (lt > t) { show(scissors); scissors.position.set(0.5, 1.2, 0.5); scissors.children.forEach(g => (g.rotation.z = g.userData.k * 0.25 * (0.5 + 0.5 * Math.sin(lt * 10)))); }
    return cam(lt, d, V(0, 1.2, 0), 8, 0.6); },
  cortar(lt, d, cue) { show(cutRose); cutRose.position.set(0.1, 0, 0.3); const p = easeIO(prog(lt, 0.3, 2.2)); cutRose.rotation.z = lerp(0, -0.75, p); cutRose.scale.setScalar(lerp(1, 0.85, p));
    const pl = C(cue, 'planta', 2.5); popIn(potF, lt, pl); potF.position.set(1.0, 0, -0.7); HB(lt, -1.2, 0.6, 0.4, { sad: lt < pl, point: lt > pl ? 1 : 0 });
    return cam(lt, d, V(0, 1.0, 0), 8, 0.6); },
  campana(lt, d, cue) { bellOver(lt, 0.8, 0.4); HB(lt, -1.1, 0.5, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.2, 0), 8, 0.6); },
  aire(lt, d, cue) { bellOver(lt, null, 0.4); show(bell); bell.position.set(0.4, 0.1, 0); emit(scent, lt, { origin: V(0.4, 1.4, 0), dir: V(0, 1, 0), speed: 0.15, spread: 3, life: 2, box: V(0.9, 0.8, 0.6), seed: 2 });
    const b = C(cue, 'bomba', 2); popIn(pump, lt, b); if (lt > b) { show(hose); hose.position.set(0.4, 0.1, 0); pump.userData.f.rotation.z = lt * 6; onCurve(travel, lt, b + 0.4, hosePath, 10, 0.4, V(0.4, 0.1, 0)); }
    HB(lt, -1.2, 0.6, 0.4, { look: [1, 0] }); return cam(lt, d, V(0.4, 1.3, 0), 8.3, 0.6); },
  trampa(lt, d, cue) { show(bell, hose, pump); bellOver(lt, null, -0.4); bell.position.set(-0.4, 0.1, 0); hose.position.set(-0.4, 0.1, 0); pump.position.set(1.2, 0, 0.2);
    const p = C(cue, 'polvo', 1); popIn(trap, lt, p); trap.position.set(0.9, 0.95, 0.35); onCurve(travel, lt, 0, hosePath, 10, 0.4, V(-0.4, 0.1, 0));
    emit(scent, lt, { origin: V(-0.4, 1.4, 0), dir: V(0, 1, 0), speed: 0.15, spread: 3, life: 2, box: V(0.9, 0.8, 0.6), seed: 2 });
    return cam(lt, d, V(0.3, 1.3, 0), 7.5, 0.4, 0.1, 0.25); },
  separa(lt, d, cue) { show(gc); const v = C(cue, 'viajan', 2); onCurve(mA, lt, v, gcCurve, 5, 0.35); onCurve(mB, lt, v, gcCurve, 5, 0.2); onCurve(mC, lt, v, gcCurve, 5, 0.12);
    HB(lt, -1.15, 0.7, 0.5, { point: 1 }); bot.scale.setScalar(0.8); return cam(lt, d, V(0.2, 1.1, 0), 7.5, 0.5); },
  huella(lt, d, cue) { show(chart); const p = C(cue, 'picos', 0.6); PEAKS.forEach((g, i) => { const k = easeOut(prog(lt, p + i * 0.25, p + i * 0.25 + 0.5)); g.scale.set(1, Math.max(0.001, k * g.userData.h), 1); g.visible = k > 0; });
    HB(lt, -1.2, 1.0, 0.5, { talk: 1 }); bot.scale.setScalar(0.7); return cam(lt, d, V(0.1, 1.5, 0), 7.5, 0.3); },
  receta(lt, d, cue) { vials.forEach((v, i) => popIn(v, lt, 0.3 + i * 0.2)); const c = C(cue, 'conseguir', 2.5); popIn(flask, lt, c);
    HB(lt, -1.3, 0.3, 0.5, { cheer: lt > c + 0.5 }); bot.scale.setScalar(0.8); return cam(lt, d, V(0, 1.0, 0), 7.5, 0.6); },
  nombre(lt, d, cue) { bellOver(lt, null, 0.3); show(bell); bell.position.set(0.3, 0.1, 0); 
    const a = C(cue, 'arriba', 1.8); if (lt > a) { show(arrowUp); arrowUp.position.set(0.3, 1.0, 0.9); arrowUp.rotation.z = Math.PI / 2; arrowUp.position.y = 1.0 + Math.sin(lt * 4) * 0.08 + 0.3; }
    emit(scent, lt, { origin: V(0.3, 1.5, 0), dir: V(0, 1, 0), speed: 0.15, spread: 3, life: 2, box: V(0.9, 0.5, 0.6), seed: 3 });
    HB(lt, -1.1, 0.6, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.5, 0), 8, 0.4); },
  selva(lt, d, cue) { const c = C(cue, 'campo', 2.5); if (lt < c) { show(jungle); bellOver(lt, 0.5, 0.2, 0.2); }
    else { show(field); field.position.set(0.2, 0, 0); popIn(noX, lt, c + 0.3); noX.position.set(0.2, 1.4, 0.5); }
    HB(lt, -1.3, 0.8, 0.5, { look: [1, 0] }); return cam(lt, d, V(0.1, 1.3, 0), 8.5, 0.8); },
  limite(lt, d, cue) { show(trap); trap.position.set(0.5, 1.2, 0); trap.rotation.z = 0.2; const e = C(cue, 'escapan', 2);
    emit(escP, lt, { t0: e, origin: V(0.6, 1.6, 0), dir: V(0.5, 1, 0.3), speed: 0.8, spread: 1.0, life: 1.8, seed: 4 }); HB(lt, -1.0, 0.4, 0.4, { shrug: lt > e });
    return cam(lt, d, V(0, 1.3, 0), 7.5, 0.5); },
  perfumes(lt, d, cue) { popIn(perf, lt, 0.2); perf.position.set(0.5, 0, 0); perf.rotation.y = Math.sin(lt) * 0.4; const c = C(cue, 'campana2', 2.5); popIn(miniBell, lt, c); miniBell.position.set(0.5, 1.9, 0);
    HB(lt, -0.9, 0.4, 0.4, { talk: 1 }); return cam(lt, d, V(0.1, 1.3, 0), 7.5, 0.5); },
  final(lt, d, cue) { show(miniBell); miniBell.position.set(-0.6, 1.6, 0); popIn(arrowR, lt, 0.8); arrowR.position.set(-0.15, 2.1, 0); popIn(perf, lt, 1.3); perf.position.set(0.9, 1.4, 0); perf.scale.setScalar(0.7);
    HB(lt, 0.1, 0.6, 0, { cheer: lt > 2 }); bot.scale.setScalar(0.7); return cam(lt, d, V(0.1, 1.5, 0), 7.5, 0.4); },
};
