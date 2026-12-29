---
name: videos-perfume
description: Reglas y flujo para hacer los videos verticales de TikTok/Instagram del nicho de perfumes (en español de México) en este repositorio, con guion para grabar la voz en CapCut. Úsala siempre que pidan videos nuevos, guiones, temas, re-renders con la voz de Nandez o cambios de estilo de estos videos.
---

# Videos de perfume (RichisCaps)

Todo vive en `video/`. Los videos terminados se guardan en `video/*.mp4`, junto con un guion por video
(`video/guion-<nombre>-para-grabar.md`) para que el usuario grabe la voz.

## Reglas del usuario (no romperlas)

- Formato: vertical 1080×1920, **60 fps**, duración **1:05 a 1:10** (nunca menos de ~1:04).
- Idioma: español de México, natural, **sin énfasis exagerado**. Humor sí, pero no tonto.
- Datos **verdaderos e investigados**, con fuentes en el docstring del módulo. **No repetir temas
  ni datos** de videos anteriores: revisa `temas-hechos.md` antes de proponer y agrega los nuevos al terminar.
- Nada de barra de progreso, sonidos de *whoosh* o de atomizador, ni mucho brillo/glow.
- Nunca escribir «pieza por pieza» en pantalla.
- No decir «es un regalo» ni cierres tipo regalo.
- Solo frascos y personajes **genéricos**: sin logos, formas registradas de frascos reales ni caras de
  gente real. Las personas, si se piden, son personajes 3D modelados (no fotorrealistas).
- Personajes que le gustan: **píldoras y frascos con ojos y esqueleto**; también personas estilizadas
  con movimiento apegado a la física.
- Look actual preferido («escultura»): malla esculpida con ruido procedural, oclusión ambiental,
  sombras suaves, contorno de tinta, brillo plano y luz de borde, en cada cuadro.

## Flujo de trabajo

1. **Temas**: proponer o tomar los que pida; que vayan de una curiosidad general al perfume.
2. **Módulo** `video/fabrica/<id>.py`: docstring con datos y fuentes, `N`, `TITULO`, `SALIDA`,
   `ESCENA = "est_<id>.js"`, `ESTILO = 'escultura'`, `MUSICA` (chip/synth/pad/pluck/piano/marimba),
   `BEATS` = lista de `(escena, TÍTULO, color 'r'|'n', texto)` y `DICHO` (cómo pronunciar palabras
   raras). En el texto, `{t}` marca cuándo sale el título y `{nombre}` crea un *cue* para la escena.
3. **Audio provisional**: `python3 fabrica/audio.py <id>` (voz Edge TTS es-MX-JorgeNeural) →
   `build/fab_<id>/timeline.json` + `audio.wav`. Revisa que la duración quede en 1:05–1:10.
4. **Escena 3D** `video/escena3d/partes_est/<id>.js`: `ambiente(...)`, personajes con
   `makeChar({tipo:'frasco'|'pildora'})`, utilerías y un `SCENES.<escena>(lt, d, cue)` por beat que
   devuelve `cam(...)`. La versión con personas `p<NN>_*` reutiliza la misma escena (ver `armar_est.sh`).
5. **Revisar antes de renderizar**: hojas de contacto con cuadros sueltos (encuadre, nada cortado en
   los bordes, que cada objeto se entienda). Corregir y volver a revisar.
6. **Render**: `fabrica/render_est.sh <id> 60` (≈15–20 min por video en este contenedor).
7. **Verificar** con `ffprobe` (1080×1920, 60 fps, duración) y cuadros de muestra; luego enviar el
   video **junto con su guion** `guion-...-para-grabar.md`
   (`python3 fabrica/guion_md.py <id> <archivo.md> "<estilo>" "<video N de 10>"`).
8. **Voz de Nandez**: el usuario graba en CapCut y manda el audio o un video (a veces 480p/25 fps).
   `python3 fabrica/audio.py <id> --voz <archivo>` alinea su voz con el texto (Whisper) y rehace los
   cues; luego se vuelve a renderizar a 1080p/60 fps.
9. Commit y push a la rama de trabajo (los mp4 sí se guardan en git).

## Estilo «lujo» (2D oscuro y dorado, el que le gustó del video de referencia)

Ilustración vectorial con degradados, fondo oscuro con bokeh y rayos de luz (tintes: morado, oro, verde, azul, rojo,
cafe, noche), objetos que aparecen al decir cada palabra clave, y subtítulos arriba palabra por palabra (la que se dice
va en negritas; las palabras con `{clave}` llevan un recuadro dorado). Sin títulos por beat (deja el título vacío).
- Módulo `fabrica/l<NN>_<tema>.py` con `ESCENA = "lujo_l<NN>_<tema>.js"`; `audio.py` ya guarda el tiempo de cada palabra.
- Escena `escena3d/partes_lujo/<id>.js`: `SCENES.<escena> = S(tinte, rayos, (lt, d, c, t) => {...})`, con `pop`, `place`,
  `kf` (posiciones por momento clave), `chip`, `text` y las ilustraciones `IL.*` de `escena3d/lujo/base.js`
  (frasco, haba, molécula, matraz, balanza, caja con ingredientes, lupa, etiqueta de precio, tarjetas…).
- **No repetir el mismo look**: cada video cambia de fondos y lugares. `S(tinte, rayos, fn, { place, tr })` acepta un
  lugar de `escena3d/lujo/lugares.js` (mar, puerto, india, taller, escocia, sesenta, bodega, desierto, caravana, templo,
  costa, huerto, cocina, calle, excavacion, mercado, campo, montana, banos, destileria) y una transición de entrada
  (fade, push, rise, iris, sweep). Ahí también están las ilustraciones extra (barco, chal, camello, incensario,
  bergamota, taza, botella alta, velas, hierbas, alambique, jabón…) y el atajo `show(lt, t0, x, y, s, f, {out})`.
- `VE` (lista) y `DURA` en el módulo llenan la tabla «Qué se ve» del guion para CapCut.
- **Versión dinámica (por defecto)**: cámara viva (zoom de entrada, deriva, golpecito en cada `{cue}`, fondo con
  paralaje), `show()` entra deslizando/girando y luego flota (`{fijo: true}` para quitarlo), subtítulos con brinco,
  transiciones de 0.36 s (push con desenfoque, `zoom`). En el módulo: `PAUSA = 0.3` (silencio entre partes) y
  `RITMO = True` (bombo y hi-hat suaves). `VOZ = (...)` permite otra voz por video, pero **al usuario le gusta la
  voz de Jorge** (es-MX-JorgeNeural, la de siempre): probó Dalia y no le gustó. No cambiar la voz sin que lo pida.
- Render: `fabrica/render_lujo.sh <id> 60` (≈3-5 min por video: es 2D). Ejemplos: `l01_tonka` … `l06_lavanda`.

## Física real (Rapier)

`escena3d/est/fisica3d.js` (incluido en el estilo escultura) da caídas, rebotes, fricción y choques
calculados con el motor Rapier. La simulación se hornea una vez y cada cuadro lee la pose del tiempo
`lt`, así el render en paralelo sale idéntico.

```js
const objs = [reg(makeVial(...)), ...];                 // objetos three (userData.off si el origen no es el centro)
const sim = () => simula('clave', (w, F) => {
  const cs = objs.map((o, i) => F.caja(w, 0.4, 0.7, 0.3, { masa: 0.6, x: i * 0.5, y: 0.35, rot: [0, 0.2, 0] }));
  return { cuerpos: cs, en: [[1.0, (c, F) => F.empuja(c[0], 0.3, 0, 0, 0, 0.3, 0)]] };   // eventos en el tiempo
}, 4.6);
// en la escena: sim().aplica(lt, objs);
```

Formas: `F.caja`, `F.esfera`, `F.capsula`, `F.cilindro`, `F.compuesto` (varias cajas), `F.fijo`
(estático). Opciones: `masa, x, y, z, rot, rebote, friccion, t0` (segundo en que entra). Eventos:
`F.empuja` (impulso en un punto), `F.vel`, `F.giro`. Ejemplo completo: `escena3d/partes_est/t_fis.js`.
Para probar la simulación sin navegador, importa `@dimforge/rapier3d-compat` desde Node e imprime posiciones.
