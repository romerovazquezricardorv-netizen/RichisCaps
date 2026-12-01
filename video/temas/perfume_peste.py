"""Tema: ¿Por qué los doctores de la peste usaban máscara de pico? (estilo cómic, ~1:09) — tanda 5, video 6 de 10

Datos (revisados):
- El traje con máscara de pico se atribuye al médico francés Charles de Lorme, en el siglo XVII (alrededor de 1619), no a la Peste Negra del siglo XIV. Algunos historiadores dudan de que se usara mucho.
- Según la teoría de los «miasmas», las enfermedades se transmitían por el aire malo y apestoso; por eso el pico se llenaba de sustancias aromáticas: hierbas, especias, flores secas, alcanfor, mirra o láudano.
- También se usaban «pomas» (pomanders): esferas o recipientes con mezclas aromáticas (a veces ámbar gris) que se llevaban colgadas.
- La peste en realidad la causa una bacteria (Yersinia pestis) que se transmite sobre todo por pulgas, y también entre personas en su forma pulmonar. Los aromas no protegían de ella.
- La leyenda del «vinagre de los cuatro ladrones» (siglo XVIII) cuenta que unos ladrones usaban vinagre con hierbas para protegerse.
"""
from temas._comun_comic import *

ESCENA = "peste.js"
SALIDA = "perfume-16-doctores-de-la-peste.mp4"

GUION = [
    ('gancho', ['¿Por qué los doctores de la peste usaban esa máscara de *pájaro*{pajaro}?', 'La respuesta tiene que ver con el *perfume*{perfume}.']),
    ('miasma', ['Antes se creía que las enfermedades viajaban en el *aire apestoso*{apestoso}:', 'le decían *miasma*{miasma}.', 'O sea, si algo olía mal... te podía enfermar{enfermar}.']),
    ('pico', ['Así que el pico no era de adorno{adorno}:', 'lo rellenaban de *hierbas*{hierbas}, especias{especias}, flores secas{flores} y resinas{resinas},', 'como un *filtro de perfume* pegado a la nariz{filtro}.']),
    ('dato', ['Dato importante{dato}: ese traje no es de la Peste Negra de la Edad Media{negra},', 'es de unos trescientos años después{despues}, y se le atribuye a un médico francés{frances}.']),
    ('pomas', ['Y la gente común usaba *pomas*{pomas}: bolitas o cajitas con mezclas que olían rico{bolitas},', 'colgadas del cuello o del cinturón{cuello}... para *espantar* la enfermedad{espantar}.']),
    ('realidad', ['¿Funcionaba{funcionaba}? No{no}.', 'La peste la causa una *bacteria*{bacteria}, que viaja sobre todo en las *pulgas*{pulgas}.', 'El perfume no la detenía{detenia}.']),
    ('ladrones', ['Y hay una leyenda buenísima{leyenda}: unos *ladrones* robaban casas de enfermos{ladrones}', 'y no se contagiaban{contagiaban}... porque se untaban vinagre con hierbas{vinagre}. Es leyenda, pero se volvió famosa{famosa}.']),
    ('final', ['Así que, por siglos, el perfume fue la medicina contra los malos olores{medicina}.', '¿Sabías lo del pico{sabias}?']),
]
DICHO = {}
ALINEAR = {}

SELLOS = [('miasma', 'miasma', '¡MIASMA!', (150, 210, 60), 1.1),
 ('pico', 'filtro', 'FILTRO DE PERFUME', (255, 214, 0), 1.0),
 ('dato', 'despues', 'SIGLO XVII', (200, 210, 225), 1.0),
 ('realidad', 'no', '¡NO!', (255, 120, 60), 1.1),
 ('realidad', 'pulgas', '¡PULGAS!', (255, 214, 0), 1.0),
 ('ladrones', 'vinagre', '¿VINAGRE?', (150, 210, 60), 1.0)]
DIVIDIDO = []
GOLPES = [('gancho', 'pajaro', 0.6, 0.2), ('realidad', 'no', 0.7, 0.2), ('realidad', 'pulgas', 0.5, 0.0)]

EF = [('gancho', 'pajaro', 'boing'),
 ('gancho', 'perfume', 'ding'),
 ('miasma', 'apestoso', 'pop'),
 ('miasma', 'miasma', 'golpe'),
 ('miasma', 'enfermar', 'boing'),
 ('pico', 'hierbas', 'tin'),
 ('pico', 'especias', 'tin'),
 ('pico', 'flores', 'tin'),
 ('pico', 'resinas', 'tin'),
 ('pico', 'filtro', 'ding'),
 ('dato', 'negra', 'pop'),
 ('dato', 'frances', 'pop'),
 ('pomas', 'pomas', 'pop'),
 ('pomas', 'espantar', 'boing'),
 ('realidad', 'no', 'golpe'),
 ('realidad', 'bacteria', 'pop'),
 ('realidad', 'pulgas', 'boing'),
 ('ladrones', 'ladrones', 'pop'),
 ('ladrones', 'vinagre', 'ding'),
 ('final', 'sabias', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
