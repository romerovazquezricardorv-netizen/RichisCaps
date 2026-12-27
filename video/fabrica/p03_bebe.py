"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x03_bebe.py: mismo guion, misma voz."""
from fabrica.x03_bebe import *  # noqa: F401,F403
from fabrica.x03_bebe import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p03_bebe.js"
