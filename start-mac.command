#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo "需要先安装 / 먼저 설치해 주세요: https://nodejs.org"; read -r; exit 1; fi
node server.js
