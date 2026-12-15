#!/bin/bash
# Arma una escena de motion graphics (tanda 6): motor mg/base.js + plantillas mg/comun.js + partes_mg/<nombre>.js
# Uso: ./armar_mg.sh <nombre>   (genera <nombre>.js)
set -e
cd "$(dirname "$0")"
n=$1
{ echo "// Escena generada con armar_mg.sh (motion graphics). No editar a mano: se edita partes_mg/$n.js"
  cat mg/base.js mg/comun.js partes_mg/$n.js; echo "window.ready = true;"; } > $n.js
node --check $n.js
