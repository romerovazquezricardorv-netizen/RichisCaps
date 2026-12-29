// ================================================================== EL HABA PROHIBIDA QUE ESTÁ EN TU PERFUME (estilo lujo)
// kf: valor que cambia en cada momento clave (se mueve suave durante `dur` segundos desde ese momento)
function kf(lt, keys, dur = 0.6) { let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t0, nv] = keys[i]; if (t0 == null || !Number.isFinite(t0)) continue; const k = ease((lt - t0) / dur); if (k <= 0) break;
    v = Array.isArray(v) ? v.map((x, j) => lerp(x, nv[j], k)) : lerp(v, nv, k); }
  return v; }
const S = (tint, rays, fn) => Object.assign(fn, { tint, rays });
const sw = (lt, t0, amp = 0.12) => Math.sin((lt - t0) * 3.2) * amp * Math.exp(-Math.max(0, lt - t0) * 1.2);   // balanceo que se calma
const bob = (t, a = 8, f = 1.4, ph = 0) => Math.sin(t * f + ph) * a;
const C = (c, k, def) => c[k] ?? def;

SCENES.gancho = S('morado', 0.5, (lt, d, c, t) => {
  const tp = C(c, 'perfume', d - 0.8); const sal = at(lt, tp - 0.6, 0.4);
  // plato, haba y prohibido
  ctx.save(); ctx.globalAlpha = 1 - sal; ctx.translate(0, sal * 260);
  let p = pop(lt, 0.05, 0.5); if (p) place(540, 1250, p.s, 0, p.a, () => IL.plate());
  const fall = bounce(at(lt, 0.15, 0.8)); const sy = lerp(420, 1190, fall);
  if (lt > 0.15) place(540, sy, 1.1, lerp(-1.2, -0.08, fall), 1, () => IL.seed());
  p = pop(lt, C(c, 't', 1.0), 0.4); if (p) place(540, 1190, lerp(1.6, 1, eOut(at(lt, C(c, 't', 1.0), 0.3))), 0, p.a, () => IL.ban({ r: 250 }));
  p = pop(lt, C(c, 'usa', 2.5), 0.5); if (p) place(230, 760, p.s, sw(lt, C(c, 'usa', 2.5)), p.a, () => IL.tag('EE. UU.', { w: 270, size: 50 }));
  p = pop(lt, C(c, 'anio', 3.1), 0.5); if (p) place(850, 800, p.s, sw(lt, C(c, 'anio', 3.1), -0.12), p.a, () => IL.tag('1954', { w: 240 }));
  ctx.restore();
  // ... y en tu perfume
  const up = eOut(at(lt, tp - 0.25, 0.7)); if (up > 0) { const by = lerp(2200, 1150, up) + bob(t);
    place(540, by, 1.25, 0, 1, () => IL.bottle({ label: 'TU\nPERFUME', lsize: 31 }));
    const k = at(lt, tp + 0.2, 0.6); if (k > 0) { place(lerp(540, 540, k), lerp(760, by + 40, eIn(k)), lerp(0.7, 0.28, k), 0.3, k < 1 ? 1 : 0, () => IL.seed({ glow: 1 })); dustBurst(lt, tp + 0.8, 540, by + 40, 22); }
    sparkles(t, 540, by - 40, 260, 280, 18, 5); }
});

SCENES.haba = S('cafe', 1, (lt, d, c, t) => {
  const ta = C(c, 'arbol', 1.8), tr = C(c, 'arrugada', 4), tv = C(c, 'vainilla', 5.2), tal = C(c, 'almendra', 6), th = C(c, 'heno', 6.7);
  const tree = pop(lt, ta - 0.1, 0.6, tr + 0.1); if (tree) place(300, 1020, tree.s * 0.95, 0, tree.a, () => IL.tree({ pods: true }));
  const [x, y, s] = kf(lt, [[0, [540, 1120, 1.6]], [ta - 0.1, [740, 1330, 1.0]], [tr - 0.1, [540, 1080, 2.3]], [tv - 0.2, [540, 940, 1.6]]], 0.6);
  const p = pop(lt, 0.0, 0.5); if (p) place(x, y + bob(t, 6), s * p.s, Math.sin(t * 0.6) * 0.12 - 0.1, p.a, () => IL.seed({ glow: at(lt, tr, 0.3) * (1 - at(lt, tr + 0.9, 0.4)) }));
  if (lt > tr && lt < tv) sparkles(t, x, y, 300, 120, 12, 7);
  const cards = [[tv, 220, 1440, () => IL.vanillaPod(), 'vainilla'], [tal, 540, 1500, () => IL.almond(), 'almendra'], [th, 860, 1440, () => IL.hay(), 'heno']];
  for (const [ta2, cx, cy, f, lab] of cards) { const q = pop(lt, ta2 - 0.1, 0.45); if (q) place(cx, cy + bob(t, 6, 1.3, cx), q.s, 0, q.a, () => IL.card(() => f(), lab, { size: 210 })); }
});

SCENES.cumarina = S('noche', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 1.6), tc = C(c, 'cumaru', 3.5);
  const sd = 1 - at(lt, tt - 0.3, 0.4); if (sd > 0) place(540, 1080, 1.4 * lerp(0.6, 1, sd), 0, sd, () => IL.seed());
  const [x, y, s] = kf(lt, [[0, [540, 1060, 1.35]], [tc - 0.1, [540, 900, 1.0]]]);
  if (lt > tt - 0.3) place(x, y + bob(t, 6), s, Math.sin(t * 0.5) * 0.08, 1, () => IL.coumarin({ p: ease(at(lt, tt - 0.3, 1.1)) }));
  let p = pop(lt, tt + 0.4, 0.45, tc); if (p) place(540, 1380, p.s, 0, p.a, () => chip('cumarina', 0, 0, { size: 46 }));
  p = pop(lt, tc - 0.1, 0.5); if (p) place(320, 1420, p.s, sw(lt, tc), p.a, () => IL.tag('cumarú', { w: 300, size: 54, sl: 110 }));
  p = pop(lt, tc + 0.2, 0.5); if (p) place(780, 1440, p.s * 0.55, 0, p.a, () => IL.tree());
  p = pop(lt, tc + 0.6, 0.45); if (p) place(320, 1580, p.s, 0, p.a, () => chip('nombre tupí', 0, 0, { size: 32 }));
});

SCENES.perkin = S('azul', 0.4, (lt, d, c, t) => {
  const tt = C(c, 't', 2.6), ta = C(c, 'arbol', 3.9);
  let p = pop(lt, 0.05, 0.5); if (p) place(540, 640, p.s, 0, p.a, () => text('1868', 0, 0, { size: 170, gold: true }));
  p = pop(lt, 0.3, 0.5); if (p) place(540, 1230, p.s, 0, p.a, () => IL.flask({}, t));
  const k = eOut(at(lt, tt - 0.2, 0.9)); if (k > 0) place(540, lerp(1150, 900, k), lerp(0.2, 0.62, k), Math.sin(t * 0.6) * 0.1, clamp(k * 2), () => IL.coumarin({}));
  if (k > 0) sparkles(t, 540, 900, 200, 120, 10, 4);
  p = pop(lt, ta - 0.5, 0.5); if (p) place(880, 1500, p.s * 0.42, 0, p.a * 0.85, () => IL.tree());
  p = pop(lt, ta, 0.35); if (p) place(880, 1450, p.s * 0.9, 0, p.a, () => IL.cross());
});

SCENES.fougere = S('verde', 0.7, (lt, d, c, t) => {
  const tr = C(c, 'royale', 3.4), tb = C(c, 'barberia', 6), tl = C(c, 'lavanda', 6.9), tm = C(c, 'musgo', 7.6), tc = C(c, 'cumarina', 7.9);
  let p = pop(lt, 0.05, 0.5, tb); if (p) place(540, 620, p.s, 0, p.a, () => text('1882', 0, 0, { size: 170, gold: true }));
  const [y, s] = kf(lt, [[0, [1160, 1.2]], [tb - 0.2, [950, 0.95]]]);
  p = pop(lt, 0.3, 0.55); if (p) place(540, y + bob(t), s * p.s, 0, p.a, () => IL.flacon({ label: '1882' }));
  sparkles(t, 540, y, 220, 220, 12, 9);
  p = pop(lt, tr - 0.1, 0.45, tb); if (p) place(540, 1440, p.s, 0, p.a, () => chip('Fougère Royale', 0, 0, { size: 48 }));
  for (const sx of [130, 950]) { const q = pop(lt, tb - 0.1, 0.5); if (q) place(sx, 1000, q.s * 0.8, 0, q.a, () => IL.barberPole(t)); }
  const cards = [[tl, 230, 1440, () => IL.lavender(), 'lavanda'], [tm, 540, 1500, () => IL.moss(), 'musgo'], [tc, 850, 1440, () => { ctx.scale(0.42, 0.42); IL.coumarin({}); }, 'cumarina']];
  for (const [ta2, cx, cy, f, lab] of cards) { const q = pop(lt, ta2 - 0.1, 0.45); if (q) place(cx, cy + bob(t, 6, 1.3, cx), q.s, 0, q.a, () => IL.card(() => f(), lab, { size: 210 })); }
});

SCENES.prohibida = S('rojo', 0.3, (lt, d, c, t) => {
  const tt = C(c, 't', 0.45), th = C(c, 'higado', 3.2), tn = C(c, 'animales', 4.2);
  const [x, y, s] = kf(lt, [[0, [540, 1100, 1.5]], [th - 0.2, [860, 700, 0.6]]]);
  place(x, y + bob(t, 5), s, -0.1, 1, () => { IL.medal(170); IL.seed(); });
  let p = pop(lt, tt + 0.3, 0.3); if (p) place(x, y, s * lerp(1.8, 1, eOut(at(lt, tt + 0.3, 0.25))), -0.18, p.a, () => IL.stamp('PROHIBIDA', { size: 54 }));
  const [ly, ls] = kf(lt, [[0, [1120, 1.4]], [tn - 0.2, [1000, 1.15]]]);
  p = pop(lt, th - 0.1, 0.5); if (p) place(500, ly + bob(t, 6), ls * p.s, 0, p.a, () => IL.liver());
  p = pop(lt, th + 0.1, 0.45); if (p) place(900, 1160, p.s, 0, p.a, () => { IL.meter(0.15 + 0.8 * eOut(at(lt, th + 0.3, 1.2)), { h: 340 }); });
  p = pop(lt, th + 0.3, 0.45); if (p) place(900, 1380, p.s, 0, p.a, () => chip('dosis alta', 0, 0, { size: 30 }));
  p = pop(lt, tn - 0.1, 0.5); if (p) place(450, 1460, p.s * 1.05, 0, p.a, () => IL.mouse());
  p = pop(lt, tn + 0.3, 0.45); if (p) place(470, 1600, p.s, 0, p.a, () => chip('laboratorio', 0, 0, { size: 32 }));
});

SCENES.vainilla = S('oro', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.1), tk = C(c, 'tonka', 3.3), tb = C(c, 'buena', 5.2), te = C(c, 'etiqueta', 5.8);
  const [x, y, s] = kf(lt, [[0, [540, 1100, 1.3]], [tk - 0.3, [210, 760, 0.5]]]);
  let p = pop(lt, Math.max(0.05, tt - 0.3), 0.5); if (p) place(x, y + bob(t, 6), s * p.s, -0.05, p.a, () => IL.doc());
  const sc = pop(lt, tk - 0.3, 0.55); if (!sc) return;
  const tilt = kf(lt, [[0, 0], [tk + 0.2, -0.16], [tb, 0.13]], 0.8) + sw(lt, tb, 0.03);
  const left = lt > tk ? () => { ctx.save(); ctx.translate(0, -110); ctx.scale(0.5, 0.5); IL.bottle({ label: 'VAINILLA\nBARATA', lsize: 30, liq: '#3a2010' }); ctx.restore(); ctx.save(); ctx.translate(0, -190); ctx.scale(0.36, 0.36); IL.seed(); ctx.restore(); } : null;
  const right = lt > tb - 0.1 ? () => { ctx.save(); ctx.translate(0, -110); ctx.scale(0.5 * back((lt - tb + 0.1) / 0.35), 0.5 * back((lt - tb + 0.1) / 0.35)); IL.bottle({ label: 'VAINILLA', lsize: 32, liq: '#6a4018' }); ctx.restore(); } : null;
  place(540, 1250, sc.s * 1.12, 0, sc.a, () => IL.scale(tilt, left, right));
  p = pop(lt, tk + 0.2, 0.45); if (p) place(230, 1650, p.s, 0, p.a, () => chip('con tonka', 0, 0, { size: 32, c: '#ff9a8a' }));
  p = pop(lt, tb + 0.1, 0.45); if (p) place(850, 1650, p.s, 0, p.a, () => chip('vainilla real', 0, 0, { size: 32 }));
  const mk = eOut(at(lt, te - 0.2, 0.6)); if (mk > 0) { place(lerp(1150, 900, mk), lerp(1700, 1180, mk), 0.6, 0, 1, () => IL.magnifier()); }
  p = pop(lt, te + 0.4, 0.4); if (p) place(900, 900, p.s, 0, p.a, () => IL.check());
});

SCENES.canela = S('cafe', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 0.6), tr = C(c, 'rollos', 5.6), tl = C(c, 'limite', 6.6), tc = C(c, 'ceilan', 10), tk = C(c, 'casi', 11.2);
  const fase2 = at(lt, tc - 0.4, 0.4);
  // cassia
  const [x, y, s] = kf(lt, [[0, [540, 1120, 1.15]], [tr - 0.2, [200, 1180, 0.62]], [tc - 0.3, [260, 1160, 0.8]]]);
  let p = pop(lt, Math.max(0, tt - 0.2), 0.5); if (p) place(x, y + bob(t, 5), s * p.s, 0, p.a, () => IL.cinnamon());
  p = pop(lt, tt + 0.2, 0.45); if (p) place(x, y + 240 * s + 40, p.s, 0, p.a, () => chip('cassia', 0, 0, { size: 38 }));
  p = pop(lt, tt + 1.0, 0.5, tr - 0.2); if (p) place(800, 860, p.s * 0.45, Math.sin(t * 0.7) * 0.2, p.a, () => IL.coumarin({}));
  // Dinamarca 2013
  ctx.save(); ctx.globalAlpha = 1 - fase2;
  p = pop(lt, tr - 0.1, 0.5); if (p) place(570, 1150 + bob(t, 6), p.s * 1.1, 0, p.a, () => IL.bun());
  p = pop(lt, tr + 0.2, 0.5); if (p) place(560, 760, p.s, sw(lt, tr + 0.2), p.a, () => IL.tag('2013', { w: 230, sl: 200 }));
  p = pop(lt, tr + 0.5, 0.45); if (p) place(570, 1390, p.s, 0, p.a, () => chip('Dinamarca', 0, 0, { size: 36 }));
  p = pop(lt, tl - 0.1, 0.5); if (p) { const v = kf(lt, [[0, 0.2], [tl, 0.78], [tl + 1.6, 0.42]], 0.9); place(900, 1180, p.s, 0, p.a, () => IL.meter(v, { h: 360, limit: 0.5 })); }
  p = pop(lt, tl + 0.2, 0.45); if (p) place(900, 950, p.s, 0, p.a, () => chip('límite UE', 0, 0, { size: 30 }));
  ctx.restore();
  // Ceilán (la de México)
  if (fase2 > 0) { p = pop(lt, tc - 0.1, 0.5); if (p) { place(470, 1180, p.s * 0.6, 0, p.a, () => IL.meter(0.82, { h: 380 }));
      place(720, 1160 + bob(t, 5, 1.3, 2), p.s * 0.8, 0, p.a, () => IL.cinnamon({ c: '#d08a52' })); }
    p = pop(lt, tc + 0.3, 0.45); if (p) place(720, 1400, p.s, 0, p.a, () => chip('Ceilán · México', 0, 0, { size: 36 }));
    p = pop(lt, tk - 0.2, 0.5); if (p) place(930, 1180, p.s * 0.6, 0, p.a, () => IL.meter(lerp(0.5, 0.06, eOut(at(lt, tk - 0.1, 0.7))), { h: 380 })); }
});

SCENES.piel = S('morado', 0.5, (lt, d, c, t) => {
  const tt = C(c, 't', 1.3), ta = C(c, 'alergia', 3.5), tc = C(c, 'caja', 6.4);
  const fin = at(lt, tc - 0.3, 0.4);
  ctx.save(); ctx.globalAlpha = 1 - fin;
  const [x, y, s] = kf(lt, [[0, [540, 1130, 1.25]], [ta - 0.2, [300, 1020, 0.85]]]);
  let p = pop(lt, 0.05, 0.5); if (p) place(x, y + bob(t), s * p.s, 0, p.a, () => IL.bottle({ label: 'EAU DE\nPARFUM' }));
  // gotitas finas que salen de la tapa
  const k = lt - tt; if (k > 0 && k < 2.2) { const r = rng(14); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 40; i++) { const a = -0.9 + (r() - 0.5) * 0.7, sp = 160 + r() * 260, dl = r() * 0.5; const kk = k - dl; if (kk <= 0 || kk > 1.4) continue;
      ctx.fillStyle = `rgba(255,230,190,${0.7 * (1 - kk / 1.4)})`; ctx.beginPath(); ctx.arc(x + 30 * s + Math.cos(a) * sp * kk, y - 230 * s + Math.sin(a) * sp * kk, 3 + r() * 3, 0, 7); ctx.fill(); } ctx.restore(); }
  p = pop(lt, ta - 0.1, 0.5); if (p) place(680, 1380, p.s * 0.85, 0, p.a, () => IL.rash());
  p = pop(lt, ta + 0.3, 0.45); if (p) place(680, 1540, p.s, 0, p.a, () => chip('alergia en algunas personas', 0, 0, { size: 30 }));
  ctx.restore();
  p = pop(lt, tc - 0.2, 0.55); if (p) { place(540, 1150, p.s * 1.25, 0, p.a, () => IL.box()); sparkles(t, 540, 1150, 260, 320, 12, 3); }
  p = pop(lt, tc + 0.1, 0.45); if (p) place(540, 1590, p.s, 0, p.a, () => chip('Europa: va en la caja', 0, 0, { size: 32 }));
});

SCENES.final = S('oro', 1, (lt, d, c, t) => {
  const tco = C(c, 'coumarin', 1.6), tm = C(c, 'coment', 3.2);
  const [by, bs] = kf(lt, [[0, [1150, 1.25]], [tm - 0.3, [1280, 1.05]]]);
  place(540, by, bs, 0, 1, () => IL.box({}, eOut(at(lt, tco - 0.1, 0.4))));
  const mk = kf(lt, [[0, [900, 1650]], [0.3, [720, 1400]], [tco - 0.4, [540 - 110 * bs, by + 112 * bs]]], 0.7);
  place(mk[0], mk[1], 0.75, 0, 1 - at(lt, tm - 0.2, 0.3), () => IL.magnifier());
  let p = pop(lt, tm - 0.1, 0.55); if (p) { place(540, 720 + bob(t, 8), p.s * 1.1, -0.1 + Math.sin(t * 0.8) * 0.06, p.a, () => IL.seed({ glow: 0.6 })); sparkles(t, 540, 720, 280, 130, 16, 11); }
  dustBurst(lt, tm, 540, 720, 26);
  p = pop(lt, tm + 0.5, 0.45); if (p) place(870, 900, p.s * 0.55, 0, p.a, () => IL.bubble());
});
