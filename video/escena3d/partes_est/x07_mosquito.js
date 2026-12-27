
// ================================================================== Gatos y mosquitos (escultura)
ambiente({ cielo: 0xe6e0f4, piso: 0xd8d0e6, colinas: [0xb8acd6, 0xc6bce0, 0xa89cc8, 0xbcb0da, 0xb0a4d0], rim: 0xfff0e0 });
const bot = reg(makeChar({ color: 0x2fa58a }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0xff7a5c, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 0.4);
function makeGato(c = 0xf0a050, s = 1) { const g = new THREE.Group(); const cuerpo = new THREE.Group(); g.add(cuerpo);
  const b = sph(0.5 * s, c, 32); b.scale.set(1.45, 0.85, 0.85); b.position.y = 0.55 * s; const pz = sph(0.3 * s, 0xfff1e0, 18); pz.scale.set(0.6, 0.8, 0.9); pz.position.set(0.45 * s, 0.5 * s, 0);
  const cab = new THREE.Group(); cab.position.set(0.72 * s, 0.95 * s, 0); const h = sph(0.36 * s, c, 28); h.scale.set(1, 0.9, 1.05);
  const orejas = [-1, 1].map(k => { const o = mesh(new THREE.ConeGeometry(0.13 * s, 0.26 * s, 4), c); o.position.set(0, 0.32 * s, k * 0.2 * s); o.rotation.x = k * -0.3; return o; });
  const ojos = [-1, 1].map(k => { const o = sph(0.075 * s, 0xfff8ec, 12); o.position.set(0.28 * s, 0.07 * s, k * 0.14 * s); const p = sph(0.045 * s, 0x241a14, 10); p.scale.set(0.5, 1, 1); p.position.set(0.34 * s, 0.07 * s, k * 0.14 * s); return [o, p]; }).flat();
  const nariz = sph(0.04 * s, 0xf28cb8, 8); nariz.position.set(0.36 * s, -0.04 * s, 0);
  const bigotes = [-1, 1].flatMap(k => [0.03, -0.03].map(dy => tube([[0.3 * s, -0.05 * s + dy, k * 0.1 * s], [0.38 * s, -0.04 * s + dy * 2, k * 0.42 * s]], 0.008 * s, 0x241a14)));
  cab.add(h, ...orejas, ...ojos, nariz, ...bigotes);
  const patas = [[0.45, 0.2], [0.45, -0.2], [-0.45, 0.2], [-0.45, -0.2]].map(([x, z]) => { const l = cyl(0.09 * s, 0.09 * s, 0.4 * s, c, 10); l.position.set(x * s, 0.2 * s, z * s); return l; });
  const cola = new THREE.Group(); cola.position.set(-0.68 * s, 0.6 * s, 0); cola.add(tube([[0, 0, 0], [-0.25 * s, 0.25 * s, 0], [-0.2 * s, 0.6 * s, 0], [-0.05 * s, 0.78 * s, 0]], 0.065 * s, c));
  cuerpo.add(b, pz, cab, ...patas, cola); g.userData = { cuerpo, cab, cola }; keep(cuerpo, cab, cola); return g; }
const gato = reg(makeGato(0xf0a050, 0.7)); const gatoG = (lt, x, z, ry, o = {}) => { show(gato); gato.position.set(x, 0, z); gato.rotation.y = ry - 0.75; const u = gato.userData; u.cola.rotation.z = Math.sin(lt * 2.5) * 0.3;
  if (o.rueda) { u.cuerpo.rotation.x = Math.sin(lt * 6) * 0.9; u.cuerpo.position.y = 0.1 * Math.abs(Math.sin(lt * 6)); u.cab.rotation.z = Math.sin(lt * 6 + 1) * 0.3; } else { u.cuerpo.rotation.x = 0; u.cuerpo.position.y = 0; }
  if (o.frota) { u.cab.rotation.x = Math.sin(lt * 8) * 0.35; u.cab.rotation.z = -0.3; } else if (!o.rueda) { u.cab.rotation.set(0, Math.sin(lt * 0.8) * 0.2, 0); } };
function makeHierba(s = 1) { const g = new THREE.Group(); g.add(lathe([[0.001, 0], [0.3 * s, 0], [0.38 * s, 0.42 * s], [0.42 * s, 0.45 * s], [0.42 * s, 0.52 * s], [0.001, 0.52 * s]], 0x7a8cc8));
  for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 0.1 + (i % 3) * 0.08; const h = sph(0.15 * s, i % 2 ? 0x6cb85a : 0x5aa84a, 14); h.scale.set(1, 0.18, 0.75); h.position.set(Math.cos(a) * r * s, (0.62 + i * 0.05) * s, Math.sin(a) * r * s); h.rotation.set(0, -a, 0.4); g.add(h); }
  const fl = sph(0.08 * s, 0xd8c8f0, 10); fl.position.y = 1.25 * s; g.add(fl); return g; }
const hierba = reg(makeHierba(1.3));
function makeMosquito(s = 1) { const g = new THREE.Group(); const b = sph(0.12 * s, 0x5a4a44, 14); b.scale.set(2.4, 0.6, 0.6); const c = sph(0.08 * s, 0x5a4a44, 12); c.position.x = 0.3 * s;
  const pico = cyl(0.008 * s, 0.008 * s, 0.25 * s, 0x241a14, 6); pico.rotation.z = Math.PI / 2 + 0.4; pico.position.set(0.46 * s, -0.05 * s, 0);
  const patas = [-1, 0, 1].flatMap(i => [-1, 1].map(k => tube([[i * 0.1 * s, 0, 0], [i * 0.15 * s, -0.05 * s, k * 0.2 * s], [i * 0.24 * s, -0.12 * s, k * 0.36 * s]], 0.01 * s, 0x241a14)));
  const alas = [-1, 1].map(k => { const a = sph(0.15 * s, glassMat(0xffffff, 0.45), 12); a.scale.set(1.4, 0.06, 0.5); a.position.set(-0.02 * s, 0.08 * s, k * 0.13 * s); return a; }); g.add(b, c, pico, ...patas, ...alas); g.userData.alas = alas; keep(...alas); return g; }
const moscos = Array.from({ length: 6 }, () => reg(makeMosquito(0.75)));
const zumba = (m, lt, x, y, z, k = 0, ry = 0) => { show(m); m.position.set(x + Math.sin(lt * 3.3 + k) * 0.15, y + Math.sin(lt * 4.1 + k * 2) * 0.12, z); m.rotation.y = ry; m.userData.alas.forEach((w, j) => w.rotation.x = Math.sin(lt * 70 + j * 3) * 0.6); };
const huye = (m, lt, t0, x0, y0, k) => { const p = easeIn(prog(lt, t0, t0 + 1.2)); zumba(m, lt, x0 + Math.sign(x0 || 1) * p * 3, y0 + p * 1.5, 0.2, k, x0 < 0 ? Math.PI : 0); };
const corazones = makeEmitter(16, 0xf28cb8, 0.08);
const nepeta = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.42, 0.25, 0, 0x333333, 0.2], [0.84, 0, 0, 0x333333, 0.2], [0.84, -0.48, 0, 0x333333, 0.2], [0.42, -0.72, 0, 0x333333, 0.2], [0, -0.48, 0, 0x333333, 0.2], [1.25, 0.25, 0, 0xe0342a, 0.2], [1.62, 0.0, 0, 0x333333, 0.2], [1.62, -0.48, 0, 0xe0342a, 0.2], [-0.42, 0.25, 0, 0x333333, 0.2], [0.42, -1.2, 0, 0x333333, 0.2]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [6, 7], [7, 8], [7, 3], [0, 9], [4, 10]]));
nepeta.children.forEach(c => c.position.x -= 0.6);
const adn = reg(helix(0.35, 1.6, 2, 0.06, 0x7a8cc8)); const signo = reg(bigText('?', 0.7, '#241a14', '#fff8ec'));
const bandera = reg(grp(cyl(0.03, 0.03, 2.0, COL.ACERO, 8), (() => { const b = box(1.0, 0.66, 0.03, 0xffffff, 0.01); b.position.set(0.52, 0.65, 0); return b; })(), (() => { const c = cyl(0.2, 0.2, 0.04, 0xd8283a, 32); c.rotation.x = Math.PI / 2; c.position.set(0.52, 0.65, 0); return c; })()));
bandera.children.forEach(c => c.position.y += 1.0);
const lupa = reg(grp((() => { const r = tor(0.35, 0.05, 0x3a3a44, 32); return r; })(), (() => { const v = cyl(0.33, 0.33, 0.02, glassMat(0xdff4ff, 0.3), 32); v.rotation.x = Math.PI / 2; return v; })(), (() => { const m = cyl(0.05, 0.05, 0.6, COL.MADERA, 10); m.position.set(0.3, -0.5, 0); m.rotation.z = 0.6; return m; })()));
const escudo = reg(grp((() => { const s = cyl(0.42, 0.42, 0.1, 0x6cb85a, 6); s.rotation.x = Math.PI / 2; return s; })(), (() => { const c = makeCheck(0xffffff, 0.45); c.position.z = 0.08; return c; })()));
const cactus = reg(grp(cyl(0.22, 0.25, 1.5, 0x5a9a4a, 16), (() => { const b = cyl(0.13, 0.13, 0.6, 0x5a9a4a, 12); b.position.set(0.32, 0.25, 0); return b; })(), (() => { const b = cyl(0.13, 0.13, 0.5, 0x5a9a4a, 12); b.position.set(-0.32, 0.05, 0); return b; })()));
cactus.children.forEach(c => c.position.y += 0.75);
const tagNM = reg(bubble('NUEVO MÉXICO', 1.7, '#ffe8cc'));
const repes = [0x9fd3f0, 0xb8e0a0, 0xffe27a, 0xf0c0d0].map((c, i) => reg(makeVial(c, 0.85 + (i % 2) * 0.15, COL.ACERO, '')));
const fraP = reg(makeVial(0xf28cb8, 1.15, COL.ORO, 'FLORAL'));
const jaula = reg(grp(...(() => { const W = 2.2, H = 1.6, D = 1.2; const m = []; const f = box(W, 0.08, D, 0xb9c3cc, 0.02); m.push(f); const v = box(W, H, D, glassMat(0xe6f6ff, 0.18), 0.04); v.position.y = H / 2; m.push(v); return m; })()));
const brazo = reg(grp((() => { const a = cyl(0.13, 0.13, 1.3, 0xfff1e0, 16); a.rotation.z = Math.PI / 2; return a; })(), (() => { const h = sph(0.16, COL.BLANCO, 16); h.position.x = 0.7; return h; })()));
const reloj = reg(makeClock()); const n120 = reg(bigText('~2 H', 1.0, '#241a14', '#fff8ec'));
const deet = reg(makeVial(0x9fd3f0, 1.2, COL.ACERO, 'DEET'));
const medalla = reg(grp((() => { const c = cyl(0.25, 0.25, 0.06, COL.ORO, 28); c.rotation.x = Math.PI / 2; return c; })(), (() => { const t = box(0.14, 0.4, 0.02, 0xe0342a, 0.01); t.position.set(0, 0.35, -0.02); return t; })()));
const lab = reg(makeFlask(0xf28cb8, 0.9)); const gotero = reg(cyl(0.04, 0.04, 0.6, COL.BLANCO, 8));
const jaz = reg(makeRose(0xfff8ec, 1.1)); const flor = reg(makeRose(0xf0b8e0, 1.2));
const nubeF = makeEmitter(30, 0xf8c8e0, 0.06);
const tache = reg(makeX(0xe0342a, 0.8));

const SCENES = {
  gancho(lt, d, cue) { show(hierba); hierba.position.set(0.9, 0, -0.2); gatoG(lt, -0.6, 0.3, 0.2, { frota: lt > C(cue, 'hierba', 2) }); emit(corazones, lt, { t0: C(cue, 'hierba', 2), origin: V(0, 1.3, 0.3), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.6, seed: 2 });
    HP(lt, -1.6, -0.6, 0.6, { shrug: 1 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 0.9, 0), 6.6, 0.9, -0.12, 0.12); },
  frotan(lt, d, cue) { show(hierba); hierba.position.set(0.7, 0, -0.1); gatoG(lt, -0.3, 0.3, lt < C(cue, 't', 2) ? 0.2 : 0.1, { rueda: lt < C(cue, 'muerden', 1.2), frota: lt > C(cue, 'muerden', 1.2) });
    hierba.rotation.z = Math.sin(lt * 7) * 0.05; emit(corazones, lt, { origin: V(0, 1.2, 0.3), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.6, seed: 3 });
    return cam(lt, d, V(0.1, 0.8, 0), 5.8, 0.8, -0.1, 0.1); },
  genes(lt, d, cue) { gatoG(lt, -0.9, 0.2, 0.6, { frota: 1 }); show(hierba); hierba.position.set(-0.2, 0, -0.5);
    popIn(adn, lt, C(cue, 'genes', 2)); adn.position.set(0.2, 1.6, 0.4); adn.rotation.y = lt; popIn(signo, lt, C(cue, 'genes', 2) + 0.3); signo.position.set(1.2, 2.0, 0.4);
    return cam(lt, d, V(0.1, 1.0, 0), 7.0, 0.8, -0.1, 0.1); },
  molecula(lt, d, cue) { show(hierba); hierba.position.set(-1.0, 0, -0.3); popIn(nepeta, lt, C(cue, 't', 2) - 0.4); nepeta.position.set(0.3, 1.8, 0.2); nepeta.rotation.y = Math.sin(lt * 0.7) * 0.5; nepeta.scale.setScalar(0.8);
    const e = C(cue, 'euforia', 3.5); gatoG(lt, 0.4, 0.6, -0.3, { rueda: lt > e }); emit(corazones, lt, { t0: e, origin: V(0.4, 1.0, 0.6), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.6, seed: 4 });
    return cam(lt, d, V(0, 1.2, 0.2), 7.0, 0.7, -0.1, 0.1); },
  japon(lt, d, cue) { popIn(bandera, lt, 0.3); bandera.position.set(-1.2, 0, -0.6); HB(lt, 0.4, 0.2, -0.2, { hold: 1, look: [-0.5, 0] }); popIn(lupa, lt, C(cue, 't', 2) - 0.5); lupa.position.set(0.5, 1.4, 0.85); lupa.rotation.z = Math.sin(lt) * 0.2;
    return cam(lt, d, V(-0.2, 1.3, 0), 7.2, 0.7, -0.1, 0.1); },
  mosquito(lt, d, cue) { show(hierba); hierba.position.set(-1.1, 0, -0.4); const e = C(cue, 'embarra', 1.5), t = C(cue, 't', 3);
    gatoG(lt, 0.1, 0.3, 0.2, { frota: lt < t }); moscos.forEach((m, i) => { const x0 = (i % 2 ? 1 : -1) * (0.6 + i * 0.15), y0 = 1.1 + (i % 3) * 0.4; if (lt < t) zumba(m, lt, x0, y0, 0.3, i, x0 < 0 ? 0 : Math.PI); else huye(m, lt, t + i * 0.1, x0, y0, i); });
    return cam(lt, d, V(0, 1.0, 0.2), 6.6, 0.8, -0.1, 0.1); },
  repelente(lt, d, cue) { gatoG(lt, -0.3, 0.3, 0.3, { rueda: lt > C(cue, 'divierte', 2.5) }); popIn(escudo, lt, C(cue, 't', 1)); escudo.position.set(0.9, 1.7, 0.3); escudo.rotation.y = Math.sin(lt * 2) * 0.3;
    moscos.slice(0, 3).forEach((m, i) => zumba(m, lt, 1.6 + i * 0.2, 2.4 - i * 0.4, -0.6, i, Math.PI));
    return cam(lt, d, V(0.2, 1.1, 0), 6.6, 0.8, -0.1, 0.1); },
  prueba(lt, d, cue) { popIn(cactus, lt, 0.2); cactus.position.set(-1.4, 0, -0.6); popIn(tagNM, lt, C(cue, 't', 1.5)); tagNM.position.set(0, 2.7, -0.4);
    repes.forEach((r, i) => { popIn(r, lt, C(cue, 'mosq', 3) + i * 0.15); r.position.set(-0.4 + i * 0.55, 0, 0.6); });
    HB(lt, 1.3, -0.2, -0.5, { talk: 1 }); bot.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.2, 0.2), 7.4, 0.8, -0.1, 0.1); },
  colado(lt, d, cue) { repes.forEach((r, i) => { show(r); r.position.set(-0.8 + i * 0.45, 0, 0.0); }); const t = C(cue, 't', 1.5);
    if (lt > t - 0.5) { show(fraP); const k = easeOut(prog(lt, t - 0.5, t + 0.6)); fraP.position.set(lerp(2.6, 1.1, k), 0, 0.5); fraP.rotation.z = Math.sin(lt * 8) * 0.06 * (1 - k); }
    HP(lt, lerp(3.2, 1.9, easeOut(prog(lt, t - 0.5, t + 0.6))), 0.0, -0.5, { walk: lt < t + 0.6, cheer: lt > t + 0.8 }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0.2, 1.0, 0.2), 7.4, 0.8, -0.1, 0.1); },
  horas(lt, d, cue) { show(jaula); jaula.position.set(0, 0, -0.2); show(fraP); fraP.position.set(-1.6, 0, 0.7); fraP.scale.setScalar(0.8);
    show(brazo); brazo.position.set(-0.4, 0.8, -0.2); moscos.forEach((m, i) => zumba(m, lt, 0.4 + (i % 3) * 0.2, 0.5 + Math.floor(i / 3) * 0.6, -0.5 + (i % 2) * 0.5, i, Math.PI));
    popIn(reloj, lt, C(cue, 't', 2) - 0.4); reloj.position.set(0.9, 2.5, 0); reloj.userData.set(lt * 4); popIn(n120, lt, C(cue, 't', 2)); n120.position.set(-0.4, 2.5, 0.2);
    return cam(lt, d, V(0, 1.3, 0), 7.2, 0.6, -0.1, 0.1); },
  ojo(lt, d, cue) { show(jaula); jaula.position.set(-0.6, 0, -0.6); jaula.scale.setScalar(0.6); show(fraP); fraP.position.set(-0.5, 0, 0.5); fraP.scale.setScalar(1.2);
    const d2 = C(cue, 'deet', 3); popIn(deet, lt, d2); deet.position.set(0.9, 0, 0.5); popIn(medalla, lt, d2 + 0.5); medalla.position.set(0.9, 1.75, 0.8);
    HB(lt, 1.4, -0.6, -0.5, { point: -1 }); bot.scale.setScalar(0.6);
    return cam(lt, d, V(0.1, 1.2, 0.2), 7.2, 0.6, -0.1, 0.1); },
  jazmin(lt, d, cue) { popIn(jaz, lt, 0.2); jaz.position.set(-0.8, 0, 0.2); popIn(flor, lt, C(cue, 'flor', 1.5)); flor.position.set(0.8, 0, 0.2);
    emit(nubeF, lt, { t0: 0.5, origin: V(0, 1.2, 0.2), dir: V(0, 1, 0.2), speed: 0.4, spread: 1.4, life: 2, seed: 6 });
    const t = C(cue, 't', 3); moscos.slice(0, 4).forEach((m, i) => { const x0 = (i % 2 ? 1 : -1) * 0.7, y0 = 1.6 + i * 0.25; if (lt < t) zumba(m, lt, x0, y0, 0.4, i, x0 < 0 ? 0 : Math.PI); else huye(m, lt, t + i * 0.1, x0, y0, i); });
    return cam(lt, d, V(0, 1.3, 0.2), 6.8, 0.6, -0.1, 0.1); },
  final(lt, d, cue) { show(deet, fraP); deet.position.set(-1.4, 0, -0.2); fraP.position.set(-0.7, 0, -0.2); const t = C(cue, 't', 2); popIn(tache, lt, t - 0.6); tache.position.set(-0.7, 0.7, 0.2);
    gatoG(lt, 0.9, 0.6, -0.2, { frota: lt > C(cue, 'gato', 4) - 0.5 }); HP(lt, -0.05, -0.4, 0, { talk: lt < t, cheer: lt > C(cue, 'gato', 4) }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.0, 0.2), 7.2, 0.8, 0.12, -0.12); },
};
