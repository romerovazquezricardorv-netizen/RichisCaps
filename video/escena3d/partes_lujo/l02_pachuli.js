// ================================================================== EL PACHULÍ Y LOS CHALES FALSOS (estilo lujo)
SCENES.gancho = S('cafe', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 2.3), tf = C(c, 'falsos', 4), to = C(c, 'original', 7), tl = C(c, 'oler', 8.6);
  const [x, y, s] = kf(lt, [[0, [540, 1150, 1.5]], [tf - 0.2, [540, 1010, 1.15]], [to - 0.2, [540, 1080, 1.35]]]);
  show(lt, 0.1, x, y + bob(t, 6), s, () => IL.shawl({}, t));
  show(lt, tt + 0.1, 830, 760, 1, () => IL.tag('$$$', { w: 230, sl: 200 }), { rot: sw(lt, tt + 0.1) });
  for (const [i, xx] of [[0, 230], [1, 850]]) { const p = pop(lt, tf + i * 0.3, 0.5, to - 0.3); if (p) { place(xx, 1420, p.s * 0.55, (i ? 0.12 : -0.12), p.a * 0.8, () => IL.shawl({ c: i ? '#6a2a4a' : '#8a3a2a', band: '#3a3a3a' }, t + i)); place(xx, 1560, p.s, 0, p.a, () => chip('¿falso?', 0, 0, { size: 32, c: '#ff9a8a' })); } }
  const p = pop(lt, tl - 0.1, 0.5); if (p) place(540, 760, p.s * 1.1, 0, p.a, () => IL.scent(t));
});

SCENES.barco = S('azul', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.1), tp = C(c, 'pachuli', 3.2);
  const k = at(lt, 0, d); place(lerp(380, 700, k), 1180 + bob(t, 10, 1.2), 0.95, Math.sin(t * 1.2) * 0.03, 1, () => IL.ship(t));
  show(lt, tt, 760, 680, 1, () => chip('India → Europa', 0, 0, { size: 40 }));
  const p = pop(lt, tp - 0.1, 0.5); if (p) { place(230, 860 + bob(t, 6), p.s * 0.55, -0.15, p.a, () => { IL.card(() => { ctx.scale(0.42, 0.42); IL.plant({}, t); }, null, { size: 300 }); }); place(230, 1080, p.s, 0, p.a, () => chip('pachulí', 0, 0, { size: 40 })); }
}, { place: 'mar', tr: 'push' });

SCENES.planta = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.4), tfr = C(c, 'frescas', 4.1), ts = C(c, 'secar', 5), tf = C(c, 'fermentar', 6);
  const [x, y, s] = kf(lt, [[0, [540, 1150, 1.4]], [tfr - 0.2, [260, 1200, 0.9]]]);
  show(lt, 0.05, x, y, s, () => IL.plant({}, t));
  show(lt, tt + 0.2, 800, 820, 0.85, () => IL.card(() => { ctx.translate(0, 30); ctx.scale(0.5, 0.5); IL.sprig('#9ad06a'); }, 'menta', { size: 200 }), { out: tfr - 0.2 });
  show(lt, tfr, 260, 1500, 1, () => chip('fresca: casi no huele', 0, 0, { size: 30 }));
  show(lt, ts - 0.1, 720, 900, 0.6, () => IL.sun(t));
  show(lt, ts + 0.1, 720, 1160, 0.85, () => IL.card(() => { ctx.translate(0, 0); ctx.rotate(0.4); ctx.scale(0.35, 0.35); IL.plant({ c: '#8a6a3a' }, 0); }, 'secar', { size: 220 }));
  show(lt, tf - 0.1, 720, 1500, 0.85, () => IL.card(() => { ctx.translate(0, 40); ctx.scale(0.45, 0.45); IL.jar('#7a5a3a'); }, 'fermentar', { size: 220 }));
}, { place: 'india', tr: 'iris' });

SCENES.piesse = S('cafe', 0.7, (lt, d, c, t) => {
  const tt = C(c, 't', 1.7), to = C(c, 'olor', 6.3);
  show(lt, 0.1, 540, 650, 1, () => text('1857', 0, 0, { size: 160, gold: true }));
  show(lt, tt - 0.2, 540, 1150, 1.25, () => IL.book('The Art of'), { out: to - 0.3 });
  const p = pop(lt, to - 0.2, 0.5); if (p) { place(540, 1220, p.s * 1.1, 0, p.a, () => IL.shawl({}, t)); place(540, 1000, p.s, 0, p.a, () => IL.scent(t)); place(840, 1450, p.s, 0, p.a, () => IL.check()); }
}, { tr: 'rise' });

SCENES.trampa = S('rojo', 0.3, (lt, d, c, t) => {
  const tt = C(c, 't', 1.9), tp = C(c, 'planta', 3.1), tc = C(c, 'chales', 4.7);
  show(lt, 0.1, 540, 700, 1, () => chip('Francia', 0, 0, { size: 44 }));
  const [px, py, ps] = kf(lt, [[0, [540, 1120, 0]], [tp - 0.2, [260, 1150, 0.75]]]);
  if (lt > tp - 0.2) place(px, py, ps, 0, 1, () => IL.plant({}, t));
  show(lt, tp + 0.4, 420, 1000, 1, () => { ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(60, 0); ctx.moveTo(40, -20); ctx.lineTo(60, 0); ctx.lineTo(40, 20); ctx.stroke(); });
  show(lt, 0.2, 740, 1150, 0.85, () => IL.shawl({ c: '#2a4a7a', band: '#7a1a2a' }, t));
  show(lt, tc - 0.1, 740, 930, 0.7, () => IL.scent(t));
  const p = pop(lt, tc + 0.6, 0.3); if (p) place(740, 1150, p.s * lerp(1.8, 1, eOut(at(lt, tc + 0.6, 0.25))), -0.2, p.a, () => IL.stamp('«DE LA INDIA»', { size: 44 }));
}, { place: 'taller', tr: 'sweep' });

SCENES.paisley = S('verde', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.6), tg = C(c, 'gota', 4.2), tc = C(c, 'cachemir', 7.8);
  show(lt, tt - 0.2, 540, 690, 1, () => chip('Paisley, Escocia', 0, 0, { size: 42 }));
  for (let i = 0; i < 3; i++) show(lt, tt + 0.3 + i * 0.25, 260 + i * 280, 1550, 0.5, () => IL.shawl({ c: ['#7a1a2a', '#2a4a7a', '#6a4a1a'][i] }, t + i), { out: tg - 0.2 });
  const p = pop(lt, tg - 0.1, 0.6); if (p) place(540, 1150 + bob(t, 8), p.s * 2.4, Math.sin(t * 0.6) * 0.08, p.a, () => IL.paisley());
  show(lt, tg + 1.0, 330, 1530, 1, () => chip('paisley', 0, 0, { size: 44 }));
  show(lt, tc - 0.1, 750, 1530, 1, () => chip('cachemir', 0, 0, { size: 44, c: '#fff1c2' }));
}, { place: 'escocia', tr: 'push' });

SCENES.hippies = S('morado', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.4), th = C(c, 'hippies', 3.9);
  show(lt, 0.05, 540, 680, 1, () => text('años 60', 0, 0, { size: 150, gold: true }));
  const k = eOut(at(lt, tt - 0.4, 1.2)); if (k > 0) place(lerp(-400, 540, k), 1250 + Math.abs(Math.sin(t * 6)) * -4, 1.15, 0, 1, () => IL.van(t));
  show(lt, th - 0.1, 820, 980, 0.9, () => IL.scent(t, '#ffb36a'));
  show(lt, th + 0.2, 540, 1560, 1, () => chip('pachulí', 0, 0, { size: 42 }));
}, { place: 'sesenta', tr: 'iris' });

SCENES.vino = S('cafe', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 2.4), tv = C(c, 'vino', 3.3), ts = C(c, 'suave', 5.5);
  show(lt, 0.1, 300, 1120, 1.1, () => IL.drop('#b8742a', 1.4));
  show(lt, 0.5, 300, 1340, 1, () => chip('aceite', 0, 0, { size: 36 }));
  show(lt, tt - 0.2, 540, 820, 0.9, () => IL.hourglass(t));
  show(lt, tv - 0.1, 790, 1180, 1, () => IL.wine());
  show(lt, ts - 0.1, 300, 1520, 1, () => chip('más suave', 0, 0, { size: 36, c: '#fff1c2' }));
}, { place: 'bodega', tr: 'rise' });

SCENES.hoy = S('verde', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.3), tp = C(c, 'perfumes', 3.2), tf = C(c, 'fondo', 5.5);
  show(lt, 0.1, 540, 690, 1, () => IL.tag('Indonesia', { w: 340, size: 50, sl: 200 }), { rot: sw(lt, 0.1) });
  show(lt, 0.2, 540, 1150, 1.1, () => IL.plant({}, t), { out: tp - 0.2 });
  for (let i = 0; i < 3; i++) show(lt, tp + i * 0.2, 250 + i * 290, 1170 + (i === 1 ? -40 : 0), 0.85, () => IL.bottle({ label: ['EAU DE\nPARFUM', 'PARFUM', 'EXTRAIT'][i], liq: ['#3a2010', '#4a1a2a', '#2a1a10'][i] }));
  show(lt, tf - 0.1, 540, 1560, 1, () => chip('fondo terroso y oscuro', 0, 0, { size: 36 }));
}, { tr: 'sweep' });

SCENES.final = S('oro', 1, (lt, d, c, t) => {
  const tt = C(c, 't', 2.1), tp = C(c, 'pachuli', 3.5), ta = C(c, 'anos', 6.7);
  show(lt, 0.1, 540, 1150, 1.2, () => IL.bottle({ label: 'TU\nPERFUME', lsize: 31 }), { out: ta - 0.3 });
  show(lt, tt - 0.6, 230, 1480, 0.9, () => IL.card(() => { ctx.scale(0.8, 0.8); IL.soil(); }, 'tierra mojada', { size: 220 }), { out: ta - 0.3 });
  show(lt, tt - 0.1, 850, 1480, 0.9, () => IL.card(() => { ctx.scale(0.75, 0.75); IL.chocolate(); }, 'chocolate', { size: 220 }), { out: ta - 0.3 });
  show(lt, tp - 0.1, 540, 760, 0.6, () => IL.card(() => { ctx.translate(0, 20); ctx.scale(0.4, 0.4); IL.plant({}, t); }, 'pachulí', { size: 300 }), { out: ta - 0.3 });
  const p = pop(lt, ta - 0.2, 0.6); if (p) { place(540, 1150 + bob(t, 8), p.s * 1.3, 0, p.a, () => IL.shawl({}, t)); place(540, 1480, p.s, 0, p.a, () => chip('antifalsificación del siglo XIX', 0, 0, { size: 36 })); sparkles(t, 540, 1150, 300, 220, 16, 4); }
}, { tr: 'iris' });
