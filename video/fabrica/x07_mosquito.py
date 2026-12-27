"""Gatos, hierba gatera y mosquitos (estilo escultura).
Datos: la nepetalactona (hierba gatera) y el nepetalactol (matatabi) causan euforia en muchos gatos, que se frotan y revuelcan. Uenoyama et al. 2021 (Science Advances, Universidad de Iwate, Japón): al frotarse, el gato se impregna de nepetalactol, que repele mosquitos. Rodriguez et al. 2015 (Journal of Insect Science, Universidad Estatal de Nuevo México): probaron 10 productos; un perfume floral comercial repelió mosquitos Aedes ~120 min en laboratorio (concentración alta); DEET fue el mejor. Un estudio posterior: dos ingredientes del perfume (metil dihidrojasmonato, de olor jazmín, y lilial, floral) repelen al mosquito Culex.
"""
N = 7
TITULO = 'El truco antimosquitos de los gatos'
SALIDA = 'escultura-07-gatos-y-mosquitos.mp4'
ESCENA = "est_x07_mosquito.js"
ESTILO = 'escultura'
MUSICA = 'synth'
BEATS = [
 ('gancho', 'GATOS LOCOS', 'n', '¿Por qué los gatos se vuelven locos{t} con la hierba gatera{hierba}?'),
 ('frotan', 'SE FROTAN', 'n', 'Se revuelcan, la muerden{muerden} y se frotan la cara contra ella{t}.'),
 ('genes', 'NO A TODOS', 'n', 'Ojo: no a todos los gatos les hace efecto{t}; depende de sus genes{genes}.'),
 ('molecula', 'NEPETALACTONA', 'n', 'La culpa es de una molécula, la nepetalactona{t}, que les da un rato de euforia{euforia}.'),
 ('japon', 'EN JAPÓN', 'n', 'Pero en dos mil veintiuno, unos científicos en Japón descubrieron algo más{t}.'),
 ('mosquito', 'ANTIMOSQUITOS', 'n', 'Al frotarse, el gato se embarra un compuesto de esas plantas{embarra}... que espanta mosquitos{t}.'),
 ('repelente', 'REPELENTE NATURAL', 'n', 'O sea: el gato se pone repelente{t} mientras se divierte{divierte}.'),
 ('prueba', '¿Y EL PERFUME?', 'n', '¿Y los perfumes? En dos mil quince, en Nuevo México{t}, probaron varios repelentes contra mosquitos{mosq}.'),
 ('colado', 'DE COLADO', 'n', 'Y metieron, de colado, un perfume floral de tienda{t}.'),
 ('horas', 'CASI 2 HORAS', 'n', 'Ese perfume alejó a los mosquitos cerca de dos horas{t}, más que varios productos naturales{naturales}.'),
 ('ojo', 'OJO', 'r', 'Ojo: fue en laboratorio y con mucho perfume{t}. El repelente con DEET siguió siendo el mejor{deet}.'),
 ('jazmin', 'JAZMÍN Y FLOR', 'n', 'Después vieron que dos de sus ingredientes, con olor a jazmín y a flor{flor}, molestan a ciertos mosquitos{t}.'),
 ('final', 'NO LO CAMBIES', 'n', 'Así que no cambies tu repelente por perfume{t}... pero tu gato ya sabía que oler rico tiene ventajas{gato}. ¿Lo sabías?'),
]
DICHO = {'DEET': 'dit'}
