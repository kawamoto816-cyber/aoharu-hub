import { NextResponse } from "next/server";
import { PLUS } from "@/lib/plus/config";
import { getPlusByKey } from "@/lib/plus/store";

// 保護者の方に届くメールの「設定ページ」のリンク（/plus/hogosha/k/<鍵>）。
// 鍵が正しければ、2時間だけクッキーに入れて、鍵の無いURL（/plus/hogosha?m=1）に移す。
// 鍵をページのURLに残さないのは、アクセス解析（GA4）に、ページのURLごと送られてしまうため。ここは画面を出さないので、解析には何も送られない。
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const rec = await getPlusByKey(key).catch(() => null);
  const to = new URL(PLUS.parentPath, req.url);
  to.searchParams.set("m", rec ? "1" : "x");
  const res = NextResponse.redirect(to, 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  if (rec?.key)
    res.cookies.set(PLUS.cookie, rec.key, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: PLUS.cookieMaxAgeSec,
    });
  return res;
}
