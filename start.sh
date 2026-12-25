#!/bin/sh
# 関西鉄道博物館（仮）起動スクリプト（Linux / macOS）
cd "$(dirname "$0")" || exit 1
python3 -m http.server 8000 >/dev/null 2>&1 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null' INT TERM EXIT
sleep 1
xdg-open http://localhost:8000 >/dev/null 2>&1 || open http://localhost:8000 >/dev/null 2>&1
echo "関西鉄道博物館（仮）: http://localhost:8000"
echo "終了するには Ctrl+C を押してください。"
wait $SERVER_PID
