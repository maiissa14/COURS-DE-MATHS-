#!/bin/bash
# verifier.sh <cours> <partie>   fabrique la page, puis dit : formules en erreur, et ce qui manque encore dans la partie
# verifier.sh <cours> tout       le contrôle final (téléphone, ordinateur, clavier) et des captures
set -e; ICI="$(cd "$(dirname "$0")" && pwd)"; cd "$ICI/../../.."; python3 "$ICI/construire.py" "$1"; python3 systeme/outils/construire_catalogue.py _site >/dev/null
T=$(mktemp -d); PORT=$((8300+RANDOM%500)); (cd _site && exec python3 -m http.server $PORT >/dev/null 2>&1) & SRV=$!; trap 'kill $SRV' EXIT; sleep 1
export PAGE=http://localhost:$PORT/revisions/$1/; cd "$T"; [ "$2" = tout ] || { timeout 58 node "$ICI/controles/contenu.js" "$2"; exit; }
timeout 58 node "$ICI/controles/contenu.js" > a & A=$!; timeout 58 node "$ICI/controles/navigation.js" 390 > b & B=$!; timeout 58 node "$ICI/controles/navigation.js" 900 > c & C=$!; timeout 58 node "$ICI/controles/clavier.js" > d & D=$!
wait $A $B $C $D || true; grep -hv '^ok' a b c d; echo "captures : $T"
