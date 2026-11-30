"""Tema: ¿Por qué un olor te regresa a tu infancia? (estilo cómic, ~1:09) — tanda 4, video 1 de 10

Datos (revisados):
- La información del olfato va del bulbo olfativo a zonas del cerebro ligadas a la emoción y la memoria (amígdala y, a través de la corteza entorrinal, el hipocampo) sin pasar primero por el tálamo, como sí lo hacen la vista y el oído.
- «Efecto Proust»: por el escritor Marcel Proust, que en «Por el camino de Swann» (1913) describe cómo una magdalena mojada en té le devuelve recuerdos de su infancia.
- Estudios (por ejemplo, Willander y Larsson, 2006) encontraron que los recuerdos que despierta un olor suelen ser más antiguos, muchos de la primera década de vida, y más emotivos que los que despiertan palabras o imágenes.
"""
from temas._comun_comic import *

ESCENA = "memoria.js"
SALIDA = "perfume-01-olor-y-recuerdos.mp4"

GUION = [
    ('gancho', ['Hueles algo en la calle{calle}...', 'y de repente estás en la cocina de tu abuela{abuela}.', '¿Por qué pasa eso{porque}?']),
    ('cerebro', ['Porque el olfato es el sentido más *directo* a tu cerebro{directo}.', 'Lo que ves o lo que escuchas pasa primero por una especie de *recepción*{recepcion}...', 'pero el olor se salta la fila{fila}, y llega casi directo a dos zonas{zonas}:']),
    ('zonas', ['la *amígdala*, que maneja las emociones{amigdala},', 'y el *hipocampo*, que guarda los recuerdos{hipocampo}.', 'Por eso un olor no solo te recuerda algo{recuerda}: te lo hace *sentir*{sentir}.']),
    ('proust', ['Hasta tiene nombre{nombre}: el *efecto Proust*{proust}.', 'Por un escritor francés que mojó una galleta en su té{galleta},', 'y le llegó toda su infancia de golpe{golpe}.']),
    ('infancia', ['Y hay estudios que dicen algo curioso{curioso}:', 'los recuerdos que despierta un olor suelen ser *más antiguos*{antiguos},', 'muchas veces, de antes de los diez años{diez}.']),
    ('perfume', ['Por eso hay perfumes que te encantan sin saber por qué{saber}:', 'a lo mejor huelen como alguien que quisiste mucho{alguien}.', 'Hay gente que guarda el perfume de alguien que ya no está{guarda}, solo para olerlo de vez en cuando{olerlo}.', 'Y por eso las marcas te venden *emociones*, no solo olores{emociones}.']),
    ('truco', ['Un truco{truco}: si estrenas un perfume en un viaje{viaje},', 'años después, ese perfume te va a regresar a ese lugar{regresar}.', 'Es como tomarle una *foto* con la nariz{foto}.']),
    ('final', ['¿Qué olor te regresa a tu infancia{infancia}?', 'Te leo en los comentarios{comentarios}.']),
]
DICHO = {'Proust': 'prust'}
ALINEAR = {}

SELLOS = [('gancho', 'abuela', '¡FLASHBACK!', (255, 214, 0), 1.1),
 ('cerebro', 'fila', '¡SIN FILA!', (255, 120, 60), 1.0),
 ('zonas', 'sentir', '¡LO SIENTES!', (255, 120, 160), 1.0),
 ('proust', 'proust', 'EFECTO PROUST', (255, 214, 0), 1.1),
 ('infancia', 'diez', '< 10 AÑOS', (150, 210, 60), 1.0),
 ('truco', 'foto', '¡CLIC!', (255, 214, 0), 1.0)]
DIVIDIDO = [('zonas', None, 'hipocampo', 'EMOCIÓN', 'RECUERDO')]
GOLPES = [('gancho', 'abuela', 0.7, 0.2), ('cerebro', 'fila', 0.5, 0.0), ('proust', 'golpe', 0.6, 0.0), ('truco', 'foto', 0.5, 0.0)]

EF = [('gancho', 'calle', 'pop'),
 ('gancho', 'abuela', 'ding'),
 ('cerebro', 'directo', 'pop'),
 ('cerebro', 'fila', 'boing'),
 ('zonas', 'amigdala', 'tin'),
 ('zonas', 'hipocampo', 'tin'),
 ('zonas', 'sentir', 'ding'),
 ('proust', 'proust', 'golpe'),
 ('proust', 'galleta', 'pop'),
 ('proust', 'golpe', 'boing'),
 ('infancia', 'antiguos', 'pop'),
 ('infancia', 'diez', 'ding'),
 ('perfume', 'alguien', 'ding'),
 ('perfume', 'emociones', 'pop'),
 ('truco', 'viaje', 'pop'),
 ('truco', 'foto', 'golpe'),
 ('final', 'infancia', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
