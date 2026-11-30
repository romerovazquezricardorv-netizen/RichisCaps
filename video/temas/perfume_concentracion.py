"""Tema: Colonia, Eau de Toilette, Eau de Parfum y Parfum: ¿qué cambia? (estilo cómic, ~1:09) — tanda 4, video 5 de 10

Datos (revisados):
- La diferencia es la concentración de aceites aromáticos en la mezcla de alcohol y agua. Rangos típicos aproximados: Eau de Cologne 2–5 %, Eau de Toilette 5–15 %, Eau de Parfum 15–20 %, Parfum/Extrait 20–30 % (algunos más).
- No hay una norma legal única: cada marca define sus porcentajes, y los rangos que se publican varían entre fuentes.
- Más concentración no siempre significa más proyección: a menudo las marcas cambian la fórmula entre versiones, y los extractos suelen quedarse más cerca de la piel aunque duren más.
"""
from temas._comun_comic import *

ESCENA = "concentracion.js"
SALIDA = "perfume-05-edt-edp-parfum.mp4"

GUION = [
    ('gancho', ['¿Por qué el mismo perfume viene en *varias versiones*{varias}...', 'y una cuesta casi el doble{doble}?']),
    ('secreto', ['Todo es por la *concentración*{concentracion}:', 'cuánto aceite aromático trae{aceite}, y cuánto es alcohol{alcohol}.']),
    ('colonia', ['La *colonia*{colonia}: más o menos, del dos al cinco por ciento{dos}.', 'Fresca, pero dura poquito{poquito}.']),
    ('edt', ['El *Eau de Toilette*{edt}: más o menos, del cinco al quince por ciento{cinco}.', 'Ligero, perfecto para el día{dia}.']),
    ('edp', ['El *Eau de Parfum*{edp}: del quince al veinte, más o menos{quince}.', 'Dura más, y se siente más rico{rico}.']),
    ('parfum', ['Y el *Parfum*, o extracto{extracto}: del veinte al treinta, o hasta más{veinte}.', 'El más concentrado... y el más caro{caro}.']),
    ('dura', ['¿Y cuánto dura cada uno{cuanto}? Depende de tu piel y del perfume{depende},', 'pero en general: la colonia, un par de horas{horas};', 'el extracto, puede acompañarte todo el día{todo}.']),
    ('ojo', ['Pero ojo{ojo}: estos números *no son una ley*{ley}. Cada marca pone los suyos{marca}.', 'Y más concentrado no siempre es más fuerte{fuerte}:', 'muchas veces la fórmula cambia{formula}, y el extracto se queda más *pegadito* a la piel{pegadito}.']),
    ('final', ['Un truco: si tu perfume te dura poco, busca su versión *Eau de Parfum*{truco}...', 'pero huélela antes, porque a veces huele distinto{distinto}.', 'Y lee la etiqueta antes de comprar{etiqueta}. ¿Tú cuál prefieres{prefieres}?']),
]
DICHO = {'Eau': 'o', 'Toilette': 'tualét', 'Parfum': 'parfán'}
ALINEAR = {}

SELLOS = [('secreto', 'concentracion', 'CONCENTRACIÓN', (255, 214, 0), 1.1),
 ('colonia', 'dos', '2–5 %', (122, 208, 255), 1.1),
 ('edt', 'cinco', '5–15 %', (150, 210, 60), 1.1),
 ('edp', 'quince', '15–20 %', (255, 150, 200), 1.1),
 ('parfum', 'veinte', '20–30 %', (255, 214, 0), 1.1),
 ('ojo', 'ley', '¡NO ES LEY!', (255, 120, 60), 1.0)]
DIVIDIDO = [('ojo', 'fuerte', 'pegadito', 'EDP', 'EXTRACTO')]
GOLPES = [('gancho', 'doble', 0.6, 0.2), ('parfum', 'caro', 0.6, 0.0), ('ojo', 'ley', 0.6, 0.0)]

EF = [('gancho', 'varias', 'pop'),
 ('gancho', 'doble', 'boing'),
 ('secreto', 'concentracion', 'golpe'),
 ('secreto', 'aceite', 'pop'),
 ('secreto', 'alcohol', 'pop'),
 ('colonia', 'colonia', 'tin'),
 ('colonia', 'poquito', 'boing'),
 ('edt', 'edt', 'tin'),
 ('edt', 'dia', 'pop'),
 ('edp', 'edp', 'tin'),
 ('edp', 'rico', 'ding'),
 ('parfum', 'extracto', 'tin'),
 ('parfum', 'caro', 'golpe'),
 ('dura', 'horas', 'pop'),
 ('dura', 'todo', 'ding'),
 ('ojo', 'ley', 'golpe'),
 ('ojo', 'formula', 'pop'),
 ('ojo', 'pegadito', 'ding'),
 ('final', 'etiqueta', 'pop'),
 ('final', 'prefieres', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
