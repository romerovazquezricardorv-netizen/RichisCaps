// Escena generada con armar_lujo.sh. No editar a mano: se edita partes_lujo/l01_tonka.js
// ================================================================== MOTOR «LUJO» (ilustración 2D oscura y dorada)
// Fondo oscuro con bokeh y rayos de luz, ilustraciones vectoriales con degradados y bordes dorados,
// subtítulos arriba que aparecen palabra por palabra (la palabra que se dice va en negritas).
// Cada beat del guion es SCENES.<escena>(lt, d, cue) → dibuja sobre ctx y devuelve { tint }.
const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const timeline = await (await fetch(Q.get('tl'))).json();
await Promise.all(['500', '600', '700', '800', '900'].map(w => document.fonts.load(`${w} 40px Inter`)));

// ------------------------------------------------------------------ utilidades
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = x => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eOut = x => 1 - Math.pow(1 - clamp(x), 3);
const eIn = x => Math.pow(clamp(x), 3);
const back = (x, c = 1.70158) => { x = clamp(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
function rng(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); };
const rgba = (c, a) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };

const out = document.createElement('canvas'); out.width = W; out.height = H;
let ctx = out.getContext('2d');
const tmpA = document.createElement('canvas'); tmpA.width = W; tmpA.height = H;
const tmpB = document.createElement('canvas'); tmpB.width = W; tmpB.height = H;
function off(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }

// paleta
const GOLD = ['#fff1c2', '#f0cf7a', '#c9963c', '#8a5d1c'];
const CREAM = '#f4e6c8', INK = '#2a1a0e', RED = '#e0453a', WHITE = '#ffffff';
// tintes de fondo (arriba, abajo, color del bokeh)
const TINTS = {
  morado: ['#2a1b33', '#0b0710', '#b58ad6'], oro: ['#33240f', '#0c0804', '#f2c46a'], verde: ['#17261b', '#060b07', '#9fd49a'],
  azul: ['#16202e', '#05080d', '#8fb2e0'], rojo: ['#3a1414', '#0d0505', '#ff8a7a'], cafe: ['#2e1d12', '#0b0705', '#e8b27a'], noche: ['#151827', '#05060c', '#c4c9ff'],
};

function goldGrad(x0, y0, x1, y1, o = 1) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, rgba(GOLD[0], o)); g.addColorStop(0.35, rgba(GOLD[1], o)); g.addColorStop(0.7, rgba(GOLD[2], o)); g.addColorStop(1, rgba(GOLD[3], o)); return g; }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function shadow(blur = 40, oy = 18, a = 0.55) { ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = blur; ctx.shadowOffsetY = oy; }
function noShadow() { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }
function glow(c, b) { ctx.shadowColor = c; ctx.shadowBlur = b; ctx.shadowOffsetY = 0; }

// apariciones: devuelve {a: alpha, s: escala} según el tiempo local y el momento de entrada/salida
function pop(lt, at, dur = 0.45, outAt = Infinity) { const k = (lt - at) / dur; if (k <= 0) return null;
  const o = clamp((outAt - lt) / 0.3); if (o <= 0) return null; return { a: clamp(k * 2.5) * o, s: back(k, 2.2) * lerp(0.85, 1, o) }; }
function at(lt, t0, dur = 0.5) { return clamp((lt - t0) / dur); }
function place(x, y, s, rot, a, f) { if (a <= 0 || s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.globalAlpha *= a; f(); ctx.restore(); }

// ------------------------------------------------------------------ fondo: degradado + bokeh + rayos
const BOKEH = (() => { const r = rng(17), o = []; for (let i = 0; i < 46; i++) o.push({ x: r() * W, y: r() * H, r: 18 + r() * 70, a: 0.05 + r() * 0.16, sp: 6 + r() * 16, ph: r() * 7, z: r() }); return o; })();
const GRAIN = off(W, H, (x) => { const r = rng(5); for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.5 ? `rgba(255,255,255,${0.012 + r() * 0.02})` : `rgba(0,0,0,${0.03 + r() * 0.04})`; x.fillRect(r() * W, r() * H, 2, 2); } });
const VIGN = off(W, H, (x) => { const g = x.createRadialGradient(W / 2, H * 0.48, 300, W / 2, H * 0.48, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.78)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
function background(t, tint, rays = 0, place = null) {
  const [top, bot, bk] = tint;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(0.55, mix(top, bot, 0.6)); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, 760); gl.addColorStop(0, rgba(bk, 0.16)); gl.addColorStop(1, rgba(bk, 0)); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  const bm = place ? 0.5 : 1; if (place && typeof PLACES !== 'undefined' && PLACES[place]) { ctx.save(); PLACES[place](t, tint); ctx.restore(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const b of BOKEH) { const y = ((b.y - t * b.sp) % (H + 200) + H + 200) % (H + 200) - 100; const x = b.x + Math.sin(t * 0.3 + b.ph) * 30;
    const tw = 0.75 + 0.25 * Math.sin(t * 0.8 + b.ph * 3);
    const rg = ctx.createRadialGradient(x, y, b.r * 0.55, x, y, b.r); rg.addColorStop(0, rgba(bk, b.a * tw * bm)); rg.addColorStop(0.85, rgba(bk, b.a * tw * 0.8 * bm)); rg.addColorStop(1, rgba(bk, 0));
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, b.r, 0, 7); ctx.fill(); }
  if (rays > 0) { for (let i = 0; i < 3; i++) { const x0 = 220 + i * 260 + Math.sin(t * 0.2 + i) * 40; const a = rays * (0.07 + 0.04 * Math.sin(t * 0.5 + i * 2));
      const lg = ctx.createLinearGradient(x0, 0, x0 + 300, H * 0.8); lg.addColorStop(0, rgba(bk, a)); lg.addColorStop(1, rgba(bk, 0));
      ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x0 - 40, -50); ctx.lineTo(x0 + 70, -50); ctx.lineTo(x0 + 520, H * 0.85); ctx.lineTo(x0 + 220, H * 0.85); ctx.closePath(); ctx.fill(); } }
  ctx.restore();
  // niebla oscura arriba para que se lean los subtítulos
  const fg = ctx.createLinearGradient(0, 0, 0, 560); fg.addColorStop(0, 'rgba(0,0,0,0.55)'); fg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, W, 560);
}
function sparkles(t, cx, cy, rx, ry, n = 14, seed = 3, c = GOLD[0]) { const r = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = cx + (r() - 0.5) * 2 * rx, y = cy + (r() - 0.5) * 2 * ry, ph = r() * 7, sz = 2 + r() * 4; const a = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 + ph), 3);
    ctx.fillStyle = rgba(c, a * 0.9); ctx.beginPath(); ctx.arc(x, y - (t * 8 + ph * 20) % 40, sz, 0, 7); ctx.fill(); }
  ctx.restore(); }
function dustBurst(lt, t0, x, y, n = 18, c = GOLD[1], seed = 9) { const k = (lt - t0) / 0.9; if (k <= 0 || k >= 1) return; const r = rng(seed);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = r() * 7, d = (60 + r() * 160) * eOut(k); ctx.fillStyle = rgba(c, (1 - k) * 0.9);
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + r() * 4, 0, 7); ctx.fill(); } ctx.restore(); }

// ------------------------------------------------------------------ texto
function text(s, x, y, o = {}) { ctx.save(); ctx.font = `${o.w ?? 800} ${o.size ?? 60}px Inter`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if (o.gold) { const m = o.size ?? 60; ctx.fillStyle = goldGrad(0, y - m / 2, 0, y + m / 2); } else ctx.fillStyle = o.c ?? WHITE;
  if (o.shadow !== false) shadow(o.blur ?? 20, 6, 0.6); ctx.fillText(s, x, y); ctx.restore(); }
function chip(s, x, y, o = {}) { ctx.save(); ctx.font = `700 ${o.size ?? 34}px Inter`; const w = ctx.measureText(s).width + 44, h = (o.size ?? 34) * 1.55;
  shadow(16, 6, 0.5); rr(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg ?? 'rgba(28,18,10,0.92)'; ctx.fill(); noShadow();
  ctx.lineWidth = 3; ctx.strokeStyle = o.border ?? goldGrad(x - w / 2, y - h / 2, x + w / 2, y + h / 2); ctx.stroke();
  ctx.fillStyle = o.c ?? GOLD[1]; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }

// ------------------------------------------------------------------ ilustraciones (todas centradas en 0,0)
const IL = {
  // etiqueta de precio dorada con hilo
  tag(s, o = {}) { const w = o.w ?? 230, h = o.h ?? 130; shadow(30, 14, 0.5);
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 30); ctx.lineTo(0, -h / 2 - 18); ctx.lineTo(w / 2, -h / 2 + 30); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath();
    ctx.fillStyle = goldGrad(-w / 2, -h / 2, w / 2, h / 2); ctx.fill(); noShadow();
    ctx.fillStyle = '#1b1108'; ctx.beginPath(); ctx.arc(0, -h / 2 + 14, 9, 0, 7); ctx.fill();
    if (o.string !== false) { ctx.strokeStyle = 'rgba(240,210,140,0.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -h / 2 + 14); ctx.lineTo(o.sx ?? 0, -h / 2 - (o.sl ?? 260)); ctx.stroke(); }
    ctx.fillStyle = '#2a1708'; ctx.font = `800 ${o.size ?? 56}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 14); },
  // haba tonka: almendra negra y arrugada
  seed(o = {}) { const L = 150, R = 52;
    const hg = ctx.createRadialGradient(0, 0, 20, 0, 0, 230); hg.addColorStop(0, 'rgba(255,190,110,0.22)'); hg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0, 0, 230, 140, 0, 0, 7); ctx.fill();
    shadow(36, 18, 0.6);
    ctx.beginPath(); ctx.moveTo(-L, 0); ctx.bezierCurveTo(-L * 0.7, -R * 1.25, L * 0.6, -R * 1.2, L, -6); ctx.bezierCurveTo(L * 0.7, R * 1.1, -L * 0.6, R * 1.25, -L, 0); ctx.closePath();
    const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#5a3a26'); g.addColorStop(0.45, '#2a180e'); g.addColorStop(1, '#100804'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.save(); ctx.clip(); const r = rng(4);
    for (let i = 0; i < 26; i++) { const x0 = (r() - 0.5) * L * 1.8, y0 = (r() - 0.5) * R * 1.6, len = 30 + r() * 70, a = (r() - 0.5) * 0.9;
      ctx.strokeStyle = r() < 0.5 ? 'rgba(0,0,0,0.4)' : 'rgba(170,120,80,0.32)'; ctx.lineWidth = 2 + r() * 3; ctx.beginPath(); ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x0 + len * 0.3 * Math.cos(a), y0 + (r() - 0.5) * 22, x0 + len * 0.7 * Math.cos(a), y0 + (r() - 0.5) * 22, x0 + len * Math.cos(a), y0 + len * Math.sin(a) * 0.4); ctx.stroke(); }
    const hl = ctx.createLinearGradient(0, -R, 0, -R * 0.2); hl.addColorStop(0, 'rgba(255,225,180,0.35)'); hl.addColorStop(1, 'rgba(255,225,180,0)'); ctx.fillStyle = hl; ctx.fillRect(-L, -R * 1.3, L * 2, R);
    if (o.glow) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,200,110,${0.25 * o.glow})`; ctx.fillRect(-L, -R * 1.3, L * 2, R * 2.6); }
    ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(240,200,140,0.55)'; ctx.stroke(); },
  // plato visto de frente, con cubiertos
  plate() { shadow(40, 20, 0.55); ctx.beginPath(); ctx.ellipse(0, 0, 330, 120, 0, 0, 7); const g = ctx.createLinearGradient(0, -120, 0, 120); g.addColorStop(0, '#f8f1e4'); g.addColorStop(1, '#b9ab95'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.beginPath(); ctx.ellipse(0, -6, 220, 74, 0, 0, 7); const g2 = ctx.createLinearGradient(0, -80, 0, 70); g2.addColorStop(0, '#d9ccb6'); g2.addColorStop(1, '#fbf6ec'); ctx.fillStyle = g2; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = goldGrad(-330, 0, 330, 0); ctx.beginPath(); ctx.ellipse(0, 0, 300, 106, 0, 0, 7); ctx.stroke();
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 400, -20); shadow(20, 10, 0.5); ctx.fillStyle = goldGrad(-20, -200, 20, 200);
      rr(-11, -40, 22, 230, 10); ctx.fill(); if (s < 0) { for (let i = -1; i <= 1; i++) { rr(i * 16 - 5, -150, 10, 120, 5); ctx.fill(); } rr(-26, -60, 52, 30, 12); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(-14, -40); ctx.quadraticCurveTo(-26, -150, 4, -190); ctx.quadraticCurveTo(22, -120, 14, -40); ctx.closePath(); ctx.fill(); } ctx.restore(); } },
  // círculo de prohibido
  ban(o = {}) { const r = o.r ?? 260; ctx.lineWidth = o.lw ?? 34; ctx.strokeStyle = RED; glow('rgba(255,60,40,0.6)', 30);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); noShadow(); },
  // sello rojo con texto
  stamp(s, o = {}) { ctx.font = `900 ${o.size ?? 70}px Inter`; const w = ctx.measureText(s).width + 70, h = (o.size ?? 70) * 1.7; ctx.lineWidth = 10; ctx.strokeStyle = RED; glow('rgba(255,60,40,0.5)', 20);
    rr(-w / 2, -h / 2, w, h, 18); ctx.stroke(); noShadow(); ctx.lineWidth = 3; rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 10); ctx.stroke();
    ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); },
  // frasco genérico de vidrio oscuro con tapa dorada y etiqueta
  bottle(o = {}) { const w = o.w ?? 270, h = o.h ?? 300, liq = o.liq ?? '#4a2814';
    shadow(50, 26, 0.6); ctx.fillStyle = goldGrad(-60, -h / 2 - 130, 60, -h / 2 - 20); rr(-62, -h / 2 - 120, 124, 96, 14); ctx.fill(); noShadow();
    ctx.fillStyle = 'rgba(255,250,230,0.35)'; rr(-50, -h / 2 - 112, 22, 80, 8); ctx.fill();
    ctx.fillStyle = goldGrad(-40, -h / 2 - 30, 40, -h / 2); rr(-44, -h / 2 - 32, 88, 40, 6); ctx.fill();
    shadow(50, 26, 0.6); rr(-w / 2, -h / 2, w, h, 52); const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, mix(liq, '#000000', 0.35)); g.addColorStop(0.3, mix(liq, '#ffffff', 0.12)); g.addColorStop(0.75, liq); g.addColorStop(1, mix(liq, '#000000', 0.55));
    ctx.fillStyle = g; ctx.fill(); noShadow(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,220,160,0.35)'; ctx.stroke();
    ctx.save(); rr(-w / 2, -h / 2, w, h, 52); ctx.clip(); ctx.fillStyle = 'rgba(255,240,210,0.18)'; rr(-w / 2 + 22, -h / 2 + 26, 26, h - 60, 13); ctx.fill(); ctx.restore();
    if (o.label !== false) { const lw = w * 0.62, lh = h * 0.36; shadow(10, 4, 0.4); rr(-lw / 2, -lh / 2 + 18, lw, lh, 10); const lg = ctx.createLinearGradient(0, -lh / 2, 0, lh / 2); lg.addColorStop(0, '#fbf0d6'); lg.addColorStop(1, '#e2cfa6'); ctx.fillStyle = lg; ctx.fill(); noShadow();
      ctx.lineWidth = 2; ctx.strokeStyle = GOLD[2]; rr(-lw / 2 + 7, -lh / 2 + 25, lw - 14, lh - 14, 6); ctx.stroke();
      const L = (o.label ?? 'EAU DE\nPARFUM').split('\n'); ctx.fillStyle = '#3a220f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const fs = o.lsize ?? (L.length > 1 ? 30 : 36);
      ctx.font = `800 ${fs}px Inter`; L.forEach((s, i) => ctx.fillText(s, 0, 18 + (i - (L.length - 1) / 2) * fs * 1.15)); } },
  // frasco antiguo redondo (para 1882)
  flacon(o = {}) { const r = 150; shadow(50, 24, 0.6); ctx.fillStyle = goldGrad(-50, -r - 150, 50, -r - 60); ctx.beginPath(); ctx.ellipse(0, -r - 100, 58, 62, 0, 0, 7); ctx.fill(); noShadow();
    ctx.fillStyle = goldGrad(-30, -r - 50, 30, -r); rr(-30, -r - 50, 60, 56, 6); ctx.fill();
    shadow(50, 24, 0.6); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); const g = ctx.createRadialGradient(-50, -50, 10, 0, 0, r); g.addColorStop(0, '#d6e7c2'); g.addColorStop(0.5, '#7d9a66'); g.addColorStop(1, '#2c3d22'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.lineWidth = 5; ctx.strokeStyle = goldGrad(-r, -r, r, r); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-60, -60, 26, 50, 0.6, 0, 7); ctx.fill();
    shadow(8, 3, 0.4); rr(-90, 10, 180, 84, 8); ctx.fillStyle = '#f3e6c6'; ctx.fill(); noShadow(); ctx.fillStyle = '#3a220f'; ctx.font = '800 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.label ?? '1882', 0, 53); },
  // árbol tropical
  tree(o = {}) { shadow(30, 14, 0.5); const tg = ctx.createLinearGradient(-30, 0, 30, 0); tg.addColorStop(0, '#3a2414'); tg.addColorStop(0.5, '#6b4628'); tg.addColorStop(1, '#2a1a0e'); ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-34, 300); ctx.quadraticCurveTo(-18, 80, -12, -60); ctx.lineTo(14, -60); ctx.quadraticCurveTo(20, 80, 38, 300); ctx.closePath(); ctx.fill(); noShadow();
    const blobs = [[-140, -120, 120], [130, -130, 125], [0, -220, 150], [-60, -60, 110], [80, -50, 110], [-190, -40, 80], [190, -40, 80]];
    for (const [x, y, r] of blobs) { const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 5, x, y, r); g.addColorStop(0, '#5f9a52'); g.addColorStop(0.7, '#2c5a2c'); g.addColorStop(1, '#173018'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(240,200,110,0.25)'; ctx.lineWidth = 4; for (const [x, y, r] of blobs) { ctx.beginPath(); ctx.arc(x, y, r - 2, -2.4, -0.9); ctx.stroke(); } ctx.globalCompositeOperation = 'source-over';
    if (o.pods) { for (const [x, y] of [[-90, 20], [60, 10], [150, -10], [-170, 30]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(0.3); ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.ellipse(0, 0, 16, 30, 0, 0, 7); ctx.fill(); ctx.restore(); } } },
  // molécula de cumarina (anillo de benceno + anillo de pirona con O y =O); p = progreso del trazo
  coumarin(o = {}) { const R = o.R ?? 110, p = o.p ?? 1, c = o.c ?? GOLD[1]; const h = R * Math.sqrt(3) / 2;
    const A = [0, 1, 2, 3, 4, 5].map(i => [-h + R * Math.cos(Math.PI / 6 + i * Math.PI / 3) - 0, R * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
    const B = [0, 1, 2, 3, 4, 5].map(i => [h + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), R * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
    const bonds = []; for (let i = 0; i < 6; i++) bonds.push([A[i], A[(i + 1) % 6]]); for (let i = 0; i < 6; i++) if (i !== 2) bonds.push([B[i], B[(i + 1) % 6]]);
    const dbl = [[A[3], A[4]], [A[5], A[0]], [B[0], B[1]]]; const Ox = B[5], Cc = B[4]; const exo = [Cc[0] + (Cc[0] - h) * 0.75, Cc[1] + (Cc[1]) * 0.75];
    bonds.push([Cc, exo]); dbl.push([Cc, exo]);
    ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = c; glow(rgba(GOLD[1], 0.7), 22); const n = bonds.length;
    bonds.forEach(([a, b], i) => { const k = clamp(p * n - i); if (k <= 0) return; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); });
    if (p >= 1) { ctx.lineWidth = 6; for (const [a, b] of dbl) { const cx = (A[0][0] + B[0][0]) / 2; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const isA = A.includes(a); const ox = (isA ? -h : h), dx = ox - mx, dy = -my; const L = Math.hypot(dx, dy) || 1;
      const sx = (a === Cc ? -(b[1] - a[1]) : dx) / (a === Cc ? Math.hypot(b[0] - a[0], b[1] - a[1]) : L) * 18, sy = (a === Cc ? (b[0] - a[0]) : dy) / (a === Cc ? Math.hypot(b[0] - a[0], b[1] - a[1]) : L) * 18;
      ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], 0.18) + sx, lerp(a[1], b[1], 0.18) + sy); ctx.lineTo(lerp(a[0], b[0], 0.82) + sx, lerp(a[1], b[1], 0.82) + sy); ctx.stroke(); } }
    noShadow(); const atoms = [...A, ...B.filter(q => !A.some(a => Math.hypot(a[0] - q[0], a[1] - q[1]) < 1))];
    for (const q of atoms) { if (q === Ox) continue; const k = clamp(p * 1.4 - 0.2); ctx.fillStyle = rgba(GOLD[0], k); ctx.beginPath(); ctx.arc(q[0], q[1], 13, 0, 7); ctx.fill(); }
    if (p > 0.6) { for (const q of [Ox, exo]) { ctx.fillStyle = '#1a0f08'; ctx.beginPath(); ctx.arc(q[0], q[1], 34, 0, 7); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#ff9a7a'; ctx.stroke();
      ctx.fillStyle = '#ffb59a'; ctx.font = '800 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('O', q[0], q[1] + 2); } } },
  // matraz de laboratorio con burbujas
  flask(o = {}, t = 0) { const liq = o.liq ?? '#e0a040'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); ctx.moveTo(-40, -230); ctx.lineTo(-40, -90); ctx.lineTo(-180, 160); ctx.quadraticCurveTo(-200, 200, -150, 205); ctx.lineTo(150, 205); ctx.quadraticCurveTo(200, 200, 180, 160); ctx.lineTo(40, -90); ctx.lineTo(40, -230); ctx.closePath(); };
    shadow(40, 20, 0.5); path(); ctx.fillStyle = 'rgba(200,220,240,0.10)'; ctx.fill(); noShadow();
    ctx.save(); path(); ctx.clip(); const ly = 40 + Math.sin(t * 2) * 4; const g = ctx.createLinearGradient(0, ly, 0, 205); g.addColorStop(0, rgba(liq, 0.95)); g.addColorStop(1, rgba(mix(liq, '#000000', 0.4), 0.95)); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-220, ly); for (let x = -220; x <= 220; x += 20) ctx.lineTo(x, ly + Math.sin(x * 0.04 + t * 4) * 5); ctx.lineTo(220, 260); ctx.lineTo(-220, 260); ctx.fill();
    const r = rng(8); for (let i = 0; i < 14; i++) { const bx = (r() - 0.5) * 240, sp = 40 + r() * 60, ph = r() * 3; const by = 200 - ((t * sp + ph * 80) % 170); const s = 4 + r() * 8; ctx.strokeStyle = 'rgba(255,245,220,0.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(bx * (by > ly ? 1 : 0.2), by, s, 0, 7); if (by > ly) ctx.stroke(); }
    ctx.restore(); path(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(235,245,255,0.75)'; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.22)'; rr(-120, 60, 18, 120, 9); ctx.fill();
    ctx.fillStyle = goldGrad(-50, -250, 50, -225); rr(-52, -250, 104, 24, 8); ctx.fill(); },
  // tarjeta oscura con borde dorado y un dibujo dentro + etiqueta abajo
  card(draw, label, o = {}) { const s = o.size ?? 200; shadow(30, 14, 0.55); rr(-s / 2, -s / 2, s, s, 26); const g = ctx.createLinearGradient(0, -s / 2, 0, s / 2); g.addColorStop(0, '#2b1d12'); g.addColorStop(1, '#140c07'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.lineWidth = 5; ctx.strokeStyle = goldGrad(-s / 2, -s / 2, s / 2, s / 2); ctx.stroke(); ctx.save(); rr(-s / 2, -s / 2, s, s, 26); ctx.clip(); draw(s); ctx.restore();
    if (label) { ctx.save(); ctx.translate(0, s / 2 + 44); chip(label, 0, 0, { size: 32 }); ctx.restore(); } },
  vanillaPod() { ctx.save(); ctx.rotate(-0.6); const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#5a3a22'); g.addColorStop(1, '#1e120a'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(0, -24, 80, -4); ctx.quadraticCurveTo(0, 20, -80, 0); ctx.fill(); ctx.strokeStyle = 'rgba(200,150,90,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -10, 74, -3); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#f6eed2'; for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(30, -40); ctx.rotate(i * 1.256); ctx.beginPath(); ctx.ellipse(0, -18, 10, 20, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.fillStyle = '#e8c860'; ctx.beginPath(); ctx.arc(30, -40, 8, 0, 7); ctx.fill(); },
  almond() { for (const [x, y, r] of [[-26, 10, -0.4], [28, -6, 0.5]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); const g = ctx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, '#e2b07a'); g.addColorStop(1, '#9a6234'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, -50); ctx.bezierCurveTo(34, -20, 30, 40, 0, 48); ctx.bezierCurveTo(-30, 40, -34, -20, 0, -50); ctx.fill(); ctx.strokeStyle = 'rgba(90,50,20,0.5)'; ctx.lineWidth = 2; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 8, -34); ctx.quadraticCurveTo(i * 14, 0, i * 8, 36); ctx.stroke(); } ctx.restore(); } },
  hay() { ctx.strokeStyle = '#e8c66a'; ctx.lineCap = 'round'; const r = rng(12); for (let i = 0; i < 34; i++) { ctx.lineWidth = 3 + r() * 2; ctx.strokeStyle = r() < 0.5 ? '#e8c66a' : '#b8913a'; const x = (r() - 0.5) * 120; ctx.beginPath(); ctx.moveTo(x * 0.4, 60); ctx.quadraticCurveTo(x * 0.6, 0, x + (r() - 0.5) * 30, -60 - r() * 10); ctx.stroke(); }
    ctx.fillStyle = '#8a5a2a'; rr(-40, 14, 80, 16, 6); ctx.fill(); },
  lavender() { ctx.strokeStyle = '#6f9a5a'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const a of [-0.25, 0, 0.25]) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 80); ctx.lineTo(0, -40); ctx.stroke();
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#9a7ad6' : '#b89af0'; ctx.beginPath(); ctx.ellipse((i % 2 ? 6 : -6), -40 - i * 11, 8, 10, 0, 0, 7); ctx.fill(); } ctx.restore(); } },
  moss() { const r = rng(21); for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * 140, y = 20 + (r() - 0.5) * 60 - Math.abs(x) * 0.1; const g = ctx.createRadialGradient(x - 4, y - 6, 2, x, y, 22); g.addColorStop(0, '#9cc47a'); g.addColorStop(1, '#3a5a2a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 14 + r() * 12, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#5a4a36'; rr(-80, 46, 160, 20, 8); ctx.fill(); },
  barberPole(t = 0) { const w = 90, h = 380; shadow(30, 14, 0.5); ctx.fillStyle = goldGrad(-60, -h / 2 - 50, 60, -h / 2); rr(-62, -h / 2 - 40, 124, 44, 20); rr(-62, h / 2 - 4, 124, 44, 20); ctx.fill(); noShadow();
    ctx.save(); rr(-w / 2, -h / 2, w, h, 20); ctx.clip(); ctx.fillStyle = '#f4f0ea'; ctx.fillRect(-w / 2, -h / 2, w, h); for (let i = -6; i < 10; i++) { const y = i * 70 + (t * 60) % 70; ctx.fillStyle = i % 2 ? '#c83a32' : '#2f4f9a';
      ctx.beginPath(); ctx.moveTo(-w / 2, y - h / 2); ctx.lineTo(w / 2, y - h / 2 - 60); ctx.lineTo(w / 2, y - h / 2 - 32); ctx.lineTo(-w / 2, y - h / 2 + 28); ctx.fill(); }
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, 'rgba(0,0,0,0.45)'); g.addColorStop(0.4, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore(); },
  liver() { shadow(30, 14, 0.5); ctx.beginPath(); ctx.moveTo(-170, -40); ctx.bezierCurveTo(-150, -130, 60, -150, 170, -90); ctx.bezierCurveTo(200, -60, 150, -20, 100, 0); ctx.bezierCurveTo(40, 40, -10, 120, -80, 110); ctx.bezierCurveTo(-170, 100, -190, 20, -170, -40); ctx.closePath();
    const g = ctx.createRadialGradient(-40, -70, 10, 0, 0, 220); g.addColorStop(0, '#d0645a'); g.addColorStop(0.6, '#8e2e2a'); g.addColorStop(1, '#4a1210'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.strokeStyle = 'rgba(255,190,170,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-20, -120); ctx.quadraticCurveTo(-10, -40, -40, 40); ctx.stroke(); ctx.fillStyle = 'rgba(255,220,200,0.25)'; ctx.beginPath(); ctx.ellipse(-80, -70, 50, 20, -0.3, 0, 7); ctx.fill(); },
  mouse() { ctx.fillStyle = '#e9e2d8'; shadow(20, 10, 0.5); ctx.beginPath(); ctx.ellipse(0, 0, 90, 56, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(86, -12, 46, 36, -0.2, 0, 7); ctx.fill(); noShadow();
    ctx.fillStyle = '#f2b6b0'; ctx.beginPath(); ctx.arc(70, -52, 22, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(126, -4, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#1a1010'; ctx.beginPath(); ctx.arc(100, -20, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#f2b6b0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-88, 10); ctx.bezierCurveTo(-150, 40, -160, -40, -200, -10); ctx.stroke(); },
  doc(o = {}) { const w = 300, h = 380; shadow(30, 16, 0.55); rr(-w / 2, -h / 2, w, h, 16); ctx.fillStyle = '#f6efe0'; ctx.fill(); noShadow(); ctx.fillStyle = '#2a1a0e'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.title ?? 'FDA', 0, -h / 2 + 56);
    ctx.fillStyle = 'rgba(60,40,20,0.35)'; for (let i = 0; i < 7; i++) rr(-w / 2 + 34, -h / 2 + 110 + i * 32, (i % 3 === 2 ? 150 : 232), 12, 6), ctx.fill();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(w / 2 - 20, -h / 2 + 20, 42, 0, 7); ctx.fill(); ctx.fillStyle = WHITE; ctx.font = '900 54px Inter'; ctx.fillText('!', w / 2 - 20, -h / 2 + 22); },
  scale(tilt = 0, left, right) { const bw = 330; shadow(30, 14, 0.5); ctx.fillStyle = goldGrad(-20, -260, 20, 300); rr(-12, -250, 24, 520, 10); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 280, 150, 26, 0, 0, 7); ctx.fill(); noShadow();
    ctx.save(); ctx.translate(0, -240); ctx.rotate(tilt); ctx.fillStyle = goldGrad(-bw, -8, bw, 8); rr(-bw, -9, bw * 2, 18, 9); ctx.fill(); ctx.fillStyle = GOLD[0]; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill();
    for (const [sx, item] of [[-1, left], [1, right]]) { const px = sx * (bw - 20); ctx.save(); ctx.translate(px, 0); ctx.rotate(-tilt); ctx.strokeStyle = 'rgba(240,210,140,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, 260); ctx.moveTo(0, 0); ctx.lineTo(120, 260); ctx.stroke();
      ctx.fillStyle = goldGrad(-140, 250, 140, 280); ctx.beginPath(); ctx.ellipse(0, 266, 140, 22, 0, 0, 7); ctx.fill(); if (item) { ctx.save(); ctx.translate(0, 250); item(); ctx.restore(); } ctx.restore(); }
    ctx.restore(); },
  cinnamon(o = {}) { const c = o.c ?? '#a0522d'; for (const [dx, dy, r] of [[-30, 0, -0.08], [26, 10, 0.06]]) { ctx.save(); ctx.translate(dx, dy); ctx.rotate(r); shadow(20, 10, 0.5); const g = ctx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, mix(c, '#000000', 0.4)); g.addColorStop(0.5, mix(c, '#ffffff', 0.15)); g.addColorStop(1, mix(c, '#000000', 0.5));
    ctx.fillStyle = g; rr(-28, -170, 56, 340, 26); ctx.fill(); noShadow(); ctx.strokeStyle = mix(c, '#000000', 0.5); ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20, -140 + i * 55); ctx.lineTo(20, -130 + i * 55); ctx.stroke(); }
    ctx.fillStyle = mix(c, '#000000', 0.3); ctx.beginPath(); ctx.ellipse(0, -170, 28, 12, 0, 0, 7); ctx.fill(); ctx.strokeStyle = mix(c, '#ffffff', 0.3); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -170, 12, 0.5, 5.5); ctx.stroke(); ctx.restore(); } },
  bun() { shadow(36, 18, 0.55); ctx.beginPath(); ctx.ellipse(0, 0, 190, 150, 0, 0, 7); const g = ctx.createRadialGradient(-40, -50, 10, 0, 0, 200); g.addColorStop(0, '#e6a564'); g.addColorStop(0.7, '#a8622c'); g.addColorStop(1, '#6a3814'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.strokeStyle = '#5a2a0e'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); for (let a = 0; a < Math.PI * 7; a += 0.1) { const r = 10 + a * 7.6; const x = Math.cos(a) * r * 1.15, y = Math.sin(a) * r * 0.9; a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,240,0.85)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-150, -40); ctx.bezierCurveTo(-60, -110, 20, 40, 150, -50); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-120, 60); ctx.bezierCurveTo(-30, 0, 40, 110, 130, 40); ctx.stroke(); },
  meter(v, o = {}) { const w = o.w ?? 70, h = o.h ?? 300; rr(-w / 2, -h / 2, w, h, w / 2); ctx.fillStyle = 'rgba(20,12,6,0.9)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = goldGrad(0, -h / 2, 0, h / 2); ctx.stroke();
    const fh = (h - 16) * clamp(v); ctx.save(); rr(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, (w - 16) / 2); ctx.clip(); const g = ctx.createLinearGradient(0, h / 2, 0, -h / 2); g.addColorStop(0, '#6fd08a'); g.addColorStop(0.55, '#f2c94c'); g.addColorStop(1, RED); ctx.fillStyle = g; ctx.fillRect(-w / 2, h / 2 - 8 - fh, w, fh); ctx.restore();
    if (o.limit != null) { const y = h / 2 - 8 - (h - 16) * o.limit; ctx.setLineDash([12, 8]); ctx.strokeStyle = WHITE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w / 2 - 30, y); ctx.lineTo(w / 2 + 30, y); ctx.stroke(); ctx.setLineDash([]); } },
  box(o = {}, hi = 0) { const w = 440, h = 560; shadow(40, 20, 0.55); rr(-w / 2, -h / 2, w, h, 14); const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#20140c'); g.addColorStop(0.5, '#3a2616'); g.addColorStop(1, '#1a100a'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.lineWidth = 4; ctx.strokeStyle = goldGrad(-w / 2, -h / 2, w / 2, h / 2); rr(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 8); ctx.stroke();
    ctx.fillStyle = goldGrad(0, -h / 2 + 50, 0, -h / 2 + 110); ctx.font = '800 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.title ?? 'EAU DE PARFUM', 0, -h / 2 + 80);
    ctx.font = '600 22px Inter'; ctx.textAlign = 'left'; const lines = o.lines ?? ['INGREDIENTS:', 'ALCOHOL DENAT., PARFUM', '(FRAGRANCE), AQUA (WATER),', 'LIMONENE, LINALOOL,', 'COUMARIN, CITRAL,', 'GERANIOL, CITRONELLOL,', 'BENZYL BENZOATE.'];
    lines.forEach((s, i) => { const y = -40 + i * 38; ctx.fillStyle = 'rgba(240,225,190,0.82)'; ctx.fillText(s, -w / 2 + 40, y);
      if (s.includes('COUMARIN') && hi > 0) { const x0 = -w / 2 + 40 + ctx.measureText(s.slice(0, s.indexOf('COUMARIN'))).width, ww = ctx.measureText('COUMARIN').width; ctx.save(); ctx.globalAlpha *= hi; ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 4; glow(rgba(GOLD[1], 0.9), 18); rr(x0 - 8, y - 18, ww + 16, 36, 8); ctx.stroke(); ctx.fillStyle = GOLD[0]; ctx.fillText('COUMARIN', x0, y); ctx.restore(); } }); },
  magnifier() { ctx.lineWidth = 16; ctx.strokeStyle = goldGrad(-100, -100, 100, 100); shadow(24, 12, 0.5); ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(80, 80); ctx.lineTo(190, 190); ctx.stroke(); noShadow();
    ctx.fillStyle = 'rgba(200,230,255,0.12)'; ctx.beginPath(); ctx.arc(0, 0, 102, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(-40, -46, 30, 14, -0.7, 0, 7); ctx.fill(); },
  check(c = '#6fd08a') { ctx.fillStyle = 'rgba(20,12,6,0.9)'; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = goldGrad(-46, -46, 46, 46); ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-5, 16); ctx.lineTo(22, -16); ctx.stroke(); },
  cross() { ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.lineCap = 'round'; glow('rgba(255,60,40,0.6)', 20); ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); noShadow(); },
  bubble() { shadow(24, 10, 0.5); rr(-150, -80, 300, 160, 40); ctx.fillStyle = '#f6efe0'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-60, 70); ctx.lineTo(-100, 130); ctx.lineTo(-10, 78); ctx.fill(); noShadow();
    ctx.fillStyle = '#3a220f'; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(i * 60, 0, 16, 0, 7); ctx.fill(); } },
  // medallón claro detrás de algo oscuro
  medal(r = 260) { shadow(40, 18, 0.55); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 10, 0, 0, r); g.addColorStop(0, '#fbf0d6'); g.addColorStop(0.7, '#e2c995'); g.addColorStop(1, '#b38a4a'); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.lineWidth = 10; ctx.strokeStyle = goldGrad(-r, -r, r, r); ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,80,30,0.5)'; ctx.beginPath(); ctx.arc(0, 0, r - 22, 0, 7); ctx.stroke(); },
  rash() { ctx.fillStyle = '#e4b48e'; shadow(20, 10, 0.5); rr(-200, -70, 400, 140, 70); ctx.fill(); noShadow(); const r = rng(31); for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(220,60,50,${0.35 + r() * 0.4})`; ctx.beginPath(); ctx.arc((r() - 0.5) * 300, (r() - 0.5) * 90, 6 + r() * 10, 0, 7); ctx.fill(); } },
};

// ------------------------------------------------------------------ subtítulos arriba (palabra por palabra)
const CAP = { y: 300, size: 62, maxW: 860, lh: 1.25 };
const WORDS = []; timeline.beats.forEach((b, bi) => { const ks = Object.values(b.cues || {}); for (const [w, s, e] of (b.words || [])) WORDS.push({ w, s, e, bi, key: ks.some(k => Math.abs(k - s) < 0.03) }); });
const CHUNKS = (() => { const o = []; let cur = [];
  const fin = w => /[.?!:…]$/.test(w.w) || /,$/.test(w.w);
  WORDS.forEach((w, i) => { cur.push(w); const nxt = WORDS[i + 1]; const len = cur.map(x => x.w).join(' ').length;
    if (!nxt || nxt.bi !== w.bi || (fin(w) && len > 8) || len > 30 || (nxt && nxt.s - w.e > 0.45)) { o.push(cur); cur = []; } });
  return o; })();
function captions(t) {
  let ch = null, ci = -1; for (let k = 0; k < CHUNKS.length; k++) { const c = CHUNKS[k]; const nx = CHUNKS[k + 1]; const end = Math.min(nx ? nx[0].s - 0.04 : Infinity, c[c.length - 1].e + 0.9);
    if (t >= c[0].s - 0.06 && t < end) { ch = c; ci = k; break; } }
  if (!ch) return; ctx.save(); ctx.textBaseline = 'alphabetic';
  // acomodo en renglones (medido en negritas para que no brinque)
  ctx.font = `800 ${CAP.size}px Inter`; const sp = CAP.size * 0.28; const lines = [[]]; let lw = 0;
  for (const w of ch) { const wd = ctx.measureText(w.w).width; if (lines[lines.length - 1].length && lw + sp + wd > CAP.maxW) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ w, wd }); lw += (lw ? sp : 0) + wd; }
  const y0 = CAP.y - (lines.length - 1) * CAP.size * CAP.lh / 2;
  lines.forEach((ln, li) => { const tot = ln.reduce((a, b) => a + b.wd, 0) + sp * (ln.length - 1); let x = W / 2 - tot / 2; const y = y0 + li * CAP.size * CAP.lh;
    for (const { w, wd } of ln) { const p = clamp((t - w.s + 0.05) / 0.16); if (p > 0) { const cur = t >= w.s - 0.02 && t < Math.max(w.e, w.s + 0.18) + 0.06;
        ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y + (1 - eOut(p)) * 16);
        ctx.font = `${cur ? 800 : 600} ${CAP.size}px Inter`; const real = ctx.measureText(w.w).width; const dx = (wd - real) / 2;
        if (w.key && cur) { ctx.save(); ctx.globalAlpha = p * 0.9; rr(dx - 12, -CAP.size * 0.86, real + 24, CAP.size * 1.12, 12); ctx.fillStyle = 'rgba(40,26,10,0.55)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = rgba(GOLD[1], 0.9); ctx.stroke(); ctx.restore(); }
        shadow(18, 4, 0.75); ctx.fillStyle = cur ? WHITE : 'rgba(236,228,214,0.78)'; ctx.fillText(w.w, dx, 0); ctx.restore(); }
      x += wd + sp; } });
  ctx.restore(); }

// ------------------------------------------------------------------ bucle principal
const SCENES = {};
const TR = 0.45;
function beatIdx(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return i; }
function cuesOf(b) { const c = {}; for (const [k, v] of Object.entries(b.cues || {})) c[k] = v - b.start; return c; }
function drawBeat(i, t, c2) { const b = timeline.beats[i]; const lt = t - b.start; const prev = ctx; ctx = c2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const f = SCENES[b.scene]; let r = {}; const tint = TINTS[(f && f.tint) || 'morado'];
  background(t, tint, (f && f.rays) || 0, f && f.place);
  const z = 1 + 0.035 * clamp(lt / Math.max(1, b.end - b.start)); ctx.save(); ctx.translate(W / 2, H * 0.58); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.58);
  if (f) r = f(lt, b.end - b.start, cuesOf(b), t) || {}; ctx.restore(); ctx = prev; return r; }

window.renderAt = t => {
  ctx = out.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const i = beatIdx(t); const b = timeline.beats[i]; const lt = t - b.start;
  if (i > 0 && lt < TR) { const k = ease(lt / TR);
    drawBeat(i - 1, t, tmpA.getContext('2d')); drawBeat(i, t, tmpB.getContext('2d'));
    const kind = (SCENES[b.scene] && SCENES[b.scene].tr) || 'fade'; ctx.globalAlpha = 1;
    if (kind === 'push') { ctx.drawImage(tmpA, -k * W, 0); ctx.drawImage(tmpB, (1 - k) * W, 0); }
    else if (kind === 'rise') { ctx.drawImage(tmpA, 0, -k * H * 0.25); ctx.save(); ctx.globalAlpha = clamp(k * 1.6); ctx.drawImage(tmpB, 0, (1 - k) * H * 0.5); ctx.restore(); }
    else if (kind === 'iris') { ctx.drawImage(tmpA, 0, 0); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H * 0.55, k * 1250, 0, 7); ctx.clip(); ctx.drawImage(tmpB, 0, 0); ctx.restore();
      ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = rgba(GOLD[1], 1 - k); ctx.beginPath(); ctx.arc(W / 2, H * 0.55, k * 1250, 0, 7); ctx.stroke(); ctx.restore(); }
    else if (kind === 'sweep') { ctx.drawImage(tmpA, 0, 0); const x = lerp(-500, W + 500, k); ctx.save(); ctx.beginPath(); ctx.moveTo(-600, 0); ctx.lineTo(x + 250, 0); ctx.lineTo(x - 250, H); ctx.lineTo(-600, H); ctx.closePath(); ctx.clip(); ctx.drawImage(tmpB, 0, 0); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(x - 120, 0, x + 120, 0); g.addColorStop(0, 'rgba(255,210,120,0)'); g.addColorStop(0.5, 'rgba(255,210,120,0.45)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x + 130, 0); ctx.lineTo(x + 370, 0); ctx.lineTo(x - 130, H); ctx.lineTo(x - 370, H); ctx.closePath(); ctx.fill(); ctx.restore(); }
    else { ctx.drawImage(tmpA, 0, 0); ctx.save(); ctx.globalAlpha = k; const s = lerp(1.06, 1, k); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(tmpB, -W / 2, -H / 2); ctx.restore(); } }
  else { drawBeat(i, t, tmpB.getContext('2d')); ctx.drawImage(tmpB, 0, 0); }
  ctx.globalAlpha = 1; ctx.drawImage(VIGN, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(GRAIN, 0, 0);
  captions(t);
  return out.toDataURL('image/jpeg', 0.93);
};
// ================================================================== LUGARES E ILUSTRACIONES EXTRA (estilo lujo)
// Ayudas compartidas para las escenas
function kf(lt, keys, dur = 0.6) { let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t0, nv] = keys[i]; if (t0 == null || !Number.isFinite(t0)) continue; const k = ease((lt - t0) / dur); if (k <= 0) break;
    v = Array.isArray(v) ? v.map((x, j) => lerp(x, nv[j], k)) : lerp(v, nv, k); }
  return v; }
// S(tinte, rayos, escena, {place, tr}) — place: fondo de lugar; tr: transición de entrada (fade, push, rise, iris, sweep)
const S = (tint, rays, fn, o = {}) => Object.assign(fn, { tint, rays, place: o.place, tr: o.tr });
const sw = (lt, t0, amp = 0.12) => Math.sin((lt - t0) * 3.2) * amp * Math.exp(-Math.max(0, lt - t0) * 1.2);   // balanceo que se calma
const bob = (t, a = 8, f = 1.4, ph = 0) => Math.sin(t * f + ph) * a;
const C = (c, k, def) => c[k] ?? def;
// aparece con pop y lo dibuja (atajo)
function show(lt, t0, x, y, s, f, o = {}) { const p = pop(lt, t0, o.dur ?? 0.45, o.out ?? Infinity); if (p) place(x, y, s * p.s, o.rot ?? 0, p.a * (o.a ?? 1), f); return p; }

// ------------------------------------------------------------------ fondos de lugares
function vgrad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => g.addColorStop(k, c)); return g; }
function stars(t, n = 70, ymax = 1100, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * ymax, s = 1 + r() * 2.2, a = 0.35 + 0.45 * Math.sin(t * (1 + r() * 2) + r() * 7);
  ctx.fillStyle = `rgba(255,245,220,${clamp(a)})`; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } }
function moon(x, y, r, c = '#fff3d0') { const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 4); g.addColorStop(0, rgba(c, 0.35)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 7); ctx.fill();
  const g2 = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r); g2.addColorStop(0, '#fffaf0'); g2.addColorStop(1, c); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function sea(t, y0, top, bot, rx = 780, rc = '#ffe7a8') { ctx.fillStyle = vgrad(y0, H, [[0, top], [1, bot]]); ctx.fillRect(0, y0, W, H - y0);
  const r = rng(6); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) { const yy = y0 + 6 + Math.pow(r(), 1.6) * (H - y0); const spread = 30 + (yy - y0) * 0.35; const x = rx + (r() - 0.5) * spread * 2 + Math.sin(t * 1.5 + i) * 8; const w = 20 + r() * 60 * (1 + (yy - y0) / 400);
    ctx.fillStyle = rgba(rc, (0.12 + r() * 0.3) * (0.6 + 0.4 * Math.sin(t * 2 + i * 1.7))); ctx.fillRect(x - w / 2, yy, w, 2 + (yy - y0) / 220); }
  ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) { const yy = y0 + 20 + i * i * 2.4; ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, yy + Math.sin(x * 0.02 + t * 1.2 + i) * (2 + i * 0.4)); ctx.stroke(); } }
function rimFill(path, fill, rim = 'rgba(255,200,120,0.35)', lw = 3) { path(); ctx.fillStyle = fill; ctx.fill(); ctx.save(); path(); ctx.clip(); ctx.strokeStyle = rim; ctx.lineWidth = lw * 2; path(); ctx.stroke(); ctx.restore(); }
function windows(x, y, w, h, cols, rows, seed, t) { const r = rng(seed); for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { if (r() < 0.35) continue; const on = r() < 0.75;
  ctx.fillStyle = on ? `rgba(255,${190 + r() * 40},${110 + r() * 40},${0.55 + 0.25 * Math.sin(t * 0.5 + i + j)})` : 'rgba(40,40,60,0.6)'; ctx.fillRect(x + 12 + i * (w - 24) / cols, y + 14 + j * (h - 28) / rows, (w - 24) / cols - 10, (h - 28) / rows - 12); } }
function lampGlow(x, y, r = 120, c = '#ffcf7a', a = 0.5) { const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function flame(x, y, s, t, ph = 0) { const f = 1 + 0.12 * Math.sin(t * 13 + ph) + 0.08 * Math.sin(t * 7.3 + ph * 2); lampGlow(x, y - 10 * s, 70 * s * f, '#ffb347', 0.45);
  ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(x, y - 34 * s * f); ctx.quadraticCurveTo(x + 11 * s, y - 8 * s, x, y); ctx.quadraticCurveTo(x - 11 * s, y - 8 * s, x, y - 34 * s * f); ctx.fill(); }

const PLACES = {
  mar(t) { ctx.fillStyle = vgrad(0, 1180, [[0, '#070b18'], [0.6, '#16213e'], [1, '#33466c']]); ctx.fillRect(0, 0, W, 1180); stars(t, 80, 1000);
    moon(780, 640, 62); sea(t, 1180, '#16233c', '#04070e'); },
  puerto(t) { PLACES.mar(t); const r = rng(9); ctx.fillStyle = '#05070d'; for (let i = 0; i < 26; i++) { const x = i * 44, h = 10 + r() * 40; ctx.fillRect(x, 1180 - h, 40, h); }
    for (let i = 0; i < 16; i++) lampGlow(r() * W, 1170 - r() * 30, 26, '#ffcf7a', 0.6);
    ctx.fillStyle = '#1a120c'; ctx.fillRect(0, 1660, 420, 34); for (let i = 0; i < 5; i++) { ctx.fillRect(30 + i * 90, 1660, 22, 300); } lampGlow(400, 1600, 160, '#ffbf6a', 0.4); },
  india(t) { ctx.fillStyle = vgrad(0, 1250, [[0, '#14081a'], [0.55, '#4a2033'], [0.85, '#b5583a'], [1, '#e8a25a']]); ctx.fillRect(0, 0, W, 1250);
    moon(540, 1230, 120, '#ffc27a'); const dark = '#170a10';
    const pal = () => { ctx.beginPath(); ctx.moveTo(140, 1250); ctx.lineTo(140, 1060); ctx.lineTo(380, 1060); ctx.lineTo(380, 980); ctx.quadraticCurveTo(380, 820, 540, 760); ctx.quadraticCurveTo(700, 820, 700, 980); ctx.lineTo(700, 1060); ctx.lineTo(940, 1060); ctx.lineTo(940, 1250); ctx.closePath(); };
    rimFill(pal, dark); ctx.fillStyle = dark; ctx.fillRect(536, 700, 8, 64); for (const x of [90, 990]) { ctx.fillRect(x - 16, 860, 32, 390); ctx.beginPath(); ctx.arc(x, 860, 26, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 2, 800, 4, 40); }
    for (const x of [260, 820]) { ctx.beginPath(); ctx.arc(x, 1060, 60, Math.PI, 0); ctx.fill(); }
    for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(255,190,110,0.5)'; ctx.beginPath(); ctx.roundRect(430 + i * 32, 1130, 16, 50, [8, 8, 0, 0]); ctx.fill(); }
    ctx.fillStyle = vgrad(1250, H, [[0, '#3a1a20'], [1, '#08040a']]); ctx.fillRect(0, 1250, W, H - 1250);
    ctx.save(); ctx.globalAlpha = 0.25; ctx.translate(0, 2500); ctx.scale(1, -1); rimFill(pal, '#e8a25a'); ctx.restore(); },
  taller(t) { ctx.fillStyle = '#140c08'; ctx.fillRect(0, 0, W, H); const r = rng(13);
    for (let i = 0; i < 12; i++) { ctx.fillStyle = `rgba(${70 + r() * 30},${45 + r() * 15},${25},${0.55})`; ctx.fillRect(i * 92, 0, 88, H); }
    ctx.fillStyle = '#0b0604'; ctx.beginPath(); ctx.roundRect(700, 520, 300, 520, [150, 150, 0, 0]); ctx.fill(); ctx.fillStyle = vgrad(520, 1040, [[0, '#ffe2a0'], [1, '#c9873a']]); ctx.beginPath(); ctx.roundRect(720, 540, 260, 480, [130, 130, 0, 0]); ctx.fill();
    ctx.strokeStyle = '#0b0604'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(850, 540); ctx.lineTo(850, 1020); ctx.moveTo(720, 760); ctx.lineTo(980, 760); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,200,120,0.10)'; ctx.beginPath(); ctx.moveTo(720, 560); ctx.lineTo(980, 560); ctx.lineTo(500, 1900); ctx.lineTo(-200, 1900); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#0d0805'; ctx.fillRect(0, 1640, W, 300); const cols = ['#8a2432', '#1f5a6a', '#b07a2a', '#5a2a6a'];
    for (let i = 0; i < 4; i++) { ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.roundRect(40 + i * 120, 1560, 110, 90, 20); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(40 + i * 120, 1600, 110, 50); } },
  escocia(t) { ctx.fillStyle = vgrad(0, 1300, [[0, '#0a0f14'], [0.7, '#24343a'], [1, '#56625a']]); ctx.fillRect(0, 0, W, 1300); moon(260, 640, 46, '#e8efe0');
    const hill = (y, a, c, ph) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.006 + ph) * a + Math.sin(x * 0.017 + ph * 2) * a * 0.3); ctx.lineTo(W, H); ctx.fill(); };
    hill(1180, 50, '#1a2a22', 1); const r = rng(4);
    for (let i = 0; i < 5; i++) { const x = 120 + i * 200, w = 150, h = 130 + r() * 90, y = 1250 - h; ctx.fillStyle = '#0c120e'; ctx.fillRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x + w / 2, y - 50); ctx.lineTo(x + w + 10, y); ctx.fill();
      if (i % 2 === 0) { ctx.fillRect(x + w - 36, y - 140, 24, 140); for (let k = 0; k < 5; k++) { const kk = ((t * 0.25 + k / 5) % 1); ctx.fillStyle = `rgba(200,200,190,${0.18 * (1 - kk)})`; ctx.beginPath(); ctx.arc(x + w - 24 + kk * 80, y - 150 - kk * 220, 20 + kk * 50, 0, 7); ctx.fill(); } ctx.fillStyle = '#0c120e'; }
      windows(x, y, w, h, 3, 3, 30 + i, t); }
    hill(1350, 70, '#0f1a14', 3); hill(1560, 60, '#08100b', 5); },
  sesenta(t) { ctx.fillStyle = '#1a0c1e'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 1250); ctx.rotate(t * 0.05); const cols = ['#4a1f3a', '#2a1230', '#5a2a1a', '#2a1230'];
    for (let i = 0; i < 24; i++) { ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2000, i * Math.PI / 12, (i + 1) * Math.PI / 12); ctx.closePath(); ctx.fill(); } ctx.restore();
    for (let k = 0; k < 4; k++) { ctx.strokeStyle = ['rgba(255,140,60,0.25)', 'rgba(255,200,80,0.22)', 'rgba(220,90,160,0.22)', 'rgba(120,200,160,0.2)'][k]; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(W / 2, 1250, 300 + k * 45, Math.PI, 0); ctx.stroke(); }
    const r = rng(8); for (let i = 0; i < 9; i++) { const x = r() * W, y = 1500 + r() * 400, s = 0.6 + r() * 0.6; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(t * 0.2 + i); IL.flower(['#ff9a5a', '#ffd25a', '#e07ad0'][i % 3]); ctx.restore(); } },
  bodega(t) { ctx.fillStyle = '#100a07'; ctx.fillRect(0, 0, W, H); const r = rng(3);
    for (let y = 0; y < H; y += 46) for (let x = (y / 46) % 2 ? -40 : 0; x < W; x += 90) { ctx.fillStyle = `rgba(${90 + r() * 30},${50 + r() * 15},${30},0.5)`; ctx.fillRect(x + 3, y + 3, 84, 40); }
    ctx.fillStyle = '#0a0604'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 700); ctx.quadraticCurveTo(W / 2, 380, 0, 700); ctx.fill(); lampGlow(540, 640, 300, '#ffbf6a', 0.25);
    for (let i = 0; i < 4; i++) { const x = 140 + i * 270, y = 1620; ctx.fillStyle = '#3a2214'; ctx.beginPath(); ctx.ellipse(x, y, 120, 150, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#1a0e08'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x, y, 120, 150, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y, 70, 90, 0, 0, 7); ctx.stroke(); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill(); } },
  desierto(t) { ctx.fillStyle = vgrad(0, 1250, [[0, '#0a0818'], [0.6, '#2a1c3a'], [1, '#6a3e3a']]); ctx.fillRect(0, 0, W, 1250); stars(t, 110, 1100, 5); moon(800, 560, 80, '#ffe9c0');
    const dune = (y, a, c, ph, rim) => { const p = () => { ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y); for (let x = 0; x <= W; x += 15) ctx.lineTo(x, y - Math.sin(x * 0.004 + ph) * a - Math.sin(x * 0.011 + ph * 3) * a * 0.25); ctx.lineTo(W, H); ctx.closePath(); }; rimFill(p, c, rim, 3); };
    dune(1230, 60, '#5a3a24', 0.5, 'rgba(255,210,150,0.45)'); dune(1380, 90, '#3e2616', 2.1, 'rgba(255,200,140,0.35)'); dune(1620, 80, '#22140a', 4, 'rgba(255,190,120,0.25)'); },
  caravana(t) { PLACES.desierto(t); for (let i = 0; i < 5; i++) { const x = ((t * 26 + i * 120) % (W + 300)) - 150; const y = 1185 - Math.sin(x * 0.004 + 0.5) * 60 - Math.sin(x * 0.011 + 1.5) * 15; ctx.save(); ctx.translate(x, y); ctx.scale(0.42, 0.42); ctx.fillStyle = '#120a10'; IL.camel(t + i * 0.4, true); ctx.restore(); } },
  templo(t) { ctx.fillStyle = '#0d0907'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) { const x = 60 + i * 340; ctx.fillStyle = vgrad(500, 1500, [[0, '#2a1e16'], [1, '#120c08']]); ctx.fillRect(x, 500, 280, 1100);
      ctx.fillStyle = vgrad(600, 1500, [[0, 'rgba(255,190,110,0.25)'], [1, 'rgba(255,190,110,0.05)']]); ctx.beginPath(); ctx.roundRect(x + 40, 620, 200, 900, [100, 100, 0, 0]); ctx.fill(); }
    ctx.fillStyle = '#1a120c'; for (const x of [40, 380, 720, 1040]) ctx.fillRect(x - 20, 480, 40, 1200); ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 1600, W, 320);
    for (let i = 0; i < 9; i++) { const x = 90 + i * 112; ctx.fillStyle = '#efe4cc'; ctx.fillRect(x - 10, 1560 - (i % 3) * 18, 20, 60 + (i % 3) * 18); flame(x, 1560 - (i % 3) * 18, 0.8, t, i); } },
  costa(t) { ctx.fillStyle = vgrad(0, 1180, [[0, '#1c1030'], [0.45, '#6a2a4a'], [0.8, '#d86a3a'], [1, '#f4b25a']]); ctx.fillRect(0, 0, W, 1180); moon(560, 1170, 150, '#ffd27a');
    sea(t, 1180, '#7a3a3a', '#160a14', 560, '#ffd28a');
    const cliff = () => { ctx.beginPath(); ctx.moveTo(0, 1500); ctx.lineTo(0, 900); ctx.quadraticCurveTo(120, 880, 220, 960); ctx.quadraticCurveTo(300, 1020, 340, 1180); ctx.quadraticCurveTo(360, 1300, 300, 1500); ctx.closePath(); };
    rimFill(cliff, '#1e0f14', 'rgba(255,170,110,0.45)'); const r = rng(17); for (let i = 0; i < 14; i++) { const x = 20 + r() * 230, y = 930 + r() * 160; ctx.fillStyle = '#efd6b8'; ctx.fillRect(x, y, 26, 20); ctx.fillStyle = 'rgba(255,200,120,0.8)'; ctx.fillRect(x + 8, y + 6, 8, 8); } },
  huerto(t) { ctx.fillStyle = vgrad(0, 1150, [[0, '#1a1024'], [0.6, '#5a2a3a'], [1, '#e08a4a']]); ctx.fillRect(0, 0, W, 1150); moon(780, 1080, 90, '#ffcf7a');
    ctx.fillStyle = vgrad(1150, H, [[0, '#2a1a12'], [1, '#0a0604']]); ctx.fillRect(0, 1150, W, H - 1150);
    for (const [y, s, n] of [[1160, 0.35, 9], [1260, 0.55, 6], [1420, 0.8, 4]]) for (let i = 0; i < n; i++) { const x = (i + 0.5) * W / n + (y % 3) * 20; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); IL.citrusTree(); ctx.restore(); } },
  cocina(t) { ctx.fillStyle = '#0e1418'; ctx.fillRect(0, 0, W, H); for (let y = 460; y < 1560; y += 120) for (let x = 0; x < W; x += 120) { ctx.fillStyle = 'rgba(210,225,235,0.08)'; ctx.fillRect(x + 4, y + 4, 112, 112);
      ctx.strokeStyle = 'rgba(80,130,200,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + 60, y + 60, 34, 0, 7); ctx.moveTo(x + 60, y + 14); ctx.lineTo(x + 60, y + 106); ctx.moveTo(x + 14, y + 60); ctx.lineTo(x + 106, y + 60); ctx.stroke(); }
    ctx.fillStyle = '#3a2416'; ctx.fillRect(0, 1560, W, 40); ctx.fillStyle = '#120a06'; ctx.fillRect(0, 1600, W, 320); lampGlow(540, 560, 420, '#ffd9a0', 0.18); },
  calle(t) { ctx.fillStyle = vgrad(0, 1400, [[0, '#06070f'], [1, '#1c2236']]); ctx.fillRect(0, 0, W, 1400); stars(t, 40, 800, 8); moon(560, 560, 40, '#e6e9f2');
    const r = rng(21); for (const side of [0, 1]) for (let i = 0; i < 2; i++) { const w = 250, h = 760 + r() * 260, x = side ? W - w - i * 230 + 30 : i * 230 - 30, y = 1520 - h;
      ctx.fillStyle = side ? '#1a1012' : '#160e10'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#0c0708'; ctx.fillRect(x - 10, y - 20, w + 20, 26); windows(x, y + 30, w, h - 200, 3, 6, 40 + side * 3 + i, t);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2; for (let yy = y + 40; yy < y + h; yy += 22) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); } }
    ctx.fillStyle = vgrad(1520, H, [[0, '#2a221e'], [1, '#0a0807']]); ctx.fillRect(0, 1520, W, H - 1520); for (let j = 0; j < 9; j++) for (let i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(255,220,170,0.06)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(i * 84 + (j % 2) * 42, 1540 + j * j * 6, 36 + j * 2, 8 + j, 0, 0, 7); ctx.stroke(); }
    for (const x of [300, 780]) { ctx.fillStyle = '#0a0808'; ctx.fillRect(x - 7, 1080, 14, 460); ctx.fillRect(x - 24, 1530, 48, 16); ctx.beginPath(); ctx.moveTo(x - 30, 1040); ctx.lineTo(x + 30, 1040); ctx.lineTo(x + 20, 1090); ctx.lineTo(x - 20, 1090); ctx.fill(); lampGlow(x, 1065, 200, '#ffcf7a', 0.5); ctx.fillStyle = '#ffe2a0'; ctx.fillRect(x - 14, 1048, 28, 34); } },
  excavacion(t) { ctx.fillStyle = vgrad(0, 640, [[0, '#08080e'], [1, '#2a2430']]); ctx.fillRect(0, 0, W, 640); const cols = ['#4a3424', '#5e4028', '#3e2a1c', '#6a4a2e', '#33231a', '#2a1c14'];
    let y = 640; cols.forEach((c, i) => { const h = 120 + (i % 2) * 90; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.01 + i) * 14); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); y += h; });
    const r = rng(15); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(${150 + r() * 60},${130 + r() * 40},${110},0.35)`; ctx.beginPath(); ctx.ellipse(r() * W, 700 + r() * 1200, 8 + r() * 22, 6 + r() * 12, r() * 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#3a5a2a'; for (let x = 0; x < W; x += 12) { ctx.fillRect(x, 628 - (x * 7 % 13), 4, 16); } lampGlow(900, 760, 260, '#ffcf7a', 0.25); },
  mercado(t) { ctx.fillStyle = '#120a0c'; ctx.fillRect(0, 0, W, H); lampGlow(540, 900, 700, '#ff9a5a', 0.12);
    const cols = ['#e2453a', '#2fa3a0', '#f2c14a', '#d64aa8', '#5ab14a']; for (let row = 0; row < 2; row++) { const y0 = 470 + row * 150; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(W / 2, y0 + 40, W, y0); ctx.stroke();
      for (let i = 0; i < 12; i++) { const x = 20 + i * 90 + row * 45, yy = y0 + Math.sin((x / W) * Math.PI) * 38 + 4, sway = Math.sin(t * 2 + i + row) * 0.08; ctx.save(); ctx.translate(x, yy); ctx.rotate(sway); ctx.fillStyle = rgba(cols[(i + row) % 5], 0.75);
        ctx.fillRect(-36, 0, 72, 80); ctx.fillStyle = '#120a0c'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-18 + k * 18, 30, 7, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.moveTo(-36, 80); for (let k = 0; k < 6; k++) ctx.lineTo(-36 + k * 12 + 6, 70), ctx.lineTo(-36 + (k + 1) * 12, 80); ctx.fill(); ctx.restore(); } }
    for (let i = 0; i < 4; i++) { const x = 160 + i * 250; ctx.strokeStyle = '#2a1a14'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, 860); ctx.stroke(); lampGlow(x, 880, 110, '#ffcf7a', 0.5); ctx.fillStyle = '#ffe6b0'; ctx.beginPath(); ctx.arc(x, 880, 14, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#2a1810'; ctx.fillRect(0, 1640, W, 40); ctx.fillStyle = '#140c08'; ctx.fillRect(0, 1680, W, 260);
    for (let i = 0; i < 12; i++) { const x = 50 + i * 90, h = 50 + (i % 3) * 22; ctx.fillStyle = ['#f2e8d0', '#e8c060', '#c84a4a', '#5aa0d0'][i % 4]; ctx.fillRect(x - 12, 1640 - h, 24, h); flame(x, 1640 - h, 0.7, t, i); } },
  campo(t) { ctx.fillStyle = vgrad(0, 1150, [[0, '#1a1030'], [0.55, '#5a2a5a'], [0.85, '#d06a5a'], [1, '#f2b06a']]); ctx.fillRect(0, 0, W, 1150); moon(300, 1080, 100, '#ffd08a');
    ctx.fillStyle = '#3a2440'; ctx.beginPath(); ctx.moveTo(0, 1150); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1110 - Math.sin(x * 0.005 + 1) * 40); ctx.lineTo(W, 1150); ctx.fill();
    ctx.fillStyle = vgrad(1150, H, [[0, '#3a2a30'], [1, '#120a10']]); ctx.fillRect(0, 1150, W, H - 1150); const vx = 540, vy = 1150;
    for (let i = -14; i <= 14; i++) { const xb = vx + i * 150; ctx.fillStyle = i % 2 ? '#6a4aa8' : '#2a1a24'; if (i % 2 === 0) continue; ctx.beginPath(); ctx.moveTo(vx + i * 6, vy); ctx.lineTo(vx + (i + 0.6) * 6, vy); ctx.lineTo(xb + 90, H); ctx.lineTo(xb - 40, H); ctx.closePath(); ctx.fill(); }
    const r = rng(19); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 260; i++) { const k = Math.pow(r(), 1.5), y = vy + k * (H - vy), x = vx + (r() - 0.5) * (40 + k * 2600); ctx.fillStyle = `rgba(190,150,255,${0.15 + r() * 0.3})`; ctx.beginPath(); ctx.arc(x, y, 1 + k * 5, 0, 7); ctx.fill(); } ctx.restore(); },
  montana(t) { ctx.fillStyle = vgrad(0, 1300, [[0, '#0a0c1c'], [0.7, '#2a3050'], [1, '#6a5a7a']]); ctx.fillRect(0, 0, W, 1300); stars(t, 60, 900, 12);
    const mt = (pts, c, rim) => rimFill(() => { ctx.beginPath(); ctx.moveTo(0, H); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W, H); ctx.closePath(); }, c, rim, 3);
    mt([[0, 1200], [220, 860], [380, 1000], [600, 720], [820, 980], [1080, 820]], '#262a40', 'rgba(220,210,255,0.3)'); mt([[0, 1400], [260, 1180], [520, 1320], [760, 1150], [1080, 1350]], '#1a1c2c', 'rgba(220,200,255,0.2)');
    mt([[0, 1620], [300, 1500], [700, 1580], [1080, 1480]], '#2a1a30', 'rgba(190,150,255,0.25)'); },
  banos(t) { ctx.fillStyle = '#0c0a0a'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) { const x = 40 + i * 340; ctx.fillStyle = '#1c1612'; ctx.beginPath(); ctx.moveTo(x, 1400); ctx.lineTo(x, 760); ctx.arc(x + 160, 760, 160, Math.PI, 0); ctx.lineTo(x + 320, 1400); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(80,140,150,0.12)'; ctx.beginPath(); ctx.moveTo(x + 30, 1400); ctx.lineTo(x + 30, 760); ctx.arc(x + 160, 760, 130, Math.PI, 0); ctx.lineTo(x + 290, 1400); ctx.fill(); }
    ctx.fillStyle = '#2a221c'; for (const x of [40, 380, 720, 1040]) ctx.fillRect(x - 24, 560, 48, 880);
    ctx.fillStyle = vgrad(1400, H, [[0, '#1e4a52'], [1, '#081a1e']]); ctx.fillRect(0, 1400, W, H - 1400); ctx.strokeStyle = 'rgba(190,240,240,0.18)'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const y = 1430 + i * 40; ctx.beginPath(); for (let x = 0; x <= W; x += 24) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 1.5 + i) * 6); ctx.stroke(); } },
  destileria(t) { ctx.fillStyle = '#140c0a'; ctx.fillRect(0, 0, W, H); const r = rng(6);
    for (let y = 400; y < H; y += 44) for (let x = (y / 44) % 2 ? -50 : 0; x < W; x += 100) { ctx.fillStyle = `rgba(${110 + r() * 40},${50 + r() * 20},${35},0.38)`; ctx.fillRect(x + 3, y + 3, 94, 38); }
    for (const [x, s] of [[150, 0.8], [930, 0.7]]) { ctx.save(); ctx.translate(x, 1420); ctx.scale(s, s); ctx.globalAlpha = 0.55; IL.alembic(t); ctx.restore(); } lampGlow(540, 600, 380, '#ffbf6a', 0.2); ctx.fillStyle = '#0a0605'; ctx.fillRect(0, 1700, W, 220); },
};

// ------------------------------------------------------------------ ilustraciones extra
Object.assign(IL, {
  flower(c = '#ffd25a') { for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, -34, 16, 30, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.fillStyle = '#3a1a0a'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fill(); },
  paisley(c = '#e8b04a', c2 = '#7a1a2a') { ctx.save(); ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-60, 60, -60, -20, -10, -40); ctx.bezierCurveTo(30, -55, 40, -90, 20, -110); ctx.bezierCurveTo(70, -80, 60, 60, 0, 60); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = c2; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 15, 22, 0, 7); ctx.fillStyle = c2; ctx.fill(); ctx.beginPath(); ctx.arc(0, 15, 10, 0, 7); ctx.fillStyle = c; ctx.fill();
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-34 + i * 4, 30 - i * 16, 4, 0, 7); ctx.fillStyle = c2; ctx.fill(); } ctx.restore(); },
  shawl(o = {}, t = 0) { const w = 440, h = 320, base = o.c ?? '#7a1a2a', band = o.band ?? '#1f4a5a'; shadow(40, 20, 0.55);
    const p = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); for (let x = -w / 2; x <= w / 2; x += 20) ctx.lineTo(x, -h / 2 + Math.sin(x * 0.03 + t * 2) * 6); ctx.lineTo(w / 2, h / 2); for (let x = w / 2; x >= -w / 2; x -= 20) ctx.lineTo(x, h / 2 + Math.sin(x * 0.03 + t * 2 + 1) * 8); ctx.closePath(); };
    p(); const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, mix(base, '#000000', 0.35)); g.addColorStop(0.5, base); g.addColorStop(1, mix(base, '#000000', 0.45)); ctx.fillStyle = g; ctx.fill(); noShadow();
    ctx.save(); p(); ctx.clip(); ctx.fillStyle = band; ctx.fillRect(-w / 2, h / 2 - 70, w, 70); ctx.fillRect(-w / 2, -h / 2, w, 40);
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-150 + i * 100, 10); ctx.scale(0.55, 0.55); ctx.rotate(i % 2 ? 0.3 : -0.2); IL.paisley(); ctx.restore(); }
    for (let i = 0; i < 9; i++) { ctx.fillStyle = GOLD[1]; ctx.beginPath(); ctx.arc(-200 + i * 50, h / 2 - 35, 7, 0, 7); ctx.fill(); } ctx.restore();
    ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 3; for (let x = -w / 2 + 8; x < w / 2; x += 14) { ctx.beginPath(); ctx.moveTo(x, h / 2 + 4); ctx.lineTo(x + Math.sin(t * 2 + x) * 3, h / 2 + 34); ctx.stroke(); } },
  ship(t = 0) { ctx.save(); shadow(30, 14, 0.5); ctx.fillStyle = vgrad(40, 130, [[0, '#5a3820'], [1, '#2a180c']]); ctx.beginPath(); ctx.moveTo(-300, 40); ctx.lineTo(300, 40); ctx.lineTo(240, 130); ctx.lineTo(-250, 130); ctx.closePath(); ctx.fill(); noShadow();
    ctx.fillStyle = GOLD[2]; ctx.fillRect(-280, 56, 560, 8); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,210,130,0.8)'; ctx.beginPath(); ctx.arc(-200 + i * 55, 92, 7, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#3a2414'; for (const x of [-150, 20, 170]) ctx.fillRect(x - 6, -380, 12, 420);
    for (const [x, hh] of [[-150, 1], [20, 1.2], [170, 0.9]]) for (let k = 0; k < 2; k++) { const y0 = -340 * hh + k * 170 * hh, sw2 = Math.sin(t * 1.5 + x) * 8; ctx.fillStyle = vgrad(y0, y0 + 150 * hh, [[0, '#fff4dc'], [1, '#d9c39a']]);
      ctx.beginPath(); ctx.moveTo(x - 80, y0); ctx.lineTo(x + 80, y0); ctx.quadraticCurveTo(x + 95 + sw2, y0 + 75 * hh, x + 85, y0 + 150 * hh); ctx.lineTo(x - 85, y0 + 150 * hh); ctx.quadraticCurveTo(x - 70 + sw2, y0 + 75 * hh, x - 80, y0); ctx.fill(); }
    ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(26, -420); ctx.lineTo(90 + Math.sin(t * 4) * 6, -405); ctx.lineTo(26, -390); ctx.fill(); ctx.restore(); },
  plant(o = {}, t = 0) { const c = o.c ?? '#4f8a3a'; ctx.strokeStyle = '#3a5a26'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 220); ctx.lineTo(0, -200); ctx.stroke();
    const leaf = (y, side, s) => { ctx.save(); ctx.translate(0, y); ctx.rotate(side * (0.9 + Math.sin(t * 1.2 + y) * 0.05)); ctx.scale(s, s); const g = ctx.createLinearGradient(0, 0, 0, -150); g.addColorStop(0, mix(c, '#000000', 0.3)); g.addColorStop(1, mix(c, '#ffffff', 0.15)); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, 0); for (let k = 0; k <= 10; k++) { const a = k / 10, wv = Math.sin(a * Math.PI) * 60 + (k % 2 ? 6 : 0); ctx.lineTo(wv, -a * 160); } for (let k = 10; k >= 0; k--) { const a = k / 10, wv = Math.sin(a * Math.PI) * 60 + (k % 2 ? 6 : 0); ctx.lineTo(-wv, -a * 160); } ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,220,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); ctx.restore(); };
    for (let i = 0; i < 4; i++) { leaf(160 - i * 110, 1, 1 - i * 0.15); leaf(110 - i * 110, -1, 0.95 - i * 0.15); } leaf(-200, 0, 0.6); },
  scent(t = 0, c = GOLD[0]) { ctx.strokeStyle = rgba(c, 0.8); ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let y = 0; y <= 160; y += 8) ctx.lineTo(-60 + i * 60 + Math.sin(y * 0.05 - t * 4 + i) * 16, -y); ctx.globalAlpha = 0.9; ctx.stroke(); } ctx.globalAlpha = 1; },
  book(title = '1857') { shadow(30, 14, 0.55); ctx.fillStyle = '#5a2a14'; ctx.beginPath(); ctx.roundRect(-250, -170, 500, 340, 16); ctx.fill(); noShadow();
    for (const s of [-1, 1]) { ctx.fillStyle = vgrad(-150, 150, [[0, '#fbf1da'], [1, '#e2cfa6']]); ctx.beginPath(); ctx.moveTo(0, -140); ctx.quadraticCurveTo(s * 120, -170, s * 230, -150); ctx.lineTo(s * 230, 150); ctx.quadraticCurveTo(s * 120, 130, 0, 155); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(80,50,20,0.35)'; for (let i = 0; i < 7; i++) ctx.fillRect(s > 0 ? 40 : -200, -90 + i * 30, 160 - (i === 6 ? 60 : 0), 8); }
    ctx.fillStyle = '#5a2a14'; ctx.font = '800 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, -115, -118); },
  van(t = 0) { shadow(40, 20, 0.55); ctx.fillStyle = vgrad(-170, 130, [[0, '#f4ead2'], [0.48, '#e8dcbc'], [0.5, '#2f8a8a'], [1, '#1e5a5a']]); ctx.beginPath(); ctx.roundRect(-320, -170, 640, 300, [120, 60, 30, 30]); ctx.fill(); noShadow();
    ctx.fillStyle = '#1a2a30'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(-150 + i * 130, -130, 110, 80, 14); ctx.fill(); } ctx.beginPath(); ctx.roundRect(-300, -130, 120, 90, [60, 10, 10, 10]); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(-140, -122, 30, 60); ctx.save(); ctx.translate(-250, 40); IL.flower('#ff9a5a'); ctx.restore(); ctx.save(); ctx.translate(120, 50); ctx.scale(0.8, 0.8); IL.flower('#ffd25a'); ctx.restore();
    for (const x of [-200, 200]) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(x, 135, 56, 0, 7); ctx.fill(); ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.arc(x, 135, 24, 0, 7); ctx.fill(); } },
  wine() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-200, 200, [[0, '#1a3a24'], [1, '#081a10']]); ctx.beginPath(); ctx.moveTo(-60, 200); ctx.lineTo(-60, -40); ctx.quadraticCurveTo(-60, -90, -24, -110); ctx.lineTo(-24, -200); ctx.lineTo(24, -200); ctx.lineTo(24, -110); ctx.quadraticCurveTo(60, -90, 60, -40); ctx.lineTo(60, 200); ctx.closePath(); ctx.fill(); noShadow();
    ctx.fillStyle = '#f1e2c0'; ctx.fillRect(-50, 20, 100, 90); ctx.fillStyle = '#7a1a2a'; ctx.fillRect(-24, -210, 48, 30); ctx.save(); ctx.translate(150, 90); ctx.strokeStyle = 'rgba(240,245,255,0.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, -110); ctx.quadraticCurveTo(-50, 0, 0, 10); ctx.quadraticCurveTo(50, 0, 50, -110); ctx.stroke();
    ctx.fillStyle = 'rgba(140,20,40,0.85)'; ctx.beginPath(); ctx.moveTo(-46, -60); ctx.quadraticCurveTo(-46, 4, 0, 8); ctx.quadraticCurveTo(46, 4, 46, -60); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 100); ctx.moveTo(-40, 104); ctx.lineTo(40, 104); ctx.stroke(); ctx.restore(); },
  drop(c = '#e0a040', s = 1) { ctx.save(); ctx.scale(s, s); ctx.fillStyle = vgrad(-80, 60, [[0, mix(c, '#ffffff', 0.35)], [1, mix(c, '#000000', 0.3)]]); glow(rgba(c, 0.6), 24); ctx.beginPath(); ctx.moveTo(0, -80); ctx.bezierCurveTo(30, -30, 55, 0, 55, 25); ctx.arc(0, 25, 55, 0, Math.PI); ctx.bezierCurveTo(-55, 0, -30, -30, 0, -80); ctx.fill(); noShadow();
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-20, 10, 10, 20, 0.3, 0, 7); ctx.fill(); ctx.restore(); },
  hourglass(t = 0) { ctx.fillStyle = goldGrad(-90, -170, 90, 170); ctx.fillRect(-90, -170, 180, 18); ctx.fillRect(-90, 152, 180, 18); ctx.strokeStyle = 'rgba(230,240,255,0.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, -152); ctx.quadraticCurveTo(-70, -20, 0, 0); ctx.quadraticCurveTo(-70, 20, -70, 152); ctx.moveTo(70, -152); ctx.quadraticCurveTo(70, -20, 0, 0); ctx.quadraticCurveTo(70, 20, 70, 152); ctx.stroke();
    const k = (t * 0.15) % 1; ctx.fillStyle = '#e8c06a'; ctx.beginPath(); ctx.moveTo(-60 * (1 - k), -150 + 130 * k); ctx.lineTo(60 * (1 - k), -150 + 130 * k); ctx.lineTo(0, -6); ctx.fill(); ctx.beginPath(); ctx.moveTo(-64, 150); ctx.lineTo(64, 150); ctx.lineTo(0, 150 - 120 * k); ctx.fill(); ctx.fillRect(-2, -6, 4, 150); },
  chocolate() { shadow(20, 10, 0.5); ctx.fillStyle = '#4a2414'; ctx.beginPath(); ctx.roundRect(-110, -70, 220, 140, 10); ctx.fill(); noShadow(); ctx.fillStyle = '#5e3220'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.roundRect(-100 + i * 52, -60 + j * 64, 44, 56, 6); ctx.fill(); } },
  soil() { const r = rng(5); for (let i = 0; i < 30; i++) { ctx.fillStyle = r() < 0.5 ? '#4a3020' : '#6a4630'; ctx.beginPath(); ctx.arc((r() - 0.5) * 160, (r() - 0.3) * 70, 12 + r() * 20, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(150,200,255,0.5)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * 120, (r() - 0.5) * 60, 5, 0, 7); ctx.fill(); } },
  // --- incienso
  boswellia(t = 0) { shadow(30, 14, 0.5); ctx.strokeStyle = '#b8a48a'; ctx.lineCap = 'round';
    const br = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; ctx.lineWidth = w; ctx.strokeStyle = vgrad(y2, y, [[0, '#c9b69a'], [1, '#8a7458']]); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + x2) / 2 + Math.sin(a * 3) * 20, (y + y2) / 2, x2, y2); ctx.stroke();
      if (d > 0) { br(x2, y2, a - 0.5, len * 0.72, w * 0.62, d - 1); br(x2, y2, a + 0.45, len * 0.68, w * 0.6, d - 1); } else { for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#5a8a3a' : '#7aa64a'; ctx.beginPath(); ctx.ellipse(x2 + Math.cos(k * 1.3) * 20, y2 + Math.sin(k * 1.3) * 14 + Math.sin(t + k) * 2, 14, 7, k, 0, 7); ctx.fill(); } } };
    br(0, 260, -Math.PI / 2 - 0.15, 170, 46, 3); noShadow(); ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.ellipse(0, 262, 120, 20, 0, 0, 7); ctx.fill(); },
  knife() { ctx.fillStyle = vgrad(-20, 20, [[0, '#f2f4f8'], [1, '#8a92a0']]); ctx.beginPath(); ctx.moveTo(-10, -18); ctx.quadraticCurveTo(120, -40, 170, 10); ctx.quadraticCurveTo(110, 0, -10, 18); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.roundRect(-140, -20, 140, 40, 14); ctx.fill(); ctx.fillStyle = GOLD[1]; ctx.fillRect(-16, -24, 12, 48); },
  tears(n = 7, seed = 3, c = '#f3dc9a') { const r = rng(seed); for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 150, y = (r() - 0.5) * 80, s = 0.4 + r() * 0.35; ctx.save(); ctx.translate(x, y); ctx.rotate((r() - 0.5) * 1.2); ctx.scale(s, s); ctx.globalAlpha *= 0.92; IL.drop(i % 3 ? c : mix(c, '#c89a4a', 0.4)); ctx.restore(); } },
  basket() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-40, 120, [[0, '#c89a5a'], [1, '#7a5a2a']]); ctx.beginPath(); ctx.moveTo(-170, -30); ctx.lineTo(170, -30); ctx.lineTo(130, 120); ctx.lineTo(-130, 120); ctx.closePath(); ctx.fill(); noShadow();
    ctx.strokeStyle = 'rgba(80,50,20,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-165 + i * 7, -10 + i * 24); ctx.lineTo(165 - i * 7, -10 + i * 24); ctx.stroke(); } for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(i * 26, -30); ctx.lineTo(i * 20, 120); ctx.stroke(); }
    ctx.save(); ctx.translate(0, -40); IL.tears(10, 8, '#f6e6b4'); ctx.restore(); },
  camel(t = 0, sil = false) { const c = sil ? ctx.fillStyle : '#b88a5a'; ctx.fillStyle = c; const st = Math.sin(t * 5);
    for (const [x, ph] of [[-110, 0], [-70, Math.PI], [90, Math.PI], [130, 0]]) { ctx.save(); ctx.translate(x, 40); ctx.rotate(Math.sin(t * 5 + ph) * 0.3); ctx.fillRect(-9, 0, 18, 200); ctx.restore(); }
    ctx.beginPath(); ctx.ellipse(10, 20, 170, 70, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-40, -40, 60, 60, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(70, -30, 55, 52, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(160, 0); ctx.quadraticCurveTo(230, -40, 230, -140); ctx.lineTo(270, -150); ctx.quadraticCurveTo(300, -140, 290, -120); ctx.lineTo(255, -110); ctx.quadraticCurveTo(250, 0, 180, 50); ctx.closePath(); ctx.fill();
    if (!sil) { ctx.fillStyle = '#8a2a3a'; ctx.beginPath(); ctx.ellipse(-80, 30, 50, 60, 0, 0, 7); ctx.fill(); ctx.fillStyle = GOLD[1]; ctx.fillRect(-130, 20, 100, 8); ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.arc(268, -132, 5, 0, 7); ctx.fill(); } },
  chest() { shadow(30, 14, 0.55); ctx.fillStyle = vgrad(-80, 90, [[0, '#7a4a22'], [1, '#3a200e']]); ctx.beginPath(); ctx.roundRect(-110, -20, 220, 110, 10); ctx.fill(); ctx.beginPath(); ctx.roundRect(-110, -90, 220, 80, [60, 60, 6, 6]); ctx.fill(); noShadow();
    ctx.fillStyle = goldGrad(-110, -90, 110, 90); ctx.fillRect(-110, -18, 220, 14); ctx.fillRect(-60, -90, 14, 180); ctx.fillRect(46, -90, 14, 180); ctx.beginPath(); ctx.arc(0, 10, 18, 0, 7); ctx.fill();
    for (let i = 0; i < 6; i++) { ctx.fillStyle = goldGrad(-20, -110, 20, -90); ctx.beginPath(); ctx.ellipse(-60 + i * 24, -94 - (i % 2) * 6, 18, 6, 0, 0, 7); ctx.fill(); } },
  jar(c = '#c8b89a', lid = GOLD[1]) { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-100, 100, [[0, mix(c, '#ffffff', 0.2)], [1, mix(c, '#000000', 0.35)]]); ctx.beginPath(); ctx.moveTo(-50, -80); ctx.quadraticCurveTo(-110, -40, -100, 30); ctx.quadraticCurveTo(-90, 100, 0, 100); ctx.quadraticCurveTo(90, 100, 100, 30); ctx.quadraticCurveTo(110, -40, 50, -80); ctx.closePath(); ctx.fill(); noShadow();
    ctx.fillStyle = goldGrad(-60, -110, 60, -80); ctx.beginPath(); ctx.roundRect(-60, -110, 120, 34, 10); ctx.fill(); ctx.beginPath(); ctx.arc(0, -118, 14, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD[1], 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-96, 10); ctx.quadraticCurveTo(0, 30, 96, 10); ctx.stroke(); },
  censer(t = 0) { for (let k = 0; k < 6; k++) { const kk = ((t * 0.3 + k / 6) % 1); ctx.fillStyle = `rgba(230,225,215,${0.22 * (1 - kk)})`; ctx.beginPath(); ctx.arc(Math.sin(kk * 6 + k) * 40 * kk, -90 - kk * 380, 24 + kk * 60, 0, 7); ctx.fill(); }
    shadow(30, 14, 0.5); ctx.fillStyle = goldGrad(-110, -80, 110, 80); ctx.beginPath(); ctx.moveTo(-110, -60); ctx.lineTo(110, -60); ctx.quadraticCurveTo(100, 40, 0, 50); ctx.quadraticCurveTo(-100, 40, -110, -60); ctx.fill(); ctx.fillRect(-40, 50, 80, 30); ctx.fillRect(-80, 80, 160, 16); noShadow();
    ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(0, -60, 108, 18, 0, 0, 7); ctx.fill(); lampGlow(0, -64, 60, '#ff8a3a', 0.7); ctx.fillStyle = '#ff9a4a'; ctx.beginPath(); ctx.arc(-20, -64, 10, 0, 7); ctx.arc(24, -62, 8, 0, 7); ctx.fill(); },
  pine() { ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, 60); ctx.quadraticCurveTo(0, 0, 120, -60); ctx.stroke(); ctx.strokeStyle = '#3a7a4a'; ctx.lineWidth = 4;
    for (let i = 0; i < 22; i++) { const k = i / 22, x = lerp(-110, 110, k), y = lerp(55, -55, k) - Math.sin(k * Math.PI) * 30; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 12 * s, y - 40 * (s > 0 ? 1 : -0.4) - 10); ctx.stroke(); } } },
  lemon() { shadow(20, 10, 0.5); ctx.fillStyle = '#f2d23a'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill(); noShadow(); ctx.fillStyle = '#fbf0b0'; ctx.beginPath(); ctx.arc(0, 0, 76, 0, 7); ctx.fill(); ctx.fillStyle = '#f6dc5a';
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 68, i * 0.698 + 0.05, (i + 1) * 0.698 - 0.05); ctx.closePath(); ctx.fill(); } },
  warn() { ctx.fillStyle = '#f2a23a'; glow('rgba(255,160,60,0.5)', 24); ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(130, 100); ctx.lineTo(-130, 100); ctx.closePath(); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = '#f2a23a'; ctx.stroke(); ctx.fill(); noShadow();
    ctx.fillStyle = '#2a1a0a'; ctx.font = '900 150px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', 0, 30); },
  // --- bergamota
  bergamot(o = {}) { const r = 120; shadow(36, 18, 0.55); const g = ctx.createRadialGradient(-40, -40, 10, 0, 0, r); g.addColorStop(0, '#f2f08a'); g.addColorStop(0.6, '#c8cf3a'); g.addColorStop(1, '#6a7a1a'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.94, 0, 0, 7); ctx.fill(); noShadow(); const rr2 = rng(4); ctx.fillStyle = 'rgba(90,100,20,0.35)'; for (let i = 0; i < 70; i++) { const a = rr2() * 7, d = Math.sqrt(rr2()) * r * 0.9; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 2.5, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#7a8a2a'; ctx.beginPath(); ctx.arc(0, r * 0.94, 10, 0, 7); ctx.fill(); ctx.fillStyle = '#4a3a1a'; ctx.fillRect(-4, -r - 20, 8, 26);
    if (o.leaf !== false) { ctx.save(); ctx.translate(10, -r - 10); ctx.rotate(-0.6); ctx.fillStyle = vgrad(-30, 30, [[0, '#5a9a3a'], [1, '#2a5a1a']]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(60, -40, 130, 0); ctx.quadraticCurveTo(60, 40, 0, 0); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = 'rgba(255,255,230,0.35)'; ctx.beginPath(); ctx.ellipse(-45, -50, 26, 16, -0.6, 0, 7); ctx.fill(); },
  bergHalf(t = 0, burst = 0) { const r = 130; shadow(30, 14, 0.5); ctx.fillStyle = '#9aa82a'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); noShadow(); ctx.fillStyle = '#f4f0c8'; ctx.beginPath(); ctx.arc(0, 0, r - 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8e07a'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 34, i * 0.628 + 0.04, (i + 1) * 0.628 - 0.04); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < 46; i++) { const a = i * 0.1366, x = Math.cos(a) * (r - 8), y = Math.sin(a) * (r - 8); ctx.fillStyle = `rgba(255,230,120,${0.6 + 0.4 * Math.sin(t * 4 + i)})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
    if (burst > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r3 = rng(7); for (let i = 0; i < 30; i++) { const a = r3() * 7, d = r + 10 + burst * (60 + r3() * 160); ctx.fillStyle = `rgba(255,235,140,${(1 - burst) * 0.9})`; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 4 + r3() * 4, 0, 7); ctx.fill(); } ctx.restore(); } },
  boot() { const p = () => { ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(40, -250); ctx.lineTo(60, -150); ctx.lineTo(120, -40); ctx.lineTo(190, 40); ctx.lineTo(230, 120); ctx.lineTo(200, 170); ctx.lineTo(150, 140); ctx.lineTo(160, 220); ctx.lineTo(120, 260); ctx.lineTo(80, 180); ctx.lineTo(10, 80); ctx.lineTo(-40, -20); ctx.lineTo(-90, -120); ctx.lineTo(-110, -220); ctx.closePath(); };
    shadow(30, 14, 0.5); p(); ctx.fillStyle = vgrad(-260, 260, [[0, '#3a2a1a'], [1, '#1e140c']]); ctx.fill(); noShadow(); ctx.lineWidth = 6; ctx.strokeStyle = goldGrad(-120, -260, 230, 260); p(); ctx.stroke(); },
  sun(t = 0) { ctx.save(); ctx.rotate(t * 0.2); ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(0, -140); ctx.stroke(); ctx.restore(); } ctx.restore();
    glow('rgba(255,200,80,0.7)', 40); ctx.fillStyle = vgrad(-80, 80, [[0, '#fff0a0'], [1, '#f2a23a']]); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fill(); noShadow(); },
  wave() { ctx.strokeStyle = '#7ac8e0'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let x = -110; x <= 110; x += 8) ctx.lineTo(x, -40 + k * 40 + Math.sin(x * 0.05) * 14); ctx.stroke(); } },
  teacup(t = 0) { for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(255,255,255,${0.35})`; ctx.lineWidth = 6; ctx.beginPath(); for (let y = 0; y <= 120; y += 6) ctx.lineTo(-40 + k * 40 + Math.sin(y * 0.06 - t * 3 + k) * 12, -90 - y); ctx.stroke(); }
    shadow(30, 14, 0.5); ctx.fillStyle = vgrad(60, 110, [[0, '#f6f0e6'], [1, '#b8ac98']]); ctx.beginPath(); ctx.ellipse(0, 100, 190, 34, 0, 0, 7); ctx.fill(); ctx.fillStyle = vgrad(-80, 90, [[0, '#fffaf2'], [1, '#d8ccb8']]);
    ctx.beginPath(); ctx.moveTo(-130, -70); ctx.lineTo(130, -70); ctx.quadraticCurveTo(125, 80, 0, 90); ctx.quadraticCurveTo(-125, 80, -130, -70); ctx.fill(); noShadow(); ctx.lineWidth = 16; ctx.strokeStyle = '#efe6d6'; ctx.beginPath(); ctx.arc(150, -10, 40, -1.3, 1.3); ctx.stroke();
    ctx.fillStyle = '#6a3a1a'; ctx.beginPath(); ctx.ellipse(0, -70, 128, 20, 0, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-128, -50); ctx.quadraticCurveTo(0, -30, 128, -50); ctx.stroke(); },
  jamjar() { shadow(30, 14, 0.5); ctx.fillStyle = 'rgba(230,240,250,0.25)'; ctx.beginPath(); ctx.roundRect(-90, -100, 180, 220, 30); ctx.fill(); noShadow(); ctx.fillStyle = vgrad(-60, 120, [[0, '#e8d03a'], [1, '#a89018']]); ctx.beginPath(); ctx.roundRect(-82, -60, 164, 172, 26); ctx.fill();
    ctx.fillStyle = goldGrad(-95, -130, 95, -100); ctx.beginPath(); ctx.roundRect(-96, -132, 192, 40, 10); ctx.fill(); ctx.fillStyle = '#f6efe0'; ctx.fillRect(-60, 0, 120, 60); ctx.fillStyle = '#7a8a2a'; ctx.beginPath(); ctx.arc(0, 30, 18, 0, 7); ctx.fill(); },
  liqueur() { shadow(30, 14, 0.5); ctx.fillStyle = 'rgba(230,240,250,0.2)'; ctx.beginPath(); ctx.moveTo(-50, 200); ctx.lineTo(-50, -40); ctx.lineTo(-18, -100); ctx.lineTo(-18, -190); ctx.lineTo(18, -190); ctx.lineTo(18, -100); ctx.lineTo(50, -40); ctx.lineTo(50, 200); ctx.closePath(); ctx.fill(); noShadow();
    ctx.fillStyle = vgrad(-40, 200, [[0, '#e6e05a'], [1, '#9aa02a']]); ctx.fillRect(-44, -30, 88, 226); ctx.fillStyle = GOLD[1]; ctx.fillRect(-20, -215, 40, 30); ctx.fillStyle = '#f6efe0'; ctx.fillRect(-40, 40, 80, 70); },
  calendar(a = 'NOV', b = 'MAR') { shadow(30, 14, 0.5); ctx.fillStyle = '#f6efe0'; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 240, 18); ctx.fill(); noShadow(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 66, [18, 18, 0, 0]); ctx.fill();
    ctx.fillStyle = '#3a2a1a'; for (const x of [-90, 90]) { ctx.beginPath(); ctx.roundRect(x - 8, -140, 16, 44, 8); ctx.fill(); } ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`${a} → ${b}`, 0, 30); },
  citrusTree() { ctx.fillStyle = '#3a2414'; ctx.fillRect(-12, 0, 24, 120); const g = ctx.createRadialGradient(-30, -60, 10, 0, -30, 150); g.addColorStop(0, '#4a7a3a'); g.addColorStop(1, '#14281a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -40, 130, 0, 7); ctx.fill();
    const r = rng(9); for (let i = 0; i < 12; i++) { const a = r() * 7, d = Math.sqrt(r()) * 110; ctx.fillStyle = '#d8d84a'; ctx.beginPath(); ctx.arc(Math.cos(a) * d, -40 + Math.sin(a) * d, 13, 0, 7); ctx.fill(); } },
  // --- agua de florida
  tall(o = {}) { const label = o.label ?? 'AGUA DE\nFLORIDA'; shadow(40, 20, 0.55); ctx.fillStyle = 'rgba(220,240,255,0.18)'; ctx.beginPath(); ctx.moveTo(-70, 260); ctx.lineTo(-70, -80); ctx.quadraticCurveTo(-70, -130, -22, -150); ctx.lineTo(-22, -260); ctx.lineTo(22, -260); ctx.lineTo(22, -150); ctx.quadraticCurveTo(70, -130, 70, -80); ctx.lineTo(70, 260); ctx.closePath(); ctx.fill(); noShadow();
    ctx.fillStyle = vgrad(-80, 260, [[0, 'rgba(250,240,200,0.55)'], [1, 'rgba(230,200,120,0.6)']]); ctx.fillRect(-62, -70, 124, 322); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(-50, 240); ctx.stroke();
    ctx.fillStyle = goldGrad(-26, -300, 26, -250); ctx.beginPath(); ctx.roundRect(-28, -300, 56, 52, 8); ctx.fill();
    ctx.fillStyle = '#f6efe0'; ctx.fillRect(-60, -10, 120, 170); ctx.strokeStyle = '#2a6a5a'; ctx.lineWidth = 3; ctx.strokeRect(-54, -4, 108, 158); ctx.fillStyle = '#2a4a3a'; ctx.font = '800 20px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    label.split('\n').forEach((s, i) => ctx.fillText(s, 0, 24 + i * 24)); for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-30 + i * 20, 110); ctx.scale(0.28, 0.28); IL.flower(['#e2453a', '#f2c14a', '#d64aa8', '#5ab14a'][i]); ctx.restore(); } },
  bouquet(t = 0) { ctx.strokeStyle = '#3a6a2a'; ctx.lineWidth = 6; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, 160); ctx.quadraticCurveTo(i * 10, 40, i * 45, -40 - Math.abs(i) * -8); ctx.stroke(); }
    const cols = ['#e2453a', '#f2c14a', '#d64aa8', '#f6efe0', '#ff8a4a', '#b87ae0', '#e2453a']; for (let i = -3; i <= 3; i++) { ctx.save(); ctx.translate(i * 45, -50 + Math.abs(i) * 8); ctx.rotate(Math.sin(t + i) * 0.1); ctx.scale(0.75, 0.75); IL.flower(cols[i + 3]); ctx.restore(); }
    ctx.fillStyle = '#c8a46a'; ctx.beginPath(); ctx.moveTo(-60, 60); ctx.lineTo(60, 60); ctx.lineTo(24, 170); ctx.lineTo(-24, 170); ctx.closePath(); ctx.fill(); },
  clove() { ctx.save(); ctx.rotate(0.3); ctx.fillStyle = '#5a2a14'; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(4, 150); ctx.lineTo(-4, 150); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2 + 0.78); ctx.fillStyle = '#7a3a1a'; ctx.beginPath(); ctx.ellipse(0, -22, 12, 22, 0, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#a85a2a'; ctx.beginPath(); ctx.arc(0, -4, 14, 0, 7); ctx.fill(); ctx.restore(); },
  mortar() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-40, 120, [[0, '#e8e0d0'], [1, '#9a9080']]); ctx.beginPath(); ctx.moveTo(-150, -20); ctx.lineTo(150, -20); ctx.quadraticCurveTo(140, 110, 0, 120); ctx.quadraticCurveTo(-140, 110, -150, -20); ctx.fill(); ctx.fillRect(-70, 110, 140, 30); noShadow();
    ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.ellipse(0, -20, 150, 22, 0, 0, 7); ctx.fill(); ctx.save(); ctx.translate(60, -90); ctx.rotate(0.5); ctx.fillStyle = '#d8d0c0'; ctx.beginPath(); ctx.roundRect(-18, -110, 36, 200, 18); ctx.fill(); ctx.restore(); },
  shovel() { ctx.save(); ctx.rotate(-0.5); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(-8, -220, 16, 260); ctx.fillStyle = vgrad(30, 160, [[0, '#b8bcc4'], [1, '#6a7078']]); ctx.beginPath(); ctx.moveTo(-50, 40); ctx.lineTo(50, 40); ctx.lineTo(44, 130); ctx.quadraticCurveTo(0, 170, -44, 130); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-36, -236, 72, 20); ctx.restore(); },
  brush() { ctx.save(); ctx.rotate(0.6); ctx.fillStyle = '#c89a5a'; ctx.beginPath(); ctx.roundRect(-10, -150, 20, 160, 8); ctx.fill(); ctx.fillStyle = '#e8d8b0'; ctx.beginPath(); ctx.moveTo(-24, 10); ctx.lineTo(24, 10); ctx.lineTo(30, 70); ctx.lineTo(-30, 70); ctx.closePath(); ctx.fill(); ctx.restore(); },
  candle(t = 0, c = '#f2e8d0', ph = 0) { shadow(20, 10, 0.5); ctx.fillStyle = vgrad(-10, 160, [[0, c], [1, mix(c, '#000000', 0.3)]]); ctx.beginPath(); ctx.roundRect(-40, 0, 80, 170, 10); ctx.fill(); noShadow(); ctx.fillStyle = mix(c, '#ffffff', 0.4); ctx.beginPath(); ctx.ellipse(0, 2, 40, 10, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#2a1a10'; ctx.fillRect(-2, -14, 4, 16); flame(0, -12, 1.4, t, ph); },
  herbs(t = 0) { ctx.strokeStyle = '#3a5a26'; ctx.lineWidth = 5; for (let i = -4; i <= 4; i++) { ctx.save(); ctx.rotate(i * 0.12 + Math.sin(t + i) * 0.03); ctx.beginPath(); ctx.moveTo(0, 140); ctx.lineTo(0, -120); ctx.stroke(); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#4a8a3a' : '#6aa64a'; ctx.beginPath(); ctx.ellipse((k % 2 ? 14 : -14), -100 + k * 28, 16, 8, k % 2 ? 0.6 : -0.6, 0, 7); ctx.fill(); } ctx.restore(); }
    ctx.fillStyle = RED; ctx.fillRect(-30, 80, 60, 18); },
  coins(n = 5) { for (let i = 0; i < n; i++) { ctx.fillStyle = goldGrad(-60, -10, 60, 10); ctx.beginPath(); ctx.ellipse(0, -i * 18, 60, 18, 0, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD[3]; ctx.lineWidth = 2; ctx.stroke(); } },
  // --- lavanda
  bush(t = 0, c = '#8a6ad0') { const r = rng(4); ctx.strokeStyle = '#5a7a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 1.6, len = 160 + r() * 90, sw2 = Math.sin(t * 1.4 + i) * 0.04; const x2 = Math.cos(a + sw2) * len, y2 = Math.sin(a + sw2) * len; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(x2, y2); ctx.stroke();
      for (let k = 0; k < 6; k++) { const kk = 0.7 + k * 0.06; ctx.fillStyle = k % 2 ? c : mix(c, '#ffffff', 0.25); ctx.beginPath(); ctx.ellipse(x2 * kk + (k % 2 ? 4 : -4), y2 * kk, 7, 10, a + Math.PI / 2, 0, 7); ctx.fill(); } }
    ctx.fillStyle = '#3a5a2a'; ctx.beginPath(); ctx.ellipse(0, 60, 120, 40, 0, 0, 7); ctx.fill(); },
  tub(t = 0) { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-60, 110, [[0, '#c8a070'], [1, '#7a5430']]); ctx.beginPath(); ctx.moveTo(-200, -50); ctx.lineTo(200, -50); ctx.lineTo(160, 110); ctx.lineTo(-160, 110); ctx.closePath(); ctx.fill(); noShadow();
    ctx.strokeStyle = 'rgba(60,40,20,0.6)'; ctx.lineWidth = 6; for (const y of [-20, 70]) { ctx.beginPath(); ctx.moveTo(-195 + (y + 50) * 0.25, y); ctx.lineTo(195 - (y + 50) * 0.25, y); ctx.stroke(); }
    ctx.fillStyle = '#7ab8c8'; ctx.beginPath(); ctx.ellipse(0, -50, 196, 26, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(Math.sin(t) * 20, -50, 80, 10, 0, 0, 7); ctx.stroke();
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(-120 + i * 48, -58 + Math.sin(t * 2 + i) * 3); ctx.scale(0.18, 0.18); ctx.rotate(i); IL.flower('#b89af0'); ctx.restore(); } },
  shirt() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-150, 150, [[0, '#f6f8fb'], [1, '#c8d0dc']]); ctx.beginPath(); ctx.moveTo(-60, -150); ctx.lineTo(-160, -100); ctx.lineTo(-200, -10); ctx.lineTo(-140, 20); ctx.lineTo(-120, -20); ctx.lineTo(-120, 160); ctx.lineTo(120, 160); ctx.lineTo(120, -20); ctx.lineTo(140, 20); ctx.lineTo(200, -10); ctx.lineTo(160, -100); ctx.lineTo(60, -150); ctx.quadraticCurveTo(0, -110, -60, -150); ctx.fill(); noShadow();
    ctx.strokeStyle = 'rgba(120,130,150,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 160); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#a8b0c0'; ctx.beginPath(); ctx.arc(10, -80 + i * 55, 6, 0, 7); ctx.fill(); } },
  scissors() { ctx.save(); ctx.rotate(-0.4); for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * 0.18); ctx.fillStyle = vgrad(-10, 10, [[0, '#eef0f4'], [1, '#8a92a0']]); ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(170, -2 * s); ctx.lineTo(0, 8); ctx.fill();
    ctx.lineWidth = 14; ctx.strokeStyle = RED; ctx.beginPath(); ctx.ellipse(-70, s * 34, 36, 24, 0, 0, 7); ctx.stroke(); ctx.restore(); } ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill(); ctx.restore(); },
  sprig(c = '#9a7ad6') { ctx.strokeStyle = '#6f9a5a'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, -40); ctx.stroke(); for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? c : mix(c, '#ffffff', 0.25); ctx.beginPath(); ctx.ellipse((i % 2 ? 6 : -6), -40 - i * 11, 8, 10, 0, 0, 7); ctx.fill(); } },
  alembic(t = 0) { shadow(30, 14, 0.5); const cu = vgrad(-200, 200, [[0, '#f0a070'], [0.5, '#b8642e'], [1, '#6a3014']]); ctx.fillStyle = cu; ctx.beginPath(); ctx.ellipse(0, 60, 160, 140, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-70, -200, 0, -220); ctx.quadraticCurveTo(70, -200, 60, -60); ctx.fill(); noShadow(); ctx.strokeStyle = cu; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -215); ctx.quadraticCurveTo(160, -240, 300, -40); ctx.stroke();
    ctx.fillStyle = '#5a5a60'; ctx.fillRect(-170, 190, 340, 30); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(-70, 20, 26, 70, 0.2, 0, 7); ctx.fill();
    for (let k = 0; k < 4; k++) { const kk = ((t * 0.4 + k / 4) % 1); ctx.fillStyle = `rgba(240,240,240,${0.25 * (1 - kk)})`; ctx.beginPath(); ctx.arc(300 + kk * 40, -40 - kk * 200, 20 + kk * 40, 0, 7); ctx.fill(); } },
  soap() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-60, 60, [[0, '#d8c8f0'], [1, '#9a82c8']]); ctx.beginPath(); ctx.roundRect(-140, -60, 280, 120, 40); ctx.fill(); noShadow(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.roundRect(-110, -44, 220, 30, 15); ctx.fill();
    ctx.save(); ctx.translate(0, 18); ctx.scale(0.4, 0.4); ctx.rotate(Math.PI / 2); IL.sprig('#6a4aa8'); ctx.restore(); for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-120 + i * 50, -90 - (i % 2) * 30, 14 + (i % 3) * 6, 0, 7); ctx.stroke(); } },
  jug() { shadow(30, 14, 0.5); ctx.fillStyle = vgrad(-180, 180, [[0, '#8a7ae0'], [1, '#4a3a9a']]); ctx.beginPath(); ctx.roundRect(-120, -140, 240, 320, 40); ctx.fill(); ctx.beginPath(); ctx.roundRect(-30, -200, 90, 80, 14); ctx.fill(); noShadow();
    ctx.fillStyle = '#f6efe0'; ctx.beginPath(); ctx.roundRect(-90, -40, 180, 150, 16); ctx.fill(); ctx.save(); ctx.translate(0, 40); ctx.scale(0.6, 0.6); IL.sprig(); ctx.restore(); ctx.strokeStyle = '#4a3a9a'; ctx.lineWidth = 18; ctx.beginPath(); ctx.roundRect(80, -110, 60, 120, 30); ctx.stroke(); },
  mountain() { const p = () => { ctx.beginPath(); ctx.moveTo(-260, 160); ctx.lineTo(-60, -170); ctx.lineTo(10, -90); ctx.lineTo(80, -200); ctx.lineTo(280, 160); ctx.closePath(); }; shadow(30, 14, 0.5); p(); ctx.fillStyle = vgrad(-200, 160, [[0, '#6a6a8a'], [1, '#2a2a40']]); ctx.fill(); noShadow();
    ctx.fillStyle = '#f2f2f8'; ctx.beginPath(); ctx.moveTo(80, -200); ctx.lineTo(130, -120); ctx.lineTo(100, -130); ctx.lineTo(80, -110); ctx.lineTo(55, -150); ctx.closePath(); ctx.fill(); },
});
// ================================================================== EL HABA PROHIBIDA QUE ESTÁ EN TU PERFUME (estilo lujo)
// (las ayudas kf, S, sw, bob y C viven en lujo/lugares.js)

SCENES.gancho = S('morado', 0.5, (lt, d, c, t) => {
  const tp = C(c, 'perfume', d - 0.8); const sal = at(lt, tp - 0.6, 0.4);
  // plato, haba y prohibido
  ctx.save(); ctx.globalAlpha = 1 - sal; ctx.translate(0, sal * 260);
  let p = pop(lt, 0.05, 0.5); if (p) place(540, 1250, p.s, 0, p.a, () => IL.plate());
  const fall = bounce(at(lt, 0.15, 0.8)); const sy = lerp(420, 1190, fall);
  if (lt > 0.15) place(540, sy, 1.1, lerp(-1.2, -0.08, fall), 1, () => IL.seed());
  p = pop(lt, C(c, 't', 1.0), 0.4); if (p) place(540, 1190, lerp(1.6, 1, eOut(at(lt, C(c, 't', 1.0), 0.3))), 0, p.a, () => IL.ban({ r: 250 }));
  p = pop(lt, C(c, 'usa', 2.5), 0.5); if (p) place(230, 760, p.s, sw(lt, C(c, 'usa', 2.5)), p.a, () => IL.tag('EE. UU.', { w: 270, size: 50 }));
  p = pop(lt, C(c, 'anio', 3.1), 0.5); if (p) place(850, 800, p.s, sw(lt, C(c, 'anio', 3.1), -0.12), p.a, () => IL.tag('1954', { w: 240 }));
  ctx.restore();
  // ... y en tu perfume
  const up = eOut(at(lt, tp - 0.25, 0.7)); if (up > 0) { const by = lerp(2200, 1150, up) + bob(t);
    place(540, by, 1.25, 0, 1, () => IL.bottle({ label: 'TU\nPERFUME', lsize: 31 }));
    const k = at(lt, tp + 0.2, 0.6); if (k > 0) { place(lerp(540, 540, k), lerp(760, by + 40, eIn(k)), lerp(0.7, 0.28, k), 0.3, k < 1 ? 1 : 0, () => IL.seed({ glow: 1 })); dustBurst(lt, tp + 0.8, 540, by + 40, 22); }
    sparkles(t, 540, by - 40, 260, 280, 18, 5); }
});

SCENES.haba = S('cafe', 1, (lt, d, c, t) => {
  const ta = C(c, 'arbol', 1.8), tr = C(c, 'arrugada', 4), tv = C(c, 'vainilla', 5.2), tal = C(c, 'almendra', 6), th = C(c, 'heno', 6.7);
  const tree = pop(lt, ta - 0.1, 0.6, tr + 0.1); if (tree) place(300, 1020, tree.s * 0.95, 0, tree.a, () => IL.tree({ pods: true }));
  const [x, y, s] = kf(lt, [[0, [540, 1120, 1.6]], [ta - 0.1, [740, 1330, 1.0]], [tr - 0.1, [540, 1080, 2.3]], [tv - 0.2, [540, 940, 1.6]]], 0.6);
  const p = pop(lt, 0.0, 0.5); if (p) place(x, y + bob(t, 6), s * p.s, Math.sin(t * 0.6) * 0.12 - 0.1, p.a, () => IL.seed({ glow: at(lt, tr, 0.3) * (1 - at(lt, tr + 0.9, 0.4)) }));
  if (lt > tr && lt < tv) sparkles(t, x, y, 300, 120, 12, 7);
  const cards = [[tv, 220, 1440, () => IL.vanillaPod(), 'vainilla'], [tal, 540, 1500, () => IL.almond(), 'almendra'], [th, 860, 1440, () => IL.hay(), 'heno']];
  for (const [ta2, cx, cy, f, lab] of cards) { const q = pop(lt, ta2 - 0.1, 0.45); if (q) place(cx, cy + bob(t, 6, 1.3, cx), q.s, 0, q.a, () => IL.card(() => f(), lab, { size: 210 })); }
});

SCENES.cumarina = S('noche', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 1.6), tc = C(c, 'cumaru', 3.5);
  const sd = 1 - at(lt, tt - 0.3, 0.4); if (sd > 0) place(540, 1080, 1.4 * lerp(0.6, 1, sd), 0, sd, () => IL.seed());
  const [x, y, s] = kf(lt, [[0, [540, 1060, 1.35]], [tc - 0.1, [540, 900, 1.0]]]);
  if (lt > tt - 0.3) place(x, y + bob(t, 6), s, Math.sin(t * 0.5) * 0.08, 1, () => IL.coumarin({ p: ease(at(lt, tt - 0.3, 1.1)) }));
  let p = pop(lt, tt + 0.4, 0.45, tc); if (p) place(540, 1380, p.s, 0, p.a, () => chip('cumarina', 0, 0, { size: 46 }));
  p = pop(lt, tc - 0.1, 0.5); if (p) place(320, 1420, p.s, sw(lt, tc), p.a, () => IL.tag('cumarú', { w: 300, size: 54, sl: 110 }));
  p = pop(lt, tc + 0.2, 0.5); if (p) place(780, 1440, p.s * 0.55, 0, p.a, () => IL.tree());
  p = pop(lt, tc + 0.6, 0.45); if (p) place(320, 1580, p.s, 0, p.a, () => chip('nombre tupí', 0, 0, { size: 32 }));
});

SCENES.perkin = S('azul', 0.4, (lt, d, c, t) => {
  const tt = C(c, 't', 2.6), ta = C(c, 'arbol', 3.9);
  let p = pop(lt, 0.05, 0.5); if (p) place(540, 640, p.s, 0, p.a, () => text('1868', 0, 0, { size: 170, gold: true }));
  p = pop(lt, 0.3, 0.5); if (p) place(540, 1230, p.s, 0, p.a, () => IL.flask({}, t));
  const k = eOut(at(lt, tt - 0.2, 0.9)); if (k > 0) place(540, lerp(1150, 900, k), lerp(0.2, 0.62, k), Math.sin(t * 0.6) * 0.1, clamp(k * 2), () => IL.coumarin({}));
  if (k > 0) sparkles(t, 540, 900, 200, 120, 10, 4);
  p = pop(lt, ta - 0.5, 0.5); if (p) place(880, 1500, p.s * 0.42, 0, p.a * 0.85, () => IL.tree());
  p = pop(lt, ta, 0.35); if (p) place(880, 1450, p.s * 0.9, 0, p.a, () => IL.cross());
});

SCENES.fougere = S('verde', 0.7, (lt, d, c, t) => {
  const tr = C(c, 'royale', 3.4), tb = C(c, 'barberia', 6), tl = C(c, 'lavanda', 6.9), tm = C(c, 'musgo', 7.6), tc = C(c, 'cumarina', 7.9);
  let p = pop(lt, 0.05, 0.5, tb); if (p) place(540, 620, p.s, 0, p.a, () => text('1882', 0, 0, { size: 170, gold: true }));
  const [y, s] = kf(lt, [[0, [1160, 1.2]], [tb - 0.2, [950, 0.95]]]);
  p = pop(lt, 0.3, 0.55); if (p) place(540, y + bob(t), s * p.s, 0, p.a, () => IL.flacon({ label: '1882' }));
  sparkles(t, 540, y, 220, 220, 12, 9);
  p = pop(lt, tr - 0.1, 0.45, tb); if (p) place(540, 1440, p.s, 0, p.a, () => chip('Fougère Royale', 0, 0, { size: 48 }));
  for (const sx of [130, 950]) { const q = pop(lt, tb - 0.1, 0.5); if (q) place(sx, 1000, q.s * 0.8, 0, q.a, () => IL.barberPole(t)); }
  const cards = [[tl, 230, 1440, () => IL.lavender(), 'lavanda'], [tm, 540, 1500, () => IL.moss(), 'musgo'], [tc, 850, 1440, () => { ctx.scale(0.42, 0.42); IL.coumarin({}); }, 'cumarina']];
  for (const [ta2, cx, cy, f, lab] of cards) { const q = pop(lt, ta2 - 0.1, 0.45); if (q) place(cx, cy + bob(t, 6, 1.3, cx), q.s, 0, q.a, () => IL.card(() => f(), lab, { size: 210 })); }
});

SCENES.prohibida = S('rojo', 0.3, (lt, d, c, t) => {
  const tt = C(c, 't', 0.45), th = C(c, 'higado', 3.2), tn = C(c, 'animales', 4.2);
  const [x, y, s] = kf(lt, [[0, [540, 1100, 1.5]], [th - 0.2, [860, 700, 0.6]]]);
  place(x, y + bob(t, 5), s, -0.1, 1, () => { IL.medal(170); IL.seed(); });
  let p = pop(lt, tt + 0.3, 0.3); if (p) place(x, y, s * lerp(1.8, 1, eOut(at(lt, tt + 0.3, 0.25))), -0.18, p.a, () => IL.stamp('PROHIBIDA', { size: 54 }));
  const [ly, ls] = kf(lt, [[0, [1120, 1.4]], [tn - 0.2, [1000, 1.15]]]);
  p = pop(lt, th - 0.1, 0.5); if (p) place(500, ly + bob(t, 6), ls * p.s, 0, p.a, () => IL.liver());
  p = pop(lt, th + 0.1, 0.45); if (p) place(900, 1160, p.s, 0, p.a, () => { IL.meter(0.15 + 0.8 * eOut(at(lt, th + 0.3, 1.2)), { h: 340 }); });
  p = pop(lt, th + 0.3, 0.45); if (p) place(900, 1380, p.s, 0, p.a, () => chip('dosis alta', 0, 0, { size: 30 }));
  p = pop(lt, tn - 0.1, 0.5); if (p) place(450, 1460, p.s * 1.05, 0, p.a, () => IL.mouse());
  p = pop(lt, tn + 0.3, 0.45); if (p) place(470, 1600, p.s, 0, p.a, () => chip('laboratorio', 0, 0, { size: 32 }));
});

SCENES.vainilla = S('oro', 0.8, (lt, d, c, t) => {
  const tt = C(c, 't', 1.1), tk = C(c, 'tonka', 3.3), tb = C(c, 'buena', 5.2), te = C(c, 'etiqueta', 5.8);
  const [x, y, s] = kf(lt, [[0, [540, 1100, 1.3]], [tk - 0.3, [210, 760, 0.5]]]);
  let p = pop(lt, Math.max(0.05, tt - 0.3), 0.5); if (p) place(x, y + bob(t, 6), s * p.s, -0.05, p.a, () => IL.doc());
  const sc = pop(lt, tk - 0.3, 0.55); if (!sc) return;
  const tilt = kf(lt, [[0, 0], [tk + 0.2, -0.16], [tb, 0.13]], 0.8) + sw(lt, tb, 0.03);
  const left = lt > tk ? () => { ctx.save(); ctx.translate(0, -110); ctx.scale(0.5, 0.5); IL.bottle({ label: 'VAINILLA\nBARATA', lsize: 30, liq: '#3a2010' }); ctx.restore(); ctx.save(); ctx.translate(0, -190); ctx.scale(0.36, 0.36); IL.seed(); ctx.restore(); } : null;
  const right = lt > tb - 0.1 ? () => { ctx.save(); ctx.translate(0, -110); ctx.scale(0.5 * back((lt - tb + 0.1) / 0.35), 0.5 * back((lt - tb + 0.1) / 0.35)); IL.bottle({ label: 'VAINILLA', lsize: 32, liq: '#6a4018' }); ctx.restore(); } : null;
  place(540, 1250, sc.s * 1.12, 0, sc.a, () => IL.scale(tilt, left, right));
  p = pop(lt, tk + 0.2, 0.45); if (p) place(230, 1650, p.s, 0, p.a, () => chip('con tonka', 0, 0, { size: 32, c: '#ff9a8a' }));
  p = pop(lt, tb + 0.1, 0.45); if (p) place(850, 1650, p.s, 0, p.a, () => chip('vainilla real', 0, 0, { size: 32 }));
  const mk = eOut(at(lt, te - 0.2, 0.6)); if (mk > 0) { place(lerp(1150, 900, mk), lerp(1700, 1180, mk), 0.6, 0, 1, () => IL.magnifier()); }
  p = pop(lt, te + 0.4, 0.4); if (p) place(900, 900, p.s, 0, p.a, () => IL.check());
});

SCENES.canela = S('cafe', 0.6, (lt, d, c, t) => {
  const tt = C(c, 't', 0.6), tr = C(c, 'rollos', 5.6), tl = C(c, 'limite', 6.6), tc = C(c, 'ceilan', 10), tk = C(c, 'casi', 11.2);
  const fase2 = at(lt, tc - 0.4, 0.4);
  // cassia
  const [x, y, s] = kf(lt, [[0, [540, 1120, 1.15]], [tr - 0.2, [200, 1180, 0.62]], [tc - 0.3, [260, 1160, 0.8]]]);
  let p = pop(lt, Math.max(0, tt - 0.2), 0.5); if (p) place(x, y + bob(t, 5), s * p.s, 0, p.a, () => IL.cinnamon());
  p = pop(lt, tt + 0.2, 0.45); if (p) place(x, y + 240 * s + 40, p.s, 0, p.a, () => chip('cassia', 0, 0, { size: 38 }));
  p = pop(lt, tt + 1.0, 0.5, tr - 0.2); if (p) place(800, 860, p.s * 0.45, Math.sin(t * 0.7) * 0.2, p.a, () => IL.coumarin({}));
  // Dinamarca 2013
  ctx.save(); ctx.globalAlpha = 1 - fase2;
  p = pop(lt, tr - 0.1, 0.5); if (p) place(570, 1150 + bob(t, 6), p.s * 1.1, 0, p.a, () => IL.bun());
  p = pop(lt, tr + 0.2, 0.5); if (p) place(560, 760, p.s, sw(lt, tr + 0.2), p.a, () => IL.tag('2013', { w: 230, sl: 200 }));
  p = pop(lt, tr + 0.5, 0.45); if (p) place(570, 1390, p.s, 0, p.a, () => chip('Dinamarca', 0, 0, { size: 36 }));
  p = pop(lt, tl - 0.1, 0.5); if (p) { const v = kf(lt, [[0, 0.2], [tl, 0.78], [tl + 1.6, 0.42]], 0.9); place(900, 1180, p.s, 0, p.a, () => IL.meter(v, { h: 360, limit: 0.5 })); }
  p = pop(lt, tl + 0.2, 0.45); if (p) place(900, 950, p.s, 0, p.a, () => chip('límite UE', 0, 0, { size: 30 }));
  ctx.restore();
  // Ceilán (la de México)
  if (fase2 > 0) { p = pop(lt, tc - 0.1, 0.5); if (p) { place(470, 1180, p.s * 0.6, 0, p.a, () => IL.meter(0.82, { h: 380 }));
      place(720, 1160 + bob(t, 5, 1.3, 2), p.s * 0.8, 0, p.a, () => IL.cinnamon({ c: '#d08a52' })); }
    p = pop(lt, tc + 0.3, 0.45); if (p) place(720, 1400, p.s, 0, p.a, () => chip('Ceilán · México', 0, 0, { size: 36 }));
    p = pop(lt, tk - 0.2, 0.5); if (p) place(930, 1180, p.s * 0.6, 0, p.a, () => IL.meter(lerp(0.5, 0.06, eOut(at(lt, tk - 0.1, 0.7))), { h: 380 })); }
});

SCENES.piel = S('morado', 0.5, (lt, d, c, t) => {
  const tt = C(c, 't', 1.3), ta = C(c, 'alergia', 3.5), tc = C(c, 'caja', 6.4);
  const fin = at(lt, tc - 0.3, 0.4);
  ctx.save(); ctx.globalAlpha = 1 - fin;
  const [x, y, s] = kf(lt, [[0, [540, 1130, 1.25]], [ta - 0.2, [300, 1020, 0.85]]]);
  let p = pop(lt, 0.05, 0.5); if (p) place(x, y + bob(t), s * p.s, 0, p.a, () => IL.bottle({ label: 'EAU DE\nPARFUM' }));
  // gotitas finas que salen de la tapa
  const k = lt - tt; if (k > 0 && k < 2.2) { const r = rng(14); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 40; i++) { const a = -0.9 + (r() - 0.5) * 0.7, sp = 160 + r() * 260, dl = r() * 0.5; const kk = k - dl; if (kk <= 0 || kk > 1.4) continue;
      ctx.fillStyle = `rgba(255,230,190,${0.7 * (1 - kk / 1.4)})`; ctx.beginPath(); ctx.arc(x + 30 * s + Math.cos(a) * sp * kk, y - 230 * s + Math.sin(a) * sp * kk, 3 + r() * 3, 0, 7); ctx.fill(); } ctx.restore(); }
  p = pop(lt, ta - 0.1, 0.5); if (p) place(680, 1380, p.s * 0.85, 0, p.a, () => IL.rash());
  p = pop(lt, ta + 0.3, 0.45); if (p) place(680, 1540, p.s, 0, p.a, () => chip('alergia en algunas personas', 0, 0, { size: 30 }));
  ctx.restore();
  p = pop(lt, tc - 0.2, 0.55); if (p) { place(540, 1150, p.s * 1.25, 0, p.a, () => IL.box()); sparkles(t, 540, 1150, 260, 320, 12, 3); }
  p = pop(lt, tc + 0.1, 0.45); if (p) place(540, 1590, p.s, 0, p.a, () => chip('Europa: va en la caja', 0, 0, { size: 32 }));
});

SCENES.final = S('oro', 1, (lt, d, c, t) => {
  const tco = C(c, 'coumarin', 1.6), tm = C(c, 'coment', 3.2);
  const [by, bs] = kf(lt, [[0, [1150, 1.25]], [tm - 0.3, [1280, 1.05]]]);
  place(540, by, bs, 0, 1, () => IL.box({}, eOut(at(lt, tco - 0.1, 0.4))));
  const mk = kf(lt, [[0, [900, 1650]], [0.3, [720, 1400]], [tco - 0.4, [540 - 110 * bs, by + 112 * bs]]], 0.7);
  place(mk[0], mk[1], 0.75, 0, 1 - at(lt, tm - 0.2, 0.3), () => IL.magnifier());
  let p = pop(lt, tm - 0.1, 0.55); if (p) { place(540, 720 + bob(t, 8), p.s * 1.1, -0.1 + Math.sin(t * 0.8) * 0.06, p.a, () => IL.seed({ glow: 0.6 })); sparkles(t, 540, 720, 280, 130, 16, 11); }
  dustBurst(lt, tm, 540, 720, 26);
  p = pop(lt, tm + 0.5, 0.45); if (p) place(870, 900, p.s * 0.55, 0, p.a, () => IL.bubble());
});
window.ready = true;
