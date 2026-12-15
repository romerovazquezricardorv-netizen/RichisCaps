// ================================================================== ¿QUÉ ES EL FIJADOR DE PERFUME?
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: '¿Qué es el _fijador_\nde perfume?', d3: { bottles: [[3, 0, 0, 1, 0xc79bff]], orbit: 0.5, dist: 7, bg: 'lujo' },
    els: [{ k: 'sticker', a: '¿De verdad', b: 'dura más?', x: 790, y: 640, rot: 0.08, at: c.dure ?? 1.5 }] }),
  dato1: (c, d) => [
    H6.dato(1, 'Se evapora _muy lento_', [{ k: 'icon', name: 'clock', x: 540, y: 880, s: 2.8, c: RED, at: 0.3 }]),
    { at: c.rapido - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'SIN FIJADOR', y: 480, size: 110, c: MAG }, { k: 'smoke', x: 320, y: 1200, n: 14, h: 800, c: 'rgba(255,59,212,0.5)' },
      { k: 'neon', s: 'CON FIJADOR', y: 640, size: 90, c: CYAN, at: 0.6 }, { k: 'smoke', x: 760, y: 1200, n: 6, h: 260, c: 'rgba(56,242,255,0.55)' }] },
    { at: (c.ancla ?? c.minutos) - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'El _ancla_ del perfume', y: 360, size: 86 },
      { k: 'card', x: 190, y: 600, w: 700, h: 560, title: 'CUÁNTO DURA CADA NOTA', rows: [['Cítricos', '!minutos'], ['Flores', 'horas'], ['Con fijador', '!más horas']], at: 0.2 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Antes: _animales_ y resinas', [{ k: 'icon', name: 'resin', x: 380, y: 880, s: 2, c: '#d8a050', at: 0.3 }, { k: 'icon', name: 'drop', x: 700, y: 880, s: 2, c: '#8a5a34', at: 0.5 }]),
    { at: c.ambargris - 0.2, bg: 'collage', els: [{ k: 'sticker', a: 'Ámbar gris', x: 330, y: 600, rot: -0.07, at: 0, s: 1.5 }, { k: 'sticker', a: 'Almizcle', x: 740, y: 830, rot: 0.06, at: (c.almizcle ?? 1) - (c.ambargris ?? 0), s: 1.5 },
      { k: 'sticker', a: 'Benjuí', x: 380, y: 1080, rot: 0.04, at: (c.benjui ?? 2) - (c.ambargris ?? 0), s: 1.5 }] },
    { at: c.laboratorio - 0.2, bg: 'lujo', d3: { bottles: [[2, 0, 0, 1, 0xf6f0ff]], orbit: 0.55, dist: 7, bg: 'azul' }, tone: 'dark', els: [{ k: 'txt', s: 'Hoy: de\n_laboratorio_', y: 360, size: 96, tone: 'dark', shadow: true },
      { k: 'icon', name: 'molecule', x: 860, y: 900, s: 1.3, c: '#ffffff', at: 0.5, spin: 0.4 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'No hace _milagros_', [{ k: 'icon', name: 'sparkle', x: 540, y: 880, s: 2.6, c: '#f2c94c', at: 0.3 }, { k: 'icon', name: 'cross', x: 540, y: 880, s: 2.8, c: RED, at: 0.8 }]),
    { at: c.citrico - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Cuánto _dura_', y: 360, size: 96 },
      { k: 'bars', x: 140, y: 1180, w: 800, h: 620, vals: [2, 8], labels: ['CÍTRICO', 'VAINILLA'], vlab: ['~2 h', '~8 h'], hi: 1, at: 0.2 }, { k: 'sticker', a: 'Así son', b: 'sus moléculas', x: 800, y: 560, at: 0.8 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('El fijador _gratis_'),
    { at: c.hidratada - 0.2, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xffd8c0]], orbit: 0.45, dist: 7, bg: 'rosa' }, tone: 'dark', els: [{ k: 'txt', s: 'Tu piel\n_hidratada_', y: 360, size: 104, tone: 'dark', shadow: true }] },
    { at: c.sinolor - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 820, h: 620, c: '#f7f2ea', rot: 0.03, tape: true, seed: 14 }, { k: 'txt', s: 'Crema _sin olor_', y: 620, size: 86 },
      { k: 'icon', name: 'drop', x: 420, y: 860, s: 1.8, c: '#f4e7dc', at: 0.2 }, { k: 'icon', name: 'bottle', x: 660, y: 880, s: 1.6, c: '#ffd8c0', at: 0.4 }, { k: 'sticker', a: 'Antes', b: 'del perfume', x: 540, y: 1150, at: 0.6 }] },
    ...(c.frotes != null ? [{ at: c.frotes - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Y no frotes\nlas _muñecas_', y: 520, size: 96, tone: 'dark' }, { k: 'icon', name: 'cross', x: 540, y: 930, s: 3, c: RED, at: 0.3 }, { k: 'icon', name: 'thermo', x: 760, y: 980, s: 1.4, c: RED, at: 0.6 }] }] : []),
  ],
  final: (c, d) => H6.final('¿Tú usas _fijador_?', { a: 'Cuéntamelo', b: 'aquí abajo' }),
};
