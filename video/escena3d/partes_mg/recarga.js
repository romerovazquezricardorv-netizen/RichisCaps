// ================================================================== PERFUMES RECARGABLES
const BEATS = {
  gancho: (c, d) => H6.gancho(c, d, { q: 'Perfumes que se\n_recargan_', d3: { bottles: [[0, -0.7, 0, 0.8, 0x9fd6ff], [1, 0.8, 0, 0.8, 0x9fd6ff]], orbit: 0.45, dist: 8 },
    els: [{ k: 'icon', name: 'refill', x: 540, y: 640, s: 1.6, c: '#ffffff', spin: 0.8, at: c.recargar ?? 1.2 }] }),
  dato1: (c, d) => [
    H6.dato(1, 'El impacto está en el _frasco_', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 3.2, c: '#9fd6ff', at: 0.3 }]),
    { at: c.vidrio - 0.2, bg: 'collage', els: [{ k: 'sticker', a: 'Vidrio', x: 300, y: 600, rot: -0.08, s: 1.5 }, { k: 'sticker', a: 'Tapa', x: 760, y: 790, rot: 0.06, s: 1.5, at: (c.tapa ?? 1) - (c.vidrio ?? 0) },
      { k: 'sticker', a: 'Caja', x: 360, y: 1000, rot: 0.04, s: 1.5, at: (c.caja ?? 2) - (c.vidrio ?? 0) }] },
    { at: c.pequeno - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'El líquido, lo _más pequeño_', y: 360, size: 76 },
      { k: 'bars', x: 140, y: 1180, w: 800, h: 620, vals: [6, 3, 1], labels: ['FRASCO', 'CAJA', 'LÍQUIDO'], vlab: ['', '', ''], hi: 2, at: 0.2 }, { k: 'sticker', a: 'Ejemplo', b: 'ilustrativo', x: 830, y: 560, at: 0.8, s: 0.8 }] },
  ],
  dato2: (c, d) => [
    H6.dato(2, 'Venden _recargas_', [{ k: 'icon', name: 'refill', x: 540, y: 880, s: 2.6, c: '#2bb673', at: 0.3, spin: 0.6 }], { bg: 'paper' }),
    { at: c.baratas - 0.2, bg: 'lujo', d3: { bottles: [[1, 0.7, 0, 1.15, 0x9fd6ff], [0, -0.9, 0.3, 0.6, 0x9fd6ff]], orbit: 0.35, dist: 8.5 }, tone: 'dark', els: [{ k: 'txt', s: 'Más grandes,\n_más baratas_ por ml', y: 360, size: 84, tone: 'dark', shadow: true }] },
    { at: (c.otra ?? c.rellenar) - 0.2, bg: 'dark', els: [{ k: 'txt', s: 'No vuelves a pagar', y: 520, size: 76, tone: 'dark' }, { k: 'list', items: ['!Otro frasco', '!Otra caja'], x: 300, y: 760, size: 70, gap: 170, at: 0.2 }] },
  ],
  dato3: (c, d) => [
    H6.dato(3, 'Tiene que estar _hecho_ para eso', [{ k: 'icon', name: 'bottle', x: 540, y: 880, s: 3, c: '#c79bff', at: 0.3 }, { k: 'icon', name: 'check', x: 760, y: 1060, s: 1.2, c: '#2bb673', at: 0.6 }]),
    { at: c.sellada - 0.2, bg: 'neon', els: [{ k: 'neon', s: 'BOMBA SELLADA', y: 520, size: 100, c: MAG }, { k: 'neon', s: 'no la fuerces', y: 700, size: 120, c: CYAN, serif: true, at: 0.3 }, { k: 'icon', name: 'cross', x: 540, y: 1000, s: 2.2, c: '#ff3bd4', at: 0.5 }] },
    ...(c.embudo != null ? [{ at: c.embudo - 0.2, bg: 'paper', els: [{ k: 'txt', s: 'Usa un _embudo_', y: 360, size: 96 }, { k: 'icon', name: 'bottle', x: 540, y: 980, s: 2.6, c: '#c79bff', at: 0.1 },
      { k: 'rain', name: 'drop', n: 8, s: 0.25, cols: ['#c79bff'], seed: 3 }, { k: 'sticker', a: 'Ni una', b: 'gota', x: 800, y: 1220, at: 0.6 }] }] : []),
  ],
  regalo: (c, d) => [
    H6.regalo('El primero, hace _30 años_'),
    { at: c.anio - 0.3, bg: 'dark', els: [{ k: 'num', v: 1992, y: 860, size: 300, dur: 1.0 }, { k: 'circle', x: 540, y: 760, rx: 330, ry: 170, at: 0.8 }, { k: 'txt', s: 'Thierry _Mugler_', y: 1060, size: 84, tone: 'dark', at: (c.mugler ?? 1) - (c.anio ?? 0) }] },
    { at: c.fuentes - 0.2, bg: 'lujo', d3: { bottles: [[3, 0, 0, 1, 0x6a8cff]], orbit: 0.5, dist: 7, bg: 'azul' }, tone: 'dark', els: [{ k: 'txt', s: '_Fuentes_ de perfume\nen las tiendas', y: 360, size: 84, tone: 'dark', shadow: true }, { k: 'rain', name: 'drop', n: 10, s: 0.25, cols: ['#6a8cff', '#9fd6ff'], seed: 7 }] },
    { at: c.adelanto - 0.3, bg: 'paper', els: [{ k: 'txt', s: 'Se adelantó', y: 520, size: 90 }, { k: 'num', v: 30, suf: ' años', y: 860, size: 280, at: 0.2 }, { k: 'circle', x: 540, y: 760, rx: 380, ry: 170, at: 0.8 }] },
  ],
  final: (c, d) => H6.final('¿Tú _recargarías_\ntu perfume?', { a: 'Sí o no', b: 'aquí abajo' }),
};
