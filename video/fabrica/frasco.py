"""Pieza por pieza 2: el frasco de vidrio.
Datos: la sílice pura funde a unos 1,700 °C; la sosa (carbonato de sodio) baja la temperatura de fusión, pero el vidrio
de sílice y sosa se disuelve en agua (silicato de sodio); la cal (óxido de calcio) lo estabiliza: vidrio sodocálcico,
fundido a unos 1,500 °C. Una gota de vidrio fundido va a un molde y se sopla con aire; luego se recuece en un túnel
(recocido) para quitar tensiones. Fondos gruesos = peso, estabilidad y apariencia de lujo. Inspección automática.
"""
N = 2
TITULO = "El frasco de vidrio, pieza por pieza"
SALIDA = "fabrica-02-frasco-de-vidrio.mp4"
ESCENA = "fab_frasco.js"
BEATS = [
 ("gancho", "ARENA", "n", "Tu frasco de perfume empezó siendo arena{t}. Así se convierte en vidrio."),
 ("calor", "1,700 °C", "n", "Si calientas arena muchísimo, se derrite y se vuelve vidrio{vidrio}. Pero necesitas más de mil setecientos grados{t}."),
 ("caro", "CARÍSIMO", "r", "Mantener ese fuego cuesta una fortuna{t}."),
 ("sosa", "LA SOSA", "n", "Entonces le agregas sosa{t}, que la derrite a menos temperatura, como la sal{sal} que derrite el hielo{hielo}."),
 ("disuelve", "SE DISUELVE", "r", "Pero ese vidrio se disuelve con el agua{agua}, poquito a poco{t}."),
 ("cal", "LA CAL", "n", "Entonces le pones cal{t}, que lo vuelve duro y resistente{duro}."),
 ("gota", "LA GOTA", "n", "Todo se derrite en un horno{horno} a unos mil quinientos grados, y cae una gota{t} de vidrio al rojo vivo."),
 ("molde", "EL MOLDE", "n", "La gota entra a un molde{t}, y aire a presión{aire} la infla como un globo{globo}."),
 ("truena", "SE TRUENA", "r", "Pero si lo dejas enfriar así nomás, se truena{t}: por fuera se enfría rápido{fuera}, y por dentro no{dentro}."),
 ("recocido", "EL RECOCIDO", "n", "Entonces lo pasan por un túnel caliente{tunel} que lo enfría despacito. Se llama recocido{t}."),
 ("fondo", "EL FONDO", "n", "¿Y ese fondo tan grueso{t}? Hace que el frasco pese en tu mano{mano}, se vea lujoso{lujo} y no se voltee{voltea}."),
 ("revision", "REVISIÓN", "n", "Al final, cámaras y luces revisan{t} cada frasco buscando burbujas{burbuja} o grietas."),
 ("final", "ARENA + FUEGO", "n", "Arena, sosa, cal{trio}... y mucho fuego{t}. Eso es tu frasco. ¿Qué otra pieza quieres que armemos?"),
]
DICHO = {}
