// ================================================================== INGREDIENTES HECHOS POR LEVADURAS (personajes-frasco)
Object.assign(PALG, { y1: [0xffd23a, 0xff8a3a], y2: [0x9ae08a, 0x3aa05a], y3: [0x7ad0ff, 0x3a8ae0], y4: [0xffb06a, 0xc0603a], y5: [0xffe0a0, 0xe0a050], y6: [0xff9ad0, 0xe0508a] });
function yeastG() { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.4, 20, 14), 0xf2e08a, 0, 0.42, 0)); g.add(mesh(new THREE.SphereGeometry(0.18, 14, 10), 0xf2e08a, 0.32, 0.72, 0));
  [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.09, 12, 8), 0xffffff, s * 0.13, 0.52, 0.33)); g.add(mesh(new THREE.SphereGeometry(0.045, 8, 6), 0x111111, s * 0.13, 0.52, 0.41)); });
  const sm = mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12, Math.PI), 0x111111, 0, 0.38, 0.38); sm.rotation.z = Math.PI; g.add(sm); return add(g); }
const yeasts = Array.from({ length: 5 }, () => yeastG());
const bread = add(grp(mesh(new THREE.CapsuleGeometry(0.35, 0.7, 8, 16), 0xd89a4a, 0, 0.4, 0).rotateZ(Math.PI / 2), ...[-0.25, 0, 0.25].map(x => mesh(new THREE.BoxGeometry(0.05, 0.05, 0.5), 0xb0702a, x, 0.72, 0))));
const beer = add(grp(mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.8, 18), 0xffc83a, 0, 0.4, 0, { transparent: true, opacity: 0.9 }), mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.15, 18), 0xffffff, 0, 0.85, 0), mesh(new THREE.TorusGeometry(0.18, 0.05, 8, 14), 0xffc83a, 0.38, 0.45, 0)));
const sugar = Array.from({ length: 4 }, () => add(mesh(new RoundedBoxGeometry(0.22, 0.22, 0.22, 2, 0.03), 0xffffff)));
const molY = Array.from({ length: 3 }, () => moleculeG([0xffd23a, 0xff9ad0, 0x9ae08a]));
const whaleY = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.6, 18, 12), 0x5a6a8a); b.scale.set(1.8, 0.9, 0.9); g.add(b); const t = mesh(new THREE.ConeGeometry(0.3, 0.5, 4), 0x5a6a8a, -1.2, 0.15, 0); t.rotation.z = Math.PI / 2; g.add(t);
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, 0.85, 0.15, s * 0.35))); return g; })());
const cane = add(grp(...[-0.25, 0, 0.25].map(x => mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.6, 10), 0x8ac05a, x, 0.8, 0)), ...[-0.25, 0.25].map(x => { const l = mesh(new THREE.SphereGeometry(0.25, 10, 6), 0x3aa04a, x, 1.65, 0); l.scale.set(0.4, 1.4, 0.2); return l; })));
const oranges = Array.from({ length: 4 }, () => add(grp(mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xf29a2e), mesh(new THREE.CircleGeometry(0.27, 16), 0xffc870, 0, 0.001, 0).rotateX(-Math.PI / 2))));
const trash6 = add(grp(mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.8, 16), 0x6a7a8a, 0, 0.4, 0, { metalness: 0.4 }), mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 16), 0x5a6a7a, 0, 0.84, 0)));
const rice = add(grp(mesh(new THREE.SphereGeometry(0.45, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xe0e0f0), ...Array.from({ length: 12 }, (_, i) => { const r = mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xfff8e8, Math.cos(i * 2.4) * 0.25, 0.02, Math.sin(i * 2.4) * 0.25); r.scale.set(1.8, 0.7, 0.7); return r; })));
const vanY = add(ING.vainilla());
const natTag = plaqueG(['NATURAL', ''], '#3ac06a', '#ffffff', 0.9, 0.4);
function yeastsOn(t, T, t0, c = DUO2, n = 5, r = 0.9, y = 0.18) { yeasts.forEach((g, i) => { if (i >= n) return; P(g, t, t0 + i * 0.1, 0.55); const a = i / n * 6.28 + T * 0.4; A(g, Math.cos(a) * r, y + Math.abs(Math.sin(T * 4 + i)) * 0.1, Math.sin(a) * 0.4 + 0.2, c); g.rotation.y = -a + Math.PI / 2; }); }
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.cerveza ?? d * 0.25, tp = cue.perfume ?? d * 0.45, td = cue.diminutos ?? d * 0.75;
    ped(DUO2);
    P(bread, t, 0.05, 0.7); A(bread, -0.75, 0.18, 0.2); P(beer, t, tc - 0.3, 0.7); A(beer, 0, 0.18, 0.2);
    if (t > tp - 0.3) bot(ROSA, 0.75, 0.2, 0.35, T, { look: [-0.6, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.1) });
    if (t > td - 0.3) { yeasts.forEach((g, i) => { if (i > 2) return; P(g, t, td - 0.3 + i * 0.12, 0.35); A(g, -0.6 + i * 0.6, 1.4 + 0.1 * Math.sin(T * 3 + i), 0.5); }); }
    return shot('y1', 7.2, 1.2);
  },
  levaduras(t, d, cue, T) {
    const ta = cue.azucar ?? d * 0.25, tf = cue.fabrican ?? d * 0.45, tco = cue.cocina ?? d * 0.75;
    ped(DUO2);
    yeastsOn(t, T, 0.05, DUO2, 5, 0.9);
    if (t > ta - 0.3 && t < tf + 0.5) sugar.forEach((s, i) => { const k = clamp((t - ta + 0.3 - i * 0.12) / 0.7); s.visible = k > 0 && k < 1; A(s, Math.cos(i * 1.6) * 0.9 * (1 - k), 2.0 - k * 1.6, 0.3); s.rotation.set(T, T, 0); });
    if (t > tf - 0.3) molY.forEach((m, i) => { P(m, t, tf - 0.3 + i * 0.2, 0.3); const a = (T * 0.4 + i / 3) % 1; A(m, -0.6 + i * 0.6, 0.8 + a * 1.3, 0.3); m.rotation.y = T; });
    if (t > tco - 0.3) bot(AMBAR, 0.95, 0.7, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'smile', eye: 0.8 });
    return shot('y5', 7.2, 1.2);
  },
  ambar(t, d, cue, T) {
    const tb = cue.ballena ?? d * 0.3, tc = cue.cana ?? d * 0.65, tn = cue.ninguno ?? d * 0.85;
    if (t >= tb) { ped(DUO2); ped(DUO3, true);
      whaleY.visible = true; whaleY.scale.setScalar(0.45); A(whaleY, 0, 0.6, 0); bot(OUD, 0.85, 0.2, 0.32, T, { look: [-0.6, 0], rotY: -0.5, mood: 'frown', brow: 0.6 });
      if (t > tc - 0.3) { P(cane, t, tc - 0.3, 0.6); A(cane, -0.4, 0.18, 0, DUO3); yeastsOn(t, T, tc - 0.2, DUO3, 3, 0.7); bot(OUD, 0.7, 0.2, 0.32, T, { look: [-0.6, 0], rotY: -0.5, mood: 'smile' }, DUO3); }
      if (t > tn - 0.3) setHearts(t, DUO2.clone().add(V(0, 1.0, 0.3)), tn - 0.3, 3, 0.3);
      return splitShot('y3', 'y2', 7.6, 0.8); }
    ped(DUO2); bot(AQUA, -0.4, 0.3, 0.5, T, { look: [0.5, 0.3], rotY: 0.3, mood: 'smile' }); setHearts(t, DUO2.clone().add(V(-0.4, 1.4, 0.3)), 0.3, 3, 0.3);
    flowers7.forEach((f, i) => { P(f, t, 0.2 + i * 0.1, 0.4); A(f, 0.4 + i * 0.3, 0.4, 0.3 - (i % 2) * 0.3); }); return shot('y2', 7.0, 1.2);
  },
  reciclar(t, d, cue, T) {
    const tn = cue.naranja ?? d * 0.25, ti = cue.ingredientes ?? d * 0.55, tb = cue.basura ?? d * 0.75, tf = cue.frasco ?? d * 0.9;
    ped(DUO2);
    if (t < ti - 0.3) { P(trash6, t, 0.05, 0.8); A(trash6, -0.5, 0.18, 0.1); oranges.forEach((o, i) => { P(o, t, tn - 0.3 + i * 0.1, 0.8); A(o, 0.3 + (i % 2) * 0.45, 0.25, 0.3 - Math.floor(i / 2) * 0.5); });
      bot(CITRO, 0.95, 0.7, 0.3, T, { look: [-0.6, 0.3], rotY: -0.5, mood: 'o', mouthOpen: 0.5 }); return shot('y4', 7.0, 1.2); }
    P(still4, t, ti - 0.3, 0.8); A(still4, -0.4, 0.18, -0.1); oranges.forEach((o, i) => { if (i > 1) return; o.visible = true; o.scale.setScalar(0.7); A(o, -1.0 + i * 0.25, 0.25, 0.5); });
    if (t > tf - 0.3) bot(CITRO, 0.65, 0.4, 0.42, T, { look: [-0.5, 0.3], rotY: -0.4, mood: 'smile', hop: hopF(T, 4, 0.12) }); else if (t > tb - 0.3) { P(trash6, t, tb - 0.3, 0.6); A(trash6, 0.7, 0.18, 0.2); }
    return shot('y4', 7.0, 1.2);
  },
  vainilla(t, d, cue, T) {
    const tv = cue.vainilla ?? d * 0.1, ta = cue.arroz ?? d * 0.45, tl = cue.legal ?? d * 0.7, tm = cue.microbio ?? d * 0.88;
    ped(DUO2);
    if (t < ta - 0.3) { P(vanY, t, tv - 0.2, 1.0); A(vanY, 0.55, 0.5, 0.2); vanY.rotation.y = T * 0.5; bot(ROSA, -0.5, 0.3, 0.5, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); ROSA.userData.nose.visible = true; return shot('y5', 7.0, 1.2); }
    if (t < tm - 0.3) { P(rice, t, ta - 0.3, 1.0); A(rice, -0.5, 0.6, 0.2); yeastsOn(t, T, ta, DUO2, 3, 0.5, 0.18); P(vanY, t, ta + 0.6, 0.8); A(vanY, 0.6, 0.5, 0.2);
      if (t > tl - 0.3) { P(natTag, t, tl - 0.3, 0.8); A(natTag, 0.6, 1.5, 0.4); } return shot('y5', 7.2, 1.2); }
    bot(ROSA, -0.45, 0.3, 0.5, T, { look: [0.6, -0.2], rotY: 0.4, mood: 'smile', eye: 0.9 }); const y = yeasts[0]; P(y, t, tm - 0.3, 0.7); A(y, 0.55, 0.18 + Math.abs(Math.sin(T * 5)) * 0.15, 0.3);
    setHearts(t, DUO2.clone().add(V(0.1, 1.1, 0.4)), tm - 0.2, 3, 0.3);
    return shot('y6', 7.0, 1.2);
  },
  final(t, d, cue, T) {
    ped(DUO2);
    yeastsOn(t, T, 0.05, DUO2, 5, 1.0); bot(AMBAR, 0, -0.1, 0.45, T, { look: [0, 0.3], mood: 'o', mouthOpen: 0.5 });
    const ts = cue.sabias ?? d * 0.5; if (t > ts - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0, 1.8, 0.4); }
    return shot('y1', 7.2, 1.2);
  },
};
const flowers7 = [add(ING.rosa()), add(ING.jazmin())];
const _resetY6 = resetWorld;
resetWorld = function () { _resetY6(); CAST.forEach(c => { c.userData.nose.visible = false; }); };
