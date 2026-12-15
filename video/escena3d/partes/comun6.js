// ------------------------------------------------------------------ personajes-frasco (tanda 6): frascos de perfume con ojos
// Misma «cara» que los personajes anteriores (ojos a 1.62, cejas a 1.92), así funcionan con setBuddy() y bud().
// forma: 'cuadrado' | 'redondo' | 'alto' | 'gota' | 'mini' ; tapa: 'cubo' | 'bola' | 'corona' | 'alta'
function makeBottleChar(color, forma = 'cuadrado', tapa = 'cubo', capColor = 0x1a1622, banda = 0xffffff) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 });
  let geo, cy = 1.05, front = 0.47, half = 0.7, top = 1.92;
  if (forma === 'redondo') { geo = new THREE.SphereGeometry(0.88, 40, 28); cy = 1.12; front = 0.72; half = 0.86; top = 1.98; }
  else if (forma === 'alto') { geo = new THREE.CylinderGeometry(0.58, 0.62, 1.95, 40); cy = 1.12; front = 0.6; half = 0.6; top = 2.1; }
  else if (forma === 'gota') { geo = new THREE.SphereGeometry(0.8, 40, 28); geo.scale(1, 1.15, 1); cy = 1.08; front = 0.65; half = 0.8; top = 2.0; }
  else if (forma === 'mini') { geo = new RoundedBoxGeometry(1.25, 1.55, 0.8, 5, 0.22); cy = 1.08; front = 0.41; half = 0.62; top = 1.86; }
  else geo = new RoundedBoxGeometry(1.45, 1.75, 0.9, 6, 0.2);
  const torso = new THREE.Mesh(geo, mat); torso.position.y = cy; body.add(torso);
  // brillo de vidrio y etiqueta (banda) bajo la cara
  const shine = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.9, 0.02), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })); shine.position.set(-half * 0.62, cy + 0.05, front + 0.02); body.add(shine);
  const lab = new THREE.Mesh(new THREE.BoxGeometry(half * 1.25, 0.2, 0.03), new THREE.MeshStandardMaterial({ color: banda })); lab.position.set(0, cy - 0.5, front + 0.01); body.add(lab);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.26, 24), GOLD); neck.position.y = top + 0.08; body.add(neck);
  const capM = new THREE.MeshPhysicalMaterial({ color: capColor, roughness: 0.25, clearcoat: 1 });
  let cap;
  if (tapa === 'bola') { cap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 20), capM); cap.position.y = top + 0.5; }
  else if (tapa === 'alta') { cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.8, 24), capM); cap.position.y = top + 0.6; }
  else if (tapa === 'corona') { cap = new THREE.Group(); cap.position.y = top + 0.3; cap.add(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 20), capM));
    for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 8), capM); const a = i / 5 * 6.28; sp.position.set(Math.cos(a) * 0.3, 0.22, Math.sin(a) * 0.3); cap.add(sp); } }
  else { cap = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.55, 0.7, 4, 0.08), capM); cap.position.y = top + 0.45; }
  cap.userData.y0 = cap.position.y; body.add(cap);
  const eyes = [], pupils = [], brows = [];
  [-1, 1].forEach(s => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 16), WHITE); e.position.set(s * 0.27, 1.62, front - 0.06); e.scale.z = 0.6; body.add(e); eyes.push(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), BLACK); p.position.set(s * 0.27, 1.62, front + 0.06); body.add(p); pupils.push(p);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.05), BLACK); br.position.set(s * 0.27, 1.92, front - 0.02); body.add(br); brows.push(br);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), new THREE.MeshStandardMaterial({ color: 0xff7aa8, roughness: 0.6, transparent: true, opacity: 0.8 }));
    ch.position.set(s * 0.46, 1.4, front - 0.08); ch.scale.set(1, 0.6, 0.3); body.add(ch);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 24, Math.PI), BLACK); smile.rotation.z = Math.PI; smile.position.set(0, 1.4, front + 0.04); body.add(smile);
  const frown = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 24, Math.PI), BLACK); frown.position.set(0, 1.28, front + 0.04); body.add(frown);
  const oMouth = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), BLACK); oMouth.scale.set(1, 1.3, 0.5); oMouth.position.set(0, 1.32, front + 0.05); body.add(oMouth);
  const arms = [-1, 1].map(s => {
    const piv = new THREE.Group(); piv.position.set(s * (half - 0.02), 1.2, 0); body.add(piv);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.38, 6, 12), mat); a.position.set(s * 0.12, -0.27, 0); piv.add(a);
    piv.rotation.z = s * 0.35; return piv;
  });
  const hand = new THREE.Group(); hand.position.set(0.18, -0.55, 0.1); arms[1].add(hand);
  const nose = new THREE.Group();
  { const tipN = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), roughness: 0.35, clearcoat: 1 }));
    tipN.scale.set(1.15, 0.9, 1.0); nose.add(tipN); [-1, 1].forEach(s2 => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), BLACK); n.position.set(s2 * 0.06, -0.07, 0.11); n.scale.set(1.2, 0.6, 0.6); nose.add(n); }); }
  nose.position.set(0, 1.48, front + 0.12); nose.visible = false; body.add(nose);
  // brazos más cortos en el mini
  if (forma === 'mini') g.scale.setScalar(0.85);
  g.userData = { body, eyes, pupils, brows, smile, frown, oMouth, arms, hand, mat, nose, cap };
  return add(g);
}
// reparto: cada uno con su personalidad
const ROSA = makeBottleChar(0xff8fc0, 'redondo', 'bola', 0xffd23a);          // curiosa, pregunta todo
const CITRO = makeBottleChar(0xffd84a, 'alto', 'alta', 0x3aa05a);            // inquieto, fresco
const AMBAR = makeBottleChar(0xe0902a, 'cuadrado', 'corona', 0xffc83a);      // elegante, sabe mucho
const AQUA = makeBottleChar(0x6fc8ff, 'gota', 'bola', 0x2a5ad8);             // tranquilo
const OUD = makeBottleChar(0x6a3a8a, 'alto', 'cubo', 0x1a1622, 0xffc83a);     // misterioso
const MINI = makeBottleChar(0x9ae08a, 'mini', 'cubo', 0x2a2a3a);            // el pequeño (decant)
const CAST = [ROSA, CITRO, AMBAR, AQUA, OUD, MINI];
// ch: personaje; o: opciones de setBuddy; por defecto respira y parpadea
function bot(ch, x, z, s, T, o = {}, c = DUO2) { return bud(ch, x, z, s, T, { hop: hopF(T + x, 2.6, 0.06), ...o }, c); }
// olor que sale del frasco del personaje (desde la tapa)
function sprayFrom(ch, t, t0, dir = V(1, 0.4, 0.3), tint = [1, 0.8, 0.95]) { const p = ch.position.clone().add(V(0, (2.3) * ch.scale.x, 0)); setMist(t, p, dir.normalize(), t0, tint); }
