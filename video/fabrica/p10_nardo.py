"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x10_nardo.py: mismo guion, misma voz."""
from fabrica.x10_nardo import *  # noqa: F401,F403
from fabrica.x10_nardo import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p10_nardo.js"
