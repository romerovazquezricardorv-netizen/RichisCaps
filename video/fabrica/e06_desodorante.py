"""Desodorante, antitranspirante y perfume (estilo vector).
Datos: El sudor fresco casi no huele; el olor lo producen bacterias de la piel (p. ej. Corynebacterium) al degradar compuestos del sudor de las glándulas apocrinas de la axila. Desodorante: antibacterianos + fragancia, no reduce sudor. Antitranspirante: sales de aluminio que forman tapones temporales en los conductos. El perfume solo aporta aroma.
"""
N = 6
TITULO = 'Desodorante, antitranspirante y perfume'
SALIDA = 'estilo-06-vector-desodorante.mp4'
ESCENA = "est_e06_desodorante.js"
ESTILO = 'vector'
MUSICA = 'pluck'
BEATS = [
 ('gancho', '¿IGUALES?', 'n', 'Desodorante, antitranspirante y perfume{t} no son lo mismo. Y usar el equivocado se nota{caro}.'),
 ('sudor', 'EL SUDOR', 'n', 'Primero, un secreto: el sudor recién salido casi no huele{t}. Es casi pura agua con un poco de sal{sal}.'),
 ('bacterias', 'BACTERIAS', 'r', 'El mal olor lo hacen las bacterias{t} de tu piel, que se comen el sudor{comen} y sueltan gases apestosos.'),
 ('axila', 'LA AXILA', 'n', 'En la axila hay unas glándulas especiales{glandulas} cuyo sudor les encanta{t}.'),
 ('deso', 'DESODORANTE', 'n', 'El desodorante{t} ataca a las bacterias{bact} y tapa el olor, pero no te quita lo mojado{mojado}.'),
 ('anti', 'ANTITRANSPIRANTE', 'n', 'El antitranspirante{t} trae sales de aluminio que tapan los poros del sudor{poros} por un rato.'),
 ('tapon', 'UN TAPONCITO', 'n', 'Forman un taponcito{t} temporal, y la axila suda menos{menos}.'),
 ('perfume', 'PERFUME', 'n', 'Y el perfume{t} solo pone olor bonito: no detiene ni bacterias, ni sudor{ni}.'),
 ('error', 'EL ERROR', 'r', 'Por eso echarte perfume para tapar el sudor{tapar} no funciona: se mezclan y huele peor{t}.'),
 ('orden', 'EL ORDEN', 'n', 'Lo ideal: piel limpia{limpia}, desodorante o antitranspirante en la axila{axila2}, y perfume en otro lado{t}.'),
 ('donde', 'LEJOS', 'n', 'El perfume va en el cuello{cuello} o el pecho, lejos de la axila{t}.'),
 ('ropa', 'LA ROPA', 'n', 'Y ojo con la ropa clara{t}: el antitranspirante con sudor puede dejar manchas amarillas{manchas} en las axilas.'),
 ('final', '3 TRABAJOS', 'n', 'Tres productos, tres trabajos distintos{t}. ¿Tú cuál usabas mal?'),
]
DICHO = {}
