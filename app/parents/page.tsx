import type { Metadata } from "next";
import { ParentsV2 } from "@/components/parents/ParentsV2";
import { ParentsLower } from "@/components/parents/Sections";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { TrackedLink } from "@/components/TrackedLink";
import { TOC_LIVE } from "@/lib/toc/flags";

// /parents: 保護者向けLP。
// 高校生本人はSNSから /try に来るが、決済者は保護者。検索から来た保護者に
// 「塾との費用差」「学術的な裏付け」「本人が考えて書く設計」「いつでも解約」を伝え、
// 無料登録か「お子さんに送る」に誘導する。個人情報・顔出し・体験談は載せない方針。
//
// 2026-12-28：新しい形（v2）を作った。最初の画面を「お子さんの勉強は、無料。払うのは、必要なときだけ。」にし、
//   学年をえらぶと「お子さんがすること・届くもの・お金がかかる場面」が出る（components/parents/ParentsV2.tsx）。
//   もとの最初の画面の文（塾に年間100万円…）は、下の「費用の比較」に移す。
//   切りかえは lib/toc/flags.ts の TOC_LIVE.parents。false のあいだは、いまの形のまま。確認用は /parents/v2。
//   最初の画面より下（シーズンパス・直前コース・ラーニングトレイン・費用の比較・質問）は components/parents/Sections.tsx。

// 受験シーズンパスの早割（日付で値段が変わる）を出すので、1時間ごとに作り直す
export const revalidate = 3600;

const OLD_DESC =
  "総合型選抜・推薦入試の志望理由書・小論文・面接対策を、専門塾の100分の1、月980円から。まずは無料で添削レポートを。クレジットカード不要、いつでも解約できます。";
const NEW_DESC =
  "お子さんは、小学校から高校までの授業とテストを無料で使えます（一部の機能は有料）。保護者の方に届く記録、お金がかかる場面（受験の書類と面接・入試直前の伴走）と値段、払い方を1ページにまとめました。";

export const metadata: Metadata = {
  title: "保護者の方へ｜アオハルOS",
  description: TOC_LIVE.parents ? NEW_DESC : OLD_DESC,
  alternates: { canonical: "https://app.bluespring.co.jp/parents" },
};

export default function ParentsPage() {
  if (TOC_LIVE.parents) return <ParentsV2 />;
  return (
    <main className="flex-1">
      {/* 開いた数を数える（2026-12-28。画面には何も出ない） */}
      <SeasonLand event="parents_view" id="v1" />
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-12 sm:pt-24">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">アオハルOS ／ 保護者の方へ</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
          塾に年間100万円を払う前に、
          <br />
          月980円で試してみませんか。
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          いま大学入学者の半数以上が総合型選抜・学校推薦型選抜で入学しています（令和6年度 53.6%
          <sup>※1</sup>）。志望理由書・小論文・面接の対策は「塾に通う」以外の選択肢がほとんどありませんでした。
          アオハルOSは、その対策をAIで、専門塾の100分の1の価格で提供します。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <SmartSignUpButton
            analyticsLocation="parents_hero"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
          >
            無料ではじめる（カード不要）
          </SmartSignUpButton>
          <TrackedLink
            href="/try?for=highschool"
            event="parents_cta_click"
            params={{ target: "try" }}
            className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
          >
            何が無料でできるか見る
          </TrackedLink>
        </div>
      </section>

      <ParentsLower />
    </main>
  );
}
