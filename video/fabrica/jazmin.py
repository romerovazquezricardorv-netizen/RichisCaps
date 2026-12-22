"""Pieza por pieza 4: cómo se atrapa el olor del jazmín (enfleurage y extracción con solventes).
Datos: el jazmín no se destila bien (el calor daña su olor). Enfleurage: grasa fría sobre placas de vidrio (chassis),
flores cambiadas a diario durante semanas; la grasa perfumada es la pomada; se lava con alcohol y al evaporarlo queda el
absoluto. Hoy casi no se usa por costosa; se usa extracción con solventes (p. ej. hexano): da el concreto (ceroso) y, con
alcohol, el absoluto. Para 1 kg de absoluto de jazmín se citan millones de flores.
"""
N = 4
TITULO = "El olor del jazmín, pieza por pieza"
SALIDA = "fabrica-04-olor-de-jazmin.mp4"
ESCENA = "fab_jazmin.js"
BEATS = [
 ("gancho", "JAZMÍN", "n", "El jazmín{t} es de las flores más usadas en perfumería... y de las más difíciles de atrapar{atrapar}."),
 ("calor", "SE ARRUINA", "r", "Si lo hierves{hierve} como la rosa, su olor se arruina{t}: no aguanta el calor."),
 ("grasa", "GRASA", "n", "Entonces usas un truco antiguo: una capa de grasa{t} fría sobre un vidrio{vidrio}."),
 ("flores", "FLOR POR FLOR", "n", "Pones encima las flores{t}, una por una{una}. La grasa se queda con su olor{olor}, como la mantequilla que agarra el olor del refri{refri}."),
 ("marchita", "SE MARCHITAN", "r", "Pero en un día las flores se marchitan{t}."),
 ("semanas", "SEMANAS", "n", "Entonces las cambias por flores nuevas{nuevas}... todos los días, durante semanas{t}."),
 ("pomada", "LA POMADA", "n", "La grasa queda llena de olor{llena}. Se llama pomada{t}."),
 ("alcohol", "EL ALCOHOL", "n", "Pero nadie se quiere poner grasa{grasa}. Entonces la lavas con alcohol{t}, que se lleva el olor y deja la grasa{deja}."),
 ("absoluto", "EL ABSOLUTO", "n", "Evaporas el alcohol{evapora}, y queda una esencia espesa y muy concentrada{espesa}: el absoluto{t}."),
 ("carisimo", "CARÍSIMO", "r", "Pero tanta mano de obra lo hacía carísimo{t}. Esta técnica se llama enfleurage{enf}, y hoy casi no se usa{nouse}."),
 ("solvente", "SOLVENTES", "n", "Hoy las flores se lavan en tanques con un solvente{t}, que atrapa el olor en horas{horas}, no en semanas."),
 ("concreto", "EL CONCRETO", "n", "Queda una pasta cerosa{pasta}: el concreto{t}. Y de ahí, con alcohol, otra vez el absoluto{abs}."),
 ("final", "MILLONES DE FLORES", "n", "Para un solo kilo de absoluto{kilo}... se necesitan millones de flores{t}. ¿Cuál armamos después?"),
]
DICHO = {"enfleurage": "anfloráge", "enfleurage,": "anfloráge,"}
