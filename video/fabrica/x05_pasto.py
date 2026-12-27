"""Pasto cortado (estilo escultura).
Datos: al dañarse una hoja se liberan en segundos los volátiles de hoja verde (GLV), como (Z)-3-hexenol («alcohol de hoja») y (Z)-3-hexenal. Las plantas vecinas los detectan y preparan defensas; también atraen enemigos naturales de los herbívoros, como avispas parasitoides que atacan orugas. El cis-3-hexenol se usa en perfumería para notas verdes y en saborizantes; el acorde de hoja de tomate es un clásico verde en perfumería.
"""
N = 5
TITULO = 'El olor a pasto cortado es un grito de auxilio'
SALIDA = 'escultura-05-pasto-cortado.mp4'
ESCENA = "est_x05_pasto.js"
ESTILO = 'escultura'
MUSICA = 'pluck'
BEATS = [
 ('gancho', 'PASTO RECIÉN CORTADO', 'n', 'Ese olor tan rico a pasto recién cortado{t}... para el pasto es un grito de auxilio{auxilio}.'),
 ('herida', 'UNA HERIDA', 'r', 'Cuando una hoja se rompe{rompe}, en segundos suelta un chorro de moléculas{t}.'),
 ('hoja', 'ALCOHOL DE HOJA', 'n', 'La más famosa se llama cis tres hexenol{t}, y le dicen alcohol de hoja{hoja}.'),
 ('vecinas', 'AVISO A LAS VECINAS', 'n', 'Las plantas de al lado lo huelen{t} y se preparan para defenderse{defensa}.'),
 ('avispas', 'LLAMAN REFUERZOS', 'n', 'Y ese olor atrae a unas avispitas{t} que atacan a las orugas{oruga} que se están comiendo la planta.'),
 ('quimica', 'SIN PATAS', 'n', 'Y todo pasa rapidísimo{t}: la planta no puede huir, así que se defiende con química{quimica}.'),
 ('domingo', 'A NOSOTROS', 'n', 'A nosotros nos huele a fresco{t}, a jardín, a domingo{domingo}.'),
 ('verde', 'NOTA VERDE', 'n', 'En perfumería, esa misma molécula es clave para las notas verdes{t}.'),
 ('pizca', 'UNA PIZCA', 'n', 'Una pizquita da frescura de hoja recién cortada{t}; de más, huele a ensalada{ensalada}.'),
 ('sabor', 'EN TU COMIDA', 'n', 'También se usa en sabores{t}: ayuda a que algo sepa a fruta fresca{fruta}.'),
 ('tomate', 'HOJA DE TOMATE', 'n', 'Y el olor de las hojas de una mata de tomate{t}, verde e intenso{intenso}, también lo copian los perfumistas.'),
 ('jardin', 'PERFUMES VERDES', 'n', 'Hay perfumes que huelen a tallo y a hoja{t}, como recién cortados del jardín{jardin}.'),
 ('fresco', 'TU PERFUME FRESCO', 'n', 'Así que tu perfume fresco{t} puede llevar, en el fondo, la alarma de una planta herida{alarma}.'),
 ('final', 'UN GRITO VERDE', 'n', 'La próxima vez que huelas pasto cortado{t}, piensa que es una planta pidiendo ayuda{ayuda}. ¿Lo sabías?'),
]
DICHO = {}
