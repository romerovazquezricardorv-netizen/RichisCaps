"""El Agua de Florida: de Nueva York a los mercados (estilo lujo; lugares: calle de Nueva York de 1800, barco, excavación, mercado).

Datos y fuentes:
- Agua de Florida: colonia lanzada en 1808 por Robert I. Murray en Nueva York (luego Murray & Lanman, después
  Lanman & Kemp), como una colonia accesible al estilo del agua de colonia europea. Se sigue vendiendo.
  (floridawater.com; Duke Univ. Repository; NYC Archaeological Repository)
- Fórmula clásica a base de alcohol con aceites de bergamota/cítricos, lavanda y clavo.
- En el siglo XIX se usaba como colonia y como remedio; se han encontrado frascos en excavaciones arqueológicas de
  Nueva York (colección del NYC Archaeological Repository, Van Cortlandt House).
- Lanman & Kemp tenía grandes operaciones de mayoreo en el Caribe, Centro y Sudamérica.
- En Perú es muy común en ceremonias de curanderos (p. ej., las de ayahuasca).
- Hoy se usa en muchas tradiciones populares de Latinoamérica y el Caribe para limpias y rituales.
"""
N = 5
TITULO = 'El Agua de Florida: de Nueva York a los mercados'
SALIDA = 'lujo-05-agua-de-florida.mp4'
ESCENA = "lujo_l05_florida.js"
ESTILO = 'lujo'
MUSICA = 'piano'
BEATS = [
 ('gancho', '', 'n', 'Hay una colonia de 1808{t} que todavía se vende{vende}, y seguro la has visto en un mercado{mercado}.'),
 ('nueva', '', 'n', 'Es el Agua de Florida{t}. La lanzó un comerciante de Nueva York{ny}, Robert Murray, como una colonia accesible{barata}.'),
 ('europa', '', 'n', 'En esa época, las colonias de Europa eran un lujo{t}. Esta era la versión americana{americana}, en una botella alta y delgada{botella}.'),
 ('nombre', '', 'n', 'El nombre sonaba justo a lo que vendía{t}: flores{flores} y frescura{fresca}.'),
 ('olor', '', 'n', 'Huele a cítricos{t}, lavanda{lavanda} y clavo{clavo}: fresco, con un toquecito de especia.'),
 ('remedio', '', 'n', 'En el siglo XIX se usaba como perfume{t}, y también como remedio casero{remedio}.'),
 ('excavacion', '', 'n', 'Tanto se usó, que en excavaciones de Nueva York{t} han encontrado sus frasquitos{frascos} enterrados.'),
 ('barco', '', 'n', 'Sus vendedores la llevaron en barco{t}: la vendían al mayoreo en el Caribe, Centroamérica y Sudamérica{latam}... y ahí se quedó{quedo}.'),
 ('limpias', '', 'n', 'Hoy, en muchos lugares de Latinoamérica{t}, se usa en limpias{limpias} y rituales tradicionales{rituales}, además de como colonia. En Perú, por ejemplo, es muy común en ceremonias de curanderos{peru}.'),
 ('hoy', '', 'n', 'Más de doscientos años después{t}, sigue siendo barata{barata}, fácil de encontrar{encontrar}, y con su botella de siempre{botella}.'),
 ('final', '', 'n', 'Una colonia que nació en Nueva York{t} y terminó en los mercados de Latinoamérica{mercados}. ¿Tú la has usado{usado}?'),
]
DICHO = {'1808': 'mil ochocientos ocho', 'XIX': 'diecinueve', 'Murray': 'Mórrei'}
DURA = '1:08'
VE = ['Mercado con papel picado y velas: botella alta, etiquetas «1808» y «hoy»', 'Calle de Nueva York de noche con faroles', 'Frasco europeo de lujo vs. la botella alta americana', 'Ramo de flores y frescura', 'Tarjetas de cítricos, lavanda y clavo', 'Botica antigua: perfume y remedio casero (mortero)', 'Excavación: pala, brocha y frasquitos enterrados', 'Barco de noche rumbo al Caribe, Centro y Sudamérica', 'Mercado: hierbas para limpias, velas y etiqueta «Perú»', '«+200 años»: barata, fácil de encontrar, misma botella', 'Mercado: Nueva York → Latinoamérica y burbuja de comentario']
VOZ = ('es-MX-DaliaNeural', '+5%', '+0Hz')   # voz más ágil para la versión dinámica
PAUSA = 0.3
RITMO = True
