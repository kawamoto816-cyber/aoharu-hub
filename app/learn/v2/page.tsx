import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { HubToday } from "@/components/learn/HubToday";
import { KYOKA } from "@/lib/learn/kyoka";
import { LECTURES, lectureUnitInfo } from "@/lib/lecture";
import { KOKO_GUIDES } from "@/lib/koko/guide";

// /learn/v2：アオハルラーンの表紙の新しい案（2026-12-16 戦略キュー S52）。行き先の順に並べ、教科の棚は下に「書庫」として残す。
// いまの /learn はそのまま。本番で目で見て じゅんさんの OK が出るまで、検索に出さない（noindex・robots・リンクなし）。

export const metadata: Metadata = {
  title: "アオハルラーン（新しい表紙の確認用）",
  robots: { index: false, follow: false },
};

const NAMES: Record<string, string> = Object.fromEntries(LECTURES.map((l) => [l.unit, lectureUnitInfo(l.unit)?.name ?? l.unit]));

const tile = "flex min-h-[64px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[15px] font-black text-[#15172B] no-underline";
const h2 = "m-0 text-[13px] font-black tracking-wider text-[#1533B8]";

function Go({ href, title, sub }: { href: string; title: string; sub?: string }) {
  return (
    <Link href={href} className={tile}>
      <span>
        {title}
        {sub && <span className="block text-[12.5px] font-bold text-[#5A5D75]">{sub}</span>}
      </span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export default function LearnHubV2() {
  return (
    <LearnShell crumbs={[{ label: "まなぶ" }]}>
      <h1 className="m-0 text-[26px] font-black leading-tight">きょうは、どこへ？</h1>
      <p className="m-0 mt-1 text-[14px] text-[#3A3D55]">授業と問題は無料。登録しなくても使えます。</p>

      <section className="mt-5">
        <HubToday names={NAMES} />
      </section>

      <section className="mt-8">
        <h2 className={h2}>入試にそなえる</h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <Go href="/learn/kyotsu-moshi" title="共通テスト模試" sub="マーク式で時間を計って解く" />
          <Go href="/learn/koko-nyushi" title="公立高校入試の過去問チャレンジ" />
        </div>
        <details className="mt-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2">
          <summary className="min-h-[40px] cursor-pointer text-[14px] font-black leading-[40px]">公立高校入試ガイド（{KOKO_GUIDES.length}都府県）</summary>
          <ul className="m-0 mb-2 flex list-none flex-wrap gap-2 p-0">
            {KOKO_GUIDES.map((g) => (
              <li key={g.id}>
                <Link href={`/learn/koko-guide/${g.id}`} className="inline-flex min-h-[36px] items-center rounded-full border-[1.5px] border-[#15172B] px-3 text-[13px] font-bold text-[#15172B] no-underline">
                  {g.pref}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section className="mt-8">
        <h2 className={h2}>検定にそなえる</h2>
        <div className="mt-2 grid gap-2">
          <Go href="/learn/kentei" title="漢検・英検・数検" sub="級をえらぶと、30日の計画も作れます" />
        </div>
      </section>

      <section className="mt-8">
        <h2 className={h2}>苦手をもどる</h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <Go href="/learn/haru" title="春のさかのぼり" sub="新しい学年の前に、前の学年を14日で" />
          <Go href="/learn/tsumazuki" title="つまずきの原因をさがす" />
        </div>
      </section>

      <section className="mt-8">
        <h2 className={h2}>好きを深める</h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <Go href="/learn/kotowaza" title="ことわざ" />
          <Go href="/learn/nobel" title="ノーベル賞の科学" />
          <Go href="/learn/kyoto" title="京都" />
        </div>
      </section>

      <section className="mt-10 rounded-[18px] bg-[#F6F5EE] p-4">
        <h2 className={h2}>書庫（教科から探す）</h2>
        <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
          {KYOKA.map((k) => (
            <li key={k.key}>
              <Link href={`/learn/kyoka/${k.key}`} className="inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
                {k.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          <Link href="/learn/map" className="font-bold text-[#1533B8] underline underline-offset-2">学びの地図</Link>
          <Link href="/learn/manabikata" className="font-bold text-[#1533B8] underline underline-offset-2">アオハルラーンの学び方</Link>
          <Link href="/learn/hogosha" className="font-bold text-[#1533B8] underline underline-offset-2">保護者の方へ</Link>
          <Link href="/learn" className="font-bold text-[#1533B8] underline underline-offset-2">いまの表紙</Link>
        </div>
      </section>
    </LearnShell>
  );
}
