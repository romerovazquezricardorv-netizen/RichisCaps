#!/bin/bash
# Arma una escena de los videos de estilos: estilo + fab/base.js + est/estilos.js + est/comun.js + partes_est/<n>.js + est/fin.js
set -e
cd "$(dirname "$0")"
n=$1
estilo=$(cd .. && python3 -c "import importlib,sys; sys.path.insert(0,'.'); print(importlib.import_module('fabrica.$n').ESTILO)")
{ echo "// Escena generada con armar_est.sh. No editar a mano: se edita partes_est/$n.js"
  echo "const ESTILO = '$estilo';"
  extra=""; [ "$estilo" = escultura ] && extra="est/escultura.js est/esqueleto.js est/esc_props.js est/fisica3d.js"
  src=partes_est/$n.js; case $n in p[0-9]*) extra="$extra est/persona.js"; src=partes_est/x${n#p}.js;; esac   # versión con personas
  cat fab/base.js est/estilos.js est/comun.js $extra $src est/fin.js; } > est_$n.js
node --check est_$n.js
