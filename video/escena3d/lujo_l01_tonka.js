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
function background(t, tint, rays = 0) {
  const [top, bot, bk] = tint;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(0.55, mix(top, bot, 0.6)); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, 760); gl.addColorStop(0, rgba(bk, 0.16)); gl.addColorStop(1, rgba(bk, 0)); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const b of BOKEH) { const y = ((b.y - t * b.sp) % (H + 200) + H + 200) % (H + 200) - 100; const x = b.x + Math.sin(t * 0.3 + b.ph) * 30;
    const tw = 0.75 + 0.25 * Math.sin(t * 0.8 + b.ph * 3);
    const rg = ctx.createRadialGradient(x, y, b.r * 0.55, x, y, b.r); rg.addColorStop(0, rgba(bk, b.a * tw)); rg.addColorStop(0.85, rgba(bk, b.a * tw * 0.8)); rg.addColorStop(1, rgba(bk, 0));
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
const TR = 0.4;
function beatIdx(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return i; }
function cuesOf(b) { const c = {}; for (const [k, v] of Object.entries(b.cues || {})) c[k] = v - b.start; return c; }
function drawBeat(i, t, c2) { const b = timeline.beats[i]; const lt = t - b.start; const prev = ctx; ctx = c2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const f = SCENES[b.scene]; let r = {}; const tint = TINTS[(f && f.tint) || 'morado'];
  background(t, tint, (f && f.rays) || 0);
  const z = 1 + 0.035 * clamp(lt / Math.max(1, b.end - b.start)); ctx.save(); ctx.translate(W / 2, H * 0.58); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.58);
  if (f) r = f(lt, b.end - b.start, cuesOf(b), t) || {}; ctx.restore(); ctx = prev; return r; }

window.renderAt = t => {
  ctx = out.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const i = beatIdx(t); const b = timeline.beats[i]; const lt = t - b.start;
  if (i > 0 && lt < TR) { const k = ease(lt / TR);
    drawBeat(i - 1, t, tmpA.getContext('2d')); drawBeat(i, t, tmpB.getContext('2d'));
    ctx.globalAlpha = 1; ctx.drawImage(tmpA, 0, 0);
    ctx.save(); ctx.globalAlpha = k; const s = lerp(1.06, 1, k); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(tmpB, -W / 2, -H / 2); ctx.restore(); }
  else { drawBeat(i, t, tmpB.getContext('2d')); ctx.drawImage(tmpB, 0, 0); }
  ctx.globalAlpha = 1; ctx.drawImage(VIGN, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(GRAIN, 0, 0);
  captions(t);
  return out.toDataURL('image/jpeg', 0.93);
};
// ================================================================== EL HABA PROHIBIDA QUE ESTÁ EN TU PERFUME (estilo lujo)
// kf: valor que cambia en cada momento clave (se mueve suave durante `dur` segundos desde ese momento)
function kf(lt, keys, dur = 0.6) { let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t0, nv] = keys[i]; if (t0 == null || !Number.isFinite(t0)) continue; const k = ease((lt - t0) / dur); if (k <= 0) break;
    v = Array.isArray(v) ? v.map((x, j) => lerp(x, nv[j], k)) : lerp(v, nv, k); }
  return v; }
const S = (tint, rays, fn) => Object.assign(fn, { tint, rays });
const sw = (lt, t0, amp = 0.12) => Math.sin((lt - t0) * 3.2) * amp * Math.exp(-Math.max(0, lt - t0) * 1.2);   // balanceo que se calma
const bob = (t, a = 8, f = 1.4, ph = 0) => Math.sin(t * f + ph) * a;
const C = (c, k, def) => c[k] ?? def;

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
