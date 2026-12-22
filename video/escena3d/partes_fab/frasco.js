
// ================================================================== VIDEO 2: EL FRASCO DE VIDRIO, PIEZA POR PIEZA
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
{ const pl = plate('PIEZA × PIEZA', 1.3); pl.position.set(0, 0.11, 1.215); stand.add(pl); }
const Y0 = stand.userData.topY;
TEX.arena = canvasTex(512, 512, (x, w, h) => { const r = rng(41); x.fillStyle = '#e6c88e'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? 'rgba(150,110,50,0.5)' : 'rgba(255,245,210,0.6)'; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2.2, 0, 7); x.fill(); } }, [2, 2]);
TEX.ladrillo = canvasTex(512, 512, (x, w, h) => { const r = rng(42); x.fillStyle = '#d9d0c0'; x.fillRect(0, 0, w, h);
  for (let row = 0; row < 8; row++) for (let c = -1; c < 5; c++) { const bx = c * 128 + (row % 2) * 64, by = row * 64;
    x.fillStyle = `rgb(${190 + r() * 30},${80 + r() * 20},${55 + r() * 15})`; x.fillRect(bx + 5, by + 5, 118, 54);
    x.strokeStyle = 'rgba(40,20,10,0.5)'; x.lineWidth = 3; x.strokeRect(bx + 5, by + 5, 118, 54); } });
TEX.billete = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#7cc47a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1e5a2a'; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 24);
  x.fillStyle = '#1e5a2a'; x.font = '150px Anton'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('$', w / 2, h / 2 + 6);
  x.beginPath(); x.arc(80, h / 2, 40, 0, 7); x.stroke(); x.beginPath(); x.arc(w - 80, h / 2, 40, 0, 7); x.stroke(); });
TEX.hielo = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#cfeefa'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(30, 60); x.lineTo(120, 30); x.moveTo(40, 200); x.lineTo(90, 140); x.stroke(); });

// ---- arena
const sandPile = reg(lathe([[1.25, 0], [1.15, 0.15], [0.8, 0.6], [0.35, 0.98], [0.001, 1.05]], toon(0xffffff, { map: TEX.arena })));
sandPile.position.y = Y0;
const grains = makeEmitter(60, 0xe6c88e, 0.04, { line: true });
// ---- crisol, fuego y medidor
const crucible = reg(new THREE.Group());
const cruBody = lathe([[0.001, 0], [0.9, 0], [1.0, 0.15], [1.05, 1.3], [0.95, 1.32], [0.88, 0.2], [0.001, 0.2]], COL.GRIS);
const melt = cyl(0.86, 0.8, 0.9, 0xe6c88e, 40); melt.position.y = 0.66;
const MELT = melt.material = new THREE.MeshToonMaterial({ color: 0xffffff, map: TEX.arena, gradientMap, emissive: 0x000000 }); hatch(MELT);
crucible.add(cruBody, melt); crucible.position.y = Y0 + 0.75;
const legs = reg(new THREE.Group()); [[-1, -1], [1, -1], [0, 1]].forEach(([a, b]) => { const l = cyl(0.05, 0.05, 0.85, COL.ACERO, 8); l.position.set(a * 0.75, Y0 + 0.42, b * 0.6); legs.add(l); });
const flames = [0, 1, 2, 3, 4].map(i => { const f = reg(makeFlame(1.0)); f.position.set((i - 2) * 0.38, Y0 + 0.02, (i % 2) * 0.25 - 0.1); return f; });
const gauge = reg(makeGauge('°C')); gauge.position.set(1.3, Y0 + 2.75, 0.9); gauge.rotation.y = -0.25;
const gaugeTxt = { 1700: reg(label('1,700 °C', 1.3, { bg: '#ffffff', color: '#e0342a' })), 1500: reg(label('1,500 °C', 1.3, { bg: '#ffffff', color: '#1c1c1c' })) };
Object.values(gaugeTxt).forEach(l => l.position.set(1.3, Y0 + 1.95, 0.95));
const SAND = new THREE.Color(0xffffff), HOT = new THREE.Color(0xff7a1a);
// ---- dinero que se quema
const bills = [0, 1, 2, 3, 4, 5].map(i => reg(box(0.9, 0.03, 0.45, toon(0xffffff, { map: TEX.billete }), 0.01)));
const smoke = makeEmitter(30, 0x8a8a8a, 0.16, { line: true });
// ---- costal
function makeSack(text, color = 0xf3ecd9) {
  const g = new THREE.Group();
  const b = box(1.1, 1.4, 0.7, color, 0.3); b.position.y = 0.7;
  const top = box(0.7, 0.3, 0.45, color, 0.12); top.position.y = 1.5; top.rotation.z = 0.2;
  const tie = tor(0.24, 0.04, COL.MADERA); tie.rotation.x = Math.PI / 2; tie.position.y = 1.36;
  const l = label(text, 0.85, { bg: '#ffffff' }); l.position.set(0, 0.75, 0.36);
  g.add(b, top, tie, l); return g;
}
const sackSosa = reg(makeSack('SOSA')), sackCal = reg(makeSack('CAL', 0xdfe6ea));
const powder = makeEmitter(50, 0xffffff, 0.05, { line: true });
// ---- hielo con sal (analogía)
const ice = reg(box(1.3, 1.3, 1.3, toon(0xffffff, { map: TEX.hielo }), 0.18)); ice.position.y = 0.65;
const puddle = reg(mesh(new THREE.CircleGeometry(1.2, 40), toon(0xa9dcf2, { noLine: true }))); puddle.rotation.x = -Math.PI / 2; puddle.position.y = 0.015;
const salt = makeEmitter(40, 0xffffff, 0.035, { line: true });
// ---- bloque de vidrio y agua
const block = reg(box(1.5, 1.1, 1.0, glassMat(0x9fdcf0, 0.55), 0.12)); block.position.y = Y0 + 0.55;
const blockF = glassFrame(1.5, 1.1, 1.0, 0.12); block.add(blockF);
const drops = makeEmitter(12, 0x6cc3ee, 0.08, { line: true });
const hammer = reg(new THREE.Group());
{ const h = box(0.12, 1.6, 0.12, COL.MADERA, 0.04); h.position.y = 0.8; const hd = box(0.7, 0.32, 0.32, COL.ACERO, 0.05); hd.position.y = 1.6; hammer.add(h, hd); }
const clang = [0, 1, 2, 3, 4].map(() => reg(box(0.3, 0.05, 0.05, COL.NEGRO, 0.02)));
// ---- horno
const furnace = reg(new THREE.Group());
{ const b = box(3.0, 2.6, 2.0, toon(0xffffff, { map: TEX.ladrillo }), 0.1); b.position.y = 1.3;
  const mouth = mesh(new THREE.CircleGeometry(0.62, 40, 0, Math.PI), flat(0xffa133)); mouth.position.set(0, 1.0, 1.01);
  const mouthB = mesh(new THREE.PlaneGeometry(1.24, 0.5), flat(0xffa133)); mouthB.position.set(0, 0.75, 1.01);
  const ch = cyl(0.3, 0.35, 1.6, COL.GRIS, 24); ch.position.set(0.8, 3.3, -0.3);
  const spout = cyl(0.18, 0.12, 0.5, COL.ACERO, 20); spout.position.set(0, 2.0, 1.15); spout.rotation.x = 0.6;
  furnace.add(b, mouth, mouthB, ch, blob(2.2)); }
furnace.position.set(0, 0, -1.2);
const furnSmoke = makeEmitter(20, 0x9a9a9a, 0.22, { line: true });
const GOB = new THREE.MeshToonMaterial({ color: 0xff8a1a, emissive: 0xff5a00, emissiveIntensity: 0.6, gradientMap });
const gob = reg(sph(0.32, GOB));
// ---- molde y botella
const BOT_PROFILE = [[0.001, 0], [0.78, 0], [0.85, 0.08], [0.88, 1.5], [0.8, 1.72], [0.35, 1.95], [0.3, 2.25], [0.34, 2.32], [0.001, 2.32]];
const GLASS_OP = toon(0xbfe6f5);
const bottle = reg(lathe(BOT_PROFILE, GLASS_OP, 48));
const hotBottle = reg(lathe(BOT_PROFILE, GOB, 48));
[bottle, hotBottle].forEach(b => { const s1 = mesh(new THREE.PlaneGeometry(0.12, 1.1), flat(0xffffff, { transparent: true, opacity: 0.8 })); s1.position.set(-0.45, 0.85, 0.76); s1.rotation.y = -0.5; b.add(s1); });
const moldL = reg(box(1.1, 2.7, 1.9, COL.ACERO, 0.1)), moldR = reg(box(1.1, 2.7, 1.9, COL.ACERO, 0.1));
const airArrow = reg(makeArrow(COL.AGUA, 0.8, 0.13));
const cracks = reg(new THREE.Group());
[[[-0.3, 1.3], [-0.1, 1.0], [-0.25, 0.75], [0.05, 0.45]], [[0.35, 1.2], [0.2, 0.95], [0.4, 0.7]], [[-0.1, 1.7], [0.1, 1.5], [-0.05, 1.3]]].forEach(pts => {
  cracks.add(tube(pts.map(([x, y]) => [x, y, 0.9]), 0.03, flat(0x1c1c1c), 24)); });
const coldArrows = [0, 1, 2].map(() => reg(makeArrow(0x4aa8e8, 0.6, 0.1))), hotArrows = [0, 1].map(() => reg(makeArrow(COL.ROJO, 0.5, 0.1)));
// ---- banda y túnel de recocido
const belt = reg(new THREE.Group());
{ const b = box(12, 0.18, 1.4, COL.NEGRO, 0.06); b.position.y = 0.95; belt.add(b);
  for (let i = -5; i <= 5; i++) { const r = cyl(0.12, 0.12, 1.5, COL.ACERO, 16); r.rotation.x = Math.PI / 2; r.position.set(i * 1.1, 0.8, 0); belt.add(r); }
  [-5, 0, 5].forEach(x => [-0.6, 0.6].forEach(z => { const l = box(0.15, 0.8, 0.15, COL.AZUL, 0.03); l.position.set(x, 0.4, z); belt.add(l); })); }
const tunnel = reg(new THREE.Group());
{ const t = box(4, 2.2, 2.0, toon(0xffffff, { map: TEX.ladrillo }), 0.12); t.position.y = 2.05;
  const roof = box(4.3, 0.2, 2.2, COL.GRIS, 0.05); roof.position.y = 3.2;
  tunnel.add(t, roof);
  [-2.01, 2.01].forEach(x => { const m = mesh(new THREE.PlaneGeometry(1.6, 1.0), flat(0xffa133)); m.position.set(x, 1.55, 0); m.rotation.y = x < 0 ? -Math.PI / 2 : Math.PI / 2; tunnel.add(m); });
  [-1.2, 0, 1.2].forEach(x => { const w = mesh(new THREE.CircleGeometry(0.32, 32), flat(0xffa133)); w.position.set(x, 2.25, 1.01); const r = tor(0.33, 0.05, COL.NEGRO); r.position.set(x, 2.25, 1.02); tunnel.add(w, r); });
  for (let i = 0; i < 3; i++) { const c = cyl(0.14, 0.16, 0.7, COL.GRIS, 16); c.position.set(-1 + i, 3.6, -0.3); tunnel.add(c); } }
const tunSmoke = makeEmitter(24, 0x9a9a9a, 0.18, { line: true });
const beltBottles = [0, 1, 2, 3, 4, 5, 6].map(() => { const b = reg(lathe(BOT_PROFILE, GLASS_OP, 32)); b.scale.setScalar(0.5); return b; });
const beltHot = [0, 1, 2, 3, 4, 5, 6].map(() => { const b = reg(lathe(BOT_PROFILE, GOB, 32)); b.scale.setScalar(0.5); return b; });
// ---- corte del fondo grueso
const half = reg(new THREE.Group());
{ const prof = [[0.001, 0], [0.78, 0], [0.85, 0.08], [0.88, 1.5], [0.8, 1.72], [0.35, 1.95], [0.3, 2.25], [0.22, 2.25], [0.26, 1.93], [0.7, 1.68], [0.76, 1.5], [0.74, 0.55], [0.001, 0.55]];
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 48, 0, Math.PI), toon(0xbfe6f5, { side: THREE.DoubleSide }));
  const cut = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([...prof.map(p => new THREE.Vector2(p[0], p[1])), ...prof.slice().reverse().map(p => new THREE.Vector2(-p[0], p[1]))])), toon(0x8fcbe3, { side: THREE.DoubleSide }));
  m.rotation.y = Math.PI / 2; half.add(m, cut);
  const base = box(1.5, 0.5, 0.02, toon(0x5fb0d6, { noLine: true }), 0.01); base.position.set(0, 0.28, 0.02); half.add(base); }
const thick = reg(makeArrow(COL.ROJO, 0.4, 0.09)), thick2 = reg(makeArrow(COL.ROJO, 0.4, 0.09));
const sparkles = makeEmitter(24, 0xffe14a, 0.06, { line: true });
// ---- revisión
const scanner = reg(new THREE.Group());
{ const l = box(0.25, 3.2, 0.25, COL.AZUL, 0.05), r = box(0.25, 3.2, 0.25, COL.AZUL, 0.05), t = box(2.0, 0.4, 0.5, COL.AZUL, 0.08);
  l.position.set(-0.95, 1.6, 0); r.position.set(0.95, 1.6, 0); t.position.set(0, 3.2, 0);
  const cam = box(0.45, 0.35, 0.45, COL.NEGRO, 0.06); cam.position.set(0, 2.85, 0.2); const lens = cyl(0.12, 0.12, 0.1, COL.LIMA, 20); lens.rotation.x = Math.PI / 2; lens.position.set(0, 2.85, 0.47);
  scanner.add(l, r, t, cam, lens); }
const beam = reg(mesh(new THREE.PlaneGeometry(1.7, 1.8), flat(0xe0342a, { transparent: true, opacity: 0.28, side: THREE.DoubleSide })));
const badMark = reg(tor(0.45, 0.05, flat(0xe0342a)));
const bubbleDot = reg(sph(0.1, flat(0xffffff)));
const pusher = reg(new THREE.Group()); { const a = box(1.2, 0.2, 0.2, COL.ROJO, 0.04); a.position.x = 0.6; const p = box(0.1, 0.6, 0.7, COL.ROJO, 0.03); p.position.x = 1.2; pusher.add(a, p); }
// ---- final
const capGold = reg(new THREE.Group()); { const c = cyl(0.42, 0.42, 0.7, COL.ORO, 40); c.position.y = 2.65; capGold.add(c); }
const finLabel = reg(perfumeLabel(0.9, 0.5)); finLabel.position.set(0, Y0 + 0.8, 0.89);
const trio = [['ARENA', 0xffffff, TEX.arena], ['SOSA', 0xf3ecd9], ['CAL', 0xdfe6ea]].map(([t, c, m], i) => {
  const g = new THREE.Group(); const p = lathe([[0.55, 0], [0.5, 0.1], [0.3, 0.42], [0.001, 0.5]], m ? toon(0xffffff, { map: m }) : toon(c)); g.add(p);
  const l = label(t, 0.8, { bg: '#ffffff' }); l.position.set(0, -0.15, 0.6); g.add(l); return reg(g); });

const C0 = V(0, Y0 + 1.6, 0);
function std(lt, d, near = 7.2, far = 9.4, ty = Y0 + 1.5) { return camPush(lt, d, V(0, ty + 1.1, far), V(0.2, ty + 0.9, near), V(0, ty, 0), V(0, ty, 0)); }
function fire(lt, n = 5) { flames.forEach((f, i) => { if (i < n) { show(f); flicker(f, lt, i); } }); }
function setGauge(p) { show(gauge); gauge.userData.set(p); }

const SCENES = {
  gancho(lt, d, cue) {
    show(stand, sandPile); sandPile.scale.set(1, 0.6 + 0.4 * easeOut(lt / 2), 1);
    emit(grains, lt, { t0: 0, origin: V(0, Y0 + 3.6, 0), dir: V(0, -1, 0), speed: 2.4, spread: 0.08, life: 1.1, box: V(0.3, 0.1, 0.3), seed: 2 });
    return camOrbit(lt, d, V(0, Y0 + 1.0, 0), 7.2, -0.4, 0.3, 1.6, 40);
  },
  calor(lt, d, cue) {
    show(stand, crucible, legs); fire(lt);
    const tv = C(cue, 'vidrio', 1.4); const h = easeIO(prog(lt, tv - 0.3, tv + 0.9));
    MELT.color.copy(SAND).lerp(HOT, h); MELT.map = h > 0.5 ? null : TEX.arena; MELT.emissive.set(h > 0.5 ? 0xff4a00 : 0x000000); MELT.emissiveIntensity = h * 0.6; MELT.needsUpdate = true;
    setGauge(easeIO(prog(lt, 0.2, C(cue, 't', 2.5))));
    if (lt > C(cue, 't', 2.5)) popIn(gaugeTxt[1700], lt, C(cue, 't', 2.5));
    return std(lt, d, 6.6, 8.6);
  },
  caro(lt, d, cue) {
    show(stand, crucible, legs); fire(lt); setGauge(1); MELT.color.copy(HOT); MELT.map = null; MELT.emissive.set(0xff4a00); MELT.emissiveIntensity = 0.6; MELT.needsUpdate = true;
    bills.forEach((b, i) => { const t0 = 0.1 + i * 0.25; if (lt < t0) return; const p = prog(lt, t0, t0 + 0.9);
      show(b); b.position.set(Math.sin(i * 2.3) * 0.6, lerp(Y0 + 4.2, Y0 + 0.3, easeIn(p)), Math.cos(i * 1.7) * 0.3); b.rotation.set(lt * 2 + i, i, Math.sin(lt * 3 + i) * 0.5);
      b.scale.setScalar(p > 0.85 ? Math.max(0.001, (1 - p) / 0.15) : 1); });
    emit(smoke, lt, { t0: 0.6, origin: V(0, Y0 + 0.6, 0), dir: V(0, 1, 0), speed: 1.2, spread: 0.4, life: 1.6, grow: true, seed: 3 });
    return std(lt, d, 7.0, 8.8, Y0 + 1.8);
  },
  sosa(lt, d, cue) {
    const ts = C(cue, 'sal', 1.6), th = C(cue, 'hielo', 2.4);
    if (lt > ts - 0.1 && lt < th + 1.0) {   // analogía: sal sobre hielo
      show(ice, puddle); const m = prog(lt, ts, th + 1.0);
      ice.scale.set(1 - m * 0.15, 1 - m * 0.4, 1 - m * 0.15); ice.position.y = 0.65 * (1 - m * 0.4); puddle.scale.setScalar(0.4 + m * 0.9);
      emit(salt, lt, { t0: ts - 0.1, origin: V(0, 2.6, 0), dir: V(0, -1, 0), speed: 2, spread: 0.15, life: 0.9, box: V(0.4, 0.1, 0.4), seed: 4 });
      return { pos: V(1.2, 2.2, 4.2), tgt: V(0, 0.6, 0), fov: 40 };
    }
    show(stand, crucible, legs); fire(lt); MELT.color.copy(SAND); MELT.map = TEX.arena; MELT.emissive.set(0); MELT.emissiveIntensity = 0; MELT.needsUpdate = true;
    const tt = C(cue, 't', 0.6); slideIn(sackSosa, lt, tt, V(-3, 1, 0), 0.5); sackSosa.position.set(-1.0, Y0 + 2.1, 0); sackSosa.rotation.z = -1.1 * easeOut(prog(lt, tt + 0.3, tt + 0.7));
    if (lt < tt) sackSosa.visible = false;
    emit(powder, lt, { t0: tt + 0.5, origin: V(-0.2, Y0 + 2.4, 0), dir: V(0.3, -1, 0), speed: 2, spread: 0.12, life: 0.7, seed: 5 });
    setGauge(lerp(1, 0.7, easeIO(prog(lt, tt + 0.6, tt + 1.4))));
    return std(lt, d, 7.0, 8.8, Y0 + 1.8);
  },
  disuelve(lt, d, cue) {
    show(stand, block); const ta = C(cue, 'agua', 0.8);
    emit(drops, lt, { t0: ta - 0.3, origin: V(0, Y0 + 3.5, 0), dir: V(0, -1, 0), speed: 0.5, spread: 0.05, life: 1.0, grav: 4, box: V(1.0, 0.1, 0.5), seed: 6 });
    const m = easeIO(prog(lt, ta, d)); block.scale.set(1 - m * 0.35, 1 - m * 0.55, 1 - m * 0.35); block.position.y = Y0 + 0.55 * (1 - m * 0.55);
    show(puddle); puddle.position.y = Y0 + 0.01; puddle.scale.setScalar(0.3 + m * 0.8);
    return std(lt, d, 5.8, 7.0, Y0 + 0.9);
  },
  cal(lt, d, cue) {
    show(stand, block); const tt = C(cue, 't', 0.4), td = C(cue, 'duro', 1.4);
    if (lt < td - 0.2) { slideIn(sackCal, lt, tt, V(-3, 1, 0), 0.4); sackCal.position.set(-1.0, Y0 + 1.7, 0); sackCal.rotation.z = -1.1 * easeOut(prog(lt, tt + 0.2, tt + 0.6)); if (lt < tt) sackCal.visible = false;
      emit(powder, lt, { t0: tt + 0.4, origin: V(-0.2, Y0 + 2.0, 0), dir: V(0.3, -1, 0), speed: 2, spread: 0.12, life: 0.6, seed: 7 }); }
    else { show(hammer); const ph = ((lt - td) % 0.9) / 0.9; const sw = ph < 0.35 ? easeIn(ph / 0.35) : 1 - easeOut((ph - 0.35) / 0.65);
      hammer.position.set(1.6, Y0 + 0.2, 0.3); hammer.rotation.z = lerp(-0.2, 0.95, sw);
      if (ph > 0.33 && ph < 0.6) clang.forEach((c, i) => { show(c); const a = i / 5 * Math.PI + 0.2, k = (ph - 0.33) / 0.27; c.position.set(Math.cos(a) * (0.9 + k * 0.5) + 0.3, Y0 + 1.2 + Math.sin(a) * (0.5 + k * 0.4), 0.6); c.rotation.z = a; }); }
    return std(lt, d, 5.8, 7.0, Y0 + 1.0);
  },
  gota(lt, d, cue) {
    show(furnace); emit(furnSmoke, lt, { t0: -3, origin: V(0.8, 4.2, -1.5), dir: V(0.1, 1, 0), speed: 0.9, spread: 0.3, life: 2.2, grow: true, seed: 8 });
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    const tg = C(cue, "t", 2.0); setGauge(0.78); gauge.position.set(2.1, 3.2, 0.8);
    popIn(gaugeTxt[1500], lt, C(cue, 'horno', 0.5) + 0.4); gaugeTxt[1500].position.set(2.1, 2.4, 0.85);
    if (lt > tg - 0.4) { show(gob); const p = prog(lt, tg - 0.4, tg + 0.8); gob.position.set(0, lerp(1.95, 0.35, easeIn(p)), 1.35); gob.scale.set(1 - 0.25 * Math.sin(p * 3), 1 + 0.5 * Math.sin(p * 3), 1 - 0.25 * Math.sin(p * 3)); }
    const close = easeIO(prog(lt, tg - 0.5, tg));
    return { pos: lerpV(V(0, 2.6, 9.5), V(0.4, 1.6, 5.2), close), tgt: lerpV(V(0, 2.0, 0), V(0, 1.2, 1.0), close), fov: 40 };
  },
  molde(lt, d, cue) {
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    show(stand); const tm = C(cue, "t", 0.5), ta = C(cue, "aire", 1.6), tgl = C(cue, 'globo', 2.4);
    const cl = easeOut(prog(lt, tm, tm + 0.5)); const op = easeIO(prog(lt, d - 0.9, d - 0.3));
    show(moldL, moldR); moldL.position.set(lerp(-2.2, -0.56, cl) - op * 1.6, Y0 + 1.35, 0); moldR.position.set(lerp(2.2, 0.56, cl) + op * 1.6, Y0 + 1.35, 0);
    show(hotBottle); hotBottle.position.y = Y0; const inf = easeOut(prog(lt, ta, tgl + 0.4));
    hotBottle.scale.set(lerp(0.3, 1, inf), lerp(0.6, 1, inf), lerp(0.3, 1, inf));
    if (lt > ta - 0.2 && lt < tgl + 0.6) { show(airArrow); pointArrow(airArrow, V(0, Y0 + 4.2, 0.2), V(0, Y0 + 2.8, 0.2)); }
    return std(lt, d, 6.4, 8.0, Y0 + 1.4);
  },
  truena(lt, d, cue) {
    show(stand, hotBottle); hotBottle.position.y = Y0; const tf = C(cue, 'fuera', 1.6), tdn = C(cue, 'dentro', 2.6), tt = C(cue, 't', 1.0);
    GOB.color.set(0xff8a1a).lerp(new THREE.Color(0xbfe6f5), easeIO(prog(lt, 0, tt))); GOB.emissiveIntensity = 0.6 * (1 - prog(lt, 0, tt));
    if (lt > tt) { show(cracks); cracks.position.y = Y0; cracks.scale.setScalar(easeOut(prog(lt, tt, tt + 0.25))); shake(hotBottle, lt - tt, 0.03 * Math.max(0, 1 - (lt - tt) * 2), 50); }
    coldArrows.forEach((a, i) => { if (lt < tf) return; show(a); const y = Y0 + 0.6 + i * 0.6; pointArrow(a, V(-2.0, y, 0.3), V(-1.0, y, 0.3)); });
    hotArrows.forEach((a, i) => { if (lt < tdn) return; show(a); const y = Y0 + 0.7 + i * 0.7; pointArrow(a, V(-0.25, y, 1.0), V(0.3, y, 1.0)); });
    return std(lt, d, 5.6, 6.8, Y0 + 1.2);
  },
  recocido(lt, d, cue) {
    GOB.color.set(0xff8a1a); GOB.emissiveIntensity = 0.6;
    show(belt, tunnel); tunnel.position.set(0, 0, 0);
    for (let i = 0; i < 7; i++) { const x = -6 + ((lt * 0.9 + i * 1.8) % 12.6); const hot = x < 0.3;
      const b = hot ? beltHot[i] : beltBottles[i]; show(b); b.position.set(x, 1.04, 0); }
    emit(tunSmoke, lt, { t0: -3, origin: V(0, 4.0, -0.3), dir: V(0, 1, 0), speed: 0.8, spread: 0.3, life: 2, grow: true, box: V(2.2, 0.1, 0.1), seed: 13 });
    return camPush(lt, d, V(-2.6, 3.4, 11.5), V(-1.8, 3.1, 10.0), V(-1.4, 1.5, 0), V(-0.8, 1.5, 0), 40);
  },
  fondo(lt, d, cue) {
    show(stand, half); half.position.y = Y0; half.rotation.y = 0;
    const tm = C(cue, 'mano', 1.2), tl = C(cue, 'lujo', 2), tv = C(cue, 'voltea', 2.8);
    show(thick, thick2); pointArrow(thick, V(1.3, Y0 + 0.28, 0.1), V(0.9, Y0 + 0.28, 0.1)); pointArrow(thick2, V(-1.3, Y0 + 0.28, 0.1), V(-0.9, Y0 + 0.28, 0.1));
    thick.scale.setScalar(easeOut(prog(lt, 0.2, 0.5))); thick2.scale.setScalar(thick.scale.x);
    if (lt > tl) emit(sparkles, lt, { t0: tl, origin: V(0, Y0 + 1.2, 0.3), dir: V(0, 1, 0), speed: 0.6, spread: 1.2, life: 0.9, box: V(1.6, 1.6, 0.4), seed: 9 });
    if (lt > tv) { const p = prog(lt, tv, tv + 1.4); half.rotation.z = Math.sin(p * Math.PI * 3) * 0.32 * (1 - p); }
    return std(lt, d, 5.6, 6.6, Y0 + 1.1);
  },
  revision(lt, d, cue) {
    show(belt, scanner); scanner.position.set(0, 0.95, 0); show(beam); beam.position.set(0, 2.3, 0.05); beam.material.opacity = 0.18 + 0.12 * Math.sin(lt * 12);
    const tb = C(cue, 'burbuja', 1.8);
    for (let i = 0; i < 5; i++) { const x = -5 + ((lt * 1.1 + i * 2.4) % 12); const b = beltBottles[i]; show(b); b.position.set(x, 1.04, 0);
      if (i === 2 && lt > tb - 0.6) { b.position.x = 0.0; if (lt > tb + 0.6) { const p = easeOut(prog(lt, tb + 0.6, tb + 1.1)); b.position.z = -p * 2.5; b.rotation.x = -p * 0.6; }
        show(bubbleDot, badMark); bubbleDot.position.set(b.position.x + 0.1, 1.04 + 0.7, b.position.z + 0.45); badMark.position.set(b.position.x, 1.75, b.position.z + 0.6); badMark.scale.setScalar(spring(prog(lt, tb - 0.2, tb + 0.3)));
        show(pusher); pusher.position.set(-0.3, 1.5, 1.4 + 0.0); pusher.rotation.y = Math.PI / 2; pusher.position.z = lerp(2.4, 0.9, easeOut(prog(lt, tb + 0.4, tb + 0.7))); } }
    return camPush(lt, d, V(1.6, 2.8, 7.2), V(0.8, 2.4, 6.0), V(0, 1.6, 0), V(0, 1.6, 0), 40);
  },
  final(lt, d, cue) {
    show(stand, bottle, capGold, finLabel); bottle.position.y = Y0; capGold.position.y = Y0 - 0.0; bottle.rotation.y = capGold.rotation.y = lt * 0.4;
    const tr = C(cue, 'trio', 1.2), tf = C(cue, 't', 2.5);
    trio.forEach((g, i) => { g.position.set((i - 1) * 1.25, Y0 + 3.4, 0.6); popIn(g, lt, tr - 0.9 + i * 0.3); if (lt > tf) g.scale.multiplyScalar(Math.max(0.001, 1 - (lt - tf) * 2)); });
    if (lt > tf) { flames.forEach((f, i) => { show(f); const a = (i / 5) * Math.PI * 2 + 0.6; f.position.set(Math.cos(a) * 1.45, Y0 - 0.02, Math.sin(a) * 1.0); f.scale.copy(f.userData.s0).multiplyScalar(spring(prog(lt, tf, tf + 0.4))); flicker(f, lt, i); }); }
    return camOrbit(lt, d, V(0, Y0 + 1.7, 0), 7.6, 0.25, -0.25, 1.0, 40);
  },
};
