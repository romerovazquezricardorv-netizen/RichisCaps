// ------------------------------------------------------------------ plantillas de tomas compartidas (tanda 6)
const H6 = {
  // gancho «Santa Claus»: pregunta → «3 datos» → promesa del regalo al final
  gancho(c, d, o) {
    const b = [{ at: 0, bg: o.bg ?? 'lujo', d3: o.d3 ?? { bottles: [[0, 0, 0, 1]], orbit: 0.45, dist: 7.2 }, tone: 'dark', push: 0.04,
      els: [{ k: 'txt', s: o.q, y: o.qy ?? 360, size: o.qs ?? 86, tone: 'dark', shadow: true, step: 0.05 }, ...(o.els ?? [])] }];
    if (c.tres != null) b.push({ at: c.tres - 0.15, bg: 'dark', els: [
      { k: 'num', v: 3, y: 900, size: 520, dur: 0.4 }, { k: 'txt', s: o.tresTxt ?? '_datos_ que no sabías', y: 1090, size: 80, tone: 'dark', at: 0.2 },
      { k: 'circle', x: 540, y: 740, rx: 250, ry: 270, at: 0.35 }] });
    const tr = c.final ?? c.regalo;
    if (tr != null) b.push({ at: tr - 0.2, bg: 'paper', els: [
      { k: 'txt', s: 'Quédate hasta el _final_', y: 330, size: 78 },
      { k: 'phone', y: 860, s: 0.74, inner: [
        { k: 'txt', s: 'Hay un *regalo*\nal final', x: 230, y: 230, size: 46, tone: 'dark', at: 0.3 },
        { k: 'gift', x: 230, y: 520, s: 1.3, at: 0.5 },
        { k: 'line', x1: 40, y1: 800, x2: 380, y2: 800, at: 0.6, c: RED, lw: 8 }, { k: 'gift', x: 410, y: 800, s: 0.32, at: 1.0 }] },
      { k: 'sticker', a: 'Tu regalo', b: 'te espera', x: 790, y: 1180, rot: -0.07, at: 0.9 }] });
    return b;
  },
  // encabezado de dato: DATO 0n + título + elementos
  dato(n, t, els = [], o = {}) { return { at: o.at ?? 0, bg: o.bg ?? 'paper', tr: o.tr, d3: o.d3, push: 0.06,
    els: [{ k: 'head', lab: o.lab ?? 'DATO', n, of: 3, t, y: o.y ?? 360 }, ...els] }; },
  // el regalo se abre
  regalo(t, els = [], o = {}) { return { at: 0, bg: 'dark', tr: 'zoom', push: 0.05, els: [
    { k: 'gift', x: 540, y: 760, s: 2.2, at: 0, open: 0.55, shake: 2 },
    { k: 'txt', s: 'El _regalo_', y: 360, size: 110, tone: 'dark' },
    { k: 'txt', s: t, y: 1120, size: 64, tone: 'dark', at: 0.7 }, ...els] }; },
  // cierre con pregunta y llamada a comentar
  final(q, o = {}) { return [{ at: 0, bg: o.bg ?? 'collage', tr: 'tear', els: [
    { k: 'paper', x: 540, y: 620, w: 920, h: 520, c: '#f7f2ea', rot: -0.03, tape: true, seed: 8 },
    { k: 'txt', s: q, y: 560, size: 74, w: 820 },
    { k: 'sticker', a: o.a ?? 'Comenta', b: o.b ?? 'aquí abajo', x: 540, y: 1080, rot: 0.05, at: 0.6, s: 1.3 },
    { k: 'gift', x: 860, y: 260, s: 0.8, at: 0.2, open: 0.3 }] }]; },
};
