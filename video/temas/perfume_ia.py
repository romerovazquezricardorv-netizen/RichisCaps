"""Tema: Perfumes creados con inteligencia artificial (motion graphics, ~1:05–1:10) — tanda 6, video 27

Datos (revisados):
- En 2019 la marca brasileña O Boticário lanzó perfumes creados con ayuda de Philyra, un sistema de inteligencia artificial desarrollado por la casa de fragancias Symrise junto con IBM Research.
- Estas herramientas no huelen: analizan grandes bases de fórmulas y datos de preferencias para proponer combinaciones; los perfumistas prueban, ajustan y deciden.
- Osmo, una empresa surgida de Google Research, publicó en 2023 (revista Science) un «mapa principal de olores» creado con aprendizaje automático, que predice cómo huele una molécula a partir de su estructura. Su objetivo declarado es poder digitalizar y reproducir olores.
"""
from temas._comun_mg import *

ESCENA = "ia.js"
SALIDA = "perfume-27-perfumes-con-ia.mp4"

GUION = [
    ('gancho', ['Ya existen perfumes creados con *inteligencia artificial*{ia}.', 'Te cuento tres datos{tres}... y al final, de *regalo*{regalo}, lo que viene, que parece ciencia ficción{ficcion}.']),
    ('dato1', ['Dato uno{uno}: en 2019, una marca de Brasil sacó perfumes diseñados con ayuda de una IA{brasil},', 'creada por una casa de fragancias junto con *IBM*{ibm}.', 'Aprendió de miles de perfumes que ya existían{aprendio}.']),
    ('dato2', ['Dato dos{dos}: la IA *no huele*{nohuele}.', 'Lo que hace es analizar *miles* de fórmulas{formulas},', 'y proponer combinaciones nuevas{combinaciones}, pensando en a quién le podrían gustar{gustar}.', 'Hasta puede sugerir mezclas que a una persona no se le habrían ocurrido{ocurrido}.']),
    ('dato3', ['Dato tres{tres2}: el perfumista *sigue mandando*{mandando}.', 'La IA propone{propone}, pero una persona prueba{prueba}, corrige{corrige} y decide{decide}.', 'Hoy es más una herramienta que un reemplazo{herramienta}.']),
    ('regalo', ['Y el regalo{regalo2}: una empresa creó con IA un *mapa de los olores*{mapa},', 'que predice cómo huele una molécula solo viendo su forma{forma}.', 'Su meta: algún día, *mandar olores* por internet{internet}, como hoy mandas una foto{foto}.']),
    ('final', ['¿Te pondrías un perfume hecho con IA{pondrias}?']),
]
DICHO = {'IA': 'i a', 'IBM': 'i be eme', '2019': 'dos mil diecinueve'}
ALINEAR = {'2019': '2019'}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
