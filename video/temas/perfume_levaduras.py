"""Tema: Ingredientes de perfume hechos por levaduras (motion graphics, ~1:05–1:10) — tanda 6, video 28

Datos (revisados):
- La biotecnología aplicada a fragancias usa microorganismos (levaduras, bacterias) alimentados con azúcares para producir moléculas aromáticas por fermentación.
- Givaudan produce un ingrediente de tipo ámbar (que imita la nota del ámbar gris) a partir de caña de azúcar fermentada; otras casas tienen ingredientes similares.
- Así se reduce la presión sobre plantas y animales escasos.
- También se aprovechan subproductos («upcycling»): por ejemplo, el aceite de cáscara de naranja que sale de la industria del jugo.
- Existe vainillina vendida como natural que se obtiene fermentando ácido ferúlico, que se extrae de plantas como el salvado de arroz.
"""
from temas._comun_mg import *

ESCENA = "levaduras.js"
SALIDA = "perfume-28-ingredientes-de-levadura.mp4"

GUION = [
    ('gancho', ['Algunos olores de tu perfume ya no salen de flores{flores}... salen de *levaduras*{levaduras}.', 'Tres datos{tres}, y quédate al final{final}: el *regalo* es cuál de tus olores favoritos ya se hace así{regalo}.']),
    ('dato1', ['Dato uno{uno}: se llama *biotecnología*{biotecnologia}.', 'Se alimenta a microorganismos con *azúcar*{azucar}, y ellos fabrican moléculas de olor{fabrican},', 'como en la cerveza{cerveza}... pero para perfume{perfume}.', 'Igual que la levadura hace crecer el pan{pan}, aquí fabrica olores{olores}.']),
    ('dato2', ['Dato dos{dos}: así se cuidan plantas y animales{cuidan}.', 'Por ejemplo, un ingrediente que imita al *ámbar gris* de la ballena{ballena},', 'hoy se hace con *caña de azúcar* fermentada{cana}.']),
    ('dato3', ['Dato tres{tres2}: también se *reciclan* desechos{desechos}:', 'las cáscaras de naranja que sobran de la industria del jugo{naranja}', 'se convierten en ingredientes de perfume{ingredientes}.', 'Lo que antes era basura{basura}, termina en tu frasco{frasco}.']),
    ('regalo', ['Y el regalo{regalo2}: la *vainilla*{vainilla}.', 'Mucha de la vainillina que se vende como natural{natural}, se hace fermentando algo que sale del *arroz*{arroz}.', 'Tu perfume de vainilla... quizá le debe algo a un microbio{microbio}.']),
    ('final', ['¿Sabías que tu perfume podía tener ayuda de levaduras{sabias}?']),
]
DICHO = {}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
