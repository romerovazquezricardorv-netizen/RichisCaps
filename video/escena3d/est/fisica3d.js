// ------------------------------------------------------------------ física real (Rapier), horneada
// Cada simulación corre UNA vez con paso fijo (240 Hz) y se guarda muestreada a 120 Hz.
// Cada cuadro solo lee la pose del instante t: el video sale idéntico aunque los cuadros
// se rendericen sueltos o en varios procesos a la vez.
import RAPIER from '@dimforge/rapier3d-compat';
await RAPIER.init();
const _sims = {};
const _qE = (x = 0, y = 0, z = 0) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)); return { x: q.x, y: q.y, z: q.z, w: q.w }; };
// Constructores de cuerpos. o: { masa, x, y, z, rot: [rx, ry, rz], rebote, friccion, t0, amort }
function _cuerpo(w, o, formas) {
  const d = RAPIER.RigidBodyDesc.dynamic().setTranslation(o.x || 0, o.y || 0, o.z || 0).setLinearDamping(o.amort ?? 0.05).setAngularDamping(o.amortGiro ?? 0.1).setCcdEnabled(true);
  if (o.rot) d.setRotation(_qE(...o.rot));
  const b = w.createRigidBody(d); let vol = 0; formas.forEach(f => vol += f.vol);
  formas.forEach(f => { const c = f.desc.setFriction(o.friccion ?? 0.5).setRestitution(o.rebote ?? 0.25).setDensity((o.masa ?? 1) / vol);
    if (f.off) c.setTranslation(...f.off); w.createCollider(c, b); });
  b.t0 = o.t0 || 0; if (b.t0 > 0) b.setEnabled(false); return b;
}
const F = {
  caja: (w, a, h, p, o = {}) => _cuerpo(w, o, [{ desc: RAPIER.ColliderDesc.cuboid(a / 2, h / 2, p / 2), vol: a * h * p }]),
  esfera: (w, r, o = {}) => _cuerpo(w, o, [{ desc: RAPIER.ColliderDesc.ball(r), vol: 4.19 * r ** 3 }]),
  // cápsula a lo largo de Y: h = largo de la parte recta
  capsula: (w, r, h, o = {}) => _cuerpo(w, o, [{ desc: RAPIER.ColliderDesc.capsule(h / 2, r), vol: Math.PI * r * r * h + 4.19 * r ** 3 }]),
  cilindro: (w, r, h, o = {}) => _cuerpo(w, o, [{ desc: RAPIER.ColliderDesc.cylinder(h / 2, r), vol: Math.PI * r * r * h }]),
  // varias cajas pegadas: partes = [[a, h, p, ox, oy, oz], ...]
  compuesto: (w, partes, o = {}) => _cuerpo(w, o, partes.map(([a, h, p, ox, oy, oz]) => ({ desc: RAPIER.ColliderDesc.cuboid(a / 2, h / 2, p / 2), vol: a * h * p, off: [ox || 0, oy || 0, oz || 0] }))),
  fijo: (w, a, h, p, x, y, z, rot) => { const c = RAPIER.ColliderDesc.cuboid(a / 2, h / 2, p / 2).setTranslation(x, y, z); if (rot) c.setRotation(_qE(...rot)); return w.createCollider(c); },
  // empujón en un punto relativo al centro del cuerpo (en ejes del mundo)
  empuja: (b, ix, iy, iz, px = 0, py = 0, pz = 0) => { const t = b.translation(); b.applyImpulseAtPoint({ x: ix, y: iy, z: iz }, { x: t.x + px, y: t.y + py, z: t.z + pz }, true); },
  vel: (b, x, y, z) => b.setLinvel({ x, y, z }, true),
  giro: (b, x, y, z) => b.setAngvel({ x, y, z }, true),
};
// setup(w, F) -> [cuerpos] o { cuerpos, en: [[t, fn(cuerpos, F)], ...] }
function simula(key, setup, dur = 6, o = {}) {
  if (_sims[key]) return _sims[key];
  const hz = o.hz || 240, fs = 120, per = Math.round(hz / fs);
  const w = new RAPIER.World({ x: 0, y: o.g ?? -9.81, z: 0 }); w.timestep = 1 / hz;
  if (o.piso !== false) w.createCollider(RAPIER.ColliderDesc.cuboid(40, 0.5, 40).setTranslation(0, -0.5, 0).setFriction(o.friccionPiso ?? 0.6).setRestitution(o.rebotePiso ?? 0.2));
  const r = setup(w, F), cuerpos = Array.isArray(r) ? r : r.cuerpos, en = (Array.isArray(r) ? [] : r.en || []).slice().sort((a, b) => a[0] - b[0]);
  const n = Math.ceil(dur * fs) + 2, P = cuerpos.map(() => new Float32Array(n * 7));
  let ie = 0;
  for (let i = 0; i < n; i++) {
    const t = i / fs;
    for (const b of cuerpos) if (b.t0 > 0 && !b._in && t >= b.t0) { b.setEnabled(true); b._in = true; }
    while (ie < en.length && en[ie][0] <= t) en[ie++][1](cuerpos, F);
    cuerpos.forEach((b, j) => { const p = b.translation(), q = b.rotation(); P[j].set([p.x, p.y, p.z, q.x, q.y, q.z, q.w], i * 7); });
    for (let k = 0; k < per; k++) w.step();
  }
  w.free();
  const _q = [0, 0, 0, 1], _off = V(0, 0, 0);
  const sim = {
    n: cuerpos.length,
    pose(j, t, pos, quat) { const f = clamp(t * fs, 0, n - 1.001), i = Math.floor(f), a = f - i, A = P[j], k = i * 7, m = k + 7;
      pos.set(lerp(A[k], A[m], a), lerp(A[k + 1], A[m + 1], a), lerp(A[k + 2], A[m + 2], a));
      THREE.Quaternion.slerpFlat(_q, 0, A, k + 3, A, m + 3, a); quat.set(_q[0], _q[1], _q[2], _q[3]); },
    // coloca objetos three; obj.userData.off = dónde queda el origen del objeto respecto al centro del cuerpo
    aplica(t, objs) { objs.forEach((ob, j) => { if (!ob) return; show(ob); this.pose(j, t, ob.position, ob.quaternion);
      const off = ob.userData.off; if (off) ob.position.add(_off.copy(off).applyQuaternion(ob.quaternion)); }); },
  };
  return (_sims[key] = sim);
}
