"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x07_mosquito.py: mismo guion, misma voz."""
from fabrica.x07_mosquito import *  # noqa: F401,F403
from fabrica.x07_mosquito import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p07_mosquito.js"
