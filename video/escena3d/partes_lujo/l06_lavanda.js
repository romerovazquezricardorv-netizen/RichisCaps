// ================================================================== LAVANDA Y LAVANDÍN: LA FLOR DE LAVAR (estilo lujo)
const camera = () => { shadow(30, 14, 0.5); ctx.fillStyle = '#2a2a30'; ctx.beginPath(); ctx.roundRect(-150, -90, 300, 190, 26); ctx.fill(); ctx.beginPath(); ctx.roundRect(-60, -125, 120, 50, 12); ctx.fill(); noShadow();
  ctx.fillStyle = goldGrad(-80, -80, 80, 80); ctx.beginPath(); ctx.arc(0, 5, 74, 0, 7); ctx.fill(); ctx.fillStyle = '#101018'; ctx.beginPath(); ctx.arc(0, 5, 56, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,140,255,0.5)'; ctx.beginPath(); ctx.arc(-16, -10, 16, 0, 7); ctx.fill(); ctx.fillStyle = '#f2c94c'; ctx.fillRect(90, -70, 34, 20); };

SCENES.gancho = S('morado', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.6), tr = C(c, 'teoria', 4);
  show(lt, 0.05, 540, 1150, 1.5, () => IL.bush(t));
  show(lt, tt - 0.1, 540, 1580, 1.1, () => IL.tub(t));
  show(lt, tt + 0.1, 540, 640, 1, () => text('lavar', 0, 0, { size: 140, gold: true }));
  show(lt, tr - 0.1, 830, 840, 1, () => chip('teoría más aceptada', 0, 0, { size: 30 }));
});

SCENES.lavare = S('azul', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1), tb = C(c, 'bano', 5), tr = C(c, 'ropa', 5.9);
  show(lt, tt - 0.2, 540, 700, 1, () => text('lavare', 0, 0, { size: 140, gold: true }));
  show(lt, tt + 0.6, 540, 830, 1, () => chip('latín: lavar', 0, 0, { size: 36 }));
  show(lt, tb - 0.1, 300, 1500, 1, () => IL.tub(t));
  show(lt, tr - 0.1, 800, 1450, 0.85, () => IL.shirt());
  show(lt, tr + 0.2, 800, 1250, 0.7, () => IL.sprig());
}, { place: 'banos', tr: 'iris' });

SCENES.provenza = S('morado', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.5), ts = C(c, 'surcos', 4.7);
  show(lt, tt - 0.1, 540, 700, 1, () => IL.tag('Provenza', { w: 320, size: 52, sl: 200 }), { rot: sw(lt, tt - 0.1) });
  show(lt, tt + 0.5, 540, 860, 1, () => chip('sur de Francia', 0, 0, { size: 34 }));
  show(lt, ts - 0.1, 540, 1750, 1, () => chip('surcos morados', 0, 0, { size: 40 }));
}, { place: 'campo', tr: 'push' });

SCENES.turistas = S('oro', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.7), tu = C(c, 'turistas', 3.7);
  show(lt, 0.1, 540, 1200, 1.4, () => IL.bush(t));
  show(lt, tt - 0.3, 540, 700, 1, () => IL.calendar('JUN', 'JUL'));
  show(lt, tu - 0.1, 820, 1460, 0.8, () => camera());
  const p = pop(lt, tu + 0.3, 0.2, tu + 0.6); if (p) { ctx.fillStyle = `rgba(255,255,255,${p.a * 0.5})`; ctx.fillRect(0, 0, W, H); }
}, { tr: 'rise' });

SCENES.altura = S('noche', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1.4), ta = C(c, 'alto', 3), tm = C(c, 'metros', 5);
  const y700 = 1000; const p = pop(lt, tm - 0.4, 0.5); if (p) { ctx.save(); ctx.globalAlpha = p.a; ctx.setLineDash([22, 14]); ctx.strokeStyle = GOLD[0]; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, y700); ctx.lineTo(W - 40, y700); ctx.stroke(); ctx.restore(); place(870, y700 - 50, p.s, 0, p.a, () => chip('700 m', 0, 0, { size: 44 })); }
  const [y, s] = kf(lt, [[0, [1500, 0.9]], [ta - 0.2, [860, 0.65]]], 1.0);
  show(lt, 0.1, 470, y, s, () => IL.bush(t, '#a68ae8'));
  show(lt, tt - 0.1, 470, y + 150 * s + 50, 1, () => chip('lavanda verdadera', 0, 0, { size: 32 }));
}, { place: 'montana', tr: 'sweep' });

SCENES.hibrido = S('verde', 0.6, (lt, d, c, t) => {
  const tl = C(c, 'lavandin', 3.1), te = C(c, 'espliego', 5.4);
  show(lt, 0.2, 260, 1000, 0.75, () => IL.bush(t, '#a68ae8')); show(lt, 0.4, 260, 1210, 1, () => chip('verdadera', 0, 0, { size: 30 }));
  show(lt, te - 0.3, 820, 1000, 0.75, () => IL.bush(t, '#7a8ad8')); show(lt, te - 0.1, 820, 1210, 1, () => chip('espliego', 0, 0, { size: 30 }));
  show(lt, 0.6, 540, 960, 1, () => text('+', 0, 0, { size: 120, gold: true }));
  show(lt, tl - 0.1, 540, 1500, 1, () => IL.bush(t, '#9a6ad0'));
  show(lt, tl + 0.1, 540, 1700, 1, () => chip('lavandín', 0, 0, { size: 44, c: '#fff1c2' }));
}, { tr: 'iris' });

SCENES.esquejes = S('morado', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 1.5), te = C(c, 'esquejes', 3.2), tc = C(c, 'clones', 4.6);
  show(lt, 0.1, 300, 860, 0.8, () => { IL.medal(150); IL.seed(); }, { out: te - 0.3 });
  show(lt, tt - 0.1, 300, 860, 0.7, () => IL.cross(), { out: te - 0.3 });
  show(lt, 0.1, 300, 1040, 1, () => chip('semillas', 0, 0, { size: 30 }), { out: te - 0.3 });
  show(lt, te - 0.2, 700, 900, 1.6, () => IL.scissors());
  show(lt, te + 0.1, 720, 1080, 1, () => chip('esquejes', 0, 0, { size: 34 }));
  for (let i = 0; i < 4; i++) show(lt, tc - 0.1 + i * 0.12, 200 + i * 230, 1500, 0.6, () => IL.bush(t + i * 0.3, '#9a6ad0'));
  show(lt, tc + 0.5, 540, 1760, 1, () => chip('como clones', 0, 0, { size: 36 }));
}, { tr: 'push' });

SCENES.aceite = S('oro', 0.8, (lt, d, c, t) => {
  const ts = C(c, 'siembra', 2.8), tf = C(c, 'fino', 5.3), tc = C(c, 'caro', 5.8), tfi = C(c, 'fina', 7.9);
  show(lt, 0.1, 300, 1100, 1, () => IL.drop('#b89af0', 2.2)); show(lt, 0.3, 300, 1320, 1, () => chip('lavandín', 0, 0, { size: 32 }));
  show(lt, 0.5, 300, 860, 1, () => chip('mucho aceite', 0, 0, { size: 30 }));
  show(lt, ts - 0.1, 300, 1460, 1, () => chip('el más sembrado', 0, 0, { size: 30, c: '#fff1c2' }));
  show(lt, tf - 0.1, 780, 1150, 1, () => IL.drop('#d8c8ff', 1.2)); show(lt, tf + 0.1, 780, 1320, 1, () => chip('verdadera', 0, 0, { size: 32 }));
  show(lt, tc - 0.1, 780, 940, 0.9, () => IL.coins(5));
  show(lt, tfi - 0.1, 780, 1460, 1, () => chip('perfumería fina', 0, 0, { size: 30 }));
}, { tr: 'rise' });

SCENES.cosecha = S('oro', 0, (lt, d, c, t) => {
  const tt = C(c, 't', 1), tv = C(c, 'vapor', 2.6), te = C(c, 'enseguida', 3.2);
  show(lt, 0.1, 540, 690, 0.6, () => IL.sun(t));
  show(lt, tt - 0.1, 230, 1450, 0.8, () => IL.bush(t));
  show(lt, tv - 0.2, 620, 1300, 1.1, () => IL.alembic(t));
  show(lt, te - 0.1, 540, 1720, 1, () => chip('se destila casi enseguida', 0, 0, { size: 34 }));
}, { place: 'destileria', tr: 'sweep' });

SCENES.usos = S('oro', 0.6, (lt, d, c, t) => {
  const td = C(c, 'detergentes', 1.2), tb = C(c, 'barberia', 3.8), tk = C(c, 'tonka', 5.9);
  show(lt, 0.1, 220, 1120, 1.0, () => IL.soap());
  show(lt, td - 0.1, 560, 1080, 0.9, () => IL.jug());
  show(lt, td + 0.3, 880, 1060, 0.9, () => IL.candle(t, '#c8b0f0'));
  show(lt, tb - 0.1, 380, 1540, 0.85, () => IL.barberPole(t));
  show(lt, tk - 0.1, 730, 1500, 0.8, () => { IL.medal(150); IL.seed(); });
  show(lt, tk + 0.2, 730, 1700, 1, () => chip('+ haba tonka', 0, 0, { size: 32 }));
}, { place: 'cocina', tr: 'iris' });

SCENES.final = S('morado', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.7), tl = C(c, 'lavandin', 3.7), te = C(c, 'esqueje', 5.8);
  show(lt, 0.1, 540, 1150, 1.2, () => IL.jug());
  show(lt, tt, 540, 800, 0.8, () => IL.scent(t, '#d8c8ff'));
  show(lt, tl - 0.1, 540, 1530, 1, () => chip('lavandín', 0, 0, { size: 44, c: '#fff1c2' }));
  show(lt, te - 0.1, 830, 1380, 0.8, () => IL.scissors());
  sparkles(t, 540, 1100, 320, 300, 14, 6, '#d8c8ff');
}, { place: 'campo', tr: 'rise' });
