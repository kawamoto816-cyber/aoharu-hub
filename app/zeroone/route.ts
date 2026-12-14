// /zeroone を開いたら、アプリ本体（public/zeroone/index.html）へ送る
export function GET(req: Request) {
  return Response.redirect(new URL("/zeroone/index.html", req.url), 307);
}
