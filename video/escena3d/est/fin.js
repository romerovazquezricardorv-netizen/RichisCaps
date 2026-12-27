
// ------------------------------------------------------------------ render con estilo
const outline = new OutlineEffect(renderer, { defaultThickness: S.outline ? S.outline.thickness : 0.006, defaultColor: S.outline ? S.outline.color : [0, 0, 0], defaultAlpha: 1 });
floor.material.userData.outlineParameters = { visible: false }; wall.material.userData.outlineParameters = { visible: false };
if (S.lowres > 1) renderer.setSize(Math.round(W / S.lowres), Math.round(H / S.lowres));
renderer.setClearColor(0x000000, 0);
function beatAt(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return B[i]; }
function titleDefault(x, text, color, a) {
  const s = 1 + 0.35 * (1 - easeOut(a / 0.18)); x.save(); x.globalAlpha = clamp(a / 0.1); x.translate(W / 2, S.titleY); x.scale(s, s);
  let size = 150; x.font = `${size}px Anton`; while (x.measureText(text).width > 960 && size > 60) { size -= 4; x.font = `${size}px Anton`; }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 18; x.strokeStyle = '#f2ecdf'; x.strokeText(text, 0, 0);
  x.fillStyle = color === 'r' ? '#e0342a' : '#1c1c1c'; x.fillText(text, 0, 0); x.restore();
}
window.renderAt = t => {
  resetWorld();
  const b = beatAt(t), lt = t - b.start, d = b.end - b.start;
  const cue = {}; for (const [k, v] of Object.entries(b.cues || {})) cue[k] = v - b.start;
  const cam = SCENES[b.scene](lt, d, cue, t, b);
  camera.fov = cam.fov || 40; camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
  // si el anfitrión se sale por un lado, se corre la cámara (hasta 0.7 unidades)
  if (typeof bot !== 'undefined' && bot.visible) {
    camera.updateMatrixWorld(); const bb = new THREE.Box3().setFromObject(bot); const right = V(1, 0, 0).applyQuaternion(camera.quaternion);
    let minX = 1, maxX = -1; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const p = V(x, y, z).project(camera); minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); }
    const m = Math.max(-minX, maxX); if (m > 0.92) { const fwd = V(0, 0, -1).applyQuaternion(camera.quaternion); const D = bb.getCenter(V(0, 0, 0)).sub(camera.position).dot(fwd);
      const back = Math.min(D * (m / 0.92 - 1), D * 0.45); camera.position.addScaledVector(fwd, -back); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H); BG(ctx, t);
  if (S.render3d) S.render3d(outline); else if (S.outline) outline.render(scene, camera); else renderer.render(scene, camera);
  ctx.imageSmoothingEnabled = S.smooth;
  if (POST) POST(ctx, renderer.domElement); else ctx.drawImage(renderer.domElement, 0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  OVER(ctx, t);
  const a = t - b.titleAt; if (b.title && a >= 0) (TITLE || titleDefault)(ctx, b.title, b.color, a);
  return out2d.toDataURL('image/jpeg', 0.93);
};
window.ready = true;
