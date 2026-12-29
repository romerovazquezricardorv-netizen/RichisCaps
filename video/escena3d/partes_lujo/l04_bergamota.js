// ================================================================== LA BERGAMOTA: EL CÍTRICO QUE ABRE TUS PERFUMES (estilo lujo)
const pear = () => { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-120, 120, [[0, '#d8d05a'], [1, '#8a9a2a']]); ctx.beginPath(); ctx.moveTo(0, -120); ctx.bezierCurveTo(50, -120, 40, -40, 80, 10); ctx.bezierCurveTo(120, 70, 80, 130, 0, 130); ctx.bezierCurveTo(-80, 130, -120, 70, -80, 10); ctx.bezierCurveTo(-40, -40, -50, -120, 0, -120); ctx.fill(); noShadow(); ctx.fillStyle = '#4a3a1a'; ctx.fillRect(-4, -150, 8, 34); };
const crown = () => { ctx.fillStyle = goldGrad(-80, -60, 80, 40); ctx.beginPath(); ctx.moveTo(-80, 40); ctx.lineTo(-80, -30); ctx.lineTo(-40, 10); ctx.lineTo(0, -60); ctx.lineTo(40, 10); ctx.lineTo(80, -30); ctx.lineTo(80, 40); ctx.closePath(); ctx.fill(); };

SCENES.gancho = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 2.5), tc = C(c, 'costa', 5.2);
  for (let i = 0; i < 3; i++) show(lt, 0.1 + i * 0.25, 300 + i * 240, 1360 - (i === 1 ? 50 : 0), 0.8, () => IL.bottle({ label: ['EAU DE\nPARFUM', 'PARFUM', 'COLOGNE'][i], liq: ['#3a2010', '#5a2a1a', '#2a3a1a'][i] }));
  const p = pop(lt, tt - 0.1, 0.55); if (p) { place(540, 860 + bob(t, 6), p.s * 1.1, 0, p.a, () => IL.bergamot()); sparkles(t, 540, 860, 180, 140, 10, 5); }
  show(lt, tc - 0.1, 540, 1640, 1, () => chip('sur de Italia', 0, 0, { size: 42 }));
}, { place: 'costa' });

SCENES.fruta = S('verde', 0.8, (lt, d, c, t) => {
  const tn = C(c, 'naranja', 2.1), ta = C(c, 'amarga', 3.75);
  show(lt, 0.05, 540, 1100, 1.9, () => IL.bergamot());
  show(lt, 0.5, 540, 700, 1, () => chip('bergamota', 0, 0, { size: 50 }));
  show(lt, tn - 0.1, 230, 1520, 1, () => chip('¿naranja verde?', 0, 0, { size: 34 }));
  show(lt, ta - 0.1, 830, 1520, 1, () => chip('agria y amarga', 0, 0, { size: 34, c: '#ff9a8a' }));
  show(lt, ta + 0.3, 800, 820, 0.55, () => IL.cross());
}, { tr: 'iris' });

SCENES.calabria = S('azul', 0.4, (lt, d, c, t) => {
  const tt = C(c, 't', 1.3), tr = C(c, 'reggio', 2.9), tb = C(c, 'bota', 4.8);
  show(lt, 0.1, 540, 700, 1, () => text('80 %', 0, 0, { size: 170, gold: true }));
  show(lt, tt - 0.2, 520, 1260, 1.5, () => IL.boot());
  const p = pop(lt, tr - 0.1, 0.4); if (p) { place(520 + 175 * 1.5, 1260 + 190 * 1.5 - 40, p.s, 0, p.a, () => { glow('rgba(255,200,80,0.9)', 30); ctx.fillStyle = GOLD[0]; ctx.beginPath(); ctx.arc(0, 0, 18 + Math.sin(t * 5) * 3, 0, 7); ctx.fill(); noShadow(); });
    place(760, 1640, p.s, 0, p.a, () => chip('Reggio Calabria', 0, 0, { size: 38 })); }
  show(lt, tb - 0.1, 260, 960, 1, () => chip('la punta de la bota', 0, 0, { size: 32 }));
}, { tr: 'push' });

SCENES.clima = S('oro', 0, (lt, d, c, t) => {
  const tm = C(c, 'mar', 0.6), tt = C(c, 't', 1.1), ts = C(c, 'suave', 1.9), tmi = C(c, 'micro', 4.7), to = C(c, 'otros', 7.9);
  const f1 = at(lt, tmi - 0.4, 0.4);
  ctx.save(); ctx.globalAlpha = 1 - f1;
  show(lt, tm - 0.2, 230, 1500, 0.95, () => IL.card(() => { ctx.scale(0.8, 0.8); IL.wave(); }, 'mar', { size: 220 }));
  show(lt, tt - 0.1, 540, 1540, 0.95, () => IL.card(() => { ctx.scale(0.6, 0.6); IL.sun(t); }, 'sol', { size: 220 }));
  show(lt, ts - 0.1, 850, 1500, 0.95, () => IL.card(() => { ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.roundRect(-14, -70, 28, 120, 14); ctx.fill(); ctx.fillStyle = '#f2a23a'; ctx.beginPath(); ctx.arc(0, 60, 26, 0, 7); ctx.fill(); ctx.fillRect(-6, -10, 12, 70); }, 'clima suave', { size: 220 }));
  ctx.restore();
  show(lt, tmi - 0.1, 540, 1420, 1, () => { IL.medal(170); ctx.fillStyle = '#5a3a14'; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('micro', 0, -22); ctx.fillText('clima', 0, 26); }, { out: to - 0.3 });
  const p = pop(lt, to - 0.1, 0.5); if (p) { ['Costa de Marfil', 'Argentina', 'Brasil'].forEach((s, i) => place(230 + i * 310, 1600, p.s, 0, p.a, () => chip(s, 0, 0, { size: 28 })));
    place(540, 1360, p.s * 0.9, 0, p.a, () => { crown(); ctx.translate(0, 140); chip('Calabria', 0, 0, { size: 40 }); }); }
}, { place: 'costa', tr: 'rise' });

SCENES.cascara = S('verde', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.2), tc = C(c, 'cascara', 2.3), tb = C(c, 'bolsas', 3.65), tr = C(c, 'raspar', 5.1);
  show(lt, 0.05, 540, 1150, 1.7, () => IL.bergHalf(t, at(lt, tr, 1)));
  show(lt, tt - 0.1, 230, 760, 1, () => chip('jugo: no', 0, 0, { size: 34, c: '#ff9a8a' }));
  show(lt, tc - 0.1, 850, 760, 1, () => chip('cáscara: sí', 0, 0, { size: 34, c: '#bff0c0' }));
  const mk = eOut(at(lt, tb - 0.3, 0.6)); if (mk > 0 && lt < tr) place(lerp(1100, 760, mk), lerp(1700, 1020, mk), 0.8, 0, 1, () => IL.magnifier());
  show(lt, tb + 0.2, 540, 1620, 1, () => chip('bolsitas de aceite', 0, 0, { size: 38 }));
}, { place: 'cocina', tr: 'sweep' });

SCENES.te = S('noche', 0.5, (lt, d, c, t) => {
  const tt = C(c, 't', 1), tp = C(c, 'probaste', 2), ta = C(c, 'aceite', 4.1);
  show(lt, 0.05, 540, 1250, 1.5, () => IL.teacup(t));
  show(lt, tt, 540, 720, 1, () => chip('té Earl Grey', 0, 0, { size: 46 }));
  show(lt, tp, 230, 950, 0.7, () => IL.bergamot());
  const k = at(lt, ta - 0.2, 0.7); if (k > 0 && k < 1) place(540, lerp(800, 1150, eIn(k)), 0.5, 0, 1, () => IL.drop('#e8d04a'));
  dustBurst(lt, ta + 0.5, 540, 1150, 16, '#f2e07a');
  show(lt, ta + 0.4, 540, 1620, 1, () => chip('té negro + aceite de bergamota', 0, 0, { size: 32 }));
}, { tr: 'iris' });

SCENES.nombre = S('morado', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 1), tb = C(c, 'bergamo', 2.9), tp = C(c, 'pera', 5.8);
  show(lt, tt - 0.2, 540, 700, 1, () => chip('¿de dónde viene el nombre?', 0, 0, { size: 36 }));
  show(lt, tb - 0.1, 280, 1180, 1, () => IL.card(() => { ctx.fillStyle = '#e8d8b8'; for (let i = 0; i < 5; i++) { const h = 60 + (i % 3) * 40; ctx.fillRect(-110 + i * 46, 70 - h, 38, h); } ctx.beginPath(); ctx.moveTo(-20, -80); ctx.lineTo(0, -130); ctx.lineTo(20, -80); ctx.fill(); ctx.fillRect(-12, -80, 24, 150); }, 'Bérgamo (Italia)', { size: 300 }));
  show(lt, tp - 0.6, 800, 1180, 1, () => IL.card(() => { ctx.translate(0, 30); ctx.scale(0.75, 0.75); pear(); ctx.translate(0, -175); ctx.scale(0.6, 0.6); crown(); }, '«pera del señor»', { size: 300 }));
  show(lt, tp - 0.4, 540, 1180, 1, () => text('o', 0, 0, { size: 70, c: '#fff1c2' }));
}, { tr: 'push' });

SCENES.cosecha = S('oro', 0, (lt, d, c, t) => {
  const tm = C(c, 'meses', 2.7), tl = C(c, 'llena', 4.8);
  show(lt, 0.1, 540, 690, 1, () => chip('invierno', 0, 0, { size: 44 }));
  show(lt, tm - 0.1, 540, 930, 1.1, () => IL.calendar('NOV', 'MAR'));
  const p = pop(lt, tl - 0.1, 0.5); if (p) { place(540, 1540, p.s * 1.1, 0, p.a, () => { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-40, 120, [[0, '#c89a5a'], [1, '#7a5a2a']]); ctx.beginPath(); ctx.moveTo(-170, -30); ctx.lineTo(170, -30); ctx.lineTo(130, 120); ctx.lineTo(-130, 120); ctx.closePath(); ctx.fill(); noShadow();
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-120 + i * 60, -40 - (i % 2) * 30); ctx.scale(0.34, 0.34); IL.bergamot({ leaf: false }); ctx.restore(); } }); }
}, { place: 'huerto', tr: 'rise' });

SCENES.cocina = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.65), tm = C(c, 'mermelada', 2.5), tl = C(c, 'licor', 3.8);
  show(lt, 0.1, 540, 760, 0.8, () => IL.bergamot());
  show(lt, tm - 0.1, 230, 1330, 1, () => IL.jamjar());
  show(lt, tm + 0.3, 540, 1360, 1, () => IL.card(() => { ctx.fillStyle = '#e8c87a'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-50 + i * 50, 10 - (i % 2) * 20, 34, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-50 + i * 50, -6 - (i % 2) * 20, 10, 0, 7); ctx.fill(); } }, 'dulces', { size: 220 }));
  show(lt, tl - 0.1, 850, 1310, 1, () => IL.liqueur());
}, { place: 'cocina', tr: 'sweep' });

SCENES.perfume = S('oro', 1, (lt, d, c, t) => {
  const tt = C(c, 't', 1.9), tf = C(c, 'fresco', 3.1), tfl = C(c, 'flor', 4.4);
  show(lt, 0.05, 540, 1150, 1.3, () => IL.bottle({ label: 'EAU DE\nPARFUM' }));
  const k = lt - tt; if (k > 0) { place(540, 760, 1, 0, clamp(k * 3), () => IL.scent(t, '#f2f08a')); sparkles(t, 540, 800, 260, 160, 16, 7, '#f2f08a'); }
  show(lt, tf + 0.3, 230, 1500, 0.8, () => IL.card(() => { ctx.scale(0.8, 0.8); IL.lemon(); }, 'limón', { size: 220 }));
  show(lt, tfl - 0.1, 850, 1500, 0.8, () => IL.card(() => { ctx.scale(1.1, 1.1); IL.flower('#f6efe0'); }, 'flor', { size: 220 }));
}, { tr: 'iris' });

SCENES.final = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 2.3), tc = C(c, 'costa', 4), tn = C(c, 'naranja', 5.2);
  show(lt, 0.1, 560, 1400, 1.1, () => IL.bottle({ label: 'EAU DE\nPARFUM' }));
  show(lt, tc - 0.1, 540, 1700, 1, () => chip('Calabria, Italia', 0, 0, { size: 40 }));
  show(lt, tt, 560, 1030, 0.9, () => IL.scent(t, '#ffe7a8'));
  show(lt, tn - 0.2, 850, 1480, 0.7, () => IL.bergamot());
}, { place: 'costa', tr: 'rise' });
