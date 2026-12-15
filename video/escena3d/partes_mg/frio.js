// ================================================================== ¿POR QUÉ EL PERFUME SE SIENTE FRÍO?
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: '¿Por qué tu perfume\nse siente _frío_?', d3: { bottles: [[2, 0, 0, 1, 0x9fd6ff]], orbit: 0.5, dist: 7, bg: 'azul' },
    els: [{ k: 'icon', name: 'snow', x: 850, y: 600, s: 1.3, c: '#bfe9ff', float: true, spin: 0.4, at: c.frio ?? 0.8 }, { k: 'icon', name: 'snow', x: 230, y: 760, s: 0.8, c: '#bfe9ff', float: true, spin: -0.3, at: (c.frio ?? 0.8) + 0.2 }] }),
  dato1: (c, d) => [
    H6.dato(1, 'Casi todo es *alcohol*', [{ k: 'icon', name: 'bottle', x: 540, y: 900, s: 3.4, c: '#9fd6ff', at: 0.3 }, { k: 'sticker', a: 'Tu perfume', b: 'por dentro', x: 800, y: 1150, at: 0.7 }]),
    { at: c.porciento - 0.2, bg: 'dark', els: [{ k: 'num', v: 90, pre: '70–', suf: '%', y: 860, size: 250 }, { k: 'txt', s: 'es _alcohol_', y: 1030, size: 90, tone: 'dark', at: 0.3 }, { k: 'circle', x: 540, y: 760, rx: 440, ry: 200, at: 0.5 }] },
    { at: c.aceites - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'La _receta_', y: 360, size: 96 },
      { k: 'bars', x: 120, y: 1180, w: 840, h: 640, vals: [80, 15, 5], labels: ['ALCOHOL', 'ACEITES', 'AGUA'], vlab: ['~80%', '~15%', '~5%'], hi: 1, at: 0.2 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Se _evapora_ rapidísimo', [{ k: 'rain', name: 'drop', n: 14, s: 0.35, cols: ['#9fd6ff', '#cfeaff'], seed: 4 }, { k: 'icon', name: 'drop', x: 540, y: 900, s: 2.6, c: '#6fb3d2', at: 0.3, float: true }], { bg: 'paper' }),
    { at: c.calor - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'LE ROBA', y: 560, size: 110, c: CYAN }, { k: 'neon', s: 'CALOR', y: 720, size: 190, c: MAG, at: 0.15 }, { k: 'icon', name: 'thermo', x: 540, y: 1050, s: 2.2, c: '#38f2ff', at: 0.3 }, { k: 'txt', s: 'a tu piel', y: 1270, size: 70, tone: 'dark', at: 0.4 }] },
    { at: c.gel - 0.2, bg: 'collage', els: [{ k: 'paper', x: 330, y: 760, w: 420, h: 520, c: '#f7f2ea', rot: -0.06, tape: true, seed: 2 }, { k: 'paper', x: 760, y: 900, w: 420, h: 520, c: '#fff6d8', rot: 0.07, tape: true, seed: 5, at: 0.3 },
      { k: 'txt', s: '_gel_', x: 330, y: 620, size: 80 }, { k: 'icon', name: 'drop', x: 330, y: 820, s: 1.4, c: '#2bb673', at: 0.2 }, { k: 'txt', s: '_bañarte_', x: 760, y: 760, size: 80, at: 0.4 }, { k: 'icon', name: 'snow', x: 760, y: 960, s: 1.3, c: '#6fb3d2', at: 0.5 },
      { k: 'sticker', a: 'Mismo efecto', x: 540, y: 1260, at: 0.7 }] },
    ...(c.rapido != null ? [{ at: c.rapido - 0.2, bg: 'lujo', d3: { bottles: [[2, -0.9, 0, 0.75, 0x9fd6ff], [1, 0.9, 0, 0.75, 0x9fd6ff]], orbit: 0.3, dist: 8, bg: 'azul' }, tone: 'dark', els: [{ k: 'txt', s: 'Más rápido =\n*más frío*', y: 380, size: 90, tone: 'dark', shadow: true }] }] : []),
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Las notas de _salida_', [{ k: 'orbit', names: ['leaf', 'sparkle', 'drop'], x: 540, y: 880, r: 300, s: 1.1, cols: ['#2bb673', '#f2c94c', '#6fb3d2'], at: 0.3 }, { k: 'icon', name: 'bottle', x: 540, y: 880, s: 2, c: '#9fd6ff', at: 0.2 }]),
    { at: c.salida - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Se van con\nel _alcohol_', y: 520, size: 96, tone: 'dark' }, { k: 'icon', name: 'clock', x: 540, y: 960, s: 2.2, c: RED, at: 0.3 }, { k: 'txt', s: '*primeros minutos*', y: 1240, size: 64, tone: 'dark', at: 0.5 }] },
    ...(c.corazon != null ? [{ at: c.corazon - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Cuánto _dura_ cada nota', y: 360, size: 80 },
      { k: 'bars', x: 120, y: 1180, w: 840, h: 620, vals: [0.3, 3, 8], labels: ['SALIDA', 'CORAZÓN', 'FONDO'], vlab: ['minutos', 'horas', 'muchas horas'], hi: 0, at: 0.2 }] }] : []),
  ],
  regalo: (c, d) => [
    H6.regalo('No lo juzgues _de inmediato_'),
    { at: c.diez - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'ESPERA', y: 520, size: 130, c: CYAN }, { k: 'num', v: 10, y: 980, size: 420, color: '#ffffff' }, { k: 'neon', s: 'minutos', y: 1180, size: 110, c: MAG, serif: true, at: 0.3 }] },
    { at: c.verdad - 0.2, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xffb0c8]], orbit: 0.5, dist: 7, bg: 'rosa' }, tone: 'dark', els: [{ k: 'txt', s: 'Ahí sí, su olor\n_de verdad_', y: 380, size: 92, tone: 'dark', shadow: true }] },
    { at: c.tienda - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Así pruébalo\nen la _tienda_', y: 330, size: 86 },
      { k: 'phone', y: 900, s: 0.66, inner: [{ k: 'bubble', s: '¿Me lo llevo?', x: 40, y: 160, size: 32 }, { k: 'bubble', s: 'Espera 10 min 😉'.replace('😉', ''), x: 420, y: 280, size: 32, me: true, at: 0.5 }, { k: 'icon', name: 'clock', x: 230, y: 560, s: 1.3, c: RED, at: 0.8 }] },
      { k: 'sticker', a: 'Truco', b: 'de experto', x: 820, y: 1230, at: 1.0 }] },
  ],
  final: (c, d) => H6.final('¿Tú lo hueles\n_luego luego_?', { a: 'Guárdalo', b: 'para tu compra' }),
};
