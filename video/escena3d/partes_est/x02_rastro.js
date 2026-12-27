
// ================================================================== Puedes rastrear como perro (escultura)
ambiente({ cielo: 0xdcecea, piso: 0xa9c987, colinas: [0x8fbf73, 0x7fb366, 0x9cc985, 0x74a95d, 0x8abb6f], rim: 0xfff4d8 });
const bot = reg(makeChar({ color: 0x3f8fe0 }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xff6fa0, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 1.3);
const venda = accesorio(bot, box(1.0, 0.22, 0.75, 0x2a2a3a, 0.08), 'chest', 0, 0.08, 0.0, { k: 0.34, dz: 0.01 }); if (bot.userData.P.humano) venda.scale.z *= 1.45;
const orejeras = accesorio(bot, grp(...[-1, 1].map(k => { const e = sph(0.17, 0xe0342a, 16); e.position.x = k * 0.52; return e; }), mesh(new THREE.TorusGeometry(0.52, 0.04, 8, 24, Math.PI), 0x2a2a3a)), 'chest', 0, 0.12, 0);
// perro
function makeDog(c = 0xc8874a) {
  const g = new THREE.Group(); const b = sph(0.5, c, 28); b.scale.set(1.5, 0.85, 0.85); b.position.y = 0.75; const h = sph(0.36, c, 24); h.position.set(0.75, 1.15, 0);
  const sn = box(0.36, 0.24, 0.3, 0xe0b07a, 0.1); sn.position.set(1.08, 1.05, 0); const n = sph(0.09, COL.NEGRO, 14); n.position.set(1.27, 1.12, 0);
  const ears = [-1, 1].map(k => { const e = sph(0.17, 0x8a5a2a, 14); e.scale.set(0.6, 1.3, 0.4); e.position.set(0.62, 1.05, k * 0.3); e.rotation.x = k * 0.3; return e; });
  const eyes = [-1, 1].map(k => { const e = sph(0.06, COL.NEGRO, 10); e.position.set(0.98, 1.25, k * 0.14); return e; });
  const legs = [[0.45, 0.25], [0.45, -0.25], [-0.45, 0.25], [-0.45, -0.25]].map(([x, z]) => { const l = cyl(0.09, 0.09, 0.5, c, 10); l.position.set(x, 0.25, z); return l; });
  const tail = tube([[-0.7, 0.85, 0], [-0.95, 1.05, 0], [-1.05, 1.3, 0]], 0.06, c); const tg = new THREE.Group(); tg.add(tail);
  g.add(b, h, sn, n, ...ears, ...eyes, ...legs, tg); g.userData.tail = tg; g.userData.legs = legs; keep(tg, ...legs); return g;
}
const perro = reg(makeDog());
const huellas = []; for (let i = 0; i < 8; i++) { const f = reg(sph(0.08, 0x7a5a3a, 10)); f.scale.set(1, 0.25, 1.2); huellas.push(f); }
// rastro de chocolate en zigzag
const trazo = t => V(lerp(-2.6, 2.6, t), 0.03, 0.6 + Math.sin(t * Math.PI * 3) * 0.55);
const gotas = []; for (let i = 0; i < 26; i++) { const g = reg(sph(0.09, 0x5a2e14, 10)); g.scale.set(1.3, 0.3, 1.0); gotas.push(g); }
const choco = reg(grp(box(0.9, 0.12, 0.5, 0x5a2e14, 0.03), ...[0, 1, 2].map(i => { const c = box(0.26, 0.06, 0.2, 0x6a3a1c, 0.03); c.position.set(-0.3 + i * 0.3, 0.08, 0); return c; })));
const metros = reg(makeSign('10 METROS', 1.4, '#fff8ec'));
const n32 = reg(bigText('32', 1.2, '#241a14', '#fff8ec'));
const minis = [0, 1, 2].map(i => reg(makeChar({ tipo: i === 1 ? 'frasco' : 'pildora', color: [0xffb347, 0x6ac0a0, 0xb48cff][i], color2: 0xfff1e0, s: 0.5 })));
const marcas = [reg(makeCheck()), reg(makeCheck()), reg(makeX())];
const olf = makeEmitter(24, 0xc28a5a, 0.05);
// nariz gigante con tapón
const narizG = reg(makeNose(0xf2b8a0, 2.0)); const tapon = reg(cyl(0.16, 0.12, 0.3, COL.MADERA, 16));
const flechaI = reg(makeArrow(0x3f8fe0, 0.6, 0.12)), flechaD = reg(makeArrow(0x3f8fe0, 0.6, 0.12));
// práctica
const reloj = reg(makeClock()); const lineas = [0, 1, 2].map(i => reg(box(0.6, 0.06, 0.06, COL.BLANCO, 0.02)));
const pesa = reg(grp(cyl(0.04, 0.04, 1.4, COL.ACERO, 10), ...[-1, 1].map(k => { const s = sph(0.22, 0x2a2a3a, 16); s.position.y = k * 0.7; return s; })));
pesa.rotation.z = Math.PI / 2;
// estela de barco
const agua = reg(cyl(3.2, 3.2, 0.04, 0x6fb6e0, 48)); agua.scale.z = 0.6;
const barco = reg(grp(...(() => { const h = box(1.4, 0.35, 0.55, 0xf2f2f2, 0.12); h.position.y = 0.2; const c = box(0.5, 0.35, 0.4, 0xe0342a, 0.06); c.position.set(-0.2, 0.55, 0); const p = mesh(new THREE.ConeGeometry(0.28, 0.5, 4), 0xf2f2f2); p.rotation.z = -Math.PI / 2; p.position.set(0.85, 0.2, 0); p.scale.z = 0.7; return [h, c, p]; })()));
const espuma = makeEmitter(60, 0xffffff, 0.07);
const rastroRosa = makeEmitter(60, 0xff9ec4, 0.06);
const fra1 = reg(makeVial(0xff6fa0, 1.1, COL.ORO, 'LARGA')), fra2 = reg(makeVial(0x6ac0a0, 1.1, COL.ORO, 'CORTA'));
const cinta1 = makeEmitter(50, 0xff9ec4, 0.06), cinta2 = makeEmitter(20, 0x9fe0c8, 0.06);
// cuarto cerrado
const cuarto = reg(grp(...(() => { const f = box(4.2, 3.0, 0.15, 0xe9dccb, 0.05); f.position.set(0, 1.5, -1.0); const l = box(0.15, 3.0, 2.4, 0xe9dccb, 0.05); l.position.set(-2.1, 1.5, 0.1); const r = l.clone(); r.position.x = 2.1; const t = box(4.2, 0.15, 2.4, 0xe9dccb, 0.05); t.position.set(0, 3.0, 0.1); return [f, l, r, t]; })()));
const nubeFuerte = reg(makePuff(0xff9ec4, 12, 0.45, 3));

const SCENES = {
  gancho(lt, d, cue) { show(perro); perro.position.set(1.2, 0, -0.3); perro.rotation.y = -0.4; perro.userData.tail.rotation.x = Math.sin(lt * 12) * 0.5; perro.position.y = Math.abs(Math.sin(lt * 3)) * 0.04;
    gotas.slice(0, 12).forEach((g, i) => { show(g); g.position.copy(trazo(0.42 + i * 0.03)).add(V(0, 0, -0.9)); });
    HB(lt, -1.1, 0.5, 0.3, { look: [0.8, 0], point: lt > C(cue, 'tu', 2.5) ? -1 : 0, cheer: lt > C(cue, 'tu', 2.5) + 0.6 });
    return cam(lt, d, V(0.1, 1.2, 0), 8.2, 1.1, -0.15, 0.12); },
  experimento(lt, d, cue) { const t = C(cue, 'vendas', 2); HB(lt, 0, 0.4, 0, { scared: lt > t && lt < t + 0.8, shrug: lt > t + 0.8 }); venda.visible = lt > t - 0.4; orejeras.visible = lt > t;
    popIn(n32, lt, t + 0.5); n32.position.set(1.4, 2.1, 0.2);
    return cam(lt, d, V(0.2, 1.4, 0.4), 6.5, 0.5, -0.1, 0.1, 40, 0.15); },
  chocolate(lt, d, cue) { const t = C(cue, 't', 1);
    gotas.forEach((g, i) => { const a = t + i * 0.06; if (lt < a) { g.visible = false; return; } show(g); g.position.copy(trazo(i / 25)); g.scale.copy(g.userData.s0).multiplyScalar(spring(prog(lt, a, a + 0.3))); });
    popIn(choco, lt, t - 0.4); choco.position.set(-2.4, 0.9, 0.9); choco.rotation.set(0.4, 0.3, -0.5);
    popIn(metros, lt, C(cue, 'metros', 2.6)); metros.position.set(1.4, 0, -0.5); metros.rotation.y = -0.3;
    return cam(lt, d, V(0, 0.6, 0.6), 8.2, 2.2, -0.1, 0.1); },
  resultado(lt, d, cue) { const t = C(cue, 't', 1); minis.forEach((m, i) => { const x = -1.6 + i * 1.6; m.position.set(x, 0, 0.3); actua(m, lt, { seed: i, cheer: i !== 2 && lt > t + i * 0.2, shrug: i === 2 && lt > t + 0.4 }); m.visible = true;
      popIn(marcas[i], lt, t + i * 0.25); marcas[i].position.set(x, 1.65, 0.5); });
    gotas.forEach((g, i) => { show(g); g.position.copy(trazo(i / 25)); });
    return cam(lt, d, V(0, 1.0, 0.3), 7.6, 1.6, -0.1, 0.1); },
  zigzag(lt, d, cue) { gotas.forEach((g, i) => { show(g); g.position.copy(trazo(i / 25)); });
    const u = clamp(lt / (d + 0.3)) * 0.85 + 0.05; const p = trazo(u), q = trazo(u + 0.01); venda.visible = true;
    HB(lt, p.x, p.z, Math.atan2(q.x - p.x, q.z - p.z), { walk: 1, bow: 1 });
    emit(olf, lt, { origin: V(p.x, 0.15, p.z), dir: V(0, 1, 0), speed: 0.8, spread: 0.6, life: 0.8, seed: 3 });
    return cam(lt, d, V(p.x * 0.6, 1.0, 0.5), 8.2, 2.2, -0.05, 0.05); },
  fosas(lt, d, cue) { show(narizG); narizG.position.set(-0.4, 0.15, -0.3); narizG.rotation.y = 0.2; narizG.scale.setScalar(0.8);
    const tp = C(cue, 'tapada', 0.8); popIn(tapon, lt, tp); tapon.position.set(-0.3, 0.32, 0.95); tapon.rotation.x = Math.PI / 2 + 0.2;
    const t = C(cue, 't', 2.5); if (lt > t) { [flechaI, flechaD].forEach((f, k) => { show(f); const s = k ? 1 : -1; f.position.set(s * 1.9, 0.4 + Math.sin(lt * 4) * 0.05, 1.0); f.rotation.set(0, k ? Math.PI : 0, 0); f.scale.setScalar(spring(prog(lt, t, t + 0.4))); }); }
    HP(lt, 1.55, 0.3, -0.5, { talk: 1 });
    return cam(lt, d, V(0.3, 1.2, 0.3), 7.6, 0.9, -0.15, 0.1); },
  practica(lt, d, cue) { gotas.forEach((g, i) => { show(g); g.position.copy(trazo(i / 25)); }); venda.visible = true;
    const t = C(cue, 't', 1); const sp = lt < C(cue, 'rapido', 2.5) ? 0.12 : 0.32; const u = clamp(0.1 + (lt * sp) % 0.8); const p = trazo(u), q = trazo(u + 0.01);
    HB(lt * (sp > 0.2 ? 1.8 : 1), p.x, p.z, Math.atan2(q.x - p.x, q.z - p.z), { walk: 1, bow: 0.6 });
    popIn(reloj, lt, t); reloj.position.set(0, 3.0, -0.5); reloj.userData.set(lt * 2);
    if (sp > 0.2) lineas.forEach((l, i) => { show(l); l.position.set(p.x - 0.8, 0.6 + i * 0.35, p.z); });
    return cam(lt, d, V(0, 1.4, 0.5), 9, 1.6, -0.05, 0.05); },
  entrenar(lt, d, cue) { show(narizG, pesa); narizG.position.set(0, 0.1 + Math.abs(Math.sin(lt * 3)) * 0.15, 0); narizG.scale.setScalar(0.55);
    pesa.position.set(0, 1.9 + Math.abs(Math.sin(lt * 3)) * 0.3, 0.3);
    HB(lt, -1.7, 0.5, 0.5, { cheer: lt > C(cue, 'entrenamos', 2) }); HP(lt, 1.7, 0.5, -0.5, { point: -1 });
    return cam(lt, d, V(0, 1.4, 0.3), 8.2, 0.8, -0.1, 0.1); },
  estela(lt, d, cue) { show(agua); agua.position.set(0, 0.02, -0.2); const x = lerp(-2.2, 2.6, prog(lt, 0, d + 1));
    show(barco); barco.position.set(x, 0.04 + Math.sin(lt * 3) * 0.03, -0.3); barco.rotation.z = Math.sin(lt * 2) * 0.04;
    emit(espuma, lt, { origin: V(x - 0.7, 0.08, -0.3), dir: V(-1, 0.05, 0), speed: 0.6, spread: 1.0, life: 2.4, seed: 4, box: V(0.1, 0, 0.3) });
    HB(lt, -1.3, 1.6, 0.4, { point: 1 });
    return cam(lt, d, V(0, 0.8, 0.4), 8.4, 2.4, -0.1, 0.1); },
  pasa(lt, d, cue) { const x = lerp(2.6, -2.6, prog(lt, 0.2, d + 0.2)); HP(lt, x, 0.9, -Math.PI / 2, { walk: 1 });
    emit(rastroRosa, lt, { origin: V(x, 1.0, 0.9), dir: V(0, 0.2, 0), speed: 0.15, spread: 1.2, life: 2.6, seed: 2, box: V(0.3, 0.8, 0.3) });
    HB(lt, 0, -0.4, 0, { look: [-x / 2.6, 0], nose: lt > 1.4 });
    return cam(lt, d, V(0, 1.2, 0.3), 7.6, 0.9, -0.05, 0.05); },
  larga(lt, d, cue) { popIn(fra1, lt, 0.2); fra1.position.set(-1.2, 0, 0.2); popIn(fra2, lt, 0.4); fra2.position.set(1.2, 0, 0.2);
    emit(cinta1, lt, { t0: C(cue, 't', 1), origin: V(-1.2, 1.4, 0.2), dir: V(0.2, 1, 0.4), speed: 0.9, spread: 0.6, life: 2.8, seed: 3 });
    emit(cinta2, lt, { t0: C(cue, 'piel', 2.5), origin: V(1.2, 0.8, 0.3), dir: V(0, 0.3, 0.4), speed: 0.15, spread: 1.0, life: 1.0, seed: 4 });
    HB(lt, 0, 1.4, 0, { look: [Math.sin(lt * 2), 0.3] }); bot.scale.setScalar(0.7);
    return cam(lt, d, V(0, 1.4, 0.3), 8, 1.0, -0.1, 0.1); },
  cuidado(lt, d, cue) { show(cuarto); const t = C(cue, 'fuerte', 1); HP(lt, -0.9, 0.2, 0.3, { cheer: lt < t + 0.5 });
    if (lt > t) { show(nubeFuerte); nubeFuerte.position.set(-0.6, 1.6, 0.3); nubeFuerte.scale.setScalar(0.4 + 1.4 * easeOut(prog(lt, t, t + 1.4))); nubeFuerte.rotation.y = lt * 0.3; }
    HB(lt, 1.0, 0.2, -0.3, { scared: lt > C(cue, 't', 2.5), look: [-0.8, 0] });
    return cam(lt, d, V(0, 1.4, 0.3), 7.2, 0.6, -0.08, 0.08); },
  final(lt, d, cue) { const t = C(cue, 't', 2); const x = lerp(-3.2, -1.2, easeOut(prog(lt, 0.2, 2.2))); HP(lt, x, 0.2, Math.PI / 2 * (1 - prog(lt, 2.0, 2.6)), { walk: lt < 2.2, wave: lt > 2.6 });
    emit(rastroRosa, lt, { origin: V(x, 1.0, 0.2), dir: V(0, 0.2, 0), speed: 0.15, spread: 1.2, life: 2.0, seed: 5, box: V(0.3, 0.8, 0.3) });
    HB(lt, 0.9, 0.3, lt < t ? Math.PI * 0.85 : lerp(Math.PI * 0.85, -0.6, easeOut(prog(lt, t, t + 0.8))), { nose: lt < t, cheer: lt > t + 0.8 });
    show(perro); perro.position.set(2.2, 0, -0.6); perro.rotation.y = -2.2; perro.userData.tail.rotation.x = Math.sin(lt * 12) * 0.5;
    return cam(lt, d, V(0, 1.2, 0), 8.6, 1.0, 0.1, -0.1); },
};
