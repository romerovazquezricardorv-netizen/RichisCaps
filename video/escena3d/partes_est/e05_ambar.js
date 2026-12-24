
// ================================================================== 05 · CÓMIC · El ámbar del perfume no es una piedra
const bot = reg(makeBot(COL.NARANJA));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const AMB = 0xe9a23b, RESIN = 0x9a5a1a;
const vialA = reg(makeVial(AMB, 1.2, COL.ORO, 'AMBRE'));
// piedra de ámbar (joya) con mosquito
const gem = reg(new THREE.Group()); { const g = mesh(new THREE.IcosahedronGeometry(0.55, 0), toon(0xf2a630, { transparent: true, opacity: 0.85 })); g.scale.set(1.2, 0.9, 0.9); const bug = box(0.16, 0.05, 0.05, COL.NEGRO, 0.01); bug.position.set(0, 0, 0.1); gem.add(g, bug); }
const tagFosil = reg(label('RESINA FÓSIL', 1.4, { bg: '#ffffff', size: 90 }));
const noSmell = reg(label('0 OLOR', 0.9, { bg: '#ffffff', color: '#e0342a', size: 100 }));
// ballena
const whale = reg(new THREE.Group()); { const b = sph(0.8, 0x4a6fa5, 20); b.scale.set(1.6, 0.8, 0.8); b.position.y = 0.7; const belly = sph(0.7, 0xdde6f0, 16); belly.scale.set(1.4, 0.5, 0.75); belly.position.set(0.1, 0.5, 0.05);
  const tail = box(0.25, 0.6, 0.5, 0x4a6fa5, 0.08); tail.position.set(-1.35, 0.9, 0); tail.rotation.z = 0.6; const fl = box(0.6, 0.1, 0.3, 0x4a6fa5, 0.04); fl.position.set(-1.6, 1.2, 0); fl.rotation.z = 0.6;
  const e = sph(0.07, COL.NEGRO, 8); e.position.set(0.95, 0.85, 0.55); whale.add(b, belly, tail, fl, e); }
const bigX = reg(label('✕', 1.2, { color: '#e0342a', size: 180 }));
// acorde: tres ingredientes en frasquitos + matraz
const jarL = reg(makeVial(RESIN, 0.7, COL.NEGRO, 'LABDANO')), jarV = reg(makeVial(0xf6e2a0, 0.7, COL.NEGRO, 'VAINILLA')), jarB = reg(makeVial(0xc8763a, 0.7, COL.NEGRO, 'BENJUÍ'));
[jarL, jarV, jarB].forEach(j => j.scale.setScalar(0.9));
const bowl = reg(lathe([[0.001, 0], [0.5, 0.03], [0.7, 0.35], [0.72, 0.4]], toon(COL.BLANCO, { side: THREE.DoubleSide }), 24));
const swirl = makeEmitter(24, AMB, 0.07);
const plus1 = reg(label('+', 0.4, { size: 180 })), plus2 = reg(label('+', 0.4, { size: 180 }));
// jara + Mediterráneo
const cistus = reg(new THREE.Group()); { const b = makeTuft(0x4f7f3a, 12, 0.9, 5); cistus.add(b); [[0.3, 0.9, 0.2], [-0.25, 0.8, 0.25], [0.05, 1.0, -0.2]].forEach(([x, y, z]) => { const f = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = sph(0.12, COL.BLANCO, 10); p.scale.set(1, 0.3, 1); p.position.set(Math.cos(i * 1.256) * 0.1, 0, Math.sin(i * 1.256) * 0.1); f.add(p); } const c = sph(0.05, 0xf6c400, 8); f.add(c); f.position.set(x, y, z); cistus.add(f); }); }
const sea = reg(new THREE.Group()); { const w = box(6, 0.04, 3, 0x3a8fd8, 0.01); w.position.set(0, 0.02, -2.5); sea.add(w); }
const drip = makeEmitter(6, RESIN, 0.05);
// cabra con barba
function makeGoat() { const g = new THREE.Group(); const c = 0xe8e0d0; const b = box(1.1, 0.55, 0.5, c, 0.15); b.position.y = 0.7; const h = box(0.38, 0.4, 0.34, c, 0.1); h.position.set(0.7, 1.05, 0);
  const beard = mesh(new THREE.ConeGeometry(0.11, 0.35, 8), RESIN); beard.rotation.z = Math.PI; beard.position.set(0.8, 0.72, 0);
  [-1, 1].forEach(k => { const horn = mesh(new THREE.ConeGeometry(0.05, 0.3, 6), 0x9a8a70); horn.position.set(0.62, 1.35, k * 0.1); horn.rotation.z = 0.5; const e = sph(0.04, COL.NEGRO, 6); e.position.set(0.88, 1.12, k * 0.12); g.add(horn, e); });
  [-0.38, 0.38].forEach(x => [-0.17, 0.17].forEach(z => { const l = box(0.12, 0.45, 0.12, c, 0.03); l.position.set(x, 0.22, z); g.add(l); })); g.add(b, h, beard); g.userData.beard = beard; keep(beard); return g; }
const goat = reg(makeGoat()); goat.position.set(0.4, 0, 0); goat.rotation.y = -0.3;
const comb = reg(new THREE.Group()); { const b = box(0.6, 0.12, 0.06, COL.MADERA, 0.02); comb.add(b); for (let i = 0; i < 9; i++) { const t = box(0.03, 0.18, 0.03, COL.MADERA, 0.005); t.position.set(-0.26 + i * 0.065, -0.13, 0); comb.add(t); } }
const zas = reg(label('¡ZAS!', 1.2, { color: '#e0342a', bg: '#ffffff', size: 140 }));
// vainilla + benjuí → caramelo
const pod = reg(new THREE.Group()); { const v = cyl(0.05, 0.04, 1.2, 0x3a2414, 8); v.rotation.z = 1.3; const f = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = sph(0.14, 0xfff2c0, 10); p.scale.set(1, 0.3, 0.6); p.rotation.y = i * 1.256; p.position.set(Math.cos(i * 1.256) * 0.12, 0, Math.sin(i * 1.256) * 0.12); f.add(p); } f.position.set(0.7, 0.3, 0); pod.add(v, f); }
const caramel = reg(new THREE.Group()); for (let i = 0; i < 3; i++) { const c = box(0.32, 0.22, 0.32, 0xd98c2a, 0.06); c.position.set(i * 0.4 - 0.4, 0.11, (i % 2) * 0.2); caramel.add(c); }
// cobija
const blanket = reg(new THREE.Group()); { const b = box(2.0, 0.12, 1.4, 0xd8644a, 0.06); b.position.y = 0.06; blanket.add(b); for (let i = 0; i < 4; i++) { const s = box(2.02, 0.13, 0.1, 0xf2d0a0, 0.02); s.position.set(0, 0.065, -0.5 + i * 0.33); blanket.add(s); } }
const heat = makeEmitter(16, 0xffb44a, 0.06);
// confusión: bocadillo francés
const bubble = reg(label('AMBRE = AMBRE?', 1.7, { bg: '#ffffff', size: 100 }));
const qm = reg(label('?', 0.6, { color: '#e0342a', size: 180 }));
const pow = makeEmitter(14, 0xffffff, 0.08);

const SCENES = {
  gancho(lt, d, cue) { popIn(vialA, lt, 0.1); vialA.position.set(0.5, 0, 0.2); vialA.rotation.y = Math.sin(lt) * 0.3; const p = C(cue, 'piedra', 2); popIn(gem, lt, p); gem.position.set(0.5, 2.2, 0.3); gem.rotation.y = lt;
    if (lt > p + 0.6) { show(bigX); bigX.position.set(0.5, 2.2, 0.8); } HB(lt, -0.9, 0.5, 0.3, { talk: 1 }); return cam(lt, d, V(0.1, 1.3, 0), 8, 0.6); },
  fosil(lt, d, cue) { popIn(gem, lt, 0.1); gem.position.set(0.4, 1.2, 0); gem.rotation.y = lt * 0.6; gem.scale.multiplyScalar(1.4); popIn(tagFosil, lt, C(cue, 'fosil', 0.6)); tagFosil.position.set(0.4, 2.3, 0.3);
    popIn(noSmell, lt, C(cue, 't', 2.5) - 0.4); noSmell.position.set(0.6, 0.3, 0.6); HB(lt, -1.0, 0.7, 0.4, { shrug: lt > 2 }); return cam(lt, d, V(0.1, 1.3, 0), 8, 0.5); },
  gris(lt, d, cue) { popIn(whale, lt, C(cue, 'ballena', 1) - 0.4); whale.position.set(0.3, 0, -0.4); whale.rotation.y = -0.4 + Math.sin(lt) * 0.08; whale.position.y = Math.sin(lt * 2) * 0.06;
    if (lt > C(cue, 'ballena', 1) + 0.8) { popIn(bigX, lt, C(cue, 'ballena', 1) + 0.8); bigX.position.set(0.3, 1.1, 0.8); } HB(lt, -1.1, 0.9, 0.4, { point: 1 }); return cam(lt, d, V(0, 1.1, 0), 8.5, 0.6); },
  acorde(lt, d, cue) { popIn(bowl, lt, 0.2); bowl.position.set(0.3, 0, 0.3); emit(swirl, lt, { t0: C(cue, 'acorde', 1.2), origin: V(0.3, 0.6, 0.3), dir: V(0, 1, 0), speed: 0.5, spread: 1.0, life: 1.8, grow: true, seed: 3 });
    HB(lt, -1.0, 0.4, 0.4, { cheer: lt > C(cue, 'acorde', 1.2) + 0.5 }); return cam(lt, d, V(0.1, 1.1, 0), 7.5, 0.8); },
  receta(lt, d, cue) { const b = C(cue, 'benjui', 3); [jarL, jarV, jarB].forEach((j, i) => { j.position.set(-0.7 + i * 0.8, 0, 0.2); popIn(j, lt, 0.5 + i * (b - 0.5) / 2); j.rotation.y = Math.sin(lt + i) * 0.2; });
    popIn(plus1, lt, 0.7); plus1.position.set(-0.3, 0.6, 0.5); popIn(plus2, lt, 0.7 + (b - 0.5) / 2); plus2.position.set(0.5, 0.6, 0.5); return cam(lt, d, V(0.1, 0.8, 0), 7.2, 0.5); },
  labdano(lt, d, cue) { popIn(cistus, lt, 0.2); cistus.position.set(0.4, 0, 0.2); cistus.scale.setScalar(1.4); const m = C(cue, 'medit', 2.5); if (lt > m) show(sea);
    emit(drip, lt, { t0: 0.8, origin: V(0.5, 1.0, 0.4), dir: V(0, -1, 0), speed: 0.4, spread: 0.2, life: 1.3, seed: 1 }); HB(lt, -1.0, 0.7, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.1, 0), 8, 0.9); },
  cabras(lt, d, cue) { const r = C(cue, 'rara', 0.8); popIn(goat, lt, C(cue, 't', 2.5) - 0.8); goat.position.set(0.5, 0, 0); goat.userData.beard.scale.setScalar(1 + Math.sin(lt * 3) * 0.05);
    HB(lt, -1.0, 0.7, 0.4, { scared: lt > C(cue, 't', 2.5) }); if (lt > C(cue, 't', 2.5)) { show(zas); zas.position.set(0.7, 2.4, 0.4); zas.rotation.z = -0.1; zas.scale.setScalar(1 + 0.2 * Math.max(0, 1 - (lt - C(cue, 't', 2.5)) * 4)); }
    return cam(lt, d, V(0.1, 1.1, 0), 8, 0.7); },
  peine(lt, d, cue) { show(goat, cistus); goat.position.set(0.4, 0, 0); cistus.position.set(1.4, 0, -0.6); cistus.scale.setScalar(1); const pn = C(cue, 't', 3);
    if (lt > pn - 0.8) { show(comb); comb.position.set(1.2 + Math.sin(lt * 6) * 0.08, 0.75 + Math.sin(lt * 6) * 0.15, 0.25); emit(drip, lt, { t0: pn - 0.5, origin: V(1.2, 0.6, 0.2), dir: V(0, -1, 0), speed: 0.6, spread: 0.3, life: 0.8, seed: 2 }); }
    HB(lt, -0.95, 0.6, 0.5, { hold: lt > pn - 0.8 }); return cam(lt, d, V(0.3, 1.0, 0), 7.5, 0.7); },
  vainilla(lt, d, cue) { popIn(pod, lt, 0.2); pod.position.set(0.1, 1.8, 0.2); pod.rotation.y = Math.sin(lt) * 0.4; popIn(caramel, lt, C(cue, 'caramelo', 2.5)); caramel.position.set(0.5, 0, 0.6);
    HB(lt, -1.0, 0.3, 0.4, { talk: 1 }); return cam(lt, d, V(0.1, 1.2, 0), 8, 0.6); },
  calido(lt, d, cue) { show(blanket); blanket.position.set(0.2, 0, 0.2); HB(lt, 0.2, 0.2, 0, { sad: 0 }); bot.position.y = 0.12; bot.userData.P.eyes.scale.y = 0.15;
    emit(heat, lt, { origin: V(0.2, 0.4, 0.2), dir: V(0, 1, 0), speed: 0.5, spread: 0.6, life: 2, box: V(1.6, 0.1, 1), grow: true, seed: 5 }); return cam(lt, d, V(0.2, 1.0, 0), 7, 1.3); },
  nombre(lt, d, cue) { show(gem, whale); gem.position.set(-0.4, 2.3, 0.3); gem.rotation.y = lt; whale.position.set(0.6, 0, -1.0); whale.scale.setScalar(0.6);
    popIn(bubble, lt, C(cue, 'frances', 2.5)); bubble.position.set(0.25, 3.0, 0.4); popIn(qm, lt, 0.6); qm.position.set(-1.0, 2.2, 0.5); HB(lt, -0.9, 0.7, 0.4, { shrug: 1 }); return cam(lt, d, V(0.1, 1.5, 0), 8, 0.5); },
  hoy(lt, d, cue) { show(jarL); jarL.position.set(-0.2, 0, 0.2); const l = C(cue, 'lab', 3); popIn(jarV, lt, l); jarV.position.set(0.8, 0, 0.2);
    HB(lt, -1.0, 0.7, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.0, 0), 7, 0.5); },
  final(lt, d, cue) { popIn(vialA, lt, 0.2); vialA.position.set(0.5, 0, 0.2); vialA.rotation.y = lt * 0.5; emit(pow, lt, { t0: C(cue, 't', 2), origin: V(0.5, 1.4, 0.2), dir: V(0, 1, 0), speed: 2, spread: 1.6, life: 0.9, seed: 7 });
    HB(lt, -0.9, 0.5, 0.4, { cheer: lt > C(cue, 't', 2) }); return cam(lt, d, V(0.1, 1.2, 0), 7.5, 0.6); },
};
