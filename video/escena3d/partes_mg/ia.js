// ================================================================== PERFUMES CREADOS CON INTELIGENCIA ARTIFICIAL
const BEATS = {
  gancho: (c, d) => [
    { at: 0, bg: 'neon', els: [{ k: 'neon', s: 'PERFUMES', y: 470, size: 130, c: CYAN }, { k: 'neon', s: 'hechos con IA', y: 640, size: 120, c: MAG, serif: true, at: 0.25 },
      { k: 'icon', name: 'chip', x: 540, y: 980, s: 2.6, c: '#7a3cff', at: 0.4, float: true }, { k: 'orbit', names: ['bottle', 'molecule', 'sparkle'], x: 540, y: 980, r: 340, s: 0.9, cols: ['#ff8ad8', '#38f2ff', '#ffd86a'], at: 0.7 }] },
    ...H6.gancho(c, d, {}).slice(1),
  ],
  dato1: (c, d) => [
    H6.dato(1, 'Brasil, _2019_', [{ k: 'icon', name: 'bottle', x: 420, y: 880, s: 2.4, c: '#2bb673', at: 0.3 }, { k: 'icon', name: 'chip', x: 700, y: 860, s: 1.6, c: PURP, at: 0.5 }]),
    { at: c.ibm - 0.3, bg: 'dark', els: [{ k: 'txt', s: 'Casa de fragancias', y: 560, size: 70, tone: 'dark' }, { k: 'txt', s: '+', y: 690, size: 110, tone: 'dark', at: 0.2 }, { k: 'txt', s: '*IBM*', y: 860, size: 160, tone: 'dark', at: 0.3, anim: 'pop' },
      { k: 'sticker', a: 'Philyra', b: 'así se llamaba', x: 540, y: 1100, at: 0.6 }] },
    ...(c.aprendio != null ? [{ at: c.aprendio - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'APRENDIÓ DE', y: 520, size: 100, c: CYAN }, { k: 'rain', name: 'bottle', n: 26, s: 0.4, cols: ['#ff3bd4', '#38f2ff', '#ffd86a'], seed: 5 }, { k: 'txt', s: 'MILES', y: 900, size: 230, color: '#ffffff', anim: 'pop', tone: 'dark', at: 0.15, wt: 900 }, { k: 'neon', s: 'perfumes', y: 1080, size: 110, c: MAG, serif: true, at: 0.4 }] }] : []),
  ],
  dato2: (c, d) => [
    H6.dato(2, 'La IA _no huele_', [{ k: 'icon', name: 'nose', x: 540, y: 880, s: 2.6, c: INK, at: 0.3 }, { k: 'icon', name: 'cross', x: 540, y: 880, s: 2.8, c: RED, at: 0.7 }], { bg: 'paper' }),
    { at: c.formulas - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'ANALIZA', y: 480, size: 120, c: CYAN }, { k: 'txt', s: 'MILES', y: 820, size: 230, color: '#ffffff', anim: 'pop', tone: 'dark', at: 0.15, wt: 900 }, { k: 'neon', s: 'fórmulas', y: 990, size: 110, c: MAG, serif: true, at: 0.4 }] },
    { at: c.combinaciones - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Propone _mezclas_ nuevas', y: 360, size: 80 },
      { k: 'card', x: 170, y: 560, w: 740, h: 640, title: 'SUGERENCIA DE LA IA', rows: [['Salida', 'bergamota'], ['Corazón', '!rosa + té'], ['Fondo', 'almizcle'], ['Público', 'jóvenes']], at: 0.2 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'El perfumista _sigue mandando_', [{ k: 'icon', name: 'crown', x: 540, y: 880, s: 2.6, c: GOLD, at: 0.3 }]),
    { at: c.propone - 0.2, bg: 'collage', els: [{ k: 'paper', x: 540, y: 760, w: 820, h: 660, c: '#f7f2ea', rot: -0.02, tape: true, seed: 6 },
      { k: 'list', items: ['La IA propone', 'Una persona prueba', 'Corrige', 'Y decide'], x: 210, y: 560, size: 56, gap: 130, at: 0, step: 0.45 }] },
    { at: c.herramienta - 0.2, bg: 'lujo', d3: { bottles: [[2, 0, 0, 1, 0xb8a0ff]], orbit: 0.5, dist: 7, bg: 'azul' }, tone: 'dark', els: [{ k: 'txt', s: 'Una _herramienta_,\nno un reemplazo', y: 360, size: 84, tone: 'dark', shadow: true }] },
  ],
  regalo: (c, d) => [
    H6.regalo('Lo que _viene_'),
    { at: c.mapa - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'MAPA DE', y: 480, size: 110, c: CYAN }, { k: 'neon', s: 'los olores', y: 650, size: 120, c: MAG, serif: true, at: 0.2 },
      { k: 'orbit', names: ['molecule', 'leaf', 'heart', 'drop', 'sparkle', 'resin'], x: 540, y: 1000, r: 320, s: 0.8, cols: ['#38f2ff', '#2bb673', '#ff3bd4', '#6fb3d2', '#ffd86a', '#d8a050'], at: 0.3, sp: 0.6 }] },
    { at: c.forma - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'Ve la _forma_...', y: 360, size: 90 }, { k: 'icon', name: 'molecule', x: 330, y: 860, s: 2.2, c: PURP, at: 0.2 }, { k: 'line', x1: 470, y1: 860, x2: 640, y2: 860, at: 0.5 }, { k: 'icon', name: 'nose', x: 760, y: 860, s: 1.8, c: RED, at: 0.7 },
      { k: 'txt', s: '...y predice el *olor*', y: 1180, size: 72, at: 0.8 }] },
    { at: c.internet - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'Mandar _olores_\npor internet', y: 330, size: 88 },
      { k: 'phone', y: 900, s: 0.66, inner: [{ k: 'bubble', s: 'Te mando este olor', x: 420, y: 180, size: 30, me: true }, { k: 'icon', name: 'bottle', x: 230, y: 470, s: 1.8, c: '#ff8ad8', at: 0.4 }, { k: 'smoke', x: 230, y: 700, n: 8, h: 300, c: 'rgba(255,140,220,0.55)' }, { k: 'bubble', s: '¡Huele riquísimo!', x: 40, y: 720, size: 30, at: 1.0 }] }] },
  ],
  final: (c, d) => H6.final('¿Te pondrías un\nperfume hecho con _IA_?', { a: 'Sí o no', b: 'aquí abajo' }),
};
