#!/bin/sh
# shot.sh — لقطات شاشة حقيقية بكروم بلا واجهة (للتوثيق والفحص البصري).
# الاستخدام: sh shot.sh 18 ar  → /tmp/s18ar.png
S="$1"; L="${2:-ar}"
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --virtual-time-budget=3500 --window-size=1400,1200 \
  --screenshot="/tmp/s${S}${L}.png" \
  "file://$(pwd)/Aviation-Lab.html?station=${S}&lang=${L}"
