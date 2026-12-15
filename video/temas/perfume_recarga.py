"""Tema: Perfumes recargables: la tendencia que empezó hace 30 años (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 29

Datos (revisados):
- Muchas marcas ofrecen hoy recargas (botellas de repuesto, a menudo más baratas por mililitro) para rellenar el frasco original; las marcas lo presentan como una forma de reducir el impacto del empaque (vidrio, tapa, caja).
- Solo se pueden recargar los frascos diseñados para eso (con tapa que se desenrosca o un sistema especial). Si la bomba está sellada a presión, no se debe forzar.
- Thierry Mugler lanzó Angel en 1992 con la posibilidad de rellenar el frasco en fuentes («La Source») en las tiendas, uno de los primeros sistemas de recarga de la perfumería de lujo.
"""
from temas._comun_comic import *

ESCENA = "recarga.js"
SALIDA = "perfume-29-perfumes-recargables.mp4"

GUION = [
    ('gancho', ['Cuando se acaba tu perfume{acaba}, ¿tiras el frasco{tiras}?', 'Cada vez más marcas te dicen: no lo tires, *rellénalo*{rellenalo}.']),
    ('frasco', ['Una buena parte del impacto de un perfume está en el empaque{empaque}:', 'el vidrio{vidrio}, la tapa{tapa}, la caja{caja}.', 'El líquido es lo más pequeño{pequeno}.', 'Y muchos frascos no se reciclan fácil, porque traen metal y plástico pegados{reciclan}.']),
    ('recargas', ['Por eso muchas marcas ya venden *recargas*{recargas}: botellas más grandes{grandes},', 'y más baratas por mililitro{baratas}, para rellenar el frasco que ya tienes{rellenar}.', 'Sin pagar otra vez el frasco, ni la caja{otra}.']),
    ('ojo', ['Pero ojo{ojo}: tu frasco tiene que estar hecho para eso{hecho},', 'con tapa que se desenrosca, o un sistema especial{sistema}.', 'Si la bomba viene sellada, no la fuerces{sellada}. Y usa un embudo, para no tirar ni una gota{embudo}.']),
    ('mugler', ['Y lo más curioso{curioso}: esto no es nuevo{nuevo}.', 'En *1992*{anio}, Thierry Mugler ya tenía *fuentes* de perfume en las tiendas{fuentes}:', 'llevabas tu frasco, y te lo rellenaban{rellenaban}. Se adelantó treinta años{adelanto}.', 'Hoy, varias marcas de lujo lo están volviendo a hacer{hoy}.']),
    ('final', ['¿Tú rellenarías tu perfume{rellenarias}?']),
]
DICHO = {'Thierry': 'tieri', 'Mugler': 'múgler', '1992': 'mil novecientos noventa y dos'}
ALINEAR = {'1992': '1992'}

SELLOS = [('gancho', 'rellenalo', '¡RELLÉNALO!', (150, 210, 60), 1.1),
 ('recargas', 'baratas', 'MÁS BARATO POR ML', (255, 214, 0), 1.0),
 ('ojo', 'sellada', '¡NO LA FUERCES!', (255, 120, 60), 1.0),
 ('mugler', 'anio', '1992', (255, 214, 0), 1.1)]
DIVIDIDO = [('ojo', 'hecho', 'sellada', 'SE DESENROSCA', 'SELLADA')]
GOLPES = [('gancho', 'rellenalo', 0.5, 0.2), ('ojo', 'sellada', 0.5, 0.0), ('mugler', 'anio', 0.6, 0.0)]

EF = [('gancho', 'acaba', 'pop'),
 ('gancho', 'tiras', 'boing'),
 ('gancho', 'rellenalo', 'golpe'),
 ('frasco', 'vidrio', 'tin'),
 ('frasco', 'tapa', 'tin'),
 ('frasco', 'caja', 'tin'),
 ('recargas', 'recargas', 'pop'),
 ('recargas', 'baratas', 'ding'),
 ('ojo', 'ojo', 'pop'),
 ('ojo', 'sellada', 'golpe'),
 ('ojo', 'embudo', 'pop'),
 ('mugler', 'nuevo', 'boing'),
 ('mugler', 'anio', 'golpe'),
 ('mugler', 'fuentes', 'ding'),
 ('final', 'rellenarias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
