// ================================================================== ¿QUÉ ES UN FLANKER?
const FL = [[0, -1.3, 0.2, 0.55, 0xffb0c8], [3, -0.45, -0.4, 0.55, 0xc79bff], [1, 0.45, -0.4, 0.55, 0xf2c46a], [4, 1.3, 0.2, 0.55, 0xff8a5a]];
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: '¿Por qué tu perfume\ntiene _diez versiones_?', d3: { bottles: FL, orbit: 0.3, dist: 9 },
    els: ['Intense', 'Elixir', 'Parfum'].map((a, i) => ({ k: 'sticker', a, x: [260, 540, 820][i], y: [640, 560, 660][i], rot: [-0.1, 0.03, 0.09][i], at: (c.versiones ?? 1.5) + i * 0.25 })) }),
  dato1: (c, d) => [
    H6.dato(1, 'Se llaman _flankers_', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 2.6, c: '#ffb0c8', at: 0.2 }, { k: 'icon', name: 'bottle', x: 300, y: 920, s: 1.6, c: '#c79bff', at: 0.5 }, { k: 'icon', name: 'bottle', x: 780, y: 920, s: 1.6, c: '#f2c94c', at: 0.6 }]),
    { at: c.exito - 0.2, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xffb0c8]], orbit: 0.5, dist: 7, bg: 'rosa' }, tone: 'dark', els: [{ k: 'txt', s: 'Versiones de un\n_éxito_', y: 360, size: 96, tone: 'dark', shadow: true }] },
    { at: c.lados - 0.3, bg: 'paper', els: [{ k: 'txt', s: '_flank_ = flanco', y: 380, size: 96 }, { k: 'icon', name: 'bottle', x: 540, y: 880, s: 2.4, c: '#ffb0c8', at: 0.1 },
      { k: 'icon', name: 'bottle', x: 230, y: 900, s: 1.5, c: '#c79bff', at: 0.3 }, { k: 'icon', name: 'bottle', x: 850, y: 900, s: 1.5, c: '#f2c94c', at: 0.4 }, { k: 'line', x1: 330, y1: 1080, x2: 750, y2: 1080, at: 0.5 }, { k: 'txt', s: 'los de *a los lados*', y: 1200, size: 66, at: 0.6 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'A las marcas les _conviene_', [{ k: 'icon', name: 'money', x: 540, y: 880, s: 3, c: '#2bb673', at: 0.3 }], { bg: 'paper' }),
    { at: c.nombre - 0.2, bg: 'dark', els: [{ k: 'list', items: ['Ya conoces el nombre', 'Ya confías en él'], x: 150, y: 600, size: 56, gap: 160, at: 0.1, step: (c.confias ?? 1) - (c.nombre ?? 0) },
      { k: 'card', x: 190, y: 900, w: 700, h: 330, dark: true, title: 'COSTO DE LANZARLO', big: 'MENOR', bigSize: 120, at: (c.menos ?? 2) - (c.nombre ?? 0) }] },
    ...(c.tienda != null ? [{ at: c.tienda - 0.2, bg: 'lujo', d3: { bottles: [[0, -0.7, 0, 0.8, 0xffb0c8], [3, 0.7, 0, 0.8, 0x9b6bff]], orbit: 0.4, dist: 8 }, tone: 'dark', els: [{ k: 'txt', s: 'Junto al _original_', y: 360, size: 92, tone: 'dark', shadow: true }] }] : []),
  ],
  dato3: (c, d) => [
    H6.dato(3, 'El nombre _no dice_ cómo huele', [{ k: 'icon', name: 'nose', x: 540, y: 880, s: 2.6, c: INK, at: 0.3 }]),
    { at: c.dulce - 0.3, bg: 'collage', els: [{ k: 'paper', x: 300, y: 700, w: 430, h: 480, c: '#fde7ef', rot: -0.06, tape: true, seed: 3 }, { k: 'txt', s: '_Intense_', x: 300, y: 560, size: 70 }, { k: 'icon', name: 'heart', x: 300, y: 740, s: 1.4, c: RED, at: 0.2 }, { k: 'txt', s: 'más dulce', x: 300, y: 880, size: 46, at: 0.3 },
      { k: 'paper', x: 780, y: 900, w: 430, h: 480, c: '#e3f3ff', rot: 0.06, tape: true, seed: 5, at: (c.sport ?? 1) - (c.dulce ?? 0) }, { k: 'txt', s: '_Sport_', x: 780, y: 760, size: 70, at: (c.sport ?? 1) - (c.dulce ?? 0) },
      { k: 'icon', name: 'drop', x: 780, y: 940, s: 1.3, c: '#6fb3d2', at: (c.sport ?? 1) - (c.dulce ?? 0) + 0.2 }, { k: 'txt', s: 'más fresco', x: 780, y: 1080, size: 46, at: (c.sport ?? 1) - (c.dulce ?? 0) + 0.3 }] },
    { at: c.nada - 0.4, bg: 'neon', els: [{ k: 'neon', s: 'NO SE PARECE', y: 560, size: 100, c: MAG }, { k: 'neon', s: 'en nada', y: 730, size: 140, c: CYAN, serif: true, at: 0.2 }, { k: 'icon', name: 'cross', x: 540, y: 1020, s: 2, c: '#ff3bd4', at: 0.4 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('No gastes _de más_'),
    { at: c.junto - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Pruébalos _juntos_', y: 340, size: 92 },
      { k: 'phone', x: 320, y: 880, s: 0.5, inner: [{ k: 'txt', s: 'ORIGINAL', x: 230, y: 160, size: 40, tone: 'dark' }, { k: 'icon', name: 'bottle', x: 230, y: 480, s: 2.2, c: '#ffb0c8', at: 0.2 }] },
      { k: 'phone', x: 760, y: 880, s: 0.5, at: 0.3, inner: [{ k: 'txt', s: 'FLANKER', x: 230, y: 160, size: 40, tone: 'dark' }, { k: 'icon', name: 'bottle', x: 230, y: 480, s: 2.2, c: '#c79bff', at: 0.2 }] },
      { k: 'sticker', a: 'Uno en cada', b: 'muñeca', x: 540, y: 1260, at: 0.7 }] },
    { at: c.tenias - 0.3, bg: 'dark', els: [{ k: 'txt', s: 'El que te gusta...', y: 560, size: 80, tone: 'dark' }, { k: 'txt', s: '_es el que ya tenías_', y: 740, size: 92, tone: 'dark', at: 0.4 }, { k: 'icon', name: 'heart', x: 540, y: 1020, s: 1.8, c: RED, at: 0.6 }] },
    ...(c.durar != null ? [{ at: c.durar - 0.4, bg: 'paper', els: [{ k: 'txt', s: 'Parfum y Elixir', y: 360, size: 86 },
      { k: 'bars', x: 140, y: 1180, w: 800, h: 600, vals: [5, 7, 9], labels: ['ORIGINAL', 'PARFUM', 'ELIXIR'], vlab: ['dura', 'más', '¡más!'], hi: 2, at: 0.2 }, { k: 'sticker', a: 'Pero cuesta', b: 'más', x: 800, y: 560, at: (c.cuesta ?? 2) - (c.durar ?? 0) }] }] : []),
  ],
  final: (c, d) => H6.final('¿El original\no sus _versiones_?', { a: 'Te leo', b: 'en comentarios' }),
};
