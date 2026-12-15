"""Ajustes comunes de los videos de motion graphics (tanda 6): todo lo visual (textos, subtítulos,
transiciones y el regalo del gancho) se dibuja en el navegador; aquí solo se mezclan cuadros y audio."""
COMPOSICION = "mg"
SELLO_ESTILO = ""
TRANSICIONES = False
SOPLIDOS = False
BARRA = False
MUSICA = "energica"
PILDORAS = {}
SELLOS = []
DIVIDIDO = []


def efectos_auto(segs, extra=()):
    """Un sonido suave al inicio de cada dato y un 'ding' cuando se menciona y se abre el regalo."""
    out = []
    for nombre, s in segs.items():
        cues = s["cues"]
        if nombre.startswith("dato"):
            out.append((s["start"] + 0.05, "pop", None))
        for c, tipo in (("regalo", "ding"), ("regalo2", "golpe")):
            if c in cues:
                out.append((cues[c], tipo, None))
    for e, k, tipo in extra:
        if e in segs and k in segs[e]["cues"]:
            out.append((segs[e]["cues"][k], tipo, 1 if tipo == "tin" else None))
    return out
