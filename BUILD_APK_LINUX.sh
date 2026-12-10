#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo 'Instale Node.js LTS.'; exit 1; }
command -v npm >/dev/null || { echo 'npm nao encontrado.'; exit 1; }
[ -d node_modules ] || npm install
[ -d android ] || npx cap add android
node scripts/copy-web.js
npx cap sync android
cd android
./gradlew assembleDebug
printf '\nAPK gerado em: %s/android/app/build/outputs/apk/debug/app-debug.apk\n' "$(pwd | sed 's#/android$##')"
