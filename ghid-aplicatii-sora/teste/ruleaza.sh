#!/bin/bash
# Porneste aplicatia local si ruleaza toate testele, 6 deodata. Iesire 0 = totul bine.
# Are nevoie de node cu playwright si de python3.
cd "$(dirname "$0")" || exit 1
mkdir -p out
[ -d node_modules/ts-fsrs ] || npm i --no-save --no-package-lock --silent ts-fsrs@5.4.2 || exit 1  # referinta pentru planul de repetare (t4.js)
python3 -m http.server 8146 -d ../.. >/dev/null 2>&1 & srv=$!
trap 'kill $srv' EXIT
sleep 1
export APP_URL=http://localhost:8146/index.html
ls t[0-9]*.js [01][0-9]-*.js nav.js sw.js | xargs -P${PARALEL:-6} -I{} sh -c 'timeout 110 node {} > out/{}.log 2>&1; r=$?; echo "{} iesire $r, OK: $(grep -c ^OK out/{}.log)"; grep "^BUG\|^ESEC" out/{}.log; exit $r'
