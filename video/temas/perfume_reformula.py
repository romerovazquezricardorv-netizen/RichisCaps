"""Tema: ¿Por qué tu perfume ya no huele igual? (reformulaciones) (estilo cómic, ~1:09) — tanda 5, video 9 de 10

Datos (revisados):
- Las marcas cambian la fórmula de sus perfumes («reformulan») con el tiempo. Las razones más comunes: nuevas restricciones de seguridad, costo o escasez de materias primas, y cambios de proveedores.
- La IFRA (Asociación Internacional de Fragancias, fundada en 1973) publica normas que limitan o prohíben ciertos ingredientes por riesgo de alergia o toxicidad; muchas marcas las siguen.
- El musgo de roble (base de los perfumes chipre) se restringió por sus alérgenos (atranol y cloroatranol); la Unión Europea prohibió esas dos sustancias en cosméticos desde 2021.
- El lilial (butylphenyl methylpropional), un aroma de lirio de los valles muy usado, fue prohibido en la UE en 2022 por posible toxicidad reproductiva.
- También hay variación natural entre lotes, y la memoria olfativa no es exacta: a veces el perfume sí cambió, a veces lo que cambió fue nuestra percepción.
- Muchos coleccionistas buscan lotes antiguos («vintage») por estas razones.
"""
from temas._comun_comic import *

ESCENA = "reformula.js"
SALIDA = "perfume-19-reformulaciones.mp4"

GUION = [
    ('gancho', ['¿Compraste otra vez tu perfume favorito{favorito}...', 'y sentiste que *ya no huele igual*{igual}?', 'No estás loco{loco}.']),
    ('reformular', ['Se llama *reformulación*{reformulacion}: la marca le cambia la receta{receta}... sin avisarte{avisarte}.']),
    ('reglas', ['La razón número uno{uno}: las *reglas*{reglas}.', 'Hay una asociación internacional que limita los ingredientes que pueden causar alergias{alergias},', 'y cada cierto tiempo, la lista cambia{cambia}.']),
    ('musgo', ['Por ejemplo, el *musgo de roble*{musgo}, la base de muchos clásicos{clasicos},', 'se tuvo que reducir muchísimo{reducir}, y en Europa prohibieron algunas de sus sustancias{prohibieron}.']),
    ('lilial', ['Y en 2022, Europa prohibió el *lilial*{lilial}, un olor a flor muy usado{flor}.', 'Cientos de perfumes tuvieron que cambiar{cientos}.']),
    ('dinero', ['La razón número dos{dos}: el *dinero*{dinero}.', 'Si un ingrediente natural sube de precio, o escasea{escasea},', 'lo cambian por otro más barato{barato}.']),
    ('nariz', ['Pero ojo{ojo}: a veces no cambió el perfume{nocambio}...', 'cambió tu *nariz*{tunariz}, o tu recuerdo{recuerdo}. La memoria olfativa no es perfecta{perfecta}.', 'Y también hay pequeñas diferencias entre lotes{lotes}.']),
    ('vintage', ['Por eso, hay coleccionistas que buscan frascos *viejitos*{vintage},', 'de antes del cambio{antes}, y pagan muchísimo por ellos{pagan}.']),
    ('final', ['¿A ti te ha pasado con algún perfume{pasado}?']),
]
DICHO = {'2022': 'dos mil veintidós', 'lilial': 'lilial'}
ALINEAR = {'2022': '2022'}

SELLOS = [('gancho', 'igual', '¿QUÉ PASÓ?', (255, 214, 0), 1.0),
 ('reformular', 'reformulacion', 'REFORMULACIÓN', (255, 120, 60), 1.1),
 ('reglas', 'reglas', '¡REGLAS!', (122, 208, 255), 1.0),
 ('lilial', 'lilial', 'PROHIBIDO', (255, 120, 60), 1.1),
 ('dinero', 'barato', '$ → ¢', (255, 214, 0), 1.0),
 ('vintage', 'vintage', '¡VINTAGE!', (220, 150, 90), 1.0)]
DIVIDIDO = [('gancho', 'igual', None, 'ANTES', 'AHORA')]
GOLPES = [('gancho', 'loco', 0.5, 0.2), ('reformular', 'reformulacion', 0.6, 0.0), ('lilial', 'lilial', 0.6, 0.0)]

EF = [('gancho', 'favorito', 'pop'),
 ('gancho', 'igual', 'boing'),
 ('gancho', 'loco', 'pop'),
 ('reformular', 'reformulacion', 'golpe'),
 ('reformular', 'avisarte', 'boing'),
 ('reglas', 'reglas', 'golpe'),
 ('reglas', 'alergias', 'pop'),
 ('musgo', 'musgo', 'pop'),
 ('musgo', 'prohibieron', 'golpe'),
 ('lilial', 'lilial', 'golpe'),
 ('lilial', 'cientos', 'pop'),
 ('dinero', 'dinero', 'ding'),
 ('dinero', 'barato', 'boing'),
 ('nariz', 'tunariz', 'pop'),
 ('nariz', 'lotes', 'pop'),
 ('vintage', 'vintage', 'ding'),
 ('vintage', 'pagan', 'pop'),
 ('final', 'pasado', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
