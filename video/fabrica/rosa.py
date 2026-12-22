"""Pieza por pieza 3: cómo le sacan el olor a una rosa (destilación por arrastre de vapor).
Datos: los pétalos se destilan con vapor; el vapor se condensa en un serpentín enfriado; el aceite esencial flota y se
separa en un vaso florentino; el agua que queda es agua de rosas (cosmética y repostería). Para 1 kg de aceite de rosa
(Rosa damascena) se citan de 3 a 5 toneladas de pétalos, recolectados a mano de madrugada. Mucha "rosa" en perfumería
es sintética o reconstruida.
"""
N = 3
TITULO = "El olor de una rosa, pieza por pieza"
SALIDA = "fabrica-03-olor-de-rosa.mp4"
ESCENA = "fab_rosa.js"
BEATS = [
 ("gancho", "EL OLOR DE UNA ROSA", "n", "Para tu perfume de rosa{rosa}, alguien le sacó el olor a miles de flores{t}. Así se hace."),
 ("hervir", "VAPOR", "n", "Si hierves pétalos{petalos} en agua, el olor se va... en el vapor{t}."),
 ("escapa", "SE ESCAPA", "r", "Pero si el vapor se escapa{t}, pierdes el olor."),
 ("alambique", "EL ALAMBIQUE", "n", "Entonces tapas la olla{tapa} y le conectas un tubo{tubo}. Eso es un alambique{t}."),
 ("gas", "SIGUE SIENDO GAS", "r", "Pero el vapor sigue siendo gas{t}."),
 ("serpentin", "EL SERPENTÍN", "n", "Entonces el tubo da vueltas dentro de agua fría{t}, y el vapor se vuelve gotas{gotas}, como cuando escurre la tapa de la olla{olla}."),
 ("aceite", "ACEITE ESENCIAL", "n", "Sale agua{agua}... con unas gotitas de aceite flotando{flota}. Ese es el aceite esencial{t}."),
 ("separador", "SEPARADOR", "n", "Un vaso especial{t} los separa: el aceite se queda arriba{arriba}, y el agua sale por abajo{abajo}."),
 ("aguarosa", "AGUA DE ROSAS", "n", "Y esa agua no se tira: es el agua de rosas{t} que se usa en la cara{cara} y en postres{postres}."),
 ("toneladas", "3 A 5 TONELADAS", "r", "Pero aquí viene lo fuerte{fuerte}: para un solo kilo de aceite{kilo}, se necesitan entre tres y cinco toneladas de pétalos{t}."),
 ("mano", "A MANO", "n", "Y se cortan a mano{t}, de madrugada{madrugada}, cuando la flor huele más."),
 ("caro", "$$$", "n", "Por eso un kilo de aceite de rosa cuesta miles de dólares{t}... y muchos perfumes usan rosa hecha en laboratorio{lab}."),
 ("final", "CONTINUARÁ", "n", "Pero hay flores que no aguantan el calor{calor}, como el jazmín. Esa es otra historia{t}."),
]
DICHO = {}
