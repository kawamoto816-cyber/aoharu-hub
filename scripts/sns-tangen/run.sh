#!/usr/bin/env bash
# 「1投稿＝1単元」の画像を作って、Supabase Storage（shorts/tangen/<単元id>/）に置く。
#   順番の表（lib/social/tangen-order.ts）の上から、まだ作っていない単元を TANGEN_MAX 個（既定 150）。
#   本番の単元ページ（/learn/lecture/<単元id>）をヘッドレスブラウザで開いて、図解・要点・ためす・よくあるまちがいを撮り、
#   X 用（4枚）と Instagram 用（6枚まで）の画像に組み立てる。投稿は /internal/social/tangen（Vercel Cron）が出す。
# 使い方: bash scripts/sns-tangen/run.sh        （要るもの: npm ci・playwright・tsx・@fontsource/zen-kaku-gothic-new）
# 環境変数: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY（必須）
#   TANGEN_UNITS（単元idを空白区切りで。その単元だけ作る）／TANGEN_MAX／TANGEN_FORCE=1（作り直す）／TANGEN_MINUTES（既定 50）
#   TANGEN_BASE（撮るサイト。既定 https://app.bluespring.co.jp）／TANGEN_TODO（作る単元を、外で決めて渡すとき）
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
OUT="${TANGEN_OUT:-$ROOT/out/sns-tangen}"
mkdir -p "$OUT"
: "${SUPABASE_URL:?SUPABASE_URL がありません}" "${SUPABASE_SERVICE_ROLE_KEY:?SUPABASE_SERVICE_ROLE_KEY がありません}"

TODO="${TANGEN_TODO:-$(node "$HERE/todo.mjs")}"
if [ -z "$TODO" ]; then echo "作る単元はありません（画像は、そろっています）"; exit 0; fi
echo "作る単元: $(echo "$TODO" | wc -w | tr -d ' ')"

cd "$ROOT"
npx tsx "$HERE/export-units.ts" "$OUT/units.json"
# shellcheck disable=SC2086
node "$HERE/render.cjs" --units "$OUT/units.json" --out "$OUT" \
  --font-dir "$ROOT/node_modules/@fontsource/zen-kaku-gothic-new" \
  --base "${TANGEN_BASE:-https://app.bluespring.co.jp}" --formats ig,x --upload --keep 8 $TODO
