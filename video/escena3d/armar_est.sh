#!/bin/bash
# Arma una escena de los videos de estilos: estilo + fab/base.js + est/estilos.js + est/comun.js + partes_est/<n>.js + est/fin.js
set -e
cd "$(dirname "$0")"
n=$1
estilo=$(cd .. && python3 -c "import importlib,sys; sys.path.insert(0,'.'); print(importlib.import_module('fabrica.$n').ESTILO)")
{ echo "// Escena generada con armar_est.sh. No editar a mano: se edita partes_est/$n.js"
  echo "const ESTILO = '$estilo';"
  cat fab/base.js est/estilos.js est/comun.js partes_est/$n.js est/fin.js; } > est_$n.js
node --check est_$n.js
