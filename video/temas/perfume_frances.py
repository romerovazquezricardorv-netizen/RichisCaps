"""Tema: ¿Por qué los perfumes tienen nombres en francés? (motion graphics, ~1:05–1:10) — tanda 6, video 23

Datos (revisados):
- Grasse (Francia) se volvió centro de la perfumería a partir de los siglos XVI y XVII: los curtidores y guanteros perfumaban el cuero, y de ahí creció la industria de las flores y los aromas.
- A la corte de Luis XV se le conocía como «la corte perfumada»: los perfumes eran símbolo de estatus y la moda francesa se imitaba en toda Europa.
- Muchas marcas de cualquier país usan términos franceses (eau de toilette, parfum, pour homme) por la asociación con el lujo.
- «Perfume» viene del latín per fumum, «a través del humo»: los primeros perfumes eran sustancias aromáticas que se quemaban (incienso) en rituales.
"""
from temas._comun_mg import *

ESCENA = "frances.js"
SALIDA = "perfume-23-por-que-en-frances.mp4"

GUION = [
    ('gancho', ['¿Por qué casi todos los perfumes dicen cosas en *francés*{frances}, aunque los hagan en otro país{pais}?', 'Te lo explico en tres datos{tres}... y al final, de *regalo*{regalo}, qué significa de verdad la palabra perfume{significa}.']),
    ('dato1', ['Dato uno{uno}: hace siglos, Francia se volvió la *capital* del perfume{capital}.', 'En Grasse, los que hacían guantes perfumaban el cuero{guantes}, y de ahí nació toda una industria{industria}.', 'Ahí se cultivaban rosas, jazmines y lavanda{rosas}, y hoy sigue siendo famosa por sus perfumistas{famosa}.']),
    ('dato2', ['Dato dos{dos}: la corte francesa estaba *obsesionada* con oler bien{corte}.', 'A la corte de Luis quince le decían la *corte perfumada*{perfumada}.', 'Y lo que usaba la realeza... lo quería todo el mundo{mundo}.']),
    ('dato3', ['Dato tres{tres2}: hasta hoy, el francés suena a *lujo*{lujo}.', 'Por eso marcas de cualquier país ponen *eau de toilette*{toilette}, *parfum*{parfum}, o *pour homme*{homme}.', 'Aunque el perfume se haya hecho en Estados Unidos, o en España{espana}.', 'Vende más{vende}.']),
    ('regalo', ['Y el regalo{regalo2}: la palabra perfume viene del latín *per fumum*{fumum}:', 'a través del *humo*{humo}.', 'Porque los primeros perfumes no se rociaban{rociaban}: se *quemaban*, como incienso{quemaban}.']),
    ('final', ['¿Sabías que perfume significa humo{sabias}? Mándaselo a alguien que dice pour homme bien raro{raro}.']),
]
DICHO = {'toilette': 'tualét', 'parfum': 'parfán', 'pour': 'pur', 'homme': 'om', 'per': 'per', 'fumum': 'fúmum', 'Grasse': 'gras', 'Luis': 'luis'}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
