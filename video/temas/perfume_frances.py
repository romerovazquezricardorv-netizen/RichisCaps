"""Tema: ¿Por qué los perfumes tienen nombres en francés? (estilo cómic con personajes-frasco, ~1:05–1:10) — tanda 6, video 23

Datos (revisados):
- Grasse (Francia) se volvió centro de la perfumería a partir de los siglos XVI y XVII: los curtidores y guanteros perfumaban el cuero, y de ahí creció la industria de las flores y los aromas.
- A la corte de Luis XV se le conocía como «la corte perfumada»: los perfumes eran símbolo de estatus y la moda francesa se imitaba en toda Europa.
- Muchas marcas de cualquier país usan términos franceses (eau de toilette, parfum, pour homme) por la asociación con el lujo.
- «Perfume» viene del latín per fumum, «a través del humo»: los primeros perfumes eran sustancias aromáticas que se quemaban (incienso) en rituales.
"""
from temas._comun_comic import *

ESCENA = "frances.js"
SALIDA = "perfume-23-por-que-en-frances.mp4"

GUION = [
    ('gancho', ['Eau de toilette{toilette}, parfum{parfum}, pour homme{homme}...', '¿Por qué tu perfume habla *francés*{frances}, aunque lo hayan hecho en otro país{pais}?', 'Y espera a saber qué significa la palabra perfume{significa}.']),
    ('grasse', ['Todo empezó en Grasse, en el sur de Francia{grasse}.', 'Los que hacían guantes de cuero los perfumaban{guantes}, porque el cuero olía horrible{horrible}.', 'Y de ahí nació toda una industria{industria}: campos de rosas, jazmín y lavanda{rosas}.', 'Hasta hoy, Grasse es famosa por sus flores y sus perfumistas{famosa}.']),
    ('corte', ['Luego, la corte francesa se *obsesionó* con oler bien{corte}.', 'A la corte de Luis quince le decían la *corte perfumada*{perfumada}.', 'Y lo que usaba la realeza... lo quería todo el mundo{mundo}.']),
    ('lujo', ['Siglos después, el francés sigue sonando a *lujo*{lujo}.', 'Por eso marcas de Estados Unidos, de España, o de donde sea{donde},', 'le ponen nombres en francés{nombres}. Vende más{vende}.', 'Aunque luego nadie sepa cómo pronunciarlos{pronunciar}.']),
    ('palabra', ['¿Y la palabra perfume{palabra}? Viene del latín *per fumum*{fumum}:', 'a través del *humo*{humo}.', 'Porque los primeros perfumes no se rociaban{rociaban}: se *quemaban*, como incienso{quemaban}.', 'Y ese humo era una ofrenda para los dioses{dioses}.']),
    ('final', ['¿Sabías que perfume significa humo{sabias}?']),
]
DICHO = {'toilette': 'tualét', 'parfum': 'parfán', 'pour': 'pur', 'homme': 'om', 'per': 'per', 'fumum': 'fúmum', 'Grasse': 'gras', 'Luis': 'luis'}
ALINEAR = {}

SELLOS = [('gancho', 'frances', '¿FRANCÉS?', (122, 208, 255), 1.1),
 ('grasse', 'horrible', '¡PUAJ!', (150, 210, 60), 1.0),
 ('corte', 'perfumada', 'CORTE PERFUMADA', (255, 150, 200), 1.0),
 ('lujo', 'vende', '$$$', (255, 214, 0), 1.2),
 ('palabra', 'humo', 'PER FUMUM', (255, 214, 0), 1.1)]
DIVIDIDO = []
GOLPES = [('gancho', 'frances', 0.6, 0.2), ('grasse', 'horrible', 0.5, 0.0), ('palabra', 'humo', 0.6, 0.0)]

EF = [('gancho', 'toilette', 'tin'),
 ('gancho', 'parfum', 'tin'),
 ('gancho', 'homme', 'tin'),
 ('gancho', 'frances', 'golpe'),
 ('grasse', 'guantes', 'pop'),
 ('grasse', 'horrible', 'boing'),
 ('grasse', 'rosas', 'ding'),
 ('corte', 'corte', 'pop'),
 ('corte', 'perfumada', 'ding'),
 ('lujo', 'lujo', 'pop'),
 ('lujo', 'vende', 'golpe'),
 ('palabra', 'fumum', 'pop'),
 ('palabra', 'humo', 'golpe'),
 ('palabra', 'quemaban', 'pop'),
 ('final', 'sabias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF if e in segs and k in segs[e]['cues']]
