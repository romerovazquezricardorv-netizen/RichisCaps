"""Tema: Decants y muestras: cómo probar perfumes caros sin gastar de más (estilo cómic, ~1:09) — tanda 5, video 10 de 10

Datos (revisados):
- Un «decant» es una porción (normalmente de 2 a 10 ml) de un perfume original, pasada de su frasco a un atomizador pequeño. Permite probar un perfume caro por una fracción del precio.
- Las muestras (1 a 2 ml) y los «sets de descubrimiento» de algunas marcas también sirven para probar varios aromas antes de comprar un frasco completo.
- «Blind buy» (compra a ciegas): comprar un frasco completo sin haberlo olido. Es arriesgado, porque el perfume cambia en cada piel y con las horas.
- Recomendaciones comunes: probar en la piel y esperar varias horas; comprar decants a vendedores con buena reputación, que muestren el frasco de origen; desconfiar de precios demasiado bajos; guardar los decants lejos del calor y la luz.
"""
from temas._comun_comic import *

ESCENA = "decants.js"
SALIDA = "perfume-20-decants-y-muestras.mp4"

GUION = [
    ('gancho', ['¿Quieres probar un perfume carísimo{carisimo}...', 'sin pagar el frasco completo{completo}?']),
    ('decant', ['Para eso existen los *decants*{decants}.', 'Es un poquito del perfume original{poquito}, pasado de su frasco a un atomizador pequeño{atomizador},', 'normalmente de dos a diez mililitros{diez}.']),
    ('ventaja', ['La ventaja{ventaja}: en vez de gastar en un frasco de cien{cien},', 'pruebas varios perfumes{varios}, por una fracción del precio{fraccion}.', 'Y si no te gusta... no perdiste tanto{nopasa}.']),
    ('muestras', ['También están las *muestras*{muestras}, y los *sets de descubrimiento*{sets}:', 'cajitas con varios aromas de una marca{cajitas}, para que elijas con calma{calma}.', 'Y en muchas tiendas, si pides una muestra, te la regalan{pides}.']),
    ('ciegas', ['Y lo contrario{contrario}: el famoso *blind buy*{blind}, comprar a ciegas{ciegas}.', 'Comprar un frasco completo sin haberlo olido{olido}...', 'porque te lo recomendaron en un video{video}.']),
    ('riesgo', ['¿El problema{problema}? Cada perfume cambia en cada piel{piel},', 'y lo que en otro huele increíble{increible}... en ti puede no funcionar{funcionar}.']),
    ('consejos', ['Consejos{consejos}: compra decants a vendedores con buena *reputación*{reputacion},', 'que te enseñen el frasco original{original}.', 'Desconfía de precios demasiado bajos{bajos},', 'y guárdalos lejos del calor y la luz{luz}.']),
    ('final', ['Así que antes de gastar en grande{grande}... prueba en chiquito{chiquito}.', '¿Tú has comprado algún perfume a ciegas{has}?']),
]
DICHO = {'decants': 'dicánts', 'blind': 'bláind', 'buy': 'bái'}
ALINEAR = {}

SELLOS = [('decant', 'decants', '¡DECANTS!', (255, 214, 0), 1.1),
 ('decant', 'diez', '2–10 ML', (122, 208, 255), 1.0),
 ('ventaja', 'fraccion', '¡AHORRO!', (150, 210, 60), 1.0),
 ('ciegas', 'blind', 'BLIND BUY', (200, 210, 225), 1.1),
 ('riesgo', 'funcionar', '¡OOPS!', (255, 120, 60), 1.0),
 ('consejos', 'bajos', '¡OJO!', (255, 214, 0), 1.0)]
DIVIDIDO = [('riesgo', 'piel', None, 'EN OTRO', 'EN TI')]
GOLPES = [('decant', 'decants', 0.6, 0.2), ('ciegas', 'blind', 0.5, 0.0), ('riesgo', 'funcionar', 0.6, 0.0)]

EF = [('gancho', 'carisimo', 'pop'),
 ('gancho', 'completo', 'boing'),
 ('decant', 'decants', 'golpe'),
 ('decant', 'atomizador', 'pop'),
 ('decant', 'diez', 'ding'),
 ('ventaja', 'cien', 'pop'),
 ('ventaja', 'varios', 'tin'),
 ('ventaja', 'fraccion', 'ding'),
 ('muestras', 'muestras', 'pop'),
 ('muestras', 'sets', 'pop'),
 ('ciegas', 'blind', 'golpe'),
 ('ciegas', 'video', 'boing'),
 ('riesgo', 'piel', 'pop'),
 ('riesgo', 'funcionar', 'boing'),
 ('consejos', 'reputacion', 'ding'),
 ('consejos', 'bajos', 'pop'),
 ('consejos', 'luz', 'pop'),
 ('final', 'chiquito', 'ding'),
 ('final', 'has', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
