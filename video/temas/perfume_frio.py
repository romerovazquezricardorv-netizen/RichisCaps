"""Tema: ¿Por qué el perfume se siente frío? (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 21

Datos (revisados):
- El perfume es sobre todo alcohol etílico: aproximadamente entre 70 y 90 % según la concentración; el resto son aceites aromáticos y algo de agua.
- Al evaporarse, el alcohol absorbe calor de la piel (calor de evaporación): por eso se siente frío, como el alcohol en gel o al salir de bañarse. El etanol se evapora más rápido que el agua, por eso enfría más.
- Las notas de salida son las más volátiles y se van en los primeros minutos, junto con el alcohol.
- Consejo: esperar unos minutos antes de juzgar un perfume en la piel o en la tira.
"""
from temas._comun_comic import *

ESCENA = "frio.js"
SALIDA = "perfume-21-por-que-se-siente-frio.mp4"

GUION = [
    ('gancho', ['Ponte perfume y fíjate: se siente *frío*{frio}.', 'Pero tu perfume no estaba en el refri{refri}... ¿entonces{entonces}?']),
    ('alcohol', ['La respuesta está en lo que más tiene tu perfume: *alcohol*{alcohol}.', 'Más o menos, entre setenta y noventa por ciento{porciento}.', 'El resto son aceites aromáticos{aceites}, y un poquito de agua{agua}.']),
    ('evapora', ['Y el alcohol tiene prisa: se *evapora* rapidísimo{evapora}.', 'Pero para evaporarse necesita energía{energia}... y se la roba a tu piel, en forma de *calor*{calor}.']),
    ('gel', ['Por eso el gel antibacterial también se siente frío{gel},', 'igual que cuando sales de bañarte mojado{banarte}.', 'Y como el alcohol se evapora más rápido que el agua{rapido}, enfría todavía más{mas}.']),
    ('notas', ['Ese primer golpe de olor, fuerte y fresquito{golpe},', 'son las *notas de salida*{salida}: se van junto con el alcohol{van}.', 'Luego vienen las de corazón{corazon}, y al final las de fondo, que duran horas{fondo}.']),
    ('consejo', ['Por eso, el error más común en las tiendas{error}: oler el perfume luego luego, y decidir{decidir}.', 'Espera unos *diez minutos*{diez}.', 'Lo que hueles después... es el perfume de verdad{verdad}.', 'Y huélelo en tu piel, no solo en la tirita de papel{piel}.']),
    ('final', ['¿Tú eras de los que lo huelen al instante{instante}?']),
]
DICHO = {}
ALINEAR = {}

SELLOS = [('gancho', 'frio', '¡BRRR!', (122, 208, 255), 1.0),
 ('alcohol', 'porciento', '70–90 %', (255, 214, 0), 1.1),
 ('evapora', 'calor', '¡TE ROBA CALOR!', (255, 120, 60), 1.0),
 ('notas', 'salida', 'NOTAS DE SALIDA', (150, 210, 60), 1.0),
 ('consejo', 'diez', '¡10 MINUTOS!', (255, 214, 0), 1.1)]
DIVIDIDO = [('gel', None, 'rapido', 'GEL', 'SALIR DE BAÑARTE')]
GOLPES = [('gancho', 'entonces', 0.5, 0.2), ('evapora', 'calor', 0.6, 0.0), ('consejo', 'diez', 0.5, 0.0)]

EF = [('gancho', 'frio', 'tin'),
 ('gancho', 'entonces', 'boing'),
 ('alcohol', 'alcohol', 'pop'),
 ('alcohol', 'porciento', 'golpe'),
 ('evapora', 'evapora', 'pop'),
 ('evapora', 'calor', 'golpe'),
 ('gel', 'gel', 'pop'),
 ('gel', 'banarte', 'pop'),
 ('notas', 'salida', 'ding'),
 ('notas', 'fondo', 'pop'),
 ('consejo', 'error', 'boing'),
 ('consejo', 'diez', 'golpe'),
 ('consejo', 'verdad', 'ding'),
 ('final', 'instante', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
