"""Tema: Cleopatra y el perfume del antiguo Egipto (estilo cómic, ~1:09) — tanda 5, video 5 de 10

Datos (revisados):
- En el antiguo Egipto los perfumes eran parte de la religión, la higiene y el estatus; el «kyphi» era un incienso sagrado.
- Mendes (en el delta del Nilo) era famosa por su perfume, mencionado por autores antiguos. En Tell Timai (sitio de la antigua Thmuis, cerca de Mendes) arqueólogos de la Universidad de Hawái (Robert Littman y Jay Silverstein) encontraron lo que interpretan como un taller de perfume.
- En 2019, con las especialistas Dora Goldsmith y Sean Coughlin, recrearon el «perfume de Mendes» siguiendo recetas de textos griegos: aceite de dátil del desierto, mirra, canela y resina de pino. Se exhibió en el Museo de National Geographic. No se sabe si Cleopatra lo usó; es una hipótesis.
- La imagen de las velas perfumadas viene de Shakespeare («Antonio y Cleopatra»): «tan perfumadas que los vientos se enamoraban de ellas»; Plutarco también describe aromas e incienso en la llegada de Cleopatra.
"""
from temas._comun_comic import *

ESCENA = "egipto.js"
SALIDA = "perfume-15-cleopatra-egipto.mp4"

GUION = [
    ('gancho', ['¿A qué olía *Cleopatra*{cleopatra}?', 'Unos arqueólogos intentaron averiguarlo{arqueologos}.']),
    ('egipto', ['En el antiguo Egipto, el perfume era casi *sagrado*{sagrado}:', 'se usaba para los dioses{dioses}, para el cuerpo{cuerpo}, y para presumir{presumir}.', 'Hasta a las momias las preparaban con resinas y aceites aromáticos{momias}.']),
    ('velas', ['Y de Cleopatra se cuenta que llegó a ver a Marco Antonio en una barca{barca}', 'con las velas tan perfumadas{velas}, que, como escribió Shakespeare, hasta los vientos se enamoraban{vientos}.']),
    ('mendes', ['En esa época, había una ciudad famosa por su perfume{famosa}: *Mendes*{mendes}.', 'Y cerca de ahí, unos arqueólogos encontraron lo que creen que era un *taller de perfume*{taller}.']),
    ('receta', ['Luego, siguiendo recetas antiguas escritas en griego{griego},', 'lo recrearon{recrearon}: aceite de *dátil*{datil}, *mirra*{mirra}, *canela*{canela}, y resina de pino{pino}.']),
    ('olor', ['¿Y a qué olía{olia}? Dicen que dulce, especiado, y muy *intenso*{intenso},', 'y que duraba muchísimo en la piel{duraba}.']),
    ('ojo', ['Ojo{ojo}: nadie sabe si Cleopatra lo usó de verdad{nadie}.', 'Pero era el perfume más famoso de su época{epoca}... así que la idea no es tan loca{loca}.']),
    ('hoy', ['Y muchos de esos ingredientes, como la mirra o la canela{ingredientes},', 'siguen en perfumes que puedes comprar hoy{hoy}.']),
    ('final', ['¿Tú te pondrías el perfume de Cleopatra{pondrias}?', '¿O te quedas con el tuyo{tuyo}?']),
]
DICHO = {'Mendes': 'méndes', 'Shakespeare': 'chéikspir'}
ALINEAR = {}

SELLOS = [('egipto', 'sagrado', '¡SAGRADO!', (255, 214, 0), 1.0),
 ('velas', 'vientos', '♥ VIENTOS ♥', (255, 150, 200), 1.0),
 ('mendes', 'taller', '¡UN TALLER!', (255, 214, 0), 1.0),
 ('receta', 'canela', 'RECETA ANTIGUA', (220, 150, 90), 1.0),
 ('ojo', 'nadie', '¿DE VERDAD?', (200, 210, 225), 1.0)]
DIVIDIDO = [('hoy', None, None, 'HACE 2000 AÑOS', 'HOY')]
GOLPES = [('gancho', 'cleopatra', 0.6, 0.2), ('mendes', 'taller', 0.5, 0.0), ('ojo', 'nadie', 0.5, 0.0)]

EF = [('gancho', 'cleopatra', 'ding'),
 ('gancho', 'arqueologos', 'pop'),
 ('egipto', 'sagrado', 'golpe'),
 ('egipto', 'presumir', 'boing'),
 ('velas', 'barca', 'pop'),
 ('velas', 'vientos', 'ding'),
 ('mendes', 'mendes', 'pop'),
 ('mendes', 'taller', 'golpe'),
 ('receta', 'recrearon', 'pop'),
 ('receta', 'datil', 'tin'),
 ('receta', 'mirra', 'tin'),
 ('receta', 'canela', 'tin'),
 ('receta', 'pino', 'tin'),
 ('olor', 'intenso', 'pop'),
 ('ojo', 'nadie', 'boing'),
 ('ojo', 'loca', 'pop'),
 ('hoy', 'hoy', 'ding'),
 ('final', 'pondrias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
