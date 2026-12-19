import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { JIGAKU_GRADES, jigakuCount, jigakuHref } from "@/lib/jigaku";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/jigaku：自学ノートのネタの一覧（学年をえらぶ）。2026-12-19 流入づくり 第2便 G4。
const SITE = "https://app.bluespring.co.jp";
// 英語は 小3・4、小5・6 で同じ単元なので、同じ単元を二重に数えない
const TOTAL = new Set(JIGAKU_GRADES.flatMap((g) => g.sets.flatMap((s) => s.units.map((u) => u.id)))).size;

export const metadata: Metadata = {
  title: `自学ノート・自主学習ノートのネタ｜小1〜中3・学年と教科ごとに${TOTAL}こ（まとめ方の例つき・無料）｜アオハルラーン`,
  description: `小学生・中学生の自学ノート（自主学習ノート）のネタを、学年と教科ごとに${TOTAL}こ集めました。テーマ・調べる問い・ノートに書く要点の例つき。図解のページとプリントへ進めます。登録なし・無料。`,
  alternates: { canonical: `${SITE}/learn/jigaku` },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "自学ノートのネタ" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">自学ノート</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">自学ノートのネタ（小1〜中3）</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        「きょうの自学、何をしよう」と思ったときに。学年をえらぶと、その学年で習う単元から、テーマ・調べる問い・ノートに書く要点の例が出ます。
      </p>
      <ul className="m-0 mt-5 grid list-none gap-2 p-0">
        {JIGAKU_GRADES.map((g) => (
          <li key={g.key}>
            <Link href={jigakuHref(g.key)} className="flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[#15172B] no-underline">
              <span>
                <b className="block text-[16px]">{g.label}の{g.kids ? "自学ノート" : "自主学習ノート"}のネタ</b>
                <span className="text-[12.5px] text-[#3A3D55]">{[...new Set(g.sets.map((s) => s.subject))].join("・")}　{jigakuCount(g)}こ</span>
              </span>
              <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </LearnShell>
  );
}
