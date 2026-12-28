import type { Metadata } from "next";
import { previewMeta } from "@/lib/station/brand-meta";
import { markJishuPreview } from "@/lib/station/preview";
import LessonPage from "../../../stage/[id]/page";

// /station/v2/stage/<授業id>：授業のページ（試作）の確認用（新しい名前で描く。しくみは ../../[...rest]/page.tsx の説明のとおり）。
export const metadata: Metadata = previewMeta("授業", "stage");

export default function Page(props: { params: Promise<{ id: string }> }) {
  markJishuPreview();
  return <LessonPage {...props} />;
}
