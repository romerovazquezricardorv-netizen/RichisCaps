#!/bin/bash
# Arma una escena «pieza por pieza»: fab/base.js + partes_fab/<nombre>.js + fab/fin.js -> fab_<nombre>.js
set -e
cd "$(dirname "$0")"
n=$1
{ echo "// Escena generada con armar_fab.sh. No editar a mano: se edita partes_fab/$n.js"
  echo "const ESTILO = 'fab';"
  cat fab/base.js partes_fab/$n.js fab/fin.js; } > fab_$n.js
node --check fab_$n.js
