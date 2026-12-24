"""El ámbar del perfume no es una piedra (estilo comic).
Datos: El 'ámbar' en perfumería es un acorde (labdano + vainilla/vainillina + benjuí), no ámbar fósil (resina fosilizada, casi sin olor) ni ámbar gris. El labdano es resina de la jara (Cistus ladanifer), mediterránea; Heródoto describe que se recogía de las barbas de las cabras que pastaban jara. El nombre se cruza con el ámbar gris (en francés ambas son 'ambre').
"""
N = 5
TITULO = 'El ámbar del perfume no es una piedra'
SALIDA = 'estilo-05-comic-ambar.mp4'
ESCENA = "est_e05_ambar.js"
ESTILO = 'comic'
MUSICA = 'marimba'
BEATS = [
 ('gancho', '¿ÁMBAR?', 'n', 'Si tu perfume dice ámbar{t}... no tiene piedras adentro{piedra}. Y la historia de dónde sale es rarísima.'),
 ('fosil', 'NO ES FÓSIL', 'r', 'El ámbar de las joyas es resina fósil{fosil}, y casi no huele a nada{t}.'),
 ('gris', 'NI BALLENA', 'r', 'Y tampoco es ámbar gris{t}, el de las ballenas{ballena}.'),
 ('acorde', 'UNA MEZCLA', 'n', 'En perfumería, ámbar es una mezcla{t}: un acorde{acorde} que huele cálido y dulce.'),
 ('receta', 'LA RECETA', 'n', 'La receta clásica lleva tres cosas{t}: labdano, vainilla y benjuí{benjui}.'),
 ('labdano', 'LABDANO', 'n', 'El labdano es una resina pegajosa de un arbusto, la jara{t}, que crece en el Mediterráneo{medit}.'),
 ('cabras', '¡CABRAS!', 'n', 'Y antes se recogía de una forma muy rara{rara}: de las barbas de las cabras{t}.'),
 ('peine', 'EL PEINE', 'n', 'Las cabras comían jara{comian}, la resina se les pegaba en la barba, y la gente las peinaba{t} para sacarla.'),
 ('vainilla', 'VAINILLA', 'n', 'La vainilla le da lo dulce{t}, y el benjuí, otra resina, un toque a caramelo{caramelo}.'),
 ('calido', 'CÁLIDO', 'n', 'Juntos huelen a algo tibio, como una cobija calientita{t}.'),
 ('nombre', 'CONFUSIÓN', 'n', '¿Y por qué se llama así? Por una confusión con el ámbar gris{t}, que en francés también se dice ambre{frances}.'),
 ('hoy', 'HOY', 'n', 'Hoy casi todo el labdano se saca con solventes{t}, y la vainilla muchas veces es vainillina de laboratorio{lab}.'),
 ('final', 'ÁMBAR = MEZCLA', 'n', 'Así que el ámbar de tu perfume no se encuentra: se inventa{t}. ¿Te gustan los perfumes ambarados?'),
]
DICHO = {'ambre.': 'ambr.'}
