"""Tema: ¿Qué es un flanker? (Intense, Elixir, Parfum…) (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 26

Datos (revisados):
- En la industria, un «flanker» es una versión derivada de un perfume exitoso (por ejemplo «Intense», «Sport», «Elixir», «Parfum»), que usa el mismo nombre base.
- El término viene del inglés flank (flanco, costado): versiones que acompañan al original a los lados.
- Para las marcas cuesta menos lanzar un flanker porque el público ya conoce y confía en el nombre.
- El nombre no garantiza cómo huele: algunos flankers son variaciones cercanas y otros son perfumes muy distintos.
"""
from temas._comun_comic import *

ESCENA = "flanker.js"
SALIDA = "perfume-26-que-es-un-flanker.mp4"

GUION = [
    ('gancho', ['Intense{intense}. Elixir{elixir}. Parfum{parfum}. Absolu{absolu}...', '¿Por qué tu perfume favorito tiene tantas versiones{versiones}?', 'Hay una razón, y no es casualidad{casualidad}.']),
    ('nombre', ['Se llaman *flankers*{flankers}: versiones nuevas de un perfume que ya fue un éxito{exito}.', 'La palabra viene del inglés: los que van *a los lados*{lados}, como escoltas del original{escoltas}.']),
    ('conviene', ['Y a las marcas les conviene muchísimo{conviene}: ya conoces el nombre{nombre}, ya confías en él{confias}...', 'así que venderte el nuevo les cuesta mucho *menos*{menos}.', 'Hasta lo ponen junto al original, para que te llame la atención{atencion}.']),
    ('huele', ['El problema{problema}: el nombre *no te dice* cómo huele{huele}.', 'Un Intense puede ser más dulce{dulce}, un Sport más fresco{sport},', 'y algunos... no se parecen en nada al original{nada}.', 'Por eso hay gente que odia el original... y ama su flanker{odia}.']),
    ('truco', ['Así que antes de comprar uno{antes}, pruébalo junto al original, uno en cada muñeca{muneca}.', 'Muchas veces, el que te gusta... es el que ya tenías{tenias}.', 'Y si quieres que dure más, busca la versión Parfum o Elixir{durar}... aunque también cuesta más{cuesta}.']),
    ('final', ['¿Tú eres del original, o de sus versiones{eres}?']),
]
DICHO = {'flankers': 'flánkers', 'flanker': 'flánker', 'Intense': 'inténs', 'Elixir': 'elíxir', 'Sport': 'espórt', 'Parfum': 'parfán', 'Absolu': 'absolú'}
ALINEAR = {}

SELLOS = [('nombre', 'flankers', '¡FLANKERS!', (255, 214, 0), 1.1),
 ('conviene', 'menos', '$ MENOS', (150, 210, 60), 1.0),
 ('huele', 'nada', '¿OTRO PERFUME?', (255, 120, 160), 1.0),
 ('truco', 'tenias', '¡EL ORIGINAL!', (255, 214, 0), 1.0)]
DIVIDIDO = [('huele', 'dulce', 'nada', 'INTENSE', 'SPORT'), ('truco', 'muneca', 'tenias', 'ORIGINAL', 'FLANKER')]
GOLPES = [('nombre', 'flankers', 0.6, 0.2), ('huele', 'nada', 0.6, 0.0)]

EF = [('gancho', 'intense', 'tin'),
 ('gancho', 'elixir', 'tin'),
 ('gancho', 'parfum', 'tin'),
 ('gancho', 'absolu', 'tin'),
 ('gancho', 'casualidad', 'boing'),
 ('nombre', 'flankers', 'golpe'),
 ('nombre', 'lados', 'pop'),
 ('conviene', 'nombre', 'pop'),
 ('conviene', 'confias', 'pop'),
 ('conviene', 'menos', 'ding'),
 ('huele', 'huele', 'pop'),
 ('huele', 'nada', 'golpe'),
 ('truco', 'muneca', 'pop'),
 ('truco', 'tenias', 'ding'),
 ('final', 'eres', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
