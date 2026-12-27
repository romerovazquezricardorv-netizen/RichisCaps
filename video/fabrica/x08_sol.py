"""Ropa al sol (estilo escultura).
Datos: Pugliese et al. 2020 (Environmental Chemistry; Universidad de Copenhague): toallas secadas al sol afuera generaron aldehídos (pentanal, hexanal, heptanal, octanal, nonanal) y cetonas, ausentes en las secadas adentro o a la sombra; se necesitan luz UV y tela con agua líquida (fotoquímica). El nonanal (aldehído C-9) tiene olor fresco, floral-cítrico. Los aromas de detergente son fragancias diseñadas para pegarse a la tela, con almizcles «blancos» persistentes.
"""
N = 8
TITULO = 'Por qué la ropa secada al sol huele rico'
SALIDA = 'escultura-08-ropa-al-sol.mp4'
ESCENA = "est_x08_sol.js"
ESTILO = 'escultura'
MUSICA = 'pad'
BEATS = [
 ('gancho', 'ROPA AL SOL', 'n', '¿Por qué la ropa que se seca al sol huele tan rico{t}? Tiene explicación química{quimica}.'),
 ('toallas', 'EL EXPERIMENTO', 'n', 'Unos químicos de Dinamarca{t} secaron toallas en tres lugares: adentro{adentro}, a la sombra y al sol{sol}.'),
 ('solo', 'SOLO AL SOL', 'n', 'Solo las del sol soltaron un grupo especial de moléculas{t}.'),
 ('aldehidos', 'ALDEHÍDOS', 'n', 'Eran aldehídos{t} y cetonas{cetonas}: moléculas con olor fresco, a cítrico{citrico} y a flor.'),
 ('como', '¿CÓMO PASA?', 'n', 'La luz del sol pega en la tela mojada{t} y rompe moléculas que había ahí{rompe}, creando otras nuevas.'),
 ('agua', 'AGUA + LUZ', 'n', 'Y necesita las dos cosas: tela húmeda{humeda} y rayos de sol{t}. Si ya está seca, no pasa.'),
 ('ozono', 'EL AIRE AYUDA', 'n', 'Y según los autores, el ozono del aire también podría ayudar{t} a formar algunas de esas moléculas{moleculas}.'),
 ('perfume', 'EN PERFUMES', 'n', 'Lo interesante{t}: esos mismos aldehídos se usan en perfumería{perfumeria}.'),
 ('c9', 'ALDEHÍDO C9', 'n', 'Al nonanal los perfumistas le dicen aldehído C nueve{t}, y da esa sensación de ropa recién lavada{lavada}.'),
 ('detergente', 'OLOR A LIMPIO', 'n', 'Y el olor a limpio de tu detergente{t} no viene de lo limpio: es un perfume diseñado{disenado} para pegarse a la tela.'),
 ('almizcle', 'ALMIZCLES BLANCOS', 'n', 'Suele llevar almizcles blancos{t}, moléculas que se quedan días en la ropa{dias}.'),
 ('sabanas', 'SÁBANAS LIMPIAS', 'n', 'Por eso hay perfumes que huelen a sábanas limpias{t}: copian ese truco de aldehídos y almizcles{truco}.'),
 ('final', 'EL SOL ES GRATIS', 'n', 'Pero el sol te lo da gratis{t}. ¿Tú tiendes tu ropa al sol{tiendes}?'),
]
DICHO = {}
