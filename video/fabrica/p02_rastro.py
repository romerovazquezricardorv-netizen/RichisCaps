"""Versión con personas (en lugar de frascos y píldoras) de fabrica/x02_rastro.py: mismo guion, misma voz."""
from fabrica.x02_rastro import *  # noqa: F401,F403
from fabrica.x02_rastro import SALIDA as _S
SALIDA = _S.replace('escultura-', 'personas-')
ESCENA = "est_p02_rastro.js"
