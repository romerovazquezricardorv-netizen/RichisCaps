"""Tema: ¿Quién hace tu perfume? Las casas de fragancias y «la nariz» (estilo cómic, ~1:09) — tanda 4, video 7 de 10

Datos (revisados):
- La mayoría de los perfumes de marca los crean casas de fragancias por encargo; las cuatro más grandes (Givaudan, dsm-firmenich, IFF y Symrise) concentran una gran parte del mercado mundial.
- La marca entrega un «brief» (qué quiere, para quién, a qué precio) y varias casas compiten con propuestas.
- Al perfumista se le dice «nez» (nariz) en francés. Suele estudiar química y luego formarse varios años en escuelas como la de Givaudan o ISIPCA (Versalles); aprende a reconocer de memoria cientos o miles de materias primas.
- «Hay menos perfumistas que astronautas» es una frase muy repetida en la industria; no hay censo oficial, pero se calcula que son pocos cientos o unos miles en el mundo.
- Un perfume puede pasar por cientos de pruebas y tardar de meses a años en desarrollarse.
"""
from temas._comun_comic import *

ESCENA = "perfumista.js"
SALIDA = "perfume-07-quien-hace-tu-perfume.mp4"

GUION = [
    ('gancho', ['Tu perfume de diseñador{disenador}...', 'probablemente no lo hizo el diseñador{nolohizo}.']),
    ('casas', ['La mayoría de los perfumes los crean empresas que casi nadie conoce{empresas}:', 'las *casas de fragancias*{casas}.', 'Cuatro gigantes hacen buena parte de lo que hueles{cuatro}.']),
    ('concurso', ['La marca les pide algo{pide}, por ejemplo:', 'quiero un perfume fresco, juvenil, que huela a verano{verano}.', 'Y varias casas *compiten*{compiten}: gana la que mejor lo interpreta{gana}.', 'Y a veces trabajan meses... y la marca escoge a otra{otra}.']),
    ('nariz', ['Y adentro de esas casas está el *perfumista*{perfumista}.', 'En francés le dicen *le nez*: la *nariz*{nez}.', 'Trabaja en un escritorio lleno de frasquitos, en escalones{escritorio}, al que le dicen *órgano*, como el instrumento{organo}.']),
    ('escuela', ['Para serlo, muchos estudian química{quimica}, y luego años de entrenamiento{anios}:', 'aprenden a reconocer *cientos* de ingredientes{cientos}, uno por uno, con los ojos cerrados{ojos}.']),
    ('pocos', ['Y se dice que hay menos perfumistas que *astronautas*{astronautas}.', 'No hay una cuenta exacta{cuenta}... pero sí son *poquísimos*{poquisimos}.']),
    ('pruebas', ['Un perfume puede pasar por *cientos* de pruebas{pruebas},', 'y tardar meses, o años, desde la primera idea hasta la tienda{idea}.']),
    ('final', ['Así que la próxima vez que te pongas tu perfume{proxima},', 'acuérdate de la nariz que lo hizo{hizo}.', '¿Te gustaría ser perfumista{gustaria}?']),
]
DICHO = {'nez': 'né', 'le': 'le'}
ALINEAR = {}

SELLOS = [('gancho', 'nolohizo', '¿QUÉ?', (255, 214, 0), 1.1),
 ('casas', 'cuatro', '4 GIGANTES', (255, 214, 0), 1.1),
 ('concurso', 'gana', '¡GANADOR!', (150, 210, 60), 1.0),
 ('nariz', 'nez', 'LE NEZ', (255, 150, 200), 1.1),
 ('pocos', 'astronautas', '¿MENOS QUE ASTRONAUTAS?', (122, 208, 255), 1.0),
 ('pruebas', 'pruebas', 'PRUEBA #237', (255, 214, 0), 1.0)]
DIVIDIDO = [('gancho', None, 'nolohizo', 'LA ETIQUETA', 'QUIEN LO HIZO')]
GOLPES = [('gancho', 'nolohizo', 0.7, 0.2), ('casas', 'cuatro', 0.5, 0.0), ('concurso', 'gana', 0.5, 0.0), ('pocos', 'astronautas', 0.6, 0.0)]

EF = [('gancho', 'disenador', 'pop'),
 ('gancho', 'nolohizo', 'golpe'),
 ('casas', 'casas', 'pop'),
 ('casas', 'cuatro', 'golpe'),
 ('concurso', 'pide', 'pop'),
 ('concurso', 'compiten', 'tin'),
 ('concurso', 'gana', 'ding'),
 ('nariz', 'perfumista', 'pop'),
 ('nariz', 'nez', 'boing'),
 ('escuela', 'cientos', 'pop'),
 ('escuela', 'ojos', 'ding'),
 ('pocos', 'astronautas', 'boing'),
 ('pocos', 'poquisimos', 'pop'),
 ('pruebas', 'pruebas', 'pop'),
 ('pruebas', 'idea', 'ding'),
 ('final', 'hizo', 'ding'),
 ('final', 'gustaria', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
