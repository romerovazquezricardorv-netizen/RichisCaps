"""Tema: ¿Qué es el fijador de perfume? (motion graphics, ~1:05–1:10) — tanda 6, video 25

Datos (revisados):
- Un fijador es un material poco volátil que se evapora lento y ayuda a que los componentes más volátiles de un perfume no se vayan tan rápido.
- Históricamente se usaban materiales animales y resinas: ámbar gris, almizcle, benjuí, láudano. Hoy predominan los sintéticos: almizcles sintéticos, moléculas amaderadas y ambaradas, y solventes como el benzoato de bencilo.
- Los «fijadores» que venden las tiendas de esencias para perfumes caseros varían según el vendedor; ayudan, pero no cambian la naturaleza del perfume: un cítrico siempre durará menos que una base de vainilla o maderas.
- En la piel seca el perfume tiende a durar menos; una crema sin olor puede ayudar.
"""
from temas._comun_mg import *

ESCENA = "fijador.js"
SALIDA = "perfume-25-que-es-el-fijador.mp4"

GUION = [
    ('gancho', ['¿Qué es el *fijador* de perfume{fijador}, y de verdad hace que dure más{dure}?', 'Tres datos{tres}... y al final, de *regalo*{regalo}, el fijador gratis que ya tienes en tu casa{casa}.']),
    ('dato1', ['Dato uno{uno}: un fijador es un ingrediente que se evapora *muy lento*{lento},', 'y ayuda a que los demás olores no se vayan tan rápido{rapido}.', 'Sin fijador{sin}, las notas más ligeras se irían en minutos{minutos}. Es como el ancla del perfume{ancla}.']),
    ('dato2', ['Dato dos{dos}: antes, los fijadores salían de *animales* y resinas{resinas}:', 'ámbar gris{ambargris}, almizcle{almizcle}, benjuí{benjui}.', 'Hoy casi todos son de *laboratorio*{laboratorio}: almizcles sintéticos{sinteticos}, y moléculas amaderadas{amaderadas}, que además cuidan a los animales{animales}.']),
    ('dato3', ['Dato tres{tres2}: el fijador que venden en las tiendas de esencias{tiendas} ayuda... pero no hace *milagros*{milagros}.', 'Un perfume cítrico{citrico} nunca va a durar como uno de vainilla{vainilla}: así son sus moléculas{moleculas}.']),
    ('regalo', ['Y el regalo{regalo2}: tu *piel hidratada*{hidratada} es el mejor fijador gratis{gratis}.', 'Ponte una crema *sin olor* antes del perfume{sinolor}: la piel seca lo suelta más rápido{seca}.', 'Y no frotes las muñecas{frotes}: eso no lo fija, solo lo calienta{calienta}.']),
    ('final', ['¿Tú usas fijador{usas}? Cuéntamelo aquí abajo{abajo}.']),
]
DICHO = {'benjuí': 'benjuí'}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
