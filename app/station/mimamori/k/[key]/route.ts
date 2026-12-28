import { NextResponse } from "next/server";
import { MIMAMORI } from "@/lib/station/mimamori";
import { getRecordByKey } from "@/lib/station/mimamori-store";

// 保護者の方に届くメールの「設定ページ」のリンク（/station/mimamori/k/<鍵>）。
// 鍵が正しければ、2時間だけクッキーに入れて、鍵の無いURL（/station/mimamori?m=1）に移す。
// 鍵をページのURLに残さないのは、アクセス解析（GA4）に、ページのURLごと送られてしまうため。ここは画面を出さないので、解析には何も送られない。
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const rec = await getRecordByKey(key).catch(() => null);
  const to = new URL(MIMAMORI.path, req.url);
  to.searchParams.set("m", rec ? "1" : "x");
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
