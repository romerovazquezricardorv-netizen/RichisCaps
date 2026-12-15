// ================================================================== ¿POR QUÉ LOS PERFUMES TIENEN NOMBRES EN FRANCÉS?
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: '¿Por qué tu perfume\nhabla _francés_?', d3: { bottles: [[0, -0.95, 0, 0.7, 0x5a8cff], [4, 0.95, 0, 0.7, 0xe3263b], [2, 0, -0.9, 0.7, 0xffffff]], orbit: 0.35, dist: 8.5 },
    els: [{ k: 'sticker', a: 'Eau de', b: 'toilette', x: 270, y: 640, rot: -0.1, at: 1.0 }, { k: 'sticker', a: 'Pour', b: 'homme', x: 820, y: 720, rot: 0.08, at: 1.4 }] }),
  dato1: (c, d) => [
    H6.dato(1, 'La _capital_ del perfume', [{ k: 'icon', name: 'eiffel', x: 540, y: 880, s: 3.2, c: INK, at: 0.3 }, { k: 'sticker', a: 'Grasse,', b: 'Francia', x: 800, y: 1180, at: 0.7 }]),
    { at: c.guantes - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 720, w: 820, h: 620, c: '#f7f2ea', rot: -0.03, tape: true, seed: 3 }, { k: 'txt', s: 'Guantes de _cuero_\n_perfumados_', y: 600, size: 76 },
      { k: 'icon', name: 'heart', x: 380, y: 880, s: 1.2, c: '#8a5a34', at: 0.3 }, { k: 'icon', name: 'sparkle', x: 700, y: 880, s: 1, c: '#f2c94c', at: 0.5 }] },
    ...(c.rosas != null ? [{ at: c.rosas - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Rosas, jazmín\ny _lavanda_', y: 360, size: 92 },
      { k: 'orbit', names: ['heart', 'sparkle', 'leaf', 'heart', 'leaf'], x: 540, y: 880, r: 320, s: 1.1, cols: ['#e3263b', '#f2c94c', '#2bb673', '#c79bff', '#2bb673'], at: 0.2 }, { k: 'icon', name: 'bottle', x: 540, y: 880, s: 2, c: '#c79bff', at: 0.3 }] }] : []),
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Una corte _obsesionada_', [{ k: 'icon', name: 'crown', x: 540, y: 860, s: 3, c: GOLD, at: 0.3 }], { bg: 'paper' }),
    { at: c.perfumada - 0.2, bg: 'lujo', d3: { bottles: [[1, 0, 0, 1, 0xf2c46a]], orbit: 0.5, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: '«La corte\n_perfumada_»', y: 360, size: 100, tone: 'dark', shadow: true }, { k: 'txt', s: 'Luis XV', y: 1230, size: 60, tone: 'dark', at: 0.4, shadow: true }] },
    { at: c.mundo - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'LO QUE USA', y: 560, size: 110, c: CYAN }, { k: 'neon', s: 'la realeza', y: 730, size: 120, c: MAG, serif: true, at: 0.2 }, { k: 'icon', name: 'crown', x: 540, y: 1000, s: 1.8, c: '#ffd86a', at: 0.4 }, { k: 'neon', s: '¡LO QUIEREN TODOS!', y: 1240, size: 70, c: CYAN, at: 0.6 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Suena a _lujo_', [{ k: 'icon', name: 'diamond', x: 540, y: 860, s: 3, c: '#6fb3d2', at: 0.3 }]),
    { at: c.toilette - 0.2, bg: 'collage', els: [{ k: 'sticker', a: 'Eau de', b: 'toilette', x: 340, y: 560, rot: -0.08, at: 0, s: 1.4 }, { k: 'sticker', a: 'Parfum', x: 740, y: 820, rot: 0.07, at: (c.parfum ?? 1) - (c.toilette ?? 0), s: 1.5 },
      { k: 'sticker', a: 'Pour', b: 'homme', x: 380, y: 1090, rot: 0.05, at: (c.homme ?? 2) - (c.toilette ?? 0), s: 1.4 }] },
    { at: (c.espana ?? c.vende) - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Hecho en cualquier país...', y: 540, size: 70, tone: 'dark' }, { k: 'txt', s: 'pero en _francés_', y: 700, size: 96, tone: 'dark', at: 0.3 },
      { k: 'card', x: 200, y: 850, w: 680, h: 330, dark: true, title: 'RESULTADO', big: '+ VENTAS', bigSize: 110, at: 0.5 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('¿Qué significa _perfume_?'),
    { at: c.fumum - 0.2, bg: 'paper', els: [{ k: 'txt', s: '_per fumum_', y: 700, size: 170 }, { k: 'line', x1: 260, y1: 760, x2: 820, y2: 760, at: 0.4 }, { k: 'txt', s: 'latín', y: 520, size: 56, at: 0.1 },
      { k: 'txt', s: '«a través del *humo*»', y: 920, size: 76, at: (c.humo ?? 1) - (c.fumum ?? 0) }] },
    { at: c.quemaban - 0.3, bg: 'lujo', d3: { bottles: [[1, 0, 0, 0.9, 0xd8a050]], orbit: 0.4, dist: 7.5, bg: 'oro' }, tone: 'dark', els: [{ k: 'smoke', x: 540, y: 1300, n: 16, h: 700 }, { k: 'txt', s: 'Se _quemaban_,\ncomo incienso', y: 360, size: 92, tone: 'dark', shadow: true }] },
  ],
  final: (c, d) => H6.final('¿Sabías que perfume\nsignifica _humo_?', { a: 'Compártelo', b: 'con alguien' }),
};
