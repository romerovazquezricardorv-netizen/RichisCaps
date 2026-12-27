
// ================================================================== Abeja y plátano (escultura)
ambiente({ cielo: 0xfff0cc, piso: 0xe9d6a0, colinas: [0xd8c070, 0xe6cc80, 0xcdb466, 0xe0c878, 0xd4bc6e], rim: 0xfff4d8 });
const bot = reg(makeChar({ color: 0xd8642a }));
const pil = reg(makeChar({ tipo: 'pildora', color: 0x8e5bd8, color2: 0xfff1e0, s: 0.8 }));
const HB = colocador(bot), HP = colocador(pil, 0.7);
function makeAbeja(s = 1) { const g = new THREE.Group(); const b = sph(0.3 * s, 0xf2b01a, 24); b.scale.set(1.45, 1, 1);
  const rs = [-0.17, 0.05].map(x => { const r = cyl(0.29 * s, 0.29 * s, 0.1 * s, 0x3a2414, 20); r.rotation.z = Math.PI / 2; r.position.x = x * s; return r; });
  const c = sph(0.2 * s, 0x3a2414, 16); c.position.x = 0.45 * s; const ojos = [-1, 1].map(k => { const o = sph(0.07 * s, COL.BLANCO, 10); o.position.set(0.57 * s, 0.07 * s, k * 0.09 * s); const p = sph(0.035 * s, COL.NEGRO, 8); p.position.set(0.63 * s, 0.07 * s, k * 0.09 * s); return [o, p]; }).flat();
  const alas = [-1, 1].map(k => { const a = sph(0.3 * s, glassMat(0xffffff, 0.5), 16); a.scale.set(0.9, 0.08, 0.5); a.position.set(0.05 * s, 0.32 * s, k * 0.2 * s); return a; });
  const ag = mesh(new THREE.ConeGeometry(0.05 * s, 0.18 * s, 10), 0x3a2414); ag.rotation.z = Math.PI / 2; ag.position.x = -0.5 * s;
  const ant = [-1, 1].map(k => tube([[0.55 * s, 0.15 * s, k * 0.05 * s], [0.7 * s, 0.35 * s, k * 0.12 * s]], 0.015 * s, 0x3a2414)); g.add(b, ...rs, c, ...ojos, ...alas, ag, ...ant); g.userData.alas = alas; keep(...alas); return g; }
const abejas = Array.from({ length: 6 }, () => reg(makeAbeja(0.6)));
const aleteo = (a, lt, k = 0) => a.userData.alas.forEach((w, j) => w.rotation.x = Math.sin(lt * 55 + j * 2 + k) * 0.6);
const vuela = (a, lt, x, y, z, k = 0, ry = 0) => { show(a); a.position.set(x + Math.sin(lt * 2.2 + k) * 0.12, y + Math.sin(lt * 3.1 + k) * 0.1, z); a.rotation.y = ry; aleteo(a, lt, k); };
function makePlatano(s = 1) { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([Math.sin(t * 2.2 - 1.1) * 0.75 * s, (1 - Math.cos(t * 2.2 - 1.1)) * 0.7 * s - 0.15 * s, 0]); }
  const g = new THREE.Group(); g.add(tube(pts, 0.16 * s, 0xf5d03a)); const p = cyl(0.04 * s, 0.06 * s, 0.14 * s, 0x6a4a2a, 8); p.position.set(pts[8][0] + 0.03, pts[8][1] + 0.05, 0); p.rotation.z = -0.9; g.add(p); return g; }
const platano = reg(makePlatano(1.1));
const olorPl = makeEmitter(40, 0xfff08a, 0.06);
const sirena = reg(grp(cyl(0.3, 0.36, 0.42, 0xe0342a, 24), (() => { const b = cyl(0.42, 0.42, 0.1, 0x9aa6b2, 24); b.position.y = -0.25; return b; })()));
const rayosS = Array.from({ length: 6 }, (_, i) => reg(box(0.06, 0.35, 0.06, 0xe0342a, 0.02)));
const diana = reg(grp(...[0.32, 0.23, 0.14, 0.06].map((r, i) => { const c = cyl(r, r, 0.04 + i * 0.01, i % 2 ? COL.BLANCO : 0xe0342a, 32); c.rotation.x = Math.PI / 2; return c; })));
const aguijon = reg(mesh(new THREE.ConeGeometry(0.06, 0.32, 12), 0x3a2414));
const olorAl = makeEmitter(30, 0xfff08a, 0.05);
// colmena (skep)
const colmena = reg(grp(lathe([[0.001, 0], [0.95, 0], [1.0, 0.3], [0.97, 0.7], [0.85, 1.1], [0.6, 1.45], [0.3, 1.65], [0.001, 1.7]], 0xd8a24a), ...[0.25, 0.6, 0.95, 1.3].map((y, i) => { const r = tor([0.99, 0.96, 0.82, 0.55][i], 0.06, 0xc0882a, 40); r.rotation.x = Math.PI / 2; r.position.y = y; return r; }),
  (() => { const p = cyl(0.22, 0.22, 0.1, 0x3a2414, 20); p.rotation.x = Math.PI / 2; p.position.set(0, 0.25, 0.95); p.scale.y = 0.6; return p; })()));
const iso = reg(makeMol([[0, 0, 0, 0x333333, 0.2], [0.45, 0.25, 0, 0xe0342a, 0.2], [-0.4, 0.3, 0, 0xe0342a, 0.2], [-0.4, -0.35, 0, 0x333333, 0.2], [0.9, 0, 0, 0x333333, 0.2], [1.35, 0.25, 0, 0x333333, 0.2], [1.8, 0, 0, 0x333333, 0.2], [2.25, 0.25, 0, 0x333333, 0.2], [1.8, -0.5, 0, 0x333333, 0.2]], [[0, 1], [0, 2], [0, 3], [1, 4], [4, 5], [5, 6], [6, 7], [6, 8]]));
iso.children.forEach(c => c.position.x -= 0.9);
const igual = reg(bigText('=', 0.6, '#241a14'));
const dulces = [0xf5d03a, 0xf5d03a, 0xffe27a].map(c => reg(grp((() => { const b = sph(0.24, c, 24); b.scale.set(1.25, 0.9, 0.9); return b; })(), ...[-1, 1].map(k => { const t = mesh(new THREE.ConeGeometry(0.16, 0.24, 12), 0xfff2a0); t.rotation.z = -k * Math.PI / 2; t.position.x = k * 0.4; return t; }))));
const lineas = [0, 1, 2].map(() => reg(box(0.55, 0.05, 0.05, COL.BLANCO, 0.02)));
const piña = reg(grp((() => { const b = sph(0.38, 0xe0a030, 24); b.scale.set(1, 1.3, 1); return b; })(), ...Array.from({ length: 6 }, (_, i) => { const h = mesh(new THREE.ConeGeometry(0.08, 0.5, 6), 0x4f9a3a); const a = i / 6 * 6.28; h.position.set(Math.cos(a) * 0.08, 0.7, Math.sin(a) * 0.08); h.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4); return h; })));
const manzana = reg(grp(sph(0.36, 0xe0342a, 28), (() => { const t = cyl(0.025, 0.025, 0.2, 0x6a4a2a, 6); t.position.y = 0.4; return t; })()));
const pera = reg(grp(lathe([[0.001, -0.35], [0.3, -0.25], [0.32, -0.05], [0.18, 0.2], [0.12, 0.38], [0.001, 0.42]], 0xb8d04a)));
const fraF = reg(makeVial(0xffb347, 1.25, COL.ORO, 'FRUTAL'));
const sube = makeEmitter(40, 0xffd27a, 0.06);
const reloj = reg(makeClock());
// apicultor
const sombrero = accesorio(bot, grp((() => { const a = cyl(0.85, 0.85, 0.05, 0xf2ead8, 32); a.position.y = 0.52; return a; })(), (() => { const c = cyl(0.35, 0.4, 0.3, 0xf2ead8, 24); c.position.y = 0.68; return c; })(), (() => { const v = cyl(0.62, 0.62, 0.62, glassMat(0x222222, 0.25), 32, true); v.position.y = 0.22; return v; })()), 'chest', 0, 0.25, 0);
const fraP = reg(makeVial(0xe0342a, 1.0, COL.ORO, 'FUERTE')); const tache = reg(makeX(0xe0342a, 0.7));

const SCENES = {
  gancho(lt, d, cue) { const p = C(cue, 'pica', 0.8); vuela(abejas[0], lt, lerp(-2, -0.55, easeOut(prog(lt, 0, p))), 1.0, 0.5, 0, 0);
    HP(lt, 0.6, 0.2, -0.2, { scared: lt > p }); if (lt > p && lt < p + 0.25) shake(pil, lt, 0.05);
    popIn(platano, lt, C(cue, 't', 2)); platano.position.set(-1.0, 2.4, 0); platano.rotation.z = Math.sin(lt * 2) * 0.15;
    emit(olorPl, lt, { t0: C(cue, 't', 2), origin: V(0.4, 1.2, 0.5), dir: V(-0.6, 1, 0), speed: 0.6, spread: 0.6, life: 1.8, seed: 2 });
    return cam(lt, d, V(0, 1.4, 0.2), 7.2, 0.6, -0.12, 0.12); },
  alarma(lt, d, cue) { const t = C(cue, 't', 1.5); vuela(abejas[0], lt, -0.3, 1.2, 0.3, 0, 0); popIn(sirena, lt, t); sirena.position.set(0.9, 1.9, 0); sirena.rotation.y = lt * 5;
    rayosS.forEach((r, i) => { if (lt < t) { r.visible = false; return; } show(r); const a = i / 6 * 6.28 + lt * 5; r.position.set(0.9 + Math.cos(a) * 0.65, 1.95, Math.sin(a) * 0.65); r.rotation.set(Math.PI / 2, 0, -a); r.rotation.order = 'YXZ'; r.rotation.y = -a; });
    emit(olorAl, lt, { t0: t, origin: V(-0.6, 1.2, 0.3), dir: V(0, 1, 0), speed: 0.5, spread: 0.8, life: 1.5, seed: 3 });
    return cam(lt, d, V(0.2, 1.5, 0), 6.4, 0.5, -0.1, 0.1); },
  marca(lt, d, cue) { HP(lt, 0, 0.2, 0, { scared: 1 }); const t = C(cue, 't', 0.6); popIn(diana, lt, t); diana.position.set(0, 0.85, 0.45);
    const o = C(cue, 'otras', 1.6); abejas.slice(1, 5).forEach((a, i) => { if (lt < o + i * 0.2) { a.visible = false; return; } const k = easeOut(prog(lt, o + i * 0.2, o + i * 0.2 + 1.5)); const ang = i / 4 * 6.28 + 0.5;
      vuela(a, lt, lerp(Math.cos(ang) * 3, Math.cos(ang) * 1.1, k), lerp(2.8, 1.2 + Math.sin(ang) * 0.6, k), 0.3, i, Math.cos(ang) > 0 ? Math.PI : 0); });
    return cam(lt, d, V(0, 1.3, 0.2), 7.0, 0.5, -0.1, 0.1); },
  aguijon(lt, d, cue) { show(diana); diana.position.set(0, 0.85, 0.45); HP(lt, 0, 0.2, 0, { sad: 1 }); show(aguijon); aguijon.position.set(0.05, 0.88, 0.62); aguijon.rotation.x = -Math.PI / 2;
    emit(olorAl, lt, { t0: C(cue, 'sigue', 2), origin: V(0.05, 0.9, 0.7), dir: V(0, 1, 0.3), speed: 0.4, spread: 0.6, life: 1.8, seed: 4 });
    vuela(abejas[0], lt, lerp(0.4, 1.4, prog(lt, 0, 2)), lerp(1.4, 2.4, prog(lt, 0, 2)), 0.3, 0, Math.PI);
    return cam(lt, d, V(0, 1.3, 0.3), 5.4, 0.4, -0.12, 0.12, 40, 0.15); },
  colmena(lt, d, cue) { show(colmena); colmena.position.set(0, 0, -0.4); const t = C(cue, 't', 1.5);
    abejas.forEach((a, i) => { if (lt < t + i * 0.15) { a.visible = false; return; } const k = easeOut(prog(lt, t + i * 0.15, t + i * 0.15 + 1.2)); vuela(a, lt, lerp(0, -1.3 + i * 0.5, k), lerp(0.3, 0.9 + (i % 3) * 0.55, k), lerp(0.6, 0.9, k), i, 0); a.rotation.y = -Math.PI / 2 * (1 - k); });
    return cam(lt, d, V(0, 1.1, 0), 7.4, 0.8, -0.1, 0.1); },
  molecula(lt, d, cue) { const t = C(cue, 't', 1.5), p = C(cue, 'platano', 3); popIn(iso, lt, t - 0.3); iso.position.set(0, 2.5, 0); iso.rotation.y = Math.sin(lt * 0.8) * 0.5; iso.scale.setScalar(0.85);
    popIn(igual, lt, p - 0.2); igual.position.set(0, 1.7, 0.3); popIn(platano, lt, p); platano.position.set(0, 0.85, 0.3); platano.rotation.z = Math.sin(lt * 2) * 0.1;
    HB(lt, -1.5, 0.4, 0.5, { point: 1 }); bot.scale.setScalar(0.65);
    return cam(lt, d, V(0, 1.6, 0), 7.4, 0.5, -0.1, 0.1); },
  dulces(lt, d, cue) { dulces.forEach((c, i) => { popIn(c, lt, C(cue, 't', 1) + i * 0.15); c.position.set(-0.8 + i * 0.6, 0.35 + (i % 2) * 0.12, 0.6); c.rotation.set(0.2, i * 0.7 + lt * 0.3, 0.1); });
    const f = C(cue, 'fruta', 3); show(platano); platano.position.set(0.9, 1.4, -0.2); platano.scale.setScalar(0.7);
    HP(lt, -1.5, -0.1, 0.4, { cheer: lt < f, shrug: lt > f }); pil.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.0, 0.3), 6.6, 0.8, -0.1, 0.1); },
  consejo(lt, d, cue) { const x = lerp(0, 2.4, easeIO(prog(lt, C(cue, 't', 1), C(cue, 't', 1) + 2.4))); HP(lt * 1.6, x - 0.6, 0.3, Math.PI / 2, { walk: 1, scared: 1 });
    lineas.forEach((l, i) => { show(l); l.position.set(x - 1.4, 0.7 + i * 0.35, 0.3); });
    abejas.slice(0, 3).forEach((a, i) => vuela(a, lt, -1.6 + i * 0.3, 1.2 + i * 0.4, 0, i, 0));
    return cam(lt, d, V(0.3, 1.2, 0), 7.6, 0.8, 0, 0); },
  esteres(lt, d, cue) { popIn(iso, lt, 0.2); iso.position.set(-0.1, 2.2, -0.3); iso.scale.setScalar(0.6); iso.rotation.y = lt * 0.4; const f = C(cue, 'frutas', 2.5);
    [piña, manzana, pera].forEach((o, i) => { popIn(o, lt, f + i * 0.2); o.position.set(-0.9 + i * 0.9, 0.45, 0.5); o.rotation.y = lt * 0.3 + i; });
    return cam(lt, d, V(0, 1.4, 0.2), 6.8, 0.6, -0.1, 0.1); },
  frutales(lt, d, cue) { popIn(fraF, lt, 0.2); fraF.position.set(0, 0, 0.3); wobble(fraF, lt, 0.5); const p = C(cue, 'pina', 3.5); const tt = C(cue, 't', 1.5);
    [pera, manzana, piña].forEach((o, i) => { popIn(o, lt, tt + 0.4 + i * 0.5); const a = i / 3 * 6.28 + lt * 0.6; o.position.set(Math.cos(a) * 1.15, 1.6 + Math.sin(a * 2) * 0.15, Math.sin(a) * 0.5 + 0.2); o.scale.setScalar(0.7); });
    return cam(lt, d, V(0, 1.3, 0.2), 6.8, 0.6, -0.1, 0.1); },
  ligeras(lt, d, cue) { show(fraF); fraF.position.set(0, 0, 0.3); emit(sube, lt, { t0: C(cue, 't', 0.8), origin: V(0, 1.4, 0.3), dir: V(0, 1, 0), speed: 1.2, spread: 0.6, life: 1.6, seed: 5 });
    popIn(reloj, lt, C(cue, 'salida', 3)); reloj.position.set(1.2, 2.6, -0.3); reloj.userData.set(lt * 3);
    HB(lt, -1.3, 0.6, 0.4, { look: [0.5, 0.8] }); bot.scale.setScalar(0.66);
    return cam(lt, d, V(0, 1.6, 0.2), 7.2, 0.5, -0.1, 0.1); },
  apicultor(lt, d, cue) { show(colmena); colmena.position.set(1.1, 0, -0.6); colmena.scale.setScalar(0.7); sombrero.visible = true; HB(lt, -0.6, 0.4, 0.3, { talk: 1 });
    const p = C(cue, 'platano', 2), t = C(cue, 't', 3); popIn(platano, lt, p); platano.position.set(-1.0, 2.6, 0.2); platano.scale.setScalar(0.55); popIn(fraP, lt, t); fraP.position.set(0.0, 2.2, 0.2); fraP.scale.setScalar(0.6);
    popIn(tache, lt, t + 0.5); tache.position.set(-0.5, 2.7, 0.4);
    abejas.slice(0, 2).forEach((a, i) => vuela(a, lt, 0.9 + i * 0.4, 1.4 + i * 0.3, -0.2, i, 0));
    return cam(lt, d, V(0, 1.5, 0), 7.4, 0.6, -0.1, 0.1); },
  final(lt, d, cue) { show(platano); platano.position.set(-0.9, 1.9, 0.2); platano.scale.setScalar(0.7); const a = C(cue, 'abeja', 2.5); popIn(sirena, lt, a); sirena.position.set(0.9, 2.0, 0.2); if (lt > a) sirena.rotation.y = lt * 5;
    HP(lt, -0.9, 0.5, 0.2, { cheer: 1 }); pil.scale.setScalar(0.7); vuela(abejas[0], lt, 0.9, 1.0, 0.5, 0, Math.PI);
    return cam(lt, d, V(0, 1.4, 0.2), 6.8, 0.6, 0.12, -0.12); },
};
