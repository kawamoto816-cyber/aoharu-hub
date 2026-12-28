import type { Metadata } from "next";
import { previewMeta } from "@/lib/station/brand-meta";
import { markJishuPreview } from "@/lib/station/preview";
import StagePage from "../../stage/page";

// /station/v2/stage：教壇（試作）の確認用（新しい名前で描く。しくみは ../[...rest]/page.tsx の説明のとおり）。「?」のあと（単元・リクエスト）を読む。
export const metadata: Metadata = previewMeta("教壇", "stage");

export default function Page(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  markJishuPreview();
  return <StagePage {...props} />;
}
