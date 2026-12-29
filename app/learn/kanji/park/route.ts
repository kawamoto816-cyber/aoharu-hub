// /learn/kanji/park を開いたら、漢字パーク本体（public/kanji-park/index.html）へ送る。
// 漢字パークは、アオハルラーンの学習付録。登録もログインもなく、得点はその端末のブラウザに保存される
// （サーバーのかわりは public/kanji-park/aoharu-local-api.js）。作りは /zeroone と同じ。
export function GET(req: Request) {
  return Response.redirect(new URL("/kanji-park/index.html", req.url), 307);
}
