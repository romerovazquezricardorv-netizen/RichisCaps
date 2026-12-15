"""Tema: ¿Puedes subir tu perfume al avión? (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 22

Datos (revisados):
- En la mayoría de los aeropuertos, en el equipaje de mano los líquidos van en envases de hasta 100 ml, todos en una bolsa transparente con cierre (de alrededor de un litro). Algunos aeropuertos con escáneres nuevos tienen reglas distintas; cambian según el país.
- Cuenta la capacidad que dice el envase, no lo que queda adentro.
- En la maleta documentada se permiten perfumes de uso personal en cantidades limitadas (normas de IATA para artículos de tocador).
- Lo que se compra en el duty free después del control se entrega en una bolsa sellada a prueba de manipulación y puede subirse.
- Los cambios de presión pueden hacer que el líquido se salga por el atomizador: conviene proteger la tapa y usar una bolsa con cierre.
"""
from temas._comun_comic import *

ESCENA = "avion.js"
SALIDA = "perfume-22-perfume-en-el-avion.mp4"

GUION = [
    ('gancho', ['Te pasó, o te va a pasar{pasar}: llegas al aeropuerto con tu perfume favorito{favorito}...', 'y te lo *quitan*{quitan}.', 'Para que no te pase, esto es lo que tienes que saber{saber}.']),
    ('mano', ['En la maleta de mano, en la mayoría de los aeropuertos{aeropuertos},', 'solo pasan frascos de hasta *cien mililitros*{cien},', 'todos juntos en una bolsita transparente{bolsa}.']),
    ('mitad', ['Y aquí cae mucha gente{cae}: tu frasco de *doscientos* ya va a la mitad{mitad}...', 'y aun así *no pasa*{nopasa}.', 'Cuenta lo que dice el frasco{dice}, no lo que le queda{queda}.']),
    ('documentada', ['En la maleta documentada sí puedes llevar frascos grandes{grandes}, si son para uso personal{personal}.', 'Y lo que compras en el *duty free*, después de la revisión{dutyfree},', 'te lo dan en una bolsa sellada{sellado}... y ese sí sube contigo{subir}.']),
    ('presion', ['Pero hay un enemigo que casi nadie espera{enemigo}: la *presión* del avión{presion}.', 'Puede hacer que el perfume se salga por el atomizador{salir}.', 'Ponle un pedacito de cinta a la tapa{cinta}, y mételo en una bolsa con cierre{cierre}.']),
    ('final', ['Las reglas cambian según el país{pais}, así que revisa las de tu aerolínea{aerolinea}.', 'Y si tu perfume es carísimo{carisimo}, mejor llévate un frasquito de viaje, por si acaso{viaje}.', '¿A ti ya te quitaron alguno{alguno}?']),
]
DICHO = {'duty': 'diuti', 'free': 'fri'}
ALINEAR = {}

SELLOS = [('gancho', 'quitan', '¡CONFISCADO!', (255, 120, 60), 1.1),
 ('mano', 'cien', 'MÁX. 100 ML', (255, 214, 0), 1.1),
 ('mitad', 'nopasa', '¡NO PASA!', (255, 120, 60), 1.0),
 ('documentada', 'sellado', 'BOLSA SELLADA', (150, 210, 60), 1.0),
 ('presion', 'presion', '¡PRESIÓN!', (122, 208, 255), 1.0)]
DIVIDIDO = [('documentada', None, 'dutyfree', 'MALETA DE MANO', 'DOCUMENTADA')]
GOLPES = [('gancho', 'quitan', 0.7, 0.2), ('mitad', 'nopasa', 0.6, 0.0), ('presion', 'presion', 0.5, 0.0)]

EF = [('gancho', 'favorito', 'pop'),
 ('gancho', 'quitan', 'golpe'),
 ('mano', 'cien', 'golpe'),
 ('mano', 'bolsa', 'pop'),
 ('mitad', 'cae', 'boing'),
 ('mitad', 'nopasa', 'golpe'),
 ('mitad', 'dice', 'pop'),
 ('documentada', 'grandes', 'pop'),
 ('documentada', 'dutyfree', 'ding'),
 ('documentada', 'subir', 'pop'),
 ('presion', 'enemigo', 'boing'),
 ('presion', 'presion', 'golpe'),
 ('presion', 'cinta', 'pop'),
 ('final', 'alguno', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
