
// ================================================================== ¿A qué huele el espacio? (escultura)
ambiente({ cielo: 0x1c1f3d, piso: 0x9a98a8, colinas: [0x6c6a84, 0x5d5b78, 0x77748f, 0x55536e, 0x6a6884], rim: 0xbfd4ff });
scene.fog.near = 18; scene.fog.far = 48;
const stars = makeStars(200, 3);
const bot = reg(makeChar({ color: 0x8e5bd8 }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xff7a5c, color2: 0xfff1e0, s: 0.78 }));
const HB = colocador(bot), HP = colocador(pil, 1.7);
// casco de astronauta pegado al pecho (sigue la columna)
const casco = accesorio(bot, grp(sph(0.78, glassMat(0xdff4ff, 0.25), 40), (() => { const r = tor(0.6, 0.07, COL.BLANCO, 40); r.rotation.x = Math.PI / 2; r.position.y = -0.5; return r; })()), 'chest', 0, 0.36, 0.02);
const mochila = accesorio(bot, box(0.7, 0.8, 0.3, 0xe8e8ee, 0.1), 'spine', 0, 0.2, -0.45);
// estación espacial
const estacion = reg(grp(...(() => { const c = cyl(0.7, 0.7, 2.6, 0xdfe3ea, 32); c.rotation.z = Math.PI / 2; const ps = [-1, 1].map(k => { const p = box(1.6, 0.06, 0.9, 0x2f5fd0, 0.02); p.position.set(k * 2.3, 0, 0); return p; });
  const bar = cyl(0.05, 0.05, 4.6, COL.ACERO, 8); bar.rotation.z = Math.PI / 2; const door = cyl(0.42, 0.42, 0.1, 0x9aa6b2, 28); door.rotation.x = Math.PI / 2; door.position.set(0.4, 0, 0.68); return [c, ...ps, bar, door]; })()));
estacion.position.set(0.9, 2.85, -1.8); estacion.rotation.y = -0.3;
const airlock = reg(grp(box(1.9, 2.6, 0.3, 0xc9ced8, 0.08), (() => { const d = box(1.3, 2.0, 0.1, 0x3a3f55, 0.05); d.position.set(0, -0.2, 0.15); return d; })()));
airlock.position.set(0.4, 1.3, -1.2);
const olorP = reg(makePuff(0x9a8a7a, 9, 0.32, 4)); olorP.scale.setScalar(0.9);
// iconos del olor
const bistec = reg(grp(...(() => { const s = sph(0.55, 0x8a4a2a, 24); s.scale.set(1.25, 0.32, 0.9); const ls = [-0.3, 0, 0.3].map(x => { const l = box(0.08, 0.05, 0.9, 0x3a1a0a, 0.02); l.position.set(x, 0.17, 0); l.rotation.y = 0.5; return l; }); const hb = sph(0.1, 0xf2e6d0, 12); hb.position.set(-0.7, 0, 0); return [s, ...ls, hb]; })()));
const barra = reg(box(1.2, 0.3, 0.3, 0xff7a2a, 0.05));
const chispas = makeEmitter(40, 0xffd23a, 0.05);
const soplete = reg(grp(cyl(0.1, 0.12, 0.8, COL.ACERO, 14), (() => { const n = cyl(0.04, 0.07, 0.3, COL.NEGRO, 10); n.position.y = 0.5; return n; })()));
// vacío: nariz tachada
const nariz = reg(makeNose(0xf2b8a0, 0.8)); const tache = reg(makeX(0xe0342a, 1.2));
// oxígeno pegado al traje
const oxis = []; for (let i = 0; i < 9; i++) { const o = reg(sph(0.11, 0xe0342a, 14)); oxis.push(o); }
// Luna
const crateres = [[-1.8, 0.8, 0.7], [1.6, -0.6, 0.9], [0.3, 1.8, 0.5], [-0.6, -1.4, 0.6]].map(([x, z, r]) => { const c = reg(tor(r, r * 0.18, 0x8e8c9c, 32)); c.rotation.x = Math.PI / 2; c.position.set(x, 0.02, z); c.scale.z = 0.5; return c; });
const polvo = makeEmitter(36, 0x8e8c9c, 0.06);
const tierraLejos = reg(grp(sph(1.1, 0x4a8fe0, 36), (() => { const a = sph(1.12, 0x5cc46a, 20); a.scale.set(0.6, 0.5, 0.4); a.position.set(0.3, 0.3, 0.6); return a; })())); tierraLejos.position.set(-3.5, 6.5, -9);
// galaxia y molécula
const galaxia = makeEmitter(220, 0xc6a8ff, 0.07);
const nubeG = reg(makePuff(0xb79ae8, 10, 0.5, 9));
const formiato = reg(makeMol([[0, 0, 0, 0x333333, 0.24], [0.55, 0.3, 0, 0xe0342a, 0.22], [0.55, -0.45, 0, 0xe0342a, 0.22], [1.1, -0.7, 0, 0x333333, 0.24], [1.65, -0.45, 0, 0x333333, 0.24], [-0.35, 0.35, 0.2, 0xffffff, 0.14], [1.9, -0.1, 0.2, 0xffffff, 0.14]], [[0, 1], [0, 2], [2, 3], [3, 4], [0, 5], [4, 6]]));
const frambuesa = reg(grp(...(() => { const g = []; const r = rng(3); for (let i = 0; i < 22; i++) { const a = r() * 6.28, e = (r() - 0.3) * 1.4; const s = sph(0.12, 0xd8285a, 12); s.position.set(Math.cos(a) * Math.cos(e) * 0.32, Math.sin(e) * 0.36, Math.sin(a) * Math.cos(e) * 0.32); g.push(s); } const h = sph(0.12, 0x4fae4f, 10); h.position.y = 0.42; h.scale.set(1.6, 0.4, 1.6); g.push(h); return g; })()));
const ron = reg(makeVial(0x8a4a1a, 1.2, 0x3a2a24, 'RON'));
// laboratorio
const mesa = reg(grp(box(3.4, 0.16, 1.4, COL.MADERA, 0.04), ...[[-1.5, -0.6], [1.5, -0.6], [-1.5, 0.6], [1.5, 0.6]].map(([x, z]) => { const l = box(0.12, 1.0, 0.12, COL.MADERA, 0.03); l.position.set(x, -0.55, z); return l; })));
mesa.position.set(0.2, 1.08, -0.2);
const matraces = [0x7fd0ff, 0xffb36b, 0xb48cff].map(c => reg(makeFlask(c, 0.8)));
const gotero = reg(cyl(0.05, 0.05, 0.7, COL.BLANCO, 10));
const burbujas = makeEmitter(26, 0xd9f2ff, 0.05);
const palabras = ['CARNE', 'METAL', 'HUMO'].map(w => reg(bubble(w, 1.25)));
const olorFrasco = reg(makePuff(0xa89a8a, 7, 0.22, 2));
// transbordador y rosa
const nave = reg(grp(...(() => { const b = cyl(0.42, 0.42, 2.4, 0xf2f2f2, 32); const n = mesh(new THREE.ConeGeometry(0.42, 0.7, 32), 0xf2f2f2); n.position.y = 1.55; const t = box(0.08, 0.8, 0.7, 0xf2f2f2, 0.03); t.position.set(0, -0.8, -0.35);
  const w = box(1.9, 0.08, 1.0, 0xf2f2f2, 0.03); w.position.set(0, -0.7, 0.05); const win = box(0.36, 0.2, 0.05, 0x2a3550, 0.04); win.position.set(0, 1.05, 0.4); const tq = cyl(0.36, 0.36, 2.0, 0xe07a2a, 28); tq.position.set(0, -0.1, -0.62); return [b, n, t, w, win, tq]; })()));
const fuego = reg(makeFlame(1.3)); const humo = makeEmitter(40, 0xd8d4e0, 0.16);
const rosaT = reg(makeRose(0xf06a9a, 1.2)), rosaO = reg(makeRose(0xd06ae0, 1.2));
const capsula = reg(grp(cyl(0.55, 0.55, 1.9, glassMat(0xe6f6ff, 0.22), 32), (() => { const b = cyl(0.6, 0.6, 0.12, COL.ACERO, 32); b.position.y = -0.95; return b; })()));
const tagT = reg(bubble('TIERRA', 0.95)), tagO = reg(bubble('ÓRBITA', 0.95, '#e9dcff'));
const puffT = reg(makePuff(0xf7a8c8, 6, 0.2, 5)), puffO = reg(makePuff(0xc9a8f0, 6, 0.2, 6));
const frasco = reg(makeVial(0xd06ae0, 1.25, COL.ORO, 'ROSA')); const flujo = makeEmitter(40, 0xd9b8ff, 0.06);

const flota = (lt, k = 0) => Math.sin(lt * 1.6 + k) * 0.12;
const SCENES = {
  gancho(lt, d, cue) { show(stars, estacion); casco.visible = mochila.visible = true;
    HB(lt, -0.4, 0.4, 0.25, { look: [0.6, 0.3], nose: lt > C(cue, 'feo', 2) }); bot.position.y += 0.35 + flota(lt); bot.rotation.z = Math.sin(lt * 0.9) * 0.08;
    if (lt > C(cue, 'feo', 2)) { show(olorP); olorP.position.set(0.5, 1.9 + flota(lt, 1), 0.6); olorP.scale.setScalar(0.9 * easeOut(prog(lt, C(cue, 'feo', 2), C(cue, 'feo', 2) + 0.6))); }
    return cam(lt, d, V(0.2, 1.6, 0), 8.2, 0.6, -0.25, 0.1); },
  traje(lt, d, cue) { show(stars, airlock); casco.visible = mochila.visible = true;
    const w = easeIO(prog(lt, 0.2, 2.2)); HB(lt, lerp(1.8, 0.4, w), lerp(1.4, 0.2, w), -0.4 + w * 0.4, { walk: w < 1 });
    const t = C(cue, 't', 2); if (lt > t) { show(olorP); olorP.position.set(0.4, 1.4, 0.5); olorP.rotation.y = lt * 0.4; olorP.scale.setScalar(easeOut(prog(lt, t, t + 0.6))); }
    HP(lt, -1.5, 0.6, 0.5, { nose: lt > t + 0.4, look: [0.7, 0] });
    return cam(lt, d, V(-0.3, 1.2, 0.3), 8, 0.9, 0.2, -0.05); },
  olor(lt, d, cue) { show(stars); HB(lt, -1.15, 0.2, 0.45, { point: 1, talk: 1 });
    const a = C(cue, 'carne', 0.6), b = C(cue, 'metal', 1.6), c = C(cue, 't', 2.6);
    popIn(bistec, lt, a); bistec.position.set(0.15, 1.4, 0.3); bistec.rotation.set(0.5, lt * 0.5, 0);
    popIn(barra, lt, b); barra.position.set(1.0, 2.3, 0); barra.rotation.set(0.3, lt * 0.4, 0.2);
    if (lt > c) { show(soplete); soplete.position.set(1.4, 0.7, 0.4); soplete.rotation.z = 0.6; emit(chispas, lt, { t0: c, origin: V(1.1, 1.15, 0.45), dir: V(-0.3, 1, 0.3), speed: 2.2, spread: 1.2, life: 0.6, grav: 4, seed: 3 }); }
    return cam(lt, d, V(0, 1.4, 0), 8, 0.8, -0.12, 0.12); },
  vacio(lt, d, cue) { show(stars); casco.visible = mochila.visible = true; HB(lt, -0.9, 0.3, 0.3, { shrug: 1 }); bot.position.y += 0.3 + flota(lt);
    show(nariz); nariz.position.set(1.0, 1.0 + flota(lt, 2), 0.2); nariz.rotation.y = -0.5; popIn(tache, lt, C(cue, 't', 1.5)); tache.position.set(1.0, 1.4, 0.7);
    return cam(lt, d, V(0, 1.5, 0), 7.6, 0.6, 0.15, -0.1); },
  teoria(lt, d, cue) { show(stars, airlock); casco.visible = mochila.visible = true; HB(lt, 0, 0.6, 0, { look: [0, -0.5] });
    const t = C(cue, 't', 2.5); oxis.forEach((o, i) => { const a = i / 9 * 6.28, y = 0.6 + (i % 3) * 0.45; const base = V(Math.cos(a) * 0.55, y, 0.6 + Math.sin(a) * 0.4);
      if (lt < C(cue, 'pegados', 1) + i * 0.08) { o.visible = false; return; } show(o);
      if (lt < t) { o.position.copy(base); o.scale.setScalar(spring(prog(lt, C(cue, 'pegados', 1) + i * 0.08, C(cue, 'pegados', 1) + i * 0.08 + 0.4))); }
      else { const p = easeOut(prog(lt, t, t + 1.2)); o.position.copy(base).add(V(Math.cos(a) * p * 0.8, p * 0.9, Math.sin(a) * p * 0.4 + 0.3)); o.scale.setScalar(1 - p * 0.7); } });
    if (lt > t + 0.4) { show(olorP); olorP.position.set(0.7, 2.7, 1.0); olorP.scale.setScalar(0.8 * easeOut(prog(lt, t + 0.4, t + 1.2))); }
    return cam(lt, d, V(0, 1.3, 0.6), 6.8, 0.6, -0.15, 0.15); },
  luna(lt, d, cue) { show(stars, tierraLejos, ...crateres); casco.visible = mochila.visible = true; const w = lt * 0.45;
    HB(lt, lerp(-1.8, 1.0, clamp(w / 2.4)), 0.2, Math.PI / 2 - 0.4, { walk: 1 }); emit(polvo, lt, { origin: V(bot.position.x, 0.08, 0.25), dir: V(-0.5, 1, 0), speed: 0.9, spread: 0.9, life: 0.9, grav: 1.2, seed: 2 });
    if (lt > C(cue, 't', 2)) { show(olorP); olorP.position.set(bot.position.x - 0.6, 0.9, 0.5); olorP.scale.setScalar(0.7 * easeOut(prog(lt, C(cue, 't', 2), C(cue, 't', 2) + 0.6))); }
    return cam(lt, d, V(0, 1.3, 0), 9, 1.4, -0.3, 0.1); },
  galaxia(lt, d, cue) { show(stars); HP(lt, -1.15, 1.2, 0.5, { look: [0.6, 0.6] }); pil.scale.setScalar(0.7);
    show(galaxia); { const n = 220, r = rng(4), m4 = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const arm = i % 2, u = r(), a = u * 7 + arm * Math.PI + lt * 0.25, R = 0.2 + u * 2.4; m4.makeTranslation(Math.cos(a) * R + (r() - 0.5) * 0.3, 3.3 + Math.sin(a) * R * 0.42 + (r() - 0.5) * 0.2, -2.2 + (r() - 0.5) * 0.3); galaxia.setMatrixAt(i, m4); } galaxia.instanceMatrix.needsUpdate = true; }
    const t = C(cue, 't', 1.5); popIn(nubeG, lt, t - 0.5); nubeG.position.set(0.6, 1.6, 0.3); popIn(formiato, lt, t); formiato.position.set(-0.2, 1.7, 0.8); formiato.rotation.y = lt * 0.6;
    const f = C(cue, 'frambuesa', 3.5); popIn(ron, lt, f - 0.7); ron.position.set(1.3, 0, 0.8); popIn(frambuesa, lt, f); frambuesa.position.set(0.3, 0.45, 1.3);
    return cam(lt, d, V(0, 1.7, 0), 9, 0.7, -0.1, 0.12); },
  quimico(lt, d, cue) { show(mesa); HB(lt, -1.35, 0.8, 0.4, { talk: 1 }); HP(lt, 1.55, 0.8, -0.4, { hold: 1 }); pil.scale.setScalar(0.78);
    matraces.forEach((m, i) => { popIn(m, lt, 0.3 + i * 0.2); m.position.set(-0.6 + i * 0.8, 1.16, 0.1); });
    emit(burbujas, lt, { t0: C(cue, 'olor', 2), origin: V(0.2, 1.5, 0.1), dir: V(0, 1, 0), speed: 0.6, spread: 0.5, life: 1.4, seed: 5 });
    return cam(lt, d, V(0, 1.4, 0), 8, 1.0, 0.12, -0.12); },
  palabras(lt, d, cue) { show(mesa); HB(lt, -1.35, 0.8, 0.35, { talk: 1 }); HP(lt, 1.55, 0.8, -0.4, { think: 1 }); pil.scale.setScalar(0.78);
    const m = matraces[1]; show(m); m.position.set(0.5, 1.16, 0.4);
    palabras.forEach((p, i) => { const a = 0.3 + i * 0.7; if (lt < a) { p.visible = false; return; } show(p); const k = easeIO(prog(lt, a + 0.6, a + 1.6));
      p.position.copy(lerpV(V(-0.9 + i * 0.1, 2.6 + i * 0.35, 0.8), V(0.5, 1.9, 0.4), k)); p.scale.setScalar((1 - k * 0.9) * spring(prog(lt, a, a + 0.4))); });
    if (lt > 2.6) { show(olorFrasco); olorFrasco.position.set(0.5, 2.3, 0.4); olorFrasco.scale.setScalar(easeOut(prog(lt, 2.6, 3.2))); }
    return cam(lt, d, V(0, 1.5, 0), 8, 0.9, -0.1, 0.1); },
  rosa(lt, d, cue) { show(stars); const t = C(cue, 't', 1.5), up = easeIn(prog(lt, C(cue, 'nave', 3), d + 0.6));
    show(nave); nave.position.set(0.6, 1.6 + up * 6, -0.6); nave.rotation.y = 0.5;
    if (up > 0) { show(fuego); fuego.position.set(0.6, 0.15 + up * 6, -0.6); fuego.rotation.x = Math.PI; flicker(fuego, lt); emit(humo, lt, { t0: C(cue, 'nave', 3), origin: V(0.6, 0.2 + up * 6, -0.6), dir: V(0, -0.2, 0), speed: 1.2, spread: 1.6, life: 1.3, grow: 1, seed: 8 }); }
    popIn(capsula, lt, t - 0.4); capsula.position.set(-1.2, 1.0, 0.6); popIn(rosaT, lt, t); rosaT.position.set(-1.2, 0.15, 0.6); rosaT.rotation.y = lt * 0.5;
    HP(lt, -2.4, 0.9, 0.6, { cheer: lt > t + 0.5 }); pil.scale.setScalar(0.72);
    return cam(lt, d, V(-0.3, 1.8, 0), 9, 0.6, -0.15, 0.15); },
  cambio(lt, d, cue) { show(stars, rosaT, rosaO); rosaT.position.set(-1.0, 0, 0.4); rosaO.position.set(1.0, 0.6 + flota(lt), 0.4); rosaO.rotation.set(Math.sin(lt) * 0.3, lt * 0.6, Math.sin(lt * 0.8) * 0.3);
    popIn(tagT, lt, 0.4); tagT.position.set(-1.0, 2.25, 0.4); popIn(tagO, lt, 0.8); tagO.position.set(1.0, 2.85, 0.4);
    const t = C(cue, 't', 1.5); popIn(puffT, lt, t); puffT.position.set(-1.0, 1.6 + Math.sin(lt) * 0.1, 0.9); popIn(puffO, lt, t + 0.2); puffO.position.set(1.0, 2.2 + flota(lt, 2), 0.9);
    HB(lt, 0, -0.6, 0, { look: [Math.sin(lt * 1.5), 0.3], shrug: lt > C(cue, 'tierra', 3) });
    return cam(lt, d, V(0, 1.4, 0), 8.6, 0.9, -0.1, 0.1); },
  perfume(lt, d, cue) { show(stars, rosaO); rosaO.position.set(-1.1, 0.7 + flota(lt), 0.2); rosaO.rotation.y = lt * 0.6;
    const c = C(cue, 'captura', 0.6); emit(flujo, lt, { t0: c, origin: V(-1.0, 2.0, 0.3), dir: V(1, -0.5, 0.2), speed: 1.4, spread: 0.25, life: 1.4, seed: 6 });
    popIn(frasco, lt, C(cue, 't', 2)); frasco.position.set(0.25, 0, 0.6); wobble(frasco, lt, C(cue, 't', 2) + 0.3);
    HB(lt, 1.3, 0.1, -0.5, { cheer: lt > C(cue, 't', 2) + 0.3, look: [-0.7, 0] });
    return cam(lt, d, V(0.1, 1.3, 0), 8, 0.8, 0.1, -0.1); },
  final(lt, d, cue) { show(stars, frasco, tierraLejos); frasco.position.set(-0.1, 0, 0.9); casco.visible = true;
    HB(lt, -1.0, 0.2, 0.3, { point: 1, talk: lt < C(cue, 't', 2) }); HP(lt, 1.2, 0.3, -0.4, { jump: lt > C(cue, 'pondrias', 3) - 0.3, wave: lt < C(cue, 'pondrias', 3) - 0.3 }); pil.scale.setScalar(0.78);
    return cam(lt, d, V(0.05, 1.3, 0.4), 7.6, 0.9, 0.2, -0.15); },
};
