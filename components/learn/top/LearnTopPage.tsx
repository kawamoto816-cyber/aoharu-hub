import Link from "next/link";
import { Avatar } from "@/components/jugyo/Avatar";
import { LearnShell } from "@/components/learn/LearnShell";
import { LearnMoreMap } from "@/components/learn/LearnMoreMap";
import { LegacyHashRedirect } from "@/components/learn/LegacyHashRedirect";
import { LectureFigure } from "@/components/lecture/Figure";
import { SeasonLand } from "@/components/season/SeasonLand";
import { TrackedLink } from "@/components/TrackedLink";
import { topBooks, topCounts, topShelves } from "@/lib/learn/top";
import { PlusHomeBar } from "@/components/plus/PlusHomeBar";
import { PvCard } from "@/components/pv/PvCard";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";
import { Covers } from "./Covers";
import { LearnTop } from "./LearnTop";

// アオハルラーンの表紙の新しい形「開いている本棚」（2026-12-28 じゅんさんの依頼：/learn の UI/UX の見直し）。
// 確認用：/learn/v2。OK が出たら lib/toc/flags.ts の TOC_LIVE.learnTop を true にする（/learn がこの形になる）。
//   1 本棚（学年をえらぶ・さがす・つづきから）→ 2 えらんだ学年の棚 → 3 1冊ひらいてみる → 4 ほかの棚 → 5 受付（だれの方も）→ 6 この本棚のこと → 7 もくじ（ぜんぶのページ）
// 書き方の決まり：「有料級」「塾レベル」のような言葉は書かない（形で見せる）。「無料」には「一部の機能は有料」を添える。生徒の画面なので、有料の案内は出さない。

const motion = `
.lt-door{position:absolute;top:0;bottom:0;width:50%;background:#0E2380;pointer-events:none;animation:lt-open .85s cubic-bezier(.7,0,.2,1) .12s forwards}
.lt-door-l{left:0;border-right:3px solid #FFE45C;transform-origin:left}
.lt-door-r{right:0;border-left:3px solid #FFE45C;transform-origin:right}
@keyframes lt-open{to{transform:scaleX(0)}}
.lt-step{animation:lt-step .38s ease-out both}
@keyframes lt-step{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lt-door{display:none}.lt-step{animation:none}}
@media print{.lt-door{display:none}}
`;

const DESK = [
  { href: "/start", look: "chapi", who: "はじめての方", what: "使い方を見る" },
  { href: "/parents", look: "asahi", who: "保護者の方", what: "ご案内を見る" },
  { href: "/learn/sensei", look: "kaname", who: "先生・塾の方", what: "授業で使う" },
] as const;

export function LearnTopPage({ place }: { place: "live" | "v2_preview" }) {
  const shelves = topShelves();
  const books = topBooks();
  const c = topCounts();
  const n = (x: number) => x.toLocaleString("ja-JP");
  return (
    <LearnShell crumbs={[]}>
      <style>{motion}</style>
      <LegacyHashRedirect />
      <SeasonLand event="learn_top_view" id={place} />
      {/* アオハル プラスルームの公開のあと：ログイン中の人には、いちばん上に「あなたの部屋へ」（ログインしていない人には出ない） */}
      {TOC_LIVE.plusRoom && <PlusHomeBar />}
      <LearnTop
        shelves={shelves}
        books={books}
        figures={books.map((b) => <LectureFigure key={b.unit} fig={b.figure} no={b.figureNo} />)}
        units={c.units}
        place={place}
        // アオハル プラスルームの公開のあと：本棚のすぐ下に、とびら（/plus）への入口。値段・申し込みは出さない
        after={
          TOC_LIVE.plusRoom ? (
            <TrackedLink
              href={PLUS.path}
              event="learn_top_cover"
              params={{ row: "plus", href: PLUS.path }}
              className="mt-6 flex items-center gap-3 rounded-[18px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] no-underline shadow-[4px_4px_0_#1533B8] transition hover:-translate-y-0.5"
            >
              <span aria-hidden="true" className="flex h-11 w-11 flex-none items-center justify-center rounded-[12px] bg-[#1533B8] text-[22px] font-black leading-none text-white">
                ＋
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-black text-[#1533B8]">{PLUS.tagline}</span>
                <span className="block text-[17px] font-black leading-snug">{PLUS.full}</span>
                <span className="block text-[13px] leading-relaxed text-[#3A3D55]">読んだ授業・模試の点・まちがえた問題が、記録に残ります。次のテストの目標を決めると、きょうやることが出ます。</span>
              </span>
              <span aria-hidden="true" className="flex-none text-[18px] font-black text-[#1533B8]">
                →
              </span>
            </TrackedLink>
          ) : undefined
        }
      />

      <div className="mt-6">
        <Covers />
      </div>

      {/* 受付：だれの方も、ここから */}
      <section aria-labelledby="desk-h" className="mt-14">
        <h2 id="desk-h" className="m-0 text-[20px] font-black sm:text-[23px]">
          受付
        </h2>
        <ul className="m-0 mt-3 grid list-none gap-3 p-0 sm:grid-cols-3">
          {DESK.map((d) => (
            <li key={d.href}>
              <TrackedLink href={d.href} event="learn_top_cover" params={{ row: "desk", href: d.href }} className="flex min-h-[76px] items-center gap-3 rounded-[18px] bg-white px-4 text-[#15172B] no-underline shadow-[0_3px_12px_rgba(21,23,43,.1)] transition hover:shadow-[0_8px_20px_rgba(21,23,43,.16)]">
                <Avatar look={d.look} size={46} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[16.5px] font-black">{d.who}</span>
                  <span className="block text-[13px] font-bold text-[#1533B8]">{d.what} →</span>
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
        {/* 全体を28秒で（動画。値段は出てこない） */}
        <PvCard id="cm" place="learn_top" className="mt-3 sm:max-w-[420px]" />
      </section>

      {/* この本棚のこと：数と、つくっている人（数字は教材のデータから数える） */}
      <section aria-labelledby="about-h" className="mt-12 rounded-[22px] bg-white px-5 py-6 shadow-[0_3px_12px_rgba(21,23,43,.08)] sm:px-8 sm:py-8">
        <h2 id="about-h" className="m-0 text-[20px] font-black sm:text-[23px]">
          この本棚のこと
        </h2>
        <dl className="m-0 mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
          {[
            ["図解の授業", c.units],
            ["声の授業", c.voice],
            ["単元模試", c.moshi],
            ["名作の朗読", c.recite],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col-reverse border-l-4 border-[#FFE45C] pl-3">
              <dt className="text-[13px] font-bold text-[#5A5D73]">{k}</dt>
              <dd className="m-0 text-[30px] font-black leading-none tabular-nums sm:text-[34px]">{n(v as number)}</dd>
            </div>
          ))}
        </dl>
        <p className="m-0 mt-5 text-[13.5px] leading-[1.9] text-[#3A3D55]">
          運営は株式会社ブルースプリングです。登録なしで、無料で使えます（一部の機能は有料）。まちがいを見つけたとき・授業で使うとき・取材のご相談は
          <Link href="/learn/contact?from=/learn" className="mx-1 font-black text-[#1533B8] underline underline-offset-4">
            お問い合わせ
          </Link>
          へ。
        </p>
      </section>

      {/* もくじ：ぜんぶのページ（いまの /learn の下にある表と同じ） */}
      <details className="group mt-6 rounded-[22px] bg-[#EFEADB]">
        <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-3 px-5 text-[17px] font-black sm:px-8 [&::-webkit-details-marker]:hidden">
          もくじ（ぜんぶのページ）
          <span aria-hidden="true" className="ml-auto text-[20px] text-[#1533B8] transition-transform group-open:rotate-90">
            ›
          </span>
        </summary>
        <div className="px-3 pb-5 sm:px-6">
          <LearnMoreMap />
        </div>
      </details>
    </LearnShell>
  );
}
