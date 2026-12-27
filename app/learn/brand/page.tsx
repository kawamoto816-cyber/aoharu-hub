import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";

// /learn/brand：アオハルラーンのブランドのページ（2026-12-17 戦略キュー S54）。
// 合言葉は じゅんさんが 12/17 に決めた「ためして、わかって、教えてみる。」。
// 書くのはいまある事実だけ：無料・登録なしで使えるもの、さかのぼり、成果カード（名前なし）、先生向けの無料のひな形・パネル、塾向けの案内。
// 成績や合格の約束、No.1・最短などの言い方はしない。生徒も読むページなので、料金は書かず、有料の案内は保護者・塾のページへのリンクだけ。
// 新しいページなので、本番で目で確かめるまで検索には出さない（noindex・robots・リンクなし）。

export const metadata: Metadata = {
  title: "ためして、わかって、教えてみる。｜アオハルラーン（確認用）",
  robots: { index: false, follow: false },
};

const box = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";

const WORDS = [
  ["ためして", "読む前に、確認の問いを3問。自分の「わからない」を、先に見つけます。"],
  ["わかって", "図と授業で、わからなかった所を読みます。1問もできなければ、その前に必要な単元へもどります。"],
  ["教えてみる", "まちがえているキャラクター「ハル」に、正しい内容とわけを教えます。教えられたら、もう一度ためします。"],
] as const;

const PROMISES = [
  ["授業と問題は、登録なし・無料", "小学校から高校までの授業・確認の問い・単元模試・さかのぼり・計画づくりは、登録しなくても無料で使えます。"],
  ["つまずいたら、前の学年までもどれる", "わからない単元があれば、その前に必要な単元へさかのぼれます。学年はさかのぼっても大丈夫です。"],
  ["成績や合格は、約束しない", "どれだけ上がる、受かる、とは書きません。ここで書くのは、使えるものと、その使い方だけです。"],
] as const;

const ROLES = [
  ["生徒", "単元を、ためす → わかる → 教える の順で進める。まちがえたら、さかのぼる。", [["/learn/hajime", "60秒でためす"]]],
  ["保護者", "お子さんが送る成果カード（名前は入りません）で、きょう進めた単元を見る。有料のサービスの案内も、こちらにまとめています。", [["/learn/hogosha", "保護者の方へ"]]],
  ["学校の先生", "授業で使う1枚ガイドなどのひな形を、無料で印刷する。単元ごとに、確認の問いの印刷・教室での提示・リンクの配布ができます。登録はいりません。", [["/learn/sensei", "先生向けのひな形"]]],
  ["塾・教室", "全単元を教材として使い、先生用のページで生徒の学習を一覧で見る。", [["/juku", "塾・教室向けのご案内"], ["/donyu", "導入のご案内（学校の方も）"]]],
] as const;

export default function BrandPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "アオハルラーンについて" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルラーン</p>
      <h1 className="m-0 mt-2 text-[30px] font-black leading-tight sm:text-[36px]"><span className="inline-block">ためして、</span><span className="inline-block">わかって、</span><span className="inline-block">教えてみる。</span></h1>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-[#3A3D55]">小学校から高校までの単元を、この順で1つずつ。読むだけで終わらせず、自分でためして、人に教えられるところまで進めます。</p>

      <ol className="m-0 mt-6 grid list-none gap-2 p-0">
        {WORDS.map(([h, t], i) => (
          <li key={h} className="flex gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">{i + 1}</span>
            <span className="min-w-0">
              <b className="block text-[16px]">{h}</b>
              <span className="text-[14px] leading-relaxed text-[#3A3D55]">{t}</span>
            </span>
          </li>
        ))}
      </ol>
      <Link href="/learn/manabikata" className="mt-2 inline-block text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
        学び方と、そのもとにした研究を見る
      </Link>

      <section className={`${box} mt-8`}>
        <h2 className="m-0 text-[19px] font-black">3つの約束</h2>
        <ol className="m-0 mt-3 grid list-none gap-3 p-0">
          {PROMISES.map(([h, t], i) => (
            <li key={h}>
              <p className="m-0 text-[15px] font-black">
                {i + 1}. {h}
              </p>
              <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">{t}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${box} mt-4`}>
        <h2 className="m-0 text-[19px] font-black">だれが、どう使うか</h2>
        <div className="mt-3 grid gap-3">
          {ROLES.map(([who, what, links]) => (
            <div key={who} className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-3">
              <p className="m-0 text-[15px] font-black">{who}</p>
              <p className="m-0 mt-1 text-[14px] leading-relaxed">{what}</p>
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="mr-4 mt-1.5 inline-block text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  {label} →
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={`${box} mt-4`}>
        <h2 className="m-0 text-[19px] font-black">なぜ無料なのか</h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed">
          授業と問題は、住んでいる場所や家の事情に関係なく、だれでも使えるようにしたいからです。人が見守る自習の時間や、入試の直前コース、志望理由書の添削のように、人の手や費用がかかるものだけを有料にしています。
        </p>
      </section>

      <Link href="/learn/hajime" className="mt-6 flex min-h-[52px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[15px] font-black text-[#15172B] no-underline">
        <span>60秒で、ためしてみる</span>
        <span aria-hidden="true">→</span>
      </Link>
    </LearnShell>
  );
}
