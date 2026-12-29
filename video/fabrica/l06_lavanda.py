"""Lavanda y lavandín: la flor de lavar (estilo lujo; lugares: baños antiguos, campos de Provenza, montaña, destilería).

Datos y fuentes:
- «Lavanda» se suele derivar del latín «lavare» (lavar), por su uso para perfumar el agua de baño y la ropa; es la
  teoría más aceptada, aunque discutida. (Wikipedia «Lavender»; france.fr)
- Provenza (sur de Francia) es su región más famosa.
- La lavanda verdadera (Lavandula angustifolia) crece mejor por encima de ~700 m de altura. Para cultivar más abajo se
  extendió el lavandín: híbrido estéril de lavanda verdadera y espliego (L. latifolia); como es estéril, se propaga por
  esquejes. Da mucho más aceite, por eso es el que más se cultiva; el aceite de lavanda verdadera es más fino y caro.
  (Galimard; FranceAgriMer vía premiumbeautynews)
- Los campos de Provenza florecen aprox. de mediados de junio a julio y atraen turismo.
- Se cosecha en verano y se destila con vapor poco después de cortarla.
- Muy usada en jabones, detergentes y en la familia de perfumes «de barbería» (fougère).
"""
N = 6
TITULO = 'Lavanda y lavandín: la flor de lavar'
SALIDA = 'lujo-06-lavanda.mp4'
ESCENA = "lujo_l06_lavanda.js"
ESTILO = 'lujo'
MUSICA = 'synth'
BEATS = [
 ('gancho', '', 'n', 'La lavanda se llama así por lavar{t}... o al menos eso dice la teoría más aceptada{teoria}.'),
 ('lavare', '', 'n', 'Vendría del latín lavare{t}, que es lavar. Se usaba para perfumar el agua del baño{bano} y la ropa limpia{ropa}.'),
 ('provenza', '', 'n', 'Hoy su lugar más famoso es Provenza{t}, en el sur de Francia: kilómetros de surcos morados{surcos}.'),
 ('turistas', '', 'n', 'Los campos florecen entre junio y julio{t}, y llegan turistas de todo el mundo{turistas} solo para verlos.'),
 ('altura', '', 'n', 'Pero la lavanda verdadera es delicada{t}: crece mejor en lo alto{alto}, arriba de unos 700 metros{metros}.'),
 ('hibrido', '', 'n', 'Para sembrar más abajo{t}, se extendió un híbrido: el lavandín{lavandin}, cruza de lavanda verdadera y espliego{espliego}.'),
 ('esquejes', '', 'n', 'El lavandín no da semillas que sirvan{t}: sus plantas salen de esquejes{esquejes}, como si fueran clones{clones}.'),
 ('aceite', '', 'n', 'Pero da mucho más aceite{t}, y por eso es el que más se siembra{siembra}. El de la verdadera es más fino{fino} y más caro{caro}: el favorito de la perfumería fina{fina}.'),
 ('cosecha', '', 'n', 'Se cosecha en pleno verano{t}, y se destila con vapor{vapor} casi enseguida{enseguida}, para que no pierda su olor.'),
 ('usos', '', 'n', 'Está en jabones{t}, detergentes{detergentes}, velas, y en los perfumes de barbería{barberia}, junto a la cumarina del haba tonka{tonka}.'),
 ('final', '', 'n', 'Así que si tu detergente huele a lavanda{t}, lo más probable es que sea lavandín{lavandin}... la lavanda que nace de un esqueje{esqueje}.'),
]
DICHO = {'700': 'setecientos', 'lavare': 'lavare'}
DURA = '1:06'
VE = ['Mata de lavanda, tina con agua y la palabra «lavar»', 'Baños antiguos: «lavare», tina y camisa limpia', 'Campos de Provenza al atardecer', 'Calendario JUN → JUL y una cámara de turista', 'Montañas: la lavanda verdadera sube arriba de la línea de 700 m', 'Verdadera + espliego = lavandín', 'Semilla tachada, tijeras y plantas iguales «como clones»', 'Gotas de aceite: lavandín (mucho) vs. verdadera (fina y cara)', 'Destilería: sol, lavanda y alambique con vapor', 'Jabón, detergente, vela, poste de barbería y haba tonka', 'Detergente en el campo de lavanda: «lavandín»']
VOZ = ('es-MX-DaliaNeural', '+5%', '+0Hz')   # voz más ágil para la versión dinámica
PAUSA = 0.3
RITMO = True
