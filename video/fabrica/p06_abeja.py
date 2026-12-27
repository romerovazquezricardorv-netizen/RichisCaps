"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x06_abeja.py: mismo guion, misma voz."""
from fabrica.x06_abeja import *  # noqa: F401,F403
from fabrica.x06_abeja import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p06_abeja.js"
