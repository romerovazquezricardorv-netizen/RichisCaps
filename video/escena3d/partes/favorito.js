// ================================================================== EL OLOR FAVORITO DEL MUNDO
Object.assign(PALG, { v1: [0xffd23a, 0xff8a3a], v2: [0x7ad0ff, 0x3a8ae0], v3: [0xc89aff, 0x7a4ad8], v4: [0xffb06a, 0xe0603a], v5: [0xffe0a0, 0xe0a050], v6: [0x9ae08a, 0x3aa05a], v7: [0xff9ad0, 0xe0508a] });
const medF = [0xffc83a, 0xd0d8e0, 0xd89a5a].map(c => medalG(c));
const vanB = bottleG(0xfff0c0, 'VAINILLA'), fruB = bottleG(0xffb060, 'FRUTA'), floB2 = bottleG(0xc89aff, 'FLORAL');
const pine = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.35, 16, 12), 0xe8b030, 0, 0.4, 0); b.scale.y = 1.3; g.add(b);
  for (let i = 0; i < 6; i++) { const l = mesh(new THREE.ConeGeometry(0.08, 0.45, 6), 0x3aa04a, Math.cos(i) * 0.08, 0.95, Math.sin(i) * 0.08); l.rotation.z = Math.cos(i) * 0.4; l.rotation.x = Math.sin(i) * 0.4; g.add(l); } return g; })());
const peach = add(grp(mesh(new THREE.SphereGeometry(0.3, 16, 12), 0xffa070, 0, 0.3, 0), mesh(new THREE.SphereGeometry(0.1, 8, 6), 0x3aa04a, 0.1, 0.6, 0)));
const lavF2 = add(ING.lavanda()), roseF2 = add(ING.rosa());
const vanPod = add(ING.vainilla());
const pins = Array.from({ length: 9 }, (_, i) => add(grp(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), 0x2a2a3a, 0, 0.2, 0), mesh(new THREE.SphereGeometry(0.08, 10, 8), [0xff3a5a, 0xffd23a, 0x3a8ae0, 0x3ac06a, 0xc89aff, 0xff8a3a, 0xffffff, 0xff6fb0, 0x3ad0d0][i], 0, 0.42, 0))));
const ranks = numSet(['1', '2', '3', '...', '10'], 0xffc83a, 0.35);
const cake5 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.45, 24), 0xfff0c0, 0, 0.22, 0)); g.add(mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.08, 24), 0xffffff, 0, 0.47, 0)); g.add(mesh(new THREE.SphereGeometry(0.1, 10, 8), 0xe02a4a, 0, 0.6, 0)); return g; })());
const gymBag = add(grp(mesh(new RoundedBoxGeometry(1.0, 0.45, 0.45, 3, 0.12), 0x3a6aff, 0, 0.23, 0), mesh(new THREE.TorusGeometry(0.2, 0.04, 6, 14, Math.PI), 0x1a1a1a, 0, 0.45, 0)));
const pctA = cartel(['CULTURA', '~6 %'], 1.0, 0.6), pctB = cartel(['TU GUSTO', '~41 %'], 1.0, 0.6);
const molF = moleculeG([0xfff0c0, 0xffd23a, 0xffffff]);
const shelfF = Array.from({ length: 8 }, (_, i) => bottleG([0xfff0c0, 0xffe0a0, 0xffd090, 0xffc8a0][i % 4], 'VAINILLA'));
function podiumWith(t, T, n) { P(podium5, t, 0, 0.9); A(podium5, 0, 0.18, -0.2);
  const B = [vanB, fruB, floB2], X = [0, -0.68, 0.68], Y = [0.72, 0.54, 0.43];
  for (let i = 3 - n; i < 3; i++) { const k = 2 - i; const b = B[i]; b.visible = true; b.scale.setScalar(0.22); A(b, X[i], Y[i] + 0.06, -0.2); if (i === 3 - n) spin(b, T); medF[i].visible = true; medF[i].scale.setScalar(0.6); A(medF[i], X[i], Y[i] + 0.85, 0.15); } }
const SCENES = {
  gancho(t, d, cue, T) {
    const tc = cue.casi ?? d * 0.75;
    ped(DUO2);
    P(globe5, t, 0.05, 0.85); A(globe5, 0, 1.3, -0.2); globe5.rotation.y = T * 0.5;
    bud(you, -0.85, 0.6, 0.35, T, { look: [0.6, 0.5], rotY: 0.4, mood: 'o', mouthOpen: 0.5 }); you.userData.nose.visible = true;
    if (t > tc - 0.2) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, 0.8, 1.9, 0.3); qMark.rotation.y = 0.3 * Math.sin(T * 3); }
    return shot('v1', 7.2, 1.2);
  },
  estudio(t, d, cue, T) {
    const tn = cue.nueve ?? d * 0.15, tda = cue.diezaromas ?? d * 0.65, to = cue.ordeno ?? d * 0.85;
    ped(DUO2);
    if (t < tda - 0.3) { globe5.visible = true; globe5.scale.setScalar(0.9); A(globe5, 0, 1.25, -0.2); globe5.rotation.y = T * 0.3;
      pins.forEach((p, i) => { if (t < tn - 0.3 + i * 0.1) return; P(p, t, tn - 0.3 + i * 0.1, 1); const a = i / 9 * 6.28; p.position.copy(DUO2).add(V(Math.cos(a) * 0.55, 1.25 + Math.sin(a) * 0.55, 0.45)); p.rotation.z = -a + Math.PI / 2; }); return shot('v2', 7.2, 1.2); }
    decants5.forEach((dc, i) => { P(dc, t, tda - 0.3 + i * 0.06, 0.9); A(dc, -1.0 + i * 0.4, 0.18, 0.3); });
    if (t > to - 0.3) { const k = Math.min(4, Math.floor((t - to + 0.3) * 3)); showOne(ranks, k, 0, 1.7, 0.3, 1); }
    return shot('v2', 7.2, 1.1);
  },
  tercero(t, d, cue, T) { const tl = cue.lavanda ?? d * 0.6; ped(DUO2); podiumWith(t, T, 1);
    if (t > tl - 0.3) { P(lavF2, t, tl - 0.3, 0.6); A(lavF2, 1.0, 0.4, 0.5); P(roseF2, t, tl - 0.1, 0.5); A(roseF2, -1.0, 0.4, 0.5); } return shot('v3', 7.2, 1.1); },
  segundo(t, d, cue, T) { const tp = cue.pina ?? d * 0.6; ped(DUO2); podiumWith(t, T, 2);
    if (t > tp - 0.3) { P(pine, t, tp - 0.3, 0.55); A(pine, -1.05, 0.18, 0.5); P(peach, t, tp - 0.1, 0.6); A(peach, 1.05, 0.18, 0.5); } return shot('v4', 7.2, 1.1); },
  primero(t, d, cue, T) {
    const tv = cue.vainilla ?? d * 0.35, tvn = cue.vainillina ?? d * 0.7;
    ped(DUO2); if (t > tv - 0.3) { podiumWith(t, T, 3); setConfetti(DUO2.clone().add(V(0, -4.4, 0)), t, tv - 0.2); } else podiumWith(t, T, 2);
    if (t > tvn - 0.3) { P(molF, t, tvn - 0.3, 0.4); A(molF, 0.9, 1.6, 0.3); molF.rotation.y = T; P(vanPod, t, tvn - 0.2, 0.7); A(vanPod, -0.95, 0.4, 0.5); }
    return shot('v5', 7.2, 1.1);
  },
  ultimo(t, d, cue, T) {
    const tq = cue.queso ?? d * 0.3, tp = cue.pies ?? d * 0.55, tg = cue.gimnasio ?? d * 0.85;
    ped(DUO2);
    if (true) { P(cheese5, t, 0.05, 0.9); A(cheese5, -0.5, 0.18, 0.3); }
    if (t > tp - 0.3) { P(sock5, t, tp - 0.3, 0.8); A(sock5, 0.25, 0.18, 0.3); setStink(t, DUO2.clone().add(V(-0.1, 0.9, 0.2)), tp - 0.2, 0.45); }
    if (t > tg - 0.3) { P(gymBag, t, tg - 0.3, 0.7); A(gymBag, 0.85, 0.18, -0.2); }
    bud(you, 0.9, 0.7, 0.32, T, { look: [-0.6, 0.2], rotY: -0.5, mood: t > tp - 0.3 ? 'frown' : 'o', brow: 0.8, shake: t > tp - 0.3 ? T : 0 });
    return shot('v6', 7.2, 1.1);
  },
  cultura(t, d, cue, T) {
    const tp = cue.persona ?? d * 0.35, tm = cue.molecula ?? d * 0.5, tc = cue.cada ?? d * 0.9;
    if (t < tp - 0.12) { ped(DUO2); ped(DUO3, true);
      globe5.visible = true; globe5.scale.setScalar(0.6); A(globe5, -0.3, 0.9, 0); globe5.rotation.y = T * 0.4; P(pctA, t, 0.2, 0.7); A(pctA, 0.75, 0.9, 0.3);
      bud(you, -0.3, 0.2, 0.42, T, { look: [0.5, 0.2], rotY: 0.3, mood: 'smile' }, DUO3); P(pctB, t, 0.4, 0.7); A(pctB, 0.75, 0.9, 0.3, DUO3); setHearts(t, DUO3.clone().add(V(-0.3, 1.0, 0.3)), 0.5, 3, 0.3);
      return splitShot('v2', 'v7', 7.8, 0.8); }
    ped(DUO2);
    bud(you, -0.6, 0.3, 0.45, T, { look: [0.6, 0.2], rotY: 0.4, mood: 'smile' }); bud(pal, 0.6, 0.3, 0.45, T, { look: [-0.6, 0.2], rotY: -0.4, mood: t > tc - 0.3 ? 'frown' : 'smile', brow: t > tc - 0.3 ? 0.5 : 0 });
    if (t > tm - 0.3 && t < tc - 0.3) { P(molF, t, tm - 0.3, 0.4); A(molF, 0, 1.8, 0.2); molF.rotation.y = T; }
    if (t > tc - 0.3) { setHearts(t, DUO2.clone().add(V(-0.6, 1.0, 0.3)), tc - 0.3, 3, 0.3); qMark.visible = true; qMark.scale.setScalar(0.3); A(qMark, 0.6, 1.6, 0.3); }
    return shot('v7', 7.2, 1.2);
  },
  perfume(t, d, cue, T) {
    ped(DUO2);
    shelfF.forEach((b, i) => { P(b, t, 0.05 + i * 0.08, 0.2); A(b, -0.9 + (i % 4) * 0.6, 0.18, 0.4 - Math.floor(i / 4) * 0.7); });
    P(vanPod, t, 0.6, 0.8); A(vanPod, 0, 1.4, 0.6); vanPod.rotation.y = T;
    return shot('v5', 7.4, 1.1);
  },
  final(t, d, cue, T) {
    const tf = cue.favorita ?? d * 0.6;
    ped(DUO2);
    P(cake5, t, 0.05, 0.75); A(cake5, 0.6, 0.18, 0.3);
    bud(you, -0.5, 0.3, 0.5, T, { look: [0.6, 0.0], rotY: 0.4, mood: 'smile', eye: 0.7, blink: 0.5 }); you.userData.nose.visible = true;
    if (t > tf - 0.3) { qMark.visible = true; qMark.scale.setScalar(0.35); A(qMark, -0.5, 1.8, 0.3); }
    return shot('v1', 7.0, 1.2);
  },
};
const _resetV = resetWorld;
resetWorld = function () { _resetV(); you.userData.nose.visible = false; };
