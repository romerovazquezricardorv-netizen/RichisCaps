
// ================================================================== 06 · VECTOR PLANO · Desodorante, antitranspirante y perfume
const bot = reg(makeBot(0x2a9d8f));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const SWEAT = 0x8fd3f0, BAC = 0x8bc34a, SKIN = 0xf4c2a1;
// productos
function makeStick() { const g = new THREE.Group(); const b = box(0.5, 1.0, 0.32, 0x4a90e2, 0.12); b.position.y = 0.5; const c = box(0.52, 0.3, 0.34, COL.BLANCO, 0.1); c.position.y = 1.15; const l = label('DEO', 0.4, { bg: '#ffffff', size: 110, border: false }); l.position.set(0, 0.5, 0.17); g.add(b, c, l); return g; }
function makeSpray() { const g = new THREE.Group(); const b = cyl(0.25, 0.25, 1.2, 0xe76f51, 24); b.position.y = 0.6; const t = cyl(0.2, 0.25, 0.12, COL.ACERO, 24); t.position.y = 1.26; const n = box(0.14, 0.14, 0.14, COL.BLANCO, 0.03); n.position.y = 1.39;
  const l = label('ANTI', 0.4, { bg: '#ffffff', size: 110, border: false }); l.position.set(0, 0.6, 0.26); g.add(b, t, n, l); return g; }
const stick = reg(makeStick()), spray = reg(makeSpray()), perf = reg(makeVial(0xc77dff, 1.0, COL.ORO, 'EDP'));
// sudor y sal
function makeDrop(s = 1) { const g = new THREE.Group(); const b = sph(0.3, SWEAT, 20); b.position.y = 0.3; const t = mesh(new THREE.ConeGeometry(0.21, 0.4, 20), SWEAT); t.position.y = 0.66; g.add(b, t); g.scale.setScalar(s); return g; }
const bigDrop = reg(makeDrop(2.2));
const salt = reg(new THREE.Group()); { const R = rng(3); for (let i = 0; i < 7; i++) { const c = box(0.14, 0.14, 0.14, COL.BLANCO, 0.01); c.position.set((R() - 0.5) * 0.9, R() * 0.3, (R() - 0.5) * 0.4); c.rotation.set(R(), R(), R()); salt.add(c); } }
const drops = Array.from({ length: 5 }, (_, i) => { const d = reg(makeDrop(0.6)); d.position.set(-0.6 + i * 0.4, 0, (i % 2) * 0.4 - 0.2); return d; });
// bacterias con ojos
function makeBac(c = BAC) { const g = new THREE.Group(); const b = sph(0.28, c, 18); b.scale.set(1.3, 1, 1); b.position.y = 0.3; g.add(b);
  [-1, 1].forEach(k => { const e = sph(0.07, COL.BLANCO, 10); e.position.set(k * 0.1, 0.38, 0.25); const p = sph(0.035, COL.NEGRO, 8); p.position.set(k * 0.1, 0.38, 0.31); g.add(e, p); });
  for (let i = 0; i < 6; i++) { const h = cyl(0.015, 0.015, 0.14, c, 6); const a = i / 6 * Math.PI * 2; h.position.set(Math.cos(a) * 0.36, 0.3 + Math.sin(a) * 0.28, 0); h.rotation.z = a - Math.PI / 2; g.add(h); }
  const m = box(0.14, 0.04, 0.04, 0x3a5a1a, 0.01); m.position.set(0, 0.24, 0.27); g.add(m); g.userData.mouth = m; keep(m); return g; }
const bacs = [[-0.4, 0.2], [0.5, 0.4], [1.0, -0.3], [-0.1, -0.4]].map(([x, z]) => { const b = reg(makeBac()); b.position.set(x, 0, z); return b; });
const gas = makeEmitter(18, 0xa3b86c, 0.09);
// piel en corte con glándulas
const skin = reg(new THREE.Group()); { const top = box(3.2, 0.25, 1.6, SKIN, 0.04); top.position.y = 1.0; const mid = box(3.2, 0.9, 1.6, 0xf8d6c0, 0.04); mid.position.y = 0.42; skin.add(top, mid);
  [-1.0, 0.0, 1.0].forEach((x, i) => { const g = helix(0.15, 0.3, 3, 0.05, 0xe5989b); g.position.set(x, 0.15, 0.81); const duct = cyl(0.05, 0.05, 0.6, 0xe5989b, 10); duct.position.set(x, 0.75, 0.81); const pore = cyl(0.1, 0.1, 0.03, 0x9a5a4a, 16); pore.position.set(x, 1.13, 0.3); skin.add(g, duct, pore); }); }
const plugs = [-1.0, 0.0, 1.0].map(x => { const p = reg(cyl(0.12, 0.1, 0.12, 0xeaeaea, 16)); p.position.set(x, 1.18, 0.3); return p; });
const tagGl = reg(label('GLÁNDULAS', 1.2, { bg: '#ffffff', size: 100, border: false }));
const mist = makeEmitter(30, 0xffffff, 0.05);
const pretty = makeEmitter(20, 0xc77dff, 0.06);
const brown = reg(makePuff(0x9a8a5a, 7, 0.25, 4));
// pasos
const steps = ['1', '2', '3'].map(n => reg(label(n, 0.45, { bg: '#264653', color: '#ffffff', size: 140, border: false })));
const soap = makeEmitter(14, 0xffffff, 0.09);
// marcas de dónde poner perfume
const spots = [0, 1].map(() => { const s = reg(new THREE.Group()); const r = tor(0.14, 0.025, 0xe76f51, 20); s.add(r); return s; });
// playera con manchas
const shirt = reg(new THREE.Group()); { const b = box(1.4, 1.4, 0.1, COL.BLANCO, 0.06); b.position.y = 1.0; const s1 = box(0.5, 0.4, 0.1, COL.BLANCO, 0.05); s1.position.set(-0.8, 1.5, 0); s1.rotation.z = 0.6; const s2 = s1.clone(); s2.position.x = 0.8; s2.rotation.z = -0.6; shirt.add(b, s1, s2); }
const stains = [-1, 1].map(k => { const s = reg(sph(0.17, 0xf2d06b, 14)); s.scale.set(1, 1.2, 0.2); s.position.set(k * 0.55, 1.35, 0.08); return s; });
const podium = reg(new THREE.Group()); [[-0.7, 0.5], [0, 0.8], [0.7, 0.35]].forEach(([x, h]) => { const b = box(0.62, h, 0.6, 0xf4a261, 0.04); b.position.set(x, h / 2, 0); podium.add(b); });

const trio = (lt, at = 0, y = [0, 0, 0]) => { [stick, spray, perf].forEach((o, i) => { o.position.set(-0.5 + i * 0.75, y[i], 0.2); popIn(o, lt, at + i * 0.3); }); };
const SCENES = {
  gancho(lt, d, cue) { const c = C(cue, 'caro', 2.5); if (lt < c) { trio(lt, 0.2); return cam(lt, d, V(0.25, 0.8, 0), 6.5, 0.6); }
    HB(lt, 0.1, 0.3, 0, { scared: 1 }); emit(gas, lt, { t0: c, origin: V(0.1, 1.2, 0.3), dir: V(0, 1, 0), speed: 0.5, spread: 1.2, life: 1.5, grow: true, seed: 2 }); return cam(lt, d, V(0, 1.1, 0), 7, 0.5); },
  sudor(lt, d, cue) { popIn(bigDrop, lt, 0.2); bigDrop.position.set(0.5, 0, 0); bigDrop.position.y = Math.sin(lt * 2) * 0.05; popIn(salt, lt, C(cue, 'sal', 3)); salt.position.set(0.5, 0.1, 1.0);
    HB(lt, -0.95, 0.5, 0.3, { point: 1 }); return cam(lt, d, V(0, 1.2, 0), 8, 0.5); },
  bacterias(lt, d, cue) { drops.forEach(o => show(o)); const c = C(cue, 'comen', 1.5); bacs.forEach((b, i) => { popIn(b, lt, 0.2 + i * 0.2); b.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.1; if (lt > c) b.userData.mouth.scale.y = 1 + 3 * Math.abs(Math.sin(lt * 10 + i)); });
    drops.forEach((o, i) => { if (lt > c + i * 0.3) o.scale.setScalar(Math.max(0.001, 0.6 - (lt - c - i * 0.3) * 0.5)); }); emit(gas, lt, { t0: c + 0.5, origin: V(0.2, 0.5, 0), dir: V(0, 1, 0), speed: 0.5, spread: 1.4, life: 1.6, grow: true, seed: 3 });
    return cam(lt, d, V(0.2, 0.6, 0), 6, 1.3); },
  axila(lt, d, cue) { popIn(skin, lt, 0.1); popIn(tagGl, lt, C(cue, 'glandulas', 1)); tagGl.position.set(0, -0.15, 0.9); bacs.slice(0, 3).forEach((b, i) => { b.position.set(-1.0 + i * 1.0, 1.13, 0.0); popIn(b, lt, C(cue, 't', 3) - 0.5 + i * 0.2); b.scale.multiplyScalar(0.8); });
    return cam(lt, d, V(0, 0.8, 0), 9, 0.9); },
  deso(lt, d, cue) { show(stick); stick.position.set(0.9, 0.2, 0.3); stick.rotation.z = 0.3; stick.position.x = 0.9 + Math.sin(lt * 4) * 0.1; const b = C(cue, 'bact', 1.5);
    bacs.forEach((o, i) => { show(o); o.position.set(-0.5 + i * 0.4, 0, -0.1 + (i % 2) * 0.3); if (lt > b) o.scale.setScalar(Math.max(0.001, 1 - (lt - b - i * 0.15) * 1.2)); });
    const m = C(cue, 'mojado', 3); drops.slice(0, 3).forEach((o, i) => { popIn(o, lt, m + i * 0.15); o.position.set(-0.6 + i * 0.5, 0, 0.6); }); return cam(lt, d, V(0.2, 0.7, 0), 6.5, 0.9); },
  anti(lt, d, cue) { show(skin); show(spray); spray.position.set(1.3, 1.2, 0.6); spray.rotation.z = 0.9; emit(mist, lt, { t0: 0.5, t1: 3, origin: V(0.9, 1.9, 0.6), dir: V(-1, -0.5, -0.2), speed: 1.4, spread: 0.6, life: 1, seed: 4 });
    const p = C(cue, 'poros', 2.5); plugs.forEach((o, i) => popIn(o, lt, p + i * 0.2)); return cam(lt, d, V(0, 1.0, 0), 8.5, 1.0); },
  tapon(lt, d, cue) { show(skin, plugs[1]); const m = C(cue, 'menos', 2); drops.slice(0, 2).forEach((o, i) => { show(o); o.scale.setScalar(0.35); o.position.set(-0.2 + i * 0.4, lerp(0.5, 1.13, prog(lt, 0.3 + i * 0.4, 1.0 + i * 0.4)), 0.81); });
    return cam(lt, d, V(0, 1.0, 0.3), 4.5, 0.5); },
  perfume(lt, d, cue) { show(perf); perf.position.set(0.5, 0, 0); perf.rotation.y = Math.sin(lt) * 0.3; emit(pretty, lt, { t0: 0.4, origin: V(0.5, 1.4, 0), dir: V(0, 1, 0), speed: 0.6, spread: 1.2, life: 2, seed: 5 });
    const n = C(cue, 'ni', 2.5); if (lt > n) { show(bacs[0], drops[0]); bacs[0].position.set(-0.3, 0, 0.8); drops[0].position.set(1.2, 0, 0.6); } HB(lt, -0.95, 0.3, 0.3, { talk: 1 }); return cam(lt, d, V(0.2, 1.1, 0), 7.5, 0.6); },
  error(lt, d, cue) { HB(lt, -0.4, 0.2, 0.3, { sad: lt > 2.5 }); emit(gas, lt, { t0: 0, origin: V(-0.4, 1.2, 0.3), dir: V(0, 1, 0), speed: 0.4, spread: 1, life: 1.4, grow: true, seed: 6 });
    const t = C(cue, 'tapar', 1); show(perf); perf.position.set(0.9, 0.3, 0.3); emit(pretty, lt, { t0: t, origin: V(0.7, 1.3, 0.3), dir: V(-1, 0.1, 0), speed: 1.2, spread: 0.4, life: 0.8, seed: 7 });
    popIn(brown, lt, C(cue, 't', 3) - 0.3); brown.position.set(-0.3, 2.2, 0.3); brown.rotation.y = lt; return cam(lt, d, V(0.1, 1.2, 0), 7.5, 0.5); },
  orden(lt, d, cue) { const a = C(cue, 'limpia', 0.8), b = C(cue, 'axila2', 2), c = C(cue, 't', 4) - 0.6;
    emit(soap, lt, { t0: a, origin: V(-0.8, 0.6, 0.2), dir: V(0, 1, 0), speed: 0.5, spread: 0.6, life: 1.6, seed: 8 }); popIn(steps[0], lt, a); steps[0].position.set(-0.8, 2.0, 0.3);
    popIn(stick, lt, b); stick.position.set(0, 0, 0.2); popIn(steps[1], lt, b); steps[1].position.set(0.05, 2.0, 0.3); popIn(perf, lt, c); perf.position.set(0.85, 0, 0.2); popIn(steps[2], lt, c); steps[2].position.set(0.85, 2.0, 0.3);
    return cam(lt, d, V(0, 1.0, 0), 7, 0.5); },
  donde(lt, d, cue) { HB(lt, 0, 0.5, 0, { point: lt > 1 ? -1 : 0 }); const c = C(cue, 'cuello', 1.2); spots.forEach((s, i) => { popIn(s, lt, c + i * 0.6); s.position.set(i ? 0.25 : 0, i ? 0.95 : 1.47, 0.85); s.scale.setScalar(1 + Math.sin(lt * 6) * 0.1); });
    return cam(lt, d, V(0, 1.0, 0), 5.5, 0.3); },
  ropa(lt, d, cue) { popIn(shirt, lt, 0.2); shirt.position.set(0.4, 0, 0); const m = C(cue, 'manchas', 2.5); stains.forEach((s, i) => { if (lt > m + i * 0.2) { show(s); s.position.x = 0.4 + (i ? 0.55 : -0.55); s.scale.set(easeOut(prog(lt, m + i * 0.2, m + i * 0.2 + 0.5)) + 0.001, 1.2, 0.2); } });
    HB(lt, -0.95, 0.6, 0.4, { scared: lt > m }); return cam(lt, d, V(0.1, 1.1, 0), 7.5, 0.4); },
  final(lt, d, cue) { show(podium); podium.position.set(0.3, 0, 0); [stick, spray, perf].forEach((o, i) => { o.position.set(0.3 - 0.7 + i * 0.7, [0.5, 0.8, 0.35][i], 0); popIn(o, lt, 0.2 + i * 0.3); o.scale.multiplyScalar(0.8); });
    HB(lt, -0.95, 0.9, 0.4, { cheer: lt > 1.5 }); bot.scale.setScalar(0.7); return cam(lt, d, V(0.1, 1.1, 0), 7.5, 0.5); },
};
