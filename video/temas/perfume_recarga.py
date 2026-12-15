"""Tema: Perfumes recargables: la tendencia que empezó hace 30 años (motion graphics, ~1:05–1:10) — tanda 6, video 29

Datos (revisados):
- Muchas marcas ofrecen hoy recargas (botellas de repuesto, a menudo más baratas por mililitro) para rellenar el frasco original; las marcas lo presentan como una forma de reducir el impacto del empaque (vidrio, tapa, caja).
- Solo se pueden recargar los frascos diseñados para eso (con tapa que se desenrosca o un sistema especial). Si la bomba está sellada a presión, no se debe forzar.
- Thierry Mugler lanzó Angel en 1992 con la posibilidad de rellenar el frasco en fuentes («La Source») en las tiendas, uno de los primeros sistemas de recarga de la perfumería de lujo.
"""
from temas._comun_mg import *

ESCENA = "recarga.js"
SALIDA = "perfume-29-perfumes-recargables.mp4"

GUION = [
    ('gancho', ['¿Sabías que cada vez más perfumes se pueden *recargar*{recargar}?', 'Tres datos{tres}... y al final, de *regalo*{regalo}, cuál fue de los primeros en hacerlo, hace más de *treinta años*{treinta}.']),
    ('dato1', ['Dato uno{uno}: una buena parte del impacto de un perfume está en el *frasco*{frasco}:', 'el vidrio{vidrio}, la tapa{tapa}, la caja{caja}.', 'El líquido es lo más pequeño{pequeno}.']),
    ('dato2', ['Dato dos{dos}: por eso muchas marcas ya venden *recargas*{recargas}:', 'botellas más grandes, más baratas por mililitro{baratas},', 'para rellenar el frasco que ya tienes{rellenar}.', 'Así no vuelves a pagar otro frasco, ni otra caja{otra}.']),
    ('dato3', ['Dato tres{tres2}: tu frasco tiene que estar *hecho* para eso{hecho}:', 'con tapa que se desenrosca, o un sistema especial{sistema}.', 'Si la bomba viene sellada{sellada}, no la fuerces: lo vas a romper{romper}.', 'Y usa un embudo, o la pieza que da la marca{embudo}, para no tirar ni una gota{gota}.']),
    ('regalo', ['Y el regalo{regalo2}: uno de los primeros fue un perfume de *1992*{anio}, de Thierry Mugler{mugler}.', 'Tenía *fuentes* en las tiendas{fuentes}: llevabas tu frasco, y te lo rellenaban{rellenaban}.', 'Se adelantó treinta años{adelanto}.']),
    ('final', ['¿Tú recargarías tu perfume{recargarias}?']),
]
DICHO = {'Thierry': 'tieri', 'Mugler': 'múgler', '1992': 'mil novecientos noventa y dos'}
ALINEAR = {'1992': '1992'}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
