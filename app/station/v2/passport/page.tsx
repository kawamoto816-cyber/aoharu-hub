import type { Metadata } from "next";
import { previewMeta } from "@/lib/station/brand-meta";
import { markJishuPreview } from "@/lib/station/preview";
import PassportPage from "../../passport/page";

// /station/v2/passport：アオハルパスポートの確認用（新しい名前で描く。しくみは ../[...rest]/page.tsx の説明のとおり）。
// ログインした本人の記録を読むので、本番のページと同じく、開くたびに作る。
export const metadata: Metadata = previewMeta("アオハルパスポート", "passport");
export const dynamic = "force-dynamic";

export default function Page(props: { searchParams: Promise<{ days?: string }> }) {
  markJishuPreview();
  return <PassportPage {...props} />;
}
