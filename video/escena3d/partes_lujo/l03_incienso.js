// ================================================================== LAS LÁGRIMAS DEL DESIERTO: EL INCIENSO (estilo lujo)
SCENES.gancho = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 2.3), to = C(c, 'oro', 3.8), tm = C(c, 'oman', 5.5);
  const [x, y, s] = kf(lt, [[0, [540, 1080, 2.4]], [to - 0.2, [300, 1150, 1.4]]]);
  show(lt, 0.1, x, y + bob(t, 6), s, () => IL.tears(9, 3)); sparkles(t, x, y, 160 * s, 60 * s, 10, 2);
  show(lt, tt - 0.2, x, y - 210 * s, 1, () => chip('resina', 0, 0, { size: 40 }), { out: to - 0.2 });
  show(lt, to - 0.1, 545, 1150, 1, () => text('=', 0, 0, { size: 120, gold: true }));
  show(lt, to + 0.1, 780, 1200 + bob(t, 6), 1.5, () => IL.coins(6));
  show(lt, tm - 0.1, 540, 700, 1, () => IL.tag('Omán', { w: 260, size: 56, sl: 200 }), { rot: sw(lt, tm - 0.1) });
}, { place: 'desierto' });

SCENES.arbol = S('oro', 0, (lt, d, c, t) => {
  const tb = C(c, 'boswellia', 1.8), tp = C(c, 'piedras', 3.3);
  show(lt, 0.1, 540, 1150, 1.6, () => IL.boswellia(t));
  show(lt, tb - 0.1, 540, 700, 1, () => chip('Boswellia', 0, 0, { size: 46 }));
  const r = rng(3); for (let i = 0; i < 6; i++) { const x = 220 + r() * 640, y = 1600 + r() * 80; show(lt, tp - 0.1 + i * 0.08, x, y, 0.6 + r() * 0.5, () => { ctx.fillStyle = vgrad(-30, 30, [[0, '#9a8a7a'], [1, '#4a3a2e']]); ctx.beginPath(); ctx.ellipse(0, 0, 60, 34, 0, 0, 7); ctx.fill(); }); }
  show(lt, tp + 0.6, 540, 1790, 1, () => chip('Omán · Yemen · Somalia', 0, 0, { size: 32 }));
}, { place: 'montana', tr: 'rise' });

SCENES.corte = S('oro', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.1), ts = C(c, 'savia', 3.3), tg = C(c, 'gotas', 4.5), tl = C(c, 'lagrimas', 6.5);
  // tronco de cerca
  show(lt, 0.05, 540, 1150, 1, () => { ctx.fillStyle = vgrad(-500, 500, [[0, '#c9b69a'], [1, '#7a6448']]); ctx.beginPath(); ctx.roundRect(-170, -560, 340, 1120, 60); ctx.fill();
    ctx.strokeStyle = 'rgba(90,70,50,0.45)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-160, -480 + i * 120); ctx.bezierCurveTo(-60, -500 + i * 120, 40, -440 + i * 120, 160, -470 + i * 120); ctx.stroke(); } });
  const kk = eOut(at(lt, tt - 0.2, 0.7)); if (kk > 0) { place(lerp(1000, 640, kk), lerp(800, 1040, kk), 1, -0.3, kk < 1 || lt < ts ? 1 : 1 - at(lt, ts, 0.3), () => IL.knife()); }
  if (lt > tt + 0.3) { ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(470, 1060); ctx.lineTo(470 + 140 * clamp((lt - tt - 0.3) / 0.3), 1080); ctx.stroke(); ctx.restore(); }
  const sv = at(lt, ts - 0.2, 1.2); if (sv > 0) { ctx.save(); ctx.fillStyle = 'rgba(250,248,235,0.95)'; ctx.beginPath(); ctx.moveTo(480, 1072); ctx.lineTo(600, 1085); ctx.quadraticCurveTo(590, 1085 + 160 * sv, 545, 1100 + 200 * sv); ctx.quadraticCurveTo(500, 1085 + 160 * sv, 480, 1072); ctx.fill(); ctx.restore(); }
  show(lt, ts + 0.2, 830, 1260, 1, () => chip('savia blanca', 0, 0, { size: 34 }));
  const gk = at(lt, tg - 0.1, 0.6); if (gk > 0) place(545, 1320 + bob(t, 4), lerp(0.5, 1.2, eOut(gk)), 0, 1, () => IL.tears(5, 6, '#f8ecc4'));
  show(lt, tl - 0.1, 540, 1580, 1, () => chip('«lágrimas»', 0, 0, { size: 44, c: '#fff1c2' }));
}, { tr: 'iris' });

SCENES.cosecha = S('oro', 1, (lt, d, c, t) => {
  const tt = C(c, 't', 1.05), tm = C(c, 'mano', 2.3), tc = C(c, 'claras', 3.8), tb = C(c, 'blanco', 7.1);
  show(lt, 0.1, 540, 700, 1, () => IL.calendar('', '3 SEM.'), { out: tm });
  show(lt, tm - 0.1, 540, 1150, 1.3, () => IL.basket(), { out: tc - 0.2 });
  const p = pop(lt, tc - 0.1, 0.5); if (p) { const g = ['#fbf3d6', '#f0d896', '#d8a85a', '#a8743a']; g.forEach((cc, i) => { place(210 + i * 220, 1120 + bob(t, 5, 1.3, i), p.s * 0.75, 0, p.a, () => IL.tears(4, 10 + i, cc)); });
    place(540, 1350, p.s, 0, p.a, () => { ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-380, 0); ctx.lineTo(380, 0); ctx.lineTo(350, -16); ctx.moveTo(380, 0); ctx.lineTo(350, 16); ctx.stroke(); });
    place(210, 1430, p.s, 0, p.a, () => chip('$$$$', 0, 0, { size: 34 })); place(870, 1430, p.s, 0, p.a, () => chip('$', 0, 0, { size: 34 })); }
  show(lt, tb - 0.2, 540, 1640, 1, () => chip('«oro blanco»', 0, 0, { size: 48, c: '#fff1c2' }));
}, { tr: 'sweep' });

SCENES.ruta = S('oro', 0, (lt, d, c, t) => {
  const tr = C(c, 'ruta', 2), tm = C(c, 'mar', 4.5);
  show(lt, 0.1, 540, 1330, 1.1, () => { ctx.fillStyle = '#b88a5a'; IL.camel(t); });
  show(lt, tr - 0.1, 540, 690, 1, () => chip('Ruta del Incienso', 0, 0, { size: 46 }));
  const k = eOut(at(lt, tr, 2.2)); if (k > 0) { ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(900, 1640); ctx.bezierCurveTo(700, 1500, 400, 1700, 180, 1560); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.restore(); }
  show(lt, tr + 0.2, 900, 1640, 1, () => chip('Omán', 0, 0, { size: 30 }));
  show(lt, tm - 0.1, 180, 1560, 1, () => chip('Mediterráneo', 0, 0, { size: 30 }));
}, { place: 'caravana', tr: 'push' });

SCENES.unesco = S('azul', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.6), tu = C(c, 'unesco', 3.1);
  const items = [[0.1, 230, 1450, () => IL.boswellia(t), 'árboles', 0.45], [0.5, 540, 1500, () => { ctx.fillStyle = '#2a5a2a'; for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-60 + i * 30, 40); ctx.rotate(-0.2 + i * 0.1); ctx.fillRect(-4, -120, 8, 120); ctx.beginPath(); ctx.ellipse(0, -120, 50, 14, i, 0, 7); ctx.fill(); ctx.restore(); } }, 'oasis', 0.9], [0.9, 850, 1450, () => { ctx.scale(0.3, 0.3); IL.ship(t); }, 'puertos', 1]];
  for (const [a, x, y, f, lab, sc] of items) { show(lt, tt + a - 0.8, x, y, 0.95, () => IL.card(() => { ctx.translate(0, 30); ctx.scale(sc, sc); f(); }, lab, { size: 240 })); }
  show(lt, tu - 0.1, 540, 1000, 1, () => { IL.medal(150); ctx.fillStyle = '#5a3a14'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('UNESCO', 0, -10); ctx.font = '700 28px Inter'; ctx.fillText('Patrimonio', 0, 36); });
}, { place: 'puerto', tr: 'rise' });

SCENES.magos = S('oro', 0, (lt, d, c, t) => {
  const tm = C(c, 'magos', 2.7), tmi = C(c, 'mirra', 4.3), tt2 = C(c, 'templos', 7.3);
  const fin = at(lt, tt2 - 0.5, 0.4);
  ctx.save(); ctx.globalAlpha = 1 - fin;
  show(lt, tm - 0.4, 230, 1250, 0.95, () => IL.chest());
  show(lt, tm, 540, 1230, 1, () => IL.jar('#e8d8b0'));
  show(lt, tmi - 0.1, 850, 1250, 1, () => IL.jar('#8a4a2a', '#c9963c'));
  show(lt, tm - 0.2, 230, 1430, 1, () => chip('oro', 0, 0, { size: 34 })); show(lt, tm + 0.2, 540, 1430, 1, () => chip('incienso', 0, 0, { size: 34 })); show(lt, tmi, 850, 1430, 1, () => chip('mirra', 0, 0, { size: 34 }));
  ctx.restore();
  show(lt, tt2 - 0.3, 540, 1300, 1.2, () => IL.censer(t));
}, { place: 'templo', tr: 'iris' });

SCENES.perfume = S('noche', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 1.9), tl = C(c, 'limon', 3.2), ti = C(c, 'iglesia', 4.5), tm = C(c, 'maderas', 7.4);
  show(lt, 0.1, 540, 1080, 1.2, () => IL.bottle({ label: 'OLÍBANO', lsize: 32, liq: '#6a4a1a' }));
  show(lt, tt, 540, 760, 0.9, () => IL.scent(t));
  show(lt, tl - 0.1, 220, 1480, 0.8, () => IL.card(() => { ctx.scale(0.8, 0.8); IL.lemon(); }, 'limón', { size: 220 }));
  show(lt, tl + 0.3, 540, 1530, 0.8, () => IL.card(() => { ctx.scale(0.7, 0.7); IL.pine(); }, 'pino', { size: 220 }));
  show(lt, ti - 0.1, 860, 1480, 0.8, () => IL.card(() => { ctx.translate(0, 60); ctx.scale(0.45, 0.45); IL.censer(t); }, 'iglesia', { size: 220 }));
  show(lt, tm - 0.1, 540, 1760, 1, () => chip('+ maderas y especias', 0, 0, { size: 34 }));
}, { tr: 'sweep' });

SCENES.riesgo = S('rojo', 0.2, (lt, d, c, t) => {
  const tt = C(c, 't', 1.4), td = C(c, 'demas', 2.7), tc = C(c, 'cuidado', 6);
  show(lt, 0.1, 540, 1200, 1.4, () => IL.boswellia(t));
  for (let i = 0; i < 6; i++) { const p = pop(lt, td + i * 0.12, 0.25, tc - 0.2); if (p) place(470 + (i % 3) * 60, 1050 + Math.floor(i / 3) * 140, p.s, 0.3, p.a, () => { ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(30, 6); ctx.stroke(); }); }
  show(lt, tt - 0.1, 830, 760, 0.7, () => IL.warn(), { out: tc - 0.2 });
  show(lt, tc - 0.1, 830, 760, 1, () => IL.check());
  show(lt, tc + 0.2, 540, 1640, 1, () => chip('cosecha con cuidado', 0, 0, { size: 38, c: '#bff0c0' }));
}, { tr: 'push' });

SCENES.final = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.3), tl = C(c, 'lagrima', 3.5), tc = C(c, 'camello', 4.9);
  show(lt, 0.1, 540, 1250, 1.1, () => IL.censer(t));
  show(lt, tl - 0.1, 540, 820, 1.4, () => IL.drop('#f3dc9a', 1));
  sparkles(t, 540, 820, 200, 160, 12, 3);
}, { place: 'caravana', tr: 'iris' });
