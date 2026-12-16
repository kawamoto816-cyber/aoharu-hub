import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LecturePage } from "@/components/lecture/LecturePage";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { LECTURE_V2_SAMPLES } from "@/lib/lecture/v2";

// /learn/lecture/<単元id>/v2：新しい1本道の単元ページ（2026-12-16 戦略キュー S03・S10〜S15）。
//   ためす → わかる → 教える → もう一度ためす → きょうの成果。
// いまのページ（/learn/lecture/<単元id>）はそのまま。ここは本番で目で確かめるための入口で、検索には出さない
// （noindex・canonical はいまのページ・robots で止める・サイトマップに入れない・いまのページからリンクしない）。
// 先に作っておくのは見本の単元だけ。ほかの単元は、開かれたときに作る（dynamicParams は既定の true）。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return LECTURE_V2_SAMPLES.filter((unit) => getLecture(unit)).map((unit) => ({ unit }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const lec = getLecture(unit);
  if (!lec) return {};
  const name = lectureUnitInfo(unit)?.name ?? unit;
  return {
    title: `${name}（新しいページの確認用）｜図解レクチャー｜アオハルラーン`,
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE}/learn/lecture/${unit}` },
  };
}

export default async function Page({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const lec = getLecture(unit);
  if (!lec) notFound();
  return <LecturePage lec={lec} v2 />;
}
