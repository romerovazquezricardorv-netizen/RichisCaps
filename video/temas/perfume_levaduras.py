"""Tema: Ingredientes de perfume hechos por levaduras (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 28

Datos (revisados):
- La biotecnología aplicada a fragancias usa microorganismos (levaduras, bacterias) alimentados con azúcares para producir moléculas aromáticas por fermentación.
- Givaudan produce un ingrediente de tipo ámbar (que imita la nota del ámbar gris) a partir de caña de azúcar fermentada; otras casas tienen ingredientes similares.
- Así se reduce la presión sobre plantas y animales escasos.
- También se aprovechan subproductos («upcycling»): por ejemplo, el aceite de cáscara de naranja que sale de la industria del jugo.
- Existe vainillina vendida como natural que se obtiene fermentando ácido ferúlico, que se extrae de plantas como el salvado de arroz.
"""
from temas._comun_comic import *

ESCENA = "levaduras.js"
SALIDA = "perfume-28-ingredientes-de-levadura.mp4"

GUION = [
    ('gancho', ['¿Qué tienen en común el pan, la cerveza{cerveza}... y tu perfume{perfume}?', 'Unos seres diminutos que no se ven{diminutos}.']),
    ('levaduras', ['Las *levaduras*{levaduras}. Se les da azúcar{azucar},', 'y en vez de hacer pan o cerveza, fabrican moléculas de olor{fabrican}.', 'Se llama *biotecnología*{biotecnologia}.', 'Es como una cocina diminuta{cocina}... pero en vez de pan, sale olor{sale}.']),
    ('ambar', ['Así se cuidan plantas y animales{cuidan}.', 'Por ejemplo, un ingrediente que imita al *ámbar gris* de la ballena{ballena},', 'hoy se hace con *caña de azúcar* fermentada{cana}.', 'Y ningún animal tiene que pasar por eso{ninguno}.']),
    ('reciclar', ['Y también se aprovecha lo que antes se tiraba{tiraba}:', 'las cáscaras de naranja que sobran de la industria del jugo{naranja}', 'se convierten en ingredientes de perfume{ingredientes}. De la basura{basura}... a tu frasco{frasco}.']),
    ('vainilla', ['Pero el caso más sorprendente es la *vainilla*{vainilla}:', 'mucha de la vainillina que se vende como natural{natural}, se hace fermentando algo que sale del *arroz*{arroz}.', 'Y como viene de algo natural, se puede vender como natural{legal}.', 'Tu perfume de vainilla... quizá le debe algo a un microbio{microbio}.']),
    ('final', ['¿Sabías que tu perfume podía tener ayuda de levaduras{sabias}?']),
]
DICHO = {}
ALINEAR = {}

SELLOS = [('levaduras', 'levaduras', '¡LEVADURAS!', (255, 214, 0), 1.1),
 ('ambar', 'cana', 'CAÑA DE AZÚCAR', (150, 210, 60), 1.0),
 ('reciclar', 'basura', '¡RECICLADO!', (150, 210, 60), 1.0),
 ('vainilla', 'arroz', '¿ARROZ?', (255, 214, 0), 1.0)]
DIVIDIDO = [('ambar', 'ballena', None, 'ANTES', 'HOY')]
GOLPES = [('gancho', 'diminutos', 0.5, 0.2), ('vainilla', 'arroz', 0.6, 0.0)]

EF = [('gancho', 'cerveza', 'pop'),
 ('gancho', 'perfume', 'pop'),
 ('gancho', 'diminutos', 'boing'),
 ('levaduras', 'levaduras', 'golpe'),
 ('levaduras', 'azucar', 'tin'),
 ('levaduras', 'fabrican', 'pop'),
 ('ambar', 'ballena', 'pop'),
 ('ambar', 'cana', 'ding'),
 ('reciclar', 'naranja', 'pop'),
 ('reciclar', 'basura', 'boing'),
 ('reciclar', 'frasco', 'ding'),
 ('vainilla', 'vainilla', 'pop'),
 ('vainilla', 'arroz', 'golpe'),
 ('final', 'sabias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
