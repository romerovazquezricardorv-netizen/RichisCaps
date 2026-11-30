"""Tema: ¿Por qué huele la lluvia? (y el perfume que la embotella) (estilo cómic, ~1:09) — tanda 4, video 2 de 10

Datos (revisados):
- «Petricor»: término propuesto en 1964 por los científicos australianos Isabel Joy Bear y Richard Thomas (revista Nature).
- Gran parte del olor a tierra mojada es la geosmina, producida por bacterias del suelo (Streptomyces). La nariz humana la detecta en concentraciones de partes por billón (se citan umbrales de unas 5 a 100 partes por billón).
- Estudio del MIT (2015): las gotas al chocar con suelo poroso liberan diminutos aerosoles que llevan el olor por el aire.
- El olor «antes de la tormenta» suele ser ozono, que se forma con los rayos y que el viento arrastra.
- En Kannauj (India) se hace el «mitti attar»: se hornean discos de barro y se destilan; el vapor se recoge en aceite de sándalo.
"""
from temas._comun_comic import *

ESCENA = "lluvia.js"
SALIDA = "perfume-02-olor-a-lluvia.mp4"

GUION = [
    ('gancho', ['Ese olor tan rico cuando empieza a llover{llover}...', 'no es el agua{agua}. El agua casi no huele{nohuele}.']),
    ('nombre', ['Ese olor tiene nombre: *petricor*{petricor}.', 'Lo bautizaron dos científicos australianos, en 1964{australia}.', 'Viene del griego: *piedra*{piedra}, y el líquido que corría por las venas de los dioses{dioses}.']),
    ('bacterias', ['El responsable principal{responsable}: unas *bacterias* que viven en la tierra{tierra}.', 'Cuando el suelo está seco, producen una sustancia llamada *geosmina*{geosmina}.', 'La misma que le da al betabel ese sabor a tierra{betabel}.']),
    ('gotas', ['Y cuando cae la lluvia{cae}, cada gota que pega en el suelo{gota}', 'lanza al aire unas burbujitas diminutas{burbujas},', 'y esas burbujitas llevan el olor hasta tu nariz{nariz}.']),
    ('alberca', ['Y tu nariz es *súper* sensible a la geosmina{sensible}:', 'la puedes oler aunque haya poquísima{poco},', 'como una gotita en una *alberca olímpica*{alberca}.']),
    ('tormenta', ['¿Y el olor de *antes* de la tormenta{antes}?', 'Ese es otro: es *ozono*{ozono}, que se forma con los rayos{rayos},', 'y el viento te lo trae{viento}.']),
    ('perfume', ['Y aquí viene lo bonito{bonito}: en Kanauj, en la India{india},', 'hacen un perfume con olor a lluvia: el *mitti attar*{mitti}.', 'Hornean barro{barro}, y lo destilan sobre aceite de *sándalo*{sandalo}.']),
    ('final', ['Así que el olor a lluvia... sí se puede embotellar{embotellar}.', '¿Te pondrías un perfume que huela a lluvia{gustaria}?']),
]
DICHO = {'1964': 'mil novecientos sesenta y cuatro', 'Kanauj': 'kanáush', 'mitti': 'míti', 'attar': 'atár'}
ALINEAR = {'1964': '1964'}

SELLOS = [('nombre', 'petricor', '¡PETRICOR!', (255, 214, 0), 1.1),
 ('bacterias', 'geosmina', 'GEOSMINA', (150, 210, 60), 1.1),
 ('gotas', 'burbujas', '¡PLIC!', (122, 208, 255), 1.0),
 ('alberca', 'alberca', '¡UNA GOTITA!', (255, 214, 0), 1.0),
 ('tormenta', 'rayos', '¡OZONO!', (255, 214, 0), 1.0),
 ('perfume', 'mitti', 'MITTI ATTAR', (255, 150, 90), 1.0)]
DIVIDIDO = []
GOLPES = [('gancho', 'agua', 0.5, 0.2), ('bacterias', 'geosmina', 0.5, 0.0), ('tormenta', 'rayos', 0.9, 0.3), ('perfume', 'mitti', 0.5, 0.0)]

EF = [('gancho', 'llover', 'pop'),
 ('gancho', 'nohuele', 'boing'),
 ('nombre', 'petricor', 'golpe'),
 ('nombre', 'australia', 'pop'),
 ('bacterias', 'tierra', 'pop'),
 ('bacterias', 'geosmina', 'ding'),
 ('gotas', 'gota', 'tin'),
 ('gotas', 'burbujas', 'pop'),
 ('gotas', 'nariz', 'ding'),
 ('alberca', 'poco', 'pop'),
 ('alberca', 'alberca', 'boing'),
 ('tormenta', 'ozono', 'pop'),
 ('tormenta', 'rayos', 'boom'),
 ('perfume', 'india', 'pop'),
 ('perfume', 'barro', 'tin'),
 ('perfume', 'sandalo', 'ding'),
 ('final', 'embotellar', 'ding'),
 ('final', 'gustaria', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
