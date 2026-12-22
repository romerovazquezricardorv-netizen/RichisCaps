
// ------------------------------------------------------------------ render
const outline = new OutlineEffect(renderer, { defaultThickness: 0.0065, defaultColor: [0.08, 0.08, 0.08], defaultAlpha: 1 });
floor.material.userData.outlineParameters = { visible: false };
function beatAt(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return B[i]; }
function drawTitle(text, color, a) {   // título grande arriba, con «pop»
  if (!text || a <= 0) return;
  const s = 1 + 0.35 * (1 - easeOut(a / 0.18)); const al = clamp(a / 0.1);
  const lines = text.split('\n');
  let size = 150; ctx.font = `${size}px Anton`;
  while (Math.max(...lines.map(l => ctx.measureText(l).width)) > 960 && size > 60) { size -= 4; ctx.font = `${size}px Anton`; }
  ctx.save(); ctx.globalAlpha = al; ctx.translate(W / 2, 250); ctx.scale(s, s);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * size * 1.08;
    ctx.lineWidth = 18; ctx.strokeStyle = '#f2ecdf'; ctx.strokeText(l, 0, y);
    ctx.fillStyle = color === 'r' ? '#e0342a' : '#1c1c1c'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
window.renderAt = t => {
  resetWorld();
  const b = beatAt(t), lt = t - b.start, d = b.end - b.start;
  const cue = {}; for (const [k, v] of Object.entries(b.cues || {})) cue[k] = v - b.start;
  const cam = SCENES[b.scene](lt, d, cue, t, b);
  camera.fov = cam.fov || 38; camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
  outline.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0);
  drawTitle(b.title, b.color, t - b.titleAt);
  return out2d.toDataURL('image/jpeg', 0.95);
};
window.ready = true;
