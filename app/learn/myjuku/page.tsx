import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { MyJuku } from "@/components/myjuku/MyJuku";

// /learn/myjuku：「自分のページ」（呼び名：マイジュク）の見本（2026-12-31 じゅんさんの依頼）。
// 学習の記録を、RPG の「ステータス」「戦歴」のように見える化する案を、架空のデータで見せる。本物の記録は読まない。
// 新しいページなので、じゅんさんの OK が出るまで検索に出さない（noindex・サイトマップなし・ほかのページからのリンクなし）。
// 考え方・料金の案・もとにした研究は docs/myjuku.md。

export const metadata: Metadata = {
  title: "自分のページの見本（確認用）｜アオハルラーン",
  robots: { index: false, follow: false },
};

export default function MyJukuPage() {
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "自分のページ（見本）" }]}>
      <h1 className="m-0 text-center text-[26px] font-black leading-tight">自分のページ（見本）</h1>
      <p className="m-0 mx-auto mt-2 max-w-[640px] text-center text-[14px] leading-relaxed text-[#3A3D55]">学んだ記録が、ここに1つにまとまります。きょうやること、これまでの歩み、次のめあてが、ひと目でわかります。</p>
      <div className="mt-4">
        <MyJuku />
      </div>
    </LearnShell>
  );
}
