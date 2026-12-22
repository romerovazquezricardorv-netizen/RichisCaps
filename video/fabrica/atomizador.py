"""Pieza por pieza 1: el atomizador de tu perfume.
Datos: los atomizadores antiguos usaban una perilla de hule que soplaba aire sobre un tubo (principio de Venturi);
las bombas modernas tienen pistón, resorte, válvula de bola, tubo buzo y una boquilla con cámara de remolino;
la mayoría se engargolan (prensan) al cuello del frasco.
"""
N = 1
TITULO = "El atomizador, pieza por pieza"
SALIDA = "fabrica-01-atomizador.mp4"
ESCENA = "fab_atomizador.js"
BEATS = [
 ("gancho", "PIEZA POR PIEZA", "n", "Tu perfume esconde una bomba{bomba} diminuta. Vamos a armarla pieza por pieza{t}."),
 ("popote", "UN ATOMIZADOR", "n", "Si soplas fuerte sobre un popote{popote} metido en el perfume, el líquido sube{sube} y sale volando en gotitas{gotas}. Ya tienes un atomizador{t}."),
 ("soplar", "¿SOPLAR?", "r", "Pero soplar cada vez{t}... te deja sin aire{mareo}."),
 ("perilla", "LA PERILLA", "n", "Entonces le pones una perilla{t} de hule: la aprietas{aprieta} y sopla por ti{antes}."),
 ("aire", "ENTRA AIRE", "r", "Pero así entra aire{t} al frasco, y lo echa a perder{echa}."),
 ("bomba", "LA BOMBA", "n", "Entonces cierras el frasco con una bomba{t}: un pistoncito{piston} que, al bajar, empuja{empuja} el líquido."),
 ("regresa", "SE REGRESA", "r", "Pero al soltar el botón{suelta}, el líquido se regresa{t}."),
 ("valvula", "LA VÁLVULA", "n", "Entonces una bolita de acero{bolita} tapa el paso, como{puerta} puerta que abre hacia un solo lado: la válvula{t}."),
 ("resorte", "EL RESORTE", "n", "Y para que el botón suba solito{sube}, un resorte{t}."),
 ("abajo", "¿Y EL LÍQUIDO?", "r", "Pero el perfume está hasta abajo{t}..."),
 ("tubo", "EL TUBO", "n", "Entonces un tubo{t} hasta el fondo. Lo cortan un poco largo, por eso se ve chueco{chueco}: así siempre toca el fondo{fondo}."),
 ("boquilla", "LA BOQUILLA", "n", "Y arriba, la boquilla{t}: unos canalitos lo hacen girar como remolino{remolino}, y un hoyito diminuto lo rompe en gotitas{gotas}."),
 ("afloja", "SE AFLOJA", "r", "Pero si solo la enroscas, se afloja{t} y gotea{gotea}."),
 ("engargolado", "ENGARGOLADO", "n", "Entonces una máquina{maquina} la prensa al cuello{t}. Por eso no la puedes quitar{quitar}."),
 ("final", "MENOS DE 1 SEGUNDO", "n", "Y todo esto trabaja{todo} en menos de un segundo{t}, cada vez que te pones perfume. ¿Qué armamos ahora?"),
]
DICHO = {}
