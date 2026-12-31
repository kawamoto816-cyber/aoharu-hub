import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { PlusHome } from "@/components/plus/PlusHome";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";

// /plus：アオハル プラスルーム（学びの記録と作戦の、自分の部屋。2026-12-31 じゅんさん決定。docs/plus-room.md）。
// 生徒が見るページ。値段と申し込みは、ここには出さない（保護者のページは別に作る）。
// 公開の前（TOC_LIVE.plusRoom が false）は、管理者（@bluespring.co.jp でログイン中）にだけ見える。ほかの人には「ページがありません」。
// 公開まで、検索には出さない。
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${PLUS.full}｜${PLUS.tagline}`,
  robots: { index: false, follow: false },
};

export default async function PlusPage() {
  if (!TOC_LIVE.plusRoom && !(await isAdminUser().catch(() => ({ ok: false }))).ok) notFound();
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { label: PLUS.name }]}>
      <PlusHome preview={!TOC_LIVE.plusRoom} />
    </LearnShell>
  );
}
