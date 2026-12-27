
// ================================================================== Flores blancas y el nardo (escultura)
ambiente({ cielo: 0x3a4070, piso: 0xb8b0c8, colinas: [0x5a5a86, 0x4e4e7a, 0x66668e, 0x484872, 0x5c5c88], rim: 0xdfe6ff });
scene.fog.near = 18; scene.fog.far = 46;
const stars = makeStars(140, 9);
const bot = reg(makeChar({ color: 0xb48cff }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0x47b39a, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 3.1);
function makeNardo(s = 1, n = 9) { const g = new THREE.Group(); g.add(tube([[0, 0, 0], [0.04 * s, 0.8 * s, 0], [0, 1.6 * s, 0], [0.03 * s, 2.0 * s, 0]], 0.035 * s, 0x5a9a4a));
  for (let i = 0; i < 3; i++) { const h = sph(0.35 * s, 0x5a9a4a, 12); h.scale.set(0.15, 1.4, 0.4); h.position.set(Math.cos(i * 2.1) * 0.12 * s, 0.35 * s, Math.sin(i * 2.1) * 0.12 * s); h.rotation.set(Math.sin(i * 2.1) * 0.4, 0, -Math.cos(i * 2.1) * 0.4); g.add(h); }
  for (let i = 0; i < n; i++) { const y = (1.15 + i * 0.1) * s, a = i * 2.4; const f = new THREE.Group(); const t = cyl(0.03 * s, 0.06 * s, 0.22 * s, 0xf6f2ea, 8); t.position.y = 0.11 * s; f.add(t);
    for (let k = 0; k < 6; k++) { const p = sph(0.06 * s, 0xffffff, 8); p.scale.set(1, 0.35, 0.6); const b = k / 6 * 6.28; p.position.set(Math.cos(b) * 0.06 * s, 0.24 * s, Math.sin(b) * 0.06 * s); f.add(p); }
    f.position.set(Math.cos(a) * 0.05 * s, y, Math.sin(a) * 0.05 * s); f.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); g.add(f); }
  return g; }
const nardos = Array.from({ length: 7 }, (_, i) => reg(makeNardo(1, 8 + (i % 3))));
const blancas = [reg(makeRose(0xffffff, 1.15)), reg(makeRose(0xfff8ec, 1.3)), reg(makeRose(0xfff2e0, 1.0))];
const luna = reg(grp(sph(0.6, 0xf6f0d8, 36), ...[[0.2, 0.15, 0.12], [-0.22, -0.1, 0.09], [0.05, -0.3, 0.07]].map(([x, y, r]) => { const c = sph(r, 0xd8d0b8, 12); c.position.set(x, y, 0.52); c.scale.z = 0.4; return c; })));
const lunaAt = (x, y, z, s) => { show(luna); luna.position.set(x, y, z); luna.scale.setScalar(s); };
const aroma = makeEmitter(50, 0xf2f0ff, 0.06);
function makePolilla(s = 1) { const g = new THREE.Group(); const b = sph(0.12 * s, 0xc8b8a0, 14); b.scale.set(1, 1, 2.2); const ojos = [-1, 1].map(k => { const o = sph(0.04 * s, 0x241a14, 8); o.position.set(k * 0.06 * s, 0.03 * s, 0.24 * s); return o; });
  const ant = [-1, 1].map(k => tube([[k * 0.04 * s, 0.05 * s, 0.25 * s], [k * 0.15 * s, 0.2 * s, 0.38 * s]], 0.01 * s, 0x8a7a6a));
  const alas = [-1, 1].map(k => { const w = new THREE.Group(); const a = sph(0.28 * s, 0xe6dccc, 16); a.scale.set(1, 0.06, 0.7); a.position.x = k * 0.28 * s; const m = sph(0.07 * s, 0x9a8a7a, 8); m.scale.y = 0.1; m.position.set(k * 0.3 * s, 0.02 * s, 0); w.add(a, m); return w; });
  g.add(b, ...ojos, ...ant, ...alas); g.userData.alas = alas; keep(...alas); return g; }
const polillas = Array.from({ length: 4 }, () => reg(makePolilla(1)));
const revolotea = (m, lt, x, y, z, k = 0) => { show(m); m.position.set(x + Math.sin(lt * 1.7 + k) * 0.3, y + Math.sin(lt * 2.3 + k * 2) * 0.2, z); m.rotation.y = Math.sin(lt * 0.9 + k) * 0.8; m.userData.alas.forEach((w, j) => w.rotation.z = (j ? -1 : 1) * Math.sin(lt * 16 + k) * 0.6); };
function makeColibri(s = 1) { const g = new THREE.Group(); const b = sph(0.16 * s, 0x2faa7a, 16); b.scale.set(1.6, 1, 1); const c = sph(0.1 * s, 0x2faa7a, 14); c.position.set(0.2 * s, 0.08 * s, 0); const gar = sph(0.07 * s, 0xe0342a, 10); gar.position.set(0.14 * s, -0.02 * s, 0);
  const pico = cyl(0.012 * s, 0.012 * s, 0.32 * s, 0x241a14, 6); pico.rotation.z = Math.PI / 2; pico.position.set(0.44 * s, 0.07 * s, 0); const o = sph(0.03 * s, 0x241a14, 8); o.position.set(0.26 * s, 0.12 * s, 0.07 * s);
  const alas = [-1, 1].map(k => { const a = sph(0.2 * s, glassMat(0xd8f0e8, 0.6), 12); a.scale.set(0.5, 0.06, 1.3); a.position.set(0, 0.12 * s, k * 0.2 * s); return a; }); const cola = mesh(new THREE.ConeGeometry(0.08 * s, 0.25 * s, 8), 0x1f7a5a); cola.rotation.z = Math.PI / 2; cola.position.x = -0.3 * s;
  g.add(b, c, gar, pico, o, ...alas, cola); g.userData.alas = alas; keep(...alas); return g; }
const colibri = reg(makeColibri(1.2));
const rojas = [reg(makeRose(0xe0342a, 1.2)), reg(makeRose(0xd8283a, 0.95))];
const ojo = reg(grp((() => { const e = sph(0.35, 0xffffff, 24); e.scale.set(1.4, 1, 0.4); return e; })(), (() => { const p = sph(0.16, 0x241a14, 16); p.position.z = 0.12; p.scale.z = 0.4; return p; })()));
const tienda = reg(grp(box(1.3, 0.45, 0.06, 0xfff8ec, 0.04), (() => { const l = label('ABIERTO', 1.1, { color: '#2a7a5a' }); l.position.z = 0.04; return l; })(), ...[-1, 1].map(k => { const c = cyl(0.01, 0.01, 0.5, COL.ACERO, 4); c.position.set(k * 0.5, 0.45, 0); c.rotation.z = k * -0.5; return c; })));
// México
const piramide = reg(grp(...[0, 1, 2, 3].map(i => { const b = box(2.4 - i * 0.5, 0.42, 2.0 - i * 0.42, 0xc8a87a, 0.04); b.position.y = 0.21 + i * 0.42; return b; }), (() => { const t = box(0.7, 0.5, 0.6, 0xb0885a, 0.04); t.position.y = 1.93; return t; })(), (() => { const e = box(0.4, 1.7, 0.06, 0xb0885a, 0.02); e.position.set(0, 0.85, 1.0); e.rotation.x = -0.45; return e; })()));
const tagOmi = reg(bubble('OMIXÓCHITL', 1.6, '#f2e2c0'));
const hueso = reg(grp(cyl(0.08, 0.08, 0.9, 0xf6f0e0, 12), ...[-1, 1].flatMap(k => [-1, 1].map(j => { const b = sph(0.11, 0xf6f0e0, 12); b.position.set(j * 0.08, k * 0.45, 0); return b; }))));
hueso.rotation.z = Math.PI / 2;
const igual = reg(bigText('=', 0.5, '#fff8ec'));
const galeon = reg(grp((() => { const h = sph(1, 0x6a4a2a, 24); h.scale.set(1.2, 0.4, 0.45); return h; })(), (() => { const d = box(2.0, 0.08, 0.7, 0x8a6a4a, 0.03); d.position.y = 0.0; return d; })(), ...[-0.5, 0.4].map(x => { const m = cyl(0.04, 0.05, 1.8, 0x5a3a1a, 8); m.position.set(x, 0.9, 0); return m; }),
  ...[-0.5, 0.4].map(x => { const v = box(0.04, 0.9, 1.0, 0xfff8ec, 0.02); v.position.set(x + 0.05, 1.05, 0); v.rotation.y = Math.PI / 2; v.scale.set(1, 1, 0.9); return v; })));
const mar = reg(cyl(4, 4, 0.06, 0x4a7ab0, 48)); mar.scale.z = 0.5;
const olas = makeEmitter(40, 0xdfeeff, 0.07);
const tagEu = reg(bubble('EUROPA', 1.1, '#f2e2c0'));
const regadera = reg(grp(cyl(0.3, 0.34, 0.5, 0x9aa6b2, 20), (() => { const p = cyl(0.04, 0.06, 0.7, 0x9aa6b2, 8); p.position.set(0.42, 0.15, 0); p.rotation.z = -1.0; return p; })(), (() => { const a = mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 20, Math.PI), 0x9aa6b2); a.position.set(-0.1, 0.3, 0); a.rotation.z = 0.3; return a; })()));
regadera.children.forEach(c => c.position.y += 0.25);
const agua = makeEmitter(30, 0x9fd3f0, 0.04);
const tache = reg(makeX(0xe0342a, 0.7)); const tagSil = reg(bubble('SILVESTRE', 1.3, '#e6f6d0'));
const monton = Array.from({ length: 30 }, (_, i) => reg(sph(0.12, 0xffffff, 10)));
const gotaE = reg(sph(0.12, 0xfff2c0, 16)); gotaE.scale.set(1, 1.3, 1); const frasquito = reg(makeVial(0xfff2c0, 0.6, COL.ORO, ''));
const monedas = Array.from({ length: 5 }, () => reg(grp((() => { const c = cyl(0.2, 0.2, 0.06, COL.ORO, 24); return c; })())));
const fraT = reg(makeVial(0xfff8ec, 1.3, COL.ORO, 'TUBEROSA'));
const cuarto = reg(grp(...(() => { const f = box(4.0, 3.0, 0.15, 0xe9dccb, 0.05); f.position.set(0, 1.5, -1.0); const l = box(0.15, 3.0, 2.4, 0xe9dccb, 0.05); l.position.set(-2.0, 1.5, 0.1); const r = l.clone(); r.position.x = 2.0; return [f, l, r]; })()));
const nubeT = reg(makePuff(0xf6f2ff, 12, 0.45, 5));
const tagIn = reg(bubble('INDIA', 0.9, '#ffe0b0')); const tagMx = reg(bubble('MÉXICO', 1.1, '#e6f6d0'));

const campo = (lt, x0 = 0, n = 7, s = 1) => nardos.slice(0, n).forEach((f, i) => { show(f); f.position.set(x0 - 1.8 + i * 0.6, 0, -0.6 + (i % 2) * 0.45); f.scale.setScalar(s); f.rotation.z = Math.sin(lt * 1.1 + i) * 0.05; });
const SCENES = {
  gancho(lt, d, cue) { show(stars); blancas.forEach((b, i) => { popIn(b, lt, 0.3 + i * 0.3); b.position.set(-1.0 + i * 1.0, 0, 0.3 - (i % 2) * 0.4); });
    HP(lt, -1.6, 1.0, 0.5, { look: [0.6, 0.2], point: lt > C(cue, 'azahar', 3) ? 1 : 0 }); pil.scale.setScalar(0.66); lunaAt(1.3, 3.6, -2.2, 0.55);
    return cam(lt, d, V(0, 1.1, 0.2), 7.4, 0.9, -0.12, 0.1); },
  noche(lt, d, cue) { show(stars); lunaAt(-1.0, 3.4, -1.6, 0.6); blancas.forEach((b, i) => { show(b); b.position.set(-1.0 + i * 1.0, 0, 0.3 - (i % 2) * 0.4); });
    emit(aroma, lt, { t0: C(cue, 't', 1.5), origin: V(0, 1.2, 0.1), dir: V(0, 1, 0.3), speed: 0.4, spread: 1.0, life: 2.4, seed: 2, box: V(2.0, 0.3, 0.6) });
    return cam(lt, d, V(0, 1.4, 0), 7.4, 0.6, -0.1, 0.1); },
  polillas(lt, d, cue) { show(stars); lunaAt(1.1, 3.5, -1.8, 0.55); polillas.forEach((m, i) => { if (lt < C(cue, 't', 0.8) + i * 0.25) { m.visible = false; return; } revolotea(m, lt, -1.0 + i * 0.65, 1.7 + (i % 2) * 0.6, 0.3, i); });
    show(blancas[0]); blancas[0].position.set(0, 0, -0.2);
    return cam(lt, d, V(0, 1.6, 0), 7.0, 0.4, -0.1, 0.1); },
  luna(lt, d, cue) { show(stars); lunaAt(0, 3.0, -1.2, 0.7); blancas.forEach((b, i) => { show(b); b.position.set(-0.9 + i * 0.9, 0, 0.3); });
    const l = C(cue, 'lejos', 3); emit(aroma, lt, { origin: V(0, 1.2, 0.3), dir: V(1, 0.3, 0.3), speed: 0.7, spread: 0.4, life: 2.6, seed: 3 });
    revolotea(polillas[0], lt, lerp(2.4, 0.5, easeOut(prog(lt, l - 1.5, l + 0.6))), 1.8, 0.5, 0);
    return cam(lt, d, V(0, 1.6, 0), 7.4, 0.5, -0.1, 0.1); },
  rojas(lt, d, cue) { show(stars); rojas.forEach((r, i) => { popIn(r, lt, 0.2 + i * 0.2); r.position.set(-0.4 + i * 0.9, 0, 0.2 - i * 0.4); });
    const c = C(cue, 'colibri', 2.5); if (lt > c - 0.6) { show(colibri); const k = easeOut(prog(lt, c - 0.6, c + 0.6)); colibri.position.set(lerp(-2.6, -1.0, k), 1.9 + Math.sin(lt * 4) * 0.05, 0.3); colibri.userData.alas.forEach((w, j) => w.rotation.x = Math.sin(lt * 80 + j * 3) * 0.7); }
    popIn(ojo, lt, c + 0.8); ojo.position.set(0.6, 2.7, 0.3); HB(lt, 1.6, 0.6, -0.4, { nose: lt < c, shrug: lt > c }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  anochecer(lt, d, cue) { show(stars); lunaAt(-1.2, lerp(2.2, 3.4, prog(lt, 0, d)), -1.8, 0.5); blancas.forEach((b, i) => { show(b); b.position.set(-0.9 + i * 0.9, 0, 0.0 - (i % 2) * 0.3); });
    popIn(tienda, lt, C(cue, 'tienda', 3)); tienda.position.set(0.1, 2.5, 0.2); emit(aroma, lt, { t0: C(cue, 'tienda', 3), origin: V(0, 1.2, 0.1), dir: V(0, 1, 0.3), speed: 0.4, spread: 1.0, life: 2.4, seed: 4, box: V(2.0, 0.3, 0.6) });
    HB(lt, 1.3, 1.0, -0.3, { nose: 1 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.7, -0.1, 0.1); },
  nardo(lt, d, cue) { show(stars); const n = C(cue, 't', 1.5); popIn(nardos[0], lt, n - 0.3); nardos[0].position.set(0, 0, 0.2); nardos[0].scale.setScalar(1.25); nardos[0].rotation.y = lt * 0.3;
    if (lt > n) emit(aroma, lt, { t0: n, origin: V(0, 2.2, 0.2), dir: V(0, 1, 0.2), speed: 0.4, spread: 1.0, life: 2.2, seed: 5 });
    HP(lt, -1.3, 0.8, 0.5, { cheer: lt > n }); pil.scale.setScalar(0.62); HB(lt, 1.3, 0.8, -0.5, { cheer: lt > n + 0.3 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  mexica(lt, d, cue) { show(stars); popIn(piramide, lt, 0.2); piramide.position.set(0, 0, -1.4); piramide.scale.setScalar(0.85); campo(lt, 0, 5, 0.8);
    const h = C(cue, 'hueso', 3); popIn(tagOmi, lt, C(cue, 't', 1.5) + 0.6); tagOmi.position.set(0, 2.25, 0.6); popIn(nardos[5], lt, h - 0.4); nardos[5].position.set(-0.8, 0.6, 0.9); nardos[5].scale.setScalar(0.5); nardos[5].rotation.z = 0;
    popIn(igual, lt, h - 0.2); igual.position.set(-0.1, 1.4, 0.9); popIn(hueso, lt, h); hueso.position.set(0.6, 1.4, 0.9); hueso.rotation.y = Math.sin(lt) * 0.3;
    return cam(lt, d, V(0, 1.4, 0.2), 7.6, 0.8, -0.1, 0.1); },
  viaje(lt, d, cue) { show(stars, mar); mar.position.set(0, 0.02, -0.4); const x = lerp(-2.0, 2.0, prog(lt, 0.2, d)); show(galeon); galeon.position.set(x, 0.3 + Math.sin(lt * 2) * 0.06, -0.2); galeon.rotation.z = Math.sin(lt * 1.6) * 0.05;
    emit(olas, lt, { origin: V(x - 1.0, 0.1, -0.2), dir: V(-1, 0.1, 0), speed: 0.4, spread: 1.0, life: 2, seed: 6, box: V(0.1, 0, 0.6) });
    popIn(tagEu, lt, C(cue, 't', 1.5)); tagEu.position.set(0.5, 2.5, -0.4); if (lt > C(cue, 'campos', 3)) { campo(lt, 0.4, 7, 0.55); nardos.forEach(f => f.position.z += 1.3); }
    return cam(lt, d, V(0, 1.2, 0.2), 8.0, 1.0, -0.1, 0.1); },
  silvestre(lt, d, cue) { show(stars); popIn(tagSil, lt, 0.3); tagSil.position.set(-0.7, 2.6, 0); popIn(tache, lt, C(cue, 't', 1.5)); tache.position.set(-0.7, 2.6, 0.3);
    campo(lt, 0.6, 4, 0.8); const c = C(cue, 'cultivamos', 2.8); HB(lt, 1.6, 0.9, -0.8, { hold: lt > c }); bot.scale.setScalar(0.6);
    if (lt > c) { show(regadera); regadera.position.set(1.2, 1.0, 0.9); regadera.rotation.z = 0.5; emit(agua, lt, { t0: c + 0.2, origin: V(0.75, 1.2, 0.9), dir: V(-0.5, -1, 0), speed: 1.0, spread: 0.2, life: 0.8, grav: 1.5, seed: 7 }); }
    return cam(lt, d, V(0, 1.3, 0.2), 7.6, 0.7, -0.1, 0.1); },
  caro(lt, d, cue) { const f = C(cue, 't', 1) + 0.3; monton.forEach((m, i) => { if (lt < f + i * 0.02) { m.visible = false; return; } show(m); const a = i * 2.4, r = 0.25 + (i % 5) * 0.15; m.position.set(-0.8 + Math.cos(a) * r, 0.1 + Math.floor(i / 10) * 0.18, Math.sin(a) * r * 0.6); m.scale.setScalar(spring(prog(lt, f + i * 0.02, f + i * 0.02 + 0.3))); });
    const g = f + 1.2; if (lt > g) { show(gotaE); gotaE.position.set(0.9, lerp(1.6, 0.75, easeIn(prog(lt, g, g + 0.8))), 0.3); } popIn(frasquito, lt, g - 0.4); frasquito.position.set(0.9, 0, 0.3);
    monedas.forEach((m, i) => { popIn(m, lt, C(cue, 'flores', 2.5) + i * 0.1); m.position.set(0.1 + (i % 2) * 0.1, 1.6 + i * 0.07, -0.2); });
    return cam(lt, d, V(0, 0.9, 0.2), 6.4, 0.9, -0.1, 0.1); },
  potente(lt, d, cue) { show(cuarto, fraT); fraT.position.set(-0.4, 0, 0.3); const t = C(cue, 't', 2); if (lt > t - 0.6) { show(nubeT); nubeT.position.set(-0.2, 2.3, -0.3); nubeT.scale.setScalar(0.3 + 1.0 * easeOut(prog(lt, t - 0.6, t + 1.6))); nubeT.rotation.y = lt * 0.3; }
    HP(lt, 1.1, 0.6, -0.3, { nose: lt < t, cheer: lt > t + 0.5 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.4, 0.3), 7.0, 0.6, -0.08, 0.08); },
  india(lt, d, cue) { show(stars); campo(lt, 0, 7, 0.8); nardos.forEach(f => f.position.z -= 0.3); popIn(tagIn, lt, C(cue, 't', 1.5)); tagIn.position.set(0, 2.6, 0); lunaAt(1.4, 3.6, -2, 0.45);
    HB(lt, -1.0, 1.0, 0.4, { look: [0.6, 0.3] }); bot.scale.setScalar(0.55);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.9, -0.1, 0.1); },
  final(lt, d, cue) { show(stars); show(fraT); fraT.position.set(0, 0, 0.4); nardos.slice(0, 2).forEach((f, i) => { show(f); f.position.set(i ? 0.9 : -0.9, 0, -0.4); });
    popIn(tagMx, lt, C(cue, 'mexico', 3)); tagMx.position.set(0, 2.3, 0.4); emit(aroma, lt, { origin: V(0, 1.4, 0.4), dir: V(0, 1, 0), speed: 0.4, spread: 1.0, life: 2.2, seed: 8 });
    HB(lt, -1.4, 0.8, 0.5, { cheer: lt > C(cue, 'mexico', 3) }); bot.scale.setScalar(0.6); HP(lt, 1.4, 0.8, -0.5, { wave: 1 }); pil.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.3, 0.2), 7.4, 0.8, 0.12, -0.12); },
};
