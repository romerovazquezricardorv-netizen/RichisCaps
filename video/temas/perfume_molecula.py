"""Tema: La molécula que algunas personas casi no pueden oler (Iso E Super) (estilo cómic, ~1:09) — tanda 4, video 8 de 10

Datos (revisados):
- El Iso E Super es una molécula sintética de olor amaderado, suave y aterciopelado; la crearon en 1973 John B. Hall y James M. Sanders en IFF. Está en miles de perfumes.
- Existe un perfume famoso hecho solo con Iso E Super disuelto en alcohol (Molecule 01, de Escentric Molecules, 2006).
- Muchas personas dicen que la perciben poco o nada, o que dejan de olerla en sí mismas mientras los demás sí la notan (adaptación olfativa y diferencias individuales; la evidencia es sobre todo testimonial).
- Gran parte de su olor se atribuye a un isómero minoritario presente en pequeña cantidad en la mezcla comercial.
"""
from temas._comun_comic import *

ESCENA = "molecula.js"
SALIDA = "perfume-08-molecula-invisible.mp4"

GUION = [
    ('gancho', ['Hay un perfume que mucha gente *casi no huele*{nohuele}...', 'y aun así es de los más famosos del mundo{famoso}.']),
    ('ingrediente', ['Está hecho con *un solo* ingrediente{solo}:', 'una molécula llamada *Iso E Super*{iso}.']),
    ('historia', ['La crearon en un laboratorio en 1973{lab}.', 'Huele a madera suave, como a terciopelo{terciopelo},', 'y está escondida en *miles* de perfumes{miles}.']),
    ('raro', ['Lo raro{raro}: hay gente que la huele perfecto{perfecto},', 'y gente que de plano *no la huele*{nolahuele}, o casi nada{casi}.']),
    ('efecto', ['Y a muchos les pasa algo curioso{curioso}:', 'al rato dejan de olerla en sí mismos{dejan}...', 'pero la gente a su alrededor sí la nota{notan}.', 'Pasa porque tu nariz se *acostumbra* a lo que hueles todo el tiempo{acostumbra}: igual que ya no hueles tu propia casa{casa}.', 'Por eso le dicen el perfume *invisible*{invisible}.']),
    ('piel', ['Y como es tan suave{suave}, mucha gente dice que huele *distinto* en cada persona{distinto}:', 'como a su propia piel... pero mejorada{mejorada}.']),
    ('secreto', ['Y un dato de química{dato}:', 'gran parte de su olor viene de una forma de la molécula que viene en *poquita* cantidad{poquita}.', 'O sea... el olor estaba en la *impureza*{impureza}.']),
    ('probar', ['Si la quieres probar{probar}: no la juzgues en la tira de papel{tira}; pruébala en tu piel{pielp}, dale tiempo{tiempo},', 'y pregúntale a alguien más qué huele{alguien}.']),
    ('final', ['¿Tú la hueles... o eres de los que no{eres}?']),
]
DICHO = {'Iso': 'íso', 'E': 'e', 'Super': 'súper', '1973': 'mil novecientos setenta y tres'}
ALINEAR = {'1973': '1973'}

SELLOS = [('gancho', 'nohuele', '¿HUELE?', (200, 210, 225), 1.0),
 ('ingrediente', 'iso', 'ISO E SUPER', (255, 214, 0), 1.1),
 ('historia', 'lab', '1973', (122, 208, 255), 1.0),
 ('raro', 'nolahuele', '¿NADA?', (200, 210, 225), 1.0),
 ('efecto', 'invisible', '¡INVISIBLE!', (255, 150, 200), 1.1),
 ('secreto', 'impureza', '¡LA IMPUREZA!', (255, 214, 0), 1.0)]
DIVIDIDO = [('raro', 'perfecto', None, 'LA HUELE', 'NO LA HUELE')]
GOLPES = [('gancho', 'nohuele', 0.5, 0.2), ('raro', 'nolahuele', 0.6, 0.0), ('efecto', 'invisible', 0.6, 0.0), ('secreto', 'impureza', 0.6, 0.0)]

EF = [('gancho', 'nohuele', 'boing'),
 ('gancho', 'famoso', 'ding'),
 ('ingrediente', 'solo', 'pop'),
 ('ingrediente', 'iso', 'golpe'),
 ('historia', 'lab', 'pop'),
 ('historia', 'terciopelo', 'ding'),
 ('historia', 'miles', 'pop'),
 ('raro', 'perfecto', 'ding'),
 ('raro', 'nolahuele', 'boing'),
 ('efecto', 'dejan', 'pop'),
 ('efecto', 'notan', 'pop'),
 ('efecto', 'casa', 'boing'),
 ('efecto', 'invisible', 'golpe'),
 ('piel', 'distinto', 'pop'),
 ('piel', 'mejorada', 'ding'),
 ('secreto', 'poquita', 'pop'),
 ('secreto', 'impureza', 'golpe'),
 ('probar', 'alguien', 'pop'),
 ('final', 'eres', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
