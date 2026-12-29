#!/bin/bash
# Arma una escena del estilo «lujo» (ilustración 2D oscura y dorada): lujo/base.js + partes_lujo/<id>.js -> lujo_<id>.js
# Uso: ./armar_lujo.sh <id>
set -e
cd "$(dirname "$0")"
n=$1
{ echo "// Escena generada con armar_lujo.sh. No editar a mano: se edita partes_lujo/$n.js"
  cat lujo/base.js lujo/lugares.js partes_lujo/$n.js; echo "window.ready = true;"; } > lujo_$n.js
node --check lujo_$n.js
