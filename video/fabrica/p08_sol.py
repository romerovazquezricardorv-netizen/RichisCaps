"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x08_sol.py: mismo guion, misma voz."""
from fabrica.x08_sol import *  # noqa: F401,F403
from fabrica.x08_sol import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p08_sol.js"
