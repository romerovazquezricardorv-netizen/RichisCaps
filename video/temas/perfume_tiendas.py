"""Tema: Las tiendas que huelen a propósito (marketing olfativo) (estilo cómic, ~1:09) — tanda 4, video 4 de 10

Datos (revisados):
- El «marketing olfativo» o aromatización de espacios: hoteles, tiendas, bancos y aerolíneas difunden un aroma propio (olor firma) por sus sistemas de aire.
- Varias cadenas hoteleras venden en botella, velas o difusores el aroma de sus hoteles.
- Una aerolínea asiática usa desde los años noventa el mismo aroma en toallitas calientes y en el perfume de su tripulación.
- Una marca de ropa juvenil estadounidense se hizo famosa en los 2000 por rociar su perfume en sus tiendas; años después redujo esa práctica.
- Algunos parques de diversiones liberan olores (palomitas, galletas) en ciertas zonas.
- La evidencia sobre ventas es mixta: algunos estudios encuentran que un aroma agradable aumenta el tiempo en la tienda o la evaluación del lugar, otros no encuentran efecto.
"""
from temas._comun_comic import *

ESCENA = "tiendas.js"
SALIDA = "perfume-04-tiendas-que-huelen.mp4"

GUION = [
    ('gancho', ['¿Te has dado cuenta de que algunas tiendas huelen *siempre* igual{igual}?', 'No es casualidad{casualidad}.']),
    ('marketing', ['Se llama *marketing olfativo*{marketing}:', 'las marcas eligen un olor, y lo sueltan por el aire acondicionado{aire}.', 'La idea es que relaciones ese olor con la marca{relaciones}: como una canción pegajosa, pero para la nariz{cancion}.']),
    ('hotel', ['Muchos hoteles tienen su propio *olor firma*{firma}.', 'Y hay cadenas que hasta te venden en botella el olor de su recepción{botella}.']),
    ('avion', ['Una aerolínea de Asia usa el mismo aroma desde los noventa{aerolinea}:', 'en las toallitas calientes, y hasta en el perfume de su tripulación{tripulacion}...', 'para que lo reconozcas al instante{instante}.']),
    ('ropa', ['Y una tienda de ropa juvenil se hizo famosa por rociar *su* perfume en la tienda{ropa}...', 'tan fuerte, que se olía desde el pasillo del centro comercial{pasillo}.']),
    ('parque', ['Hasta en algunos parques de diversiones{parque}', 'sueltan olor a *palomitas* o a galletas{palomitas}... para que te dé hambre{hambre}.', 'Y hasta venden aromatizante con olor a *carro nuevo*{carro}, para que tu carro viejo huela a agencia{agencia}.']),
    ('funciona', ['¿Y sí funciona{funciona}? Algunos estudios dicen que un olor agradable te hace quedarte más tiempo{tiempo}...', 'pero otros no encuentran gran diferencia{diferencia}.', 'La ciencia no se pone de acuerdo{acuerdo}.']),
    ('final', ['Pero algo sí es seguro{seguro}: ahorita te acordaste de una tienda por su olor{tienda}.', '¿Cuál fue{cual}?']),
]
DICHO = {}
ALINEAR = {}

SELLOS = [('marketing', 'marketing', 'MARKETING OLFATIVO', (255, 214, 0), 1.2),
 ('hotel', 'firma', 'OLOR FIRMA', (255, 150, 200), 1.0),
 ('avion', 'instante', '¡AL INSTANTE!', (122, 208, 255), 1.0),
 ('ropa', 'pasillo', '¡HASTA EL PASILLO!', (255, 120, 60), 1.0),
 ('parque', 'hambre', '¡HAMBRE!', (255, 214, 0), 1.0),
 ('funciona', 'acuerdo', '¿SÍ O NO?', (200, 210, 225), 1.0)]
DIVIDIDO = [('funciona', 'tiempo', 'acuerdo', 'SÍ FUNCIONA', 'NO TANTO')]
GOLPES = [('gancho', 'casualidad', 0.6, 0.2), ('ropa', 'pasillo', 0.7, 0.0), ('parque', 'hambre', 0.5, 0.0)]

EF = [('gancho', 'igual', 'pop'),
 ('gancho', 'casualidad', 'boing'),
 ('marketing', 'marketing', 'golpe'),
 ('marketing', 'aire', 'pop'),
 ('hotel', 'firma', 'ding'),
 ('hotel', 'botella', 'pop'),
 ('avion', 'aerolinea', 'pop'),
 ('avion', 'instante', 'ding'),
 ('ropa', 'ropa', 'pop'),
 ('ropa', 'pasillo', 'golpe'),
 ('parque', 'palomitas', 'pop'),
 ('parque', 'hambre', 'boing'),
 ('funciona', 'tiempo', 'pop'),
 ('funciona', 'diferencia', 'boing'),
 ('funciona', 'acuerdo', 'ding'),
 ('final', 'tienda', 'ding'),
 ('final', 'cual', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
