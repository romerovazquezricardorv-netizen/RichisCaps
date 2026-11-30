"""Tema: El oud: el ingrediente que nace de un árbol enfermo (estilo cómic, ~1:09) — tanda 4, video 9 de 10

Datos (revisados):
- El oud (agar, madera de agar o «aloeswood») viene de árboles del género Aquilaria y relacionados, del sur y sudeste de Asia.
- Cuando el árbol sufre una herida y lo infectan hongos u otros microbios, produce una resina oscura y aromática que impregna la madera; la madera sana no tiene ese olor.
- En estado silvestre, solo una pequeña parte de los árboles la produce. La madera de mayor calidad se ha vendido a precios que, por peso, superan al oro; un frasco pequeño de aceite fino puede costar miles de dólares.
- Por la sobreexplotación, todas las especies de Aquilaria están en el Apéndice II de CITES (desde 2004). Hoy se cultiva en plantaciones donde se inocula a propósito.
- Su olor: amaderado, resinoso, ahumado, a cuero, con un fondo «animal». Se usa desde hace siglos en Medio Oriente y Asia.
- La mayoría de los perfumes comerciales «oud» usan acordes sintéticos.
"""
from temas._comun_comic import *

ESCENA = "oud.js"
SALIDA = "perfume-09-oud.mp4"

GUION = [
    ('gancho', ['Hay un ingrediente de perfume que puede valer más que el *oro*{oro}...', 'y nace de un árbol *enfermo*{enfermo}.']),
    ('arbol', ['Se llama *oud*{oud}, o madera de agar{agar}.', 'Viene de unos árboles del sudeste de Asia{asia}.']),
    ('hongo', ['Cuando el árbol se lastima, y le entra un *hongo*{hongo},', 'se defiende fabricando una *resina* oscura{resina},', 'que va impregnando su madera{madera}.']),
    ('raro', ['El detalle{problema}: en la naturaleza, solo unos poquitos árboles la producen{pocos}.', 'Y la madera sana *no huele* a nada especial{nada}.']),
    ('precio', ['Por eso, un frasquito de aceite de oud del bueno{bueno} puede costar *miles de dólares*{miles},', 'y la madera más rara, gramo por gramo, ha llegado a valer más que el oro{oro2}.']),
    ('protegido', ['Se cortaron tantos árboles{tala}, que hoy están *protegidos*{protegidos}.', 'Ahora se cultivan en plantaciones{plantaciones}, donde los infectan a propósito{proposito}.']),
    ('olor', ['¿Y a qué huele{huele}? A madera, cuero, humo{humo}...', 'y un toque como de *establo*{establo}.', 'En Medio Oriente lo usan desde hace siglos{siglos}:', 'hasta lo queman como *incienso*, para perfumar la ropa y la casa{incienso}.']),
    ('sintetico', ['Ojo{ojo}: casi todos los perfumes que dicen *oud* en la caja{caja}', 'usan una versión de *laboratorio*{laboratorio}. El de verdad es carísimo{carisimo}.']),
    ('final', ['¿Tú ya oliste un oud{oliste}?', '¿Te encantó... o te olió a establo{establo2}?']),
]
DICHO = {'oud': 'ud', 'Oud': 'ud', 'gourmand': 'gurmán'}
ALINEAR = {}

SELLOS = [('gancho', 'oro', '¿MÁS QUE EL ORO?', (255, 214, 0), 1.1),
 ('hongo', 'hongo', '¡HONGO!', (150, 210, 60), 1.0),
 ('hongo', 'resina', '¡RESINA!', (200, 140, 90), 1.0),
 ('precio', 'miles', '$$$$', (255, 214, 0), 1.2),
 ('protegido', 'protegidos', '¡PROTEGIDO!', (150, 210, 60), 1.0),
 ('olor', 'establo', '¡MUU!', (255, 150, 200), 1.0)]
DIVIDIDO = [('raro', None, 'nada', 'CON RESINA', 'SANA')]
GOLPES = [('gancho', 'enfermo', 0.6, 0.2), ('precio', 'miles', 0.6, 0.0), ('olor', 'establo', 0.6, 0.0), ('sintetico', 'laboratorio', 0.5, 0.0)]

EF = [('gancho', 'oro', 'ding'),
 ('gancho', 'enfermo', 'boing'),
 ('arbol', 'oud', 'pop'),
 ('arbol', 'asia', 'pop'),
 ('hongo', 'hongo', 'golpe'),
 ('hongo', 'resina', 'pop'),
 ('raro', 'pocos', 'pop'),
 ('raro', 'nada', 'boing'),
 ('precio', 'miles', 'golpe'),
 ('precio', 'oro2', 'ding'),
 ('protegido', 'protegidos', 'golpe'),
 ('protegido', 'proposito', 'pop'),
 ('olor', 'humo', 'tin'),
 ('olor', 'establo', 'boing'),
 ('sintetico', 'laboratorio', 'pop'),
 ('sintetico', 'carisimo', 'ding'),
 ('final', 'oliste', 'pop'),
 ('final', 'establo2', 'boing')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
