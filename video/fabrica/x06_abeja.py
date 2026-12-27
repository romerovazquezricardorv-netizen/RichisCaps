"""Abeja y plátano (estilo escultura).
Datos: la feromona de alarma del aguijón de la abeja melífera contiene acetato de isopentilo (isoamilo), con olor a plátano; marca al blanco y recluta a otras abejas guardianas para defender la colmena. El mismo éster se usa en saborizante de plátano. Los ésteres dan muchos olores frutales y se usan en notas frutales de perfumería; son volátiles. Hay apicultores que recomiendan no oler a plátano ni a perfume fuerte cerca de colmenas.
"""
N = 6
TITULO = 'Si te pica una abeja, hueles a plátano'
SALIDA = 'escultura-06-abeja-y-platano.mp4'
ESCENA = "est_x06_abeja.js"
ESTILO = 'escultura'
MUSICA = 'marimba'
BEATS = [
 ('gancho', 'HUELE A PLÁTANO', 'r', 'Si te pica una abeja{pica}, el piquete huele a plátano{t}. Y eso es mala noticia{mala}.'),
 ('alarma', 'ALARMA', 'r', 'Con el aguijón, la abeja suelta una señal química de alarma{t}.'),
 ('marca', 'TE MARCA', 'r', 'Ese olor te marca{t} y llama a otras abejas{otras} para que piquen en el mismo lugar.'),
 ('aguijon', 'EL AGUIJÓN', 'n', 'La abeja deja el aguijón clavado{t}, y ese pedacito sigue soltando la alarma{sigue}.'),
 ('colmena', 'TODA LA COLMENA', 'n', 'Las guardianas lo detectan rapidísimo{t} y salen a defender la colmena{defender}.'),
 ('molecula', 'ACETATO DE ISOAMILO', 'n', 'Una de las moléculas de esa alarma es el acetato de isoamilo{t}... que huele igualito a plátano{platano}.'),
 ('dulces', 'DULCES DE PLÁTANO', 'n', 'Es la misma que da sabor a los dulces de plátano{t}. Por eso saben más a dulce que a fruta{fruta}.'),
 ('consejo', 'ALÉJATE', 'n', 'Si te pica una, aléjate rápido{t} y no te quedes en el mismo lugar{lugar}.'),
 ('esteres', 'ÉSTERES', 'n', 'Ese tipo de moléculas se llaman ésteres{t}, y están detrás de muchos olores a fruta{frutas}.'),
 ('frutales', 'NOTAS FRUTALES', 'n', 'En perfumería, los ésteres ayudan a armar las notas frutales{t}: pera, manzana, piña{pina}.'),
 ('ligeras', 'SE VAN RÁPIDO', 'n', 'Son moléculas ligeras{t}: se evaporan pronto, por eso las frutas suelen sentirse al principio del perfume{salida}.'),
 ('apicultor', 'APICULTORES', 'n', 'Por cierto, hay apicultores que recomiendan no oler a plátano{platano} ni a perfume fuerte{t} cerca de las colmenas.'),
 ('final', 'DULCE O ALARMA', 'n', 'El mismo olor{t} es un dulce para ti... y una sirena de guerra para una abeja{abeja}. ¿Lo sabías?'),
]
DICHO = {}
