"""Limón y sol (estilo escultura).
Datos: fitofotodermatitis: furocumarinas (psoralenos) del limón/lima y otras plantas (apio, perejil, higo) se activan con luz UVA en la piel: enrojecimiento, ampollas e hiperpigmentación que dura semanas o meses. No es alergia. La bergamota contiene bergapteno; perfumes con bergamota en el cuello + sol causaban la «dermatitis de berloque» (manchas en forma de dije colgante). Hoy se usa bergamota sin furocumarinas (FCF) y la IFRA limita las furocumarinas en perfumes.
"""
N = 4
TITULO = 'El limón con sol te puede quemar'
SALIDA = 'escultura-04-limon-y-sol.mp4'
ESCENA = "est_x04_limon.js"
ESTILO = 'escultura'
MUSICA = 'marimba'
BEATS = [
 ('gancho', 'LIMÓN + SOL', 'r', 'Exprimir limones en la playa{playa} te puede dejar una quemadura{t}.'),
 ('manchas', 'MANCHAS', 'n', 'Primero se pone rojo{rojo}, a veces salen ampollas{ampollas}, y luego quedan manchas cafés{t} que tardan meses en irse.'),
 ('nombre', 'QUEMADURA DE LIMÓN', 'n', 'Se llama fitofotodermatitis{t}: planta, más luz, más piel{luz}.'),
 ('culpa', 'FUROCUMARINAS', 'n', 'La culpa es de unas moléculas del limón, las furocumarinas{t}, que el sol activa sobre tu piel{sol}.'),
 ('alergia', 'NO ES ALERGIA', 'n', 'No es alergia{t}: le puede pasar a cualquiera que se ponga jugo y luego se asolee{cualquiera}.'),
 ('otras', 'NO SOLO EL LIMÓN', 'n', 'Y no solo el limón: también la lima, el apio{apio}, el perejil{t}... y la bergamota{berga}.'),
 ('margarita', 'EN LA PLAYA', 'n', 'En inglés hasta le dicen quemadura de margarita{t}, por el limón de los cocteles en la playa{coctel}.'),
 ('bergamota', 'BERGAMOTA', 'n', 'La bergamota es un cítrico italiano{t} que está en muchísimos perfumes{perfumes}.'),
 ('cuello', 'MANCHAS EN EL CUELLO', 'r', 'Hace un siglo, quien se ponía perfume en el cuello y salía al sol{sol} terminaba con manchas como gotitas colgando{t}.'),
 ('berloque', 'BERLOQUE', 'n', 'Por eso le dijeron dermatitis de berloque{t}: un berloque es un dije{dije}, como los de las pulseras.'),
 ('hoy', 'HOY: FILTRADA', 'n', 'Hoy la bergamota de los perfumes viene filtrada{t}: le quitan la molécula que reacciona con el sol{quita}.'),
 ('reglas', 'HAY REGLAS', 'n', 'Y la industria tiene reglas{t} que limitan cuánto de esas moléculas puede llevar un perfume{limite}.'),
 ('final', 'OJO AL SOL', 'n', 'Aun así, lávate las manos después de exprimir limones{manos}... y no te asolees con jugo en la piel{t}. ¿Sabías esto?'),
]
DICHO = {}
