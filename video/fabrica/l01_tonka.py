"""El haba prohibida que está en tu perfume (estilo «lujo»: ilustración 2D oscura y dorada, subtítulos palabra por palabra).

Datos y fuentes:
- Haba tonka: semilla de Dipteryx odorata (norte de Sudamérica). Su olor dulce (vainilla, almendra, heno) viene de la cumarina.
- La cumarina se aisló del haba tonka en 1820 (A. Vogel, Múnich; Guibourt, Francia). El nombre viene de «coumarou»,
  nombre francés del árbol, del tupí antiguo. (Wikipedia «Coumarin»; McGill OSS)
- W. H. Perkin publicó en 1868 «On the artificial production of coumarin» (J. Chem. Soc. 21, 53-63): la fabricó a partir
  de compuestos del alquitrán de hulla.
- Fougère Royale (Houbigant, Paul Parquet, 1882; algunas fuentes dicen 1884) usó cumarina sintética como pieza central;
  su acorde de lavanda, musgo de roble y cumarina dio origen a la familia fougère (perfumes «de barbería»).
- EE. UU.: 21 CFR 189.130 — desde la orden del 5 de marzo de 1954 (19 FR 1239), un alimento con cumarina añadida o con
  haba/extracto de tonka se considera adulterado. Motivo: daño al hígado en estudios con animales.
- FDA, aviso al consumidor del 29 oct 2008: algunos productos de «vainilla mexicana» baratos traían extracto de tonka con
  cumarina; recomienda buscar «vanilla bean» en la etiqueta.
- Dinamarca, 2013: su agencia de alimentos aplicó el límite europeo de cumarina (15 mg/kg en panadería diaria, 50 mg/kg en
  tradicional/temporada) a los rollos de canela (kanelsnegle); la canela cassia es la que trae más cumarina. (NPR, AP 2013)
  México es de los mayores compradores de canela de Ceilán (verdadera), que casi no tiene cumarina.
- Perfumería: la cumarina es uno de los alérgenos que la UE obliga a declarar en la etiqueta (Reglamento 1223/2009,
  Anexo III) cuando supera 0.001 % en productos que no se enjuagan.
"""
N = 1
TITULO = 'El haba prohibida que está en tu perfume'
SALIDA = 'lujo-01-haba-tonka.mp4'
ESCENA = "lujo_l01_tonka.js"
ESTILO = 'lujo'
MUSICA = 'pad'
BEATS = [
 ('gancho', '', 'n', 'Hay una semilla prohibida{t} en la comida de Estados Unidos{usa} desde 1954{anio}... y seguro la traes en tu perfume{perfume}.'),
 ('haba', '', 'n', 'Es el haba tonka{t}, de un árbol de Sudamérica{arbol}. Negra, arrugada{arrugada}, y huele a vainilla{vainilla}, almendra{almendra} y heno{heno}.'),
 ('cumarina', '', 'n', 'Ese olor es una molécula: la cumarina{t}. Viene de cumarú{cumaru}, el nombre tupí del árbol.'),
 ('perkin', '', 'n', 'En 1868 ya la fabricaban en laboratorio{t}, sin el árbol{arbol}.'),
 ('fougere', '', 'n', 'Y en 1882 el perfume Fougère Royale{t} la hizo protagonista{royale}. Así nació el olor de barbería{barberia}: lavanda{lavanda}, musgo{musgo} y cumarina{cumarina}.'),
 ('prohibida', '', 'r', '¿Por qué la prohibieron{t}? En dosis altas dañó el hígado{higado} de animales de laboratorio{animales}.'),
 ('vainilla', '', 'n', 'Por eso la FDA ha advertido{t} de vainillas baratas que traían tonka{tonka}. La buena dice vainilla{buena} en la etiqueta{etiqueta}.'),
 ('canela', '', 'n', 'La canela cassia{t} también tiene. En 2013 Dinamarca tuvo que bajarle la canela a sus rollos{rollos} por un límite europeo{limite}. La de Ceilán, la que más se usa en México{ceilan}, casi no tiene{casi}.'),
 ('piel', '', 'n', 'En perfume va en poquita cantidad{t}, pero a algunas personas les da alergia{alergia}. Por eso en Europa va declarada en la caja{caja}.'),
 ('final', '', 'n', 'Revisa la tuya{t}: si dice coumarin{coumarin}, ahí está el haba prohibida{coment}.'),
]
DICHO = {'1954': 'mil novecientos cincuenta y cuatro', '1868': 'mil ochocientos sesenta y ocho', '1882': 'mil ochocientos ochenta y dos',
         '2013': 'dos mil trece', 'Fougère': 'Fuyér', 'coumarin': 'cumarín', 'FDA': 'efe de a', 'Ceilán': 'Ceilán', 'tupí': 'tupí'}
