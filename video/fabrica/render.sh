#!/bin/bash
# Render completo de un video «pieza por pieza»: escena 3D a 60 fps + audio -> video/<SALIDA>
# Uso: fabrica/render.sh <video> [fps]
set -e
cd "$(dirname "$0")/.."
n=$1; fps=${2:-60}
salida=$(python3 -c "import sys; sys.path.insert(0,'.'); import importlib; print(importlib.import_module('fabrica.$n').SALIDA)")
escena3d/armar_fab.sh $n
b=build/fab_$n
total=$(python3 -c "import json; print(json.load(open('$b/timeline.json'))['total'])")
cuadros=$(python3 -c "import math; print(math.ceil($total*$fps))")
rm -rf $b/frames
ESCENA_QUERY="escena=fab_$n.js&tl=/$b/timeline.json" node render.mjs $b/frames $cuadros $fps 4 2>&1 | grep -v "GPU stall" | tail -1
ffmpeg -v error -y -framerate $fps -i $b/frames/%05d.jpg -i $b/audio.wav -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ${SALIDA_OVERRIDE:-$salida}
rm -rf $b/frames
echo "listo: ${SALIDA_OVERRIDE:-$salida}"
