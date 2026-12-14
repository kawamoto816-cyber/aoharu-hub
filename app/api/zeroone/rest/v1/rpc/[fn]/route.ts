// ゼロワンOS（/zeroone/）の中継。画面からの呼び出しを、Supabase の関数（zo_ で始まるもの）へそのまま渡す。
//   POST /api/zeroone/rest/v1/rpc/<関数名>   本文は関数の引数（JSON）
// - Supabase の住所とキーは、サーバの環境変数（SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY）だけを使う。画面には出さない。
// - 通すのは、画面用の関数だけ。内部用（zo__…）、サーバ専用（zo_svc_…）、管理者づくり（zo_make_admin）は通さない。
// - だれが呼んだかは、関数の中で、ログインのしるし（p_token）で確かめている（docs/zeroone-os.sql）。
export const dynamic = "force-dynamic";

const NAME = /^zo_[a-z][a-z0-9_]{1,48}$/;
const MAX_BODY = 500_000;
const HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };

function allowed(fn: string): boolean {
  return NAME.test(fn) && !fn.startsWith("zo__") && !fn.startsWith("zo_svc_") && fn !== "zo_make_admin";
}

const fail = (status: number, message: string) => new Response(JSON.stringify({ message }), { status, headers: HEADERS });

export async function POST(req: Request, ctx: { params: Promise<{ fn: string }> }) {
  const { fn } = await ctx.params;
  if (!allowed(fn)) return fail(404, "ZO_INPUT");
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return fail(503, "ZO_NET");
  const text = await req.text();
  if (text.length > MAX_BODY) return fail(413, "ZO_INPUT");
  let args: unknown = {};
  try {
    args = text ? JSON.parse(text) : {};
  } catch {
    return fail(400, "ZO_INPUT");
  }
  if (!args || typeof args !== "object" || Array.isArray(args)) return fail(400, "ZO_INPUT");
  try {
    const res = await fetch(url.replace(/\/+$/, "") + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key, Authorization: "Bearer " + key },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    const body = await res.text();
    // 関数が出したエラー（ZO_…）は、そのまま画面へ返す。それ以外の中のエラーは、くわしい中身を出さない
    if (!res.ok && !/ZO_[A-Z]+/.test(body)) return fail(res.status === 404 ? 404 : 502, "ZO_NET");
    return new Response(body || "null", { status: res.status, headers: HEADERS });
  } catch {
    return fail(502, "ZO_NET");
  }
}
