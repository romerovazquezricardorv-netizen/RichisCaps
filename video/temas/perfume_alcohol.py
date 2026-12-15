"""Tema: ¿Qué es el alcohol para perfume (el famoso perfumol)? (motion graphics, ~1:05–1:10) — tanda 6, video 24

Datos (revisados):
- Los perfumes usan alcohol etílico (etanol) de alta pureza, cercano a 95–96 %, con muy poco olor. Se desnaturaliza (se le agrega una sustancia amarga) para que no se pueda beber.
- «Perfumol» es como mucha gente le dice al alcohol para perfume que venden las tiendas de esencias; el nombre y la fórmula exacta varían según el vendedor.
- El alcohol disuelve los aceites aromáticos y, al evaporarse, ayuda a que el olor se difunda.
- El alcohol isopropílico tiene un olor fuerte y no se usa en perfumería. Los alcoholes con mucha agua (como algunos de farmacia) pueden enturbiar la mezcla, porque los aceites no se disuelven en agua.
- Un perfume recién mezclado suele dejarse reposar (macerar) días o semanas, en un lugar fresco y oscuro.
"""
from temas._comun_mg import *

ESCENA = "alcohol.js"
SALIDA = "perfume-24-alcohol-para-perfume.mp4"

GUION = [
    ('gancho', ['¿Qué es el famoso *perfumol*{perfumol}, el alcohol para hacer perfumes{alcohol}?', 'Te lo explico en tres datos{tres}, y quédate al final{final}: el *regalo* es el error que hace que tu perfume casero salga turbio{regalo}.']),
    ('dato1', ['Dato uno{uno}: no es cualquier alcohol de farmacia{farmacia}.', 'Es alcohol *etílico* muy puro{etilico}, casi sin olor{olor},', 'Ronda el noventa y seis por ciento{noventa}, y viene desnaturalizado, para que nadie se lo tome{tome}.']),
    ('dato2', ['Dato dos{dos}: es el *vehículo* del perfume{vehiculo}.', 'Disuelve los aceites aromáticos{disuelve}, y al evaporarse en tu piel{evaporarse},', 'los lanza al aire{aire}. Por eso tu perfume *proyecta*{proyecta}.', 'Y luego desaparece, para que solo quede el olor{desaparece}.']),
    ('dato3', ['Dato tres{tres2}: el alcohol *isopropílico*{isopropilico}, el de limpiar, no sirve{nosirve}:', 'huele muy fuerte, y le pega su olor a todo{fuerte}.', 'Por eso las tiendas de esencias venden su alcohol especial{especial}.']),
    ('regalo', ['Y el regalo{regalo2}: si tu perfume casero sale *turbio*{turbio}, casi siempre es por el *agua*{agua}.', 'Los aceites no se mezclan con agua{mezclan}.', 'Usa alcohol de buena graduación{graduacion}, y deja reposar la mezcla unos días{reposar}, en un lugar oscuro{oscuro}.']),
    ('final', ['¿Tú has hecho tu propio perfume{propio}? Cuéntame cómo te quedó{quedo}.']),
]
DICHO = {'perfumol': 'perfumól'}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
