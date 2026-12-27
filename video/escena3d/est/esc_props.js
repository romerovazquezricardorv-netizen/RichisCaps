
// ================================================================== utilidades de escena para los videos «escultura»
// accesorio pegado a un hueso del personaje (oculto por defecto; se muestra en la escena que lo necesite)
function accesorio(ch, obj, hueso = 'chest', x = 0, y = 0, z = 0, o = {}) {
  const P = ch.userData.P;
  if (P.humano) {   // en personas, lo que en el frasco iba a la altura de la cara va a la cabeza (escala de cabeza humana)
    if (hueso === 'cuello') { P.neck.add(obj); obj.position.set(x * 0.25, 0.05 + y * 0.1, 0.05); obj.scale.multiplyScalar(0.5); }
    else if (hueso === 'chest' || hueso === 'neck') { const yc = hueso === 'neck' ? y + 0.36 : y, k = o.k ?? 0.32; P.head.add(obj); obj.position.set(x * k, (yc - 0.08) * k + 0.022, z * k + (o.dz ?? 0.03)); obj.scale.multiplyScalar(k); }
    else { P[hueso].add(obj); obj.position.set(x * 0.6, y * 0.6, z * 0.5); obj.scale.multiplyScalar(0.6); }
  } else { P[hueso === 'cuello' ? 'neck' : hueso].add(obj); obj.position.set(x, y, z); }
  obj.visible = false; keep(obj); return obj; }
// colocador: fija posición/giro y anima con actua()
function colocador(ch, seed = 0) { return (lt, x, z, ry = 0, o = {}) => { ch.position.set(x, 0, z); ch.rotation.y = ry; return actua(ch, lt, { seed, ...o }); }; }
function makeX(color = 0xe0342a, s = 0.6) { const g = new THREE.Group(); [-1, 1].forEach(k => { const b = box(s, s * 0.2, s * 0.2, color, 0.04); b.rotation.z = k * Math.PI / 4; g.add(b); }); return g; }
function makeCheck(color = 0x4fae4f, s = 0.6) { const g = new THREE.Group(); const a = box(s * 0.45, s * 0.18, s * 0.18, color, 0.04); a.rotation.z = -Math.PI / 4; a.position.set(-s * 0.2, -s * 0.05, 0); const b = box(s * 0.9, s * 0.18, s * 0.18, color, 0.04); b.rotation.z = Math.PI / 3.6; b.position.set(s * 0.12, s * 0.12, 0); g.add(a, b); return g; }
function bubble(text, w = 1.5, bg = '#fff8ec', color = '#241a14') { return label(text, w, { bg, color, size: 110 }); }
function makeStars(n = 160, seed = 7, R = 30) {
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.08, 0), new THREE.MeshBasicMaterial({ color: 0xfff6dc, fog: false }), n); const r = rng(seed); const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const a = (r() - 0.5) * 2.6, e = r() * 1.1 + 0.05; const s = 0.6 + r() * 1.6; m4.compose(V(Math.sin(a) * R, Math.sin(e) * R * 0.8 - 2, -Math.cos(a) * R), new THREE.Quaternion(), V(s, s, s)); im.setMatrixAt(i, m4); }
  im.userData.outlineParameters = { visible: false }; im.frustumCulled = false; return reg(im);
}
function twinkle(o, lt, k = 0) { const s = 1 + 0.15 * Math.sin(lt * 6 + k); o.scale.copy(o.userData.s0).multiplyScalar(s); }
function makeFlask(liq = 0x7fd0ff, s = 1) {   // matraz de laboratorio
  const g = new THREE.Group(); const gl = lathe([[0.001, 0], [0.42, 0], [0.45, 0.05], [0.42, 0.25], [0.14, 0.72], [0.13, 1.0], [0.15, 1.04]].map(([a, b]) => [a * s, b * s]), glassMat(0xeaf6ff, 0.3)); gl.renderOrder = 3;
  const lq = lathe([[0.001, 0.02], [0.4, 0.02], [0.42, 0.06], [0.37, 0.3], [0.001, 0.3]].map(([a, b]) => [a * s, b * s]), toon(liq)); g.add(lq, gl); return g;
}
