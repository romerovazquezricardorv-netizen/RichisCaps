// ================================================================== EL AGUA DE FLORIDA: DE NUEVA YORK A LOS MERCADOS (estilo lujo)
SCENES.gancho = S('cafe', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.15), tv = C(c, 'vende', 2.9), tm = C(c, 'mercado', 4.9);
  show(lt, 0.1, 540, 1170 + bob(t, 6), 1.5, () => IL.tall());
  show(lt, tt - 0.1, 830, 760, 1, () => IL.tag('1808', { w: 230, sl: 200 }), { rot: sw(lt, tt - 0.1) });
  show(lt, tv - 0.1, 230, 760, 1, () => IL.tag('hoy', { w: 200, sl: 200 }), { rot: sw(lt, tv - 0.1, -0.12) });
  show(lt, tm - 0.1, 540, 1700, 1, () => chip('en el mercado', 0, 0, { size: 40 }));
}, { place: 'mercado' });

SCENES.nueva = S('azul', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 0.7), tn = C(c, 'ny', 3.5), tb = C(c, 'barata', 6);
  show(lt, 0.1, 540, 1250, 1.2, () => IL.tall());
  show(lt, tn - 0.1, 540, 700, 1, () => chip('Nueva York · 1808', 0, 0, { size: 44 }));
  show(lt, tb - 0.1, 830, 1450, 0.9, () => IL.coins(4));
  show(lt, tb + 0.1, 830, 1580, 1, () => chip('accesible', 0, 0, { size: 34 }));
}, { place: 'calle', tr: 'iris' });

SCENES.europa = S('morado', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 2.8), ta = C(c, 'americana', 5), tb = C(c, 'botella', 6.9);
  show(lt, 0.2, 300, 1180, 1, () => IL.flacon({ label: 'EUROPA' }));
  show(lt, tt - 0.1, 300, 1450, 1, () => chip('lujo', 0, 0, { size: 38 }));
  show(lt, tt + 0.2, 300, 860, 0.8, () => crownE());
  show(lt, ta - 0.1, 780, 1170, 1, () => IL.tall({ label: 'AGUA DE\nFLORIDA' }));
  show(lt, ta + 0.3, 780, 1530, 1, () => chip('versión americana', 0, 0, { size: 34 }));
  const p = pop(lt, tb - 0.1, 0.4); if (p) place(960, 1170, p.s, 0, p.a, () => { ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, 300); ctx.moveTo(-14, -280); ctx.lineTo(0, -300); ctx.lineTo(14, -280); ctx.moveTo(-14, 280); ctx.lineTo(0, 300); ctx.lineTo(14, 280); ctx.stroke(); });
}, { tr: 'push' });
function crownE() { ctx.fillStyle = goldGrad(-80, -60, 80, 40); ctx.beginPath(); ctx.moveTo(-80, 40); ctx.lineTo(-80, -30); ctx.lineTo(-40, 10); ctx.lineTo(0, -60); ctx.lineTo(40, 10); ctx.lineTo(80, -30); ctx.lineTo(80, 40); ctx.closePath(); ctx.fill(); }

SCENES.nombre = S('verde', 0.8, (lt, d, c, t) => {
  const tf = C(c, 'flores', 2.2), tr = C(c, 'fresca', 2.6);
  show(lt, 0.1, 540, 1150, 1.2, () => IL.tall());
  show(lt, tf - 0.1, 240, 1250, 1, () => IL.bouquet(t));
  show(lt, tr - 0.1, 840, 1150, 1, () => IL.scent(t, '#bff0e0'));
  show(lt, tf, 240, 1520, 1, () => chip('flores', 0, 0, { size: 36 })); show(lt, tr, 840, 1520, 1, () => chip('frescura', 0, 0, { size: 36 }));
}, { tr: 'rise' });

SCENES.olor = S('morado', 0.6, (lt, d, c, t) => {
  const tl = C(c, 'lavanda', 1.2), tc = C(c, 'clavo', 1.7);
  show(lt, 0.0, 540, 820, 0.9, () => IL.tall());
  show(lt, 0.25, 230, 1430, 1, () => IL.card(() => { ctx.scale(0.8, 0.8); IL.lemon(); }, 'cítricos', { size: 230 }));
  show(lt, tl - 0.1, 540, 1480, 1, () => IL.card(() => { ctx.translate(0, 30); IL.sprig(); }, 'lavanda', { size: 230 }));
  show(lt, tc - 0.1, 850, 1430, 1, () => IL.card(() => { ctx.translate(0, -30); IL.clove(); }, 'clavo', { size: 230 }));
}, { tr: 'sweep' });

SCENES.remedio = S('cafe', 0.5, (lt, d, c, t) => {
  const tt = C(c, 't', 1.9), tr = C(c, 'remedio', 3.8);
  show(lt, 0.1, 540, 690, 1, () => text('siglo XIX', 0, 0, { size: 110, gold: true }));
  show(lt, tt - 0.2, 300, 1220, 1, () => IL.tall());
  show(lt, tt, 300, 1580, 1, () => chip('perfume', 0, 0, { size: 36 }));
  show(lt, tr - 0.1, 780, 1290, 1.1, () => IL.mortar());
  show(lt, tr + 0.1, 780, 1580, 1, () => chip('remedio casero', 0, 0, { size: 36 }));
}, { place: 'taller', tr: 'iris' });

SCENES.excavacion = S('cafe', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 2.3), tf = C(c, 'frascos', 3.5);
  show(lt, 0.2, 860, 820, 1.2, () => IL.shovel());
  show(lt, tt - 0.3, 220, 860, 1.1, () => IL.brush());
  const r = rng(5); for (let i = 0; i < 3; i++) { const x = 260 + i * 270, y = 1250 + (i % 2) * 220, rot = (r() - 0.5) * 1.6; const p = pop(lt, tf - 0.1 + i * 0.2, 0.5); if (p) { place(x, y, p.s * 0.55, rot, p.a, () => IL.tall({ label: '' })); } }
  show(lt, tf + 0.5, 540, 1720, 1, () => chip('frascos de hace más de 100 años', 0, 0, { size: 32 }));
}, { place: 'excavacion', tr: 'rise' });

SCENES.barco = S('azul', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.5), tl = C(c, 'latam', 4.9), tq = C(c, 'quedo', 6.4);
  const k = at(lt, 0, d); place(lerp(320, 640, k), 1180 + bob(t, 10, 1.2), 0.9, Math.sin(t * 1.2) * 0.03, 1, () => IL.ship(t));
  ['Caribe', 'Centroamérica', 'Sudamérica'].forEach((s, i) => show(lt, tl - 0.6 + i * 0.3, 230 + i * 310, 1560 + (i % 2) * 70, 1, () => chip(s, 0, 0, { size: 32 })));
  show(lt, tt, 200, 800, 0.75, () => IL.tall());
}, { place: 'mar', tr: 'push' });

SCENES.limpias = S('cafe', 0, (lt, d, c, t) => {
  const tl = C(c, 'limpias', 3.1), tr = C(c, 'rituales', 4.1), tp = C(c, 'peru', 10.4);
  show(lt, 0.1, 540, 1150, 1.2, () => IL.tall());
  show(lt, tl - 0.1, 230, 1250, 1, () => IL.herbs(t));
  show(lt, tr - 0.1, 850, 1250, 0.9, () => IL.candle(t));
  show(lt, tl + 0.1, 230, 1450, 1, () => chip('limpias', 0, 0, { size: 36 })); show(lt, tr + 0.1, 850, 1450, 1, () => chip('rituales', 0, 0, { size: 36 }));
  show(lt, 6.6, 540, 1580, 1, () => chip('y como colonia', 0, 0, { size: 34 }));
  show(lt, tp - 0.1, 540, 720, 1, () => IL.tag('Perú', { w: 230, sl: 200 }), { rot: sw(lt, tp - 0.1) });
}, { place: 'mercado', tr: 'iris' });

SCENES.hoy = S('oro', 1, (lt, d, c, t) => {
  const tt = C(c, 't', 1.2), tb = C(c, 'barata', 2.6), te = C(c, 'encontrar', 3.6), tbo = C(c, 'botella', 5.3);
  show(lt, 0.1, 540, 690, 1, () => text('+200 años', 0, 0, { size: 120, gold: true }));
  show(lt, 0.3, 540, 1200, 1.3, () => IL.tall());
  show(lt, tb - 0.1, 230, 1330, 0.9, () => IL.coins(3)); show(lt, tb, 230, 1450, 1, () => chip('barata', 0, 0, { size: 34 }));
  show(lt, te - 0.1, 850, 1330, 0.7, () => IL.check()); show(lt, te, 850, 1450, 1, () => chip('fácil de encontrar', 0, 0, { size: 30 }));
  show(lt, tbo - 0.1, 540, 1650, 1, () => chip('la misma botella alta', 0, 0, { size: 36 }));
}, { tr: 'sweep' });

SCENES.final = S('cafe', 0, (lt, d, c, t) => {
  const tm = C(c, 'mercados', 3.1), tu = C(c, 'usado', 5.2);
  const [x, s] = kf(lt, [[0, [540, 1.3]], [tm - 0.3, [400, 1.1]]]);
  show(lt, 0.1, x, 1180 + bob(t, 6), s, () => IL.tall());
  show(lt, 0.2, 540, 700, 1, () => chip('Nueva York → Latinoamérica', 0, 0, { size: 38 }));
  show(lt, tm - 0.1, 760, 1260, 0.8, () => IL.candle(t, '#e8c060', 2));
  const p = pop(lt, tu - 0.1, 0.5); if (p) place(800, 950, p.s * 0.7, 0, p.a, () => IL.bubble());
}, { place: 'mercado', tr: 'rise' });
