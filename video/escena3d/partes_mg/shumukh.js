// ================================================================== EL PERFUME MÁS CARO DEL MUNDO
const BEATS = {
  gancho: (c, d) => [
    { at: 0, bg: 'lujo', d3: { bottles: [[1, 0, 0, 1.1, 0xf2c46a]], orbit: 0.5, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: '¿Cuánto cuesta el\nperfume _más caro_\ndel mundo?', y: 330, size: 80, tone: 'dark', shadow: true }] },
    ...(c.mil != null ? [{ at: c.mil - 0.2, bg: 'dark', els: [{ k: 'num', v: 1000, pre: '$', y: 700, size: 220, dur: 0.4 }, { k: 'num', v: 10000, pre: '$', y: 1000, size: 220, dur: 0.5, at: (c.diezmil ?? 1) - (c.mil ?? 0), color: '#ffffff' }, { k: 'txt', s: '¿?', y: 1240, size: 120, tone: 'dark', at: 0.8 }] }] : []),
    ...H6.gancho(c, d, {}).slice(1),
  ],
  dato1: (c, d) => [
    H6.dato(1, 'Se llama _Shumukh_', [{ k: 'icon', name: 'crown', x: 540, y: 860, s: 3, c: GOLD, at: 0.3 }, { k: 'sticker', a: 'Dubái,', b: '2019', x: 790, y: 1150, at: 0.6 }]),
    { at: c.millon - 0.3, bg: 'dark', els: [{ k: 'txt', s: 'Valuado en más de', y: 520, size: 70, tone: 'dark' }, { k: 'num', v: 1000000, pre: '$', y: 860, size: 210, dur: 1.2, at: 0.2 }, { k: 'txt', s: 'dólares', y: 1010, size: 80, tone: 'dark', at: 0.6 }, { k: 'circle', x: 540, y: 790, rx: 470, ry: 150, at: 1.2 }] },
    ...(c.guinness != null ? [{ at: c.guinness - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Récord _Guinness_', y: 380, size: 100 }, { k: 'ring', x: 540, y: 880, r: 260, v: 1, c: GOLD, at: 0.1 }, { k: 'icon', name: 'crown', x: 540, y: 880, s: 2.4, c: GOLD, at: 0.3 }] }] : []),
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Un frasco de _casi 2 metros_', [{ k: 'line', x1: 540, y1: 1220, x2: 540, y2: 560, at: 0.3, c: INK, lw: 8 }, { k: 'icon', name: 'bottle', x: 540, y: 900, s: 3, c: '#f2c46a', at: 0.2 }, { k: 'txt', s: '1.97 m', x: 780, y: 900, size: 64, at: 0.6 }], { bg: 'paper' }),
    { at: c.diamantes - 0.3, bg: 'neon', els: [{ k: 'num', v: 3000, pre: '+', y: 760, size: 240, color: '#ffffff' }, { k: 'neon', s: 'diamantes', y: 930, size: 120, c: CYAN, serif: true, at: 0.3 }, { k: 'rain', name: 'diamond', n: 18, s: 0.4, cols: ['#38f2ff', '#ffffff', '#ff3bd4'], seed: 4 }] },
    { at: (c.escultura ?? c.oro) - 0.2, bg: 'lujo', d3: { bottles: [[1, 0, 0, 1.2, 0xf2c46a]], orbit: 0.7, dist: 7.5, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: 'Perlas, _oro_ y plata', y: 360, size: 92, tone: 'dark', shadow: true }, { k: 'txt', s: 'parece una *escultura*', y: 470, size: 62, tone: 'dark', shadow: true, at: 0.4 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, '_3 litros_ de perfume', [{ k: 'icon', name: 'flask', x: 540, y: 880, s: 3, c: '#f2c46a', at: 0.3 }]),
    { at: c.oud - 0.3, bg: 'collage', els: [{ k: 'sticker', a: 'Oud', x: 300, y: 600, rot: -0.07, s: 1.5 }, { k: 'sticker', a: 'Rosa', x: 770, y: 720, rot: 0.06, s: 1.5, at: (c.rosa ?? 1) - (c.oud ?? 0) },
      { k: 'sticker', a: 'Sándalo', x: 330, y: 900, rot: 0.04, s: 1.5, at: (c.sandalo ?? 2) - (c.oud ?? 0) }, { k: 'sticker', a: 'Almizcle', x: 740, y: 1080, rot: -0.05, s: 1.5, at: (c.almizcle ?? 3) - (c.oud ?? 0) }] },
    { at: c.anios - 0.3, bg: 'dark', els: [{ k: 'num', v: 3, suf: ' años', y: 720, size: 230 }, { k: 'num', v: 500, pre: '~', suf: ' pruebas', y: 1010, size: 150, at: (c.pruebas ?? 1.5) - (c.anios ?? 0), color: '#ffffff' }] },
  ],
  regalo: (c, d) => [
    H6.regalo('¿Pagas _el olor_?'),
    { at: c.frasco - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'Lo que pagas', y: 360, size: 92 },
      { k: 'bars', x: 140, y: 1180, w: 800, h: 620, vals: [8, 4, 1], labels: ['FRASCO', 'EXCLUSIVIDAD', 'OLOR'], vlab: ['', '', ''], hi: 0, at: 0.2 }, { k: 'sticker', a: 'Ejemplo', b: 'ilustrativo', x: 830, y: 560, at: 0.8, s: 0.8 }] },
    ...(c.mejor != null ? [{ at: c.mejor - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'EL MÁS CARO', y: 560, size: 110, c: MAG }, { k: 'neon', s: '≠ el mejor', y: 740, size: 130, c: CYAN, serif: true, at: 0.3 }] }] : []),
    { at: c.ati - 0.4, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xffb0c8]], orbit: 0.5, dist: 7, bg: 'rosa' }, tone: 'dark', els: [{ k: 'txt', s: 'Lo que importa:\nque te guste _a ti_', y: 360, size: 86, tone: 'dark', shadow: true }] },
  ],
  final: (c, d) => H6.final('¿Tú cuánto pagarías\npor un _perfume_?', { a: 'Dime tu', b: 'cifra' }),
};
