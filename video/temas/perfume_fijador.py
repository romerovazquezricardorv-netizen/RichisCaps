"""Tema: ¿Qué es el fijador de perfume? (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 25

Datos (revisados):
- Un fijador es un material poco volátil que se evapora lento y ayuda a que los componentes más volátiles de un perfume no se vayan tan rápido.
- Históricamente se usaban materiales animales y resinas: ámbar gris, almizcle, benjuí, láudano. Hoy predominan los sintéticos: almizcles sintéticos, moléculas amaderadas y ambaradas, y solventes como el benzoato de bencilo.
- Los «fijadores» que venden las tiendas de esencias para perfumes caseros varían según el vendedor; ayudan, pero no cambian la naturaleza del perfume: un cítrico siempre durará menos que una base de vainilla o maderas.
- En la piel seca el perfume tiende a durar menos; una crema sin olor puede ayudar.
"""
from temas._comun_comic import *

ESCENA = "fijador.js"
SALIDA = "perfume-25-que-es-el-fijador.mp4"

GUION = [
    ('gancho', ['En las tiendas de esencias siempre te ofrecen lo mismo{ofrecen}:', '¿le pongo *fijador*{fijador}?', 'Pero ¿qué es{quees}, y de verdad hace que dure más{dure}?']),
    ('que', ['Un fijador es un ingrediente que se evapora *muy lento*{lento},', 'y ayuda a que los demás olores no se vayan tan rápido{rapido}.', 'Sin él, las notas más ligeras se irían en minutos{minutos}. Es como el *ancla* del perfume{ancla}.']),
    ('historia', ['Antes, los fijadores salían de animales y resinas{resinas}:', 'ámbar gris{ambargris}, almizcle{almizcle}, benjuí{benjui}.', 'El ámbar gris salía de la ballena{ballena}, y el almizcle, de un venado{venado}.', 'Hoy casi todos son de *laboratorio*{laboratorio}, y además cuidan a los animales{animales}.']),
    ('milagros', ['Pero ojo, que no hace *milagros*{milagros}:', 'un perfume cítrico{citrico} nunca va a durar como uno de vainilla{vainilla}.', 'Así son sus moléculas{moleculas}: las ligeras se van rápido{ligeras}, y las pesadas se quedan{pesadas}.']),
    ('casa', ['Y hay un fijador que ya tienes en casa{casa}: tu *piel hidratada*{hidratada}.', 'Ponte una crema sin olor antes del perfume{crema}: la piel seca lo suelta más rápido{seca}.', 'Y no frotes las muñecas{frotes}: no lo fija, solo lo calienta{calienta}.', 'Mejor ponlo donde la ropa no lo talle todo el día{ropa}.']),
    ('final', ['¿Tú le pones fijador a tus perfumes{pones}?']),
]
DICHO = {'benjuí': 'benjuí'}
ALINEAR = {}

SELLOS = [('gancho', 'fijador', '¿FIJADOR?', (255, 214, 0), 1.1),
 ('que', 'ancla', '¡EL ANCLA!', (122, 208, 255), 1.0),
 ('historia', 'laboratorio', 'DE LABORATORIO', (150, 210, 60), 1.0),
 ('milagros', 'milagros', '¡NO HACE MILAGROS!', (255, 120, 60), 1.0),
 ('casa', 'hidratada', 'PIEL HIDRATADA', (255, 150, 200), 1.0)]
DIVIDIDO = [('milagros', 'citrico', 'moleculas', 'CÍTRICO', 'VAINILLA')]
GOLPES = [('gancho', 'fijador', 0.6, 0.2), ('milagros', 'milagros', 0.6, 0.0)]

EF = [('gancho', 'ofrecen', 'pop'),
 ('gancho', 'fijador', 'golpe'),
 ('que', 'lento', 'pop'),
 ('que', 'ancla', 'golpe'),
 ('historia', 'ambargris', 'tin'),
 ('historia', 'almizcle', 'tin'),
 ('historia', 'benjui', 'tin'),
 ('historia', 'laboratorio', 'ding'),
 ('milagros', 'milagros', 'golpe'),
 ('milagros', 'citrico', 'pop'),
 ('milagros', 'vainilla', 'pop'),
 ('casa', 'hidratada', 'ding'),
 ('casa', 'frotes', 'boing'),
 ('final', 'pones', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
