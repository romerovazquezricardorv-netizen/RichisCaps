"""Tema: Cómo leer la caja de tu perfume (estilo cómic, ~1:09) — tanda 4, video 10 de 10

Datos (revisados):
- «Alcohol Denat.» es alcohol desnaturalizado: se le añade una sustancia amarga (por ejemplo, benzoato de denatonio) para que no se pueda beber.
- «Parfum» o «Fragrance» agrupa la mezcla aromática, que puede tener decenas o cientos de componentes; la fórmula se protege como secreto comercial y la ley permite no desglosarla.
- En la Unión Europea, ciertos alérgenos de fragancia (por ejemplo linalool, limonene, citral) se deben declarar si superan 0,001 % en productos que se quedan en la piel. El Reglamento (UE) 2023/1545 amplió la lista a más de 80 sustancias, con periodos de transición hasta 2026–2028. Muchos de ellos están presentes en flores y cítricos.
- El código de lote (impreso o grabado) identifica cuándo y dónde se fabricó; sirve para rastrear el producto y a veces para detectar falsificaciones.
- El símbolo de un frasco abierto con un número y una «M» (periodo después de abrir) indica cuántos meses se recomienda usarlo tras abrirlo.
"""
from temas._comun_comic import *

ESCENA = "etiqueta.js"
SALIDA = "perfume-10-leer-la-caja.mp4"

GUION = [
    ('gancho', ['Voltea la caja de tu perfume{voltea}.', 'Esa lista rara de atrás{lista}... te está diciendo cosas{cosas}.']),
    ('alcohol', ['Lo primero casi siempre es *Alcohol Denat*{alcohol}: alcohol desnaturalizado{desnaturalizado}.', 'Le ponen algo *amargo* para que nadie se lo tome{amargo}...', 'aunque tu perfume huela a caramelo{caramelo}.']),
    ('parfum', ['Luego viene una palabrita: *Parfum*, o *Fragrance*{parfum}.', 'Esa sola palabra puede esconder *decenas*, o hasta *cientos*, de ingredientes{cientos}.', 'La fórmula es secreta{secreta}, y la ley lo permite{permite}.']),
    ('alergenos', ['Después vienen nombres como *linalool*{linalool}, *limonene*{limonene}, *citral*{citral}...', 'No son químicos malvados{malvados}: muchos están en las flores y en los cítricos{flores}.', 'Se ponen porque a algunas personas les dan *alergia*{alergia}.']),
    ('europa', ['En Europa es obligatorio avisarlo cuando pasan de cierta cantidad{europa},', 'y esa lista se está haciendo *más larga*{larga}: ya son más de ochenta{ochenta}.']),
    ('lote', ['Y ese numerito impreso o grabado{numerito}: es el *código de lote*{lote}.', 'Con él se puede saber cuándo se fabricó{fabrico}... y a veces, si es original{original}.']),
    ('pao', ['Y si ves un frasquito abierto con un número, como treinta y seis eme{pao},', 'quiere decir cuántos *meses* se recomienda usarlo después de abrirlo{meses}.']),
    ('final', ['Así que la caja también habla{habla}.', '¿Tú lees las etiquetas{lees}?']),
]
DICHO = {'Denat': 'dénat', 'Parfum': 'parfán', 'Fragrance': 'fréigrans', 'linalool': 'linalúl', 'limonene': 'limonín', 'eme': 'eme'}
ALINEAR = {}

SELLOS = [('alcohol', 'amargo', '¡AMARGO!', (150, 210, 60), 1.0),
 ('parfum', 'secreta', '¡SECRETO!', (255, 214, 0), 1.1),
 ('alergenos', 'malvados', 'NO SON VILLANOS', (255, 150, 200), 1.0),
 ('europa', 'ochenta', '+80', (122, 208, 255), 1.2),
 ('lote', 'lote', 'CÓDIGO DE LOTE', (255, 214, 0), 1.0),
 ('pao', 'meses', '36 MESES', (150, 210, 60), 1.0)]
DIVIDIDO = []
GOLPES = [('gancho', 'cosas', 0.5, 0.2), ('parfum', 'secreta', 0.6, 0.0), ('europa', 'ochenta', 0.5, 0.0), ('lote', 'original', 0.5, 0.0)]

EF = [('gancho', 'voltea', 'pop'),
 ('gancho', 'cosas', 'ding'),
 ('alcohol', 'alcohol', 'pop'),
 ('alcohol', 'amargo', 'boing'),
 ('parfum', 'parfum', 'pop'),
 ('parfum', 'cientos', 'pop'),
 ('parfum', 'secreta', 'golpe'),
 ('alergenos', 'linalool', 'tin'),
 ('alergenos', 'limonene', 'tin'),
 ('alergenos', 'citral', 'tin'),
 ('alergenos', 'malvados', 'boing'),
 ('europa', 'larga', 'pop'),
 ('europa', 'ochenta', 'golpe'),
 ('lote', 'lote', 'pop'),
 ('lote', 'original', 'ding'),
 ('pao', 'pao', 'pop'),
 ('pao', 'meses', 'ding'),
 ('final', 'habla', 'ding'),
 ('final', 'lees', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
