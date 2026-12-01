# Gorv

App web instalable (PWA) para llevar un negocio de gorras de dos calidades (normal y premium) y tres locales (Morelos, Carrillo y Roble), con el método **AGI**: cada venta se reparte sola en **A**horro, **G**anancia e **I**nversión.

No tiene servidores ni cuentas: los datos viven en el celular y funciona sin internet.

## Pantallas

- **Hoy**: eliges el local y registras lo vendido en tres apartados separados: **Gorra $89**, **Promo 2 por $170** y **Premium $185**. Cada uno muestra su reparto AGI y se guarda como su propia venta. Con *Deshacer* y vibración corta al cobrar. La temporada (normal o alta) se cambia con el switch del encabezado; la fecha va al centro.
- **Panel**: solo por meses (flechas para cambiar de mes). Ingresos y margen del mes (gorras + otros ingresos, con su AGI sumado), y el AGI (Ahorro, Ganancia, Inversión) de cada tipo de venta: en total y por separado en Morelos, Carrillo y Roble. Gráfica de los últimos 6 meses.
- **Inventario**: existencias por calidad en Bodega, Morelos, Carrillo y Roble; en Roble, cuántas gorras están exhibidas de las que caben (5 por defecto, se cambia en Ajustes); mover gorras entre lugares, registrar compras (costo promedio) y corregir el conteo.
- **Ventas**: historial por día con filtros de local y mes.
- **Otros ingresos**: lo que vendes además de gorras. Escribes qué vendiste, cantidad, precio y costo de ese momento, y el AGI se calcula solo con el monto (56 % Ahorro y 34 % Inversión del total por defecto, como la gorra de $89; se cambia en Ajustes o a mano en cada venta). Los productos que más vendes aparecen arriba y se llenan con lo de la última vez. El Panel los suma aparte y el CSV los incluye.
- **Movimiento**: al cobrar, el ticket vuela al total, el número sube contando y sale una palomita; la gorra brinca al agregarla; al cambiar de local el color se funde y la cápsula se desliza; las ventas se deslizan a la izquierda para borrar; en el Panel los números cuentan y la dona se dibuja; metas de venta por día y por mes con confeti al llegar; los lugares de Roble caen al surtir; *Poco inventario* late despacio; en Otros ingresos la barra de AGI se reparte mientras escribes; *Cerrar el día* muestra un resumen para compartir; y el fondo de color se mueve muy despacio. Todo se apaga con *reducir movimiento* del celular.
- **Personalidad**: fondo con grano fino y un patrón muy tenue de gorras; en Hoy la app toma el color del local (naranja, turquesa o café) y cada sección tiene su tono; temporada alta pinta la cabecera de dorado con chispas; las tarjetas tienen una gorra grande de marca de agua y un brillo que se mueve al inclinar el celular; saludo con tu nombre y cómo va tu meta; 12 logros (se ven en el Panel) con insignia y confeti al ganarlos; sonido de caja al cobrar (se apaga en Ajustes).
- **Ajustes**: tu nombre para el saludo, sonido al cobrar, metas de venta por día y por mes, precios (normal, temporada alta, premium), montos del AGI, respaldo y restauración, exportar a CSV.

- **Resumen del mes**: en el Panel, *Compartir resumen del mes* genera una imagen (ingresos, margen, Ahorro/Ganancia/Inversión, y una tabla por tipo de venta para los locales juntos, Morelos, Carrillo y Roble). Se comparte por WhatsApp o se guarda en el celular, sin internet.
- **Entrada**: al abrir la app, el logo aparece con un resorte y un brillo, y se puede saltar tocando la pantalla.

Estilo **liquid glass**, siempre en modo claro (aunque el celular esté en oscuro): fondo con manchas de color, tarjetas de vidrio con reflejo, vidrio esmerilado (blur) en el encabezado, la barra de abajo y el ticket, iconos de gorra para cada tipo de venta y una burbuja animada que se desliza en la barra al cambiar de sección.

Mantén presionado el ícono en el celular para entrar directo a *Vender*, *Panel* o *Inventario*.

## Publicar en GitHub Pages

1. Sube a un repositorio: `index.html`, `style.css`, `app.js`, `sw.js`, `manifest.json` y los 4 íconos `icon-*.png`.
2. *Settings > Pages* > rama `main`, carpeta `/ (root)` > *Save*.
3. Abre `https://TU-USUARIO.github.io/TU-REPO/` y, en Chrome, ⋮ > *Instalar app*.

## Diseño

Ver [docs/DISENO.md](docs/DISENO.md): colores con su contraste, tipografía, radios, movimiento y cómo llevarlo a Figma.

## Pruebas (opcional)

Con Playwright se comprueba que no haya errores, que no se desborde la pantalla en celulares chicos, que los precios y el AGI estén bien, que *Deshacer* funcione y que la app abra sin internet.

```bash
npm install
npx playwright install chromium
npm test            # pruebas
npm run capturas    # fotos de cada pantalla en tests/screens/
```

En GitHub corren solas en cada cambio (`.github/workflows/tests.yml`).

## Respaldo

Los datos están en el navegador del celular. Descarga un respaldo desde *Ajustes* de vez en cuando: si borras los datos del sitio o cambias de celular, sin respaldo se pierden las ventas.
