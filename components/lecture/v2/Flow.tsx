"use client";

import Link from "next/link";
import { useReadLog } from "@/lib/lecture/readLog";
import { trackEvent } from "@/lib/analytics";
import { doneCount, resetFlow, useAllFlow, useUnitFlow, type UnitFlow } from "@/lib/lecture/unitFlow";
import { isOnJstDay, REPORT_MAX_UNITS, reportHref, todayJst, type ReportItem } from "@/lib/report/card";
import { Rich } from "../Rich";

// 単元ページの1本道の「進み具合」と「きょうの成果」（2026-12-16 戦略キュー S11・S13）。
// 進み具合：ためす → わかる → 教える → もう一度ためす の4つ。終えたものに印をつけ、押すとその場所へ動く。
// きょうの成果：読む前といまの「できた」の数、教えた結果、つぎの1歩（1つだけ）。記録はこの端末だけ。

/** 進み具合（題のすぐ下に置く） */
export function StepRail({ unit, kids, hasTeach }: { unit: string; kids: boolean; hasTeach: boolean }) {
  const flow = useUnitFlow(unit);
  const read = !!useReadLog().read[unit];
  const steps = [
    { href: "#lec-try", label: "ためす", done: !!flow.pre },
    { href: "#lec-s1", label: "わかる", done: read },
    ...(hasTeach ? [{ href: "#lec-teach", label: kids ? "教《おし》える" : "教える", done: !!flow.teach }] : []),
    { href: "#lec-retry", label: kids ? "もう一度《いちど》" : "もう一度", done: !!flow.post },
  ];
  return (
    <nav aria-label={kids ? "すすみぐあい" : "進み具合"} className="mt-4">
      <ol className="m-0 flex list-none items-stretch gap-1.5 p-0">
        {steps.map((s, i) => (
          <li key={s.href} className="min-w-0 flex-1">
            <a
              href={s.href}
              className={`flex min-h-[44px] items-center justify-center gap-1 rounded-[12px] border-[1.5px] border-[#15172B] px-1.5 text-center text-[12.5px] font-black leading-tight no-underline ${s.done ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"}`}
            >
              <span aria-hidden="true">{s.done ? "✓" : i + 1}</span>
              <span>
                <Rich text={s.label} />
              </span>
              {s.done && <span className="sr-only">（すんだ）</span>}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** 進み具合から、成果カードの1単元ぶんを作る（何もしていない単元は null） */
function toReportItem(unit: string, f: UnitFlow): ReportItem | null {
  if (!f.pre && !f.post && !f.teach) return null;
  return { unit, pre: f.pre ? doneCount(f.pre) : null, post: f.post ? doneCount(f.post) : null, total: (f.pre ?? f.post)?.length ?? 3, teach: f.teach ?? null };
}

/**
 * 成果カード（家の人に見せる1枚）へのリンク（戦略キュー S20）。きょう進めた単元を、新しいものから6つまで入れる。
 * カードの中身はリンクの中にだけ入り、サーバーには保存しない。名前などの個人の情報は入れない（lib/report/card.ts）。
 */
function useReportHref(unit: string): { href: string; units: number } | null {
  const all = useAllFlow();
  const day = todayJst();
  const items = Object.entries(all)
    .filter(([u, f]) => u === unit || isOnJstDay(f.at, day))
    .sort((a, b) => (a[0] === unit ? -1 : b[0] === unit ? 1 : (b[1].at ?? 0) - (a[1].at ?? 0)))
    .map(([u, f]) => toReportItem(u, f))
    .filter((x): x is ReportItem => x !== null)
    .slice(0, REPORT_MAX_UNITS);
  if (items.length === 0) return null;
  return { href: `${reportHref({ date: day, items })}?from=me`, units: items.length };
}

/** きょうの成果（もう一度ためす のあとに置く）。何もしていないうちは出さない */
export function FlowResult({
  unit,
  kids,
  total,
  next,
}: {
  unit: string;
  kids: boolean;
  /** ためす の問いの数 */
  total: number;
  /** つぎの1歩（レクチャーの「次にやる教材」の最初の1つ） */
  next?: { label: string; href: string };
}) {
  const flow = useUnitFlow(unit);
  const report = useReportHref(unit);
  if (!flow.pre && !flow.post && !flow.teach) return null;
  const allDone = !!flow.post && doneCount(flow.post) === total;
  return (
    <section aria-labelledby="lec-result-h" className="mt-6 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 shadow-[3px_3px_0_#15172B] sm:p-5">
      <h2 id="lec-result-h" className="m-0 text-[17px] font-black">
        <Rich text={kids ? "きょうの成果《せいか》" : "きょうの成果"} />
      </h2>
      <ul className="m-0 mt-2 grid list-none gap-1 p-0 text-[14.5px] font-bold leading-[1.8]">
        {flow.pre && (
          <li>
            <Rich text={kids ? "読《よ》む前《まえ》：" : "読む前："} />
            <span className="font-black">
              {doneCount(flow.pre)}/{total}
            </span>
            {flow.post && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#1533B8]">
                  →
                </span>
                <Rich text={kids ? "読《よ》んだあと：" : "読んだあと："} />
                <span className="font-black text-[#1533B8]">
                  {doneCount(flow.post)}/{total}
                </span>
              </>
            )}
          </li>
        )}
        {!flow.pre && flow.post && (
          <li>
            <Rich text={kids ? "読《よ》んだあと：" : "読んだあと："} />
            <span className="font-black text-[#1533B8]">
              {doneCount(flow.post)}/{total}
            </span>
          </li>
        )}
        {flow.teach && (
          <li>
            <Rich text={kids ? "ハルに教《おし》えた：教《おし》え方《かた》" : "ハルに教えた：教え方"} />
            <span className="mx-1 font-black text-[#1533B8]">{flow.teach.pick ? "○" : "△"}</span>
            <Rich text={kids ? "／見《み》ぬく" : "／見ぬく"} />
            <span className="mx-1 font-black text-[#1533B8]">{flow.teach.judge ? "○" : "✕"}</span>
          </li>
        )}
      </ul>
      {allDone && next ? (
        <Link href={next.href} className="mt-3 flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-4 py-2 text-[15px] font-black text-white no-underline">
          <span>
            <span className="block text-[12px] font-bold text-[#C9CEF2]">
              <Rich text={kids ? "つぎの1歩《ぽ》" : "つぎの1歩"} />
            </span>
            <Rich text={next.label} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      ) : !flow.post ? (
        <a href="#lec-retry" className="mt-3 flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-4 py-2 text-[15px] font-black text-white no-underline">
          <span>
            <span className="block text-[12px] font-bold text-[#C9CEF2]">
              <Rich text={kids ? "つぎの1歩《ぽ》" : "つぎの1歩"} />
            </span>
            <Rich text={kids ? "もう一度《いちど》ためす" : "もう一度ためす"} />
          </span>
          <span aria-hidden="true">↑</span>
        </a>
      ) : (
        <a href="#lec-s1" className="mt-3 flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-4 py-2 text-[15px] font-black text-white no-underline">
          <span>
            <span className="block text-[12px] font-bold text-[#C9CEF2]">
              <Rich text={kids ? "つぎの1歩《ぽ》" : "つぎの1歩"} />
            </span>
            <Rich text={kids ? "「まだ」の所《ところ》を、本文《ほんぶん》でたしかめる" : "「まだ」の所を、本文でたしかめる"} />
          </span>
          <span aria-hidden="true">↑</span>
        </a>
      )}
      {report && (
        <Link
          href={report.href}
          onClick={() => trackEvent("report_card_make", { unit, units: report.units })}
          className="mt-2 flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[15px] font-black text-[#15172B] no-underline"
        >
          <span>
            <span className="block text-[12px] font-bold text-[#3A3D55]">
              <Rich text={kids ? "名前《なまえ》は入《はい》りません" : "名前は入りません"} />
            </span>
            <Rich text={kids ? "家《いえ》の人《ひと》に見《み》せるカードを作《つく》る" : "家の人に見せるカードを作る"} />
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
      <button type="button" onClick={() => resetFlow(unit)} className="mt-3 min-h-[40px] bg-transparent p-0 text-[13px] font-bold text-[#3A3D55] underline underline-offset-2">
        <Rich text={kids ? "この単元《たんげん》の記録《きろく》を消《け》して、はじめからやる" : "この単元の記録を消して、はじめからやる"} />
      </button>
    </section>
  );
}
