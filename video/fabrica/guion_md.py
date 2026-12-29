"""Genera el guion para CapCut de un módulo: python3 fabrica/guion_md.py <modulo> <archivo.md> <estilo legible> <n de total>"""
import importlib, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mod, dst, estilo, pos = sys.argv[1:5]
M = importlib.import_module(f"fabrica.{mod}")
limpio = lambda t: re.sub(r"\{\w+\}", "", t)
txt = [limpio(b[3]) for b in M.BEATS]
L = [f"# Guion para CapCut: «{M.TITULO}»", "", f"Estilo de animación: **{estilo}** (video {pos}).", "",
     f"Pega el **texto corrido** en CapCut (Texto → Texto a voz → Nandez). Léelo natural, sin énfasis exagerado: las pausas salen solas de las comas, los puntos y los puntos suspensivos. Duración del video: alrededor de {getattr(M, 'DURA', '1:05')}.", ""]
if M.DICHO:
    L += ["**Pronunciación:** " + "; ".join(f"«{k}» se lee «{v}»" for k, v in M.DICHO.items()) + ". Si Nandez lo lee raro, escríbelo así en CapCut.", ""]
L += ["## Texto corrido (para pegar en CapCut)", "", " ".join(txt), ""]
VE = getattr(M, "VE", None)   # estilo lujo: sin títulos, se describe lo que se ve
if VE:
    L += ["## Qué se ve en cada parte", "", "| # | Texto | Lo que se ve |", "|---|-------|--------------|"]
    for i, (t, v) in enumerate(zip(txt, VE), 1): L.append(f"| {i} | {t} | {v} |")
else:
    L += ["## Título que sale en cada parte", "", "| # | Texto | Título arriba |", "|---|-------|---------------|"]
    for i, (b, t) in enumerate(zip(M.BEATS, txt), 1):
        L.append(f"| {i} | {t} | **{b[1]}**{' (en rojo)' if b[2] == 'r' else ''} |")
L += ["", "## Al devolverme la voz", "", "Mándame el audio de Nandez (480p/25 fps sirve). Lo alineo con las animaciones y te regreso el video a 1080p/60 fps.", ""]
open(dst, "w").write("\n".join(L))
print(dst)
