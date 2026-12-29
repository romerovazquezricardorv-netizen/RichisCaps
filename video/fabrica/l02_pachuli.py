"""El pachulí y los chales falsos (estilo lujo; lugares: mar de noche, India, taller europeo, Escocia, años sesenta).

Datos y fuentes:
- Pachulí: Pogostemon cablin, familia de la menta (Lamiaceae). Las hojas se secan y se dejan fermentar/curar antes de
  destilarlas con vapor; frescas casi no huelen. El aceite mejora con el tiempo (se vuelve más suave). Hoy la mayor parte
  del aceite sale de Indonesia.
- Septimus Piesse, «The Art of Perfumery» (1857): los chales de la India eran carísimos y los compradores los distinguían
  por su olor a pachulí; los fabricantes franceses importaron la planta para perfumar sus imitaciones.
  (Herb Society of America blog; JSTOR Daily «The colonial commodity of knock-off cashmere»)
- La ciudad de Paisley (Escocia) produjo tantas imitaciones de chales de Cachemira que el dibujo de gota (buta/boteh)
  se llama «paisley»; en español, «cachemir». (Oxford Global Capitalism, caso 4)
- En los años sesenta el pachulí se volvió el aroma de la contracultura hippie.
"""
N = 2
TITULO = 'El pachulí y los chales falsos'
SALIDA = 'lujo-02-pachuli.mp4'
ESCENA = "lujo_l02_pachuli.js"
ESTILO = 'lujo'
MUSICA = 'pluck'
BEATS = [
 ('gancho', '', 'n', 'En el siglo XIX, los chales de Cachemira{t} eran tan caros que había imitaciones{falsos}. ¿Cómo sabías si el tuyo era original{original}? Lo olías{oler}.'),
 ('barco', '', 'n', 'Llegaban de la India en barco{t}, y olían a una hoja: el pachulí{pachuli}.'),
 ('planta', '', 'n', 'El pachulí es pariente de la menta{t}. Sus hojas frescas casi no huelen{frescas}: hay que secarlas{secar} y dejarlas fermentar{fermentar} antes de destilarlas.'),
 ('piesse', '', 'n', 'Un perfumista inglés lo contó en 1857{t}: los compradores reconocían los chales de la India por su olor{olor}.'),
 ('trampa', '', 'r', 'Y los fabricantes franceses hicieron trampa{t}: trajeron la planta{planta} para perfumar sus propios chales{chales} y venderlos como indios.'),
 ('paisley', '', 'n', 'En Escocia, el pueblo de Paisley{t} hizo tantas copias, que ese dibujo de gotas{gota} en inglés se llama paisley. En español, cachemir{cachemir}.'),
 ('hippies', '', 'n', 'Un siglo después, en los sesenta{t}, el pachulí se volvió el olor de los hippies{hippies}.'),
 ('vino', '', 'n', 'Y tiene algo raro: su aceite mejora con los años{t}, como el vino{vino}. Uno viejo huele más suave{suave}.'),
 ('hoy', '', 'n', 'Hoy casi todo sale de Indonesia{t}, y está en muchísimos perfumes{perfumes}: les da ese fondo terroso y oscuro{fondo}.'),
 ('final', '', 'n', 'Si tu perfume huele a tierra mojada y a chocolate{t}, quizá trae pachulí{pachuli}: el antifalsificación de hace casi doscientos años{anos}.'),
]
DICHO = {'XIX': 'diecinueve', '1857': 'mil ochocientos cincuenta y siete', 'Paisley': 'Peisli', 'paisley': 'peisli'}
DURA = '1:08'
VE = ['Taller con telas: chal de Cachemira, etiqueta «$$$», chales falsos y el olor que sale', 'Barco de vela en el mar de noche, ruta India → Europa y la hoja de pachulí', 'Atardecer en la India: planta de pachulí, menta, hojas al sol y fermentando', '«1857» y el libro del perfumista; el chal se reconoce por su olor', 'Taller francés: la planta llega a un chal y le ponen el sello «DE LA INDIA»', 'Pueblo con fábricas en Escocia y la gota gigante: paisley / cachemir', 'Fondo de los años 60 con flores y una camioneta hippie', 'Bodega de barricas: gota de aceite, reloj de arena y vino', 'Etiqueta «Indonesia», la planta y tres frascos de perfume', 'Tu perfume con tarjetas de tierra mojada y chocolate; regresa el chal']
VOZ = ('es-MX-DaliaNeural', '+5%', '+0Hz')   # voz más ágil para la versión dinámica
PAUSA = 0.3
RITMO = True
