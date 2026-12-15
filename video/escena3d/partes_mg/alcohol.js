// ================================================================== ¿QUÉ ES EL ALCOHOL PARA PERFUME (PERFUMOL)?
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: '¿Qué es el\nfamoso _perfumol_?', bg: 'collage', d3: null,
    els: [{ k: 'paper', x: 540, y: 860, w: 560, h: 640, c: '#f7f2ea', rot: 0.04, tape: true, seed: 4, at: 0.2 }, { k: 'icon', name: 'flask', x: 540, y: 860, s: 3, c: '#9fd6ff', at: 0.4 },
      { k: 'sticker', a: 'Alcohol para', b: 'perfume', x: 760, y: 1180, at: 0.8 }] }).map((b, i) => i === 0 ? { ...b, tone: 'light', els: b.els.map(e => e.k === 'txt' ? { ...e, tone: 'light', shadow: false } : e) } : b),
  dato1: (c, d) => [
    H6.dato(1, 'No es el de _farmacia_', [{ k: 'icon', name: 'flask', x: 540, y: 880, s: 3.2, c: '#9fd6ff', at: 0.3 }, { k: 'icon', name: 'cross', x: 700, y: 760, s: 1.2, c: RED, at: 0.7 }]),
    { at: c.etilico - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Alcohol _etílico_', y: 520, size: 96, tone: 'dark' }, { k: 'icon', name: 'molecule', x: 540, y: 860, s: 2.6, c: '#9fd6ff', at: 0.2, spin: 0.3 }, { k: 'txt', s: '*casi sin olor*', y: 1180, size: 72, tone: 'dark', at: 0.5 }] },
    ...(c.noventa != null ? [{ at: c.noventa - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'PUREZA', y: 520, size: 120, c: CYAN }, { k: 'num', v: 96, suf: '%', y: 900, size: 330, color: '#ffffff' }, { k: 'neon', s: 'desnaturalizado', y: 1130, size: 90, c: MAG, serif: true, at: 0.4 }] }] : []),
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Es el _vehículo_', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 3, c: '#ffb0c8', at: 0.3 }], { bg: 'paper' }),
    { at: c.disuelve - 0.2, bg: 'lujo', d3: { bottles: [[0, 0, 0, 1, 0xffb0c8]], orbit: 0.6, dist: 7, bg: 'rosa' }, tone: 'dark', els: [{ k: 'txt', s: 'Disuelve los\n_aceites_', y: 360, size: 92, tone: 'dark', shadow: true }] },
    { at: c.aire - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'LOS LANZA', y: 520, size: 120, c: CYAN }, { k: 'neon', s: 'al aire', y: 700, size: 130, c: MAG, serif: true, at: 0.2 }, { k: 'smoke', x: 540, y: 1250, n: 16, c: 'rgba(255,140,220,0.5)' }] },
    ...(c.desaparece != null ? [{ at: c.desaparece - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Y luego _desaparece_', y: 360, size: 86 }, { k: 'icon', name: 'heart', x: 540, y: 880, s: 2.6, c: RED, at: 0.3 }, { k: 'sticker', a: 'Solo queda', b: 'el olor', x: 760, y: 1190, at: 0.6 }] }] : []),
  ],
  dato3: (c, d) => [
    H6.dato(3, 'El _isopropílico_ no sirve', [{ k: 'icon', name: 'flask', x: 540, y: 880, s: 3, c: '#c8c8d0', at: 0.3 }, { k: 'icon', name: 'cross', x: 540, y: 880, s: 3.6, c: RED, at: 0.7 }]),
    { at: c.fuerte - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 820, h: 600, c: '#f7f2ea', rot: 0.03, tape: true, seed: 7 }, { k: 'txt', s: 'Huele _muy fuerte_', y: 640, size: 84 }, { k: 'icon', name: 'nose', x: 540, y: 880, s: 2, c: INK, at: 0.3 }, { k: 'smoke', x: 700, y: 1060, n: 8, h: 260, c: 'rgba(120,160,60,0.45)' }] },
    { at: c.especial - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Por eso venden\nalcohol _especial_', y: 340, size: 86 },
      { k: 'card', x: 190, y: 620, w: 700, h: 540, title: 'ALCOHOL PARA PERFUME', rows: [['Tipo', 'etílico'], ['Pureza', '!~96%'], ['Olor', 'casi nada']], at: 0.2 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('¿Por qué sale _turbio_?'),
    { at: c.agua - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Culpa del', y: 480, size: 80, tone: 'dark' }, { k: 'txt', s: '*AGUA*', y: 840, size: 220, anim: 'pop', tone: 'dark', at: 0.15 }, { k: 'icon', name: 'drop', x: 540, y: 1050, s: 1.8, c: '#6fb3d2', at: 0.3 }] },
    { at: c.mezclan - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 840, h: 600, c: '#f7f2ea', rot: -0.02, tape: true, seed: 11 }, { k: 'icon', name: 'drop', x: 380, y: 800, s: 2, c: '#f2c94c', at: 0.1 }, { k: 'icon', name: 'drop', x: 700, y: 800, s: 2, c: '#6fb3d2', at: 0.2 },
      { k: 'txt', s: '_no se mezclan_', y: 1030, size: 80, at: 0.4 }] },
    { at: c.reposar - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Déjalo _reposar_', y: 340, size: 96 },
      { k: 'list', items: ['Alcohol de buena graduación', 'Unos días de reposo', 'En un lugar oscuro', '!Nada de agua'], x: 150, y: 640, size: 50, gap: 140, at: 0.2 }] },
  ],
  final: (c, d) => H6.final('¿Ya hiciste tu\npropio _perfume_?', { a: 'Cuéntame', b: 'cómo te quedó' }),
};
