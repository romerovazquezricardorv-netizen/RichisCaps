
// ================================================================== Ropa secada al sol (escultura)
ambiente({ cielo: 0xd6ecf6, piso: 0xcfe0b0, colinas: [0xa8cc8a, 0x9cc080, 0xb4d498, 0x94b878, 0xa4c888], rim: 0xfff6dc });
const bot = reg(makeChar({ color: 0xe0503a }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0x5aa9e6, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 1.9);
const sol = reg(grp(sph(0.6, 0xffd23a, 36), ...Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.28; const r = mesh(new THREE.ConeGeometry(0.13, 0.4, 10), 0xffb21a); r.position.set(Math.cos(a) * 0.88, Math.sin(a) * 0.88, 0); r.rotation.z = a - Math.PI / 2; return r; })));
const solAt = (x, y, z, s, lt) => { show(sol); sol.position.set(x, y, z); sol.scale.setScalar(s); sol.rotation.z = lt * 0.3; };
function makeTendedero(w = 3.4) { const g = new THREE.Group(); [-1, 1].forEach(k => { const p = cyl(0.05, 0.06, 2.3, COL.MADERA, 10); p.position.set(k * w / 2, 1.15, 0); g.add(p); const t = box(0.4, 0.06, 0.06, COL.MADERA, 0.02); t.position.set(k * w / 2, 2.25, 0); g.add(t); });
  const l = cyl(0.012, 0.012, w, 0xf2f2f2, 6); l.rotation.z = Math.PI / 2; l.position.y = 2.2; g.add(l); return g; }
function makeToalla(c, w = 0.7, h = 0.95) { const g = new THREE.Group(); const t = box(w, h, 0.05, c, 0.03); t.position.y = -h / 2; const b = box(w, 0.08, 0.06, 0xffffff, 0.02); b.position.y = -h + 0.12; const p = box(0.06, 0.14, 0.08, COL.MADERA, 0.02); p.position.y = 0.02; g.add(t, b, p); return g; }
const tend = reg(makeTendedero());
const toallas = [0xf28cb8, 0x9fd3f0, 0xffd23a, 0x9ad08a].map(c => reg(makeToalla(c)));
const colgar = (lt, x0 = 0) => { show(tend); tend.position.set(x0, 0, -0.3); toallas.forEach((t, i) => { show(t); t.position.set(x0 - 1.2 + i * 0.8, 2.2, -0.3); t.rotation.x = Math.sin(lt * 1.6 + i) * 0.08; }); };
const olorSol = makeEmitter(40, 0xfff4b0, 0.06);
// tres lugares
const casa = reg(grp(box(1.6, 1.3, 1.2, 0xf2e2c8, 0.06), (() => { const t = mesh(new THREE.ConeGeometry(1.25, 0.7, 4), 0xc8643a); t.rotation.y = Math.PI / 4; t.position.y = 1.0; return t; })(), (() => { const v = box(0.45, 0.4, 0.05, 0x9fd3f0, 0.02); v.position.set(0, 0.1, 0.61); return v; })()));
casa.children.forEach(c => c.position.y += 0.65);
const arbol = reg(makeTree(1.4, 1.1, 0x5aa84a, COL.MADERA));
const tPeq = [0xf28cb8, 0x9fd3f0, 0xffd23a].map(c => reg(makeToalla(c, 0.45, 0.6)));
const tagAd = reg(bubble('ADENTRO', 1.05)), tagSo = reg(bubble('SOMBRA', 1.0)), tagSl = reg(bubble('SOL', 0.7, '#fff0b0'));
const tache = [0, 1].map(() => reg(makeX(0xe0342a, 0.45))); const ok = reg(makeCheck(0x4fae4f, 0.6));
// moléculas
const aldeh = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.45, 0.25, 0, 0x333333, 0.2], [0.9, 0, 0, 0x333333, 0.2], [1.35, 0.25, 0, 0x333333, 0.2], [1.8, 0, 0, 0x333333, 0.2], [2.25, 0.25, 0, 0x333333, 0.2], [2.25, 0.75, 0, 0xe0342a, 0.22]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]));
aldeh.children.forEach(c => c.position.x -= 1.1);
const ceto = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.45, 0.25, 0, 0x333333, 0.2], [0.9, 0, 0, 0x333333, 0.2], [0.45, 0.75, 0, 0xe0342a, 0.22], [1.35, 0.25, 0, 0x333333, 0.2]], [[0, 1], [1, 2], [1, 3], [2, 4]]));
const limon = reg(grp((() => { const l = sph(0.32, 0xf5e03a, 28); l.scale.set(1.25, 0.9, 0.9); return l; })()));
const florB = reg(makeRose(0xffffff, 0.9));
const rayos = Array.from({ length: 5 }, () => reg(cyl(0.035, 0.035, 2.2, 0xffe27a, 8)));
const gotas = Array.from({ length: 8 }, () => reg(sph(0.06, 0x7fc6ec, 10)));
const chispas = makeEmitter(30, 0xfff4b0, 0.05);
const tSeca = reg(makeToalla(0xf0c8a0, 0.9, 1.1)); const tMoj = reg(makeToalla(0x7fa8d0, 0.9, 1.1));
const ozono = reg(makeMol([[0, 0, 0, 0xe0342a, 0.24], [0.45, 0.3, 0, 0xe0342a, 0.24], [0.9, 0, 0, 0xe0342a, 0.24]], [[0, 1], [1, 2]]));
const brisa = makeEmitter(26, 0xe6f2ff, 0.05);
// perfume
const fraC9 = reg(makeVial(0xeaf6ff, 1.3, COL.ACERO, 'C9'));
const lavadora = reg(grp(box(1.2, 1.4, 1.0, 0xf2f2f2, 0.1), (() => { const r = tor(0.36, 0.06, 0x9aa6b2, 40); r.position.set(0, -0.05, 0.51); return r; })(), (() => { const v = cyl(0.33, 0.33, 0.04, glassMat(0x9fd3f0, 0.5), 36); v.rotation.x = Math.PI / 2; v.position.set(0, -0.05, 0.5); return v; })(), (() => { const p = box(1.1, 0.2, 0.05, 0xd8dde4, 0.02); p.position.set(0, 0.55, 0.5); return p; })()));
lavadora.children.forEach(c => c.position.y += 0.7);
const deterg = reg(grp(box(0.6, 0.9, 0.38, 0x47a0e0, 0.12), (() => { const t = cyl(0.12, 0.12, 0.18, 0xffffff, 16); t.position.set(0.12, 0.52, 0); return t; })(), (() => { const l = box(0.4, 0.35, 0.02, 0xfff8ec, 0.02); l.position.set(0, 0, 0.2); return l; })()));
deterg.children.forEach(c => c.position.y += 0.45);
const espuma = makeEmitter(30, 0xffffff, 0.08);
const almizcle = reg(makePuff(0xffffff, 9, 0.3, 12));
const calendario = reg(grp(box(0.8, 0.9, 0.06, 0xfff8ec, 0.03), (() => { const t = box(0.8, 0.22, 0.07, 0x47a0e0, 0.03); t.position.y = 0.34; return t; })()));
const cama = reg(grp(box(2.0, 0.35, 1.3, COL.MADERA, 0.06), (() => { const c = box(1.95, 0.22, 1.25, 0xffffff, 0.1); c.position.y = 0.27; return c; })(), (() => { const a = box(0.6, 0.18, 1.0, 0xfff8ec, 0.1); a.position.set(-0.65, 0.45, 0); return a; })(), (() => { const c = box(0.1, 0.8, 1.3, COL.MADERA, 0.04); c.position.set(-1.0, 0.3, 0); return c; })()));
cama.children.forEach(c => c.position.y += 0.2);
const fraS = reg(makeVial(0xeef2ff, 1.2, COL.ACERO, 'SÁBANAS'));

const SCENES = {
  gancho(lt, d, cue) { colgar(lt); solAt(1.4, 3.6, -1.6, 0.6, lt); emit(olorSol, lt, { origin: V(0, 1.6, -0.2), dir: V(0, 0.4, 1), speed: 0.4, spread: 1.0, life: 2.2, seed: 2, box: V(2.4, 0.4, 0) });
    HB(lt, -0.8, 0.5, 0.3, { nose: lt < C(cue, 'quimica', 2.5), cheer: lt > C(cue, 'quimica', 2.5) }); bot.scale.setScalar(0.75);
    return cam(lt, d, V(0, 1.5, 0), 7.6, 0.8, -0.12, 0.1); },
  toallas(lt, d, cue) { const a = C(cue, 'adentro', 1.5), s = C(cue, 'sol', 3);
    popIn(casa, lt, a); casa.position.set(-1.0, 0, -0.4); casa.scale.setScalar(0.55); popIn(tagAd, lt, a); tagAd.position.set(-1.0, 1.75, 0);
    popIn(arbol, lt, a + 0.5); arbol.position.set(0.1, 0, -0.6); arbol.scale.setScalar(0.6); popIn(tagSo, lt, a + 0.5); tagSo.position.set(0.1, 2.3, 0);
    popIn(tPeq[1], lt, a + 0.6); tPeq[1].position.set(0.1, 1.05, 0.1);
    if (lt > s) { solAt(1.1, 2.9, -0.5, 0.3, lt); } popIn(tPeq[2], lt, s); tPeq[2].position.set(1.05, 1.5, 0.1); popIn(tagSl, lt, s); tagSl.position.set(1.05, 0.35, 0.2);
    return cam(lt, d, V(0, 1.3, 0), 8.2, 0.6, -0.05, 0.05); },
  solo(lt, d, cue) { show(casa, arbol, tPeq[1], tPeq[2], tagAd, tagSo, tagSl); casa.position.set(-1.0, 0, -0.4); casa.scale.setScalar(0.55); tagAd.position.set(-1.0, 1.75, 0); arbol.position.set(0.1, 0, -0.6); arbol.scale.setScalar(0.6); tagSo.position.set(0.1, 2.3, 0);
    tPeq[1].position.set(0.1, 1.05, 0.1); solAt(1.1, 2.9, -0.5, 0.3, lt); tPeq[2].position.set(1.05, 1.5, 0.1); tagSl.position.set(1.05, 0.35, 0.2);
    const t = C(cue, 't', 1.5); emit(olorSol, lt, { t0: t, origin: V(1.05, 1.3, 0.2), dir: V(0, 1, 0.3), speed: 0.5, spread: 0.6, life: 1.6, seed: 3 });
    tache.forEach((x, i) => { popIn(x, lt, 0.4 + i * 0.25); x.position.set(i ? 0.1 : -1.0, 1.1, 0.5); }); popIn(ok, lt, t); ok.position.set(1.05, 2.3, 0.3);
    return cam(lt, d, V(0, 1.3, 0), 8.2, 0.6, -0.05, 0.05); },
  aldehidos(lt, d, cue) { popIn(aldeh, lt, C(cue, 't', 0.8) - 0.3); aldeh.position.set(0, 2.4, 0); aldeh.rotation.y = Math.sin(lt * 0.7) * 0.4; aldeh.scale.setScalar(0.75);
    popIn(ceto, lt, C(cue, 'cetonas', 1.8)); ceto.position.set(-0.6, 1.3, 0.3); ceto.scale.setScalar(0.7); ceto.rotation.y = lt * 0.5;
    popIn(limon, lt, C(cue, 'citrico', 3)); limon.position.set(0.9, 1.0, 0.5); limon.rotation.y = lt * 0.5; popIn(florB, lt, C(cue, 'citrico', 3) + 0.5); florB.position.set(1.2, -0.2, -0.3); florB.scale.setScalar(0.8);
    HP(lt, -1.4, 0.8, 0.5, { nose: 1 }); pil.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.5, 0.2), 7.4, 0.5, -0.1, 0.1); },
  como(lt, d, cue) { show(tMoj); tMoj.position.set(0, 2.4, 0); tMoj.rotation.x = Math.sin(lt * 1.5) * 0.06; const t = C(cue, 't', 1.5), r = C(cue, 'rompe', 2.8);
    rayos.forEach((y, i) => { if (lt < t) { y.visible = false; return; } show(y); const k = easeOut(prog(lt, t + i * 0.08, t + i * 0.08 + 0.4)); y.scale.y = Math.max(0.01, k); y.position.set(0.9 - i * 0.12 + 0.5, 2.6 + 0.5, 0.6 - i * 0.05); y.rotation.z = 0.6; });
    solAt(1.6, 3.6, 0.5, 0.35, lt); emit(chispas, lt, { t0: r, origin: V(0, 1.9, 0.1), dir: V(0, 0.2, 1), speed: 0.8, spread: 1.0, life: 1.2, seed: 4, box: V(0.8, 0.8, 0) });
    if (lt > r + 0.5) { show(aldeh); aldeh.scale.setScalar(0.4); aldeh.position.set(-0.4, 0.7, 0.8); aldeh.rotation.y = lt; }
    return cam(lt, d, V(0, 1.7, 0.2), 6.6, 0.4, -0.1, 0.1); },
  agua(lt, d, cue) { const h = C(cue, 'humeda', 1.5), t = C(cue, 't', 2.8); show(tMoj, tSeca); tMoj.position.set(-0.75, 2.3, 0); tSeca.position.set(0.75, 2.3, 0);
    gotas.forEach((g, i) => { if (lt < h) { g.visible = false; return; } show(g); const ph = ((lt - h) * 0.9 + i / 8) % 1; g.position.set(-1.1 + (i % 4) * 0.22, 1.15 - ph * 1.0, 0.05); });
    if (lt > t) { solAt(0, 3.4, 0.3, 0.32, lt); emit(chispas, lt, { t0: t, origin: V(-0.75, 1.8, 0.1), dir: V(0, 0.2, 1), speed: 0.6, spread: 1.0, life: 1.2, seed: 5, box: V(0.7, 0.8, 0) }); }
    popIn(tache[0], lt, C(cue, 'pasa', d - 0.6)); tache[0].position.set(0.75, 1.7, 0.4); popIn(ok, lt, t + 0.3); ok.position.set(-0.75, 0.55, 0.4);
    return cam(lt, d, V(0, 1.6, 0), 6.8, 0.4, -0.08, 0.08); },
  ozono(lt, d, cue) { colgar(lt); popIn(ozono, lt, C(cue, 't', 2) - 0.4); ozono.position.set(-0.4, 3.0, 0.4); ozono.rotation.y = lt * 0.6;
    emit(brisa, lt, { origin: V(-2.5, 1.6, 0.2), dir: V(1, 0.1, 0), speed: 1.0, spread: 0.3, life: 3.5, seed: 6, box: V(0, 1.0, 0.6) });
    if (lt > C(cue, 'moleculas', 3.5)) { show(aldeh); aldeh.scale.setScalar(0.45); aldeh.position.set(0.8, 0.9, 0.6); aldeh.rotation.y = lt * 0.8; }
    HP(lt, -1.6, 0.9, 0.4, { think: 1 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.7, 0), 7.6, 0.6, -0.1, 0.1); },
  perfume(lt, d, cue) { popIn(fraC9, lt, C(cue, 'perfumeria', 2) - 0.4); fraC9.position.set(0.5, 0, 0.3); wobble(fraC9, lt, C(cue, 'perfumeria', 2));
    show(aldeh); const k = easeIO(prog(lt, 0.3, C(cue, 'perfumeria', 2))); aldeh.scale.setScalar(lerp(0.75, 0.3, k)); aldeh.position.set(lerp(-0.4, 0.5, k), lerp(2.4, 1.0, k), 0.3); aldeh.visible = k < 0.98;
    HB(lt, -1.3, 0.5, 0.4, { point: 1 }); bot.scale.setScalar(0.7);
    return cam(lt, d, V(0, 1.3, 0.2), 7.0, 0.6, -0.1, 0.1); },
  c9(lt, d, cue) { show(fraC9); fraC9.position.set(-0.6, 0, 0.3); colgarMini(lt); const l = C(cue, 'lavada', 3); emit(olorSol, lt, { t0: l, origin: V(-0.6, 1.5, 0.3), dir: V(1, 0.6, 0), speed: 0.6, spread: 0.6, life: 2, seed: 7 });
    HP(lt, 0.9, 0.3, -0.4, { nose: lt > l, look: [-0.6, 0] }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  detergente(lt, d, cue) { popIn(lavadora, lt, 0.2); lavadora.position.set(-0.6, 0, -0.2); shake(lavadora, lt, 0.01); popIn(deterg, lt, C(cue, 't', 1.5)); deterg.position.set(0.7, 0, 0.4);
    emit(espuma, lt, { origin: V(-0.6, 0.65, 0.35), dir: V(0, 0.4, 1), speed: 0.3, spread: 0.8, life: 1.5, seed: 8 });
    const s = C(cue, 'disenado', 3); if (lt > s) { show(almizcle); almizcle.position.set(0.7, 1.6, 0.4); almizcle.scale.setScalar(0.6 * easeOut(prog(lt, s, s + 0.5))); }
    HB(lt, 1.6, -0.3, -0.5, { shrug: lt > s }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.0, 0.2), 7.2, 0.8, -0.1, 0.1); },
  almizcle(lt, d, cue) { popIn(almizcle, lt, C(cue, 't', 1) - 0.4); almizcle.position.set(-0.2, 2.0, 0); almizcle.scale.setScalar(1.1); almizcle.rotation.y = lt * 0.3;
    show(tSeca); tSeca.position.set(0.6, 1.4, 0.2); popIn(calendario, lt, C(cue, 'dias', 2.5)); calendario.position.set(-1.1, 0.9, 0.4); calendario.rotation.y = 0.3;
    HP(lt, 1.15, -0.4, -0.4, { look: [-0.6, 0.3] }); pil.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.4, 0.2), 6.8, 0.5, -0.1, 0.1); },
  sabanas(lt, d, cue) { popIn(cama, lt, 0.2); cama.position.set(0, 0, -0.3); popIn(fraS, lt, C(cue, 't', 1.2)); fraS.position.set(1.3, 0, 0.6);
    const tr = C(cue, 'truco', 3); popIn(aldeh, lt, tr); aldeh.position.set(-0.4, 2.3, 0); aldeh.scale.setScalar(0.4); aldeh.rotation.y = lt * 0.6; popIn(almizcle, lt, tr + 0.3); almizcle.position.set(0.7, 2.3, 0); almizcle.scale.setScalar(0.5);
    HB(lt, -1.5, 0.8, 0.5, { cheer: lt > tr }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.2, 0.1), 7.4, 0.8, -0.1, 0.1); },
  final(lt, d, cue) { colgar(lt); solAt(-1.2, 3.6, -1.4, 0.6, lt); HB(lt, -0.7, 0.9, 0.3, { talk: lt < C(cue, 't', 1.5), wave: lt > C(cue, 'tiendes', 3) }); HP(lt, 0.7, 0.9, -0.3, { cheer: lt > C(cue, 't', 1.5) });
    emit(olorSol, lt, { origin: V(0, 1.6, -0.2), dir: V(0, 0.4, 1), speed: 0.4, spread: 1.0, life: 2.2, seed: 9, box: V(2.4, 0.4, 0) });
    return cam(lt, d, V(0, 1.4, 0.2), 7.6, 0.8, 0.12, -0.1); },
};
function colgarMini(lt) { show(tend); tend.position.set(0.6, 0, -0.8); tend.scale.setScalar(0.6); [toallas[0], toallas[1]].forEach((t, i) => { show(t); t.scale.setScalar(0.6); t.position.set(0.3 + i * 0.55, 1.32, -0.8); t.rotation.x = Math.sin(lt * 1.6 + i) * 0.08; }); }
