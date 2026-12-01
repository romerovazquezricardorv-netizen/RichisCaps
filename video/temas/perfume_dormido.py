"""Tema: ¿Por qué el olor a humo no te despierta? (estilo cómic, ~1:09) — tanda 5, video 2 de 10

Datos (revisados):
- Carskadon y Herz (2004, revista Sleep): en sueño profundo, olores fuertes (menta y piridina, que huele muy desagradable) casi nunca despertaron a los participantes, mientras que un tono de sonido sí. En la fase más ligera del sueño a veces sí despertaban.
- Por eso son importantes las alarmas de humo: se basan en el sonido.
- Schredl y otros (2009): con olor a rosa durante el sueño REM, los sueños se reportaron con un tono más positivo; con olor a huevo podrido, más negativo.
- Rasch y otros (2007, Science): un olor a rosa presentado durante el sueño profundo, que también estuvo presente al aprender, mejoró el recuerdo de lo aprendido.
"""
from temas._comun_comic import *

ESCENA = "dormido.js"
SALIDA = "perfume-12-olor-dormido.mp4"

GUION = [
    ('gancho', ['Si estás dormido y huele a humo{humo}...', 'lo más probable es que *no despiertes*{despiertes}.']),
    ('estudio', ['En 2004, unas investigadoras pusieron a dormir a varias personas{dormir},', 'y les acercaron olores muy fuertes mientras dormían{fuertes}:', 'menta{menta}, y uno que huele horrible, como a pescado podrido{podrido}.']),
    ('resultado', ['¿El resultado{resultado}? En sueño profundo, casi *nadie* se despertó{nadie}.', 'Pero con un *sonido*{sonido}... brincaban de la cama{brincaban}.']),
    ('nariz', ['Al parecer, mientras duermes, tu nariz casi no le avisa a tu cerebro{avisa}:', 'es como si el olfato se pusiera en *modo silencio*{silencio}.']),
    ('alarma', ['Por eso las alarmas de humo *suenan*{suenan}, en lugar de oler{oler}.', 'Si no tienes una en casa{casa}... este es tu recordatorio{recordatorio}.', 'Y revísale la pila{pila}.']),
    ('suenos', ['Pero ojo{ojo}: aunque no te despierte{aunque}, el olor sí se puede colar en tus *sueños*{suenos}.', 'En otro estudio, con olor a *rosa* la gente tuvo sueños más bonitos{rosa},', 'y con olor a *huevo podrido*... sueños más feos{huevo}.']),
    ('memoria', ['Y hay más{mas}: en un experimento, aprendieron algo con olor a rosa{aprendieron},', 'y si olían esa rosa mientras dormían{olian}, al día siguiente lo recordaban *mejor*{mejor}.']),
    ('final', ['Así que tu nariz duerme... pero no del todo{todo}.', '¿Tú duermes con algún olor en la almohada{almohada}?']),
]
DICHO = {'2004': 'dos mil cuatro'}
ALINEAR = {'2004': '2004'}

SELLOS = [('gancho', 'despiertes', '¡ZZZ!', (122, 208, 255), 1.0),
 ('resultado', 'nadie', '¡NADIE!', (255, 214, 0), 1.1),
 ('resultado', 'brincaban', '¡RIIING!', (255, 120, 60), 1.1),
 ('nariz', 'silencio', 'MODO SILENCIO', (200, 210, 225), 1.0),
 ('suenos', 'rosa', '♥ SUEÑO BONITO', (255, 150, 200), 1.0),
 ('memoria', 'mejor', '¡MEJOR MEMORIA!', (150, 210, 60), 1.0)]
DIVIDIDO = [('suenos', 'rosa', None, 'ROSA', 'HUEVO PODRIDO')]
GOLPES = [('gancho', 'despiertes', 0.5, 0.2), ('resultado', 'brincaban', 0.8, 0.25), ('alarma', 'suenan', 0.6, 0.0)]

EF = [('gancho', 'humo', 'pop'),
 ('gancho', 'despiertes', 'boing'),
 ('estudio', 'dormir', 'pop'),
 ('estudio', 'menta', 'tin'),
 ('estudio', 'podrido', 'tin'),
 ('resultado', 'nadie', 'golpe'),
 ('resultado', 'sonido', 'ding'),
 ('resultado', 'brincaban', 'boing'),
 ('nariz', 'silencio', 'pop'),
 ('alarma', 'suenan', 'ding'),
 ('alarma', 'recordatorio', 'pop'),
 ('suenos', 'suenos', 'pop'),
 ('suenos', 'rosa', 'ding'),
 ('suenos', 'huevo', 'boing'),
 ('memoria', 'aprendieron', 'pop'),
 ('memoria', 'mejor', 'ding'),
 ('final', 'todo', 'pop'),
 ('final', 'almohada', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
