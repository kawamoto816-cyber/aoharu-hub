import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { PlusHome } from "@/components/plus/PlusHome";
import { gakkoData } from "@/lib/gakko";
import type { DashData } from "@/lib/gakko/dashboard";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { hasUnitMoshi } from "@/lib/moshi/unit";
import { OSHIERU_UNITS } from "@/lib/oshieru";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";

// /plus：アオハル プラスルーム（学びの記録と作戦の、自分の部屋。2026-12-31 じゅんさん決定。docs/plus-room.md）。
// 生徒が見るページ。値段と申し込みは、ここには出さない（保護者のページは別に作る）。
// 公開の前（TOC_LIVE.plusRoom が false）は、管理者（@bluespring.co.jp でログイン中）にだけ見える。ほかの人には「ページがありません」。
// 公開まで、検索には出さない。
export const dynamic = "force-dynamic";

// 公開のあとは、検索に出す（値段は書かない）
const DESC = `${PLUS.tagline}。読んだ授業・模試の点・まちがえた問題の記録が残り、次のテストの目標を決めると、きょうやることが出ます。登録すると、お試し（${PLUS.trialDays}日）が始まります。`;
export const metadata: Metadata = {
  title: `${PLUS.full}｜${PLUS.tagline}`,
  description: DESC,
  alternates: { canonical: `${PLUS.site}${PLUS.path}` },
  robots: { index: TOC_LIVE.plusRoom, follow: TOC_LIVE.plusRoom },
  openGraph: { title: `${PLUS.full}｜${PLUS.tagline}`, description: DESC, url: `${PLUS.site}${PLUS.path}` },
};

export default async function PlusPage() {
  if (!TOC_LIVE.plusRoom && !(await isAdminUser().catch(() => ({ ok: false }))).ok) notFound();
  // 単元の情報（名前・教科・学年）と、単元模試・オシエルのある単元は、ここ（サーバー）で引いて部屋へ渡す（あたらしいがっこうのダッシュボードと同じ形）
  const base = gakkoData();
  const data: DashData = { ...base, moshi: Object.keys(base.units).filter(hasUnitMoshi) };
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { label: PLUS.name }]}>
      <PlusHome preview={!TOC_LIVE.plusRoom} data={data} oshieru={OSHIERU_UNITS} />
    </LearnShell>
  );
}
