"""Tema: ¿Cuántos olores puede distinguir tu nariz? (estilo cómic, ~1:09) — tanda 4, video 3 de 10

Datos (revisados):
- La cifra de «10 000 olores» viene de una estimación de 1927 (Crocker y Henderson) sin comprobación experimental.
- Bushdid y otros (2014, revista Science) estimaron que podríamos distinguir más de un billón (un millón de millones) de mezclas de olores. Otros investigadores (Meister; Gerkin y Castro, 2015) criticaron el cálculo: el número exacto no se conoce.
- Las personas tenemos unos 400 tipos de receptores olfativos funcionales; cada olor activa una combinación de ellos.
- Los perros tienen muchas más células olfativas que los humanos.
- Porter y otros (2007, Nature Neuroscience): personas con los ojos vendados siguieron a gatas un rastro de aceite de chocolate en el pasto.
"""
from temas._comun_comic import *

ESCENA = "olfato.js"
SALIDA = "perfume-03-cuantos-olores.mp4"

GUION = [
    ('gancho', ['¿Cuántos olores crees que puede distinguir tu nariz{cuantos}?', '¿Mil{mil}? ¿Diez mil{diezmil}?']),
    ('mito', ['Durante casi cien años se repitió que eran unos *diez mil*{diez}.', 'Pero ese número salió de un cálculo de 1927, sin pruebas de verdad{pruebas}.', 'Y hasta se decía que el olfato humano era malísimo{malisimo}... más por prejuicio que por ciencia{prejuicio}.']),
    ('billon', ['En 2014, un estudio en la revista Science{science} hizo otro cálculo:', 'que podríamos distinguir más de *un billón* de olores{billon}.', 'O sea, un millón de millones{millones}.']),
    ('critica', ['Pero ojo{ojo}: otros científicos dijeron que ese cálculo también estaba inflado{inflado}.', 'Nadie sabe el número exacto{exacto}... pero sí son *muchísimos*{muchisimos}.']),
    ('receptores', ['¿Y cómo le hace tu nariz{como}? Tiene unos *cuatrocientos* tipos de receptores{receptores},', 'y cada olor prende una combinación distinta{combinacion},', 'como las teclas de un *piano*{piano}.']),
    ('perro', ['¿Y el perro{perro}? Tiene muchísimas más células para oler que tú{celulas}.', 'Pero tampoco estamos tan mal{mal}:', 'en un experimento, personas con los ojos tapados siguieron un *rastro de chocolate* en el pasto{chocolate}... a gatas{gatas}.']),
    ('perfume', ['Y los perfumistas entrenan la nariz durante años{entrenan},', 'para reconocer *cientos* de ingredientes con solo olerlos{cientos}.']),
    ('final', ['Así que tu nariz es mejor de lo que crees{crees}.', '¿Tú tienes buen olfato{olfato}?']),
]
DICHO = {'1927': 'mil novecientos veintisiete', '2014': 'dos mil catorce', 'Science': 'sáyens'}
ALINEAR = {'1927': '1927', '2014': '2014'}

SELLOS = [('mito', 'pruebas', '¿SIN PRUEBAS?', (255, 214, 0), 1.0),
 ('billon', 'billon', '¡1 BILLÓN!', (255, 214, 0), 1.2),
 ('critica', 'inflado', '¿INFLADO?', (200, 210, 225), 1.0),
 ('receptores', 'receptores', '~400 RECEPTORES', (150, 210, 60), 1.0),
 ('perro', 'gatas', '¡A GATAS!', (255, 120, 160), 1.0)]
DIVIDIDO = [('perro', 'celulas', 'mal', 'PERRO', 'TÚ')]
GOLPES = [('billon', 'billon', 0.8, 0.25), ('critica', 'inflado', 0.5, 0.0), ('receptores', 'piano', 0.5, 0.0), ('perro', 'gatas', 0.6, 0.0)]

EF = [('gancho', 'cuantos', 'pop'),
 ('gancho', 'mil', 'tin'),
 ('gancho', 'diezmil', 'tin'),
 ('mito', 'diez', 'pop'),
 ('mito', 'pruebas', 'boing'),
 ('billon', 'science', 'pop'),
 ('billon', 'billon', 'golpe'),
 ('critica', 'inflado', 'boing'),
 ('critica', 'muchisimos', 'ding'),
 ('receptores', 'receptores', 'pop'),
 ('receptores', 'piano', 'ding'),
 ('perro', 'perro', 'pop'),
 ('perro', 'chocolate', 'pop'),
 ('perro', 'gatas', 'boing'),
 ('perfume', 'cientos', 'ding'),
 ('final', 'crees', 'ding'),
 ('final', 'olfato', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
