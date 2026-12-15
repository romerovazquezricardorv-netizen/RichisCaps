"""Tema: Perfumes creados con inteligencia artificial (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 27

Datos (revisados):
- En 2019 la marca brasileña O Boticário lanzó perfumes creados con ayuda de Philyra, un sistema de inteligencia artificial desarrollado por la casa de fragancias Symrise junto con IBM Research.
- Estas herramientas no huelen: analizan grandes bases de fórmulas y datos de preferencias para proponer combinaciones; los perfumistas prueban, ajustan y deciden.
- Osmo, una empresa surgida de Google Research, publicó en 2023 (revista Science) un «mapa principal de olores» creado con aprendizaje automático, que predice cómo huele una molécula a partir de su estructura. Su objetivo declarado es poder digitalizar y reproducir olores.
"""
from temas._comun_comic import *

ESCENA = "ia.js"
SALIDA = "perfume-27-perfumes-con-ia.mp4"

GUION = [
    ('gancho', ['Un perfume que nadie se imaginó{nadie}... porque lo diseñó una *computadora*{computadora}.', 'Suena a película, pero ya pasó{paso}.']),
    ('brasil', ['En 2019, una marca de Brasil lanzó perfumes creados con ayuda de una *inteligencia artificial*{brasil},', 'hecha por una casa de fragancias junto con IBM{ibm}.', 'Aprendió de miles de perfumes que ya existían{aprendio}.', 'O sea, no es ciencia ficción: ya estuvo en las tiendas{tiendas}.']),
    ('nohuele', ['Lo curioso: la IA *no huele*{nohuele}.', 'Lo que hace es analizar miles de fórmulas{formulas}, y proponer combinaciones nuevas{combinaciones}, pensando en a quién le podrían gustar{gustar}.', 'A veces sugiere mezclas que a una persona no se le habrían ocurrido{ocurrido}.']),
    ('perfumista', ['Pero el perfumista *sigue mandando*{mandando}:', 'la IA propone{propone}, una persona prueba{prueba}, corrige y decide{decide}.', 'Por ahora es una herramienta, no un reemplazo{herramienta}.']),
    ('mapa', ['Y lo que viene es todavía más loco{loco}: una empresa creó con IA un *mapa de los olores*{mapa},', 'que predice cómo huele una molécula solo viendo su forma{forma}.', 'Su meta: algún día, *mandar olores* por internet{internet}, como hoy mandas una foto{foto}.', 'Imagina abrir un mensaje... y oler el perfume de alguien{imagina}.']),
    ('final', ['¿Te pondrías un perfume hecho con IA{pondrias}?']),
]
DICHO = {'IA': 'i a', 'IBM': 'i be eme', '2019': 'dos mil diecinueve'}
ALINEAR = {'2019': '2019'}

SELLOS = [('gancho', 'computadora', '¡HECHO POR IA!', (122, 208, 255), 1.1),
 ('brasil', 'brasil', 'BRASIL 2019', (150, 210, 60), 1.0),
 ('nohuele', 'nohuele', '¿NO HUELE?', (255, 214, 0), 1.0),
 ('perfumista', 'mandando', '¡MANDA EL HUMANO!', (255, 150, 200), 1.0),
 ('mapa', 'internet', '¿OLORES POR INTERNET?', (122, 208, 255), 1.0)]
DIVIDIDO = [('perfumista', 'propone', 'herramienta', 'LA IA PROPONE', 'LA PERSONA DECIDE')]
GOLPES = [('gancho', 'computadora', 0.6, 0.2), ('mapa', 'internet', 0.6, 0.0)]

EF = [('gancho', 'computadora', 'golpe'),
 ('gancho', 'paso', 'pop'),
 ('brasil', 'brasil', 'pop'),
 ('brasil', 'ibm', 'ding'),
 ('nohuele', 'nohuele', 'boing'),
 ('nohuele', 'formulas', 'pop'),
 ('nohuele', 'combinaciones', 'pop'),
 ('perfumista', 'mandando', 'golpe'),
 ('perfumista', 'decide', 'ding'),
 ('mapa', 'mapa', 'pop'),
 ('mapa', 'internet', 'golpe'),
 ('mapa', 'foto', 'pop'),
 ('final', 'pondrias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
