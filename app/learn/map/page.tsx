import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { LearnMap, type MapBook } from "@/components/learn/LearnMap";
import { KYOKA, type Level } from "@/lib/learn/kyoka";
import { bookOf } from "@/lib/lecture/book";
import { KeepNote } from "@/components/plus/KeepNote";

// /learn/map：学びの地図（2026-12-16 戦略キュー S53）。学年×教科の単元に、この端末の記録で色をつける。
// 新しいページなので、本番で目で確かめるまで検索に出さない（noindex・robots。リンクは確認用の /learn/v2 からだけ）。

export const metadata: Metadata = {
  title: "学びの地図（確認用）｜アオハルラーン",
  robots: { index: false, follow: false },
};

const BOOKS: MapBook[] = (["sho", "chu", "ko"] as Level[]).flatMap((level) =>
  KYOKA.flatMap((k) => {
    const b = bookOf(k.key, level);
    return b ? [{ level, kyoka: k.key, name: k.name, chapters: b.chapters }] : [];
  }),
);

export default function LearnMapPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "学びの地図" }]}>
      <h1 className="m-0 text-[26px] font-black leading-tight">学びの地図</h1>
      <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">進めた単元に色がつきます。<KeepNote what="記録" before="記録はこの端末にだけ残り、名前や学校は入りません" base="記録は、この端末に残ります" tail="名前や学校は入りません。" k="aoharu_learn_v1" /></p>
      <LearnMap books={BOOKS} />
    </LearnShell>
  );
}
