import { SeasonLand } from "@/components/season/SeasonLand";
import { QrCode } from "@/components/season/QrCode";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { TokiReturn } from "@/components/course/TokiReturn";
import { MatsuLinks } from "@/components/course/MatsuLinks";
import { UntilWinter } from "@/components/course/UntilWinter";
import { shukudaiHref, tokiHref } from "@/lib/course/toki";
import { SendRow } from "@/components/season/SendRow";
import Link from "next/link";
import { Rich, noRuby } from "@/components/lecture/Rich";
import { PrintButton } from "@/components/station/PrintButton";
import type { Lecture } from "@/lib/lecture/types";
import { matomeHref, matomeTestHref, type MatomeSet } from "@/lib/matome/sets";
import type { ClozeItem } from "@/lib/worksheet/cloze";
import { ForPrinters } from "@/components/toc/ForPrinters";

// 単元ごとの「穴うめワークシート」（2026-12-19 流入づくり F3）。/learn/worksheet/<単元id>。
// 中身は単元データだけ：①本文の重要語（{{ }}）の穴うめ　②確認の問い（lec.check）　③よくあるまちがい（lec.mistakes）を直す。
// 新しい事実は足さない。印刷すると1枚めが問題、答えは次のページに出る。画面では「答えを見る」で開く。

const SITE = "app.bluespring.co.jp";
const MARU = "①②③④⑤⑥⑦⑧⑨⑩";

/** 1枚に出す確認の問い・まちがい直しの数 */
export const SHEET_CHECKS = 3;
export const SHEET_MISTAKES = 2;

const len = (s: string) => [...noRuby(s).replace(/\s+/g, "")].length;

function Blank({ no, answer }: { no: number; answer: string }) {
  const n = len(answer);
  const w = n > 8 ? "min-w-[11em]" : n > 4 ? "min-w-[8em]" : "min-w-[5.5em]";
  return (
    <span className={`mx-1 inline-block ${w} border-b-[1.5px] border-[#15172B] pb-[1px] text-left align-baseline text-[0.85em] font-black text-[#1533B8] print:text-[#15172B]`}>
      {MARU[no - 1] ?? no}
    </span>
  );
}

export function Worksheet({
  lec,
  name,
  label,
  kids,
  cloze,
  set,
  prev,
  next,
  bare = false,
  part,
  toki,
}: {
  lec: Lecture;
  /** 単元名（ルビなし） */
  name: string;
  /** 小学校・理科 など */
  label: string;
  kids: boolean;
  cloze: ClozeItem[];
  set?: MatomeSet;
  prev?: { id: string; name: string };
  next?: { id: string; name: string };
  /** まとめて印刷のページ用：説明・ボタン・答えを開く箱・下のリンクを出さず、紙の体裁だけにする */
  bare?: boolean;
  /** 宿題セット用（bare といっしょに使う）："q"＝問題の紙だけ、"a"＝答えだけ */
  part?: "q" | "a";
  /** 冬休みのあいだ出す、同じ学年の宿題セットと時間割への入口（2026-12-25） */
  toki?: { key: string; label: string; shukudai?: string };
}) {
  const checks = lec.check.slice(0, SHEET_CHECKS);
  const mistakes = lec.mistakes.slice(0, SHEET_MISTAKES);
  const T = kids
    ? {
        lead: "この 単元《たんげん》の 大事《だいじ》な ことばを、穴《あな》うめで たしかめる プリントです。そのまま 印刷《いんさつ》して 使《つか》えます。答《こた》えは、紙《かみ》では 次《つぎ》の ページに 出《で》ます。",
        name: "名前《なまえ》",
        s1: "（　）に 入《はい》る ことばを 書《か》きましょう。",
        bank: "ことばの リスト（ここから えらんで 書《か》こう）",
        s2: "問《と》いに 答《こた》えましょう。",
        s3: "つぎの 文《ぶん》は、よくある まちがいです。正《ただ》しく 直《なお》しましょう。",
        open: "答《こた》えを 見《み》る",
        answers: "答《こた》え",
        lecture: "図《ず》で 読《よ》む（授業《じゅぎょう》の ページ）",
        fix: "正《ただ》しくは",
      }
    : {
        lead: "この単元の重要語を、穴うめで確かめるプリントです。そのまま印刷して使えます。答えは、紙では次のページに出ます。",
        name: "名前",
        s1: "（　）に入ることばを書きましょう。",
        bank: "",
        s2: "問いに答えましょう。",
        s3: "次の文は、よくあるまちがいです。正しく直しましょう。",
        open: "答えを見る",
        answers: "答え",
        lecture: "図解で読む（授業のページ）",
        fix: "正しくは",
      };
  // 小学校だけ：ことばのリスト（答えを、問いの順とは関係なく並べる）
  const bank = kids ? [...cloze].sort((a, b) => noRuby(a.answer).localeCompare(noRuby(b.answer), "ja")) : [];
  const title = lec.nameRuby ?? name;
  const H = bare ? "h2" : "h1";

  const answers = (
    <div className="grid gap-3 text-[13.5px] leading-relaxed print:text-[12.5px]">
      {cloze.length > 0 && (
        <div>
          <p className="m-0 font-black">1</p>
          <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {cloze.map((c) => (
              <li key={c.no}>
                <span className="mr-1 font-black text-[#1533B8] print:text-[#15172B]">{MARU[c.no - 1] ?? c.no}</span>
                <b>
                  <Rich text={c.answer} />
                </b>
              </li>
            ))}
          </ul>
        </div>
      )}
      {checks.length > 0 && (
        <div>
          <p className="m-0 font-black">2</p>
          <ol className="m-0 mt-1 grid list-none gap-1 p-0">
            {checks.map((c, i) => (
              <li key={c.q} className="break-inside-avoid">
                <b>
                  （{i + 1}）<Rich text={c.a} />
                </b>
                <span className="text-[#3A3D55]">
                  　<Rich text={c.why} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
      {mistakes.length > 0 && (
        <div>
          <p className="m-0 font-black">3</p>
          <ol className="m-0 mt-1 grid list-none gap-1 p-0">
            {mistakes.map((m, i) => (
              <li key={m.wrong} className="break-inside-avoid">
                <b>
                  （{i + 1}）<Rich text={m.right} />
                </b>
                <span className="text-[#3A3D55]">
                  　<Rich text={m.why} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );

  if (part === "a")
    return (
      <section className="break-inside-avoid border-t border-[#C9C6B4] py-3">
        <h3 className="m-0 text-[14px] font-black">
          <Rich text={`${title}　${T.answers}`} />
        </h3>
        <div className="mt-1.5">{answers}</div>
      </section>
    );

  return (
    <div className={bare ? "relative mt-10 border-t-2 border-dashed border-[#C9C6B4] pt-8 first:mt-4 first:border-0 first:pt-0 print:mt-0 print:border-0 print:pt-0 [&:not(:first-child)]:print:break-before-page" : "relative"}>
      {!bare && <SeasonLand event="worksheet_view" id={lec.unit} />}
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8] print:text-[#15172B]">
        穴うめワークシート　{label}
      </p>
      <H className={`m-0 mt-1 font-black leading-tight print:text-[20px] ${bare ? "text-[20px]" : "text-[26px]"}`}>
        <Rich text={`${title}のプリント`} />
      </H>
      {!bare && (
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55] print:hidden">
          <Rich text={T.lead} />
        </p>
      )}
      <p className="m-0 mt-2 hidden text-[12px] print:block">
        　　月　　日　　<Rich text={T.name} />（　　　　　　　　　　　　）
      </p>
      <p className="m-0 mt-1 hidden text-[11px] text-[#3A3D55] print:block">
        答えと図解：{SITE}/learn/lecture/{lec.unit}　（アオハルラーン・無料。右上の QR コードからも開けます）
      </p>
      <QrCode url={`https://${SITE}/learn/lecture/${lec.unit}`} size={76} label="図解のページの QR コード" className="absolute right-0 top-0 hidden print:block" />

      <div className={`mt-4 flex flex-wrap gap-2 print:hidden ${bare ? "hidden" : ""}`}>
        <PrintButton event="worksheet_print" id={lec.unit} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]" />
        <Link href={`/learn/lecture/${lec.unit}`} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          <Rich text={T.lecture} />
          <span aria-hidden="true">　→</span>
        </Link>
      </div>
      {!bare && <ForPrinters place="worksheet" gradeKey={lec.unit} className="mt-3" />}

      {/* 1 穴うめ */}
      {cloze.length > 0 && (
        <section className="mt-6 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 print:mt-4 print:rounded-none print:border-0 print:p-0">
          <h2 className="m-0 text-[15px] font-black leading-snug">
            <span className="mr-1.5 text-[#1533B8] print:text-[#15172B]">1</span>
            <Rich text={T.s1} />
          </h2>
          <ol className="m-0 mt-3 grid list-none gap-3 p-0 print:mt-2 print:gap-1">
            {cloze.map((c) => (
              <li key={c.no} className={`break-inside-avoid text-[15px] print:text-[13px] ${kids ? "leading-[2.3] print:leading-[2.05]" : "leading-[2.1] print:leading-[1.9]"}`}>
                <Rich text={c.before} />
                <Blank no={c.no} answer={c.answer} />
                <Rich text={c.after} />
              </li>
            ))}
          </ol>
          {kids && bank.length > 0 && (
            <div className="mt-4 break-inside-avoid rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3 py-2.5 print:mt-2 print:bg-white print:py-1.5">
              <p className="m-0 text-[12px] font-black text-[#3A3D55]">
                <Rich text={T.bank} />
              </p>
              <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-[14.5px] font-bold leading-[2.1] print:text-[13px]">
                {bank.map((c) => (
                  <li key={c.no} className="before:mr-1 before:content-['・']">
                    <Rich text={c.answer} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* 2 確認の問い */}
      {checks.length > 0 && (
        <section className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 print:mt-4 print:rounded-none print:border-0 print:p-0">
          <h2 className="m-0 text-[15px] font-black leading-snug">
            <span className="mr-1.5 text-[#1533B8] print:text-[#15172B]">2</span>
            <Rich text={T.s2} />
          </h2>
          <ol className="m-0 mt-3 grid list-none gap-3 p-0 print:mt-2 print:gap-1.5">
            {checks.map((c, i) => (
              <li key={c.q} className="break-inside-avoid text-[15px] leading-relaxed print:text-[13px]">
                <span className="mr-1 font-black">（{i + 1}）</span>
                <Rich text={c.q} />
                <div aria-hidden="true" className="mt-1 h-[30px] border-b border-dashed border-[#999]" />
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 3 まちがい直し */}
      {mistakes.length > 0 && (
        <section className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 print:mt-4 print:rounded-none print:border-0 print:p-0">
          <h2 className="m-0 text-[15px] font-black leading-snug">
            <span className="mr-1.5 text-[#1533B8] print:text-[#15172B]">3</span>
            <Rich text={T.s3} />
          </h2>
          <ol className="m-0 mt-3 grid list-none gap-3 p-0 print:mt-2 print:gap-1.5">
            {mistakes.map((m, i) => (
              <li key={m.wrong} className="break-inside-avoid text-[15px] leading-relaxed print:text-[13px]">
                <span className="mr-1 font-black">（{i + 1}）</span>
                <span className="mr-1 font-black text-[#D9341F] print:text-[#15172B]">✕</span>
                <Rich text={m.wrong} />
                <div className="mt-1 flex items-end gap-2">
                  <span className="shrink-0 text-[12px] font-black text-[#3A3D55]">
                    <Rich text={T.fix} />
                  </span>
                  <span aria-hidden="true" className="h-[30px] flex-1 border-b border-dashed border-[#999]" />
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 画面：答えは開いて見る */}
      <details className={`mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden ${bare ? "hidden" : ""}`}>
        <summary className="inline-flex min-h-[40px] cursor-pointer list-none items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[13.5px] font-black [&::-webkit-details-marker]:hidden">
          <Rich text={T.open} />
        </summary>
        <div className="mt-3">
          {answers}
        </div>
      </details>

      {/* 印刷のときだけ：答えのページ */}
      <section className={part === "q" ? "hidden" : "hidden print:block print:break-before-page"}>
        <h2 className="m-0 text-[16px] font-black">
          <Rich text={`${title}のプリント　${T.answers}`} />
        </h2>
        <div className="mt-3">
          {answers}
        </div>
        <p className="m-0 mt-4 text-[11px] text-[#3A3D55]">
          図解と解説：{SITE}/learn/lecture/{lec.unit}
        </p>
      </section>

      {toki && !bare && (
        <UntilWinter>
          <aside aria-label="冬休みに" className="mt-8 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden">
            <p className="m-0 text-[12.5px] font-black text-[#1533B8]">冬休みに、まとめて印刷する</p>
            <div className="mt-2 grid gap-2">
              {toki.shukudai && (
                <Link href={`${shukudaiHref(toki.key)}?c=${toki.shukudai}&u=${lec.unit}`} className="flex min-h-[52px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 py-2 text-[14.5px] font-black leading-snug text-[#15172B] no-underline">
                  <span>{toki.label}の宿題セット（表紙・プリント・答えを1回で）</span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
              <Link href={`${tokiHref(toki.key)}#jikanwari-h`} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
                <span>{toki.label}の14日の時間割（出席らんつき・0円の冬期講習）</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </UntilWinter>
      )}
      {toki && !bare && <MatsuLinks grade={toki.key} label={toki.label} />}
      <nav aria-label="ほかのページ" className={`mt-4 grid gap-2 print:hidden ${bare ? "hidden" : ""}`}>
        <Link href={`/learn/lecture/${lec.unit}`} className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline">
          <span>
            <Rich text={`${title}：${T.lecture}`} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        {set && (
          <>
            <Link href={matomeHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
              <span>
                <Rich text={`${set.nameRuby ?? set.name}のまとめ`} />
              </span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href={matomeTestHref(set.id)} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
              <span>
                <Rich text={`${set.nameRuby ?? set.name} ${kids ? "一問一答《いちもんいっとう》テスト" : "一問一答テスト"}`} />
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </>
        )}
        {prev && (
          <Link href={`/learn/worksheet/${prev.id}`} className="flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#C9C6B4] bg-white px-4 text-[13.5px] font-bold text-[#15172B] no-underline">
            <span>← {prev.name}のプリント</span>
          </Link>
        )}
        {next && (
          <Link href={`/learn/worksheet/${next.id}`} className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#C9C6B4] bg-white px-4 text-[13.5px] font-bold text-[#15172B] no-underline">
            <span>{next.name}のプリント</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {set && (
          <Link href={`/learn/worksheet/set/${set.id}`} className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
            {set.name}のプリント（全{set.units.length}枚）
          </Link>
        )}
        <Link href="/learn/worksheet" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          プリントの一覧（小学校・中学校・高校）
        </Link>
        <TokiReturn unit={lec.unit} kids={kids} />
        <SendRow path={`/learn/worksheet/${lec.unit}`} text={`${noRuby(title)}の無料プリント（穴うめ・答えつき）`} place="worksheet" kids={kids} />
        <ClassroomShare path={`/learn/worksheet/${lec.unit}`} place="worksheet" />
        <Link href="/learn/sensei#riyo" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          授業や学級通信での使い方（無料・出典を書けば自由に使えます）
        </Link>
      </nav>
    </div>
  );
}
