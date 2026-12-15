// ================================================================== ¿PUEDES SUBIR TU PERFUME AL AVIÓN?
const BEATS = {
  gancho: (c, d) => [
    { at: 0, bg: 'neon', els: [{ k: 'neon', s: '¿PERFUME', y: 470, size: 120, c: CYAN }, { k: 'neon', s: 'en el avión?', y: 640, size: 110, c: MAG, serif: true, at: 0.2 },
      { k: 'icon', name: 'plane', x: 540, y: 1000, s: 2.4, c: '#ffffff', at: 0.3, float: true }, { k: 'icon', name: 'bottle', x: 800, y: 1150, s: 1.1, c: '#ff8ad8', at: 0.6, float: true }] },
    { at: c.reglas - 0.15, bg: 'dark', els: [{ k: 'num', v: 3, y: 900, size: 520, dur: 0.4 }, { k: 'txt', s: '_reglas_ que casi nadie sabe', y: 1090, size: 72, tone: 'dark', at: 0.2 }, { k: 'circle', x: 540, y: 740, rx: 250, ry: 270, at: 0.35 }] },
    ...H6.gancho({ final: c.final }, d, {}).slice(1),
  ],
  dato1: (c, d) => [
    H6.dato(1, 'En la _maleta de mano_', [{ k: 'icon', name: 'suitcase', x: 540, y: 880, s: 3, c: INK, at: 0.3 }], { lab: 'REGLA' }),
    { at: c.cien - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'Máximo', y: 520, size: 80, tone: 'dark' }, { k: 'num', v: 100, suf: ' ml', y: 880, size: 300, at: 0.1 }, { k: 'txt', s: 'por _frasco_', y: 1040, size: 86, tone: 'dark', at: 0.4 }] },
    { at: c.bolsa - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Todo en una bolsa\n_transparente_', y: 340, size: 84 }, { k: 'icon', name: 'bag', x: 540, y: 880, s: 4.2, c: '#6fb3d2', at: 0.2 },
      { k: 'icon', name: 'bottle', x: 440, y: 900, s: 1.2, c: '#ffb0c8', at: 0.4 }, { k: 'icon', name: 'drop', x: 620, y: 920, s: 0.9, c: '#9fd6ff', at: 0.5 }, { k: 'sticker', a: '~1 litro', b: 'en total', x: 820, y: 1200, at: 0.7 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'El frasco _a la mitad_', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 3.6, c: '#c79bff', at: 0.3 }], { lab: 'REGLA', bg: 'paper' }),
    { at: c.nopasa - 0.3, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 760, h: 560, c: '#f7f2ea', rot: -0.03, tape: true, seed: 6 },
      { k: 'num', v: 200, suf: ' ml', y: 760, size: 220, color: INK }, { k: 'icon', name: 'cross', x: 540, y: 700, s: 3.2, c: RED, at: 0.35 }, { k: 'sticker', a: 'NO PASA', x: 540, y: 1100, rot: 0.06, at: 0.5, s: 1.4 }] },
    { at: c.dice - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Cuenta lo que _dice_\nel frasco', y: 360, size: 86 },
      { k: 'card', x: 190, y: 620, w: 700, h: 520, title: 'ETIQUETA DEL FRASCO', rows: [['Capacidad', '!200 ml'], ['Lo que queda', '90 ml'], ['¿Cuál cuenta?', '!la etiqueta']], at: 0.2 }, { k: 'circle', x: 760, y: 765, rx: 150, ry: 60, at: 0.9 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Maleta _documentada_', [{ k: 'icon', name: 'suitcase', x: 540, y: 860, s: 3.2, c: RED, at: 0.3 }, { k: 'icon', name: 'check', x: 760, y: 1080, s: 1.4, c: '#2bb673', at: 0.6 }], { lab: 'REGLA' }),
    { at: c.dutyfree - 0.2, bg: 'lujo', d3: { bottles: [[3, -0.9, 0, 0.7, 0xc79bff], [0, 0.9, 0, 0.7, 0xffb0c8]], orbit: 0.4, dist: 8 }, tone: 'dark', els: [{ k: 'txt', s: '*Duty free*', y: 360, size: 110, tone: 'dark', shadow: true }, { k: 'txt', s: 'después de la revisión', y: 470, size: 60, tone: 'dark', shadow: true, at: 0.2 }] },
    { at: c.sellado - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Bolsa _sellada_', y: 340, size: 96 }, { k: 'icon', name: 'bag', x: 540, y: 870, s: 4, c: RED, at: 0.2 }, { k: 'icon', name: 'bottle', x: 540, y: 900, s: 1.6, c: '#c79bff', at: 0.35 },
      { k: 'sticker', a: 'Sí sube', b: 'al avión', x: 800, y: 1200, at: 0.6 }] },
  ],
  regalo: (c, d) => [
    H6.regalo('Que no se te _derrame_'),
    { at: c.presion - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'PRESIÓN', y: 520, size: 150, c: CYAN }, { k: 'icon', name: 'plane', x: 540, y: 860, s: 1.8, c: '#ffffff', at: 0.2, rot: -0.3 },
      { k: 'rain', name: 'drop', n: 16, s: 0.4, cols: ['#ff8ad8', '#38f2ff'], seed: 2 }, { k: 'txt', s: 'el perfume se puede _salir_', y: 1180, size: 62, tone: 'dark', at: 0.4 }] },
    { at: c.cinta - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 800, h: 640, c: '#f7f2ea', rot: 0.02, seed: 9 }, { k: 'icon', name: 'bottle', x: 540, y: 780, s: 3, c: '#ffb0c8', at: 0.1 },
      { k: 'paper', x: 540, y: 600, w: 260, h: 70, c: '#f5e9b8', rot: -0.2, at: 0.4, seed: 12 }, { k: 'txt', s: '_cinta_ en la tapa', y: 1160, size: 76, at: 0.3 }] },
    { at: c.cierre - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Y en bolsa\n_con cierre_', y: 340, size: 90 }, { k: 'icon', name: 'bag', x: 540, y: 900, s: 4, c: '#6fb3d2', at: 0.2 }, { k: 'icon', name: 'bottle', x: 540, y: 930, s: 1.6, c: '#ffb0c8', at: 0.3 },
      { k: 'sticker', a: 'Llega', b: 'completo', x: 800, y: 1220, at: 0.7 }] },
  ],
  final: (c, d) => [
    { at: 0, bg: 'dark', els: [{ k: 'txt', s: 'Las reglas cambian\nsegún el _país_', y: 520, size: 84, tone: 'dark' }, { k: 'icon', name: 'plane', x: 540, y: 950, s: 2, c: '#ffffff', at: 0.3, float: true }] },
    ...(c.carisimo != null ? [{ at: c.carisimo - 0.2, bg: 'lujo', d3: { bottles: [[1, 0, 0, 0.9, 0xf2c46a]], orbit: 0.6, dist: 7, bg: 'oro' }, tone: 'dark', els: [{ k: 'txt', s: 'Si es carísimo:\n_frasquito de viaje_', y: 360, size: 84, tone: 'dark', shadow: true }] }] : []),
    ...H6.final('¿Ya te quitaron un\nperfume en el _aeropuerto_?').map(b => ({ ...b, at: c.quitaron != null ? c.quitaron - 0.3 : d * 0.7 })),
  ],
};
