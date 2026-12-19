import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { SengenShare } from "@/components/sengen/Share";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SENGEN_GOALS, SENGEN_LEVELS, SENGEN_PACES, SENGEN_SUBJECTS, SENGEN_YEAR, decodeSengen, sengenHref } from "@/lib/sengen";

// /learn/sengen/c/<code>：宣言カード（2026-12-19 流入づくり 第2便 G7）。中身はリンクの中にだけある（サーバーには保存しない）。
//   ?from=me … 作った本人。送るボタンを出す　／　それ以外 … 送られた先（家の人）。声のかけ方を出す
// だれでも作れるリンクなので、検索には出さない。有料の案内は出さない。

export const metadata: Metadata = {
  title: `${SENGEN_YEAR}年の宣言｜アオハルラーン`,
  description: `${SENGEN_YEAR}年の学習の宣言カードです。`,
  robots: { index: false, follow: false },
};

export default async function Page({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ from?: string }> }) {
  const s = decodeSengen((await params).code);
  if (!s) notFound();
  const mine = (await searchParams).from === "me";
  const start = s.goal === 1 ? { href: "/learn/matome", label: "学年・科目ごとのまとめと一問一答" } : s.goal === 2 ? { href: "/learn/ato-nannichi", label: "試験まであと何日" } : s.goal === 4 ? { href: "/learn/kentei", label: "検定の級に合わせた練習" } : { href: "/learn/fuyu", label: "冬休みの14日の計画を作る" };
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/sengen", label: "宣言カード" }, { label: "カード" }]}>
      <SeasonLand event={mine ? "sengen_card_mine" : "sengen_card_view"} />
      <section className="rounded-[22px] border-[2px] border-[#15172B] bg-[#15172B] p-6 text-white shadow-[6px_6px_0_#1533B8]">
        <p className="m-0 text-[13px] font-black tracking-[0.15em] text-[#FFE45C]">{SENGEN_YEAR}年の宣言</p>
        <p className="m-0 mt-3 text-[13px] font-bold text-white/70">{SENGEN_LEVELS[s.level]}</p>
        <p className="m-0 mt-1 text-[24px] font-black leading-[1.6]">
          わたしは、<span className="text-[#FFE45C]">{SENGEN_GOALS[s.goal].card}</span>ために、
          <span className="text-[#FFE45C]">{SENGEN_SUBJECTS[s.subject]}</span>を、<span className="text-[#FFE45C]">{SENGEN_PACES[s.pace]}</span>のペースで学びます。
        </p>
        <p className="m-0 mt-5 text-[12px] font-bold text-white/70">アオハルラーン　app.bluespring.co.jp/learn</p>
      </section>

      {mine ? (
        <section className="mt-6">
          <h1 className="m-0 text-[19px] font-black">宣言を、家の人に送ろう</h1>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">決めたことを、家の人にも知らせておきましょう。カードには、名前や学校は入っていません。</p>
          <SengenShare path={sengenHref(s)} />
          <Link href={start.href} className="mt-5 flex min-h-[52px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[15px] font-black text-[#15172B] no-underline">
            <span>さっそく始める：{start.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : (
        <section className="mt-6">
          <h1 className="m-0 text-[19px] font-black">おうちの方へ</h1>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">お子さんが、{SENGEN_YEAR}年の学習の目標を自分で決めて送りました。アオハルラーンは、小学校から高校までの教科を図解で学べる無料の教材です。</p>
          <p className="m-0 mt-4 text-[14px] font-black text-[#1533B8]">声のかけ方（3つの型）</p>
          <ol className="m-0 mt-1.5 grid list-decimal gap-1 pl-5 text-[14px] leading-relaxed">
            <li>答えを言う前に「どうして、そう思った？」と聞く。</li>
            <li>まちがえたら、しからずに「どこまでは分かっていた？」と一緒にさかのぼる。</li>
            <li>最後に「教えるつもりで、説明してみて」と、説明をたのむ。</li>
          </ol>
          <Link href="/learn/fuyu" className="mt-5 flex min-h-[52px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B] no-underline">
            <span>冬休みの14日の計画を、いっしょに作る</span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
      <Link href="/learn/sengen" className="mt-4 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
        {mine ? "えらび直す" : "自分の宣言カードを作る"}
      </Link>
    </LearnShell>
  );
}
