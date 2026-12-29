"""La bergamota: el cítrico que abre tus perfumes (estilo lujo; lugares: costa de Calabria al atardecer, huerto, cocina inglesa).

Datos y fuentes:
- Bergamota: Citrus bergamia, parecida a una naranja verde-amarilla, muy agria y amarga (casi no se come fresca).
- Calabria, sobre todo la provincia de Reggio Calabria (de Scilla a Monasterace, en la «punta de la bota»), produce
  alrededor del 80 % (algunas fuentes dicen hasta 90 %) de la bergamota del mundo. El Consorcio del Bergamoto atribuye
  la calidad a su microclima. (CBC 2024; SCMP; Univ. de Reggio Calabria)
- El aceite esencial está en glándulas de la cáscara (flavedo) y se obtiene por expresión (raspado/prensado en frío).
- El té Earl Grey es té negro aromatizado con aceite de bergamota.
- Etimología discutida: de la ciudad de Bérgamo o del turco «beg armudu» («pera del señor»).
- También hay cultivos en Costa de Marfil, Argentina y Brasil, pero mucho menores.
- En Calabria se usa en mermeladas, dulces y licores.
- Cosecha de noviembre a marzo, aprox.
- Por ser tan volátil y fresca, es de las notas más usadas en la salida de los perfumes.
"""
N = 4
TITULO = 'La bergamota: el cítrico que abre tus perfumes'
SALIDA = 'lujo-04-bergamota.mp4'
ESCENA = "lujo_l04_bergamota.js"
ESTILO = 'lujo'
MUSICA = 'marimba'
BEATS = [
 ('gancho', '', 'n', 'Muchísimos perfumes empiezan con el mismo cítrico{t}, y casi todo sale de un pedacito de costa{costa} en el sur de Italia.'),
 ('fruta', '', 'n', 'Es la bergamota{t}: parece una naranja verde{naranja}, pero es tan agria y amarga{amarga} que casi nadie se la come.'),
 ('calabria', '', 'n', 'Alrededor del ochenta por ciento{t} del mundo crece en Reggio Calabria{reggio}, en la punta de la bota de Italia{bota}.'),
 ('clima', '', 'n', 'Ahí tiene mar{mar}, sol{t} y un clima suave{suave}. Sus productores dicen que ese microclima{micro} es su secreto. Hay cultivos en otros países{otros}, pero Calabria sigue mandando.'),
 ('cascara', '', 'n', 'El aceite no está en el jugo{t}: está en la cáscara{cascara}, en bolsitas diminutas{bolsas} que se revientan al rasparla{raspar}.'),
 ('te', '', 'n', 'Y si has tomado té Earl Grey{t}, ya la probaste{probaste}: es té negro con aceite de bergamota{aceite}.'),
 ('nombre', '', 'n', 'Su nombre tiene dos versiones{t}: la ciudad italiana de Bérgamo{bergamo}, o una palabra turca que significa pera del señor{pera}.'),
 ('cosecha', '', 'n', 'Se cosecha en invierno{t}, más o menos de noviembre a marzo{meses}, cuando la cáscara está llena de aceite{llena}.'),
 ('cocina', '', 'n', 'En Calabria también la usan en la cocina{t}: en mermeladas{mermelada}, dulces y licores{licor}.'),
 ('perfume', '', 'n', 'En el perfume, es lo primero que hueles{t}: ese brillo fresco{fresco}, entre limón y flor{flor}.'),
 ('final', '', 'n', 'Así que la próxima vez que un perfume te huela a fresco{t}, piensa en esa costa italiana{costa} y su naranja amarga{naranja}.'),
]
DICHO = {'Earl': 'Erl', 'Grey': 'Grei'}
DURA = '1:07'
VE = ['Costa italiana al atardecer: frascos y la bergamota', 'La fruta de cerca: «¿naranja verde?», «agria y amarga»', '«80 %» y la bota de Italia con Reggio Calabria marcado', 'Costa: tarjetas de mar, sol y clima suave; medalla «microclima»; otros países', 'Cocina de azulejos: media bergamota, lupa sobre la cáscara y gotitas', 'Taza de té Earl Grey y una gota de aceite de bergamota', 'Tarjetas: Bérgamo (Italia) o «pera del señor»', 'Huerto de cítricos: calendario NOV → MAR y canasta', 'Mermelada, dulces y licor de bergamota', 'Frasco con aroma fresco, tarjetas de limón y flor', 'Atardecer en la costa con el frasco y la bergamota']
VOZ = ('es-MX-DaliaNeural', '+5%', '+0Hz')   # voz más ágil para la versión dinámica
PAUSA = 0.3
RITMO = True
