"""Tema: El olor favorito del mundo (según la ciencia) (estilo cómic, ~1:09) — tanda 5, video 4 de 10

Datos (revisados):
- Arshamian y otros (2023, revista Current Biology): 235 personas de 9 culturas muy distintas (cazadores-recolectores de Malasia y Tailandia, pescadores, agricultores y gente de ciudad, incluidas comunidades de México) calificaron 10 olores.
- El olor más agradable en general fue la vainillina (el olor principal de la vainilla); luego el butirato de etilo (afrutado, parecido a piña o durazno) y el linalool (floral).
- El menos agradable: el ácido isovalérico (olor a queso fuerte, sudor de pies).
- La cultura explicó solo una pequeña parte de las diferencias (alrededor del 6 %); el gusto personal pesó mucho más (alrededor del 41 %). La estructura de la molécula también influyó.
"""
from temas._comun_comic import *

ESCENA = "favorito.js"
SALIDA = "perfume-14-olor-favorito.mp4"

GUION = [
    ('gancho', ['¿Existe un olor que le guste a *todo el mundo*{todo}?', 'La ciencia dice que... casi{casi}.']),
    ('estudio', ['En 2023, unos científicos pusieron a oler lo mismo a gente de *nueve culturas* muy distintas{nueve}:', 'cazadores de la selva{selva}, pescadores{pescadores}, gente de ciudad{ciudad}... y comunidades de México{mexico}.', 'Les dieron diez aromas{diezaromas}, y cada quien los ordenó del que más le gustaba al que menos{ordeno}.']),
    ('tercero', ['En tercer lugar{tercer}: un olor *floral*{floral}, el linalool, que está en la lavanda y en muchas flores{lavanda}.']),
    ('segundo', ['En segundo{segundo}: un olor *afrutado*{afrutado}, como a piña o durazno{pina}.']),
    ('primero', ['Y el ganador{ganador}... la *vainilla*{vainilla}.', 'Bueno, la vainillina: la molécula que le da su olor{vainillina}.']),
    ('ultimo', ['¿Y el olor que nadie quiere{nadie}?', 'Uno que huele a *queso fuerte*{queso}... y a *pies sudados*{pies}.', 'Literal: calcetines después del gimnasio{gimnasio}.']),
    ('cultura', ['Lo más interesante{interesante}: la cultura casi no cambió los resultados{cultura}.', 'Pesó mucho más el gusto de cada persona{persona}, y la forma de la molécula{molecula}.', 'O sea: no es que en cada país guste algo distinto{pais}... a cada *persona* le gusta algo distinto{cada}.']),
    ('perfume', ['Por eso hay tantísimos perfumes con *vainilla*{perfumes}:', 'es de los olores que más gustan en cualquier parte del mundo{parte}.']),
    ('final', ['¿Tú qué opinas{opinas}? ¿La vainilla también es tu favorita{favorita}?']),
]
DICHO = {'2023': 'dos mil veintitrés'}
ALINEAR = {'2023': '2023'}

SELLOS = [('estudio', 'nueve', '9 CULTURAS', (255, 214, 0), 1.1),
 ('tercero', 'floral', '3.er LUGAR', (220, 150, 90), 1.0),
 ('segundo', 'afrutado', '2.º LUGAR', (200, 210, 225), 1.0),
 ('primero', 'vainilla', '¡1.er LUGAR!', (255, 214, 0), 1.2),
 ('ultimo', 'pies', '¡ÚLTIMO!', (150, 210, 60), 1.0),
 ('cultura', 'persona', 'TU GUSTO MANDA', (255, 150, 200), 1.0)]
DIVIDIDO = [('cultura', None, 'persona', 'CULTURA', 'TU GUSTO')]
GOLPES = [('primero', 'vainilla', 0.8, 0.25), ('ultimo', 'pies', 0.6, 0.0)]

EF = [('gancho', 'todo', 'pop'),
 ('gancho', 'casi', 'boing'),
 ('estudio', 'nueve', 'golpe'),
 ('estudio', 'selva', 'tin'),
 ('estudio', 'pescadores', 'tin'),
 ('estudio', 'ciudad', 'tin'),
 ('estudio', 'mexico', 'ding'),
 ('tercero', 'floral', 'pop'),
 ('segundo', 'afrutado', 'pop'),
 ('primero', 'ganador', 'pop'),
 ('primero', 'vainilla', 'golpe'),
 ('ultimo', 'queso', 'pop'),
 ('ultimo', 'pies', 'boing'),
 ('cultura', 'cultura', 'pop'),
 ('cultura', 'persona', 'ding'),
 ('perfume', 'perfumes', 'pop'),
 ('final', 'favorita', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
