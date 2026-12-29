"""Las lágrimas del desierto: el incienso (olíbano) (estilo lujo; lugares: desierto de Omán, caravana, puerto, templo).

Datos y fuentes:
- Olíbano o incienso: resina de árboles Boswellia (B. sacra en Omán, Yemen y Somalia), árboles bajos que crecen en suelo
  pedregoso. Se corta la corteza, sale una savia lechosa que se endurece en gotas («lágrimas»); se deja secar 2-3 semanas
  y se recoge a mano. La resina más clara (p. ej. Hojari) es la más valiosa. En Omán le dicen «oro blanco».
- Se transportaba en camellos por la Ruta del Incienso a través de Arabia hasta Gaza y otros puertos del Mediterráneo.
- «Tierra del Incienso» (Omán): Patrimonio Mundial de la UNESCO desde 2000 (árboles de Wadi Dawkah, oasis de Shisr,
  puertos de Khor Rori/Sumhuram y Al Baleed).
- Evaluaciones recientes (CITES CoP20, 2025) reportan disminución de varias especies de Boswellia por sobreexplotación;
  hay programas de cosecha sostenible (Wadi Dawkah).
- Evangelio de Mateo: los magos llevaron oro, incienso y mirra.
- Se ha quemado en templos de muchas religiones durante milenios.
- Aceite de olíbano en perfumería: fresco, resinoso, con facetas de limón y pino.
"""
N = 3
TITULO = 'Las lágrimas del desierto: el incienso'
SALIDA = 'lujo-03-incienso.mp4'
ESCENA = "lujo_l03_incienso.js"
ESTILO = 'lujo'
MUSICA = 'pad'
BEATS = [
 ('gancho', '', 'n', 'Hace miles de años, una resina del desierto{t} valía casi como el oro{oro}... y en Omán todavía la cosechan{oman} casi igual.'),
 ('arbol', '', 'n', 'Sale de un árbol chaparro{t}, la Boswellia{boswellia}, que crece entre piedras{piedras} en Omán, Yemen y Somalia.'),
 ('corte', '', 'n', 'Le hacen un corte a la corteza{t}, y el árbol suelta una savia blanca{savia} que se endurece en gotitas{gotas}. Les dicen lágrimas{lagrimas}.'),
 ('cosecha', '', 'n', 'Se dejan secar unas semanas{t} y se recogen a mano{mano}. Las más claras{claras} son las más caras. En Omán le dicen oro blanco{blanco}.'),
 ('ruta', '', 'n', 'Luego viajaba en camellos{t} por la Ruta del Incienso{ruta}, cruzando Arabia hasta los puertos del Mediterráneo{mar}.'),
 ('unesco', '', 'n', 'Esos árboles, oasis y puertos{t} hoy son patrimonio de la UNESCO{unesco}: la Tierra del Incienso.'),
 ('magos', '', 'n', 'Es tan antiguo, que en la Biblia{t} es lo que llevaron los magos{magos}: oro, incienso y mirra{mirra}. Y por miles de años se ha quemado en templos{templos}.'),
 ('perfume', '', 'n', 'En perfumería, su aceite huele fresco{t}, a limón y a pino{limon}, con un fondo de iglesia{iglesia}. Combina muy bien con maderas y especias{maderas}.'),
 ('riesgo', '', 'r', 'Pero algunos árboles están en riesgo{t} por cortarlos de más{demas}. Por eso ya hay programas para cosecharlos con cuidado{cuidado}.'),
 ('final', '', 'n', 'La próxima vez que huelas incienso{t}, piensa que fue una lágrima de árbol{lagrima} que cruzó el desierto en camello{camello}.'),
]
DICHO = {'UNESCO': 'unesco', 'Boswellia': 'Bosuélia'}
DURA = '1:07'
VE = ['Desierto de noche: lágrimas de resina = monedas de oro; etiqueta «Omán»', 'Árbol Boswellia entre montañas y piedras', 'Tronco de cerca: el corte, la savia blanca y las «lágrimas»', 'Calendario, canasta de resina y escala de colores: «oro blanco»', 'Caravana de camellos y la Ruta del Incienso hasta el Mediterráneo', 'Puerto de noche, tarjetas de árboles/oasis/puertos y medalla UNESCO', 'Templo con velas: oro, incienso y mirra; luego el incensario', 'Frasco de olíbano con tarjetas de limón, pino e iglesia', 'Árbol con demasiados cortes, señal de alerta y palomita', 'Incensario en el desierto y una lágrima que brilla']
VOZ = ('es-MX-DaliaNeural', '+5%', '+0Hz')   # voz más ágil para la versión dinámica
PAUSA = 0.3
RITMO = True
