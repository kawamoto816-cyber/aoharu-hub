import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { PrintButton } from "@/components/station/PrintButton";
import { OSHOGATSU, SUGOROKU_KEYS, sugorokuHref } from "@/lib/course/oshogatsu";
import { TOKI_HOME } from "@/lib/course/toki";
import { PHRASES } from "@/lib/kotowaza/data";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/oshogatsu：お正月の学習あそび（2026-12-24）。ことわざかるた（読み札・取り札を印刷）と、学年別すごろくの入口。
// ことわざ・意味は lib/kotowaza/data.ts（意味は自作）から、頭の文字がちがうものだけをえらぶ。新しい事実は足さない。
const SITE = "https://app.bluespring.co.jp";
const TITLE = "お正月の学習あそび｜ことわざかるた・学年別の一問一答すごろく（無料・印刷用）｜アオハルラーン";
const DESCRIPTION = "印刷して、家族で遊べるお正月の学習あそびです。頭の文字がちがう「ことわざかるた」35枚（読み札・取り札）と、小1〜中3の学年別「一問一答すごろく」。無料・登録なしで使えます。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}${OSHOGATSU}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}${OSHOGATSU}` },
  robots: seasonRobots(SEASON_PUBLIC),
};

const PER = 10;
const seen = new Set<string>();
const CARDS = PHRASES.filter((p) => p.kind === "ことわざ" && !seen.has(p.y[0]) && seen.add(p.y[0])).sort((a, b) => a.y.localeCompare(b.y, "ja"));
const BLANKS = (PER - (CARDS.length % PER)) % PER;
const pages = <T,>(xs: T[]) => Array.from({ length: Math.ceil(xs.length / PER) }, (_, i) => xs.slice(i * PER, i * PER + PER));
const DECK = [...CARDS, ...Array.from({ length: BLANKS }, () => null)];

const Sheet = ({ kind, children }: { kind: string; children: React.ReactNode }) => (
  <section className="hidden print:block print:break-before-page">
    <p className="m-0 mb-[2mm] text-[10px]">ことわざかるた　{kind}（線にそって切ってください）　アオハルラーン app.bluespring.co.jp/learn/oshogatsu</p>
    <div className="grid grid-cols-2">{children}</div>
  </section>
);
const cell = "-ml-px -mt-px flex h-[50mm] items-center border border-dashed border-[#15172B] px-[4mm]";

export default function Page() {
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "お正月の学習あそび" }]}>
      <SeasonLand event="oshogatsu_view" />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">印刷して、家族で</p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight">お正月の学習あそび</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">かるたと、すごろく。どちらもA4の紙に印刷して、切るだけで遊べます。無料で、登録はいりません。</p>

        <section aria-labelledby="karuta-h" className="mt-6 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B]">
          <h2 id="karuta-h" className="m-0 text-[21px] font-black">ことわざかるた（{CARDS.length}枚）</h2>
          <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="flex min-h-[120px] flex-col justify-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-3">
              <span className="text-[11px] font-black text-[#1533B8]">読み札</span>
              <span className="mt-1 text-[12.5px] leading-relaxed">{CARDS[1].m}</span>
            </div>
            <div className="flex min-h-[120px] items-center gap-2.5 rounded-[10px] border-[1.5px] border-[#15172B] bg-white p-3">
              <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full border-[2.5px] border-[#D9341F] text-[24px] font-black text-[#D9341F]">{CARDS[1].y[0]}</span>
              <span className="text-[15px] font-black leading-snug">{CARDS[1].p}</span>
            </div>
          </div>
          <PrintButton event="karuta_print" className="mt-4 min-h-[52px] w-full rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[16px] font-black text-[#15172B]" />
          <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">A4たて・全{pages(DECK).length * 2}枚（読み札{pages(DECK).length}枚・取り札{pages(DECK).length}枚）。厚めの紙がおすすめです。何も書いていない札{BLANKS}枚には、自分で作ったことわざを書けます。</p>
          <h3 className="m-0 mt-4 text-[15px] font-black">遊び方</h3>
          <ul className="m-0 mt-1 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed">
            <li><b>ふつう</b>：読む人が、ことわざと意味を読む。頭の文字の札を取る。</li>
            <li><b>むずかしい</b>：読む人は、意味だけを読む。どのことわざか考えて取る。</li>
            <li><b>ひとりで</b>：読み札の意味を見て、ことわざを言ってから、取り札をさがす。</li>
          </ul>
        </section>

        <section aria-labelledby="sugoroku-h" className="mt-6 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B]">
          <h2 id="sugoroku-h" className="m-0 text-[21px] font-black">一問一答すごろく（学年別）</h2>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">止まったマスの問いに答えて進みます。12月までに習う目安の単元から出ます。答えの紙つき。</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {SUGOROKU_KEYS.map((k) => (
              <Link key={k} href={sugorokuHref(k)} className="flex min-h-[52px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] text-[17px] font-black text-[#15172B] no-underline">
                {k.startsWith("sho") ? "小" : "中"}
                {k.slice(3)}
              </Link>
            ))}
          </div>
        </section>

        <h2 className="m-0 mt-8 text-[17px] font-black">ほかにも</h2>
        <div className="mt-2 grid gap-2">
          {[
            { href: "/learn/hyakunin-isshu", label: "百人一首 一覧（100首・下の句えらび）" },
            { href: "/learn/sengen", label: "新年の宣言カードを作る" },
            { href: TOKI_HOME, label: "アオハル冬期講習（0円・14日の時間割）" },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
              <span>{x.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        <div className="mt-4">
          <SendRow path={OSHOGATSU} text="お正月の学習あそび（ことわざかるた・一問一答すごろく。印刷用）" place="oshogatsu" />
        </div>
        <details className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3">
          <summary className="min-h-[32px] cursor-pointer text-[15px] font-black">かるたのことわざ{CARDS.length}と意味を見る</summary>
          <dl className="m-0 mt-2 grid gap-2">
            {CARDS.map((c) => (
              <div key={c.p}>
                <dt className="text-[14.5px] font-black">{c.p}<span className="ml-1 text-[11.5px] font-bold text-[#5A5D73]">（{c.y}）</span></dt>
                <dd className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">{c.m}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

      {pages(DECK).map((pg, i) => (
        <Sheet key={`y${i}`} kind={`読み札 ${i + 1}`}>
          {pg.map((c, j) => (
            <div key={j} className={`${cell} flex-col !items-start justify-center`}>
              {c ? (
                <>
                  <span className="text-[15px] font-black leading-snug">{c.p}</span>
                  <span className="text-[10px]">{c.y}</span>
                  <span className="mt-[2mm] text-[12px] leading-relaxed">{c.m}</span>
                </>
              ) : (
                <span className="text-[10px]">自分で作ろう（ことわざ・意味）</span>
              )}
            </div>
          ))}
        </Sheet>
      ))}
      {pages(DECK).map((pg, i) => (
        <Sheet key={`t${i}`} kind={`取り札 ${i + 1}`}>
          {pg.map((c, j) => (
            <div key={j} className={`${cell} gap-[4mm]`}>
              <span className="flex h-[20mm] w-[20mm] flex-none items-center justify-center rounded-full border-[3px] border-[#D9341F] text-[34px] font-black text-[#D9341F]">{c ? c.y[0] : ""}</span>
              {c && <span className="text-[19px] font-black leading-snug">{c.p}</span>}
            </div>
          ))}
        </Sheet>
      ))}
    </LearnShell>
  );
}
