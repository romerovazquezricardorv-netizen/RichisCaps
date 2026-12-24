"""Por qué con gripa la comida no sabe (estilo pizarra).
Datos: La lengua detecta dulce, salado, ácido, amargo y umami. Los 'sabores' como fresa o café se perciben por olfato retronasal (aire de la boca a la nariz por la parte de atrás). Con la nariz tapada se pierde. Prueba clásica de la gomita con nariz tapada. Perfumes gourmand: notas comestibles (vainilla, caramelo, café).
"""
N = 2
TITULO = 'Por qué con gripa la comida no sabe'
SALIDA = 'estilo-02-pizarra-gripa-y-sabor.mp4'
ESCENA = "est_e02_gripa.js"
ESTILO = 'pizarra'
MUSICA = 'pluck'
BEATS = [
 ('gancho', '¿SIN SABOR?', 'n', '¿Por qué cuando tienes gripa la comida no sabe a nada{t}? La culpa no es de tu lengua{lengua}.'),
 ('lengua', '5 SABORES', 'n', 'Tu lengua solo distingue cinco cosas{t}: dulce, salado, ácido, amargo y umami{umami}, que es el sabor del caldo.'),
 ('fresa', '¿Y LA FRESA?', 'r', 'Pero fresa no es ninguno de esos{t}. Ni chocolate, ni café{cafe}.'),
 ('nariz', 'LA NARIZ', 'n', 'Entonces, ¿quién los reconoce? Tu nariz{t}... pero por dentro.'),
 ('retro', 'POR DETRÁS', 'n', 'Cuando masticas, el aire sube por detrás de la boca{boca} hasta la nariz{t}. Se llama olfato retronasal{retro}.'),
 ('mezcla', 'LENGUA + NARIZ', 'n', 'Tu cerebro junta las dos señales{senales} y te hace creer que todo viene de la lengua{t}.'),
 ('gripa', 'TAPADA', 'r', 'Pero con gripa, la nariz está tapada{t}, y el aire no llega{nollega}.'),
 ('prueba', 'LA PRUEBA', 'n', 'Haz la prueba: tápate la nariz{tapa} y cómete una gomita{t}. Solo vas a sentir dulce{dulce}.'),
 ('suelta', '¡FRESA!', 'n', 'Ahora suelta la nariz{suelta}... y de golpe aparece el sabor{t}.'),
 ('gourmand', 'GOURMAND', 'n', 'Por eso hay perfumes que huelen a comida: vainilla, caramelo, café{cafe2}. Se llaman gourmand{t}.'),
 ('antojo', 'ANTOJO', 'n', 'Tu nariz los procesa igual que un postre{postre}, y por eso dan tanto antojo{t}.'),
 ('bebes', 'NARIZ DE CHEF', 'n', 'Por eso los chefs y los catadores huelen la comida antes de probarla{t}: la nariz trabaja primero{primero}.'),
 ('final', 'HUELE = SABE', 'n', 'Así que cuando algo sabe rico{t}, en buena parte lo estás oliendo{oliendo}. ¿Ya hiciste la prueba?'),
]
DICHO = {}
