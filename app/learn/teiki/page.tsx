import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { TeikiPlanner, type TeikiBook } from "@/components/course/TeikiPlanner";
import { KYOKA, type Level } from "@/lib/learn/kyoka";
import { bookOf } from "@/lib/lecture/book";

// /learn/teiki：定期テスト前コース（2026-12-16 戦略キュー S32）。
//   学校と教科 → 範囲の単元 → テストの日 → 計画（前の日は単元模試）。
// 無料の部分だけ（計画づくり・毎日の単元・テスト前の模試・成果カード）。Pro の部分（作り直し・くわしい週報）はまだ作らない。
// 新しいページなので、本番で目で確かめるまで検索には出さない（noindex・robots・サイトマップに入れない）。

export const metadata: Metadata = {
  title: "定期テスト前コース（確認用）｜アオハルラーン",
  robots: { index: false, follow: false },
};

const BOOKS: TeikiBook[] = (["chu", "ko"] as Level[]).flatMap((level) =>
  KYOKA.flatMap((k) => {
    const b = bookOf(k.key, level);
    return b ? [{ level, kyoka: k.key, name: k.name, chapters: b.chapters }] : [];
  }),
);

export default function TeikiPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "定期テスト前コース" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">コース</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">定期テスト前コース</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        テストの範囲と日にちを入れると、きょうからテストの前の日までの計画ができます。毎日、1〜2単元を「ためす → わかる → 教える」で進めて、前の日は単元模試でまとめて解きます。
      </p>
      <TeikiPlanner books={BOOKS} />
    </LearnShell>
  );
}
