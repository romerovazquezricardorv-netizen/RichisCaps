
// ================================================================== 04 · PS2 · El sándalo y los contrabandistas
const bot = reg(makeBot(COL.AMBAR));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), 0, z); bot.rotation.y = ry; return pose(bot, lt, o); };
const BARK = 0x7a5236, HEART = 0xd99a4a, SAP = 0xe8c890, LEAF = 0x4f8f3a;
const tree = reg(makeTree(1.8, 0.9, LEAF, BARK)); tree.position.set(0.6, 0, -0.3);
// contrabandista
function makeSmuggler() { const g = new THREE.Group(); const b = box(0.7, 0.9, 0.45, 0x2a2a30, 0.08); b.position.y = 0.85; const h = box(0.45, 0.42, 0.42, 0xc89a7a, 0.08); h.position.y = 1.52;
  const hat = cyl(0.38, 0.38, 0.05, 0x1a1a1a, 12); hat.position.y = 1.75; const hat2 = cyl(0.22, 0.24, 0.25, 0x1a1a1a, 12); hat2.position.y = 1.88; const mask = box(0.46, 0.12, 0.05, 0x1a1a1a, 0.02); mask.position.set(0, 1.56, 0.21);
  [-1, 1].forEach(k => { const l = box(0.22, 0.42, 0.22, 0x3a3a44, 0.05); l.position.set(k * 0.18, 0.2, 0); const a = box(0.18, 0.6, 0.18, 0x2a2a30, 0.05); a.position.set(k * 0.45, 0.85, 0); g.add(l, a); });
  g.add(b, h, hat, hat2, mask); return g; }
const smug = reg(makeSmuggler()); smug.position.set(1.2, 0, 0.2); smug.rotation.y = -0.5;
const flash = reg(new THREE.Group()); { const c = cyl(0.05, 0.05, 0.3, COL.NEGRO, 8); c.rotation.z = Math.PI / 2; const beam = mesh(new THREE.ConeGeometry(0.4, 1.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2a0, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.z = Math.PI / 2; beam.position.x = -0.9; flash.add(c, beam); }
// tronco cortado
const log = reg(new THREE.Group()); { const c = cyl(0.7, 0.7, 1.6, BARK, 16); c.rotation.z = Math.PI / 2; c.position.y = 0.7; const face = cyl(0.66, 0.66, 0.02, SAP, 16); face.rotation.z = Math.PI / 2; face.position.set(0.81, 0.7, 0);
  const core = cyl(0.36, 0.36, 0.03, HEART, 16); core.rotation.z = Math.PI / 2; core.position.set(0.82, 0.7, 0); const r1 = tor(0.5, 0.012, 0xb88a5a, 20); r1.rotation.y = Math.PI / 2; r1.position.set(0.83, 0.7, 0); log.add(c, face, core, r1); }
log.position.set(0.0, 0, 0); log.rotation.y = -0.6;
const tagHeart = reg(label('ACEITE', 1.0, { bg: '#fff4d0', size: 110 }));
const roots = reg(new THREE.Group()); [[-0.6, -0.4], [0.5, -0.5], [0.0, 0.6], [-0.5, 0.5], [0.6, 0.4]].forEach(([x, z], i) => { const t = tube([V(0, 0.05, 0), V(x * 0.6, -0.1, z * 0.6), V(x * 1.3, 0.02, z * 1.3), V(x * 1.9, 0.04, z * 1.9)], 0.06 - i * 0.004, HEART, 16); roots.add(t); });
// reloj + arbolito
const clock = reg(makeClock()); clock.position.set(0.6, 2.4, 0); clock.scale.setScalar(0.8);
const sap = reg(makeTree(0.5, 0.3, LEAF, BARK)); sap.position.set(0.6, 0, 0.2);
// parásito
const host = reg(makeTuft(0x6faa4a, 9, 0.9, 7)); host.position.set(1.4, 0, 0.0);
const rootLink = new THREE.CatmullRomCurve3([V(0.4, 0.04, 0), V(0.8, -0.0, 0.2), V(1.1, 0.04, 0.1), V(1.4, 0.04, 0)]);
const rlTube = reg(tube(rootLink.points, 0.05, HEART, 24));
const sucks = makeEmitter(8, 0x5ab8f0, 0.06);
// Mysore
const signMy = reg(makeSign('MYSORE · INDIA', 1.7, '#fff4d0')); signMy.position.set(-0.3, 0, -0.6);
const vialSan = reg(makeVial(HEART, 1.1, COL.ORO, 'SÁNDALO'));
const cream = makeEmitter(22, 0xfff0d0, 0.07);
// tala
const axe = reg(new THREE.Group()); { const h = box(0.08, 1.0, 0.08, COL.MADERA, 0.02); h.position.y = 0.5; const b = box(0.35, 0.25, 0.06, COL.ACERO, 0.02); b.position.set(0.15, 0.95, 0); axe.add(h, b); }
const forest = [[-0.6, -0.6], [0.4, -0.9], [1.2, -0.4], [-1.3, -1.1], [0.9, -1.6]].map(([x, z], i) => { const t = reg(makeTree(1.5, 0.75, LEAF, BARK)); t.position.set(x, 0, z); return t; });
const stumps = forest.map(t => { const s = reg(cyl(0.2, 0.24, 0.25, BARK, 10)); s.position.set(t.position.x, 0.12, t.position.z); return s; });
const chips = makeEmitter(20, SAP, 0.05);
// noche
const moon = reg(sph(0.35, 0xfff6c8, 16)); moon.position.set(-1.0, 3.6, -3);
const logCarry = reg(cyl(0.18, 0.18, 1.4, BARK, 10)); logCarry.rotation.z = Math.PI / 2;
// protegido
const fence = reg(new THREE.Group()); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const p = box(0.08, 0.7, 0.08, 0xdddddd, 0.02); p.position.set(Math.cos(a) * 1.0, 0.35, Math.sin(a) * 1.0); fence.add(p); }
{ const r1 = tor(1.0, 0.02, 0xdddddd, 24); r1.rotation.x = Math.PI / 2; r1.position.y = 0.55; const r2 = r1.clone(); r2.position.y = 0.3; fence.add(r1, r2); }
const tagNum = reg(label('Nº 0471', 0.8, { bg: '#ffe14a', size: 100 }));
const signProt = reg(makeSign('PROTEGIDO', 1.4, '#ffffff', '#c0201a'));
// plantaciones
const rows = reg(new THREE.Group()); for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const t = makeTree(0.6 + r * 0.05, 0.35, LEAF, BARK); t.position.set(-1.2 + k * 0.6, 0, -r * 0.8); rows.add(t); }
const signAu = reg(makeSign('AUSTRALIA', 1.3, '#fff4d0'));
// piel
const arm = reg(new THREE.Group()); { const a = box(2.2, 0.45, 0.5, 0xd9a07a, 0.18); a.position.y = 0.9; const hand = box(0.5, 0.42, 0.6, 0xd9a07a, 0.16); hand.position.set(1.3, 0.92, 0); arm.add(a, hand);
  for (let i = 0; i < 4; i++) { const f = box(0.42, 0.13, 0.13, 0xd9a07a, 0.05); f.position.set(1.72, 0.92, -0.22 + i * 0.145); arm.add(f); } const th = box(0.3, 0.13, 0.14, 0xd9a07a, 0.05); th.position.set(1.4, 0.92, 0.38); th.rotation.y = -0.6; arm.add(th);
  const tbl = box(3.2, 0.12, 1.6, COL.MADERA, 0.03); tbl.position.y = 0.6; arm.add(tbl); const wl = box(0.3, 0.47, 0.54, 0x333333, 0.05); wl.position.set(0.85, 0.9, 0); arm.add(wl); }
const skinP = makeEmitter(18, 0xfff0d0, 0.06);
// sintético
const flaskS = reg(new THREE.Group()); { const f = lathe([[0.001, 0], [0.5, 0.02], [0.5, 0.1], [0.16, 0.8], [0.13, 1.1], [0.15, 1.15]], glassMat(0xddeeff, 0.35), 12); const l = layer(0.45, HEART); l.scale.y = 0.2; flaskS.add(f, l); }
const molSan = reg(makeMol([[0, 0, 0, COL.GRIS, 0.2], [0.4, 0.25, 0, COL.GRIS, 0.2], [0.8, 0, 0, COL.GRIS, 0.2], [0.4, 0.7, 0, COL.ROJO, 0.2], [-0.4, 0.25, 0, COL.GRIS, 0.2], [1.2, 0.25, 0, COL.GRIS, 0.2]], [[0, 1], [1, 2], [1, 3], [0, 4], [2, 5]]));
const eqTag = reg(label('≈', 0.6, { color: '#ffffff', size: 180 }));
// calendario
const cal = reg(new THREE.Group()); { const b = box(1.0, 1.1, 0.06, COL.BLANCO, 0.03); const top = box(1.0, 0.25, 0.08, COL.ROJO, 0.03); top.position.y = 0.45; cal.add(b, top); }
const yearsTag = reg(label('', 0.9, { size: 120 }));
const yearTex = [10, 20, 30, 40].map(n => labelTex(n + ' AÑOS', { size: 120 }));

const SCENES = {
  gancho(lt, d, cue) { show(tree); HB(lt, -0.8, 0.4, 0.3, { talk: 1 }); const v = C(cue, 'vida', 2.5); if (lt > v) { slideIn(smug, lt, v, V(1.5, 0, 0)); show(flash); flash.position.set(smug.position.x - 0.3, 1.1, 0.4); flash.rotation.z = Math.sin(lt * 2) * 0.15; }
    return cam(lt, d, V(0.1, 1.3, 0), 8.5, 0.7, -0.15, 0.1); },
  arbol(lt, d, cue) { show(tree); tree.position.set(0.3, 0, -0.3); HB(lt, -1.0, 0.6, 0.4, { point: 1 }); return cam(lt, d, V(0.1, 1.6, 0), 8.5, 0.5, 0.1, -0.1); },
  corazon(lt, d, cue) { popIn(log, lt, 0.1); popIn(tagHeart, lt, 0.8); tagHeart.position.set(0.6, 1.75, 0.6); const r = C(cue, 'raices', 2.5); if (lt > r) { show(roots); roots.position.set(-0.6, 0, 0.6); roots.scale.setScalar(easeOut(prog(lt, r, r + 0.8)) * 0.9 + 0.001); }
    return cam(lt, d, V(0, 0.9, 0), 7, 1.1, 0.25, 0.05); },
  tiempo(lt, d, cue) { show(clock); clock.userData.set(lt * 3); const g = easeIO(prog(lt, 0.5, d - 0.5)); show(sap); sap.scale.setScalar(0.4 + g * 1.6); HB(lt, -1.0, 0.6, 0.4, { look: [1, 1] });
    return cam(lt, d, V(0.1, 1.4, 0), 8.5, 0.5); },
  parasito(lt, d, cue) { show(sap); sap.position.set(0.0, 0, 0); sap.scale.setScalar(1.6); show(host); const o = C(cue, 'otros', 1.5); if (lt > o) { show(rlTube); onRoot(lt, o); }
    HB(lt, -1.0, 0.9, 0.5, { point: 1 }); return cam(lt, d, V(0.15, 0.9, 0), 7.8, 1.4, 0, 0.15); },
  mysore(lt, d, cue) { show(signMy); popIn(vialSan, lt, 0.4); vialSan.position.set(0.7, 0, 0.3); vialSan.rotation.y = Math.sin(lt) * 0.3;
    emit(cream, lt, { t0: C(cue, 'cremoso', 2.5), origin: V(0.7, 1.4, 0.3), dir: V(0, 1, 0), speed: 0.4, spread: 1.2, life: 2, grow: true, seed: 3 });
    HB(lt, -0.9, 0.6, 0.4, { talk: 1 }); return cam(lt, d, V(0.1, 1.3, 0), 8.5, 0.6); },
  tala(lt, d, cue) { const tl = C(cue, 'tala', 0.8); forest.forEach((t, i) => { const fall = tl + i * 0.5; if (lt < fall) show(t); else { const p = easeIn(prog(lt, fall, fall + 0.6)); if (p < 1) { show(t); t.rotation.z = p * 1.5; } show(stumps[i]); } });
    show(axe); axe.position.set(-0.6, 0.6, 0.6); axe.rotation.z = 0.6 + Math.sin(lt * 7) * 0.6; emit(chips, lt, { t0: tl, origin: V(-0.4, 0.4, 0.6), dir: V(0.3, 1, 0.3), speed: 1.4, spread: 1, life: 0.8, grav: 4, seed: 2 });
    return cam(lt, d, V(0, 1.2, -0.6), 8.5, 1.2); },
  contrabando(lt, d, cue) { show(moon); const n = 0.2; stumps.forEach(s => show(s)); if (lt > n) { show(smug, logCarry, flash); const x = lerp(1.8, -1.8, prog(lt, n, d + 1)); smug.position.set(x, Math.abs(Math.sin(lt * 9)) * 0.04, 0.4); smug.rotation.y = -Math.PI / 2; logCarry.position.set(x, 1.95, 0.4); flash.position.set(x - 0.3, 1.0, 0.5); flash.rotation.y = 0; }
    return cam(lt, d, V(0, 1.2, 0), 8.5, 0.6); },
  control(lt, d, cue) { show(tree); tree.position.set(0.3, 0, -0.2); const a = C(cue, 'arbol2', 1); popIn(tagNum, lt, a); tagNum.position.set(0.3, 0.9, 0.05); popIn(fence, lt, a + 0.5); fence.position.set(0.3, 0, -0.2); popIn(signProt, lt, C(cue, 't', 3) - 0.3); signProt.position.set(-0.9, 0, 0.8);
    return cam(lt, d, V(0, 1.4, 0), 9, 0.9); },
  plantaciones(lt, d, cue) { show(rows); rows.position.set(0.2, 0, -0.3); popIn(signAu, lt, C(cue, 'australia', 2)); signAu.position.set(-0.9, 0, 0.9); HB(lt, 0.9, 0.4, -0.3, { walk: 0, cheer: lt > 2.5 });
    return cam(lt, d, V(0, 1.1, -0.6), 9, 1.4); },
  piel(lt, d, cue) { show(arm); arm.position.set(-0.5, 0, 0); arm.rotation.y = 0.35; emit(skinP, lt, { t0: 0.4, origin: V(0.1, 1.2, 0), dir: V(0, 1, 0), speed: 0.4, spread: 0.6, life: 2.2, box: V(1.6, 0.1, 0.3), grow: true, seed: 5 });
    const h = C(cue, 'horas', 2.5); popIn(clock, lt, h); clock.position.set(0.3, 2.4, 0); clock.userData.set(lt * 4);
    return cam(lt, d, V(0.2, 1.5, 0), 7, 0.6); },
  sintetico(lt, d, cue) { popIn(flaskS, lt, 0.2); flaskS.position.set(-0.4, 0, 0.3); popIn(molSan, lt, 0.8); molSan.position.set(0.3, 1.6, 0.3); molSan.rotation.y = lt; const i = C(cue, 'imitan', 2.5);
    popIn(eqTag, lt, i); eqTag.position.set(0.45, 0.6, 0.6); eqTag.scale.setScalar(1.6); popIn(log, lt, i + 0.2); log.position.set(1.0, 0, 0.2); log.scale.setScalar(0.45);
    return cam(lt, d, V(0.3, 1.2, 0), 8, 0.6); },
  final(lt, d, cue) { show(tree, vialSan); tree.position.set(0.9, 0, -0.6); vialSan.position.set(0.1, 0, 0.5); const dd = C(cue, 'decadas', 2.5); popIn(cal, lt, dd - 0.3); cal.position.set(-0.5, 2.3, 0.2);
    if (lt > dd) { show(yearsTag); yearsTag.material.map = yearTex[Math.min(3, Math.floor((lt - dd) * 2))]; yearsTag.position.set(-0.5, 2.2, 0.25); }
    HB(lt, -0.9, 0.7, 0.4, { cheer: lt > dd + 1.5 }); return cam(lt, d, V(0.1, 1.4, 0), 8.5, 0.6); },
};
function onRoot(lt, t0) { const M = new THREE.Matrix4(); sucks.visible = true; for (let i = 0; i < 8; i++) { const u = 1 - ((lt - t0) * 0.4 + i / 8) % 1; const p = rootLink.getPointAt(u); M.makeTranslation(p.x, p.y + 0.06, p.z); sucks.setMatrixAt(i, M); } sucks.instanceMatrix.needsUpdate = true; }
const _hemi = scene.children.find(c => c.isHemisphereLight), _k0 = key.intensity, _h0 = _hemi.intensity;
function night(on) { key.intensity = on ? 1.0 : _k0; _hemi.intensity = on ? 0.9 : _h0; _hemi.color.set(on ? 0x8fa0ff : 0xffe0c0); scene.fog.color.set(on ? 0x1a2040 : 0x9c8f86); }
for (const k of Object.keys(SCENES)) { const f = SCENES[k]; SCENES[k] = (...a) => { night(k === 'contrabando'); return f(...a); }; }
