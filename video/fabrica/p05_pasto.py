"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x05_pasto.py: mismo guion, misma voz."""
from fabrica.x05_pasto import *  # noqa: F401,F403
from fabrica.x05_pasto import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p05_pasto.js"
