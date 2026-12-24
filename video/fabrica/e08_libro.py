"""Por qué los libros viejos huelen rico (estilo cgi).
Datos: El papel de pulpa de madera contiene lignina; al degradarse (oxidación, luz, humedad) libera compuestos volátiles como vainillina (vainilla), benzaldehído (almendra) y furfural (pan, almendra); también amarillea el papel. Estudio de UCL (Strlič et al., 2009, 'Material degradomics') identificó decenas de compuestos y propuso oler libros para evaluar su estado. Libros nuevos: tinta, adhesivos y químicos del papel.
"""
N = 8
TITULO = 'Por qué los libros viejos huelen rico'
SALIDA = 'estilo-08-cgi-libro-viejo.mp4'
ESCENA = "est_e08_libro.js"
ESTILO = 'cgi'
MUSICA = 'pad'
BEATS = [
 ('gancho', 'LIBRO VIEJO', 'n', '¿Por qué los libros viejos huelen tan rico{t}? No es magia ni nostalgia: es química pura{quimica}.'),
 ('papel', 'LIGNINA', 'n', 'El papel está hecho de madera{madera}, y la madera trae una sustancia llamada lignina{t}.'),
 ('rompe', 'SE ROMPE', 'n', 'Con los años, la lignina se va rompiendo poquito a poco{t} con el aire y la luz{luz}.'),
 ('vainilla', 'VAINILLA', 'n', 'Y al romperse suelta vainillina{t}: la misma molécula que huele a vainilla{vainilla}.'),
 ('almendra', 'ALMENDRA', 'n', 'También suelta moléculas con olor a almendra{t} y a pan tostado{pan}.'),
 ('amarillo', 'AMARILLO', 'n', 'Por eso las hojas se ponen amarillas{t}: es la misma reacción{reaccion} que crea el olor.'),
 ('nuevo', 'LIBRO NUEVO', 'n', '¿Y un libro nuevo? Huele a tinta, pegamento{pegamento} y químicos del papel{t}.'),
 ('ciencia', 'LA PRUEBA', 'n', 'Unos científicos de Londres analizaron el aire de libros viejos{t} y encontraron decenas de moléculas{cientos}.'),
 ('museos', 'MUSEOS', 'n', 'Propusieron oler los libros{t} para saber qué tan dañados están{danados}.'),
 ('perfume', 'EN PERFUMES', 'n', 'Y hay perfumes que imitan ese olor{t}: vainilla, madera, polvo{polvo} y un toque de cuero.'),
 ('lento', 'SE DESHACE', 'r', 'Lo curioso: ese olor rico significa que el libro se está deshaciendo{t}.'),
 ('biblio', 'LA BIBLIOTECA', 'n', 'Por eso una biblioteca vieja huele tan especial{t}: son miles de libros soltando vainilla al mismo tiempo{miles}.'),
 ('final', 'OLOR A TIEMPO', 'n', 'O sea, lo que hueles es el tiempo{t}, en forma de vainilla. ¿Te gusta ese olor?'),
]
DICHO = {}
