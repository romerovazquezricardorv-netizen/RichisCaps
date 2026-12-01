// ------------------------------------------------------------------ utilería compartida (tanda 5)
// podio con 3 escalones
const podium5 = add((() => { const g = new THREE.Group(); [[0, 0.6, 0xffc83a], [-0.75, 0.4, 0xd0d8e0], [0.75, 0.28, 0xd89a5a]].forEach(([x, h, c]) => g.add(mesh(new THREE.BoxGeometry(0.7, h, 0.6), c, x, h / 2, 0))); return g; })());
function medalG(color) { return add(grp(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 20), color, 0, 0, 0, { metalness: 0.7, roughness: 0.25 }).rotateX(Math.PI / 2), mesh(new THREE.BoxGeometry(0.08, 0.35, 0.02), 0xe02a4a, 0, 0.25, -0.02))); }
// elefante
const elephant5 = add((() => { const g = new THREE.Group(); const c = 0x9aa0b0; const b = mesh(new THREE.SphereGeometry(0.7, 20, 14), c, 0, 0.95, 0); b.scale.set(1.3, 0.9, 0.9); g.add(b);
  [[-0.5, 0.3], [0.5, 0.3], [-0.5, -0.3], [0.5, -0.3]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.6, 12), c, x, 0.3, z)));
  const head = new THREE.Group(); head.position.set(0.85, 1.25, 0); head.add(mesh(new THREE.SphereGeometry(0.45, 18, 12), c));
  [-1, 1].forEach(s => { const e = mesh(new THREE.SphereGeometry(0.4, 14, 10), 0xb0b8c8, -0.1, 0.05, s * 0.42); e.scale.set(0.3, 1, 0.9); head.add(e); head.add(mesh(new THREE.SphereGeometry(0.06, 10, 8), 0x1a1a1a, 0.38, 0.12, s * 0.18)); });
  const trunk = new THREE.Group(); trunk.position.set(0.35, -0.15, 0); head.add(trunk); for (let i = 0; i < 6; i++) { const s = mesh(new THREE.SphereGeometry(0.13 - i * 0.012, 10, 8), c, 0.08 + i * 0.05, -i * 0.12, 0); trunk.add(s); }
  g.add(head); g.userData = { trunk, head }; return g; })());
// polilla
function mothG() { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.1, 0.4, 6, 10), 0x8a6a4a); b.rotation.x = Math.PI / 2; g.add(b);
  const wings = [-1, 1].map(s => { const w = mesh(new THREE.SphereGeometry(0.35, 14, 10), 0xd8c0a0, s * 0.35, 0.05, 0); w.scale.set(1, 0.1, 0.8); g.add(w); return w; });
  [-1, 1].forEach(s => { const a = mesh(new THREE.ConeGeometry(0.12, 0.45, 8), 0x6a4a2a, s * 0.12, 0.25, 0.28); a.rotation.x = 0.9; a.rotation.z = -s * 0.4; a.scale.z = 0.3; g.add(a); }); g.userData.wings = wings; return add(g); }
const moth5 = mothG();
// tiburón
const shark5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.4, 18, 12), 0x7a8aa0, 0, 0, 0); b.scale.set(2.2, 0.8, 0.8); g.add(b);
  g.add(mesh(new THREE.ConeGeometry(0.2, 0.45, 4), 0x7a8aa0, 0, 0.45, 0)); const t = mesh(new THREE.ConeGeometry(0.25, 0.5, 4), 0x7a8aa0, -0.95, 0.1, 0); t.rotation.z = Math.PI / 2; g.add(t);
  const belly = mesh(new THREE.SphereGeometry(0.38, 16, 10), 0xf2f2f2, 0.1, -0.08, 0); belly.scale.set(2, 0.5, 0.7); g.add(belly); [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x1a1a1a, 0.6, 0.08, s * 0.25))); return g; })());
// oso polar
const bear5 = add((() => { const g = new THREE.Group(); const c = 0xf8f8ff; const b = mesh(new THREE.SphereGeometry(0.55, 18, 12), c, 0, 0.65, 0); b.scale.set(1.4, 0.9, 0.9); g.add(b);
  [[-0.45, 0.25], [0.45, 0.25], [-0.45, -0.25], [0.45, -0.25]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.4, 10), c, x, 0.2, z)));
  const h = new THREE.Group(); h.position.set(0.8, 0.85, 0); h.add(mesh(new THREE.SphereGeometry(0.3, 16, 12), c)); const sn = mesh(new THREE.SphereGeometry(0.16, 12, 10), c, 0.25, -0.05, 0); h.add(sn); h.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, 0.4, 0, 0));
  [-1, 1].forEach(s => { h.add(mesh(new THREE.SphereGeometry(0.08, 8, 6), c, -0.05, 0.25, s * 0.18)); h.add(mesh(new THREE.SphereGeometry(0.04, 8, 6), 0x1a1a1a, 0.18, 0.1, s * 0.12)); }); g.add(h); return g; })());
const ice5 = add(mesh(new RoundedBoxGeometry(2.6, 0.2, 1.5, 3, 0.06), 0xd8f0ff, 0, 0.1, 0));
const seal5 = add(grp(mesh(new THREE.CapsuleGeometry(0.15, 0.4, 6, 10), 0x8a8a9a, 0, 0.15, 0).rotateZ(Math.PI / 2), mesh(new THREE.SphereGeometry(0.03, 6, 6), 0x111111, 0.3, 0.2, 0.08)));
// rata
const rat5 = add((() => { const g = new THREE.Group(); const c = 0x9a8a7a; const b = mesh(new THREE.SphereGeometry(0.3, 16, 12), c, 0, 0.3, 0); b.scale.set(1.6, 0.9, 0.9); g.add(b);
  g.add(mesh(new THREE.ConeGeometry(0.18, 0.4, 12), c, 0.6, 0.32, 0).rotateZ(-Math.PI / 2)); g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xff9ab0, 0.8, 0.32, 0));
  [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.1, 10, 8), 0xffb0c0, 0.35, 0.55, s * 0.15)); g.add(mesh(new THREE.SphereGeometry(0.03, 6, 6), 0x111111, 0.55, 0.4, s * 0.1)); });
  const t = mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.8, 6), 0xffb0c0, -0.75, 0.25, 0); t.rotation.z = 1.2; g.add(t); g.add(mesh(new THREE.BoxGeometry(0.4, 0.2, 0.62), 0xff8a3a, 0, 0.42, 0)); return g; })());
const mine5 = add(grp(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.1, 16), 0x4a5a3a, 0, 0.05, 0), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 10), 0xe02a4a, 0, 0.12, 0)));
// cama
const bed5 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.6, 0.35, 2.2), 0x8a5a34, 0, 0.18, 0)); g.add(mesh(new RoundedBoxGeometry(1.5, 0.2, 2.1, 3, 0.08), 0xffffff, 0, 0.45, 0));
  g.add(mesh(new RoundedBoxGeometry(1.0, 0.18, 0.45, 3, 0.08), 0xf2f2ff, 0, 0.62, -0.75)); g.add(mesh(new THREE.BoxGeometry(1.6, 0.9, 0.12), 0x8a5a34, 0, 0.6, -1.1));
  g.add(mesh(new RoundedBoxGeometry(1.55, 0.14, 1.3, 3, 0.06), 0x7a9aff, 0, 0.6, 0.35)); return g; })());
// alarma de humo
const alarm5 = add(grp(mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.15, 24), 0xffffff, 0, 0, 0), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), 0xe02a4a, 0, -0.09, 0, { emissive: 0xff0000, emissiveIntensity: 0.3 })));
const smoke5 = puffSet(12, 0x8a8a98, 0.14);
// pirámide, barca, ánfora
const pyramid5 = add((() => { const m = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.3, 4), M4(0xe8c070)); m.position.y = 0.65; m.rotation.y = Math.PI / 4; return grp(m); })());
const boat5 = add((() => { const g = new THREE.Group(); const h = mesh(new THREE.SphereGeometry(0.8, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xd8a030, 0, 0.35, 0, { metalness: 0.4 }); h.scale.set(1.6, 0.6, 0.6); g.add(h);
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8), 0x8a5a34, 0, 1.1, 0)); const s = mesh(new THREE.PlaneGeometry(1.1, 0.9), 0x9a3ac0, 0.02, 1.25, 0, { side: THREE.DoubleSide }); s.rotation.y = Math.PI / 2; g.add(s); return g; })());
function amphoraG(c = 0xc0703a) { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.3, 16, 12), c, 0, 0.4, 0); b.scale.y = 1.3; g.add(b); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.3, 12), c, 0, 0.85, 0)); g.add(mesh(new THREE.ConeGeometry(0.12, 0.2, 12), c, 0, 0.05, 0).rotateX(Math.PI));
  [-1, 1].forEach(s => g.add(mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 12, Math.PI), c, s * 0.15, 0.85, 0).rotateZ(-s * Math.PI / 2))); return add(g); }
const shovel5 = add(grp(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), 0x8a5a34, 0, 0.7, 0), mesh(new THREE.BoxGeometry(0.28, 0.32, 0.04), 0xa0a0b0, 0, 0.1, 0, { metalness: 0.5 })));
const dates5 = Array.from({ length: 5 }, () => { const d = mesh(new THREE.SphereGeometry(0.1, 10, 8), 0x6a2a10); d.scale.y = 1.5; return add(d); });
const cinnamon5 = [0, 1].map(() => add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 10), 0x9a4a1a)));
const resin5 = Array.from({ length: 4 }, () => add(mesh(new THREE.DodecahedronGeometry(0.1, 0), 0xc0801a, 0, 0, 0, { roughness: 0.2 })));
// máscara de pico + sombrero (para ponerle a un personaje)
const beak5 = add((() => { const g = new THREE.Group(); const c = mesh(new THREE.ConeGeometry(0.28, 1.1, 16), 0xe8d8b0, 0, 0, 0.55); c.rotation.x = Math.PI / 2 + 0.25; g.add(c);
  [-1, 1].forEach(s => { const l = mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 16), 0x1a1a1a, s * 0.3, 0.1, 0.05); g.add(l); g.add(new THREE.Mesh(new THREE.CircleGeometry(0.15, 16), new THREE.MeshStandardMaterial({ color: 0xc8e0ff, metalness: 0.5 }))); g.children[g.children.length - 1].position.set(s * 0.3, 0.1, 0.07); }); return g; })());
const hat5 = add(grp(mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.05, 24), 0x1a1a1a, 0, 0, 0), mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.5, 20), 0x1a1a1a, 0, 0.27, 0)));
const cape5 = add(mesh(new THREE.ConeGeometry(0.95, 1.6, 20, 1, true), 0x2a2a2a, 0, 0, 0, { side: THREE.DoubleSide }));
function doctorOn(b, s) { const p = b.position, y = b.userData.body.position.y * s; beak5.visible = hat5.visible = cape5.visible = true;
  beak5.scale.setScalar(s); beak5.position.copy(p).add(V(0, 1.45 * s + y, 0.55 * s)); beak5.rotation.y = b.rotation.y;
  hat5.scale.setScalar(s); hat5.position.copy(p).add(V(0, 2.05 * s + y, 0)); cape5.scale.setScalar(s); cape5.position.copy(p).add(V(0, 0.85 * s + y, 0)); }
const pomander5 = add(grp(mesh(new THREE.SphereGeometry(0.3, 18, 12), 0xffc83a, 0, 0, 0, { metalness: 0.7, roughness: 0.25 }), ...Array.from({ length: 6 }, (_, i) => mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, Math.cos(i) * 0.26, Math.sin(i * 2) * 0.15, Math.sin(i) * 0.26)), mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.8, 4), 0x8a8a9a, 0, 0.55, 0)));
const flea5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.3, 14, 10), 0x6a3a1a, 0, 0.4, 0); b.scale.set(0.8, 1, 1.3); g.add(b);
  for (let i = 0; i < 3; i++) [-1, 1].forEach(s => { const l = mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.5, 6), 0x4a2a10, s * 0.25, 0.2, -0.2 + i * 0.2); l.rotation.z = s * 0.6; g.add(l); });
  g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xffffff, 0.12, 0.55, 0.32)); return g; })());
const vinegar5 = add(grp(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 16), 0xd8c070, 0, 0.4, 0, { transparent: true, opacity: 0.85 }), mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.25, 10), 0xd8c070, 0, 0.9, 0), mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 10), 0x8a5a34, 0, 1.06, 0)));
// orquídea de vainilla
const orchid5 = add((() => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.4, 8), 0x3a9a3a, 0, 0.7, 0));
  [0.4, 0.8].forEach((y, i) => { const l = mesh(new THREE.SphereGeometry(0.22, 10, 8), 0x3aaa4a, (i ? -1 : 1) * 0.2, y, 0); l.scale.set(1.4, 0.3, 0.6); g.add(l); });
  const fl = new THREE.Group(); fl.position.set(0, 1.45, 0.05); for (let i = 0; i < 5; i++) { const p = mesh(new THREE.SphereGeometry(0.18, 10, 8), 0xf8f0b0, Math.cos(i / 5 * 6.28) * 0.18, Math.sin(i / 5 * 6.28) * 0.18, 0); p.scale.set(1, 0.6, 0.2); p.rotation.z = i / 5 * 6.28; fl.add(p); }
  fl.add(mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.2, 10), 0xf2d040, 0, 0, 0.1).rotateX(Math.PI / 2)); g.add(fl);
  const pods = [0, 1, 2].map(i => { const p = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), 0x5a9a3a, 0.25 + i * 0.07, 0.9, 0.1); p.rotation.z = 0.15; g.add(p); return p; }); g.userData = { fl, pods }; return g; })());
const pod5 = add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), 0x3a1a0a));
const bee5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.15, 12, 10), 0xffc83a); b.scale.set(1.4, 1, 1); g.add(b); [-0.06, 0.08].forEach(x => g.add(mesh(new THREE.TorusGeometry(0.13, 0.03, 6, 14), 0x1a1a1a, x, 0, 0).rotateY(Math.PI / 2)));
  [-1, 1].forEach(s => { const w = mesh(new THREE.SphereGeometry(0.12, 10, 8), 0xe8f4ff, 0, 0.14, s * 0.1, { transparent: true, opacity: 0.7 }); w.scale.set(0.6, 0.2, 1); g.add(w); }); return g; })());
const ship5 = add((() => { const g = new THREE.Group(); const h = mesh(new THREE.BoxGeometry(1.6, 0.35, 0.6), 0x8a5a34, 0, 0.2, 0); g.add(h); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 6), 0x6a3a1a, 0, 0.95, 0));
  const s = mesh(new THREE.PlaneGeometry(0.8, 0.8), 0xffffff, 0.03, 1.0, 0, { side: THREE.DoubleSide }); s.rotation.y = Math.PI / 2; g.add(s); return g; })());
const wand5 = add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 6), 0xd8b080));
// castor, civeta, damán
const beaver5 = add((() => { const g = new THREE.Group(); const c = 0x8a5a34; const b = mesh(new THREE.SphereGeometry(0.45, 16, 12), c, 0, 0.5, 0); b.scale.set(1, 1.15, 0.9); g.add(b);
  g.add(mesh(new THREE.SphereGeometry(0.3, 14, 10), c, 0, 1.05, 0.1)); g.add(mesh(new THREE.BoxGeometry(0.16, 0.12, 0.04), 0xffffff, 0, 0.92, 0.38)); [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), 0x111111, s * 0.12, 1.12, 0.36)); g.add(mesh(new THREE.SphereGeometry(0.07, 8, 6), c, s * 0.24, 1.3, 0.05)); });
  g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x2a1a0a, 0, 1.02, 0.4)); const t = mesh(new THREE.BoxGeometry(0.45, 0.06, 0.6), 0x4a3a2a, 0, 0.08, -0.5); g.add(t); return g; })());
const civet5 = add((() => { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.22, 0.7, 6, 12), 0xb0a080, 0, 0.45, 0); b.rotation.z = Math.PI / 2; g.add(b);
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), 0x1a1a1a, -0.35 + i * 0.17, 0.58 + (i % 2) * 0.05, 0.18));
  const h = mesh(new THREE.ConeGeometry(0.2, 0.4, 12), 0xb0a080, 0.62, 0.5, 0); h.rotation.z = -Math.PI / 2; g.add(h); g.add(mesh(new THREE.SphereGeometry(0.2, 12, 10), 0x2a2a2a, 0.42, 0.52, 0));
  [-1, 1].forEach(s => g.add(mesh(new THREE.ConeGeometry(0.07, 0.15, 8), 0xb0a080, 0.45, 0.72, s * 0.1)));
  [[-0.3, 0.12], [0.3, 0.12], [-0.3, -0.12], [0.3, -0.12]].forEach(([x, z]) => g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), 0x2a2a2a, x, 0.15, z)));
  const t = mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.7, 8), 0x2a2a2a, -0.7, 0.55, 0); t.rotation.z = 1.0; g.add(t); return g; })());
const hyrax5 = add((() => { const g = new THREE.Group(); const c = 0x9a7a5a; const b = mesh(new THREE.SphereGeometry(0.35, 16, 12), c, 0, 0.35, 0); b.scale.set(1.3, 0.9, 1); g.add(b);
  g.add(mesh(new THREE.SphereGeometry(0.22, 14, 10), c, 0.4, 0.5, 0)); [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.04, 6, 6), 0x111111, 0.58, 0.56, s * 0.09)); g.add(mesh(new THREE.SphereGeometry(0.06, 8, 6), c, 0.35, 0.7, s * 0.12)); });
  g.add(mesh(new THREE.SphereGeometry(0.04, 6, 6), 0x2a1a0a, 0.62, 0.48, 0)); return g; })());
const rock5 = add((() => { const g = new THREE.Group(); [0x8a7a6a, 0x6a4a2a, 0x9a8a7a, 0x5a3a1a].forEach((c, i) => g.add(mesh(new THREE.CylinderGeometry(1.0 - i * 0.12, 1.05 - i * 0.12, 0.18, 12), c, 0, 0.09 + i * 0.18, 0))); return g; })());
// decants y pipeta
const decants5 = [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff, 0xff8a5a].map(c => add(grp(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })),
  mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.4, 14), c, 0, -0.05, 0), mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10), 0xc0c0c8, 0, 0.33, 0, { metalness: 0.6 })).translateY(0)));
decants5.forEach(d => d.children.forEach(m => m.position.y += 0.28));
const pipette5 = add(grp(mesh(new THREE.CylinderGeometry(0.04, 0.02, 0.9, 8), 0xe8f4ff, 0, 0, 0, { transparent: true, opacity: 0.6 }), mesh(new THREE.SphereGeometry(0.09, 10, 8), 0xe02a4a, 0, 0.5, 0)));
const kit5 = add(grp(mesh(new RoundedBoxGeometry(1.4, 0.25, 0.8, 3, 0.05), 0x2a2a4a, 0, 0.13, 0), ...[0, 1, 2, 3, 4].map(i => mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 10), [0xff9ad0, 0xffd23a, 0x7ad0ff, 0x9ae08a, 0xc89aff][i], -0.5 + i * 0.25, 0.4, 0))));
const priceTag5 = cartel(['$ 9 9 9', ''], 1.1, 0.55);
// globo terráqueo simple
const globe5 = add(grp(mesh(new THREE.SphereGeometry(0.7, 24, 16), 0x3a8ae0, 0, 0, 0), ...[[0.3, 0.3, 0.55], [-0.4, 0.1, 0.55], [0.1, -0.35, 0.6], [-0.2, 0.45, 0.45]].map(p => { const m = mesh(new THREE.SphereGeometry(0.22, 10, 8), 0x5ac05a, ...p); m.scale.z = 0.4; return m; })));
// queso con calcetín
const cheese5 = add(grp(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 3), 0xffd23a, 0, 0.18, 0), mesh(new THREE.SphereGeometry(0.07, 8, 6), 0xe0b020, 0.1, 0.36, 0.1), mesh(new THREE.SphereGeometry(0.05, 8, 6), 0xe0b020, -0.15, 0.36, -0.05)));
const sock5 = add(grp(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.6, 12), 0xffffff, 0, 0.5, 0), mesh(new THREE.CapsuleGeometry(0.15, 0.25, 6, 10), 0xffffff, 0.15, 0.18, 0).rotateZ(Math.PI / 2), mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), 0xe02a4a, 0, 0.75, 0)));
