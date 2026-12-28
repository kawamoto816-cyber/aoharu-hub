import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";
import { yogoCardsHref } from "@/lib/yogo/cards";
import { testMakerHrefOfSet } from "@/lib/testmaker";
import { SeasonLand } from "@/components/season/SeasonLand";
import { QrCode } from "@/components/season/QrCode";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { SendRow } from "@/components/season/SendRow";
import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { PrintButton } from "@/components/station/PrintButton";
import { ForPrinters } from "@/components/toc/ForPrinters";
import { KyotsuBridge } from "@/components/lecture/v2/KyotsuBridge";
import { getLecture } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { MATOME_HOME, matomeTestHref, type MatomeSet } from "@/lib/matome/sets";
import { gakunenHref, gakunenOfSet } from "@/lib/gakunen";

// 学年・科目ごとの「まとめ」（2026-12-19 流入づくり F1）。/learn/matome/<set>。
// 中身は単元データだけ：単元の名前・ひとことの題・要点3行（lib/lecture/points.ts）・よくあるまちがいの1つめ。新しい事実は足さない。
// 印刷できるように、紙に要らないもの（ボタン・案内）は print:hidden にする。

const SITE = "app.bluespring.co.jp";

export function MatomeSheet({ set, prev, next }: { set: MatomeSet; prev?: MatomeSet; next?: MatomeSet }) {
  const kids = set.level === "sho";
  const grade = gakunenOfSet(set.id);
  const n = set.units.length;
  const T = kids
    ? {
        lead: `全《ぜん》${n}単元《たんげん》の 要点《ようてん》を、3行《ぎょう》ずつに まとめました。まちがえやすい 所《ところ》も、いっしょに たしかめられます。`,
        test: "一問一答《いちもんいっとう》テストへ",
        miss: "まちがえやすい 所《ところ》",
        open: "図《ず》で読《よ》む・3問《もん》でためす",
        print: "プリント（穴《あな》うめ）",
        jigakuH: "自学《じがく》ノートに まとめるなら",
        jigaku: "①単元《たんげん》の 名前《なまえ》　②要点《ようてん》を 自分《じぶん》の ことばで　③まちがえやすい 所《ところ》　④たしかめの 問《と》いと 答《こた》え。この 4つを 書《か》くと、1ページに なります。",
      }
    : {
        lead: `全${n}単元の要点を、3行ずつにまとめました。まちがえやすい所も、いっしょに確かめられます。`,
        test: "一問一答テストへ",
        miss: "まちがえやすい所",
        open: "図解で読む・3問でためす",
        print: "プリント（穴うめ）",
        jigakuH: "",
        jigaku: "",
      };
  return (
    <>
      <SeasonLand event="matome_view" id={set.id} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        まとめ　{set.levelName}・{set.subject}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={`${set.nameRuby ?? set.name}のまとめ`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        <Rich text={T.lead} />
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">
        アオハルラーン　{SITE}/learn/matome/{set.id}
      </p>
      <QrCode url={`https://${SITE}/learn/matome/${set.id}`} size={72} label="このまとめの QR コード" className="absolute right-0 top-0 hidden print:block" />

      <div className="mt-4 flex flex-wrap gap-2 print:hidden">
        <PrintButton event="matome_print" id={set.id} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href={matomeTestHref(set.id)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <Rich text={T.test} />
          <span aria-hidden="true">　→</span>
        </Link>
      </div>
      <ForPrinters place="matome" gradeKey={set.level} className="mt-3" />

      {set.level === "ko" && (
        <div className="print:hidden">
          <KyotsuBridge unit={`matome:${set.id}`} place="guide" />
        </div>
      )}

      {kids && (
        <section className="mt-5 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden">
          <h2 className="m-0 text-[14px] font-black text-[#1533B8]">
            <Rich text={T.jigakuH} />
          </h2>
          <p className="m-0 mt-1.5 text-[14px] leading-relaxed">
            <Rich text={T.jigaku} />
          </p>
          <Link href="/learn/jigaku" className="mt-1 inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
            <Rich text="自学《じがく》ノートの ネタを 学年《がくねん》ごとに 見《み》る" />
            <span aria-hidden="true">　→</span>
          </Link>
        </section>
      )}

      <ol className="m-0 mt-6 grid list-none gap-4 p-0">
        {set.units.map((u, i) => {
          const lec = getLecture(u.id);
          const points = pointsOf(u.id);
          if (!lec) return null;
          const miss = lec.mistakes[0];
          return (
            <li key={u.id} id={u.id} className="break-inside-avoid rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 print:rounded-none print:border-0 print:border-b print:border-[#999] print:p-0 print:pb-3">
              <h2 className="m-0 text-[17px] font-black leading-snug">
                <span className="mr-1.5 text-[#1533B8]">{i + 1}.</span>
                <Link href={`/learn/lecture/${u.id}`} className="text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
                  <Rich text={lec.nameRuby ?? u.name} />
                </Link>
              </h2>
              <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">
                <Rich text={lec.title} />
              </p>
              {points && (
                <ol className="m-0 mt-2 grid list-decimal gap-1 pl-5 text-[14.5px] leading-relaxed">
                  {points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ol>
              )}
              {miss && (
                <div className="mt-2.5 rounded-[10px] bg-[#F6F5EE] px-3 py-2 text-[13.5px] leading-relaxed print:bg-white print:px-0">
                  <p className="m-0 text-[11.5px] font-black text-[#3A3D55]">
                    <Rich text={T.miss} />
                  </p>
                  <p className="m-0 mt-0.5">
                    <span className="mr-1 font-black text-[#D9341F]">✕</span>
                    <Rich text={miss.wrong} />
                  </p>
                  <p className="m-0 mt-0.5">
                    <span className="mr-1 font-black text-[#1533B8]">○</span>
                    <Rich text={miss.right} />
                  </p>
                </div>
              )}
              <p className="m-0 mt-2.5 flex flex-wrap gap-x-5 gap-y-0 print:hidden">
                <Link href={`/learn/lecture/${u.id}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  <Rich text={T.open} />
                  <span aria-hidden="true">　→</span>
                </Link>
                <Link href={`/learn/worksheet/${u.id}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  <Rich text={T.print} />
                  <span aria-hidden="true">　→</span>
                </Link>
              </p>
            </li>
          );
        })}
      </ol>

      <nav aria-label="ほかのまとめ" className="mt-8 grid gap-2 print:hidden">
        <Link href={matomeTestHref(set.id)} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>
            <Rich text={`${set.nameRuby ?? set.name} ${kids ? "一問一答《いちもんいっとう》テスト" : "一問一答テスト"}`} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        {prev && (
          <Link href={`/learn/matome/${prev.id}`} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>← {prev.name}のまとめ</span>
          </Link>
        )}
        {next && (
          <Link href={`/learn/matome/${next.id}`} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{next.name}のまとめ</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {yogoOf(set).length >= YOGO_MIN && (
          <Link href={yogoHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{set.name}の用語集</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {yogoOf(set).length >= YOGO_MIN && (
          <Link href={yogoCardsHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{set.name}の暗記カード（めくって覚える・印刷して折る）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {testMakerHrefOfSet(set.id) && (
          <Link href={testMakerHrefOfSet(set.id)!} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>範囲テストメーカー（テスト範囲の単元で確認テストを印刷）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {grade && (
          <Link href={gakunenHref(grade.key)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
            <span>{grade.label}の総復習（全教科のまとめ・まとめテスト）</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <Link href={MATOME_HOME} className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          まとめの一覧（小学校・中学校・高校）
        </Link>
        <SendRow path={`/learn/matome/${set.id}`} text={`${set.name}のまとめ（全${set.units.length}単元の要点）`} place="matome" kids={kids} />
        <ClassroomShare path={`/learn/matome/${set.id}`} place="matome" />
        <Link href="/learn/sensei#riyo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </nav>
    </>
  );
}
