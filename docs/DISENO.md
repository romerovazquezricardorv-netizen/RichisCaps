# Gorv · guía de diseño

Esta guía documenta las decisiones visuales de la app para que cualquier cambio futuro (o un diseño en Figma) mantenga la misma línea.
Todo está en `style.css`; los valores de abajo son los mismos que las variables `--...` de ese archivo.

## Principios

1. **Primero el dinero y el dedo.** La pantalla *Hoy* se usa de pie, con una mano y con prisa: números enormes, botones de 50 px, cobrar en un toque y *Deshacer* a la vista.
2. **Un solo acento por local.** Morelos es naranja, Carrillo es turquesa y Roble es café roble. Al cambiar de local cambia toda la cabecera, así es imposible vender en el equivocado sin darse cuenta.
3. **El AGI siempre con sus tres colores.** Verde = Ahorro, amarillo = Ganancia, morado = Inversión. No se usan para nada más.
4. **Cristal con propósito (liquid glass).** Las superficies son de vidrio esmerilado sobre un fondo con manchas de color (durazno, rosa, menta, lila y limón; nada de azul). El blur real se usa solo donde pasa contenido por debajo: encabezado, barra de abajo, ticket y avisos. Lo demás es vidrio translúcido sin blur, para cuidar la batería. La jerarquía sigue saliendo del tamaño y del peso de la letra.
5. **El movimiento acompaña, no estorba.** Cortito, con salida suave, y se apaga solo si el celular tiene activado "reducir movimiento".

## Color

| Uso | Variable | Valor | Contraste (WCAG) |
|---|---|---|---|
| Texto principal sobre fondo | `--ink` / `--bg` | `#0c0c0d` / `#f4f2f8` | 17.6:1 |
| Texto secundario | `--muted` | `#5a5d65` | 5.5:1 o más, también sobre el cristal |
| Morelos (texto blanco encima) | `--M` | `#c93a12` | 5.1:1 (antes 4.4:1, no llegaba a AA) |
| Carrillo (texto blanco encima) | `--C` | `#08788d` | 5.1:1 |
| Roble (texto blanco encima) | `--R` | `#8a5a2c` | 5.9:1 |
| Ahorro | `--A` | `#14935f` | 3.9:1 (solo en puntos, barras y dona, que piden 3:1) |
| Ganancia | `--G` | `#c98a00` | 2.9:1 (solo en puntos y barras; la cifra siempre va escrita al lado) |
| Inversión | `--I` | `#6d4aff` | 5.2:1 |
| Peligro / agotado | `--danger` | `#cf2a37` | 5.2:1 |

Superficies: `--glass-fill` (tarjetas: degradado de blanco al 64 % arriba a la izquierda, 20 % al centro y 36 % abajo, como si le diera la luz), `--glass-hi` (blanco al 76 %, para botones y campos), `--soft` (fondos de medidores), `--line` (separadores).

## Tema oscuro (apagado)

Por decisión del dueño, la app va **siempre en modo claro**, aunque el celular esté en oscuro, y *Ajustes > Apariencia* ya no existe. Las variables del tema oscuro siguen en `style.css` por si se quiere volver a activar (bastaría con que `applyTheme()` vuelva a poner `data-theme="dark"`); hoy no se usan.

Es el mismo diseño con otras variables (`html[data-theme="dark"]` en `style.css`): fondo `#0e0d13`, texto `#f4f2f9`, cristal ahumado (blanco al 15 → 4 %), manchas de color al 55 %, botones sólidos en blanco con texto negro.

| Uso | Claro | Oscuro |
|---|---|---|
| Texto principal | `#0c0c0d` | `#f4f2f9` |
| Texto secundario | `#5a5d65` | `#a8a6b3` |
| Morelos como texto (`--Mt`) | `#c93a12` | `#ff8d62` |
| Carrillo como texto (`--Ct`) | `#08788d` | `#4fd0e3` |
| Roble como texto (`--Rt`) | `#8a5a2c` | `#e3ad74` |
| Ahorro · Ganancia · Inversión | `#14935f` · `#c98a00` · `#6d4aff` | `#3ddc97` · `#ffc53d` · `#9c86ff` |
| Peligro | `#cf2a37` | `#ff6b76` |

Los fondos de color de Morelos y Carrillo (cabecera de Hoy, botón *Cobrar*) no cambian: el texto blanco encima sigue teniendo 5.1:1. La imagen del *Resumen del mes* siempre sale clara, porque se comparte.

## Cristal

| Pieza | Receta |
|---|---|
| Fondo | seis manchas de color fijas detrás de todo (`body::before`) |
| Tarjeta de vidrio | degradado `--glass-fill` + borde `--edge` + luz en el borde de arriba y los lados `--spec` + sombra suave `--lift` |
| Burbuja de la barra de abajo | `--lens` + reflejo rosa a la izquierda y menta a la derecha (`--fringe`), como el borde de una gota |
| Encabezado, barra y ticket | blanco o negro translúcido + `backdrop-filter: blur(22–28px) saturate(1.8)` |
| Si el navegador no esmerila | fondos casi opacos (`@supports not`), se lee igual |

## Hoja inferior y resumen del mes

El resumen se abre en una hoja que sube desde abajo (curva `cubic-bezier(.32,.72,0,1)`, 550 ms), con el fondo oscurecido y esmerilado. Se cierra tocando el fondo o arrastrando la manija hacia abajo (más de 110 px). La imagen se dibuja con `canvas` (función `summaryBlob` en `app.js`), mide 1080 px de ancho y se comparte con la hoja nativa del celular (`navigator.share`) o se descarga.

## Entrada

Al abrir la app (no al cambiar de pestaña): el logo entra con resorte (750 ms), un brillo lo cruza y el telón se disuelve con un blur (450 ms). Dura ~1.3 s, se salta con un toque y no aparece con "reducir movimiento".

## Íconos de las 3 categorías

Tres gorras dibujadas con el mismo trazo (en `app.js`, constante `ICONS`): **Gorra $89** (una, fondo blanco), **Promo $170** (dos, fondo rosa) y **Premium $185** (una con destellos, fondo dorado). Salen en Hoy, en el Panel (AGI por tipo) y en el historial de Ventas.

## Tipografía

- Familia: Helvetica Neue / Helvetica / Arial / Segoe UI / Roboto (la del celular; no se descarga nada, así abre sin internet).
- Cifras y títulos: negrita itálica (`.num`), con espaciado cerrado (`-0.03em`) y números tabulares para que las columnas no bailen.
- Escala usada: 11 (menú) · 13 (apoyo) · 14–16 (texto) · 19 (producto) · 24–28 (importes) · 38–48 (cifras grandes).

## Forma y espacio

- Radios concéntricos: radio exterior = radio interior + relleno. Ejemplo: ticket de cobro con radio 20 y relleno 10, su botón *Cobrar* tiene radio 10.
- Zonas táctiles de 40 px o más (los botones chicos como ✕ amplían su área sin crecer visualmente).
- Contenido a 640 px como máximo, centrado.

## Movimiento

| Qué | Duración | Curva |
|---|---|---|
| Presionar un botón (escala 0.97) | 140 ms | `cubic-bezier(.23,1,.32,1)` |
| Cambiar de pestaña (la pantalla entra 26 px desde el lado hacia el que te mueves) | 220 ms | igual |
| Burbuja de la barra de abajo (viaja, rebota un poco y se estira al moverse) | 520 ms | `cubic-bezier(.34,1.22,.5,1)` |
| Aparece el ticket de cobro | 260 ms | igual |
| Barras y medidores al entrar | 450 ms, 30 ms entre barras | igual |
| Acordeones | 260 ms | igual |

Reglas: nada empieza desde escala 0 (se arranca en 0.8–0.97), no se anima lo que se toca cientos de veces al día (solo se confirma con una vibración corta), y todo se apaga con `prefers-reduced-motion`.

## Llevarlo a Figma

Ya existe el archivo **[Gorv · App](https://www.figma.com/design/QuGfqJoH5aVm6PZ1OCt2Il)** con:

- Colecciones de variables **Gorv · Claro** y **Gorv · Oscuro** (mismos nombres que las variables de `style.css`; el plan gratuito de Figma solo deja un modo por colección, por eso son dos) y **Gorv · Radio**.
- Componentes: *Tarjeta de venta* (Gorra, Promo, Premium; propiedad *Cantidad*), *Barra de navegación* (una variante por sección activa), *Existencias*, *Bloque AGI* y *Logo Gorv*.
- Pantallas Hoy, Inventario y Panel en claro, y sus copias en oscuro.
- La letra es Roboto: es la que muestra la app en Android (Helvetica Neue no está en Figma).

Para empezar uno desde cero:

1. Crea un archivo con un *frame* de **390 × 844** (celular) y otro de **360 × 800**.
2. En *Variables* crea una colección "Gorv" con los colores de la tabla (mismos nombres que en el CSS) y otra con los radios (10, 12, 16, 20, 24, 28).
3. Usa las capturas de `tests/screens/` (se generan con `npm run capturas`) como base para dibujar cada pantalla.
4. Si más adelante conectas Figma a Claude, se puede pedir "pasa este frame a CSS" usando estos mismos nombres de variable y el cambio entra sin tocar la lógica de `app.js`.

## Revisión visual automática

`npm run capturas` guarda una foto de cada pantalla con datos de ejemplo (`hoy.png`, `panel.png`, ...), y `npm test` comprueba que no haya errores, que nada se salga de la pantalla en 360, 390 y 412 px, que la app quede en claro aunque el celular esté en oscuro, que los precios y el AGI sean correctos y que la app abra sin internet.
