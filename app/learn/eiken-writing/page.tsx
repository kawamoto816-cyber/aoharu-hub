import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { EikenWritingCheck } from "@/components/kentei/EikenWritingCheck";
import { KENTEI_NOTE } from "@/lib/kentei";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/eiken-writing：英検ライティングの点検（AI の費用がかからない形。2026-12-16 戦略キュー S56）。
// 語数と観点は日本英語検定協会の公式ページで確かめたもの（3級 英作文：25〜35語・4観点 各0〜4点／2級 英文要約：45〜55語、2025年度第1回から）。
// 新しいページなので、本番で目で確かめるまで検索に出さない（noindex・robots・リンクなし）。

const TITLE = "英検ライティングの語数カウントと自己採点（3級の英作文・2級の英文要約）｜無料｜アオハルラーン";
const DESCRIPTION = "書いた英文の語数とつなぎ言葉をその場で数え、採点の4つの観点で自分で確かめられます。3級の英作文（25〜35語）と2級の英文要約（45〜55語）に対応。登録なし・無料。書いた文は送信されません。";
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://app.bluespring.co.jp/learn/eiken-writing" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://app.bluespring.co.jp/learn/eiken-writing" },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function EikenWritingPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kentei", label: "検定" }, { label: "英検ライティングの点検" }]}>
      <h1 className="m-0 text-[26px] font-black leading-tight">英検ライティングの点検</h1>
      <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">書いた英文の語数やつなぎ言葉をこの画面の中で数え、4つの観点で自分でたしかめます。もっと見てほしいときは、お願い文をコピーして、ふだん使っている AI にたのめます。</p>
      <EikenWritingCheck />
      <p className="m-0 mt-6 text-[12px] leading-relaxed text-[#3A3D55]">{KENTEI_NOTE("eigo")}</p>
      <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#3A3D55]">
        出典：日本英語検定協会「ライティングテスト（英作文）の採点に関する観点および注意点（3級）」、「2級の試験内容」、2025年4月15日のお知らせ（英文要約の語数の表記）。
      </p>
    </LearnShell>
  );
}
