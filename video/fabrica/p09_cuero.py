"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x09_cuero.py: mismo guion, misma voz."""
from fabrica.x09_cuero import *  # noqa: F401,F403
from fabrica.x09_cuero import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p09_cuero.js"
