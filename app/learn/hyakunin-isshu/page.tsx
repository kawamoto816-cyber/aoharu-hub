import { SangakkiSwap } from "@/components/course/UntilWinter";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { HyakuninQuiz } from "@/components/hyakunin/Quiz";
import { PrintButton } from "@/components/station/PrintButton";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { POEMS } from "@/lib/hyakunin/data";
import { kimarijiOf } from "@/lib/hyakunin/kimariji";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/hyakunin-isshu：小倉百人一首 100首の一覧（番号・作者・上の句・下の句・かな）と「下の句えらび」（2026-12-19 流入づくり F12）。
// 冬休みの宿題・かるた大会の前に。一覧は印刷できる。歌の確かめ方は lib/hyakunin/data.ts の先頭に書いた。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/hyakunin-isshu`;
const TITLE = "百人一首 一覧｜100首の上の句・下の句・作者・読み方（ひらがなつき・無料で印刷）｜アオハルラーン";
const DESCRIPTION = "小倉百人一首の100首を、番号・作者・上の句・下の句・ひらがなの読み方つきで一覧にしました。上の句から下の句をえらぶ練習（10問）もできます。冬休みの宿題や、かるた大会の前に。登録なし・無料で、印刷もできます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

const GROUPS = [0, 1, 2, 3, 4].map((g) => POEMS.slice(g * 20, g * 20 + 20));

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "百人一首 一覧", item: PAGE_URL },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "百人一首" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="hyakunin_view" />
      <QrCode url={PAGE_URL} size={64} label="このページの QR コード" className="absolute right-0 top-0 hidden print:block" />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">国語　小倉百人一首</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight print:text-[20px]">百人一首 一覧（100首）</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
        小倉百人一首の100首を、番号・作者・上の句・下の句の順にならべました。小さい字は、ひらがなの読み方（むかしのかなづかい）です。覚えたら、下の「下の句えらび」でためせます。
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">アオハルラーン　app.bluespring.co.jp/learn/hyakunin-isshu</p>

      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="hyakunin_print" className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <a href="#quiz" className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          下の句えらびへ　↓
        </a>
        <Link href="/learn/hyakunin-isshu/kimariji" className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          決まり字 一覧　→
        </Link>
        <Link href="/learn/hyakunin-isshu/test" className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          暗記テストを印刷　→
        </Link>
      </div>
      <nav aria-label="番号でとぶ" className="mt-3 flex flex-wrap gap-x-3 text-[13px] font-bold print:hidden">
        {GROUPS.map((g) => (
          <a key={g[0].n} href={`#p${g[0].n}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
            {g[0].n}〜{g[g.length - 1].n}番
          </a>
        ))}
      </nav>

      {GROUPS.map((g) => (
        <section key={g[0].n} id={`p${g[0].n}`} className="mt-6 print:mt-3">
          <h2 className="m-0 text-[17px] font-black print:text-[13px]">
            {g[0].n}〜{g[g.length - 1].n}番
          </h2>
          <ol className="m-0 mt-2 grid list-none gap-2 p-0 print:block print:columns-2 print:gap-6">
            {g.map((p) => (
              <li key={p.n} className="break-inside-avoid rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:border-b print:border-[#bbb] print:px-0 print:py-1">
                <p className="m-0 text-[12px] font-black text-[#1533B8] print:text-[10px] print:text-[#15172B]">
                  {p.n}　{p.poet}
                  <span className="ml-1 font-bold text-[#3A3D55]">（{p.poetYomi}）</span>
                  <span className="ml-2 font-bold text-[#3A3D55]">
                    決まり字 <b className="text-[#15172B]">{kimarijiOf(p.n).ji}</b>
                  </span>
                </p>
                <p className="m-0 mt-0.5 text-[16px] font-black leading-relaxed print:text-[12px] print:leading-snug">
                  {p.kami}
                  <span className="mx-1.5 text-[#C9C6B4]">／</span>
                  {p.shimo}
                </p>
                <p className="m-0 text-[12.5px] leading-relaxed text-[#3A3D55] print:text-[9.5px] print:leading-snug">
                  {p.kamiKana}　{p.shimoKana}
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section id="quiz" className="mt-8 scroll-mt-4 print:hidden">
        <h2 className="m-0 mb-2 text-[17px] font-black">覚えたか、ためす</h2>
        <HyakuninQuiz poems={POEMS} />
      </section>

      <section className="mt-8 print:mt-3">
        <h2 className="m-0 text-[14px] font-black text-[#3A3D55] print:text-[10px]">歌の本文について</h2>
        <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55] print:text-[9px]">
          本文は、いまのかるたで広く使われている形です。古い写本やかるたには、少しちがう形の歌もあります（49番「夜は燃えて」、70番「いづくも同じ」、74番「山おろし」など）。100首を「小倉百人一首 カルタ本文」（やまとうた。底本は陽明文庫旧蔵のカルタ）と照らし合わせ、形のちがった歌は嵯峨嵐山文華館「小倉百人一首の全首を見る」で確かめました（2026年12月19日）。学校で使うかるたや教科書と表記がちがうときは、学校のものに合わせてください。
        </p>
      </section>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <SendRow path="/learn/hyakunin-isshu" text="百人一首 一覧（100首・読み方つき・下の句えらび）" place="hyakunin" />
        <Link href="/learn/hyakunin-isshu/kimariji" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>決まり字 一覧（1字決まり〜6字決まり・音別）</span>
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
        <Link href="/learn/lecture/e-japanese-4-tanka" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>短歌のきまりを図で読む（小4国語）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/fuyu" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span><SangakkiSwap before="冬休みの14日の計画を作る" after="14日の学習計画を作る" /></span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </LearnShell>
  );
}
