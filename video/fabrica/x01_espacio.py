"""A qué huele el espacio (estilo escultura).
Datos: astronautas describen el olor tras caminatas espaciales como carne asada/quemada, metal caliente y humo de soldadura. En el vacío no se huele; el olor se percibe al volver a la nave (una teoría: oxígeno atómico adherido al traje). Astronautas del Apolo: el polvo lunar olía a pólvora quemada. Steve Pearce (Omega Ingredients) recreó el olor a petición de NASA (2008) para entrenamiento, sin ir al espacio, con base en entrevistas. 1998: IFF mandó la rosa miniatura «Overnight Scentsation» en el Discovery (STS-95); el aroma en microgravedad fue distinto y se usó en un perfume de Shiseido (Zen).
"""
N = 1
TITULO = '¿A qué huele el espacio?'
SALIDA = 'escultura-01-olor-del-espacio.mp4'
ESCENA = "est_x01_espacio.js"
ESTILO = 'escultura'
MUSICA = 'pad'
BEATS = [
 ('gancho', '¿A QUÉ HUELE EL ESPACIO?', 'n', 'Los astronautas dicen que el espacio tiene olor{t}. Y no es nada bonito{feo}.'),
 ('traje', 'AL VOLVER', 'n', 'Cuando regresan de una caminata espacial{traje}, notan un olor pegado en el traje{t} y en el equipo.'),
 ('olor', 'CARNE ASADA Y METAL', 'n', 'Lo describen como carne asada{carne}, metal caliente{metal} y humo de soldadura{t}.'),
 ('vacio', 'NO HAY AIRE', 'r', 'Ojo: en el vacío no puedes oler nada{t}, porque no hay aire que lleve el olor{aire}.'),
 ('teoria', 'UNA TEORÍA', 'n', 'Una teoría dice que son átomos de oxígeno pegados al traje{pegados}, que al entrar a la nave reaccionan{t} y sueltan ese olor.'),
 ('luna', 'LA LUNA', 'n', 'Y los que caminaron en la Luna dijeron que su polvo olía a pólvora quemada{t}.'),
 ('galaxia', 'RON Y FRAMBUESA', 'n', 'Y en el centro de nuestra galaxia hay una nube con formiato de etilo{t}: la molécula que huele a ron y le da sabor a la frambuesa{frambuesa}.'),
 ('quimico', 'UN QUÍMICO DE AROMAS', 'n', 'Para evitar sorpresas, le pidieron a un químico de aromas{t} que recreara ese olor{olor} para entrenar astronautas.'),
 ('palabras', 'SOLO CON PALABRAS', 'n', 'Nunca fue al espacio{nunca}: lo armó solo con lo que le contaron{t}.'),
 ('rosa', 'UNA ROSA EN ÓRBITA', 'n', 'Y hay algo más bonito: en mil novecientos noventa y ocho mandaron una rosa{t} al espacio en el transbordador Discovery{nave}.'),
 ('cambio', 'OLÍA DISTINTO', 'n', 'Sin gravedad, la rosa soltó un aroma diferente{t} al de la misma rosa en la Tierra{tierra}.'),
 ('perfume', 'EN UN PERFUME', 'n', 'Los perfumistas capturaron ese aroma{captura} y lo usaron en un perfume de verdad{t}.'),
 ('final', 'OLOR DE OTRO MUNDO', 'n', 'Así que existe un perfume con un olor que nació fuera del planeta{t}. ¿Tú te lo pondrías{pondrias}?'),
]
DICHO = {}
