"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x01_espacio.py: mismo guion, misma voz."""
from fabrica.x01_espacio import *  # noqa: F401,F403
from fabrica.x01_espacio import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p01_espacio.js"
