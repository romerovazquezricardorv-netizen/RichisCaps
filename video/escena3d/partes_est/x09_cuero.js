
// ================================================================== El barco del cuero (escultura)
ambiente({ cielo: 0x9cc8d4, piso: 0xd8c8a0, colinas: [0x7aa8b4, 0x6a9aa8, 0x86b2bc, 0x5e8e9c, 0x74a2b0], rim: 0xf0fbff });
scene.fog.near = 12; scene.fog.far = 34;
const bot = reg(makeChar({ color: 0xe8a23a }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0x7a4a2a, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 2.7);
const visor = accesorio(bot, grp((() => { const v = box(0.8, 0.36, 0.12, glassMat(0xdff4ff, 0.35), 0.1); return v; })(), (() => { const f = tor(0.3, 0.04, 0x2a2a3a, 24); f.scale.set(1.35, 0.6, 1); f.position.z = 0.02; return f; })()), 'chest', 0, 0.2, 0.42);
const tanque = accesorio(bot, grp(...[-1, 1].map(k => { const t = cyl(0.13, 0.13, 0.75, 0xe0342a, 16); t.position.x = k * 0.15; return t; })), 'spine', 0, 0.25, -0.45);
const burb = makeEmitter(40, 0xeaffff, 0.05);
function makeBarco() { const g = new THREE.Group(); const casco = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0x6a4a2a); casco.scale.set(0.85, 0.75, 2.6); casco.position.y = 0.7;
  const cub = box(1.6, 0.08, 4.8, 0x8a6a4a, 0.03); cub.position.y = 0.68; const mast = cyl(0.07, 0.08, 2.6, 0x5a3a1a, 10); mast.position.set(0, 1.9, 0.5); mast.rotation.z = 0.25;
  const rota = cyl(0.06, 0.07, 1.2, 0x5a3a1a, 10); rota.position.set(0.3, 1.1, -1.4); rota.rotation.z = 1.2; const tabl = Array.from({ length: 5 }, (_, i) => { const b = box(0.08, 0.5, 0.9, 0x4a3018, 0.02); b.position.set(0.9, 0.35, -1.6 + i * 0.85); b.rotation.z = 0.15; return b; });
  g.add(casco, cub, mast, rota, ...tabl); return g; }
const barco = reg(makeBarco());
const algas = Array.from({ length: 6 }, (_, i) => reg(tube([[0, 0, 0], [0.12, 0.45, 0], [-0.08, 0.9, 0], [0.1, 1.3, 0]], 0.05, i % 2 ? 0x4f8a4a : 0x5fa05a)));
const algaAt = (lt) => algas.forEach((a, i) => { show(a); a.position.set(-2.2 + i * 0.9, 0, -1.2 + (i % 2) * 0.5); a.rotation.z = Math.sin(lt * 1.2 + i) * 0.12; });
const n1973 = reg(bigText('1973', 1.1, '#241a14', '#fff8ec')), n1786 = reg(bigText('1786', 1.1, '#241a14', '#fff8ec'));
// tormenta
const olas = Array.from({ length: 5 }, (_, i) => reg(sph(0.9, 0x4a86a8, 24)));
const nube = reg(makePuff(0x5a6070, 10, 0.55, 3)); const rayo = reg(grp(...[[0, 0, 0.3], [0.25, -0.55, -0.4], [0, -1.1, 0.35]].map(([x, y, r]) => { const b = box(0.12, 0.7, 0.08, 0xffe27a, 0.02); b.position.set(x, y, 0); b.rotation.z = r; return b; })));
const barquito = reg(grp((() => { const h = box(1.2, 0.35, 0.45, 0x6a4a2a, 0.1); h.position.y = 0.2; return h; })(), (() => { const m = cyl(0.04, 0.04, 1.3, 0x5a3a1a, 8); m.position.y = 0.95; return m; })(), (() => { const v = box(0.04, 0.8, 0.7, 0xfff8ec, 0.02); v.position.set(0.05, 1.05, 0); v.rotation.y = Math.PI / 2; return v; })()));
const mapa = reg(grp(box(2.6, 1.6, 0.06, 0xf2e2c0, 0.04), ...[[-0.9, 0.5, 'RUSIA'], [0.6, -0.5, 'ITALIA'], [-0.2, 0.0, 'INGLATERRA']].map(([x, y, t]) => { const l = label(t, 0.7, { color: '#241a14' }); l.position.set(x, y + 0.18, 0.05); return l; })));
const ruta = reg(tube([[0.9 - 1.8, 0.45, 0.06], [0.2 - 0.9, 0.3, 0.06], [-0.2, 0.0, 0.06]], 0.04, 0xe0342a));
const pin = reg(makeX(0xe0342a, 0.25));
const rollos = Array.from({ length: 4 }, (_, i) => reg(grp((() => { const r = cyl(0.22, 0.22, 0.9, 0x8a4a22, 24); r.rotation.z = Math.PI / 2; return r; })(), (() => { const e = tor(0.12, 0.05, 0x6a3a1a, 20); e.rotation.y = Math.PI / 2; e.position.x = 0.46; return e; })())));
function makeReno() { const g = new THREE.Group(); const b = sph(0.4, 0x9a6a42, 24); b.scale.set(1.5, 0.85, 0.85); b.position.y = 0.75; const h = sph(0.22, 0x9a6a42, 18); h.scale.set(1.3, 1, 1); h.position.set(0.62, 1.15, 0);
  const n = sph(0.07, 0xe0342a, 10); n.position.set(0.9, 1.12, 0); const patas = [[0.35, 0.18], [0.35, -0.18], [-0.35, 0.18], [-0.35, -0.18]].map(([x, z]) => { const l = cyl(0.06, 0.06, 0.55, 0x7a4a2a, 8); l.position.set(x, 0.28, z); return l; });
  const cuernos = [-1, 1].map(k => tube([[0.55, 1.3, k * 0.08], [0.5, 1.6, k * 0.22], [0.35, 1.8, k * 0.3], [0.65, 1.75, k * 0.28]], 0.035, 0xe2d2b0)); g.add(b, h, n, ...patas, ...cuernos); return g; }
const reno = reg(makeReno());
const ok = reg(makeCheck(0x4fae4f, 0.7));
const zapato = reg(grp((() => { const b = sph(0.35, 0x7a4a22, 24); b.scale.set(1.5, 0.55, 0.75); b.position.y = 0.2; return b; })(), (() => { const s = box(1.05, 0.08, 0.5, 0x3a2414, 0.03); s.position.y = 0.02; return s; })(), (() => { const t = cyl(0.25, 0.28, 0.3, 0x7a4a22, 20); t.position.set(-0.25, 0.38, 0); return t; })()));
const lodo = reg(box(3.2, 0.3, 1.6, 0x7a6a4a, 0.12));
// abedul
const abedul = reg(grp(cyl(0.22, 0.26, 3.0, 0xf2eee4, 20), ...Array.from({ length: 9 }, (_, i) => { const m = box(0.16, 0.04, 0.05, 0x2a2420, 0.01); const a = i * 2.1; m.position.set(Math.cos(a) * 0.23, 0.2 + i * 0.3, Math.sin(a) * 0.23); m.rotation.y = -a; return m; })));
abedul.children.forEach(c => c.position.y += 1.5);
const corteza = reg(box(0.5, 0.7, 0.06, 0xb0804a, 0.03));
const jarra = reg(grp(lathe([[0.001, 0], [0.35, 0], [0.42, 0.4], [0.3, 0.75], [0.18, 0.82], [0.2, 0.9], [0.001, 0.9]], 0x8a5a2a), (() => { const t = cyl(0.17, 0.17, 0.12, COL.MADERA, 14); t.position.y = 0.95; return t; })()));
const aceite = makeEmitter(20, 0x3a2414, 0.05);
const humo = makeEmitter(36, 0x9a8a7a, 0.12);
const bichos = Array.from({ length: 4 }, () => reg(grp((() => { const b = sph(0.1, 0x241a14, 12); b.scale.set(1.4, 0.7, 1); return b; })(), ...[-1, 1].map(k => { const a = sph(0.08, glassMat(0xffffff, 0.5), 10); a.scale.set(1, 0.1, 0.6); a.position.set(0, 0.08, k * 0.08); return a; }))));
const gota = reg(sph(0.12, 0x7fc6ec, 16)); gota.scale.set(1, 1.3, 1);
const tagRu = reg(bubble('CUERO DE RUSIA', 1.9, '#f2e2c0'));
const bolsa = reg(grp(box(0.9, 0.7, 0.35, 0x8a4a22, 0.12), (() => { const a = mesh(new THREE.TorusGeometry(0.25, 0.04, 8, 20, Math.PI), 0x6a3a1a); a.position.y = 0.35; return a; })()));
const libro = reg(grp(box(0.8, 1.0, 0.18, 0x7a3a1a, 0.05), (() => { const p = box(0.72, 0.92, 0.16, 0xf2e2c0, 0.02); p.position.x = 0.05; return p; })()));
const n20 = reg(bigText('AÑOS 20', 1.3, '#241a14', '#fff8ec'));
const fraC = reg(makeVial(0x7a4a22, 1.3, COL.ORO, 'CUERO'));
const nubeC = makeEmitter(36, 0xa08a70, 0.07);
const alq = reg(grp(lathe([[0.001, 0], [0.3, 0], [0.32, 0.6], [0.2, 0.75], [0.2, 0.85], [0.001, 0.85]], 0x241a14), (() => { const l = box(0.35, 0.25, 0.02, 0xf2e2c0, 0.02); l.position.set(0, 0.35, 0.31); return l; })()));
const matraz = reg(makeFlask(0x7a4a22, 0.9));
const tache = reg(makeX(0xe0342a, 0.6));

const SCENES = {
  gancho(lt, d, cue) { algaAt(lt); show(barco); barco.position.set(0.4, 0.05, -1.4); barco.rotation.set(0.1, 0.5, 0.35); visor.visible = tanque.visible = true;
    const b = C(cue, 'barco', 3); HB(lt, lerp(-1.8, -0.8, easeOut(prog(lt, 0, 2))), 0.8, 0.6, { look: [0.6, 0], cheer: lt > b }); bot.position.y = 0.4 + Math.sin(lt * 1.4) * 0.1; bot.rotation.z = -0.15;
    emit(burb, lt, { origin: V(bot.position.x, 2.0, 0.9), dir: V(0, 1, 0), speed: 0.9, spread: 0.3, life: 2.2, seed: 2 });
    popIn(n1973, lt, C(cue, 't', 1.5)); n1973.position.set(0.6, 2.8, 0);
    return cam(lt, d, V(0, 1.3, 0), 8.2, 0.9, -0.15, 0.1); },
  fecha(lt, d, cue) { olas.forEach((o, i) => { show(o); o.position.set(-2.4 + i * 1.2, -0.3 + Math.sin(lt * 2 + i) * 0.25, -0.2); o.scale.set(1, 0.6, 0.8); });
    show(barquito); barquito.position.set(0, 0.3 + Math.sin(lt * 2) * 0.2, 0); barquito.rotation.z = Math.sin(lt * 1.8) * 0.3; barquito.rotation.y = -0.4;
    show(nube); nube.position.set(0.6, 3.0, -1.4); nube.scale.setScalar(0.6); popIn(rayo, lt, C(cue, 't', 2) - 0.3); rayo.position.set(0.8, 2.5, -0.8); rayo.visible = rayo.visible && (Math.floor(lt * 6) % 3 !== 0);
    popIn(n1786, lt, C(cue, 't', 2)); n1786.position.set(-0.4, 2.0, 0.4);
    return cam(lt, d, V(0, 1.2, 0), 7.4, 0.8, -0.1, 0.1); },
  carga(lt, d, cue) { show(mapa); mapa.position.set(0, 2.0, -0.4); mapa.scale.setScalar(0.8); const r = C(cue, 'rusia', 2.5);
    if (lt > r) { show(ruta); ruta.position.set(0, 2.0, -0.4); ruta.scale.setScalar(0.8); } popIn(reno, lt, C(cue, 't', 1.5)); reno.position.set(-0.9, 0, 0.5); reno.scale.setScalar(0.8); reno.rotation.y = -0.4;
    rollos.slice(0, 3).forEach((o, i) => { popIn(o, lt, C(cue, 't', 1.5) + 0.3 + i * 0.15); o.position.set(0.7, 0.22 + i * 0.4 - (i === 2 ? 0.18 : 0), 0.6 + (i === 2 ? 0 : (i ? -0.22 : 0.22))); o.position.y = i === 2 ? 0.6 : 0.22; });
    return cam(lt, d, V(0, 1.4, 0), 7.6, 0.6, -0.1, 0.1); },
  bueno(lt, d, cue) { algaAt(lt); show(barco); barco.position.set(0.4, 0.05, -1.6); barco.rotation.set(0.1, 0.5, 0.35); visor.visible = tanque.visible = true;
    rollos.forEach((o, i) => { show(o); o.position.set(-0.5 + (i % 2) * 0.5, 0.22 + Math.floor(i / 2) * 0.42, 0.4); });
    const t = C(cue, 't', 2.5), z = C(cue, 'zapatos', 4); popIn(ok, lt, t); ok.position.set(-0.25, 1.5, 0.6); popIn(zapato, lt, z); zapato.position.set(1.0, 0, 0.8); zapato.rotation.y = lt * 0.5;
    HB(lt, -1.6, 0.6, 0.5, { cheer: lt > t }); bot.position.y = 0.3 + Math.sin(lt * 1.4) * 0.08;
    emit(burb, lt, { origin: V(-1.6, 1.9, 0.6), dir: V(0, 1, 0), speed: 0.9, spread: 0.3, life: 2.2, seed: 3 });
    return cam(lt, d, V(0, 1.0, 0), 7.6, 0.9, -0.1, 0.1); },
  lodo(lt, d, cue) { rollos.slice(0, 2).forEach((o, i) => { show(o); o.position.set(-0.3 + i * 0.6, 0.22, 0.2); }); const t = C(cue, 't', 1.5);
    show(lodo); const k = easeOut(prog(lt, 0.3, t)); lodo.position.set(0, -0.2 + k * 0.45, 0.2); lodo.scale.set(1, 0.5 + k * 1.3, 1);
    HP(lt, 1.1, 0.9, -0.4, { cheer: lt > C(cue, 'pudrio', 3) }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 0.9, 0.2), 7.6, 1.2, -0.1, 0.1); },
  secreto(lt, d, cue) { popIn(abedul, lt, C(cue, 't', 1.5) - 0.6); abedul.position.set(-0.9, 0, -0.6); popIn(corteza, lt, C(cue, 't', 1.5)); corteza.position.set(-0.3, 1.3, 0.3); corteza.rotation.set(0.2, 0.4, 0.2);
    popIn(jarra, lt, C(cue, 'abedul', 3)); jarra.position.set(0.8, 0, 0.4); show(rollos[0]); rollos[0].position.set(0.3, 0.22, 0.9);
    emit(aceite, lt, { t0: C(cue, 'abedul', 3) + 0.3, origin: V(0.7, 0.95, 0.5), dir: V(-0.6, -0.4, 0.6), speed: 0.6, spread: 0.2, life: 0.8, grav: 1.5, seed: 4 });
    return cam(lt, d, V(0, 1.2, 0.2), 7.2, 0.7, -0.1, 0.1); },
  abedul(lt, d, cue) { show(rollos[0]); rollos[0].position.set(0, 0.6, 0.3); rollos[0].scale.setScalar(1.6); const t = C(cue, 't', 1.5), i0 = C(cue, 'insectos', 2.8);
    if (lt > 0.3 && lt < t + 0.4) { show(gota); const k = prog(lt, 0.3, t); gota.position.set(0, lerp(2.6, 1.05, easeIn(k)), 0.3); if (k >= 1) { gota.position.set(lerp(0, 1.2, prog(lt, t, t + 0.4)), 1.0, 0.5); } }
    bichos.forEach((b, i) => { if (lt < i0 - 1) { b.visible = false; return; } const p = lt < i0 ? 0 : easeIn(prog(lt, i0, i0 + 1.2)); show(b); const a = i * 1.6; b.position.set(Math.cos(a) * (0.9 + p * 2.5), 1.3 + Math.sin(a) * 0.6 + p, 0.3 + Math.sin(lt * 9 + i) * 0.05); });
    emit(humo, lt, { t0: C(cue, 'insectos', 2.8) + 0.8, origin: V(0, 0.9, 0.3), dir: V(0, 1, 0), speed: 0.4, spread: 0.6, life: 2, grow: 1, seed: 5 });
    return cam(lt, d, V(0, 1.2, 0.2), 6.4, 0.6, -0.1, 0.1); },
  rusia(lt, d, cue) { popIn(tagRu, lt, C(cue, 't', 1.5)); tagRu.position.set(0, 2.2, 0); popIn(bolsa, lt, 0.4); bolsa.position.set(-0.8, 0.0, 0.4); popIn(libro, lt, 0.7); libro.position.set(0.1, 0.5, 0.2); libro.rotation.y = 0.3;
    show(zapato); zapato.position.set(0.9, 0, 0.6); emit(humo, lt, { t0: C(cue, 'firma', 3), origin: V(0, 1.0, 0.4), dir: V(0, 1, 0), speed: 0.3, spread: 1.2, life: 2, grow: 1, seed: 6 });
    return cam(lt, d, V(0, 1.2, 0.2), 6.8, 0.7, -0.1, 0.1); },
  veinte(lt, d, cue) { popIn(n20, lt, C(cue, 'veinte', 0.8)); n20.position.set(0, 2.6, -0.2); show(rollos[0]); rollos[0].position.set(-0.9, 0.22, 0.4);
    const t = C(cue, 't', 2.5); popIn(fraC, lt, t - 0.3); fraC.position.set(0.6, 0, 0.3); emit(nubeC, lt, { t0: t - 0.6, origin: V(-0.9, 0.5, 0.4), dir: V(1, 0.6, 0), speed: 0.9, spread: 0.3, life: 1.6, seed: 7 });
    HB(lt, -1.5, -0.4, 0.5, { hold: 1 }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.3, 0.2), 7.2, 0.7, -0.1, 0.1); },
  nota(lt, d, cue) { show(fraC); fraC.position.set(0, 0, 0.3); wobble(fraC, lt, 0.3); emit(nubeC, lt, { t0: C(cue, 't', 1), origin: V(0, 1.4, 0.3), dir: V(0, 1, 0), speed: 0.4, spread: 1.0, life: 2.4, grow: 1, seed: 8 });
    HP(lt, -1.2, 0.6, 0.4, { nose: lt < C(cue, 'dulce', 3), cheer: lt > C(cue, 'dulce', 3) }); pil.scale.setScalar(0.66); HB(lt, 1.2, 0.6, -0.4, { nose: 1 }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.3, 0.2), 7.0, 0.7, -0.1, 0.1); },
  como(lt, d, cue) { popIn(alq, lt, C(cue, 't', 1.5) - 0.4); alq.position.set(-0.8, 0, 0.3); popIn(matraz, lt, C(cue, 'lab', 3)); matraz.position.set(0.8, 0, 0.3);
    popIn(abedul, lt, 0.2); abedul.position.set(-1.6, 0, -1.0); abedul.scale.setScalar(0.8);
    HB(lt, 0, -0.3, 0, { talk: 1 }); bot.scale.setScalar(0.62);
    return cam(lt, d, V(0, 1.2, 0.2), 7.0, 0.7, -0.1, 0.1); },
  nada(lt, d, cue) { show(fraC); fraC.position.set(-0.6, 0, 0.3); const n = C(cue, 'nada', 2); popIn(reno, lt, 0.3); reno.position.set(0.9, 0, -0.3); reno.scale.setScalar(0.6); reno.rotation.y = -0.6;
    popIn(tache, lt, n); tache.position.set(0.95, 1.0, 0.2); emit(humo, lt, { t0: n + 0.6, origin: V(-0.6, 1.4, 0.3), dir: V(0, 1, 0), speed: 0.3, spread: 1.0, life: 2, grow: 1, seed: 9 });
    return cam(lt, d, V(0, 1.1, 0.2), 6.6, 0.7, -0.1, 0.1); },
  final(lt, d, cue) { algaAt(lt); show(barco); barco.position.set(0.8, 0.05, -1.8); barco.rotation.set(0.1, 0.5, 0.35); show(fraC); fraC.position.set(0, 0, 0.5);
    HB(lt, -1.0, 0.6, 0.4, { point: 1, talk: lt < C(cue, 't', 3) }); visor.visible = true; HP(lt, 1.0, 0.6, -0.4, { cheer: lt > C(cue, 'cuero', 4) - 0.5 }); pil.scale.setScalar(0.66);
    emit(burb, lt, { origin: V(0, 1.4, 0.5), dir: V(0, 1, 0), speed: 0.7, spread: 0.4, life: 2.2, seed: 10 });
    return cam(lt, d, V(0, 1.2, 0.2), 7.4, 0.8, 0.12, -0.12); },
};
