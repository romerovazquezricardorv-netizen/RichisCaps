"""Tema: Los perfumes con los olores más difíciles del mundo — tanda 7, video 33

Datos (revisados):
- Sécrétions Magnifiques (État Libre d'Orange, 2006; perfumista Antoine Lie) busca evocar fluidos del cuerpo: sudor, sangre (nota metálica), leche, con notas yodadas/marinas. Es famoso por dividir opiniones: muchos lo consideran de los más difíciles de oler.
- Odeur 53 (Comme des Garçons, 1998) se presentó como un «antiperfume»; la marca lo describe con notas como oxígeno, metal, hule quemado, esmalte de uñas y ropa secada al viento.
- El jazmín natural contiene indol, una molécula que, sola y concentrada, huele fecal; en dosis bajas da un efecto floral, «vivo» y sensual. Algo parecido pasa con la civeta y otras notas animales muy diluidas.
- Gusto personal: estos perfumes tienen seguidores fieles.
"""
from temas._comun_comic import *

ESCENA = "peores.js"
SALIDA = "perfume-33-peores-olores.mp4"

GUION = [
    ('gancho', ['¿Te pondrías un perfume que huele a *sudor*{sudor}... y a *sangre*{sangre}?', 'Existe{existe}.']),
    ('secreciones', ['Se llama Sécrétions Magnifiques{secretions}, de una marca francesa nicho{nicho}, de 2006{anio}.', 'Su idea era oler a fluidos del cuerpo{fluidos}: sudor, sangre, leche{leche},', 'con una nota *metálica*, como de yodo{yodo}.']),
    ('divide', ['Mucha gente lo considera de los perfumes más difíciles de oler del mundo{dificiles}...', 'y otros lo *aman*{aman}.']),
    ('odeur', ['Otro: *Odeur 53*{odeur}, de Comme des Garçons, de 1998{anio2}.', 'Lo presentaron como un *antiperfume*{antiperfume}:', 'huele a hule quemado{hule}, a esmalte de uñas{esmalte}, a metal{metal}... y a ropa secada al viento{ropa}.']),
    ('indol', ['Pero aquí viene lo sorprendente{sorprendente}: los perfumes "normales" también usan olores feos{feos}.', 'El jazmín tiene *indol*{indol}, una molécula que, sola y concentrada, huele a... popó{popo}.', 'En poquita cantidad, hace que el jazmín se sienta vivo y sensual{vivo}.']),
    ('secreto', ['O sea{osea}: el secreto de muchos perfumes ricos{ricos}...', 'es una *pizca* de algo feo{pizca}.']),
    ('final', ['¿Cuál te atreverías a oler{cual}: el de sangre{sangre2}, o el de hule quemado{quemado}?']),
]
DICHO = {'Sécrétions': 'secresión', 'Magnifiques': 'mañific', 'Odeur': 'odér', 'Comme': 'com', 'des': 'de', 'Garçons': 'garsón', '2006': 'dos mil seis', '1998': 'mil novecientos noventa y ocho', '53': 'cincuenta y tres'}
ALINEAR = {'2006': '2006', '1998': '1998', '53': '53'}

SELLOS = []
DIVIDIDO = []
GOLPES = []


def efectos(segs):
    return []
