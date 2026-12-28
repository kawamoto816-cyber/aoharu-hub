import { SeasonLand } from "@/components/season/SeasonLand";
import { QrCode } from "@/components/season/QrCode";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { SendRow } from "@/components/season/SendRow";
import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { PrintButton } from "@/components/station/PrintButton";
import { ForPrinters } from "@/components/toc/ForPrinters";
import { getLecture } from "@/lib/lecture";
import { MATOME_HOME, matomeHref, type MatomeSet } from "@/lib/matome/sets";
import { testMakerHrefOfSet } from "@/lib/testmaker";
import { YOGO_MIN, yogoOf } from "@/lib/yogo";
import { yogoCardsHref } from "@/lib/yogo/cards";

// 学年・科目ごとの「一問一答テスト」（2026-12-19 流入づくり F2）。/learn/matome/<set>/test。
// 問いは単元データの確認の問い（lec.check）だけ。画面では「答えを見る」で開き、印刷では問いのあとに答えのページを出す。

const SITE = "app.bluespring.co.jp";

export function MatomeTest({ set, total }: { set: MatomeSet; total: number }) {
  const kids = set.level === "sho";
  const T = kids
    ? {
        title: "一問一答《いちもんいっとう》テスト",
        lead: `全《ぜん》${total}問《もん》。答《こた》えは、問《と》いの 下《した》の「答《こた》えを見《み》る」で ひらきます。`,
        open: "答《こた》えを見《み》る",
        ans: "答《こた》え：",
        answers: "答《こた》えと わけ",
        matome: "要点《ようてん》の まとめへ",
        name: "名前《なまえ》",
      }
    : { title: "一問一答テスト", lead: `全${total}問。答えは、問いの下の「答えを見る」で開きます。`, open: "答えを見る", ans: "答え：", answers: "答えとわけ", matome: "要点のまとめへ", name: "名前" };
  let no = 0;
  const blocks = set.units.map((u) => {
    const lec = getLecture(u.id);
    return { u, lec, items: (lec?.check ?? []).map((c) => ({ ...c, no: ++no })) };
  });
  return (
    <>
      <SeasonLand event="matome_test_view" id={set.id} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        一問一答　{set.levelName}・{set.subject}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={`${set.nameRuby ?? set.name} ${T.title}`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
        <Rich text={T.lead} />
      </p>
      <p className="m-0 mt-2 hidden text-[12px] print:block">
        　　月　　日　　<Rich text={T.name} />（　　　　　　　　　　　　）　　アオハルラーン　{SITE}/learn/matome/{set.id}/test
      </p>

      <QrCode url={`https://${SITE}/learn/matome/${set.id}/test`} size={72} label="この一問一答の QR コード" className="absolute right-0 top-0 hidden print:block" />
      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="matome_test_print" id={set.id} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href={matomeHref(set.id)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <Rich text={T.matome} />
          <span aria-hidden="true">　→</span>
        </Link>
      </div>
      <ForPrinters place="matome_test" gradeKey={set.level} className="mt-3" />

      <div className="mt-6 grid gap-5">
        {blocks.map(({ u, lec, items }) =>
          lec && items.length ? (
            <section key={u.id} className="break-inside-avoid">
              <h2 className="m-0 text-[15px] font-black">
                <Link href={`/learn/lecture/${u.id}`} className="text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
                  <Rich text={lec.nameRuby ?? u.name} />
                </Link>
              </h2>
              <ol className="m-0 mt-2 grid list-none gap-2 p-0">
                {items.map((c) => (
                  <li key={c.no} className="rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:p-0">
                    <p className="m-0 text-[14.5px] font-bold leading-relaxed">
                      <span className="mr-1.5 font-black text-[#1533B8]">Q{c.no}.</span>
                      <Rich text={c.q} />
                    </p>
                    <div aria-hidden="true" className="mt-1.5 hidden h-[34px] border-b border-dashed border-[#999] print:block" />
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
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
          ) : null,
        )}
      </div>

      {/* 印刷のときだけ：答えのページ */}
      <section className="hidden print:block print:break-before-page">
        <h2 className="m-0 text-[16px] font-black">
          <Rich text={`${set.nameRuby ?? set.name} ${T.title}　${T.answers}`} />
        </h2>
        <ol className="m-0 mt-3 grid list-none gap-1.5 p-0">
          {blocks.flatMap(({ items }) =>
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
        <Link href={matomeHref(set.id)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>
            <Rich text={`${set.nameRuby ?? set.name}のまとめ`} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        {yogoOf(set).length >= YOGO_MIN && (
          <Link href={yogoCardsHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{set.name}の暗記カード（めくって覚える・印刷して折る）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {testMakerHrefOfSet(set.id) && (
          <Link href={testMakerHrefOfSet(set.id)!} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>範囲テストメーカー（テスト範囲の単元だけで確認テストを作る）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <Link href={MATOME_HOME} className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          まとめと一問一答の一覧（小学校・中学校・高校）
        </Link>
        <SendRow path={`/learn/matome/${set.id}/test`} text={`${set.name} 一問一答テスト（全${total}問・答えつき）`} place="matome_test" kids={kids} />
        <ClassroomShare path={`/learn/matome/${set.id}/test`} place="matome_test" />
        <Link href="/learn/sensei#riyo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </nav>
    </>
  );
}
