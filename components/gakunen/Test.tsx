import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { SendRow } from "@/components/season/SendRow";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { PrintButton } from "@/components/station/PrintButton";
import { gakunenHref, gakunenTest, gakunenTestHref, type GakunenGrade } from "@/lib/gakunen";
import { matomeTestHref } from "@/lib/matome/sets";
import { testMakerHref } from "@/lib/testmaker";

// 学年まとめテスト（2026-12-20 第5便 K1）。/learn/gakunen/<学年>/test。
// 教科（セット）ごとに5問ずつ、単元をまんべんなく拾う（lib/gakunen の gakunenTest）。問いは単元データの確認の問いだけ。
// 画面では「答えを見る」で開き、印刷では問いのあとに答えのページを出す（一問一答テスト components/matome/Test.tsx と同じ作り）。

const SITE = "app.bluespring.co.jp";

export function GakunenTest({ g }: { g: GakunenGrade }) {
  const k = g.kids;
  const blocks = gakunenTest(g);
  const total = blocks.reduce((a, b) => a + b.items.length, 0);
  let no = 0;
  const numbered = blocks.map((b) => ({ ...b, items: b.items.map((q) => ({ ...q, no: ++no })) }));
  const T = k
    ? {
        title: `${g.label}の まとめテスト`,
        lead: `${g.label}の 教科《きょうか》ごとに 5問《もん》ずつ、全《ぜん》${total}問《もん》です。答《こた》えは、問《と》いの 下《した》の「答《こた》えを見《み》る」で ひらきます。`,
        open: "答《こた》えを見《み》る",
        ans: "答《こた》え：",
        answers: "答《こた》えと わけ",
        back: `${g.label}の 総復習《そうふくしゅう》へ`,
        name: "名前《なまえ》",
        review: "図《ず》で ふり返《かえ》る",
        moreTest: "の 問《と》いを ぜんぶ 解《と》く",
      }
    : {
        title: `${g.label}の5教科まとめテスト`,
        lead: `${g.label}の教科ごとに5問ずつ、全${total}問です。答えは、問いの下の「答えを見る」で開きます。社会は地理・歴史・公民の3分野から出しています。まだ習っていない分野は、とばしてください。`,
        open: "答えを見る",
        ans: "答え：",
        answers: "答えとわけ",
        back: `${g.label}の総復習へ`,
        name: "名前",
        review: "図解でふり返る",
        moreTest: "の問いをぜんぶ解く",
      };
  return (
    <>
      <SeasonLand event="gakunen_test_view" id={g.key} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        <Rich text={k ? "学年《がくねん》の まとめテスト" : "学年のまとめテスト"} />
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={`${T.title}（${k ? `全《ぜん》${total}問《もん》` : `全${total}問`}）`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-[2] text-[#3A3D55] print:hidden">
        <Rich text={T.lead} />
      </p>
      <p className="m-0 mt-2 hidden text-[12px] print:block">
        　　月　　日　　<Rich text={T.name} />（　　　　　　　　　　　　）　　アオハルラーン　{SITE}{gakunenTestHref(g.key)}
      </p>

      <QrCode url={`https://${SITE}${gakunenTestHref(g.key)}`} size={72} label="このまとめテストの QR コード" className="absolute right-0 top-0 hidden print:block" />
      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="gakunen_test_print" id={g.key} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href={gakunenHref(g.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <Rich text={T.back} />
          <span aria-hidden="true">　→</span>
        </Link>
      </div>

      <div className="mt-6 grid gap-6 print:mt-3 print:block">
        {numbered.map(({ set, items }) => (
          <section key={set.id} className="print:mt-3">
            <h2 className="m-0 break-after-avoid text-[17px] font-black print:text-[14px]">
              <Rich text={set.nameRuby ?? set.name} />
            </h2>
            <ol className="m-0 mt-2 grid list-none gap-2 p-0 print:mt-1 print:gap-1.5">
              {items.map((c) => (
                <li key={c.no} className="break-inside-avoid rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:p-0">
                  <p className="m-0 text-[14.5px] font-bold leading-relaxed print:text-[12.5px]">
                    <span className="mr-1.5 font-black text-[#1533B8]">Q{c.no}.</span>
                    <Rich text={c.q} />
                  </p>
                  <div aria-hidden="true" className="mt-1 hidden h-[26px] border-b border-dashed border-[#999] print:block" />
                  <details className="group mt-1.5 print:hidden">
                    <summary className="inline-flex min-h-[36px] cursor-pointer list-none items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[12.5px] font-black [&::-webkit-details-marker]:hidden">
                      <Rich text={T.open} />
                    </summary>
                    <div className="mt-2 rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                      <p className="m-0 text-[14.5px] font-black">
                        <Rich text={T.ans} />
                        <Rich text={c.a} />
                      </p>
                      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                        <Rich text={c.why} />
                      </p>
                      <Link href={`/learn/lecture/${c.unit}`} className="mt-1 inline-flex min-h-[40px] items-center text-[12.5px] font-bold text-[#1533B8] underline underline-offset-2">
                        <span>
                          <Rich text={`${c.unitName}${k ? "を " : "を"}${T.review}`} />
                        </span>
                      </Link>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            <Link href={matomeTestHref(set.id)} className="mt-1.5 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2 print:hidden">
              <span>
                <Rich text={`${set.nameRuby ?? set.name}${T.moreTest}`} />
              </span>
            </Link>
          </section>
        ))}
      </div>

      {/* 印刷のときだけ：答えのページ */}
      <section className="hidden print:block print:break-before-page">
        <h2 className="m-0 text-[16px] font-black">
          <Rich text={`${T.title}　${T.answers}`} />
        </h2>
        <ol className="m-0 mt-3 grid list-none gap-1.5 p-0">
          {numbered.flatMap(({ items }) =>
            items.map((c) => (
              <li key={c.no} className="break-inside-avoid text-[12.5px] leading-relaxed">
                <b>Q{c.no}. </b>
                <b>
                  <Rich text={c.a} />
                </b>
                <span className="text-[#3A3D55]">
                  　<Rich text={c.why} />
                </span>
              </li>
            )),
          )}
        </ol>
      </section>

      <nav aria-label="ほかのページ" className="mt-8 grid gap-2 print:hidden">
        <Link href={gakunenHref(g.key)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>
            <Rich text={T.back} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href={testMakerHref(g.key)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>
            <Rich text={k ? "テストの 範囲《はんい》の 単元《たんげん》だけで テストを 作《つく》る" : "テスト範囲の単元だけでテストを作る（範囲テストメーカー）"} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        <SendRow path={gakunenTestHref(g.key)} text={`${g.label}のまとめテスト（全${total}問・答えつき）`} place="gakunen_test" kids={k} />
        <ClassroomShare path={gakunenTestHref(g.key)} place="gakunen_test" />
        <Link href="/learn/sensei#riyo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </nav>
    </>
  );
}
