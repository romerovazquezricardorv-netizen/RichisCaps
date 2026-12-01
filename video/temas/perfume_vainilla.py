"""Tema: La vainilla: la orquídea mexicana y el niño que la cambió todo (estilo cómic, ~1:09) — tanda 5, video 7 de 10

Datos (revisados):
- La vainilla es el fruto de una orquídea (Vanilla planifolia) originaria de México y Centroamérica. Los totonacas de la región de Papantla (Veracruz) la cultivaban; los mexicas la usaban para dar sabor al chocolate.
- Fuera de México, la planta florecía pero casi no daba fruto: se creía que solo la polinizaban ciertas abejas (meliponas) de la región; hoy se sabe que su polinización natural es rara en general.
- En 1841, en la isla de Reunión (Océano Índico), Edmond Albius, un niño esclavizado de 12 años, inventó un método para polinizarla a mano con una varita y el pulgar. Se sigue usando hoy. Murió en la pobreza; su aporte se reconoció mucho después.
- Cada flor abre solo unas horas, por lo que la polinización a mano es urgente y laboriosa. Hoy Madagascar es el mayor productor.
- En 1874, los químicos alemanes Ferdinand Tiemann y Wilhelm Haarmann sintetizaron la vainillina. Hoy la gran mayoría del sabor y aroma a vainilla del mundo es sintético.
- Es de las especias más caras, después del azafrán.
"""
from temas._comun_comic import *

ESCENA = "vainilla.js"
SALIDA = "perfume-17-vainilla.mp4"

GUION = [
    ('gancho', ['El olor favorito del mundo{favorito}... nació en *México*{mexico}.']),
    ('orquidea', ['La vainilla es el fruto de una *orquídea*{orquidea}.', 'Los totonacas de Papantla, en Veracruz, ya la cultivaban{totonacas},', 'y los mexicas la ponían en su *chocolate*{chocolate}.']),
    ('problema', ['Cuando los europeos se la llevaron a otros países{europeos}, pasó algo raro{raro}:', 'la planta daba flores... pero *no* daba vainas{vainas}.', 'Se creía que solo unas abejitas de México sabían polinizarla{abejas}.']),
    ('edmond', ['Y en 1841, en una isla del Océano Índico{isla},', 'un niño de doce años, *Edmond Albius*{edmond}, que vivía en la esclavitud{esclavitud},', 'descubrió cómo polinizarla *a mano*{mano}, con una varita y el dedo{varita}.']),
    ('hoy', ['Su método se usa *hasta hoy*{hoyuso}, flor por flor{flor}.', 'Y cada flor se abre solo unas horas{horas}... así que hay que correr{correr}.', 'Lo triste: Edmond murió pobre{pobre}, y tardaron muchos años en reconocerlo{reconocer}.']),
    ('vainillina', ['Por eso, en 1874, unos químicos alemanes crearon la *vainillina* en laboratorio{laboratorio}.', 'Hoy, casi toda la vainilla que hueles o comes{comes}... es de laboratorio{sintetica}.']),
    ('perfume', ['Y en los perfumes, la vainilla está en todos lados{todos}.']),
    ('final', ['Así que cada vez que hueles vainilla{hueles}, acuérdate de México... y de Edmond{edmond2}.', '¿Sabías esta historia{sabias}?']),
]
DICHO = {'1841': 'mil ochocientos cuarenta y uno', '1874': 'mil ochocientos setenta y cuatro', 'Edmond': 'edmónd', 'Albius': 'álbius'}
ALINEAR = {'1841': '1841', '1874': '1874'}

SELLOS = [('gancho', 'mexico', '¡HECHO EN MÉXICO!', (150, 210, 60), 1.1),
 ('problema', 'vainas', '¡SIN VAINAS!', (255, 120, 60), 1.0),
 ('edmond', 'mano', '¡A MANO!', (255, 214, 0), 1.1),
 ('hoy', 'horas', '¡SOLO HORAS!', (255, 150, 200), 1.0),
 ('vainillina', 'laboratorio', 'VAINILLINA', (122, 208, 255), 1.0)]
DIVIDIDO = [('vainillina', 'comes', None, 'NATURAL', 'LABORATORIO')]
GOLPES = [('gancho', 'mexico', 0.7, 0.2), ('edmond', 'mano', 0.6, 0.0)]

EF = [('gancho', 'favorito', 'pop'),
 ('gancho', 'mexico', 'golpe'),
 ('orquidea', 'orquidea', 'pop'),
 ('orquidea', 'totonacas', 'ding'),
 ('orquidea', 'chocolate', 'pop'),
 ('problema', 'raro', 'boing'),
 ('problema', 'vainas', 'golpe'),
 ('problema', 'abejas', 'pop'),
 ('edmond', 'isla', 'pop'),
 ('edmond', 'edmond', 'ding'),
 ('edmond', 'mano', 'golpe'),
 ('hoy', 'flor', 'tin'),
 ('hoy', 'horas', 'boing'),
 ('hoy', 'pobre', 'pop'),
 ('vainillina', 'laboratorio', 'pop'),
 ('vainillina', 'sintetica', 'ding'),
 ('perfume', 'todos', 'pop'),
 ('final', 'edmond2', 'ding'),
 ('final', 'sabias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
