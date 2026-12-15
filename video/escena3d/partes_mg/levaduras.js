// ================================================================== INGREDIENTES DE PERFUME HECHOS POR LEVADURAS
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: 'Tu perfume, hecho\npor _levaduras_', d3: { bottles: [[2, 0, 0, 1, 0xd8f0a0]], orbit: 0.5, dist: 7, bg: 'azul' },
    els: [{ k: 'icon', name: 'cell', x: 820, y: 640, s: 1.4, c: '#d8f0a0', float: true, at: c.levaduras ?? 1.5 }, { k: 'icon', name: 'cell', x: 240, y: 760, s: 1, c: '#bfe9a0', float: true, at: (c.levaduras ?? 1.5) + 0.2 }] }),
  dato1: (c, d) => [
    H6.dato(1, 'Se llama _biotecnología_', [{ k: 'icon', name: 'flask', x: 540, y: 880, s: 3, c: '#bfe9a0', at: 0.3 }, { k: 'icon', name: 'cell', x: 540, y: 950, s: 0.8, c: '#5aa04a', at: 0.6, float: true }]),
    { at: c.azucar - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 860, h: 640, c: '#f7f2ea', rot: 0.02, tape: true, seed: 2 },
      { k: 'icon', name: 'cane', x: 290, y: 760, s: 1.4, c: '#7bbf5a', at: 0.1 }, { k: 'line', x1: 380, y1: 760, x2: 470, y2: 760, at: 0.3 }, { k: 'icon', name: 'cell', x: 540, y: 760, s: 1.3, c: '#d8c060', at: 0.4 },
      { k: 'line', x1: 610, y1: 760, x2: 700, y2: 760, at: 0.6 }, { k: 'icon', name: 'molecule', x: 790, y: 760, s: 1.2, c: PURP, at: 0.7 }, { k: 'txt', s: 'azúcar → levadura → _olor_', y: 1000, size: 58, at: 0.8 }] },
    { at: (c.cerveza ?? c.fabrican) - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Como la _cerveza_', y: 520, size: 96, tone: 'dark' }, { k: 'txt', s: 'pero para *perfume*', y: 680, size: 80, tone: 'dark', at: 0.4 }, { k: 'icon', name: 'cell', x: 540, y: 1000, s: 2.2, c: '#d8c060', at: 0.3, float: true }] },
    ...(c.pan != null ? [{ at: c.pan - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Hace crecer el pan...\ny aquí fabrica _olores_', y: 360, size: 76 }, { k: 'orbit', names: ['cell', 'molecule', 'cell', 'sparkle'], x: 540, y: 900, r: 300, s: 1, cols: ['#d8c060', PURP, '#bfe9a0', '#f2c94c'], at: 0.2 }] }] : []),
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Así se _cuidan_ plantas y animales', [{ k: 'icon', name: 'leaf', x: 380, y: 880, s: 2, c: '#2bb673', at: 0.3 }, { k: 'icon', name: 'heart', x: 700, y: 880, s: 1.8, c: RED, at: 0.5 }], { bg: 'paper' }),
    { at: c.ballena - 0.3, bg: 'dark', els: [{ k: 'txt', s: 'Imita al _ámbar gris_', y: 480, size: 88, tone: 'dark' }, { k: 'icon', name: 'whale', x: 540, y: 820, s: 3, c: '#6f8fb8', at: 0.2 }, { k: 'icon', name: 'cross', x: 540, y: 820, s: 2.4, c: RED, at: (c.cana ?? 2) - (c.ballena ?? 0) }] },
    { at: c.cana - 0.1, bg: 'lujo', d3: { bottles: [[1, 0, 0, 1, 0xf2c46a]], orbit: 0.5, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: 'Con _caña de azúcar_\nfermentada', y: 360, size: 84, tone: 'dark', shadow: true }, { k: 'icon', name: 'cane', x: 860, y: 980, s: 1.2, c: '#9ad070', at: 0.4 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Se _reciclan_ desechos', [{ k: 'icon', name: 'refill', x: 540, y: 880, s: 2.6, c: '#2bb673', at: 0.3, spin: 0.6 }]),
    { at: c.naranja - 0.3, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 840, h: 620, c: '#fff1d6', rot: -0.03, tape: true, seed: 8 }, { k: 'icon', name: 'orange', x: 330, y: 760, s: 1.8, c: '#f29a2e', at: 0.1 },
      { k: 'line', x1: 450, y1: 760, x2: 620, y2: 760, at: 0.4 }, { k: 'icon', name: 'bottle', x: 750, y: 770, s: 1.6, c: '#f2b04c', at: 0.6 }, { k: 'txt', s: 'cáscaras del _jugo_', y: 1010, size: 66, at: 0.5 }] },
    ...(c.basura != null ? [{ at: c.basura - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'DE BASURA', y: 560, size: 120, c: MAG }, { k: 'neon', s: 'a tu frasco', y: 740, size: 130, c: CYAN, serif: true, at: 0.3 }, { k: 'icon', name: 'bottle', x: 540, y: 1040, s: 1.8, c: '#38f2ff', at: 0.5 }] }] : []),
  ],
  regalo: (c, d) => [
    H6.regalo('Tu olor _favorito_'),
    { at: c.vainilla - 0.2, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xf8e8c0]], orbit: 0.5, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: 'La _vainilla_', y: 380, size: 120, tone: 'dark', shadow: true }] },
    { at: c.arroz - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'Vainillina «natural»', y: 340, size: 80 }, { k: 'icon', name: 'rice', x: 300, y: 820, s: 2, c: '#c8b070', at: 0.1 }, { k: 'line', x1: 430, y1: 820, x2: 600, y2: 820, at: 0.3 },
      { k: 'icon', name: 'cell', x: 760, y: 820, s: 1.5, c: '#d8c060', at: 0.5 }, { k: 'txt', s: 'fermentando algo\nque sale del *arroz*', y: 1090, size: 64, at: 0.6 }] },
    { at: c.microbio - 0.3, bg: 'dark', els: [{ k: 'txt', s: 'Gracias,\n_microbio_', y: 560, size: 110, tone: 'dark' }, { k: 'icon', name: 'cell', x: 540, y: 1000, s: 2.4, c: '#d8f0a0', at: 0.3, float: true }, { k: 'icon', name: 'heart', x: 660, y: 900, s: 0.8, c: RED, at: 0.6 }] },
  ],
  final: (c, d) => H6.final('¿Sabías que tu perfume\ntenía ayuda de _levaduras_?', { a: 'Compártelo', b: 'con alguien' }),
};
