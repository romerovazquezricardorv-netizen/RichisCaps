"""Pieza por pieza 5: el perfume desde cero (la fórmula).
Datos: los cítricos (notas de salida) se evaporan en minutos; las florales (corazón) duran horas; maderas, vainilla y
almizcles (fondo) son poco volátiles. El concentrado se diluye en alcohol; un eau de parfum suele llevar alrededor de
15-20 % de concentrado. Tras mezclar se deja macerar (reposar) semanas; luego se enfría por debajo de 0 °C y se filtra
para que no se enturbie.
"""
N = 5
TITULO = "El perfume desde cero, pieza por pieza"
SALIDA = "fabrica-05-perfume-desde-cero.mp4"
ESCENA = "fab_formula.js"
BEATS = [
 ("gancho", "DESDE CERO", "n", "¿Qué es un perfume, en realidad{real}? Vamos a armarlo desde cero{t}."),
 ("limon", "UN PERFUME", "n", "Si te pones una gota de aceite de limón{limon} en la muñeca{muneca}, ya tienes un perfume{t}."),
 ("sefue", "SE FUE", "r", "Pero a los quince minutos{reloj}... ya no huele. Se evaporó{t}."),
 ("corazon", "EL CORAZÓN", "n", "Entonces agregas algo que dure más: flores, como jazmín o rosa{flores}. Son las notas de corazón{t}."),
 ("horas", "TAMBIÉN SE VAN", "r", "Pero en unas horas{reloj}, también se van{t}."),
 ("fondo", "EL FONDO", "n", "Entonces agregas lo pesado: maderas{maderas}, vainilla{vainilla}, almizcle{almizcle}. Tardan muchísimo en evaporarse, y sostienen a los demás: las notas de fondo{t}."),
 ("piramide", "LA PIRÁMIDE", "n", "Arriba lo que se va primero{arriba}, abajo lo que se queda{queda}: la famosa pirámide{t}."),
 ("mancha", "MANCHA", "r", "Pero puro aceite es espeso{espeso} y mancha la ropa{t}."),
 ("alcohol", "EL ALCOHOL", "n", "Entonces lo diluyes en alcohol{t}, que se evapora rápido y lanza el olor al aire{aire}."),
 ("cuanto", "15-20 %", "n", "En un eau de parfum{edp}, más o menos del quince al veinte por ciento es esencia{t}. Lo demás, casi todo, es alcohol{resto}."),
 ("aspero", "HUELE ÁSPERO", "r", "Pero recién mezclado{mezcla}, huele áspero{t}."),
 ("reposo", "MACERACIÓN", "n", "Entonces lo dejas reposar semanas{semanas}, como el guisado que sabe mejor al otro día{guisado}. Se llama maceración{t}."),
 ("filtro", "FILTRADO", "n", "Al final lo enfrían bajo cero{frio} y lo filtran{t}, para que nunca se ponga turbio."),
 ("final", "TU PERFUME", "n", "Y ahora sí{ahora}: ya tienes tu perfume{t}. ¿Qué pieza quieres que armemos ahora?"),
]
DICHO = {"eau": "o", "parfum,": "parfán,", "parfum{edp},": "parfán,"}
