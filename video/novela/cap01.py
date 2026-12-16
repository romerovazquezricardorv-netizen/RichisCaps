"""Telenovela de perfumes — Capítulo 1: «Veneno de amor».
Cada TOMA = un clip de video (5 s aprox.) que se genera con IA (Higgsfield/Kling) a partir de PROMPT.
Las líneas de diálogo se dicen sobre esa toma.
"""
TITULO = "Veneno de amor"
CAPITULO = 1
SALIDA = "novela-01-veneno-de-amor.mp4"

# voz: (voz de Edge, tono, velocidad)
VOCES = {
    "NARRADOR": ("es-MX-JorgeNeural", "-12Hz", "-8%"),
    "POISON":   ("es-MX-DaliaNeural", "-10Hz", "-14%"),
    "ROSA":     ("es-US-PalomaNeural", "+14Hz", "+4%"),
    "CAPSULO":  ("es-US-AlonsoNeural", "-4Hz", "+0%"),
}

ESTILO = ("3D animated feature film style, Pixar-like soft render, glossy glass, shallow depth of field, "
          "cinematic lighting, vertical 9:16, no text, no logos")
ROSA = ("ROSA, a cute living perfume bottle: short round soft-pink glass body with pale pink liquid, round pearl-white cap, "
        "tiny pearl necklace, big gentle cartoon eyes with eyelashes, rosy cheeks, no arms or legs")
POISON = ("POISON, a diva villain living perfume bottle: round apple-shaped deep-purple glass body with purple liquid, "
          "small dark-gold cap shaped like an apple stem with one leaf, long eyelashes, arched eyebrows, sly smile, no arms or legs")
CAPSULO = ("DON CAPSULO, a living pill capsule waiter: glossy capsule body, top half red, bottom half white, big cartoon eyes, "
           "thin curled mustache, tiny black bow tie, small white-gloved cartoon arms holding a silver tray")
LUGAR = ("an elegant 1980s New York restaurant at night at tabletop scale: round table with white tablecloth, tiny glowing candle, "
         "crystal glasses, red velvet booths and warm lamps blurred behind, city lights through the window")

# (id, quién aparece, prompt de la toma, [(personaje, línea)], texto en pantalla extra)
TOMAS = [
    ("t01", "rosa", f"Slow push-in on {ROSA} sitting alone at a table in {LUGAR}. She looks calm and happy, candle flickering.",
     [("NARRADOR", "Nueva York, mil novecientos ochenta y cinco.")], None),
    ("t02", "", f"The brass-and-glass entrance door of {LUGAR} swings open and a thick glowing purple mist rolls in across the floor, dramatic.",
     [("NARRADOR", "Un restaurante elegante. Todo era tranquilo... hasta que llegó ella.")], None),
    ("t03", "poison", f"{POISON} glides out of a glowing purple mist onto the white tablecloth, eyebrows raised, like a diva making an entrance. Violet rim light.",
     [], None),
    ("t04", "rosa", f"Close-up of {ROSA} at the candlelit table, looking up surprised and talking, mouth moving.",
     [("ROSA", "¿Y tú quién eres?")], None),
    ("t05", "poison", f"Medium close-up, low angle, of {POISON} on the table, fluttering her eyelashes and talking seductively, a small swirl of purple mist puffs from her gold cap.",
     [("POISON", "Me llamo Poison. Me creó Dior, la casa francesa."), ("POISON", "Veneno... para los amigos.")], None),
    ("t06", "rosa", f"Fast dramatic telenovela zoom-in on the face of {ROSA}, she gasps with wide eyes as purple mist reaches her.",
     [("ROSA", "¡¿Veneno?!")], None),
    ("t07", "capsulo", f"{CAPSULO} walks up to the table coughing inside a purple cloud, the tray trembling, then talks formally, mouth moving. Background: {LUGAR}.",
     [("CAPSULO", "Señorita... su perfume llegó diez minutos antes que usted.")], None),
    ("t08", "poison", f"Close-up of {POISON} smiling proudly and talking, purple mist trailing behind her like a long veil.",
     [("POISON", "Se llama estela, querido. Y se queda cuando me voy.")], None),
    ("t09", "capsulo", f"{CAPSULO} hangs a blank white sign on the restaurant's glass entrance door with a serious face, then turns and talks. No letters on the sign.",
     [("CAPSULO", "Aquí no se fuma... y no se usa Poison.")], "NO FUMAR · NO POISON"),
    ("t10", "rosa", f"Close-up of {ROSA}, shocked, hands-free gasp, talking dramatically, telenovela zoom.",
     [("ROSA", "¡Te prohibieron!")], None),
    ("t11", "poison", f"{POISON} laughs confidently and talks, a spotlight turns on above her, purple mist swirling.",
     [("POISON", "¿Prohibida? Mejor. Ahora todos van a querer olerme.")], None),
    ("t12", "poison", f"{POISON} alone under a dramatic spotlight in {LUGAR}, purple mist around her, she slowly winks at the camera. Slow push-in.",
     [("NARRADOR", "Cuentan que algunos restaurantes sí pusieron letreros así..."),
      ("NARRADOR", "y Poison se volvió un éxito mundial.")], None),
    ("t13", "poison", f"Same shot: {POISON} under the spotlight holds a sly smile as the light slowly fades to black.",
     [("NARRADOR", "Continuará...")], "CONTINUARÁ..."),
]
GOLPES = ["t03", "t06", "t10", "t12"]
