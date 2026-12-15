"""Tema: ¿Puedes subir tu perfume al avión? (motion graphics, ~1:05–1:10) — tanda 6, video 22

Datos (revisados):
- En la mayoría de los aeropuertos, en el equipaje de mano los líquidos van en envases de hasta 100 ml, todos en una bolsa transparente con cierre (de alrededor de un litro). Algunos aeropuertos con escáneres nuevos tienen reglas distintas; cambian según el país.
- Cuenta la capacidad que dice el envase, no lo que queda adentro.
- En la maleta documentada se permiten perfumes de uso personal en cantidades limitadas (normas de IATA para artículos de tocador).
- Lo que se compra en el duty free después del control se entrega en una bolsa sellada a prueba de manipulación y puede subirse.
- Los cambios de presión pueden hacer que el líquido se salga por el atomizador: conviene proteger la tapa y usar una bolsa con cierre.
"""
from temas._comun_mg import *

ESCENA = "avion.js"
SALIDA = "perfume-22-perfume-en-el-avion.mp4"

GUION = [
    ('gancho', ['¿Puedes subir tu perfume al *avión*{avion}?', 'Sí... pero hay *tres reglas*{reglas} que mucha gente no conoce{conoce}.', 'Y quédate al final{final}: el *regalo* es un truco para que no se te derrame en la maleta{regalo}.']),
    ('dato1', ['Regla uno{uno}: en la maleta de mano, en la mayoría de los aeropuertos{aeropuertos},', 'solo puedes llevar frascos de hasta *cien mililitros*{cien},', 'y todos juntos en una bolsita transparente{bolsa}.']),
    ('dato2', ['Regla dos{dos}: aunque tu frasco de *doscientos* ya vaya a la mitad{mitad}... no pasa{nopasa}.', 'Cuenta lo que dice el frasco{dice}, no lo que le queda{queda}.']),
    ('dato3', ['Regla tres{tres2}: en la maleta documentada sí puedes llevar frascos grandes{grandes}, si son de uso personal{personal}.', 'Y lo que compras en el *duty free*{dutyfree}, después de la revisión{revision}, te lo dan sellado en una bolsa{sellado}... y ese sí lo puedes subir{subir}.']),
    ('regalo', ['Y el regalo{regalo2}: en el avión cambia la *presión*{presion}, y el perfume se puede salir por el atomizador{salir}.', 'Ponle un pedacito de *cinta* a la tapa{cinta}, y guárdalo en una bolsa con cierre{cierre}. Así llega completo{completo}.']),
    ('final', ['Ojo: las reglas cambian según el país{pais}, revisa las de tu aerolínea{aerolinea}.', 'Y si tu perfume es carísimo{carisimo}, mejor llévate un frasquito de viaje{viaje}.', '¿A ti ya te quitaron un perfume en el aeropuerto{quitaron}?']),
]
DICHO = {'duty': 'diuti', 'free': 'fri'}
ALINEAR = {}
GOLPES = [('regalo', 'regalo2', 0.6, 0.15)]


def efectos(segs):
    return efectos_auto(segs)
