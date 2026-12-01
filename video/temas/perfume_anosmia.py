"""Tema: ¿Qué pasa cuando pierdes el olfato? (estilo cómic, ~1:09) — tanda 5, video 3 de 10

Datos (revisados):
- Anosmia: pérdida del olfato. Parosmia: los olores se perciben distorsionados (por ejemplo, el café puede oler a basura). Ambas se volvieron muy conocidas por el COVID-19, aunque tienen muchas otras causas (virus, golpes en la cabeza, sinusitis, edad).
- Gran parte de lo que llamamos «sabor» es en realidad olfato (olfato retronasal): con la nariz tapada, se distinguen los sabores básicos (dulce, salado...) pero cuesta identificar el sabor de un alimento.
- Sin olfato no se detectan riesgos como una fuga de gas, humo o comida echada a perder; también se ha relacionado con menor calidad de vida.
- «Entrenamiento olfativo» (Hummel y otros, 2009): oler cuatro aromas (rosa, limón, clavo y eucalipto) dos veces al día durante meses ayudó a mejorar el olfato en parte de los pacientes.
- La pérdida del olfato se estudia como posible señal temprana de algunas enfermedades, como el Parkinson. Ante cualquier pérdida del olfato hay que consultar a un médico.
"""
from temas._comun_comic import *

ESCENA = "anosmia.js"
SALIDA = "perfume-13-perder-el-olfato.mp4"

GUION = [
    ('gancho', ['Imagina despertar un día... y no oler *nada*{nada}.', 'Ni tu perfume{perfume}, ni tu café{cafe}.']),
    ('nombre', ['Se llama *anosmia*{anosmia}.', 'Y millones la conocieron con el COVID{covid}, aunque puede pasar por muchas otras causas{causas}.']),
    ('parosmia', ['Y hay algo todavía más raro{raro}: la *parosmia*{parosmia}.', 'Los olores regresan... pero *mal*{mal}.', 'Hay gente a la que el café le empezó a oler a *basura*{basura}.']),
    ('sabor', ['Y aquí viene lo sorprendente{sorprendente}: sin olfato, la comida casi no sabe{sabe}.', 'Porque gran parte del *sabor* es olor{olor}.', 'Haz la prueba: tápate la nariz y come un dulce{dulce}. Sabes que es dulce{dulce2}... pero no de qué es{deque}.']),
    ('peligro', ['Y también es peligroso{peligroso}: no hueles una fuga de *gas*{gas},', 'el humo{humo2}, o la comida echada a perder{perder}.']),
    ('entrenar', ['La buena noticia{buena}: el olfato se puede *entrenar*{entrenar}.', 'Se huelen cuatro aromas: rosa, limón, clavo y eucalipto{cuatro},', 'dos veces al día, durante meses{meses}. A muchas personas les ayuda{ayuda}.']),
    ('medico', ['Y ojo{ojo}: si pierdes el olfato de repente{repente}, ve al *médico*{medico}.', 'A veces es una señal de algo que hay que revisar{revisar}.']),
    ('final', ['Así que la próxima vez que huelas tu perfume{proxima}... disfrútalo{disfrutalo}.', '¿Tú perdiste el olfato alguna vez{vez}?']),
]
DICHO = {'COVID': 'cóvid'}
ALINEAR = {}

SELLOS = [('nombre', 'anosmia', 'ANOSMIA', (200, 210, 225), 1.1),
 ('parosmia', 'basura', '¡A BASURA!', (150, 210, 60), 1.0),
 ('sabor', 'olor', 'SABOR = OLOR', (255, 214, 0), 1.0),
 ('peligro', 'gas', '¡GAS!', (255, 120, 60), 1.0),
 ('entrenar', 'entrenar', '¡A ENTRENAR!', (150, 210, 60), 1.0),
 ('medico', 'medico', 'VE AL MÉDICO', (122, 208, 255), 1.0)]
DIVIDIDO = [('parosmia', 'mal', None, 'ANTES', 'CON PAROSMIA')]
GOLPES = [('gancho', 'nada', 0.6, 0.2), ('parosmia', 'basura', 0.6, 0.0), ('peligro', 'gas', 0.6, 0.0)]

EF = [('gancho', 'nada', 'boing'),
 ('gancho', 'perfume', 'tin'),
 ('gancho', 'cafe', 'tin'),
 ('nombre', 'anosmia', 'golpe'),
 ('nombre', 'covid', 'pop'),
 ('parosmia', 'parosmia', 'pop'),
 ('parosmia', 'basura', 'boing'),
 ('sabor', 'sabe', 'pop'),
 ('sabor', 'olor', 'ding'),
 ('sabor', 'dulce', 'pop'),
 ('sabor', 'deque', 'boing'),
 ('peligro', 'gas', 'golpe'),
 ('peligro', 'perder', 'pop'),
 ('entrenar', 'entrenar', 'ding'),
 ('entrenar', 'cuatro', 'tin'),
 ('entrenar', 'ayuda', 'ding'),
 ('medico', 'medico', 'pop'),
 ('final', 'disfrutalo', 'ding'),
 ('final', 'vez', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
