
// ================================================================== Olor a bebé (escultura)
ambiente({ cielo: 0xf6e4ea, piso: 0xe8cfc4, colinas: [0xf0c4cf, 0xe6b8c6, 0xf4d0d6, 0xdcaebe, 0xeec2cc], rim: 0xfff4e8 });
const bot = reg(makeChar({ color: 0x5aa9e6 }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xf28cb8, color2: 0xfff1e0, s: 0.8 }));
const bebe = reg(makeChar({ tipo: 'pildora', color: 0xffd6a5, color2: 0xfff6ea, s: 0.42, bebe: true }));
const HB = colocador(bot), HP = colocador(pil, 1.1), HBe = colocador(bebe, 2.3);
const gorrito = accesorio(bebe, grp((() => { const s = sph(0.44, 0x9fd3f0, 24); s.scale.set(1, 0.6, 1); return s; })(), (() => { const p = sph(0.12, COL.BLANCO, 14); p.position.y = 0.3; return p; })()), 'neck', 0, 0.3, 0);
// cuna
const cuna = reg(grp(box(2.0, 0.16, 1.2, COL.MADERA, 0.05), ...[-1, 1].flatMap(k => [box(0.1, 1.0, 1.2, COL.MADERA, 0.04)].map(b => { b.position.set(k * 0.95, 0.45, 0); return b; })),
  ...Array.from({ length: 7 }, (_, i) => { const b = cyl(0.035, 0.035, 0.7, COL.MADERA, 8); b.position.set(-0.75 + i * 0.25, 0.45, -0.55); return b; }), (() => { const c = box(1.8, 0.14, 1.05, 0xbfe3f5, 0.07); c.position.y = 0.14; return c; })()));
const olorBebe = makeEmitter(40, 0xffd6e4, 0.06);
const ropita = reg(grp(box(0.7, 0.8, 0.14, 0xbfe3f5, 0.1), ...[-1, 1].map(k => { const m = box(0.3, 0.22, 0.13, 0xbfe3f5, 0.08); m.position.set(k * 0.45, 0.25, 0); m.rotation.z = k * -0.4; return m; }), (() => { const c = sph(0.08, COL.BLANCO, 10); c.position.set(0, 0.15, 0.08); return c; })()));
const signo = reg(bigText('?', 0.8, '#241a14', '#fff8ec'));
const n30 = reg(bigText('30', 1.0, '#241a14', '#fff8ec'));
const minis = Array.from({ length: 6 }, (_, i) => reg(makeChar({ tipo: i % 2 ? 'frasco' : 'pildora', color: [0xf28cb8, 0xb48cff, 0xffb347, 0x6ac0a0, 0xff7a5c, 0x5aa9e6][i], color2: 0xfff1e0, s: 0.42 })));
// cerebro esculpido
function makeBrain(c = 0xf2a6b8) { const g = new THREE.Group(); const r = rng(11);   // de perfil: hemisferio + cerebelo + tallo
  const h = sph(1.0, c, 48); h.scale.set(1.3, 0.92, 0.85); g.add(h);
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, e = (r() - 0.35) * 1.5; const f = tor(0.2 + r() * 0.16, 0.06, c, 20); f.position.set(Math.cos(a) * Math.cos(e) * 1.18, Math.sin(e) * 0.82, Math.sin(a) * Math.cos(e) * 0.74); f.lookAt(f.position.clone().multiplyScalar(2)); f.scale.z = 0.6; g.add(f); }
  const surco = tube([[-1.0, 0.0, 0.62], [-0.3, -0.1, 0.78], [0.4, 0.25, 0.72], [0.9, 0.55, 0.45]], 0.05, 0xc77a8e); g.add(surco);
  const cb = sph(0.42, 0xe597aa, 28); cb.scale.set(1.2, 0.75, 0.9); cb.position.set(0.95, -0.72, 0); g.add(cb);
  const st = cyl(0.2, 0.14, 0.8, 0xe08aa0, 16); st.position.set(0.45, -1.05, 0); st.rotation.z = 0.35; g.add(st); return g; }
const cerebro = reg(makeBrain()); cerebro.position.set(0, 1.9, 0);
const premioC = reg(sph(0.32, 0xffd23a, 24)); const rayos = Array.from({ length: 8 }, (_, i) => reg(box(0.07, 0.38, 0.07, 0xffd23a, 0.03)));
const pastel = reg(grp(cyl(0.6, 0.6, 0.45, 0xf7e0c0, 32), (() => { const c = cyl(0.62, 0.62, 0.12, 0xf28cb8, 32); c.position.y = 0.26; return c; })(), (() => { const f = sph(0.12, 0xe0342a, 14); f.position.y = 0.42; return f; })()));
const trofeo = reg(grp(lathe([[0.001, 0], [0.32, 0], [0.32, 0.1], [0.08, 0.18], [0.08, 0.5], [0.42, 0.62], [0.48, 1.05], [0.42, 1.08], [0.001, 0.7]], COL.ORO)));
const barras = [0, 1].map(i => reg(box(0.6, 1, 0.5, i ? 0xb48cff : 0xf28cb8, 0.06)));
const tagM = reg(bubble('MAMÁS', 1.05)), tagS = reg(bubble('SIN HIJOS', 1.15));
const corazon = reg(grp(...[-1, 1].map(k => { const s = sph(0.3, 0xe0342a, 20); s.position.set(k * 0.2, 0.1, 0); return s; }), (() => { const c = mesh(new THREE.ConeGeometry(0.42, 0.6, 24), 0xe0342a); c.rotation.z = Math.PI; c.position.y = -0.25; return c; })()));
const mantita = reg(grp((() => { const b = box(1.3, 0.14, 1.0, 0xffe39a, 0.07); return b; })()));
const huellaO = makeEmitter(30, 0xffd6e4, 0.06);
const check = reg(makeCheck(0x4fae4f, 0.8));
const dias = reg(makeSign('2 DÍAS', 1.2, '#fff8ec'));
// talco
const talco = reg(grp(cyl(0.38, 0.38, 1.3, COL.BLANCO, 32), (() => { const t = cyl(0.39, 0.3, 0.3, 0x9fd3f0, 32); t.position.y = 0.8; return t; })(), (() => { const l = box(0.6, 0.45, 0.05, 0xf7c6d8, 0.03); l.position.set(0, 0.0, 0.37); return l; })()));
talco.children.forEach(c => c.position.y += 0.65);
const polvo = makeEmitter(60, 0xffffff, 0.05);
const piedra = reg(mesh(new THREE.IcosahedronGeometry(0.5, 1), 0xd8d4cc)); piedra.scale.set(1.2, 0.8, 1);
const mortero = reg(grp(lathe([[0.001, 0], [0.5, 0], [0.62, 0.35], [0.6, 0.42], [0.45, 0.18], [0.001, 0.15]], 0x9a948c)));
const mano = reg(cyl(0.08, 0.14, 0.9, 0x9a948c, 16));
const montoncito = reg(mesh(new THREE.SphereGeometry(0.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xf5f2ec)); montoncito.scale.y = 0.4;
const narizT = reg(makeNose(0xf2b8a0, 0.7)); const tache = reg(makeX(0xe0342a, 0.8));
const frascoT = reg(makeVial(0xf7d6e2, 1.2, COL.ORO, 'TALCO'));
// nota atalcada
const algodon = Array.from({ length: 5 }, (_, i) => reg(makePuff(0xffffff, 6, 0.16, 20 + i)));
const nubeR = reg(makePuff(0xf7d6e2, 9, 0.34, 7));
const helio = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.42, 0.25, 0, 0x333333, 0.2], [0.84, 0, 0, 0x333333, 0.2], [0.84, -0.48, 0, 0x333333, 0.2], [0.42, -0.72, 0, 0x333333, 0.2], [0, -0.48, 0, 0x333333, 0.2], [-0.45, 0.25, 0, 0xe0342a, 0.2], [1.3, 0.25, 0, 0xe0342a, 0.2], [-0.45, -0.75, 0, 0xe0342a, 0.2], [-0.8, 0.05, 0, 0x333333, 0.2]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [2, 7], [5, 8], [6, 9], [8, 9]]));
const almendra = reg(sph(0.42, 0xc08a5a, 24)); almendra.scale.set(0.7, 1.15, 0.45);
const vainilla = reg(tube([[-0.6, 0, 0], [-0.2, 0.08, 0.05], [0.2, 0.05, -0.05], [0.6, 0.12, 0]], 0.05, 0x3a2414));
const flor = reg(makeJasmine(1.0));
const almizcle = reg(makePuff(0xf2ece0, 7, 0.24, 13));
const sabana = reg(box(1.6, 0.08, 1.2, 0xffffff, 0.04));
const fraA = reg(makeVial(0xffd6e4, 1.25, COL.ORO, 'ABRAZO'));
const nubeA = makeEmitter(36, 0xffd6e4, 0.06);
const fotoInf = reg(grp(box(1.3, 1.0, 0.08, 0xfff8ec, 0.03), (() => { const s = box(1.1, 0.8, 0.02, 0x9fd3f0, 0.01); s.position.z = 0.05; return s; })(), (() => { const h = sph(0.16, 0xffd23a, 14); h.position.set(0.3, 0.2, 0.07); return h; })()));

const enCuna = (lt, x = 0, z = 0) => { show(cuna); cuna.position.set(x, 0, z); HBe(lt, x, z + 0.05, 0, { look: [Math.sin(lt * 0.8) * 0.5, 0.2] }); bebe.position.y = 0.12; gorrito.visible = true; };
const SCENES = {
  gancho(lt, d, cue) { enCuna(lt, 0.3, 0); emit(olorBebe, lt, { origin: V(0.3, 1.1, 0.1), dir: V(0, 1, 0), speed: 0.35, spread: 0.7, life: 2.2, seed: 2 });
    HB(lt, -1.5, 0.6, 0.6, { nose: lt < C(cue, 'imagina', 2.5), cheer: lt > C(cue, 'imagina', 2.5) });
    return cam(lt, d, V(-0.3, 1.1, 0.3), 7.2, 1.0, -0.15, 0.1); },
  estudio(lt, d, cue) { const t = C(cue, 't', 1.5); popIn(n30, lt, 0.4); n30.position.set(0, 2.35, -0.6);
    minis.forEach((m, i) => { m.visible = true; m.position.set(-1.9 + i * 0.76, 0, 0.6 - (i % 2) * 0.5); actua(m, lt, { seed: i, nose: lt > t }); });
    popIn(ropita, lt, t); ropita.position.set(0, 1.5, 1.0); ropita.rotation.y = Math.sin(lt) * 0.3;
    popIn(signo, lt, C(cue, 'saber', 3)); signo.position.set(0.9, 1.9, 1.0);
    return cam(lt, d, V(0, 1.1, 0.3), 8.4, 1.0, -0.1, 0.1); },
  cerebro(lt, d, cue) { show(cerebro); cerebro.scale.setScalar(0.78); cerebro.rotation.y = Math.sin(lt * 0.6) * 0.25; const p = C(cue, 'premio', 2.5);
    if (lt > p) { show(premioC); premioC.position.set(-0.1, 1.95, 0.8); const k = spring(prog(lt, p, p + 0.5)); premioC.scale.setScalar(k * (1 + 0.12 * Math.sin(lt * 8)));
      rayos.forEach((r, i) => { show(r); const a = i / 8 * 6.28; r.position.set(Math.cos(a) * 0.62 * k, 1.9 + Math.sin(a) * 0.62 * k, 0.95); r.rotation.z = a - Math.PI / 2; r.scale.setScalar(k); }); }
    HP(lt, -0.9, 1.3, 0.5, { look: [0.6, 0.5], cheer: lt > p + 0.4 }); pil.scale.setScalar(0.62);
    return cam(lt, d, V(-0.2, 1.6, 0.3), 7.6, 0.6, -0.12, 0.12); },
  premio(lt, d, cue) { show(cerebro, premioC); cerebro.scale.setScalar(0.65); cerebro.position.set(0, 2.5, -0.4); premioC.position.set(0, 2.5, 0.25); premioC.scale.setScalar(0.7 + 0.08 * Math.sin(lt * 8));
    popIn(pastel, lt, C(cue, 'comida', 1)); pastel.position.set(-1.2, 0, 0.6); popIn(trofeo, lt, C(cue, 't', 2.5)); trofeo.position.set(1.2, 0, 0.6); trofeo.rotation.y = lt * 0.8;
    HB(lt, 0, 1.2, 0, { cheer: lt > C(cue, 't', 2.5), talk: lt < C(cue, 't', 2.5) }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.5, 0.3), 8.2, 0.9, -0.1, 0.1); },
  mamas(lt, d, cue) { const t = C(cue, 't', 1.2), b = C(cue, 'tambien', 3); barras.forEach((m, i) => { const h = i ? (lt > b ? 1.1 * easeOut(prog(lt, b, b + 0.8)) : 0) : (lt > t ? 1.9 * easeOut(prog(lt, t, t + 0.8)) : 0);
      m.visible = h > 0.01; m.scale.y = Math.max(0.01, h); m.position.set(i ? 0.9 : -0.9, h / 2, 0); });
    popIn(tagM, lt, t); tagM.position.set(-0.9, 2.4, 0.3); popIn(tagS, lt, b); tagS.position.set(0.9, 1.6, 0.3);
    HP(lt, -1.6, 0.9, 0.6, { cheer: lt > t + 0.3 }); pil.scale.setScalar(0.62); HB(lt, 1.6, 0.9, -0.6, { wave: lt > b + 0.3 }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.2, 0.3), 8.4, 0.9, -0.08, 0.08); },
  cuidar(lt, d, cue) { enCuna(lt, 0.6, -0.2); HP(lt, -0.8, 0.4, 0.5, { lean: 0.6, hold: lt > C(cue, 't', 1.5) });
    popIn(corazon, lt, C(cue, 't', 1.5)); corazon.position.set(-0.1, 2.3 + Math.sin(lt * 2) * 0.08, 0.2); corazon.scale.setScalar(0.7 * (1 + 0.08 * Math.sin(lt * 7)));
    popIn(mantita, lt, C(cue, 'solo', 3)); mantita.position.set(0.6, 0.55, -0.15);
    return cam(lt, d, V(0, 1.1, 0), 6.8, 1.1, -0.15, 0.12); },
  reconocen(lt, d, cue) { const bebes = [0, 1, 2]; enCuna(lt, 0, -0.4); cuna.scale.setScalar(0.85);
    HP(lt, -1.2, 0.9, 0.5, { nose: lt < C(cue, 'dias', 3), cheer: lt > C(cue, 'dias', 3) });
    emit(huellaO, lt, { origin: V(0, 0.9, -0.3), dir: V(-1, 0.2, 0.7), speed: 0.6, spread: 0.3, life: 2.4, seed: 4 });
    popIn(check, lt, C(cue, 't', 2)); check.position.set(-1.2, 2.3, 0.9); popIn(dias, lt, C(cue, 'dias', 3)); dias.position.set(1.5, 0, 0.6); dias.rotation.y = -0.3;
    return cam(lt, d, V(0, 1.1, 0), 8, 1.0, -0.1, 0.1); },
  talco(lt, d, cue) { const t = C(cue, 't', 2.5); popIn(talco, lt, t - 0.6); talco.position.set(0.5, 0, 0.2);
    if (lt > t) { const k = prog(lt, t, t + 0.6); talco.rotation.z = -1.6 * easeOut(k) * (lt < t + 2.5 ? 1 : easeOut(1 - prog(lt, t + 2.5, t + 3)));
      emit(polvo, lt, { t0: t + 0.5, origin: V(-0.5, 1.1, 0.2), dir: V(-0.3, -1, 0.1), speed: 0.6, spread: 0.6, life: 1.4, grav: 0.2, seed: 5 }); }
    HB(lt, -1.5, 0.7, 0.5, { point: 1, talk: 1 });
    return cam(lt, d, V(-0.3, 1.0, 0.3), 7.2, 0.8, -0.1, 0.1); },
  noolor(lt, d, cue) { const t = C(cue, 't', 1), p = C(cue, 'piedra', 2.6);
    show(narizT); narizT.position.set(-0.7, 1.2, 0.6); narizT.rotation.y = 0.4; popIn(tache, lt, t); tache.position.set(-0.7, 1.5, 1.0);
    popIn(mortero, lt, p - 0.4); mortero.position.set(0.4, 0, 0.3); popIn(piedra, lt, p - 0.6); piedra.position.set(0.4, lt > p ? 0.35 - 0.2 * easeIn(prog(lt, p, p + 1.5)) : 0.9, 0.4); piedra.scale.setScalar(lt > p ? 1 - 0.7 * prog(lt, p, p + 2) : 1);
    if (lt > p) { show(mano); mano.position.set(0.5 + Math.sin(lt * 9) * 0.12, 1.0, 0.4); mano.rotation.z = -0.4; show(montoncito); montoncito.position.set(0.4, 0.18, 0.3); montoncito.scale.setScalar(0.3 + 0.6 * prog(lt, p, p + 2)); montoncito.scale.y *= 0.4; }
    HP(lt, 1.6, 0.6, -0.5, { shrug: 1 }); pil.scale.setScalar(0.7);
    return cam(lt, d, V(0, 1.1, 0.3), 7.6, 0.8, -0.1, 0.1); },
  atalcada(lt, d, cue) { popIn(frascoT, lt, 0.3); frascoT.position.set(0, 0, 0.4); wobble(frascoT, lt, 0.6);
    const t = C(cue, 't', 1.5); popIn(nubeR, lt, t); nubeR.position.set(0.7, 2.3, 0.2); nubeR.rotation.y = lt * 0.3;
    algodon.forEach((a, i) => { popIn(a, lt, C(cue, 'algodon', 3) + i * 0.12); const ang = i / 5 * 6.28 + lt * 0.4; a.position.set(Math.cos(ang) * 1.3, 1.1 + Math.sin(ang * 2) * 0.2, Math.sin(ang) * 0.6 + 0.3); });
    HP(lt, -1.8, 0.7, 0.5, { nose: 1 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.3, 0.3), 7.6, 0.8, -0.1, 0.1); },
  helio(lt, d, cue) { popIn(helio, lt, C(cue, 't', 1) - 0.2); helio.position.set(0, 2.2, 0); helio.rotation.y = lt * 0.5;
    const v = C(cue, 'vainilla', 2.5), a = C(cue, 'almizcle', 4); popIn(almendra, lt, v - 0.6); almendra.position.set(-0.6, 0.9, 0.9); almendra.rotation.z = 0.4;
    popIn(vainilla, lt, v); vainilla.position.set(1.1, 0.9, 0.6); vainilla.rotation.set(0.3, lt * 0.5, 0.5);
    popIn(almizcle, lt, a); almizcle.position.set(0, 0.7, 1.0);
    HB(lt, -1.5, 0.4, 0.5, { talk: 1 }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.4, 0.3), 7.8, 0.6, -0.1, 0.1); },
  abrazo(lt, d, cue) { const a = C(cue, 'abrazo', 1); HB(lt, -0.45, 0.3, 0.6, { hold: lt > a }); HP(lt, 0.45, 0.3, -0.6, { hold: lt > a }); pil.scale.setScalar(0.8);
    popIn(fraA, lt, C(cue, 't', 2.5)); fraA.position.set(1.6, 0, 0.9); emit(nubeA, lt, { t0: C(cue, 't', 2.5), origin: V(1.6, 1.3, 0.9), dir: V(-0.8, 0.6, 0), speed: 0.4, spread: 0.6, life: 2.2, seed: 6 });
    popIn(sabana, lt, C(cue, 't', 2.5) + 0.3); sabana.position.set(1.6, 0.02, 0.9); popIn(corazon, lt, a + 0.3); corazon.position.set(0, 2.6, 0.3); corazon.scale.setScalar(0.5);
    return cam(lt, d, V(0.2, 1.2, 0.3), 7.0, 0.7, -0.1, 0.1); },
  final(lt, d, cue) { enCuna(lt, 1.0, -0.3); cuna.scale.setScalar(0.8); HB(lt, -1.0, 0.4, 0.4, { point: 1, talk: lt < C(cue, 't', 1) }); HP(lt, -0.1, 0.9, 0.2, { cheer: lt > C(cue, 'infancia', 3) - 0.5 }); pil.scale.setScalar(0.62);
    popIn(fotoInf, lt, C(cue, 'infancia', 3) - 0.3); fotoInf.position.set(-0.2, 2.7, -0.5);
    return cam(lt, d, V(0, 1.2, 0), 7.8, 0.9, 0.12, -0.12); },
};
