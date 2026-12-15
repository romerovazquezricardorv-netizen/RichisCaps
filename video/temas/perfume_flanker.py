"""Tema: ¿Qué es un flanker? (Intense, Elixir, Parfum…) (motion graphics, ~1:05–1:10) — tanda 6, video 26

Datos (revisados):
- En la industria, un «flanker» es una versión derivada de un perfume exitoso (por ejemplo «Intense», «Sport», «Elixir», «Parfum»), que usa el mismo nombre base.
- El término viene del inglés flank (flanco, costado): versiones que acompañan al original a los lados.
- Para las marcas cuesta menos lanzar un flanker porque el público ya conoce y confía en el nombre.
- El nombre no garantiza cómo huele: algunos flankers son variaciones cercanas y otros son perfumes muy distintos.
"""
from temas._comun_mg import *

ESCENA = "flanker.js"
SALIDA = "perfume-26-que-es-un-flanker.mp4"

GUION = [
    ('gancho', ['¿Por qué tu perfume favorito tiene *diez versiones*{diez}: Intense, Elixir, Parfum{versiones}?', 'Te lo explico en tres datos{tres}, y al final, de *regalo*{regalo}, un truco para no gastar de más{gastar}.']),
    ('dato1', ['Dato uno{uno}: se llaman *flankers*{flankers}.', 'Son versiones nuevas de un perfume que ya fue un éxito{exito}.', 'La palabra viene del inglés: los que van *a los lados*{lados}.']),
    ('dato2', ['Dato dos{dos}: a las marcas les conviene muchísimo{conviene}:', 'ya conoces el nombre{nombre}, ya confías en él{confias}...', 'así que venderte el nuevo les cuesta mucho *menos*{menos}.', 'Y en la tienda lo ponen junto al original{tienda}, para que te llame la atención{atencion}.']),
    ('dato3', ['Dato tres{tres2}: el nombre *no te dice* cómo huele{huele}.', 'Un Intense puede ser más dulce{dulce}, un Sport más fresco{sport},', 'y algunos flankers... no se parecen en nada al original{nada}.']),
    ('regalo', ['Y el regalo{regalo2}: antes de comprar un flanker, *pruébalo* junto al original{junto},', 'uno en cada muñeca{muneca}.', 'Muchas veces, el que te gusta... es el que ya tenías{tenias}.', 'Y fíjate en la concentración: un Parfum o un Elixir suele durar más{durar}... pero también cuesta más{cuesta}.']),
    ('final', ['¿Tú prefieres el original, o sus versiones{prefieres}? Te leo en comentarios{comentarios}.']),
]
DICHO = {'flankers': 'flánkers', 'flanker': 'flánker', 'Intense': 'inténs', 'Elixir': 'elíxir', 'Sport': 'espórt', 'Parfum': 'parfán'}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
