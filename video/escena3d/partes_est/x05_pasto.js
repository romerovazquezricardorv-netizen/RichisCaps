
// ================================================================== Pasto cortado (escultura)
ambiente({ cielo: 0xeef3dc, piso: 0xdfe6b8, colinas: [0x7fbf5a, 0x6fb24c, 0x8fc96a, 0x66a646, 0x7cba58], rim: 0xfffbe0 });
const bot = reg(makeChar({ color: 0x3f7fd0 }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xffd23a, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 2.1);
const pasto = Array.from({ length: 14 }, (_, i) => reg(makeTuft(i % 2 ? 0x4f9a3a : 0x5fae44, 9, 0.6, 30 + i)));
const pastoPos = pasto.map((_, i) => V(-2.4 + (i % 7) * 0.8 + (i > 6 ? 0.4 : 0), 0, -1.2 + Math.floor(i / 7) * 0.9));
const showPasto = (cut = -99) => pasto.forEach((p, i) => { show(p); p.position.copy(pastoPos[i]); p.scale.set(1, pastoPos[i].x < cut ? 0.35 : 1, 1); });
const podadora = reg(grp(box(1.0, 0.45, 0.8, 0xe0342a, 0.1), ...[[-0.38, 0.36], [0.38, 0.36], [-0.38, -0.36], [0.38, -0.36]].map(([x, z]) => { const w = cyl(0.16, 0.16, 0.1, COL.NEGRO, 20); w.rotation.x = Math.PI / 2; w.position.set(x, -0.1, z); return w; }),
  (() => { const h = cyl(0.03, 0.03, 1.3, COL.ACERO, 8); h.position.set(-0.75, 0.6, 0); h.rotation.z = 0.9; return h; })(), (() => { const m = cyl(0.18, 0.18, 0.25, 0x333333, 16); m.position.set(0.1, 0.35, 0); return m; })()));
const recortes = makeEmitter(50, 0x5fae44, 0.05, { geo: new THREE.BoxGeometry(0.03, 0.14, 0.02) });
const sos = reg(bubble('¡AUXILIO!', 1.4, '#ffe0d0'));
// hoja rota
const hoja = reg(grp((() => { const h = sph(0.9, 0x5fae44, 32); h.scale.set(0.5, 1.1, 0.08); return h; })(), (() => { const v = cyl(0.03, 0.03, 1.9, 0x3f8a2a, 8); return v; })()));
const rotura = reg(makeX(0xffffff, 0.5));
const moles = makeEmitter(40, 0x8fe07a, 0.07);
const hexenol = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.45, 0.25, 0, 0x333333, 0.2], [0.9, 0, 0, 0x333333, 0.2], [1.35, 0.25, 0, 0x333333, 0.2], [1.8, 0, 0, 0x333333, 0.2], [2.25, 0.25, 0, 0x333333, 0.2], [2.7, 0, 0, 0xe0342a, 0.22], [3.05, 0.2, 0, 0xffffff, 0.13]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]));
hexenol.children.forEach(c => c.position.x -= 1.5);
const tagHoja = reg(bubble('ALCOHOL DE HOJA', 1.9, '#e6f6d0'));
// vecinas
function makePlanta(c = 0x5fae44, s = 1) { const g = new THREE.Group(); const m = lathe([[0.001, 0], [0.3 * s, 0], [0.4 * s, 0.5 * s], [0.46 * s, 0.52 * s], [0.46 * s, 0.62 * s], [0.001, 0.62 * s]], 0xc8643a); g.add(m); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; const h = sph(0.3 * s, c, 18); h.scale.set(0.5, 1.2, 0.12); h.position.set(Math.cos(a) * 0.18 * s, 0.85 * s, Math.sin(a) * 0.18 * s); h.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(h); } return g; }
const plantas = [0, 1, 2].map(i => reg(makePlanta(0x5fae44, 1.2)));
const escudos = [0, 1].map(() => reg(grp((() => { const s = cyl(0.32, 0.32, 0.08, 0x9aa6b2, 6); s.rotation.x = Math.PI / 2; return s; })(), (() => { const c = cyl(0.2, 0.2, 0.09, 0xe0b24c, 6); c.rotation.x = Math.PI / 2; c.position.z = 0.02; return c; })())));
const ondas = [0, 1, 2].map(() => reg(tor(0.5, 0.04, 0x8fe07a, 40)));
// avispa y oruga
function makeAvispa(s = 1) { const g = new THREE.Group(); const b = sph(0.3 * s, 0xffc21a, 24); b.scale.set(1.5, 0.9, 0.9);
  const rs = [-0.15, 0.1].map(x => { const r = cyl(0.27 * s, 0.27 * s, 0.09 * s, 0x241a14, 20); r.rotation.z = Math.PI / 2; r.position.x = x * s; return r; });
  const c = sph(0.17 * s, 0x241a14, 16); c.position.x = 0.48 * s; const ojos = [-1, 1].map(k => { const o = sph(0.06 * s, COL.BLANCO, 10); o.position.set(0.58 * s, 0.06 * s, k * 0.08 * s); return o; });
  const alas = [-1, 1].map(k => { const a = sph(0.3 * s, glassMat(0xffffff, 0.45), 16); a.scale.set(1, 0.08, 0.45); a.position.set(0, 0.3 * s, k * 0.18 * s); return a; });
  const ag = mesh(new THREE.ConeGeometry(0.06 * s, 0.2 * s, 10), 0x241a14); ag.rotation.z = Math.PI / 2; ag.position.x = -0.52 * s; g.add(b, ...rs, c, ...ojos, ...alas, ag); g.userData.alas = alas; keep(...alas); return g; }
const avispas = [0, 1, 2].map(() => reg(makeAvispa(0.6)));
function makeOruga() { const g = new THREE.Group(); const seg = []; for (let i = 0; i < 7; i++) { const s = sph(0.16 - i * 0.008, i ? 0x8fd04a : 0x7cc43a, 16); s.position.x = -i * 0.22; g.add(s); seg.push(s); }
  const ojos = [-1, 1].map(k => { const o = sph(0.04, COL.NEGRO, 8); o.position.set(0.1, 0.08, k * 0.07); return o; }); g.add(...ojos); g.userData.seg = seg; keep(...seg); return g; }
const oruga = reg(makeOruga());
const hojaPlanta = reg(makePlanta(0x5fae44, 1.6));
// domingo
const manta = reg(grp(box(1.8, 0.04, 1.3, 0xe0503a, 0.02), ...Array.from({ length: 4 }, (_, i) => { const b = box(1.8, 0.045, 0.14, 0xfff8ec, 0.01); b.position.z = -0.45 + i * 0.3; return b; })));
const sol = reg(grp(sph(0.55, 0xffd23a, 32), ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.28; const r = mesh(new THREE.ConeGeometry(0.12, 0.35, 10), 0xffb21a); r.position.set(Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0); r.rotation.z = a - Math.PI / 2; return r; })));
const brisa = makeEmitter(30, 0xd6f0c0, 0.05);
// perfume verde
const fraV = reg(makeVial(0x6cc45a, 1.3, COL.ORO, 'VERDE'));
const gota = reg(sph(0.12, 0x8fe07a, 18)); gota.scale.set(1, 1.3, 1);
const tazon = reg(grp(lathe([[0.001, 0], [0.4, 0], [0.75, 0.45], [0.72, 0.48], [0.38, 0.06], [0.001, 0.06]], 0xfff8ec), ...Array.from({ length: 8 }, (_, i) => { const h = sph(0.22, i % 2 ? 0x5fae44 : 0x7cc43a, 14); h.scale.set(1, 0.3, 0.7); h.position.set(Math.cos(i) * 0.35, 0.45, Math.sin(i) * 0.3); h.rotation.set(i, i * 2, 0.4); return h; })));
const manzana = reg(grp(sph(0.38, 0x9ad04a, 28), (() => { const t = cyl(0.025, 0.025, 0.2, 0x6a4a2a, 6); t.position.y = 0.4; return t; })()));
const pera = reg(grp(lathe([[0.001, -0.35], [0.3, -0.25], [0.32, -0.05], [0.18, 0.2], [0.12, 0.38], [0.001, 0.42]], 0xd8d84a)));
const dulce = reg(grp(box(0.6, 0.3, 0.3, 0x9ad04a, 0.12), ...[-1, 1].map(k => { const c = mesh(new THREE.ConeGeometry(0.16, 0.22, 10), 0x9ad04a); c.rotation.z = k * Math.PI / 2; c.position.x = -k * 0.42; return c; })));
// tomate
const mata = reg(grp(cyl(0.05, 0.06, 1.6, 0x4f9a3a, 8), ...Array.from({ length: 7 }, (_, i) => { const h = sph(0.3, 0x4f9a3a, 14); h.scale.set(0.9, 0.15, 0.5); h.position.set(Math.cos(i * 2) * 0.32, 0.3 + i * 0.2, Math.sin(i * 2) * 0.3); h.rotation.y = -i * 2; return h; }),
  ...[[0.25, 0.6, 0.2], [-0.25, 0.9, 0.15], [0.15, 1.2, -0.2]].map(([x, y, z]) => { const t = sph(0.18, 0xe0342a, 18); t.position.set(x, y, z); return t; })));
mata.children.forEach(c => c.position.y += 0.8);
const fraT = reg(makeVial(0x3f8a2a, 1.1, COL.ORO, 'TOMATE'));
const flores = Array.from({ length: 6 }, (_, i) => reg(makeRose([0xf28cb8, 0xffd23a, 0xffffff][i % 3], 0.9 + (i % 2) * 0.3)));
const fraJ = reg(makeVial(0x6cc45a, 1.2, COL.ORO, 'JARDÍN'));
const nubeV = makeEmitter(40, 0x9fe08a, 0.06);
const alarma = reg(grp(cyl(0.25, 0.3, 0.3, 0xe0342a, 20), (() => { const b = box(0.7, 0.08, 0.3, 0x9aa6b2, 0.03); b.position.y = -0.18; return b; })()));

const SCENES = {
  gancho(lt, d, cue) { const x = lerp(-3, 2.4, prog(lt, 0, d)); showPasto(x); show(podadora); podadora.position.set(x, 0.26, -0.75); podadora.rotation.y = 0; shake(podadora, lt, 0.015);
    emit(recortes, lt, { origin: V(x - 0.3, 0.3, -0.75), dir: V(-0.6, 1, 0.4), speed: 1.4, spread: 1.0, life: 0.8, grav: 3, seed: 2 });
    HB(lt, -0.6, 0.9, 0.3, { nose: lt < C(cue, 'auxilio', 2.5), scared: lt > C(cue, 'auxilio', 2.5) + 0.3 });
    popIn(sos, lt, C(cue, 'auxilio', 2.5)); sos.position.set(0.8, 1.4, -0.6);
    return cam(lt, d, V(0, 1.0, 0), 8.2, 1.2, -0.1, 0.1); },
  herida(lt, d, cue) { show(hoja); hoja.position.set(0, 1.6, 0); hoja.rotation.set(0, Math.sin(lt) * 0.3, 0.2); const r = C(cue, 'rompe', 0.8);
    popIn(rotura, lt, r); rotura.position.set(0.1, 1.6, 0.2); if (lt > r) shake(hoja, lt < r + 0.4 ? lt : 0, 0.05);
    emit(moles, lt, { t0: C(cue, 't', 2), origin: V(0.1, 1.6, 0.2), dir: V(0, 0.3, 1), speed: 1.5, spread: 1.4, life: 1.4, seed: 3 });
    return cam(lt, d, V(0, 1.6, 0), 6.0, 0.3, -0.1, 0.1); },
  hoja(lt, d, cue) { popIn(hexenol, lt, C(cue, 't', 1.5) - 0.4); hexenol.position.set(0, 2.2, 0); hexenol.rotation.set(0.2, Math.sin(lt * 0.7) * 0.5, 0);
    popIn(tagHoja, lt, C(cue, 'hoja', 3)); tagHoja.position.set(0, 1.25, 0.5); HP(lt, -1.3, 0.8, 0.4, { talk: 1 }); pil.scale.setScalar(0.6); HB(lt, 1.3, 0.8, -0.4, { nose: 1 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0, 1.6, 0.2), 7.4, 0.5, -0.1, 0.1); },
  vecinas(lt, d, cue) { plantas.forEach((p, i) => { show(p); p.position.set(-1.6 + i * 1.6, 0, 0); }); const t = C(cue, 't', 1); plantas[0].rotation.z = Math.sin(lt * 9) * 0.04;
    ondas.forEach((o, i) => { if (lt < t) { o.visible = false; return; } show(o); const k = ((lt - t) * 0.6 + i / 3) % 1; o.position.set(-1.6 + k * 1.6, 1.0, 0); o.rotation.y = Math.PI / 2; o.scale.setScalar(0.3 + k * 1.2); });
    escudos.forEach((e, i) => { popIn(e, lt, C(cue, 'defensa', 2.5) + i * 0.2); e.position.set(0 + i * 1.6, 1.0, 0.6); });
    return cam(lt, d, V(0, 0.9, 0), 7.4, 0.9, -0.1, 0.1); },
  avispas(lt, d, cue) { show(hojaPlanta, oruga); hojaPlanta.position.set(0.3, 0, -0.3); oruga.position.set(0.4, 1.38, 0.0); oruga.userData.seg.forEach((s, i) => s.position.y = Math.max(0, Math.sin(lt * 5 - i * 0.8)) * 0.07);
    const t = C(cue, 't', 1); avispas.forEach((a, i) => { if (lt < t + i * 0.3) { a.visible = false; return; } show(a); const k = easeOut(prog(lt, t + i * 0.3, t + i * 0.3 + 1.6));
      a.position.set(lerp(-2.6, -0.9 + i * 0.25, k) + Math.sin(lt * 3 + i) * 0.1, lerp(2.8, 2.6 - i * 0.55, k) + Math.sin(lt * 4 + i) * 0.08, 0.5 - i * 0.3); a.rotation.y = 0;
      a.userData.alas.forEach((w, j) => w.rotation.x = Math.sin(lt * 50 + j) * 0.5); });
    if (lt > C(cue, 'oruga', 2.5)) { oruga.position.x = 0.4 + Math.sin(lt * 20) * 0.02; }
    return cam(lt, d, V(0, 1.4, 0), 6.6, 0.7, -0.1, 0.1); },
  quimica(lt, d, cue) { show(hojaPlanta); hojaPlanta.position.set(0, 0, 0); HB(lt, -1.6, 0.5, 0.4, { talk: 1 }); bot.scale.setScalar(0.7);
    const q = C(cue, 'quimica', 3); emit(moles, lt, { t0: q, origin: V(0, 1.3, 0), dir: V(0, 1, 0), speed: 0.7, spread: 1.4, life: 1.6, seed: 4 });
    ondas.forEach((o, i) => { if (lt < q) { o.visible = false; return; } show(o); const k = ((lt - q) * 0.6 + i / 3) % 1; o.position.set(0, 1.2, 0); o.rotation.x = Math.PI / 2; o.scale.setScalar(0.4 + k * 2.2); });
    return cam(lt, d, V(-0.2, 1.2, 0), 7.2, 0.9, -0.1, 0.1); },
  domingo(lt, d, cue) { showPasto(); show(manta, sol); manta.position.set(0, 0.03, 0.6); sol.position.set(1.4, 3.4, -1.5); sol.rotation.z = lt * 0.3; sol.scale.setScalar(0.6);
    HB(lt, -0.5, 0.6, 0.3, { nose: lt < C(cue, 't', 1.5), cheer: lt > C(cue, 'domingo', 3) }); HP(lt, 0.6, 0.7, -0.3, { cheer: lt > C(cue, 't', 1.5) });
    emit(brisa, lt, { origin: V(-2, 0.8, 0), dir: V(1, 0.2, 0), speed: 1.0, spread: 0.5, life: 3.5, seed: 5, box: V(0, 1.2, 1.2) });
    return cam(lt, d, V(0, 1.0, 0.4), 7.4, 0.9, -0.12, 0.1); },
  verde(lt, d, cue) { popIn(fraV, lt, 0.3); fraV.position.set(0.6, 0, 0.3); wobble(fraV, lt, 0.6); popIn(hexenol, lt, C(cue, 't', 2)); hexenol.position.set(0.5, 2.3, 0); hexenol.scale.setScalar(0.6); hexenol.rotation.y = lt * 0.5;
    HP(lt, -1.2, 0.5, 0.4, { point: 1 }); pil.scale.setScalar(0.72);
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.1, 0.1); },
  pizca(lt, d, cue) { show(fraV); fraV.position.set(-0.6, 0, 0.2); const t = C(cue, 't', 1.2), e = C(cue, 'ensalada', 3);
    if (lt > 0.4) { show(gota); const k = prog(lt, 0.4, 1.2); gota.position.set(-0.6, lerp(2.6, 1.4, easeIn(k)), 0.2); gota.visible = k < 1; }
    popIn(tazon, lt, e); tazon.position.set(0.9, 0, 0.1); HB(lt, 0.3, 0.9, 0, { cheer: lt > t && lt < e, scared: lt > e + 0.2 }); bot.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.1, 0.3), 7.2, 0.7, -0.1, 0.1); },
  sabor(lt, d, cue) { const t = C(cue, 't', 1), f = C(cue, 'fruta', 2.5); popIn(dulce, lt, t); dulce.position.set(-0.6, 1.5, 0.4); dulce.rotation.set(0.3, lt * 0.6, 0.2);
    popIn(manzana, lt, f); manzana.position.set(0.15, 0.38, 0.6); popIn(pera, lt, f + 0.25); pera.position.set(0.85, 0.36, 0.4);
    HP(lt, -1.0, -0.4, 0.4, { cheer: lt > f }); pil.scale.setScalar(0.72);
    return cam(lt, d, V(0, 1.0, 0.3), 7.0, 0.8, -0.1, 0.1); },
  tomate(lt, d, cue) { show(mata); mata.position.set(-0.6, 0, 0); mata.rotation.y = Math.sin(lt * 0.5) * 0.3; popIn(fraT, lt, C(cue, 'intenso', 3)); fraT.position.set(1.0, 0, 0.4);
    HB(lt, 0.3, 0.9, -0.3, { nose: lt < C(cue, 'intenso', 3), point: lt > C(cue, 'intenso', 3) + 0.3 ? 1 : 0 }); bot.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.2, 0.2), 7.2, 0.8, -0.1, 0.1); },
  jardin(lt, d, cue) { showPasto(); flores.forEach((f, i) => { popIn(f, lt, 0.2 + i * 0.12); f.position.set(-1.8 + i * 0.7, 0, -0.2 + (i % 2) * 0.5); f.rotation.y = Math.sin(lt + i) * 0.3; });
    popIn(fraJ, lt, C(cue, 't', 2)); fraJ.position.set(0, 0, 0.9); emit(nubeV, lt, { t0: C(cue, 't', 2), origin: V(0, 1.4, 0.9), dir: V(0, 1, 0), speed: 0.5, spread: 1.0, life: 2, seed: 6 });
    return cam(lt, d, V(0, 1.0, 0.3), 7.6, 1.0, -0.12, 0.12); },
  fresco(lt, d, cue) { show(fraV); fraV.position.set(-0.6, 0, 0.3); const a = C(cue, 'alarma', 3); popIn(alarma, lt, a); alarma.position.set(-0.6, 1.95, 0.3); if (lt > a) alarma.rotation.y = lt * 6;
    HP(lt, 0.8, -0.1, -0.4, { nose: lt < a, scared: lt > a + 0.3 });
    return cam(lt, d, V(0, 1.2, 0.3), 6.8, 0.7, -0.1, 0.1); },
  final(lt, d, cue) { const x = lerp(-3, 3, prog(lt, 0, d + 1)); showPasto(x); show(podadora); podadora.position.set(x, 0.26, -0.75); shake(podadora, lt, 0.015);
    emit(recortes, lt, { origin: V(x - 0.3, 0.3, -0.75), dir: V(-0.6, 1, 0.4), speed: 1.4, spread: 1.0, life: 0.8, grav: 3, seed: 7 });
    HB(lt, -0.8, 0.9, 0.3, { talk: lt < C(cue, 'ayuda', 3), wave: lt > C(cue, 'ayuda', 3) }); HP(lt, 0.8, 0.9, -0.3, { nose: 1 });
    return cam(lt, d, V(0, 1.0, 0.3), 7.8, 1.0, 0.1, -0.1); },
};
