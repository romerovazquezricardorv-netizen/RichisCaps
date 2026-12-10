// Pruebas de humo con Playwright:  npm install && npx playwright install chromium && npm test
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { startServer, openApp, readData, seed, seedConVentas, venta, ymd } from './helpers.mjs';

const TABS = ['hoy', 'panel', 'stock', 'ventas', 'otros', 'ajustes'];
const { server, url } = await startServer();
const browser = await chromium.launch();
let fails = 0;

async function prueba(nombre, fn) {
  try { await fn(); console.log('  ✓', nombre); }
  catch (e) { fails++; console.log('  ✗', nombre, '\n     ', e.message.split('\n')[0]); }
}
const plus = (page, sel, veces) => (async () => { for (let i = 0; i < veces; i++) await page.click(sel); })();
const cobrar = async (page, sel, veces) => { await plus(page, sel, veces); await page.click('#ticket .cobrar'); };
const N1 = '.prod.n1 .plus', N2 = '.prod.n2 .plus', P = '.prod.p .plus';          // los tres apartados de Hoy
const dinero = t => parseInt(t.replace(/[^0-9]/g, ''), 10);
// lee un número del panel: ámbito (all | M | C), tipo (one | two | prem) y cuenta (A | G | I | amt)
const celda = async (page, sc, kind, c) =>
  dinero(await page.textContent(`.kind[data-scope="${sc}"][data-kind="${kind}"] ${c === 'amt' ? '.amt' : '.c' + c + ' b'}`));

console.log('Gorv · pruebas de humo');

await prueba('carga y recorre las 5 pestañas sin errores', async () => {
  const { ctx, page, errors } = await openApp(browser, url, { data: seedConVentas() });
  for (const t of TABS) await page.evaluate(x => go(x), t);
  await ctx.close();
  assert.deepEqual(errors, []);
});

await prueba('sin scroll horizontal a 360, 390 y 412 px (con ventas y ticket lleno)', async () => {
  for (const width of [360, 390, 412]) {
    const { ctx, page } = await openApp(browser, url, { width, data: seedConVentas() });
    await page.evaluate(() => { cart('n1', 1); cart('n2', 1); cart('p', 1); });
    for (const t of TABS) {
      await page.evaluate(x => go(x), t);
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(sobra <= 0, `se desborda ${sobra}px en "${t}" a ${width}px`);
    }
    await ctx.close();
  }
});

/* ---------- 1. Hoy: tres apartados separados ---------- */

await prueba('Hoy tiene tres apartados separados: $89, promo $170 y premium $185', async () => {
  const { ctx, page } = await openApp(browser, url);
  const n = await page.locator('.prod').count();
  const txt = sel => page.textContent(sel).then(x => x.replace(/\s+/g, ' '));
  const t1 = await txt('.prod.n1 .ph'), t2 = await txt('.prod.n2 .ph'), t3 = await txt('.prod.p .ph');
  await ctx.close();
  assert.equal(n, 3);
  assert.ok(t1.includes('$89'), t1);
  assert.ok(t2.includes('$170'), t2);
  assert.ok(t3.includes('$185'), t3);
});

await prueba('switch de temporada en el encabezado (solo en Hoy) y la fecha al centro', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  const antes = [await page.getAttribute('#seasonSw', 'aria-checked'), await page.textContent('.prod.n1 .pprice')];
  await page.click('#seasonSw');
  const despues = [await page.getAttribute('#seasonSw', 'aria-checked'), await page.textContent('.prod.n1 .pprice'), await page.textContent('#seasonSw')];
  const centro = await page.evaluate(() => { const r = $('#subtitle').getBoundingClientRect(), h = $('header').getBoundingClientRect(); return [r.left > h.width * .2, r.right < h.width * .8]; });
  await page.evaluate(() => go('panel'));
  const enPanel = await page.isVisible('#seasonSw');
  const d = await readData(page);
  await ctx.close();
  assert.deepEqual(antes, ['false', '$89']);
  assert.deepEqual(despues.slice(0, 2), ['true', '$95']);
  assert.ok(despues[2].includes('alta'), despues[2]);
  assert.deepEqual(centro, [true, true]);
  assert.equal(enPanel, false);
  assert.equal(d.settings.season, 'alta');
  assert.deepEqual(errors, []);
});

await prueba('gorra $89: cuesta $89 (A 50 · G 9 · I 30) y descuenta 1 del local', async () => {
  const { ctx, page } = await openApp(browser, url);
  await cobrar(page, N1, 1);
  const d = await readData(page);
  await ctx.close();
  const s = d.sales[0];
  assert.equal(d.sales.length, 1);
  assert.deepEqual([s.kind, s.k, s.total, s.A, s.G, s.I], ['one', 1, 89, 50, 9, 30]);
  assert.equal(d.stock.normal.M, 9);
});

await prueba('promo $170: un toque = $170 (A 100 · G 10 · I 60) y descuenta 2 normales', async () => {
  const { ctx, page } = await openApp(browser, url);
  await cobrar(page, N2, 1);
  const d = await readData(page);
  await ctx.close();
  const s = d.sales[0];
  assert.deepEqual([s.kind, s.k, s.n, s.total, s.A, s.G, s.I], ['two', 1, 2, 170, 100, 10, 60]);
  assert.equal(d.stock.normal.M, 8);
});

await prueba('premium $185 (A 100 · G 25 · I 60)', async () => {
  const { ctx, page } = await openApp(browser, url);
  await cobrar(page, P, 1);
  const d = await readData(page);
  await ctx.close();
  const s = d.sales[0];
  assert.deepEqual([s.kind, s.total, s.A, s.G, s.I], ['prem', 185, 100, 25, 60]);
  assert.equal(d.stock.premium.M, 2);
});

await prueba('ticket mixto: 2 de $89 + 1 promo + 1 premium = 3 registros; Deshacer los quita todos', async () => {
  const { ctx, page } = await openApp(browser, url);
  await plus(page, N1, 2); await plus(page, N2, 1); await plus(page, P, 1);
  const total = dinero(await page.textContent('#ticket .tkinfo b'));
  await page.click('#ticket .cobrar');
  const d = await readData(page);
  await page.click('#toast button');
  const d2 = await readData(page);
  await ctx.close();
  assert.equal(total, 178 + 170 + 185);
  assert.deepEqual(d.sales.map(s => [s.kind, s.total]).sort(), [['one', 178], ['prem', 185], ['two', 170]]);
  assert.equal(d.stock.normal.M, 10 - 2 - 2);
  assert.equal(d.stock.premium.M, 2);
  assert.equal(d2.sales.length, 0);
  assert.equal(d2.stock.normal.M, 10);
  assert.equal(d2.stock.premium.M, 3);
});

await prueba('temporada alta: gorra $95 y promo $180', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => setSeason('alta'));
  await cobrar(page, N1, 1);
  await cobrar(page, N2, 1);
  const v = (await readData(page)).sales.map(s => s.total);
  await ctx.close();
  assert.deepEqual(v, [95, 180]);
});

await prueba('las gorras normales se comparten entre "$89" y "promo": no se vende de más', async () => {
  const data = seed(); data.stock.normal.M = 3;
  const { ctx, page } = await openApp(browser, url, { data });
  await page.click(N2);                                  // la promo usa 2 de las 3
  const unoLibre = !(await page.isDisabled(N1));
  await page.click(N1);                                  // queda 0
  const todoBloqueado = (await page.isDisabled(N1)) && (await page.isDisabled(N2));
  await ctx.close();
  assert.ok(unoLibre, 'debería quedar 1 para vender a $89');
  assert.ok(todoBloqueado, 'ya no debería dejar agregar más');
});

await prueba('Deshacer regresa la gorra al inventario', async () => {
  const { ctx, page } = await openApp(browser, url);
  await cobrar(page, N1, 1);
  await page.click('#toast button');
  const d = await readData(page);
  await ctx.close();
  assert.equal(d.sales.length, 0);
  assert.equal(d.stock.normal.M, 10);
});

await prueba('no deja vender lo que no hay (premium en Carrillo = 0)', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => setLoc('C'));
  const bloqueado = await page.isDisabled(P);
  await ctx.close();
  assert.ok(bloqueado);
});

/* ---------- Roble: tercer local con poco espacio ---------- */

await prueba('Roble: los datos viejos (sin Roble) se cargan con Roble en 0 y espacio para 5', async () => {
  const { ctx, page, errors } = await openApp(browser, url);       // seed() no trae Roble
  const d = await page.evaluate(() => ({ n: S.stock.normal.R, p: S.stock.premium.R, cap: S.settings.cap.R }));
  await ctx.close();
  assert.deepEqual(d, { n: 0, p: 0, cap: 5 });
  assert.deepEqual(errors, []);
});

await prueba('Roble: mover gorras de Bodega, vender ahí y verlo en el panel y el historial', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  await page.evaluate(() => go('stock'));
  await page.click('details:has-text("Mover gorras") summary').catch(() => {});
  await page.evaluate(() => { $('#mvT').value = 'normal'; $('#mvFrom').value = 'bodega'; $('#mvTo').value = 'R'; $('#mvQty').value = '4'; mover(); });
  const exhibidas = (await page.textContent('.sk.space .big')).replace(/\s+/g, ' ').trim();
  await page.evaluate(() => go('hoy'));
  await page.click('.locs button:has-text("Roble")');
  const heroRoble = await page.isVisible('.hero.R');
  await cobrar(page, N1, 1);
  await page.evaluate(() => go('panel'));
  const roble = await celda(page, 'R', 'one', 'amt');
  await page.evaluate(() => go('ventas'));
  const filtro = await page.locator('.filters select >> nth=0').evaluate(s => [...s.options].map(o => o.textContent));
  const d = await readData(page);
  await ctx.close();
  assert.equal(exhibidas, '4 de 5');
  assert.ok(heroRoble);
  assert.equal(roble, 89);
  assert.deepEqual(filtro, ['Todos', 'Morelos', 'Carrillo', 'Roble']);
  assert.deepEqual([d.stock.normal.bodega, d.stock.normal.R, d.sales[0].loc], [16, 3, 'R']);
  assert.deepEqual(errors, []);
});

await prueba('Roble: avisa antes de pasar el espacio y deja cancelar', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('stock'));
  let aviso = '';
  page.once('dialog', dlg => { aviso = dlg.message(); dlg.dismiss(); });
  const r = await page.evaluate(() => { $('#mvT').value = 'normal'; $('#mvFrom').value = 'bodega'; $('#mvTo').value = 'R'; $('#mvQty').value = '6'; mover(); return [S.stock.normal.R, S.stock.normal.bodega]; });
  await ctx.close();
  assert.ok(aviso.includes('caben 5'), aviso);
  assert.deepEqual(r, [0, 20]);                                // al cancelar no se mueve nada
});

/* ---------- Otros ingresos: lo que se vende además de gorras ---------- */

const llenarOtro = async (page, v) => {
  for (const [id, x] of Object.entries(v)) await page.fill('#' + id, String(x));
};

await prueba('otros ingresos: escribir qué se vendió, precio, costo y AGI; la Ganancia es lo que sobra', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  await page.click('nav button[data-t="otros"]');
  const pregunta = await page.textContent('h2.ask');
  await llenarOtro(page, { oName: 'Llavero', oQty: 3, oPrice: 50, oCost: 20, oA: 30, oI: 45 });
  const vivo = await page.textContent('#oRes .cG b');
  await page.click('text=Registrar venta');
  const d = await readData(page);
  const fila = await page.textContent('.list .srow');
  const limpio = await page.inputValue('#oName');
  await ctx.close();
  assert.equal(pregunta.trim(), '¿Qué vendiste?');
  assert.equal(dinero(vivo), 75);                              // 150 − 30 − 45
  const o = d.otros[0];
  assert.deepEqual([o.name, o.qty, o.price, o.cost, o.total, o.costT, o.A, o.G, o.I], ['Llavero', 3, 50, 20, 150, 60, 30, 75, 45]);
  assert.ok(fila.includes('3 × Llavero'), fila);
  assert.equal(limpio, '');
  assert.deepEqual(d.sales, []);                               // no se mezcla con las gorras
  assert.deepEqual(errors, []);
});

await prueba('otros ingresos: el AGI se calcula solo con el monto, se puede cambiar a mano y volver al automático', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  await page.evaluate(() => go('otros'));
  await page.fill('#oName', 'Cartera');
  await page.fill('#oPrice', '200');
  const auto1 = [await page.inputValue('#oA'), await page.inputValue('#oI'), dinero(await page.textContent('#oRes .cG b'))];
  await page.fill('#oQty', '2');                               // al cambiar la cantidad se recalcula
  const auto2 = [await page.inputValue('#oA'), await page.inputValue('#oI')];
  await page.fill('#oA', '100');                               // a mano
  await page.fill('#oPrice', '300');                           // ya no lo pisa
  const mano = [await page.inputValue('#oA'), await page.inputValue('#oI')];
  await page.click('#oAuto button');                           // "Calcular automático"
  const otraVez = [await page.inputValue('#oA'), await page.inputValue('#oI')];
  await page.click('text=Registrar venta');
  const o = (await readData(page)).otros[0];
  await ctx.close();
  assert.deepEqual(auto1, ['112', '68', 20]);                  // 56 % y 34 % de $200; Ganancia $20
  assert.deepEqual(auto2, ['224', '136']);                     // de $400
  assert.deepEqual(mano, ['100', '136']);
  assert.deepEqual(otraVez, ['336', '204']);                   // de $600
  assert.deepEqual([o.total, o.A, o.G, o.I], [600, 336, 60, 204]);
  assert.deepEqual(errors, []);
});

await prueba('panel: Ingresos del mes y su AGI suman gorras + otros ingresos; también la gráfica y la lista de meses', async () => {
  const data = seedConVentas(), h = ymd(new Date());
  data.otros = [{ id: 'o1', date: h, name: 'Cartera', qty: 1, price: 250, cost: 120, total: 250, costT: 120, A: 140, G: 25, I: 85 }];
  const { ctx, page, errors } = await openApp(browser, url, { data });
  await page.evaluate(() => go('panel'));
  const lg = (await page.$$eval('.hero.dark .lg b', bs => bs.map(b => b.textContent))).map(dinero);
  const r = {
    total: dinero(await page.textContent('.hero.dark .big')),
    split: (await page.textContent('.hero.dark .hsplit')).replace(/\s+/g, ' ').trim(),
    gorras: await page.textContent('.donut text'),
    costo: dinero(await page.textContent('.kv:has-text("Costo de lo vendido") b')),
    mes: dinero(await page.textContent('.mrow.sel .amt')),
    barra: await page.getAttribute('.col.sel', 'aria-label')
  };
  await ctx.close();
  assert.equal(r.total, 1590);                                 // 1340 de gorras + 250 de otros
  assert.deepEqual(lg, [750 + 140, 140 + 25, 450 + 85]);       // AGI de gorras + AGI de la cartera
  assert.equal(r.split, 'Gorras $1,340 · Otros ingresos $250');
  assert.equal(r.gorras, '12');                                // la dona sigue contando solo gorras
  assert.equal(r.costo, 432 + 120);
  assert.equal(r.mes, 1590);
  assert.ok(r.barra.includes('$1,590'), r.barra);
  assert.deepEqual(errors, []);
});

await prueba('Ajustes: los % del AGI automático de Otros ingresos se guardan y se usan', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('ajustes'));
  await page.fill('#oPA', '40'); await page.fill('#oPI', '50');
  await page.click('text=Guardar ajustes');
  await page.evaluate(() => go('otros'));
  await page.fill('#oPrice', '100');
  const r = [await page.inputValue('#oA'), await page.inputValue('#oI')];
  await page.evaluate(() => go('ajustes'));
  await page.fill('#oPA', '70'); await page.fill('#oPI', '40');
  await page.click('text=Guardar ajustes');
  const aviso = await page.textContent('#toast');
  const d = await readData(page);
  await ctx.close();
  assert.deepEqual(r, ['40', '50']);
  assert.ok(aviso.includes('100 %'), aviso);
  assert.deepEqual(d.settings.otrosAgi, { A: 40, I: 50 });
});

await prueba('otros ingresos: pide producto y precio, y no deja que A + I pasen del total', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('otros'));
  await page.click('text=Registrar venta');
  const t1 = await page.textContent('#toast');
  await llenarOtro(page, { oName: 'Funda' });
  await page.click('text=Registrar venta');
  const t2 = await page.textContent('#toast');
  await llenarOtro(page, { oPrice: 100, oA: 80, oI: 40 });
  const aviso = await page.isVisible('#oRes .warn');
  await page.click('text=Registrar venta');
  const d = await readData(page);
  await ctx.close();
  assert.ok(t1.includes('qué vendiste'), t1);
  assert.ok(t2.includes('precio'), t2);
  assert.ok(aviso);
  assert.deepEqual(d.otros || [], []);
});

await prueba('otros ingresos: lo más vendido aparece arriba y se llena al tocarlo; el panel lo suma', async () => {
  const data = seed(), h = ymd(new Date());
  data.otros = [
    { id: 'o1', date: h, name: 'Llavero', qty: 2, price: 50, cost: 20, total: 100, costT: 40, A: 20, G: 50, I: 30 },
    { id: 'o2', date: h, name: 'Llavero', qty: 1, price: 55, cost: 20, total: 55, costT: 20, A: 10, G: 30, I: 15 },
    { id: 'o3', date: h, name: 'Gorra bordada', qty: 1, price: 250, cost: 120, total: 250, costT: 120, A: 50, G: 150, I: 50 }];
  const { ctx, page, errors } = await openApp(browser, url, { data });
  await page.evaluate(() => go('otros'));
  const frec = await page.locator('.frec button').allTextContents();
  await page.click('.frec button >> nth=0');
  const lleno = [await page.inputValue('#oName'), await page.inputValue('#oQty'), await page.inputValue('#oPrice'), await page.inputValue('#oCost'), await page.inputValue('#oA'), await page.inputValue('#oI')];
  await page.evaluate(() => go('panel'));
  const panelOtros = dinero(await page.textContent('.scope:has(h2:text-is("Otros ingresos")) .amt'));
  const heroGorras = dinero(await page.textContent('.hero.dark .big'));
  await ctx.close();
  assert.deepEqual(frec, ['Llavero', 'Gorra bordada']);
  assert.deepEqual(lleno, ['Llavero', '1', '55', '20', '31', '19']);  // precio y costo de la última vez; AGI automático (56 % y 34 % de $55)
  assert.equal(panelOtros, 405);
  assert.equal(heroGorras, 405);                               // Ingresos del mes = gorras ($0) + otros ($405)
  assert.deepEqual(errors, []);
});

/* ---------- Animaciones nuevas ---------- */

await prueba('cobro: el ticket vuela al total, sale la palomita y la gorra brinca al agregarla', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  await page.click(N1);
  const brinca = await page.evaluate(() => document.querySelector('.prod.n1 .tile').classList.contains('hop'));
  await page.click('#ticket .cobrar');
  const vuela = await page.locator('.tkfly').count();
  await page.waitForTimeout(450);
  const palomita = await page.locator('.hero .okmark').count();
  await ctx.close();
  assert.ok(brinca);
  assert.equal(vuela, 1);
  assert.equal(palomita, 1);
  assert.deepEqual(errors, []);
});

await prueba('cambio de local: el color anterior se desvanece y la cápsula se desliza', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.click('.locs button:has-text("Carrillo")');
  const r = await page.evaluate(() => ({ from: !!document.querySelector('.hero.C .hero-from.bM'), i: $('.locs').style.getPropertyValue('--i'), anim: $('.locs').classList.contains('anim') }));
  await ctx.close();
  assert.deepEqual(r, { from: true, i: '1', anim: true });
});

await prueba('deslizar una venta a la izquierda muestra Borrar y la borra', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('ventas'));
  const antes = await page.locator('.srow.sw').count();
  const box = await page.locator('.srow.sw >> nth=0').boundingBox();
  await page.mouse.move(box.x + box.width * .6, box.y + box.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(box.x + box.width * .6 - i * 15, box.y + box.height / 2);
  await page.mouse.up();
  const abierta = await page.evaluate(() => document.querySelector('.srow.sw').classList.contains('open'));
  page.once('dialog', d => d.accept());
  await page.click('.srow.sw.open .swdel');
  const despues = await page.locator('.srow.sw').count();
  await ctx.close();
  assert.ok(abierta);
  assert.equal(despues, antes - 1);
});

await prueba('meta del día: barra en Hoy y confeti al llegar', async () => {
  const data = seed(); data.settings = { meta: { dia: 150, mes: 0 } };
  const { ctx, page, errors } = await openApp(browser, url, { data });
  const barra = await page.textContent('.hero .meta-bar');
  await cobrar(page, N1, 2);                                   // $178 pasa la meta de $150
  const confeti = await page.locator('.confeti').count();
  const lograda = await page.textContent('.hero .meta-bar');
  await ctx.close();
  assert.ok(barra.includes('Meta del día') && barra.includes('$150'), barra);
  assert.equal(confeti, 1);
  assert.ok(lograda.includes('lograda'), lograda);
  assert.deepEqual(errors, []);
});

await prueba('metas: se guardan en Ajustes y la del mes aparece en el Panel', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('ajustes'));
  await page.fill('#metaD', '1500'); await page.fill('#metaM', '20000');
  await page.click('text=Guardar ajustes');
  await page.evaluate(() => go('panel'));
  const mes = await page.textContent('main > .meta-bar');
  const d = await readData(page);
  await ctx.close();
  assert.deepEqual(d.settings.meta, { dia: 1500, mes: 20000 });
  assert.ok(mes.includes('$1,340') && mes.includes('$20,000'), mes);
});

await prueba('números que cuentan: con ?anim=1 el total del panel sube y termina exacto', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas(), path: '/index.html?anim=1' });
  await page.evaluate(() => go('panel'));
  await page.waitForTimeout(120);
  const medio = dinero(await page.textContent('.hero.dark .big'));
  const dibuja = await page.evaluate(() => document.querySelector('.hero.dark').classList.contains('draw'));
  await page.waitForTimeout(800);
  const fin = dinero(await page.textContent('.hero.dark .big'));
  await ctx.close();
  assert.ok(medio < 1340, `a medio camino debería ir abajo de $1,340 (iba en ${medio})`);
  assert.equal(fin, 1340);
  assert.ok(dibuja);
});

await prueba('cerrar el día: hoja con total, locales y AGI', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.click('text=Cerrar el día');
  await page.waitForSelector('#sheet.open .dia');
  const txt = (await page.textContent('#sheet .dia')).replace(/\s+/g, ' ');
  await ctx.close();
  assert.ok(txt.includes('$1,340'), txt);
  assert.ok(txt.includes('Morelos') && txt.includes('Carrillo') && txt.includes('Roble'), txt);
  assert.ok(txt.includes('más vendió fue Morelos'), txt);
});

await prueba('Roble: al mover gorras, los lugares nuevos caen; otros ingresos reparte la barra AGI', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('stock'));
  await page.evaluate(() => { $('#mvT').value = 'normal'; $('#mvFrom').value = 'bodega'; $('#mvTo').value = 'R'; $('#mvQty').value = '3'; mover(); });
  const caen = await page.locator('.slots i.cae').count();
  await page.evaluate(() => go('otros'));
  await page.fill('#oPrice', '100'); await page.fill('#oA', '20'); await page.fill('#oI', '30');
  const anchos = await page.$$eval('#oBar i', is => is.map(i => i.style.width));
  await ctx.close();
  assert.equal(caen, 3);
  assert.deepEqual(anchos, ['20%', '50%', '30%']);
});

await prueba('con "reducir movimiento" no hay confeti, ni ticket volando, ni fundido', async () => {
  const data = seed(); data.settings = { meta: { dia: 50, mes: 0 } };
  const { ctx, page } = await openApp(browser, url, { data });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await cobrar(page, N1, 1);
  const extra = await page.locator('.confeti, .tkfly, .okmark').count();
  await page.click('.locs button:has-text("Roble")');
  const fundido = await page.locator('.hero-from').count();
  await ctx.close();
  assert.equal(extra, 0);
  assert.equal(fundido, 0);
});

await prueba('sonido al cobrar: suena si está prendido y se apaga en Ajustes', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  await page.evaluate(() => { window.__tin = 0; const f = sonidoCobro; window.sonidoCobro = () => { window.__tin++; f(); }; });
  await cobrar(page, N1, 1);
  const prendido = await page.evaluate(() => window.__tin);
  await page.evaluate(() => go('ajustes'));
  await page.uncheck('#sonido');
  await page.click('text=Guardar ajustes');
  const d = await readData(page);
  await ctx.close();
  assert.equal(prendido, 1);
  assert.equal(d.settings.sonido, false);
  assert.deepEqual(errors, []);
});

/* ---------- Copia automática en GitHub (GitHub simulado) ---------- */

// un GitHub de mentira: guarda el archivo y cuenta las subidas
async function githubFalso(page, { privado = true } = {}) {
  const gh = { puts: [], archivo: null, sha: null, auth: [] };
  await page.route('https://api.github.com/**', async route => {
    const req = route.request(), u = new URL(req.url());
    gh.auth.push(req.headers()['authorization']);
    if (u.pathname === '/repos/yo/gorv-respaldos') return route.fulfill({ json: { private: privado, full_name: 'yo/gorv-respaldos' } });
    if (u.pathname.endsWith('/contents/gorv-respaldo.json')) {
      if (req.method() === 'PUT') {
        const b = JSON.parse(req.postData());
        gh.puts.push(b); gh.archivo = Buffer.from(b.content, 'base64').toString('utf8'); gh.sha = 'sha' + gh.puts.length;
        return route.fulfill({ json: { content: { sha: gh.sha } } });
      }
      if (!gh.archivo) return route.fulfill({ status: 404, json: { message: 'Not Found' } });
      if ((req.headers()['accept'] || '').includes('raw')) return route.fulfill({ body: gh.archivo, contentType: 'application/json' });
      return route.fulfill({ json: { sha: gh.sha } });
    }
    return route.fulfill({ status: 404, json: {} });
  });
  return gh;
}
async function activarNube(page) {
  await page.evaluate(() => go('ajustes'));
  await page.fill('#nOwner', 'yo'); await page.fill('#nRepo', 'gorv-respaldos'); await page.fill('#nToken', 'github_pat_prueba');
  await page.click('button.primary:has-text("Activar")');
  await page.waitForFunction(() => { const c = JSON.parse(localStorage.getItem('gorv_nube') || '{}'); return c.last && !c.pend; });
}

await prueba('copia automática: se activa, sube al cobrar y al mover, y no al cambiar ajustes', async () => {
  const { ctx, page, errors } = await openApp(browser, url);
  const gh = await githubFalso(page);
  await activarNube(page);
  const alActivar = gh.puts.length;
  const estado = await page.textContent('#nubeEstado');
  await page.evaluate(() => go('hoy'));
  await cobrar(page, N1, 1);
  await page.waitForTimeout(600);
  const trasVenta = gh.puts.length, ventasEnGitHub = JSON.parse(gh.archivo).sales.length;
  await page.evaluate(() => { go('stock'); $('#mvT').value = 'normal'; $('#mvFrom').value = 'bodega'; $('#mvTo').value = 'M'; $('#mvQty').value = '2'; mover(); });
  await page.waitForTimeout(600);
  const trasMover = gh.puts.length, morelos = JSON.parse(gh.archivo).stock.normal.M;
  await page.evaluate(() => { go('ajustes'); $('#low').value = '7'; saveSettings(); });
  await page.waitForTimeout(600);
  const trasAjustes = gh.puts.length;
  const llave = await page.evaluate(() => JSON.stringify(S).includes('github_pat'));
  await ctx.close();
  assert.equal(alActivar, 1);
  assert.ok(estado.includes('Última copia'), estado);
  assert.equal(trasVenta, 2);
  assert.equal(ventasEnGitHub, 1);
  assert.equal(trasMover, 3);
  assert.equal(morelos, 10 - 1 + 2);                           // vendió 1 y llegaron 2
  assert.equal(trasAjustes, 3);                                // los ajustes no suben copia
  assert.equal(gh.puts[2].sha, 'sha2');                        // cada subida usa la versión anterior
  assert.ok(gh.auth.every(a => a === 'Bearer github_pat_prueba'));
  assert.equal(llave, false);                                  // la llave no entra en los datos ni en los respaldos
  assert.deepEqual(errors.filter(e => !e.includes('Failed to load resource')), []);   // el 404 de "aún no hay archivo" es normal
});

await prueba('copia automática: sin señal se queda pendiente y se sube al volver', async () => {
  const { ctx, page } = await openApp(browser, url);
  const gh = await githubFalso(page);
  await activarNube(page);
  await page.evaluate(() => go('hoy'));
  await ctx.setOffline(true);
  await cobrar(page, N1, 1);
  await page.waitForTimeout(500);
  const pendiente = await page.evaluate(() => JSON.parse(localStorage.getItem('gorv_nube')).pend);
  const antes = gh.puts.length;
  await ctx.setOffline(false);
  await page.waitForFunction(() => !JSON.parse(localStorage.getItem('gorv_nube')).pend, null, { timeout: 5000 });
  const despues = gh.puts.length, ventas = JSON.parse(gh.archivo).sales.length;
  await ctx.close();
  assert.equal(pendiente, true);
  assert.equal(despues, antes + 1);
  assert.equal(ventas, 1);
});

await prueba('copia automática: si el celular se borra, se recupera todo desde GitHub', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  const gh = await githubFalso(page);
  await activarNube(page);
  await page.evaluate(() => { localStorage.removeItem('richiscaps_v2'); S = clone(DEFAULTS); go('ajustes'); });   // como si se hubiera borrado
  const vacio = await page.evaluate(() => S.sales.length);
  page.once('dialog', d => d.accept());
  await page.click('text=Recuperar desde GitHub');
  await page.waitForTimeout(400);
  const d = await readData(page);
  await ctx.close();
  assert.equal(vacio, 0);
  assert.equal(d.sales.length, 8);
  assert.equal(d.stock.normal.bodega, 20);
});

await prueba('copia automática: avisa si el repositorio es público', async () => {
  const { ctx, page } = await openApp(browser, url);
  await githubFalso(page, { privado: false });
  let aviso = '';
  page.once('dialog', d => { aviso = d.message(); d.dismiss(); });
  await page.evaluate(() => go('ajustes'));
  await page.fill('#nOwner', 'yo'); await page.fill('#nRepo', 'gorv-respaldos'); await page.fill('#nToken', 'github_pat_prueba');
  await page.click('button.primary:has-text("Activar")');
  await page.waitForTimeout(400);
  const cfg = await page.evaluate(() => localStorage.getItem('gorv_nube'));
  await ctx.close();
  assert.ok(aviso.includes('PÚBLICO'), aviso);
  assert.equal(cfg, '{}');
});

/* ---------- 2 y 3. Panel: solo meses, AGI por tipo y por local ---------- */

await prueba('el panel solo muestra meses (sin semana, sin "todo", sin últimos 7 días)', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('panel'));
  const texto = (await page.textContent('#view')).toLowerCase();
  const mes = await page.textContent('#monthName');
  await ctx.close();
  for (const prohibida of ['semana', 'últimos 7 días', 'por semana', 'todo']) assert.ok(!texto.includes(prohibida), `no debería decir "${prohibida}"`);
  assert.ok(/^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre) \d{4}$/.test(mes.trim()), mes);
});

await prueba('panel: AGI de cada tipo, en total y por local (mes actual)', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('panel'));
  const hero = dinero(await page.textContent('.hero.dark .big'));
  const r = {
    // los dos locales juntos
    allOne: [await celda(page, 'all', 'one', 'amt'), await celda(page, 'all', 'one', 'A'), await celda(page, 'all', 'one', 'G'), await celda(page, 'all', 'one', 'I')],
    allTwo: [await celda(page, 'all', 'two', 'amt'), await celda(page, 'all', 'two', 'A'), await celda(page, 'all', 'two', 'G'), await celda(page, 'all', 'two', 'I')],
    allPrem: [await celda(page, 'all', 'prem', 'amt'), await celda(page, 'all', 'prem', 'A'), await celda(page, 'all', 'prem', 'G'), await celda(page, 'all', 'prem', 'I')],
    // Morelos
    mOne: [await celda(page, 'M', 'one', 'amt'), await celda(page, 'M', 'one', 'G')],
    mTwo: [await celda(page, 'M', 'two', 'amt'), await celda(page, 'M', 'two', 'A'), await celda(page, 'M', 'two', 'G'), await celda(page, 'M', 'two', 'I')],
    // Carrillo
    cOne: [await celda(page, 'C', 'one', 'amt'), await celda(page, 'C', 'one', 'G')],
    cTwo: [await celda(page, 'C', 'two', 'amt')],
    cPrem: [await celda(page, 'C', 'prem', 'amt'), await celda(page, 'C', 'prem', 'A'), await celda(page, 'C', 'prem', 'G'), await celda(page, 'C', 'prem', 'I')]
  };
  await ctx.close();
  assert.equal(hero, 1340);                                   // solo el mes actual; el mes anterior no se mezcla
  assert.deepEqual(r.allOne, [445, 250, 45, 150]);
  assert.deepEqual(r.allTwo, [340, 200, 20, 120]);
  assert.deepEqual(r.allPrem, [555, 300, 75, 180]);
  assert.deepEqual(r.mOne, [267, 27]);
  assert.deepEqual(r.mTwo, [340, 200, 20, 120]);
  assert.deepEqual(r.cOne, [178, 18]);
  assert.deepEqual(r.cTwo, [0]);                              // Carrillo no vendió promos: aparece en cero
  assert.deepEqual(r.cPrem, [370, 200, 50, 120]);
});

await prueba('panel: cada local tiene los tres tipos, también cuando no vendió', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('panel'));
  const n = await page.locator('.kind').count();
  await ctx.close();
  assert.equal(n, 12);                                        // 3 tipos × (total, Morelos, Carrillo, Roble)
});

await prueba('panel: se cambia de mes con las flechas y el margen es del mes', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('panel'));
  const mesActual = (await page.textContent('#monthName')).trim();
  const sigBloqueado = await page.isDisabled('.mn[aria-label="Mes siguiente"]');
  await page.click('.mn[aria-label="Mes anterior"]');
  const mesAnt = (await page.textContent('#monthName')).trim();
  const hero = dinero(await page.textContent('.hero.dark .big'));
  const mTwo = await celda(page, 'M', 'two', 'amt');
  const antBloqueado = await page.isDisabled('.mn[aria-label="Mes anterior"]');
  const margen = dinero(await page.textContent('.kv.total b'));
  await page.click('.mn[aria-label="Mes siguiente"]');
  const vuelve = (await page.textContent('#monthName')).trim();
  await ctx.close();
  assert.ok(sigBloqueado, 'no se puede avanzar más allá del mes actual');
  assert.notEqual(mesAnt, mesActual);
  assert.equal(hero, 4 * 89 + 170 + 185);                     // 356 + 170 + 185 = 711
  assert.equal(mTwo, 170);
  assert.ok(antBloqueado, 'no hay meses anteriores al primero con ventas');
  assert.equal(margen, 711 - (4 * 28 + 56 + 60));             // ingresos - costo
  assert.equal(vuelve, mesActual);
});

await prueba('ventas viejas (un solo registro con n y pm) se separan por tipo sin perder dinero', async () => {
  const data = seed();
  data.sales.push({ id: 'viejo1', date: ymd(new Date()), loc: 'M', n: 3, pm: 1, qty: 4, total: 444, A: 250, G: 44, I: 150, cost: 144, season: 'normal' });
  const { ctx, page } = await openApp(browser, url, { data });
  const ventas = await page.evaluate(() => S.sales.map(s => [s.kind, s.k, s.total]).sort());
  await page.evaluate(() => go('panel'));
  const hero = dinero(await page.textContent('.hero.dark .big'));
  const promo = await celda(page, 'M', 'two', 'amt');
  await ctx.close();
  assert.deepEqual(ventas, [['one', 1, 89], ['prem', 1, 185], ['two', 1, 170]]);
  assert.equal(hero, 444);
  assert.equal(promo, 170);
});

/* ---------- diseño: iconos y barra de abajo ---------- */

await prueba('los 3 tipos tienen su icono de gorra (Hoy, Panel y Ventas)', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  const hoy = await page.$$eval('.prod .tile', t => t.map(x => [x.className.split(' ').find(c => c.startsWith('t-')), !!x.querySelector('svg')]));
  await page.evaluate(() => go('panel'));
  const panel = await page.locator('.kind .tile svg').count();
  await page.evaluate(() => go('ventas'));
  const ventas = await page.locator('.srow .tile svg').count();
  await ctx.close();
  assert.deepEqual(hoy, [['t-one', true], ['t-two', true], ['t-prem', true]]);
  assert.equal(panel, 12);                                    // 3 tipos × (total y 3 locales)
  assert.equal(ventas, 8);
});

await prueba('barra de abajo: la burbuja se desliza hasta la sección elegida', async () => {
  const { ctx, page } = await openApp(browser, url);
  const x = sel => page.evaluate(s => document.querySelector(s).getBoundingClientRect().x, sel);
  const inicio = await x('nav .lens');
  const botonInicio = await x('nav button[data-t="hoy"]');
  await page.click('nav button[data-t="ajustes"]');
  const dur = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('nav .lens')).transitionDuration));
  const moviendo = await page.evaluate(() => document.querySelector('nav .lens').classList.contains('move'));
  await page.waitForTimeout(900);
  const fin = await x('nav .lens'), botonFin = await x('nav button[data-t="ajustes"]');
  await ctx.close();
  assert.ok(Math.abs(inicio - botonInicio) <= 1, 'al abrir, la burbuja está bajo "Hoy"');
  assert.ok(dur > 0.3, 'la burbuja debería animar su viaje (~0.5 s)');
  assert.ok(moviendo, 'la burbuja se estira mientras viaja');
  assert.ok(fin > inicio + 100 && Math.abs(fin - botonFin) <= 1, 'al terminar, la burbuja está bajo "Ajustes"');
});

await prueba('barra de abajo: con "reducir movimiento" la burbuja salta sin animar', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.click('nav button[data-t="panel"]');
  const dur = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('nav .lens')).transitionDuration));
  await ctx.close();
  assert.ok(dur < 0.01, `duración ${dur}`);
});

await prueba('el cristal esmerila donde pasa contenido por debajo (encabezado, barra y ticket)', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => cart('n1', 1));
  const f = sel => page.evaluate(s => { const c = getComputedStyle(document.querySelector(s)); return c.backdropFilter || c.webkitBackdropFilter; }, sel);
  const r = [await f('header'), await f('nav'), await f('#ticket')];
  await ctx.close();
  for (const v of r) assert.ok(v && v.includes('blur'), `sin blur: ${v}`);
});

/* ---------- resumen del mes y animación de entrada ---------- */

await prueba('resumen del mes: abre la hoja, genera la imagen (1080 px) y la guarda', async () => {
  const { ctx, page, errors } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('panel'));
  await page.click('.sharebtn');
  await page.waitForSelector('#sheet.open img.sumimg', { timeout: 15000 });
  await page.waitForFunction(() => document.querySelector('.sumimg').naturalWidth > 0);
  const dim = await page.evaluate(() => { const i = document.querySelector('.sumimg'); return [i.naturalWidth, i.naturalHeight]; });
  const [descarga] = await Promise.all([page.waitForEvent('download'), page.click('#sheet button:has-text("Guardar imagen")')]);
  const nombre = descarga.suggestedFilename();
  await ctx.close();
  assert.equal(dim[0], 1080);
  assert.ok(dim[1] > 1800, `alto ${dim[1]}`);
  assert.ok(/^gorv-resumen-\d{4}-\d{2}\.png$/.test(nombre), nombre);
  assert.deepEqual(errors, []);
});

await prueba('resumen del mes: sin ventas en el mes avisa en vez de abrir la hoja', async () => {
  const { ctx, page } = await openApp(browser, url);
  await page.evaluate(() => go('panel'));
  await page.click('.sharebtn');
  const abierta = await page.evaluate(() => document.querySelector('#sheet').classList.contains('open'));
  const aviso = await page.textContent('#toast');
  await ctx.close();
  assert.ok(!abierta);
  assert.ok(aviso.includes('No hay ventas'), aviso);
});

await prueba('la hoja se cierra al tocar el fondo', async () => {
  const { ctx, page } = await openApp(browser, url, { data: seedConVentas() });
  await page.evaluate(() => go('panel'));
  await page.click('.sharebtn');
  await page.waitForSelector('#sheet.open');
  await page.mouse.click(195, 60);                       // arriba, sobre el fondo oscurecido
  await page.waitForFunction(() => !document.querySelector('#sheet').classList.contains('open'));
  await ctx.close();
});

await prueba('animación de entrada: aparece al abrir, se salta al tocar y no estorba en las demás pruebas', async () => {
  const normal = await openApp(browser, url);
  const sinTelon = await normal.page.locator('#launch').count();
  await normal.ctx.close();
  const { ctx, page } = await openApp(browser, url, { path: '/index.html?splash=1' });
  const visible = await page.locator('#launch').count();
  await page.mouse.click(195, 400);
  await page.waitForSelector('#launch', { state: 'detached', timeout: 3000 });
  const titulo = await page.textContent('#title');
  await ctx.close();
  assert.equal(sinTelon, 0);
  assert.equal(visible, 1);
  assert.equal(titulo.trim(), 'Hoy');
});

await prueba('animación de entrada: sola se retira a los ~1.3 s', async () => {
  const { ctx, page } = await openApp(browser, url, { path: '/index.html?splash=1' });
  await page.waitForSelector('#launch', { state: 'detached', timeout: 4000 });
  await ctx.close();
});

/* ---------- siempre en modo claro ---------- */

await prueba('siempre en modo claro, aunque el celular esté en oscuro; sin selector de tema', async () => {
  const { ctx, page, errors } = await openApp(browser, url, { scheme: 'dark' });
  const r = [await page.getAttribute('html', 'data-theme'), await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
    await page.getAttribute('meta[name="theme-color"]', 'content')];
  await page.evaluate(() => go('ajustes'));
  const apariencia = await page.locator('h2:text-is("Apariencia")').count();
  await ctx.close();
  assert.deepEqual(r, ['light', 'rgb(244, 242, 248)', '#ffffff']);
  assert.equal(apariencia, 0);
  assert.deepEqual(errors, []);
});

await prueba('celular angosto (360 px): sin scroll horizontal y sin errores en las 6 pestañas', async () => {
  const { ctx, page, errors } = await openApp(browser, url, { width: 360, data: seedConVentas() });
  await page.evaluate(() => { cart('n1', 1); cart('n2', 1); cart('p', 1); });
  for (const t of TABS) {
    await page.evaluate(x => go(x), t);
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(sobra <= 0, `se desborda ${sobra}px en "${t}"`);
  }
  await ctx.close();
  assert.deepEqual(errors, []);
});

/* ---------- el resto ---------- */

await prueba('atajo del ícono: ?tab=panel abre el Panel', async () => {
  const { ctx, page } = await openApp(browser, url, { path: '/index.html?tab=panel' });
  const titulo = await page.textContent('#title');
  await ctx.close();
  assert.equal(titulo.trim(), 'Panel');
});

await prueba('funciona sin internet después de la primera visita', async () => {
  const { ctx, page } = await openApp(browser, url, { sw: 'allow' });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 10000 });
  await ctx.setOffline(true);
  await page.reload();
  const titulo = await page.textContent('#title');
  await ctx.close();
  assert.equal(titulo.trim(), 'Hoy');
});

await prueba('el movimiento existe y se apaga con "reducir movimiento"', async () => {
  const dur = page => page.evaluate(() => { const v = document.querySelector('#view'); const cs = getComputedStyle(v);
    return { nombre: cs.animationName, seg: parseFloat(cs.animationDuration) }; });
  const a = await openApp(browser, url);
  await a.page.evaluate(() => go('panel'));
  const normal = await dur(a.page);
  await a.ctx.close();
  const b = await openApp(browser, url);
  await b.page.emulateMedia({ reducedMotion: 'reduce' });
  await b.page.evaluate(() => go('panel'));
  const reducido = await dur(b.page);
  await b.ctx.close();
  assert.equal(normal.nombre, 'enter');
  assert.ok(normal.seg > 0.1, 'la entrada debería durar ~0.22 s');
  assert.ok(reducido.seg < 0.01, 'con reducir movimiento no debe animar');
});

await browser.close();
server.close();
console.log(fails ? `\n${fails} prueba(s) fallaron` : '\nTodo en orden ✔');
process.exit(fails ? 1 : 0);
