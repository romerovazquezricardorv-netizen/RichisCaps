"""Tema: ¿Por qué los perfumes vienen sellados? — tanda 7, video 32

Datos (revisados):
- El plástico que envuelve la caja (celofán o película termoencogible) sirve como evidencia de que nadie la abrió, protege la caja de polvo, humedad y rayones, y evita que se revendan productos abiertos.
- El atomizador de la mayoría de los frascos va engargolado (prensado a presión) al cuello: evita fugas, evaporación y contaminación. Solo los frascos recargables tienen tapa que se desenrosca o sistema especial.
- El celofán no prueba que un perfume sea original: los falsificados también vienen envueltos. Conviene revisar que esté tenso, con pliegues limpios y sin exceso de pegamento, y comprar en tiendas confiables.
- Los testers (frascos de prueba) suelen venir sin celofán y en caja sencilla, con el mismo líquido.
"""
from temas._comun_comic import *

ESCENA = "sellado.js"
SALIDA = "perfume-32-por-que-vienen-sellados.mp4"

GUION = [
    ('gancho', ['¿Por qué tu perfume siempre viene envuelto en plástico{plastico}...', 'y el atomizador del frasco no se puede quitar{quitar}?', 'No es para molestarte{molestarte}.']),
    ('celofan', ['Ese plástico se llama *celofán*{celofan}, y tiene un trabajo principal{trabajo}:', 'demostrar que *nadie abrió* la caja antes que tú{nadie}.', 'Si viene roto o flojo{roto}... sospecha{sospecha}.']),
    ('caja', ['También protege la caja del polvo, la humedad y los rayones{polvo},', 'porque en un perfume de lujo, la caja también se vende{vende}.', 'Y la tienda no puede revender algo que ya se abrió{revender}.']),
    ('bomba', ['¿Y el atomizador pegado{atomizador}? Va *prensado* al cuello del frasco{prensado},', 'para que no entre aire{aire}, no se evapore{evapore}, y no se contamine{contamine}.', 'Solo los frascos recargables se pueden abrir{recargables}.']),
    ('ojo', ['Pero ojo{ojo}: el celofán *no* garantiza que sea original{original}.', 'Los falsificados también vienen envueltos{falsos}.', 'Fíjate que esté bien tensito, con pliegues limpios{tensito}, y compra en tiendas confiables{confiables}.']),
    ('tester', ['Y los famosos *testers*{testers}, los de prueba{prueba},', 'muchas veces vienen sin celofán y en caja sencilla{sencilla}... con el mismo perfume adentro{mismo}.']),
    ('final', ['¿Tú le quitas el plástico con cuidado{cuidado}... o lo rompes como regalo de Navidad{navidad}?']),
]
DICHO = {'testers': 'téster'}
ALINEAR = {}

SELLOS = []
DIVIDIDO = []
GOLPES = []


def efectos(segs):
    return []
