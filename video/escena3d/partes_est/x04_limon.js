
// ================================================================== Limón + sol (escultura)
ambiente({ cielo: 0xbfe6f0, piso: 0xf0d9a8, colinas: [0xe8cf98, 0xdcc28a, 0xf0dba8, 0xd4b87e, 0xe4ca92], rim: 0xfff4d0 });
const bot = reg(makeChar({ color: 0x47b39a }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xffb347, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 0.9);
const manchasP = Array.from({ length: 4 }, (_, i) => accesorio(pil, sph(0.08 + (i % 2) * 0.03, 0x8a5a32, 12), 'chest', [-0.18, 0.12, 0.25, -0.05][i], [0.1, -0.05, 0.2, -0.22][i], 0.4));
manchasP.forEach(m => m.scale.z = 0.35);
const manchasB = Array.from({ length: 4 }, (_, i) => accesorio(bot, sph(0.07, 0x8a5a32, 12), 'cuello', [-0.12, 0.08, 0.0, 0.16][i], [0.0, -0.12, -0.3, -0.42][i], 0.3));
// sol
const sol = reg(grp(sph(0.7, 0xffd23a, 40), ...Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.28; const r = mesh(new THREE.ConeGeometry(0.16, 0.45, 12), 0xffb21a); r.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0); r.rotation.z = a - Math.PI / 2; return r; })));
const solRay = makeEmitter(40, 0xffe27a, 0.05);
// limones
function makeLime(c = 0x7cc44a, s = 1) { const l = sph(0.32 * s, c, 32); l.scale.set(1, 0.86, 0.86); return l; }
function halfLime(s = 1) { const g = new THREE.Group(); const c = mesh(new THREE.SphereGeometry(0.32 * s, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), 0x6cb43a); c.rotation.x = Math.PI;
  const cara = cyl(0.31 * s, 0.31 * s, 0.03, 0xd6f08a, 32); const gaj = Array.from({ length: 8 }, (_, i) => { const b = box(0.24 * s, 0.035, 0.02, 0xf4ffd0, 0.01); b.rotation.y = i / 8 * Math.PI; b.position.y = 0.02; return b; }); g.add(c, cara, ...gaj); return g; }
const limones = Array.from({ length: 4 }, (_, i) => reg(makeLime(i % 2 ? 0x7cc44a : 0x6db63e)));
const mitad = reg(halfLime(1.2)); const jugo = makeEmitter(30, 0xd6f08a, 0.045);
const palmera = reg(grp((() => { const t = tube([[0, 0, 0], [0.15, 1.2, 0], [0.35, 2.4, 0]], 0.12, 0xb07a4a); return t; })(), ...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 6.28; const h = sph(0.6, 0x4fae4f, 16); h.scale.set(1.3, 0.12, 0.4); h.position.set(0.35 + Math.cos(a) * 0.55, 2.35, Math.sin(a) * 0.55); h.rotation.y = -a; h.rotation.z = -0.3; return h; })));
// piel (parche) con etapas
const piel = reg(box(1.8, 0.2, 1.2, 0xf2c4a4, 0.12));
const rojo = reg(sph(0.5, 0xe0503a, 24)); rojo.scale.set(1.2, 0.08, 0.8);
const ampollas = Array.from({ length: 5 }, (_, i) => reg(sph(0.1, 0xfff4e0, 14)));
const cafes = Array.from({ length: 5 }, (_, i) => reg(sph(0.16, 0x8a5a32, 14)));
const calendario = reg(grp(box(0.9, 1.0, 0.08, 0xfff8ec, 0.04), (() => { const t = box(0.9, 0.25, 0.09, 0xe0342a, 0.04); t.position.y = 0.38; return t; })(), ...Array.from({ length: 9 }, (_, i) => { const c = box(0.16, 0.12, 0.02, 0xd8c8b8, 0.01); c.position.set(-0.25 + (i % 3) * 0.25, 0.08 - Math.floor(i / 3) * 0.2, 0.05); return c; })));
const eqP = reg(bubble('PLANTA', 1.0, '#e6f6d0')), eqL = reg(bubble('LUZ', 0.75, '#fff0b0')), eqS = reg(bubble('PIEL', 0.8, '#ffe0d0'));
const mas1 = reg(bigText('+', 0.4, '#241a14')), mas2 = reg(bigText('+', 0.4, '#241a14'));
const furo = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.42, 0.25, 0, 0x333333, 0.2], [0.84, 0, 0, 0x333333, 0.2], [0.84, -0.48, 0, 0x333333, 0.2], [0.42, -0.72, 0, 0x333333, 0.2], [0, -0.48, 0, 0x333333, 0.2], [-0.42, 0.28, 0, 0xe0342a, 0.2], [-0.8, 0, 0, 0x333333, 0.2], [-0.8, -0.48, 0, 0x333333, 0.2], [1.25, 0.28, 0, 0xe0342a, 0.2], [1.6, 0.0, 0, 0x333333, 0.2], [1.6, -0.48, 0, 0x333333, 0.2]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [6, 7], [7, 8], [8, 5], [2, 9], [9, 10], [10, 11], [11, 3]]));
const chispa = makeEmitter(30, 0xffd23a, 0.05);
const tacheA = reg(makeX(0xe0342a, 0.7)); const tagA = reg(bubble('ALERGIA', 1.1));
// otras plantas
const lima = reg(makeLime(0x4f9a2a, 1.1)); const apio = reg(grp(...Array.from({ length: 5 }, (_, i) => { const t = cyl(0.07, 0.09, 1.3, 0x9ad06a, 10); t.position.set((i - 2) * 0.1, 0.65, (i % 2) * 0.08); t.rotation.z = (i - 2) * 0.06; return t; }), ...Array.from({ length: 5 }, (_, i) => { const h = sph(0.16, 0x5cb84a, 12); h.position.set((i - 2) * 0.14, 1.35, 0); return h; })));
const perejil = reg(makeTuft(0x3f9a3a, 9, 0.7, 5));
function makeBerga(s = 1) { const g = new THREE.Group(); const b = sph(0.42 * s, 0xd8d84a, 36); b.scale.set(1, 0.95, 1); const p = sph(0.12 * s, 0xd8d84a, 14); p.position.y = 0.4 * s; const h = sph(0.12 * s, 0x4fae4f, 10); h.scale.set(1.6, 0.3, 0.8); h.position.set(0.08 * s, 0.5 * s, 0); g.add(b, p, h); return g; }
const berga = reg(makeBerga(1.2)); const bergas = Array.from({ length: 5 }, () => reg(makeBerga(0.8)));
const arbol = reg(makeTree(1.4, 1.0, 0x4fae4f, COL.MADERA));
const frascos = [0xd8d84a, 0x9fd3f0, 0xf28cb8, 0xb48cff, 0xffb347].map((c, i) => reg(makeVial(c, 0.9 + (i % 2) * 0.25, COL.ORO, '')));
const coctel = reg(grp(lathe([[0.001, 0], [0.3, 0], [0.3, 0.04], [0.05, 0.08], [0.05, 0.55], [0.55, 1.05], [0.52, 1.08], [0.02, 0.62]], glassMat(0xeaffd8, 0.35)), (() => { const l = lathe([[0.001, 0.62], [0.48, 1.0], [0.001, 1.0]], toon(0xd6f08a)); return l; })(), (() => { const w = halfLime(0.7); w.rotation.z = Math.PI / 2; w.position.set(0.55, 1.05, 0); return w; })()));
// berloque
const pulsera = reg(grp(...Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.28; const l = tor(0.09, 0.025, COL.ORO, 12); l.position.set(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0); l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.rotation.z = a; return l; })));
const dijes = [0, 1, 2].map(i => reg(grp((() => { const g = sph(0.16, [0xe0342a, 0x47b39a, 0xffd23a][i], 18); g.scale.set(0.8, 1.2, 0.5); return g; })())));
// hoy / reglas
const embudo = reg(grp(lathe([[0.08, 0], [0.08, 0.4], [0.65, 1.1], [0.68, 1.12]], glassMat(0xeaf6ff, 0.32)), (() => { const f = mesh(new THREE.ConeGeometry(0.55, 0.6, 32, 1, true), 0xfff8ec); f.rotation.x = Math.PI; f.position.y = 0.85; return f; })()));
const gotasB = makeEmitter(24, 0xe8e86a, 0.06); const vaso = reg(makeBeaker(0.45, 0.9));
const tabla = reg(grp(box(1.3, 1.7, 0.08, COL.MADERA, 0.05), (() => { const p = box(1.1, 1.4, 0.02, 0xfff8ec, 0.01); p.position.set(0, -0.05, 0.05); return p; })(), ...[0, 1, 2, 3].map(i => { const l = box(0.75, 0.06, 0.02, 0x9a8a7a, 0.01); l.position.set(0.08, 0.35 - i * 0.28, 0.07); return l; }),
  ...[0, 1, 2, 3].map(i => { const c = box(0.12, 0.12, 0.02, 0x4fae4f, 0.01); c.position.set(-0.4, 0.35 - i * 0.28, 0.07); return c; }), (() => { const c = box(0.5, 0.14, 0.1, COL.ACERO, 0.03); c.position.y = 0.85; return c; })()));
const gauge = reg(makeGauge('LÍMITE', 0x47b39a));
// final
const cubeta = reg(grp(lathe([[0.001, 0], [0.55, 0], [0.62, 0.6], [0.66, 0.62], [0.6, 0.62], [0.52, 0.04], [0.001, 0.04]], 0x9fd3f0), (() => { const w = cyl(0.58, 0.58, 0.04, 0x7fc6ec, 32); w.position.y = 0.5; return w; })()));
const burbujas = makeEmitter(26, 0xffffff, 0.07);
const sombrilla = reg(grp(cyl(0.04, 0.04, 2.4, COL.BLANCO, 8), (() => { const c = mesh(new THREE.ConeGeometry(1.3, 0.5, 12), 0xe0503a); c.position.y = 1.3; return c; })()));

const pulso = (o, lt, k = 0) => o.rotation.z = lt * 0.4 + k;
const SCENES = {
  gancho(lt, d, cue) { show(palmera, sombrilla); palmera.position.set(-2.2, 0, -1.6); sombrilla.position.set(1.9, 0, -1.2); show(sol); sol.position.set(1.2, 3.4, -2); pulso(sol, lt); sol.scale.setScalar(0.7);
    HP(lt, 0, 0.4, 0, { hold: lt < C(cue, 't', 2), scared: lt > C(cue, 't', 2) + 0.3 }); show(mitad); mitad.position.set(0.55, 1.05, 0.7); mitad.rotation.set(1.2, 0, 0.3);
    emit(jugo, lt, { t1: C(cue, 't', 2), origin: V(0.55, 0.95, 0.75), dir: V(0, -1, 0.2), speed: 0.9, spread: 0.3, life: 0.6, grav: 2, seed: 2 });
    return cam(lt, d, V(0, 1.4, 0), 7.4, 0.6, -0.15, 0.12); },
  manchas(lt, d, cue) { show(piel); piel.position.set(0, 0.6, 0.2); const r = C(cue, 'rojo', 0.6), a = C(cue, 'ampollas', 1.8), t = C(cue, 't', 3);
    if (lt > r && lt < t + 0.5) { show(rojo); rojo.position.set(0, 0.71, 0.2); rojo.scale.setScalar(easeOut(prog(lt, r, r + 0.5))); rojo.scale.y = 0.08; }
    ampollas.forEach((b, i) => { if (lt > a + i * 0.1 && lt < t) { show(b); b.position.set(-0.35 + i * 0.18, 0.74, 0.1 + (i % 2) * 0.2); b.scale.setScalar(spring(prog(lt, a + i * 0.1, a + i * 0.1 + 0.3))); b.scale.y *= 0.6; } });
    cafes.forEach((b, i) => { if (lt > t + i * 0.1) { show(b); b.position.set(-0.45 + i * 0.22, 0.71, 0.05 + (i % 2) * 0.3); b.scale.set(1, 0.12, 0.8).multiplyScalar(spring(prog(lt, t + i * 0.1, t + i * 0.1 + 0.3))); } });
    popIn(calendario, lt, t + 0.6); calendario.position.set(1.2, 1.7, -0.3); calendario.rotation.y = -0.3;
    return cam(lt, d, V(0.1, 1.0, 0.2), 5.6, 2.2, -0.1, 0.1); },
  nombre(lt, d, cue) { const l = C(cue, 't', 1.2) + 0.4; [eqP, mas1, eqL, mas2, eqS].forEach((o, i) => { popIn(o, lt, l - 0.6 + i * 0.25); o.position.set(0, 2.5 - i * 0.42, 0.6); });
    HB(lt, -1.5, 0.2, 0.4, { talk: 1, point: lt > l ? 1 : 0 }); show(mitad); mitad.position.set(1.4, 0.3, 0.5); mitad.rotation.set(0.6, lt * 0.4, 0);
    return cam(lt, d, V(0, 1.4, 0.3), 7.4, 0.6, -0.08, 0.08); },
  culpa(lt, d, cue) { const t = C(cue, 't', 2.5), s = C(cue, 'sol', 3.5); popIn(furo, lt, t - 0.5); furo.position.set(-0.3, 1.5, 0.4); furo.rotation.y = lt * 0.4;
    shake(furo, lt > s ? lt : 0, 0.04); show(sol); sol.position.set(1.4, 3.0, -0.8); sol.scale.setScalar(0.55); pulso(sol, lt);
    emit(chispa, lt, { t0: s, origin: V(1.3, 2.8, -0.6), dir: V(-1.4, -1, 0.8), speed: 1.6, spread: 0.2, life: 1.0, seed: 3 });
    HP(lt, -1.5, 1.2, 0.5, { scared: lt > s + 0.3 }); pil.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.6, 0.2), 7.6, 0.6, -0.1, 0.1); },
  alergia(lt, d, cue) { popIn(tagA, lt, 0.3); tagA.position.set(0, 2.5, 0.2); popIn(tacheA, lt, C(cue, 't', 0.8)); tacheA.position.set(0, 2.5, 0.5);
    const c = C(cue, 'cualquiera', 2); [bot, pil].forEach((ch, i) => { ch.visible = true; }); HB(lt, -0.9, 0.3, 0.3, { cheer: lt > c }); HP(lt, 0.9, 0.3, -0.3, { cheer: lt > c + 0.2 });
    show(sol); sol.position.set(0, 3.6, -1.5); sol.scale.setScalar(0.5); pulso(sol, lt);
    return cam(lt, d, V(0, 1.4, 0), 7.6, 0.8, -0.1, 0.1); },
  otras(lt, d, cue) { popIn(lima, lt, 0.2); lima.position.set(-1.2, 0.35, 0.6); popIn(apio, lt, C(cue, 'apio', 1)); apio.position.set(-0.45, 0, 0.2);
    popIn(perejil, lt, C(cue, 't', 2)); perejil.position.set(0.4, 0, 0.3); popIn(berga, lt, C(cue, 'berga', 3)); berga.position.set(1.2, 0.5, 0.6); wobble(berga, lt, C(cue, 'berga', 3) + 0.4);
    return cam(lt, d, V(0, 0.8, 0.3), 7.6, 1.0, -0.12, 0.12); },
  margarita(lt, d, cue) { show(palmera); palmera.position.set(1.9, 0, -1.4); popIn(coctel, lt, C(cue, 't', 1) - 0.3); coctel.position.set(0.2, 0, 0.5); coctel.rotation.y = lt * 0.3;
    show(sol); sol.position.set(-1.3, 3.2, -1.5); sol.scale.setScalar(0.55); pulso(sol, lt);
    HB(lt, -1.3, 0.6, 0.4, { cheer: lt < C(cue, 'coctel', 3), shrug: lt > C(cue, 'coctel', 3) });
    return cam(lt, d, V(0, 1.2, 0.3), 7.4, 0.9, -0.1, 0.1); },
  bergamota(lt, d, cue) { show(arbol); arbol.position.set(-1.0, 0, -0.9); bergas.forEach((b, i) => { show(b); b.position.set(-1.0 + Math.cos(i * 1.3) * 0.8, 2.0 + Math.sin(i * 2.1) * 0.35, 0.05 + Math.abs(Math.sin(i * 1.3)) * 0.3); });
    const p = C(cue, 'perfumes', 2.5); frascos.forEach((f, i) => { popIn(f, lt, p + i * 0.12); f.position.set(0.0 + i * 0.5, 0, 0.8 - (i % 2) * 0.3); });
    HP(lt, 1.45, -0.2, -0.5, { point: -1 }); pil.scale.setScalar(0.7);
    return cam(lt, d, V(0.2, 1.2, 0.2), 8, 0.9, -0.1, 0.1); },
  cuello(lt, d, cue) { const s = C(cue, 'sol', 2), t = C(cue, 't', 4); show(sol); sol.position.set(1.3, 3.3, -0.8); sol.scale.setScalar(0.5); pulso(sol, lt);
    HB(lt, -0.2, 0.3, 0.2, { scared: lt > t + 0.4, look: [0.4, 0.5] }); manchasB.forEach((m, i) => { m.visible = lt > t + i * 0.18; if (m.visible) m.scale.setScalar(spring(prog(lt, t + i * 0.18, t + i * 0.18 + 0.3))); });
    emit(chispa, lt, { t0: s, origin: V(1.2, 3.0, -0.6), dir: V(-1.2, -1.2, 0.8), speed: 1.4, spread: 0.2, life: 1.0, seed: 4 });
    return cam(lt, d, V(-0.1, 1.5, 0.2), 6.2, 0.4, -0.12, 0.1, 40, 0.18); },
  berloque(lt, d, cue) { show(pulsera); pulsera.position.set(0, 2.0, 0); pulsera.rotation.set(0.35, Math.sin(lt * 0.8) * 0.4, 0); const dj = C(cue, 'dije', 2.5);
    dijes.forEach((g, i) => { popIn(g, lt, dj + i * 0.15); const a = -Math.PI / 2 + (i - 1) * 0.5; g.position.set(Math.cos(a) * 0.75 + Math.sin(lt * 2 + i) * 0.03, 2.0 + Math.sin(a) * 0.75 - 0.25, 0.2); });
    HB(lt, -1.4, 0.8, 0.5, { talk: 1 }); bot.scale.setScalar(0.62); manchasB.forEach(m => m.visible = true);
    return cam(lt, d, V(-0.2, 1.6, 0.2), 6.8, 0.4, -0.1, 0.1); },
  hoy(lt, d, cue) { show(embudo, vaso); embudo.position.set(0, 1.2, 0.2); vaso.position.set(0, 0, 0.2); popIn(berga, lt, 0.2); berga.position.set(-1.4, 0.5, 0.4);
    emit(gotasB, lt, { t0: C(cue, 't', 1.5), origin: V(0, 1.25, 0.2), dir: V(0, -1, 0), speed: 0.9, spread: 0.1, life: 0.7, seed: 5 });
    const q = C(cue, 'quita', 3); if (lt > q) { show(furo); furo.scale.setScalar(0.5); const k = easeOut(prog(lt, q, q + 1.2)); furo.position.set(lerp(0, 1.3, k), 2.3 + k * 0.2, 0.2); furo.rotation.y = lt; popIn(tacheA, lt, q + 1.0); tacheA.position.set(1.3, 2.5, 0.5); }
    HP(lt, 1.6, 0.8, -0.5, { cheer: lt > q + 1.2 }); pil.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 7.6, 0.6, -0.1, 0.1); },
  reglas(lt, d, cue) { popIn(tabla, lt, C(cue, 't', 0.5)); tabla.position.set(-0.6, 1.4, 0.2); tabla.rotation.y = 0.2;
    popIn(gauge, lt, C(cue, 'limite', 2.5)); gauge.position.set(1.0, 1.4, 0.4); if (gauge.userData.set) gauge.userData.set(0.25 * easeOut(prog(lt, C(cue, 'limite', 2.5), C(cue, 'limite', 2.5) + 1)));
    HB(lt, 0.2, 1.4, 0, { talk: 1 }); bot.scale.setScalar(0.55);
    return cam(lt, d, V(0.1, 1.4, 0.3), 6.8, 0.5, -0.1, 0.1); },
  final(lt, d, cue) { show(cubeta); cubeta.position.set(0, 0, 0.5); emit(burbujas, lt, { origin: V(0, 0.55, 0.5), dir: V(0, 1, 0), speed: 0.5, spread: 1.0, life: 1.5, seed: 6, box: V(0.8, 0, 0.6) });
    HB(lt, -1.0, 0.4, 0.5, { hold: lt < C(cue, 't', 3), wave: lt > C(cue, 't', 3) + 0.5 }); HP(lt, 1.1, 0.4, -0.5, { talk: lt < C(cue, 't', 3), cheer: lt > C(cue, 't', 3) + 0.5 });
    show(sombrilla); sombrilla.position.set(0.2, 0, -1.4); show(sol); sol.position.set(-1.4, 3.6, -2); sol.scale.setScalar(0.45); pulso(sol, lt);
    return cam(lt, d, V(0, 1.3, 0.2), 7.6, 0.9, 0.12, -0.1); },
};
