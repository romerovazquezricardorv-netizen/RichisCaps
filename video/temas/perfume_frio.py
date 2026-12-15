"""Tema: ¿Por qué el perfume se siente frío? (motion graphics, ~1:05–1:10) — tanda 6, video 21

Datos (revisados):
- El perfume es sobre todo alcohol etílico: aproximadamente entre 70 y 90 % según la concentración; el resto son aceites aromáticos y algo de agua.
- Al evaporarse, el alcohol absorbe calor de la piel (calor de evaporación): por eso se siente frío, como el alcohol en gel o al salir de bañarse. El etanol se evapora más rápido que el agua, por eso enfría más.
- Las notas de salida son las más volátiles y se van en los primeros minutos, junto con el alcohol.
- Consejo: esperar unos minutos antes de juzgar un perfume en la piel o en la tira.
"""
from temas._comun_mg import *

ESCENA = "frio.js"
SALIDA = "perfume-21-por-que-se-siente-frio.mp4"

GUION = [
    ('gancho', ['¿Por qué tu perfume se siente *frío* cuando te lo pones{frio}?', 'Te lo explico en tres datos{tres}... y quédate hasta el final{final}, porque el último es un *regalo*{regalo}: un truco que casi nadie usa{nadie}.']),
    ('dato1', ['Dato uno{uno}: casi todo tu perfume es *alcohol*{alcohol}.', 'Más o menos entre el setenta y el noventa por ciento{porciento}.', 'El resto son aceites aromáticos{aceites}, y un poquito de agua{agua}.']),
    ('dato2', ['Dato dos{dos}: el alcohol se *evapora* rapidísimo{evapora}.', 'Y para evaporarse, le roba *calor* a tu piel{calor}.', 'Es lo mismo que sientes con el gel antibacterial{gel}, o al salir de bañarte{banarte}.', 'Y como el alcohol se evapora más rápido que el agua{rapido}, enfría todavía más{mas}.']),
    ('dato3', ['Dato tres{tres2}: ese primer golpe de olor, fuerte y fresco{golpe},', 'son las *notas de salida*{salida}, que se van junto con el alcohol{van}, en los primeros minutos{minutos}.', 'Luego vienen las notas de corazón{corazon}, y al final las de fondo, que duran horas{fondo}.']),
    ('regalo', ['Y el regalo{regalo2}: no juzgues un perfume en cuanto te lo pones{juzgues}.', 'Espera unos *diez minutos*{diez}, a que se vaya el alcohol{vaya}:', 'ahí sí vas a oler cómo es de verdad{verdad}. Así deberías probarlo en la tienda{tienda}.']),
    ('final', ['¿Tú lo hueles luego luego{luego}? Guárdalo para tu próxima compra{guardalo}.']),
]
DICHO = {}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
