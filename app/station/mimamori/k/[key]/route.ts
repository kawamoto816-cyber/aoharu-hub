import { NextResponse } from "next/server";
import { MIMAMORI } from "@/lib/station/mimamori";
import { getRecordByKey } from "@/lib/station/mimamori-store";

// 保護者の方に届くメールの「設定ページ」のリンク（/station/mimamori/k/<鍵>）。
// 鍵が正しければ、2時間だけクッキーに入れて、鍵の無いURL（/station/mimamori?m=1）に移す。
// ?r=<週の月曜> がついていれば、図でみる1枚レポート（/station/mimamori/report?w=…）に移す（週の報告のメールから）。
// 鍵をページのURLに残さないのは、アクセス解析（GA4）に、ページのURLごと送られてしまうため。ここは画面を出さないので、解析には何も送られない。
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const rec = await getRecordByKey(key).catch(() => null);
  const week = new URL(req.url).searchParams.get("r");
  const to = new URL(MIMAMORI.path, req.url);
  if (rec && week && /^\d{4}-\d{2}-\d{2}$/.test(week)) {
    to.pathname = `${MIMAMORI.path}/report`;
    to.searchParams.set("w", week);
  } else to.searchParams.set("m", rec ? "1" : "x");
  const res = NextResponse.redirect(to, 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  if (rec)
    res.cookies.set(MIMAMORI.cookie, rec.key, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: MIMAMORI.cookieMaxAgeSec,
    });
  return res;
}
