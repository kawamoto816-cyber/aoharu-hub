import type { Metadata } from "next";
import Link from "next/link";
import { KimarijiQuiz, type KimarijiCard } from "@/components/hyakunin/KimarijiQuiz";
import { LearnShell } from "@/components/learn/LearnShell";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { PrintButton } from "@/components/station/PrintButton";
import { POEMS } from "@/lib/hyakunin/data";
import { KIMARIJI, KIMARIJI_COUNTS, kimarijiOf } from "@/lib/hyakunin/kimariji";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/hyakunin-isshu/kimariji：百人一首の決まり字 一覧（2026-12-20 第5便 K2）。1月のかるた大会の前に。
// 決まり字は、100首の読みを比べて計算で出している（lib/hyakunin/kimariji.ts）。読み方は、全日本かるた協会の読唱の資料で確かめた。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/hyakunin-isshu/kimariji`;
const TITLE = "百人一首の決まり字 一覧｜1字決まり〜6字決まり・音別の表（クイズつき・無料で印刷）｜アオハルラーン";
const DESCRIPTION = `小倉百人一首100首の決まり字を、長さごと（1字決まり${KIMARIJI_COUNTS[0]}首・2字決まり${KIMARIJI_COUNTS[1]}首・3字決まり${KIMARIJI_COUNTS[2]}首・4字${KIMARIJI_COUNTS[3]}首・5字${KIMARIJI_COUNTS[4]}首・6字${KIMARIJI_COUNTS[5]}首）と、頭の音ごとに一覧にしました。決まり字を見て取り札をえらぶ練習もできます。かるた大会の前に。登録なし・無料で、印刷できます。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

const BY_N = new Map(POEMS.map((p) => [p.n, p]));
const CARDS: KimarijiCard[] = KIMARIJI.map((k) => {
  const p = BY_N.get(k.n)!;
  return { n: k.n, ji: k.ji, len: k.len, head: k.head, tomo: k.tomo, kami: p.kami, shimo: p.shimo, shimoKana: p.shimoKana, poet: p.poet };
});
const sortJi = (a: KimarijiCard, b: KimarijiCard) => a.ji.localeCompare(b.ji, "ja");
const BY_LEN = [1, 2, 3, 4, 5, 6].map((len) => ({ len, cards: CARDS.filter((c) => c.len === len).sort(sortJi) }));
// 頭の音ごと（枚数の少ない音から。同じ枚数の中は、覚え方でよく使われる順）
const HEAD_ORDER = "むすめふさほせうつしもゆいちひきはやよかみたこおわなあ";
const HEADS = [...new Set(CARDS.map((c) => c.head))]
  .map((h) => ({ head: h, cards: CARDS.filter((c) => c.head === h).sort(sortJi) }))
  .sort((a, b) => a.cards.length - b.cards.length || HEAD_ORDER.indexOf(a.head) - HEAD_ORDER.indexOf(b.head));
const HEAD_GROUPS = [...new Set(HEADS.map((h) => h.cards.length))].map((n) => ({ n, heads: HEADS.filter((h) => h.cards.length === n) }));

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "百人一首 一覧", item: `${SITE}/learn/hyakunin-isshu` },
      { "@type": "ListItem", position: 3, name: "決まり字 一覧", item: PAGE_URL },
    ],
  };
  const k44 = kimarijiOf(44);
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/hyakunin-isshu", label: "百人一首" }, { label: "決まり字" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="kimariji_view" />
      <QrCode url={PAGE_URL} size={64} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">国語　小倉百人一首</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight print:text-[20px]">百人一首の決まり字 一覧</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:text-[10.5px]">
        決まり字は、歌が読まれたときに「この札だ」と決まる、出だしの音です。たとえば「む」で始まる歌は87番だけなので、「む」と聞こえたら札が取れます。ここでは、100首の読みをくらべて、決まり字を長さごとと、頭の音ごとにならべました。
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">アオハルラーン　app.bluespring.co.jp/learn/hyakunin-isshu/kimariji</p>

      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="kimariji_print" className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <a href="#quiz" className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          決まり字で札をとる　↓
        </a>
      </div>

      <section className="mt-6 print:mt-3">
        <h2 className="m-0 text-[17px] font-black print:text-[13px]">決まり字の長さと数</h2>
        <div className="mt-2 grid grid-cols-3 gap-2 print:grid-cols-6 print:gap-1">
          {BY_LEN.map(({ len, cards }) => (
            <a key={len} href={`#len${len}`} className="rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2 py-2 text-center text-[#15172B] no-underline print:rounded-none print:border print:border-[#bbb] print:py-1">
              <b className="block text-[14px] print:text-[10.5px]">{len}字決まり</b>
              <span className="text-[20px] font-black text-[#1533B8] print:text-[12px] print:text-[#15172B]">{cards.length}</span>
              <span className="text-[12px] font-bold print:text-[9.5px]">首</span>
            </a>
          ))}
        </div>
      </section>

      {BY_LEN.map(({ len, cards }) => (
        <section key={len} id={`len${len}`} className="mt-7 scroll-mt-4 print:mt-3">
          <h2 className="m-0 text-[17px] font-black print:text-[13px]">
            {len}字決まり（{cards.length}首）
          </h2>
          <ol className="m-0 mt-2 grid list-none gap-2 p-0 print:block print:columns-2 print:gap-6">
            {cards.map((c) => (
              <li key={c.n} className="break-inside-avoid rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:border-b print:border-[#bbb] print:px-0 print:py-1">
                <p className="m-0 flex items-baseline gap-2">
                  <b className="text-[22px] font-black leading-tight tracking-wider text-[#1533B8] print:text-[14px] print:text-[#15172B]">{c.ji}</b>
                  <span className="text-[12px] font-bold text-[#3A3D55] print:text-[9.5px]">
                    {c.n}番　{c.poet}
                  </span>
                </p>
                <p className="m-0 mt-0.5 text-[14.5px] font-bold leading-relaxed print:text-[10.5px] print:leading-snug">{c.kami}</p>
                <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55] print:text-[10px] print:leading-snug">
                  <span className="mr-1 text-[11px] font-black text-[#1533B8] print:text-[#15172B]">取り札</span>
                  {c.shimoKana}
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section id="oto" className="mt-8 scroll-mt-4 print:mt-4 print:break-inside-avoid">
        <h2 className="m-0 text-[17px] font-black print:text-[13px]">頭の音ごとの決まり字</h2>
        <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55] print:text-[10px]">
          同じ音で始まる札が何枚あるかを知っていると、覚えやすくなります。1枚しかない音は、その1音で決まります。
        </p>
        <div className="mt-2 grid gap-2 print:gap-1">
          {HEAD_GROUPS.map(({ n, heads }) => (
            <div key={n} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:border-b print:border-[#bbb] print:px-0 print:py-1">
              <p className="m-0 text-[13px] font-black text-[#1533B8] print:text-[10.5px] print:text-[#15172B]">
                {n}枚ずつ：{heads.map((h) => h.head).join("・")}
              </p>
              <ul className="m-0 mt-1 grid list-none gap-0.5 p-0">
                {heads.map((h) => (
                  <li key={h.head} className="text-[14px] leading-relaxed print:text-[10.5px] print:leading-snug">
                    <b className="mr-1.5">{h.head}</b>
                    {h.cards.map((c) => c.ji).join("・")}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="quiz" className="mt-8 scroll-mt-4 print:hidden">
        <h2 className="m-0 mb-2 text-[17px] font-black">決まり字で札をとる</h2>
        <KimarijiQuiz cards={CARDS} />
      </section>

      <section className="mt-8 print:mt-3">
        <h2 className="m-0 text-[14px] font-black text-[#3A3D55] print:text-[10px]">決まり字の書き方について</h2>
        <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55] print:text-[9px]">
          かるたは読まれた音で取るので、決まり字は今の読み方で書いています（78番「淡路島」は「あわじ」、39番「浅茅生の」は「あさじ」、26番「小倉山」は「おぐ」）。助詞の「は」「を」は、そのまま書いています。
          44番「逢ふことの」は「おおことの」と読むので、「おおえ」「おおけ」と区別がつく{k44.len}字目までの「{k44.ji}」を決まり字にしています。書いてある字のまま「あふ」の2字で決まる、とする一覧もあります。
          読み方は、全日本かるた協会の読唱の資料（
          <a href="https://www.karuta.or.jp/karuta/reading/" className="text-[#1533B8] underline underline-offset-2 print:text-[#15172B]" target="_blank" rel="noopener noreferrer">
            競技かるたの読み方
          </a>
          ）で確かめました。
        </p>
      </section>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <SendRow path="/learn/hyakunin-isshu/kimariji" text="百人一首の決まり字 一覧（クイズつき）" place="kimariji" />
        <Link href="/learn/hyakunin-isshu" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>百人一首 一覧（100首の上の句・下の句・作者）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/hyakunin-isshu#quiz" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>上の句から下の句をえらぶ練習</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/hyakunin-isshu/test" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>百人一首テスト メーカー（番号の範囲をえらんで、暗記テストを印刷）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/kotowaza" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>ことわざ・慣用句・四字熟語</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </LearnShell>
  );
}
