"""Tema: El perfume más caro del mundo (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 30

Datos (revisados):
- Shumukh, de la firma Spirit of Dubai, se presentó en Dubái en 2019 y obtuvo el récord Guinness como el perfume más caro, valuado en más de un millón de dólares (unos 4.75 millones de dirhams).
- El frasco mide cerca de 1.97 m y está decorado con más de 3,500 diamantes, perlas, oro y plata.
- Contiene alrededor de 3 litros de perfume, con ingredientes como oud (agar), rosa, sándalo y almizcle; se dice que su desarrollo llevó unos tres años.
- En perfumes de lujo extremo, la mayor parte del valor está en el frasco y la exclusividad, no en el líquido.
"""
from temas._comun_comic import *

ESCENA = "shumukh.js"
SALIDA = "perfume-30-el-mas-caro-del-mundo.mp4"

GUION = [
    ('gancho', ['¿Cuánto crees que cuesta el perfume más caro del mundo{caro}?', '¿Mil dólares{mil}? ¿Diez mil{diezmil}? Ni cerca{cerca}.', 'Este cuesta más que muchas casas{casas}.']),
    ('nombre', ['Se llama *Shumukh*{shumukh}. Se presentó en Dubái en 2019{dubai},', 'se valuó en más de *un millón de dólares*{millon},', 'y hasta tiene un récord Guinness{guinness}.', 'Su nombre, en árabe, quiere decir algo así como grandeza{significa}.']),
    ('frasco', ['El frasco mide casi *dos metros*{metros},', 'y lleva más de *tres mil* diamantes{diamantes}, perlas{perlas}, oro y plata{oro}.', 'Más que un frasco, parece una escultura{escultura}.']),
    ('dentro', ['Adentro tiene unos *tres litros* de perfume{litros},', 'con oud{oud}, rosa{rosa}, sándalo{sandalo} y almizcle{almizcle}.', 'Dicen que tardaron unos tres años en hacerlo, y casi quinientas pruebas{pruebas}.', 'Ingredientes traídos de distintas partes del mundo{mundo}.']),
    ('caro', ['Pero aquí está el detalle{detalle}: en perfumes así, casi todo lo que pagas es el *frasco*{frasco2}, el arte y la exclusividad{exclusividad}.', 'Con lo que cuesta, podrías comprar miles de perfumes buenísimos{miles}.', 'El más caro del mundo no es necesariamente el mejor{mejor}.', 'Lo que importa es que te guste *a ti*{ati}.']),
    ('final', ['¿Tú cuánto pagarías por un perfume{pagarias}?']),
]
DICHO = {'Shumukh': 'shumúj', '2019': 'dos mil diecinueve', 'oud': 'ud'}
ALINEAR = {'2019': '2019'}

SELLOS = [('gancho', 'cerca', '¡NI CERCA!', (255, 120, 60), 1.0),
 ('nombre', 'millon', '+1 MILLÓN USD', (255, 214, 0), 1.2),
 ('frasco', 'diamantes', '+3,000 DIAMANTES', (122, 208, 255), 1.0),
 ('dentro', 'litros', '3 LITROS', (255, 214, 0), 1.0),
 ('caro', 'mejor', '≠ EL MEJOR', (255, 150, 200), 1.0)]
DIVIDIDO = []
GOLPES = [('gancho', 'cerca', 0.6, 0.2), ('nombre', 'millon', 0.7, 0.2), ('frasco', 'diamantes', 0.5, 0.0)]

EF = [('gancho', 'mil', 'tin'),
 ('gancho', 'diezmil', 'tin'),
 ('gancho', 'cerca', 'boing'),
 ('nombre', 'shumukh', 'pop'),
 ('nombre', 'millon', 'golpe'),
 ('nombre', 'guinness', 'ding'),
 ('frasco', 'metros', 'pop'),
 ('frasco', 'diamantes', 'golpe'),
 ('dentro', 'litros', 'pop'),
 ('dentro', 'oud', 'tin'),
 ('dentro', 'rosa', 'tin'),
 ('dentro', 'sandalo', 'tin'),
 ('dentro', 'almizcle', 'tin'),
 ('caro', 'frasco2', 'pop'),
 ('caro', 'mejor', 'golpe'),
 ('caro', 'ati', 'ding'),
 ('final', 'pagarias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
