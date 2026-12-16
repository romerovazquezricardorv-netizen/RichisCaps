"""Tema: Poison: el perfume que prohibieron en restaurantes — tanda 7, video 31

Datos (revisados):
- Poison, de Dior, se lanzó en 1985; lo creó el perfumista Édouard Fléchier. Su frasco morado tiene forma de manzana.
- Notas reconocidas: nardo, ciruela, frutos rojos, cilantro/especias, incienso, ámbar. Fue famoso por su estela muy potente.
- Se cuenta que algunos restaurantes de Nueva York pusieron letreros de «No fumar, no Poison». Es una anécdota muy repetida en la prensa, no una prohibición oficial.
- Tiene una familia de versiones: Tendre Poison (1994), Hypnotic Poison (1998), Pure Poison (2004), entre otras.
"""
from temas._comun_comic import *

ESCENA = "poison.js"
SALIDA = "perfume-31-poison.mp4"

GUION = [
    ('gancho', ['En 1985 salió un perfume que dicen que no te dejaban usar en algunos *restaurantes*{restaurantes}.', 'Se llamaba *Poison*{poison}. Veneno{veneno}.']),
    ('manzana', ['Lo lanzó Dior{dior}, en un frasco morado con forma de *manzana*{manzana}...', 'como la manzana envenenada de un cuento{cuento}.', 'Ponerle *veneno* a un perfume era un riesgo enorme{riesgo}... y justo eso llamó la atención{atencion}.']),
    ('fuerte', ['¿El problema{problema}? Era *demasiado* fuerte{fuerte}:', 'nardo, ciruela, especias e incienso{notas}.', 'De esos que hoy llamarían *bestia*{bestia}: con dos atomizaciones sobraba{dos}.', 'Lo olías antes de ver a la persona{antes}... y seguía ahí cuando ya se había ido{ido}.']),
    ('letrero', ['Cuentan que en Nueva York, algunos restaurantes pusieron letreros{letreros}:', '*no fumar*{fumar}... y *no Poison*{nopoison}.']),
    ('exito', ['¿Y qué pasó{paso}? Se volvió un *éxito* mundial{exito}.', 'En los ochenta la gente no quería oler discreta{discreta}: quería que se notara{notara}.', 'Hoy tiene toda una familia: Tendre, Hypnotic, Pure Poison{familia}.']),
    ('final', ['Querían que no pasara desapercibido{desapercibido}... y lo logró demasiado bien{bien}.', '¿Tú te atreverías a usar un perfume prohibido{atreverias}?']),
]
DICHO = {'Poison': 'puasón', 'Dior': 'dior', 'Tendre': 'tandr', 'Hypnotic': 'jipnótic', 'Pure': 'piur', '1985': 'mil novecientos ochenta y cinco'}
ALINEAR = {'1985': '1985'}

SELLOS = []
DIVIDIDO = []
GOLPES = []


def efectos(segs):
    return []
