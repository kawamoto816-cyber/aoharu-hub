import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { SengenMaker } from "@/components/sengen/Maker";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SENGEN_YEAR } from "@/lib/sengen";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/sengen：年始の宣言カードを作る（2026-12-19 流入づくり 第2便 G7）。
const SITE = "https://app.bluespring.co.jp";
const TITLE = `${SENGEN_YEAR}年の学習の宣言カード｜新年の勉強の目標を4つえらんで、家の人に送る（無料）｜アオハルラーン`;
const DESCRIPTION = `${SENGEN_YEAR}年の勉強の目標を、4つえらぶだけでカードにできます。できたカードは、LINE などで家の人に送れます。名前や学校は入れません。登録なし・無料。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/learn/sengen` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/learn/sengen` },
  robots: seasonRobots(SEASON_PUBLIC),
};

export default function Page() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "宣言カード" }]}>
      <SeasonLand event="sengen_view_maker" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">新年の目標</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">{SENGEN_YEAR}年の宣言カード</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        学びのはじめの一歩は、「何のために、どのくらい学ぶか」を自分で決めて、だれかに言うことです。4つえらぶと、{SENGEN_YEAR}年の宣言がカードになります。できたカードは、家の人に送れます。
      </p>
      <SengenMaker />
      <p className="m-0 mt-6 text-[12.5px] leading-relaxed text-[#3A3D55]">名前や学校を入れる所はありません。えらんだ内容はリンクの中にだけ入り、こちらには保存されません。登録なしで使えます。</p>
    </LearnShell>
  );
}
