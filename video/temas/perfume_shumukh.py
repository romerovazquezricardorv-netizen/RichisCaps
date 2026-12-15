"""Tema: El perfume más caro del mundo (motion graphics, ~1:05–1:10) — tanda 6, video 30

Datos (revisados):
- Shumukh, de la firma Spirit of Dubai, se presentó en Dubái en 2019 y obtuvo el récord Guinness como el perfume más caro, valuado en más de un millón de dólares (unos 4.75 millones de dirhams).
- El frasco mide cerca de 1.97 m y está decorado con más de 3,500 diamantes, perlas, oro y plata.
- Contiene alrededor de 3 litros de perfume, con ingredientes como oud (agar), rosa, sándalo y almizcle; se dice que su desarrollo llevó unos tres años.
- En perfumes de lujo extremo, la mayor parte del valor está en el frasco y la exclusividad, no en el líquido.
"""
from temas._comun_mg import *

ESCENA = "shumukh.js"
SALIDA = "perfume-30-el-mas-caro-del-mundo.mp4"

GUION = [
    ('gancho', ['¿Cuánto crees que cuesta el perfume *más caro* del mundo{caro}?', '¿Mil dólares{mil}? ¿Diez mil{diezmil}?', 'Te doy tres datos{tres}, y al final, de *regalo*{regalo}, por qué en realidad no estás pagando el olor{olor}.']),
    ('dato1', ['Dato uno{uno}: se llama *Shumukh*{shumukh}, se presentó en Dubái en 2019{dubai},', 'y se valuó en más de *un millón de dólares*{millon}.', 'Hasta tiene un récord Guinness{guinness}.']),
    ('dato2', ['Dato dos{dos}: el frasco mide casi *dos metros*{metros},', 'y lleva más de *tres mil* diamantes{diamantes}, perlas{perlas}, oro y plata{oro}.', 'Más que un frasco, parece una escultura{escultura}.']),
    ('dato3', ['Dato tres{tres2}: adentro tiene unos *tres litros* de perfume{litros},', 'con oud{oud}, rosa{rosa}, sándalo{sandalo} y almizcle{almizcle}.', 'Dicen que tardaron unos tres años en hacerlo{anios}, y casi quinientas pruebas{pruebas}.']),
    ('regalo', ['Y el regalo{regalo2}: en perfumes así, lo caro casi nunca es el olor{caro2}.', 'Es el *frasco*{frasco}, el arte, y la exclusividad{exclusividad}.', 'El más caro del mundo no es necesariamente el mejor{mejor}.', 'Un perfume rico puede costar mucho menos{menos}... lo que importa es que te guste *a ti*{ati}.']),
    ('final', ['¿Tú cuánto pagarías por un perfume{pagarias}?']),
]
DICHO = {'Shumukh': 'shumúj', '2019': 'dos mil diecinueve', 'oud': 'ud'}
ALINEAR = {'2019': '2019'}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
