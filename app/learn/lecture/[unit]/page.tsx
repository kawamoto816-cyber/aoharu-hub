import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LecturePage } from "@/components/lecture/LecturePage";
import { plain } from "@/components/lecture/Rich";
import { LECTURES, getLecture, lectureUnitInfo } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { titleIsB } from "@/lib/season/titleTest";

// /learn/lecture/<単元id>: 図解レクチャー (なぜそうなるか・しくみを図で)。中身は lib/lecture/data。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return LECTURES.map((l) => ({ unit: l.unit }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const lec = getLecture(unit);
  if (!lec) return {};
  const info = lectureUnitInfo(unit);
  const name = info?.name ?? unit;
  const url = `${SITE}/learn/lecture/${unit}`;
  const where = info ? `（${info.level}${info.subject}・${info.group}）` : "";
  let title = `${name}を図解で理解する${where}｜図解レクチャー｜アオハルラーン｜アオハルOS`;
  let description = `${plain(lec.title)}。${plain(lec.hook).slice(0, 70)}…図解・よくあるまちがい・確認問題つき。登録なし・無料。`;
  // 題名のテスト（lib/season/titleTest.ts）：半分の単元だけ、探している言葉（解説・まとめ・テスト）を前に出した B 案にする。
  if (titleIsB(unit)) {
    const points = pointsOf(unit);
    title = `${name}｜図でわかりやすく解説・要点まとめ・確認テスト${info ? `（${info.level}${info.subject}）` : ""}｜アオハルラーン`;
    if (points)
      description = `${name}の要点：${points.map((p, i) => `${"①②③④⑤"[i] ?? ""}${plain(p).replace(/\s+/g, " ").trim()}`).join(" ")}　図解・よくあるまちがい・確認テストつき。登録なし・無料。`;
  }
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function Page({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const lec = getLecture(unit);
  if (!lec) notFound();
  // 検索エンジン向けの構造化データ (学習教材・パンくず)。2026-11-30 打ち手1「検索の入口」。
  // 中身はページに出ている事実だけ (単元名・学校段階・教科・説明)。無料で読めるので isAccessibleForFree。
  const info = lectureUnitInfo(unit);
  const name = info?.name ?? plain(lec.title);
  const url = `${SITE}/learn/lecture/${unit}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${name}（図解レクチャー）`,
      description: `${plain(lec.title)}。${plain(lec.hook).slice(0, 120)}`,
      url,
      inLanguage: "ja",
      learningResourceType: "図解による解説と確認問題",
      isAccessibleForFree: true,
      ...(info ? { educationalLevel: info.level, about: { "@type": "Thing", name: `${info.subject}・${info.group}` } } : {}),
      audience: { "@type": "EducationalAudience", educationalRole: "student" },
      publisher: { "@type": "Organization", name: "株式会社ブルースプリング", url: SITE },
      isPartOf: { "@type": "WebSite", name: "アオハルラーン", url: `${SITE}/learn` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "学校の教科の地図", item: `${SITE}/learn/school` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      {/* 2026-12-19 じゅんさんの OK で、いまのページを新しい1本道（v2）に切り替えた。2週間、前後の数字（unit_land の v=1 と v=2）を比べる */}
      <LecturePage lec={lec} v2 />
    </>
  );
}
