"""Tema: ¿Qué es el alcohol para perfume (el famoso perfumol)? (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 24

Datos (revisados):
- Los perfumes usan alcohol etílico (etanol) de alta pureza, cercano a 95–96 %, con muy poco olor. Se desnaturaliza (se le agrega una sustancia amarga) para que no se pueda beber.
- «Perfumol» es como mucha gente le dice al alcohol para perfume que venden las tiendas de esencias; el nombre y la fórmula exacta varían según el vendedor.
- El alcohol disuelve los aceites aromáticos y, al evaporarse, ayuda a que el olor se difunda.
- El alcohol isopropílico tiene un olor fuerte y no se usa en perfumería. Los alcoholes con mucha agua (como algunos de farmacia) pueden enturbiar la mezcla, porque los aceites no se disuelven en agua.
- Un perfume recién mezclado suele dejarse reposar (macerar) días o semanas, en un lugar fresco y oscuro.
"""
from temas._comun_comic import *

ESCENA = "alcohol.js"
SALIDA = "perfume-24-alcohol-para-perfume.mp4"

GUION = [
    ('gancho', ['Si alguna vez quisiste hacer tu propio perfume{propio}, seguro te dijeron: necesitas *perfumol*{perfumol}.', 'Pero ¿qué es en realidad{realidad}? ¿Y por qué tu mezcla a veces sale turbia{turbia}?']),
    ('que', ['El perfumol, o alcohol para perfume{alcohol}, es alcohol *etílico* muy puro{etilico}:', 'ronda el noventa y seis por ciento{noventa}, casi no huele{olor},', 'y viene desnaturalizado, para que nadie se lo tome{tome}.']),
    ('vehiculo', ['Su trabajo es ser el *vehículo* del perfume{vehiculo}:', 'disuelve los aceites aromáticos{disuelve}, y al evaporarse en tu piel, los lanza al aire{aire}.', 'Por eso tu perfume *proyecta*{proyecta}... y luego el alcohol desaparece{desaparece}.']),
    ('isopropilico', ['¿Y si usas el alcohol de limpiar, el *isopropílico*{isopropilico}? Mala idea{mala}:', 'huele fuerte, y le pega su olor a todo{fuerte}.', 'Y el de farmacia muchas veces trae agua y otras cosas{farmacia}.']),
    ('turbio', ['Y aquí está lo de la mezcla turbia{turbio}: casi siempre es por el *agua*{agua}.', 'Los aceites no se mezclan con agua{mezclan}.', 'Usa alcohol de buena graduación{graduacion}, y deja reposar tu mezcla unos días, en un lugar oscuro{reposar}.', 'Y tápala bien, que el alcohol se escapa{tapala}.']),
    ('final', ['¿Tú ya hiciste tu propio perfume{hiciste}? Cuéntame cómo te quedó{quedo}.']),
]
DICHO = {'perfumol': 'perfumól'}
ALINEAR = {}

SELLOS = [('gancho', 'perfumol', '¿PERFUMOL?', (255, 214, 0), 1.1),
 ('que', 'noventa', '~96 %', (122, 208, 255), 1.1),
 ('vehiculo', 'proyecta', '¡PROYECTA!', (255, 150, 200), 1.0),
 ('isopropilico', 'mala', '¡MALA IDEA!', (255, 120, 60), 1.0),
 ('turbio', 'agua', '¡EL AGUA!', (122, 208, 255), 1.0)]
DIVIDIDO = [('turbio', 'mezclan', 'graduacion', 'CON AGUA', 'SIN AGUA')]
GOLPES = [('gancho', 'perfumol', 0.6, 0.2), ('isopropilico', 'mala', 0.6, 0.0), ('turbio', 'agua', 0.5, 0.0)]

EF = [('gancho', 'propio', 'pop'),
 ('gancho', 'perfumol', 'golpe'),
 ('gancho', 'turbia', 'boing'),
 ('que', 'etilico', 'pop'),
 ('que', 'noventa', 'ding'),
 ('vehiculo', 'disuelve', 'pop'),
 ('vehiculo', 'aire', 'pop'),
 ('vehiculo', 'proyecta', 'ding'),
 ('isopropilico', 'isopropilico', 'pop'),
 ('isopropilico', 'mala', 'golpe'),
 ('turbio', 'agua', 'golpe'),
 ('turbio', 'mezclan', 'boing'),
 ('turbio', 'reposar', 'ding'),
 ('final', 'hiciste', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
