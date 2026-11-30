"""Tema: Las familias de los perfumes: ¿floral, ámbar, amaderado o fresco? (estilo cómic, ~1:09) — tanda 4, video 6 de 10

Datos (revisados):
- La «rueda de las fragancias» de Michael Edwards (1983) agrupa los perfumes en cuatro grandes familias: florales, ámbar (antes «orientales»; el nombre cambió en 2020), amaderados y frescos, con subfamilias.
- «Fougère» (helecho en francés) viene de Fougère Royale (Houbigant, 1882), uno de los primeros perfumes con cumarina sintética; los helechos casi no tienen olor: es un olor imaginado.
- «Chipre» viene de Chypre, de Coty (1917), cuyo nombre hace referencia a la isla de Chipre (bergamota, musgo de roble, ládano).
- Los florales son de las familias más vendidas.
"""
from temas._comun_comic import *

ESCENA = "familias.js"
SALIDA = "perfume-06-familias-olfativas.mp4"

GUION = [
    ('gancho', ['Si no sabes cómo describir qué perfume te gusta{describir},', 'este video es para ti{ti}.']),
    ('rueda', ['Los perfumes se ordenan en *familias*{familias}, como en un árbol genealógico{arbol}.', 'Hay una *rueda* muy famosa{rueda}, de los años ochenta{ochenta}, con cuatro grandes grupos{cuatro}:']),
    ('floral', ['*Florales*{floral}: rosa, jazmín, flores blancas{rosa}.', 'De las más vendidas del mundo{populares}.']),
    ('ambar', ['*Ámbar*, que antes se llamaban orientales{ambar}:', 'vainilla, especias, resinas{vainilla}. Cálidos y dulces{calidos}.', 'Aquí viven los *gourmand*, los que huelen a postre{gourmand}: caramelo, chocolate, café{caramelo}.']),
    ('madera', ['*Amaderados*{madera}: cedro, sándalo, vetiver{cedro}.', 'Secos y elegantes{secos}.', 'Muchos perfumes de hombre viven aquí{hombre}... pero cada vez más mujeres los usan{mujeres}.']),
    ('fresco', ['Y *frescos*{fresco}: cítricos, acuáticos, verdes{citricos}.', 'Los de recién bañado{banado}.']),
    ('curiosos', ['Y hay dos familias con nombre muy curioso{curioso}:', 'el *fougère*, que significa helecho{helecho}... aunque los helechos casi no huelen{nohuelen},', 'y el *chipre*{chipre}, por un perfume de 1917 que se llamó como la isla de Chipre{isla}.']),
    ('truco', ['El truco{truco}: fíjate de qué familia son tus perfumes favoritos{favoritos}.', 'Casi siempre se repite{repite}, y así ya sabes qué buscar{buscar}.']),
    ('final', ['¿Tú eres más floral, ámbar, amaderado o fresco{eres}?']),
]
DICHO = {'fougère': 'fushér', 'gourmand': 'gurmán', '1917': 'mil novecientos diecisiete'}
ALINEAR = {'1917': '1917'}

SELLOS = [('rueda', 'cuatro', '4 FAMILIAS', (255, 214, 0), 1.1),
 ('floral', 'floral', 'FLORAL', (255, 150, 200), 1.1),
 ('ambar', 'ambar', 'ÁMBAR', (255, 170, 60), 1.1),
 ('madera', 'madera', 'AMADERADO', (200, 140, 90), 1.1),
 ('fresco', 'fresco', 'FRESCO', (122, 208, 255), 1.1),
 ('curiosos', 'nohuelen', '¿HELECHO?', (150, 210, 60), 1.0)]
DIVIDIDO = [('curiosos', 'helecho', None, 'FOUGÈRE', 'CHIPRE')]
GOLPES = [('rueda', 'cuatro', 0.6, 0.2), ('curiosos', 'nohuelen', 0.5, 0.0), ('truco', 'repite', 0.5, 0.0)]

EF = [('gancho', 'describir', 'pop'),
 ('gancho', 'ti', 'ding'),
 ('rueda', 'familias', 'pop'),
 ('rueda', 'rueda', 'pop'),
 ('rueda', 'cuatro', 'golpe'),
 ('floral', 'floral', 'tin'),
 ('floral', 'rosa', 'pop'),
 ('ambar', 'ambar', 'tin'),
 ('ambar', 'vainilla', 'pop'),
 ('madera', 'madera', 'tin'),
 ('madera', 'cedro', 'pop'),
 ('fresco', 'fresco', 'tin'),
 ('fresco', 'citricos', 'pop'),
 ('curiosos', 'helecho', 'pop'),
 ('curiosos', 'nohuelen', 'boing'),
 ('curiosos', 'isla', 'ding'),
 ('truco', 'favoritos', 'pop'),
 ('truco', 'repite', 'ding'),
 ('final', 'eres', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
