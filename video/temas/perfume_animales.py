"""Tema: Los animales con mejor olfato del mundo (estilo cómic, ~1:09) — tanda 5, video 1 de 10

Datos (revisados):
- El elefante africano tiene unos 2000 genes de receptores olfativos, el número más alto conocido en un mamífero (Niimura y otros, 2014); el perro tiene alrededor de 800 y el humano unos 400.
- Los perros sabueso pueden seguir rastros de varios días. Hay perros entrenados para detectar algunas enfermedades en estudios.
- Las polillas macho detectan feromonas de la hembra en cantidades diminutas, a distancias que en algunas especies se estiman en kilómetros.
- El tiburón detecta ciertas sustancias de la sangre en concentraciones muy bajas, pero la idea de «una gota a kilómetros» es exagerada.
- Se calcula que el oso polar puede oler a una foca a más de un kilómetro, según algunas estimaciones.
- Ratas gigantes africanas entrenadas (por la organización APOPO) detectan minas terrestres con el olfato.
"""
from temas._comun_comic import *

ESCENA = "animales.js"
SALIDA = "perfume-11-animales-olfato.mp4"

GUION = [
    ('gancho', ['¿Crees que el perro tiene el mejor olfato del mundo{perro}?', 'Pues no gana{nogana}.']),
    ('elefante', ['El campeón es el *elefante*{elefante}.', 'Tiene unos *dos mil* genes para oler{dosmil}: más del doble que el perro{doble},', 'y como cinco veces más que tú{cinco}.', 'En un experimento, supieron con puro olfato cuál cubeta tenía más comida{cubeta}.']),
    ('perro', ['Pero el perro sí es un súper rastreador{rastreador}:', 'su nariz tiene cientos de millones de células para oler{celulas}; la tuya, unos seis millones{seis}.', 'Un sabueso puede seguir un rastro de *días*{dias},', 'y hay perros entrenados que detectan algunas enfermedades{enfermedades}.']),
    ('polilla', ['Y la más romántica{romantica}: la *polilla*{polilla}.', 'El macho huele a la hembra con sus antenas{antenas}... desde lejísimos{lejos}.', 'En algunas especies, se calcula que a kilómetros{kilometros}.']),
    ('tiburon', ['¿Y el *tiburón*{tiburon}? Sí detecta sangre en el agua{sangre}...', 'pero lo de una gota a kilómetros de distancia{gota}, es exagerado{exagerado}.']),
    ('oso', ['El *oso polar*{oso} puede oler a una foca{foca}', 'a más de un kilómetro, según algunos cálculos{kilometro}.']),
    ('rata', ['Y mi favorita{favorita}: en África entrenan *ratas gigantes*{ratas}', 'para encontrar *minas* escondidas bajo la tierra{minas}... con la nariz{nariz}.']),
    ('humano', ['¿Y nosotros{nosotros}? Con menos genes{menos},', 'pero un cerebro que le pone *nombre* a cada olor{nombre}...', 'y que inventó el perfume{invento}.']),
    ('final', ['¿Cuál animal te sorprendió más{sorprendio}?']),
]
DICHO = {}
ALINEAR = {}

SELLOS = [('gancho', 'nogana', '¡NO GANA!', (255, 120, 60), 1.0),
 ('elefante', 'dosmil', '~2000 GENES', (255, 214, 0), 1.1),
 ('perro', 'dias', '¡DÍAS!', (150, 210, 60), 1.0),
 ('polilla', 'kilometros', '¡KILÓMETROS!', (255, 150, 200), 1.0),
 ('tiburon', 'exagerado', '¡MITO!', (200, 210, 225), 1.0),
 ('rata', 'minas', '¡HÉROE!', (255, 214, 0), 1.0)]
DIVIDIDO = [('elefante', 'doble', None, 'ELEFANTE', 'PERRO')]
GOLPES = [('gancho', 'nogana', 0.6, 0.2), ('elefante', 'dosmil', 0.5, 0.0), ('tiburon', 'exagerado', 0.5, 0.0), ('rata', 'minas', 0.6, 0.0)]

EF = [('gancho', 'perro', 'pop'),
 ('gancho', 'nogana', 'golpe'),
 ('elefante', 'elefante', 'boing'),
 ('elefante', 'dosmil', 'golpe'),
 ('elefante', 'cinco', 'pop'),
 ('perro', 'rastreador', 'pop'),
 ('perro', 'dias', 'ding'),
 ('polilla', 'polilla', 'pop'),
 ('polilla', 'antenas', 'ding'),
 ('polilla', 'kilometros', 'golpe'),
 ('tiburon', 'tiburon', 'pop'),
 ('tiburon', 'exagerado', 'boing'),
 ('oso', 'oso', 'pop'),
 ('oso', 'kilometro', 'ding'),
 ('rata', 'ratas', 'pop'),
 ('rata', 'minas', 'golpe'),
 ('humano', 'nombre', 'ding'),
 ('humano', 'invento', 'pop'),
 ('final', 'sorprendio', 'pop')]


def efectos(segs):
    return [(segs[e]['cues'][k], tipo, (1 if tipo == 'tin' else None)) for e, k, tipo in EF]
