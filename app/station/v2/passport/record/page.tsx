import type { Metadata } from "next";
import { previewMeta } from "@/lib/station/brand-meta";
import { markJishuPreview } from "@/lib/station/preview";
import RecordPage from "../../../passport/record/page";

// /station/v2/passport/record：学校に出す学習の記録の確認用（新しい名前で描く。しくみは ../../[...rest]/page.tsx の説明のとおり）。
export const metadata: Metadata = previewMeta("学校に出す学習の記録", "passport/record");
export const dynamic = "force-dynamic";

export default function Page(props: { searchParams: Promise<{ from?: string; to?: string }> }) {
  markJishuPreview();
  return <RecordPage {...props} />;
}
