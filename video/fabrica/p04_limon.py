"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x04_limon.py: mismo guion, misma voz."""
from fabrica.x04_limon import *  # noqa: F401,F403
from fabrica.x04_limon import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p04_limon.js"
