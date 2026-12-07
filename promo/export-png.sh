#!/usr/bin/env bash
set -euo pipefail

# 一鍵將「單張大字精煉版」與「4 張 IG/FB 輪播版」全數匯出為 2160x2700 (2x Retina 4:5) 高解析度 PNG
# 適用平台：LINE、Facebook、Instagram

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_DIR="$SCRIPT_DIR/out"
mkdir -p "$OUT_DIR"

CHROME_BIN=""
for candidate in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  "/Applications/Arc.app/Contents/MacOS/Arc"
do
  if [ -x "$candidate" ]; then
    CHROME_BIN="$candidate"
    break
  fi
done

if [ -z "$CHROME_BIN" ]; then
  echo "⚠️ 未偵測到 Chrome / Brave / Edge / Arc，改為開啟 promo 資料夾。"
  open "$SCRIPT_DIR"
  exit 1
fi

render_card() {
  local html_path="$1"
  local png_path="$2"
  "$CHROME_BIN" \
    --headless=new \
    --disable-gpu \
    --hide-scrollbars \
    --force-device-scale-factor=2 \
    --window-size=1080,1350 \
    --screenshot="$png_path" \
    "file://$html_path"
  echo "  ✅ $(basename "$png_path")"
}

echo "🎨 使用瀏覽器高解析度渲染 2160x2700 PNG ($CHROME_BIN)..."

# 1. 單張大字精煉版（LINE 轉傳首選）
render_card "$SCRIPT_DIR/qt-with-tychicus-infographic.html" "$OUT_DIR/00-single-infographic-4x5.png"

# 2. 4 張輪播版（IG / FB 滑動貼文首選）
render_card "$SCRIPT_DIR/carousel/slide-1-cover.html"  "$OUT_DIR/01-carousel-cover.png"
render_card "$SCRIPT_DIR/carousel/slide-2-tracks.html" "$OUT_DIR/02-carousel-tracks.png"
render_card "$SCRIPT_DIR/carousel/slide-3-rhythm.html" "$OUT_DIR/03-carousel-rhythm.png"
render_card "$SCRIPT_DIR/carousel/slide-4-cta.html"    "$OUT_DIR/04-carousel-cta.png"

echo ""
echo "🎉 全部 5 張高解析度 PNG 已匯出至："
echo "   $OUT_DIR"
open "$OUT_DIR"
