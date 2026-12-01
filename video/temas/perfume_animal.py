"""Tema: Los ingredientes animales del perfume: castor, civeta e hyraceum (estilo cómic, ~1:09) — tanda 5, video 8 de 10

Datos (revisados):
- El castóreo es una secreción de unas glándulas (sacos de castor) del castor; huele a cuero y ahumado. Se usó en perfumería durante siglos y, en cantidades muy pequeñas, también como saborizante, aunque hoy es muy raro.
- La civeta es una secreción de las glándulas perianales de la civeta africana; muy fuerte y fecal en estado puro, se volvía cálida y sensual muy diluida. Su obtención en granjas (sobre todo en Etiopía) ha sido criticada por bienestar animal.
- El hyraceum es la orina y heces petrificadas del damán roquero (un pequeño mamífero de África), acumuladas por siglos en las rocas; se recolecta sin dañar al animal.
- El almizcle del ciervo y el ámbar gris del cachalote son los otros ingredientes animales clásicos.
- Hoy casi todos los perfumes usan versiones sintéticas de estas notas («animálicas»), tanto por ética como por costo y regulación.
"""
from temas._comun_comic import *

ESCENA = "animal.js"
SALIDA = "perfume-18-ingredientes-animales.mp4"

GUION = [
    ('gancho', ['Algunos perfumes clásicos tenían ingredientes... que salían de *animales*{animales}.', 'Y no te vas a creer de dónde{donde}.']),
    ('castor', ['El primero{primero}: el *castor*{castor}.', 'Tiene unas glándulas que producen una sustancia llamada *castóreo*{castoreo},', 'que huele a cuero y a humo{cuero}. Se usó durante siglos en perfumes de lujo{siglos}.']),
    ('civeta', ['El segundo: la *civeta*{civeta}, un animal africano parecido a un gato{gato}.', 'Su secreción, pura, huele *horrible*{horrible}...', 'pero súper diluida{diluida}, se vuelve cálida y sensual{calida}.']),
    ('diluir', ['Y eso pasa mucho en perfumería{pasa}: un olor feo{feo}, en poquita cantidad{poquita},', 'le da *cuerpo* y vida al perfume{cuerpo}.']),
    ('hyraceum', ['Y el más raro{rarisimo}: el *hyraceum*{hyraceum}.', 'Es la pipí y la popó *petrificada*{petrificada} del damán{daman}, un animalito de África{africa}.', 'Se acumula por *siglos* en las rocas{rocas}, y se recoge sin tocar al animal{tocar}.']),
    ('otros', ['Sin olvidar los famosos{famosos}: el almizcle del venado{almizcle}, y el ámbar gris de la ballena{ballena}.']),
    ('hoy', ['¿Y hoy{hoy}? Casi todos los perfumes usan versiones de *laboratorio*{laboratorio}:', 'por los animales{eticas}, por el precio{precio}, y por las reglas{reglas}.', 'En la caja dicen *notas animálicas*{animalicas}... pero sin animales{sin}.']),
    ('final', ['¿Cuál te sorprendió más: el castor, la civeta... o la pipí petrificada{cual}?']),
]
DICHO = {'hyraceum': 'jiráseum', 'damán': 'damán'}
ALINEAR = {}

SELLOS = [('castor', 'castoreo', 'CASTÓREO', (200, 140, 90), 1.1),
 ('civeta', 'horrible', '¡PUAJ!', (150, 210, 60), 1.0),
 ('civeta', 'calida', '¿RICO?', (255, 150, 200), 1.0),
 ('hyraceum', 'petrificada', '¡PETRIFICADA!', (255, 214, 0), 1.0),
 ('hoy', 'laboratorio', 'SIN ANIMALES', (150, 210, 60), 1.0)]
DIVIDIDO = [('civeta', 'horrible', None, 'PURA', 'DILUIDA')]
GOLPES = [('gancho', 'donde', 0.6, 0.2), ('civeta', 'horrible', 0.6, 0.0), ('hyraceum', 'petrificada', 0.6, 0.0)]

EF = [('gancho', 'animales', 'pop'),
 ('gancho', 'donde', 'boing'),
 ('castor', 'castor', 'pop'),
 ('castor', 'castoreo', 'golpe'),
 ('castor', 'cuero', 'tin'),
 ('civeta', 'civeta', 'pop'),
 ('civeta', 'horrible', 'boing'),
 ('civeta', 'calida', 'ding'),
 ('diluir', 'feo', 'pop'),
 ('diluir', 'cuerpo', 'ding'),
 ('hyraceum', 'hyraceum', 'pop'),
 ('hyraceum', 'petrificada', 'golpe'),
 ('hyraceum', 'rocas', 'pop'),
 ('otros', 'almizcle', 'tin'),
 ('otros', 'ballena', 'tin'),
 ('hoy', 'laboratorio', 'ding'),
 ('hoy', 'animalicas', 'pop'),
 ('final', 'cual', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
