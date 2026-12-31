import { NextResponse } from "next/server";
import { PLUS } from "@/lib/plus/config";
import { MAILREG } from "@/lib/plus/parent-mail";
import { pendingParentMail } from "@/lib/plus/parent-mail-store";

// 保護者の方のメールアドレスの登録：確認のメールのリンク（/plus/hogosha/m/<あいことば>）。
// ここでは、まだ登録しない（メールの安全確認のしくみが、リンクを自動で開くことがあるため）。
// あいことばが使えれば、30分だけクッキーに入れて、あいことばの無いURL（/plus/hogosha?c=1）に移す。その画面で「登録する」を押すと、登録が終わる。
// あいことばをページのURLに残さないのは、アクセス解析（GA4）に、ページのURLごと送られてしまうため。
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const pending = await pendingParentMail(token).catch(() => null);
  const to = new URL(PLUS.parentPath, req.url);
  to.searchParams.set("c", pending ? "1" : "x");
  const res = NextResponse.redirect(to, 303);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  if (pending)
    res.cookies.set(MAILREG.cookie, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: MAILREG.cookieMaxAgeSec,
    });
  return res;
}
