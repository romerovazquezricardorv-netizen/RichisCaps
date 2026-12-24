
// ================================================================== 02 · PIZARRA · Por qué con gripa la comida no sabe
const bot = reg(makeBot(COL.AZUL));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const RED = 0xff8a80, PINK = 0xf6a6c0;
// lengua
const tongue = reg(new THREE.Group()); { const t = sph(0.8, PINK, 28); t.scale.set(0.9, 0.22, 1.3); t.position.y = 0.2; const l = box(0.04, 0.03, 1.4, 0xd06a8a, 0.01); l.position.set(0, 0.37, 0); tongue.add(t, l); }
tongue.position.set(0.6, 0.6, 0); tongue.rotation.x = 0.5;
// 5 sabores
const candy = reg(new THREE.Group()); { const c = sph(0.22, COL.ROSA, 16); const w1 = mesh(new THREE.ConeGeometry(0.14, 0.24, 8), COL.ROSA); w1.rotation.z = Math.PI / 2; w1.position.x = 0.3; const w2 = w1.clone(); w2.rotation.z = -Math.PI / 2; w2.position.x = -0.3; candy.add(c, w1, w2); }
const salt = reg(new THREE.Group()); { const b = cyl(0.15, 0.17, 0.4, COL.BLANCO, 16); const t = sph(0.15, COL.ACERO, 12); t.position.y = 0.2; t.scale.y = 0.6; salt.add(b, t); }
const lemon = reg(new THREE.Group()); { const l = sph(0.22, 0xf6e24a, 16); l.scale.x = 1.35; const tip = sph(0.06, 0xf6e24a, 8); tip.position.x = 0.32; lemon.add(l, tip); }
const coffee = reg(new THREE.Group()); { const c = cyl(0.2, 0.16, 0.34, COL.BLANCO, 16); const h = tor(0.09, 0.03, COL.BLANCO, 12); h.position.x = 0.22; const k = cyl(0.18, 0.18, 0.02, 0x6b4226, 16); k.position.y = 0.16; coffee.add(c, h, k); }
const broth = reg(new THREE.Group()); { const b = lathe([[0.01, 0], [0.18, 0.02], [0.3, 0.2], [0.32, 0.24]], COL.BLANCO, 20); const s = cyl(0.29, 0.29, 0.02, 0xe9a23b, 20); s.position.y = 0.19; broth.add(b, s); }
const FIVE = [candy, salt, lemon, coffee, broth];
const NAMES = ['DULCE', 'SALADO', 'ÁCIDO', 'AMARGO', 'UMAMI'].map(n => reg(label(n, 0.9, { color: '#f6f6ee', size: 100 })));
// fresa, chocolate
const straw = reg(new THREE.Group()); { const f = mesh(new THREE.ConeGeometry(0.42, 0.8, 16), 0xff6b6b); f.rotation.x = Math.PI; f.position.y = 0.45; const top = sph(0.42, 0xff6b6b, 16); top.scale.y = 0.4; top.position.y = 0.85;
  const lf = mesh(new THREE.ConeGeometry(0.3, 0.2, 6), COL.VERDE); lf.position.y = 1.0; straw.add(f, top, lf); const R = rng(2); for (let i = 0; i < 12; i++) { const sd = sph(0.03, 0xfff3a0, 6); const a = R() * 6.28, y = 0.3 + R() * 0.5; sd.position.set(Math.cos(a) * (0.12 + y * 0.35), y, Math.sin(a) * (0.12 + y * 0.35)); straw.add(sd); } }
const choco = reg(new THREE.Group()); { const b = box(0.7, 0.12, 0.45, 0x7a4a2a, 0.02); b.position.y = 0.06; choco.add(b); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const s = box(0.2, 0.05, 0.18, 0x8a5a3a, 0.02); s.position.set(-0.23 + i * 0.23, 0.14, -0.1 + j * 0.2); choco.add(s); } }
const qmark = reg(label('?', 0.9, { color: '#f6f6ee', size: 180 }));
// nariz grande
const nose = reg(makeNose(0xf2c4b0, 1.4));
// cabeza de perfil con el camino retronasal
const head = reg(new THREE.Group()); { const h = sph(1.2, 0xf2c4b0, 28); h.scale.set(1, 1.1, 0.9); h.position.y = 1.8; const n = box(0.4, 0.55, 0.4, 0xf2c4b0, 0.15); n.position.set(1.15, 1.95, 0); n.rotation.z = -0.3;
  const m = box(0.5, 0.1, 0.3, RED, 0.04); m.position.set(1.0, 1.15, 0); head.add(h, n, m); const e = sph(0.12, COL.NEGRO, 10); e.position.set(0.85, 2.3, 0.5); head.add(e); }
head.position.set(-0.3, -0.3, -0.4); head.scale.z = 0.3;
const path = new THREE.CatmullRomCurve3([V(0.6, 0.85, 0), V(0.1, 0.85, 0), V(-0.2, 1.3, 0), V(0.2, 1.75, 0), V(0.75, 1.75, 0), V(1.1, 1.6, 0)]);
const pathTube = reg(tube(path.points, 0.06, 0xffe14a)); pathTube.position.copy(head.position); pathTube.position.z += 0.5;
const retroP = makeEmitter(14, 0xffe14a, 0.07);
function alongPath(im, lt, t0, n, speed = 0.4) {
  if (lt < t0) { im.visible = false; return; } im.visible = true; const M = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const u = ((lt - t0) * speed + i / n) % 1; const p = path.getPointAt(u).add(head.position); M.makeTranslation(p.x, p.y, p.z + 0.6); im.setMatrixAt(i, M); }
  im.instanceMatrix.needsUpdate = true;
}
const lblRetro = reg(label('RETRONASAL', 1.6, { color: '#ffe14a', size: 100 })); lblRetro.position.set(0.4, 3.0, 0.3);
// cerebro
const brain = reg(new THREE.Group()); { const R = rng(6); for (let i = 0; i < 9; i++) { const s = sph(0.32, PINK, 16); s.position.set((R() - 0.5) * 0.9, 0.3 + (R() - 0.5) * 0.4, (R() - 0.5) * 0.5); brain.add(s); } }
brain.position.set(0.5, 2.3, 0);
const sigA = reg(makeArrow(0xffe14a, 0.9, 0.1)); const sigB = reg(makeArrow(0x8fd3f0, 0.9, 0.1));
const tongueS = reg(tongue.clone()); tongueS.scale.setScalar(0.5); tongueS.position.set(-0.1, 0.7, 0.3);
const noseS = reg(makeNose(0xf2c4b0, 0.6)); noseS.position.set(1.2, 0.5, 0.3);
// nariz tapada
const plug = reg(new THREE.Group()); { const a = sph(0.22, 0xb8e07a, 12); a.position.set(-0.2, 0.15, 0.6); const b = sph(0.22, 0xb8e07a, 12); b.position.set(0.2, 0.15, 0.6); plug.add(a, b); }
const bounceP = makeEmitter(12, 0xffe14a, 0.08);
const tissue = reg(box(0.5, 0.35, 0.5, COL.BLANCO, 0.1));
// gomita (osito cuadrado)
const gummy = reg(new THREE.Group()); { const c = 0xff6b6b; const b = box(0.5, 0.55, 0.35, c, 0.14); b.position.y = 0.4; const h = box(0.42, 0.38, 0.32, c, 0.12); h.position.y = 0.85;
  [-1, 1].forEach(k => { const e = sph(0.08, c, 10); e.position.set(k * 0.16, 1.05, 0); const a = box(0.14, 0.24, 0.14, c, 0.06); a.position.set(k * 0.3, 0.5, 0); const l = box(0.16, 0.2, 0.16, c, 0.06); l.position.set(k * 0.14, 0.1, 0); gummy.add(e, a, l); }); gummy.add(b, h); }
const tagDulce = reg(label('SOLO DULCE', 1.6, { color: '#f6f6ee', size: 100 }));
const burst = makeEmitter(30, 0xff6b6b, 0.08);
const tagFresa = reg(label('¡FRESA!', 1.5, { color: '#ff8a80', size: 130 }));
// gourmand
const vial = reg(makeVial(0xc89a6a, 1.2, COL.ORO, 'GOURMAND'));
const vanilla = reg(new THREE.Group()); { const v = cyl(0.04, 0.04, 1.0, 0x3a2a1a, 8); v.rotation.z = 1.2; vanilla.add(v); const f = sph(0.12, 0xfff3c0, 10); f.position.set(0.4, 0.2, 0); vanilla.add(f); }
const caramel = reg(new THREE.Group()); { const c = box(0.3, 0.3, 0.3, 0xd98c3a, 0.06); caramel.add(c); }
const beans = reg(new THREE.Group()); { for (let i = 0; i < 5; i++) { const b = sph(0.1, 0x5a3a20, 10); b.scale.set(1, 0.6, 1.3); b.position.set(i * 0.18 - 0.36, 0.06, (i % 2) * 0.15); beans.add(b); } }
// pastel
const cake = reg(new THREE.Group()); { const a = cyl(0.6, 0.6, 0.4, 0xf6d2a0, 24); a.position.y = 0.2; const b = cyl(0.62, 0.62, 0.1, COL.ROSA, 24); b.position.y = 0.45; const c = cyl(0.45, 0.45, 0.35, 0xf6d2a0, 24); c.position.y = 0.67; const d = cyl(0.47, 0.47, 0.08, COL.ROSA, 24); d.position.y = 0.88;
  const ch = sph(0.1, COL.ROJO, 12); ch.position.y = 1.0; cake.add(a, b, c, d, ch); }
const sniffP = makeEmitter(16, 0xf6f6ee, 0.05);
// gorro de chef y plato
const hat = reg(new THREE.Group()); { const b = cyl(0.3, 0.3, 0.25, COL.BLANCO, 16); const t = sph(0.38, COL.BLANCO, 16); t.position.y = 0.3; t.scale.y = 0.8; hat.add(b, t); }
const dish = reg(new THREE.Group()); { const p = cyl(0.55, 0.4, 0.06, COL.BLANCO, 24); const f = sph(0.3, 0xe9a23b, 16); f.scale.y = 0.4; f.position.y = 0.06; dish.add(p, f); }
const one = reg(label('1º NARIZ', 1.4, { color: '#ffe14a', size: 110 }));
const two = reg(label('2º BOCA', 1.2, { color: '#f6f6ee', size: 110 }));
// ecuación final
const eq = ['LENGUA', '+', 'NARIZ', '=', 'SABOR'].map((t, i) => reg(label(t, i % 2 ? 0.5 : 1.05, { color: i === 4 ? '#ffe14a' : '#f6f6ee', size: 140 })));

const SCENES = {
  gancho(lt, d, cue) { HB(lt, -0.7, 0.3, 0.3, { sad: 1 }); show(tissue); tissue.position.set(-0.15, 0.9, 0.7); show(dish); dish.position.set(0.9, 0.7, 0.3);
    const L = C(cue, 'lengua', 2.5); if (lt > L) { show(tongue); popIn(tongue, lt, L); tongue.position.set(0.8, 2.2, 0); }
    return cam(lt, d, V(0, 1.3, 0), 8.5, 0.8); },
  lengua(lt, d, cue) { show(tongue); tongue.position.set(0.1, 0.4, 0); tongue.rotation.x = 0.7; HB(lt, -1.3, 0.8, 0.5, { point: 1 });
    FIVE.forEach((o, i) => { const a = -1.0 + i * 0.5; o.position.set(0.1 + Math.cos(a + 1.57) * 1.3, 2.1 + Math.sin(a + 1.57) * 0.55 - 0.3, 0.2); popIn(o, lt, 0.6 + i * 0.45); o.rotation.y = lt; });
    NAMES.forEach((n, i) => { n.position.copy(FIVE[i].position).add(V(0, -0.42, 0.2)); popIn(n, lt, 0.75 + i * 0.45); });
    return cam(lt, d, V(0, 1.5, 0), 8.5, 0.6); },
  fresa(lt, d, cue) { popIn(straw, lt, 0.1); straw.position.set(0.2, 0.3, 0); straw.rotation.y = lt * 0.6; popIn(qmark, lt, 0.6); qmark.position.set(0.2, 2.1, 0);
    const c = C(cue, 'cafe', 2.2); popIn(choco, lt, c - 0.6); choco.position.set(-0.9, 0.3, 0.6); popIn(coffee, lt, c); coffee.position.set(1.2, 0.5, 0.5);
    HB(lt, -1.3, -0.5, 0.4, { shrug: 1 });
    return cam(lt, d, V(0, 1.2, 0), 8, 0.8); },
  nariz(lt, d) { popIn(nose, lt, 0.2); nose.position.set(0.5, 0.2, 0); nose.rotation.y = Math.sin(lt) * 0.3; HB(lt, -1.0, 0.5, 0.4, { point: 1 });
    return cam(lt, d, V(0, 1.2, 0), 8, 0.6); },
  retro(lt, d, cue) { show(head); const b = C(cue, 'boca', 1.0); if (lt > b) { show(pathTube); pathTube.scale.setScalar(1); }
    alongPath(retroP, lt, b, 14, 0.35); popIn(lblRetro, lt, C(cue, 'retro', 3));
    return cam(lt, d, V(0.3, 1.5, 0), 11, 0.4, -0.05, 0.05); },
  mezcla(lt, d, cue) { show(tongueS, noseS); popIn(brain, lt, 0.3); brain.rotation.y = Math.sin(lt) * 0.2; HB(lt, -1.3, 0.8, 0.5, { look: [1, 1] });
    const s = C(cue, 'senales', 0.8); if (lt > s) { show(sigA, sigB); const p = easeOut(prog(lt, s, s + 0.8)); pointArrow(sigA, V(-0.1, 1.0, 0.3), lerpV(V(-0.1, 1.0, 0.3), V(0.2, 1.9, 0), p)); pointArrow(sigB, V(1.2, 1.1, 0.3), lerpV(V(1.2, 1.1, 0.3), V(0.8, 1.9, 0), p)); }
    if (lt > s + 1) brain.scale.setScalar(1 + Math.sin(lt * 8) * 0.04);
    return cam(lt, d, V(0.2, 1.4, 0), 8, 0.6); },
  gripa(lt, d, cue) { show(nose); nose.position.set(0.3, 0.2, 0); popIn(plug, lt, 0.6); plug.position.set(0.3, 0.2, 0); plug.scale.setScalar(1.4); HB(lt, -1.2, 0.6, 0.4, { sad: 1 });
    const n = C(cue, 'nollega', 2); if (lt > n) { show(bounceP); const M = new THREE.Matrix4(); for (let i = 0; i < 12; i++) { const u = ((lt - n) * 0.9 + i / 12) % 1; const y = u < 0.5 ? lerp(-0.6, 0.3, u * 2) : lerp(0.3, -0.6, (u - 0.5) * 2); M.makeTranslation(0.3 + (i % 3 - 1) * 0.2, y, 1.2 + (u < 0.5 ? -u : u - 1) * 0.6); bounceP.setMatrixAt(i, M); } bounceP.instanceMatrix.needsUpdate = true; }
    return cam(lt, d, V(0, 1.0, 0), 8, 0.6); },
  prueba(lt, d, cue) { const t = C(cue, 'tapa', 1); HB(lt, -0.7, 0.3, 0.3, lt > t ? { nose: 1 } : { talk: 1 }); popIn(gummy, lt, C(cue, 't', 2) - 0.6); gummy.position.set(0.9, 0, 0.3); gummy.rotation.y = -0.4;
    const s = C(cue, 'dulce', 3.5); popIn(tagDulce, lt, s); tagDulce.position.set(0.3, 2.6, 0.2);
    return cam(lt, d, V(0.1, 1.2, 0), 8, 0.6); },
  suelta(lt, d, cue) { const s = C(cue, 'suelta', 0.8); HB(lt, -0.7, 0.3, 0.3, lt < s ? { nose: 1 } : { cheer: 1 }); show(gummy); gummy.position.set(0.9, 0, 0.3); gummy.rotation.y = -0.4;
    emit(burst, lt, { t0: s + 0.3, t1: s + 1.0, origin: V(0, 1.5, 0.5), dir: V(0, 1, 0), speed: 2, spread: 1.5, life: 1.2, grav: 2, seed: 3 }); 
    return cam(lt, d, V(0.1, 1.2, 0), 8, 0.6); },
  gourmand(lt, d, cue) { popIn(vial, lt, 0.2); vial.position.set(0.2, 0, 0); vial.rotation.y = Math.sin(lt) * 0.3; const c = C(cue, 'cafe2', 1.5);
    popIn(vanilla, lt, c - 0.8); vanilla.position.set(-0.6, 1.8, 0.3); popIn(caramel, lt, c - 0.4); caramel.position.set(1.0, 1.6, 0.3); caramel.rotation.set(lt, lt, 0); popIn(beans, lt, c); beans.position.set(0.3, 0.05, 0.9);
    HB(lt, -1.3, 0.3, 0.5, { talk: 1 }); return cam(lt, d, V(0, 1.2, 0), 8, 0.6); },
  antojo(lt, d, cue) { popIn(cake, lt, C(cue, 'postre', 1)); cake.position.set(0.7, 0, 0.3); cake.rotation.y = lt * 0.4; HB(lt, -0.8, 0.3, 0.4, { jump: lt > 1.5, look: [1, -0.5] });
    emit(sniffP, lt, { t0: 0.5, origin: V(0.7, 1.1, 0.3), dir: V(-1, 0.5, 0), speed: 0.8, spread: 0.3, life: 1.6, seed: 5 });
    return cam(lt, d, V(0, 1.2, 0), 8, 0.6); },
  bebes(lt, d, cue) { HB(lt, -0.6, 0.3, 0.3, { nose: lt < 2.5 }); show(hat); hat.position.set(-0.6, 2.0, 0.3); show(dish); dish.position.set(0.8, 0.8, 0.4);
    emit(sniffP, lt, { t0: 0.2, origin: V(0.8, 1.0, 0.4), dir: V(-1, 0.6, 0), speed: 0.8, spread: 0.3, life: 1.4, seed: 6 });
    const p = C(cue, 'primero', 3); popIn(one, lt, p); one.position.set(0.3, 2.9, 0.2); popIn(two, lt, p + 0.5); two.position.set(0.3, 2.45, 0.2);
    return cam(lt, d, V(0.1, 1.4, 0), 8, 0.6); },
  final(lt, d, cue) { const P = [[-0.75, 2.6], [0.0, 2.6], [0.7, 2.6], [-0.45, 2.05], [0.35, 2.05]]; eq.forEach((e, i) => { e.position.set(P[i][0], P[i][1], 0.3); popIn(e, lt, 0.2 + i * 0.35); }); HB(lt, -0.2, 0.4, 0.1, { cheer: lt > C(cue, 'oliendo', 2.5) });
    bot.scale.setScalar(0.72); return cam(lt, d, V(0, 1.4, 0), 8.2, 0.5); },
};
