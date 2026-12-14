"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { MathText } from "@/components/math/MathText";
import { SansuText } from "@/components/sansu/SansuText";
import { generate as genMath, type Problem as MathProblem } from "@/lib/math/gen";
import { answerText, fieldCount, judge as judgeMath } from "@/lib/math/check";
import { normalize } from "@/lib/math/parse";
import { STEPS as MATH_STEPS, UNITS } from "@/lib/math/steps";
import { generate as genSansu, type Problem as SansuProblem } from "@/lib/sansu/gen";
import { fieldText, judge as judgeSansu, normalizeInput } from "@/lib/sansu/check";
import { STEPS as SANSU_STEPS } from "@/lib/sansu/steps";

// 数学検定・算数検定の級の目安に合わせた「計算の練習テスト」。今ある計算の段から、級の学年の範囲で20問を組む。
// 図形・統計などは入っていない（ページにそう書く）。全部入力してから、まとめて採点。

type Item =
  | { t: "math"; step: number; title: string; p: MathProblem }
  | { t: "sansu"; step: number; title: string; p: SansuProblem };

export interface CalcRange {
  /** 小学校の算数：この学年の段 */
  sansu?: number[];
  /** 中学数学：この学年の段 */
  math?: ("中1" | "中2" | "中3")[];
  /** いちばん上の学年（多めに出す） */
  top: string;
}

function build(range: CalcRange, n: number): Item[] {
  const pool: { t: "math" | "sansu"; no: number; title: string; top: boolean }[] = [
    ...SANSU_STEPS.filter((s) => range.sansu?.includes(s.grade)).map((s) => ({ t: "sansu" as const, no: s.no, title: s.title, top: `小${s.grade}` === range.top })),
    ...MATH_STEPS.filter((s) => {
      const u = UNITS.find((x) => x.key === s.unit);
      return u && range.math?.includes(u.grade);
    }).map((s) => ({ t: "math" as const, no: s.no, title: s.title, top: UNITS.find((x) => x.key === s.unit)?.grade === range.top })),
  ];
  const sh = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const topS = sh(pool.filter((x) => x.top));
  const restS = sh(pool.filter((x) => !x.top));
  const nTop = Math.min(topS.length, restS.length ? Math.round(n * 0.7) : n);
  const chosen = [...topS.slice(0, nTop), ...restS.slice(0, n - nTop)];
  // 段が足りないときは、上の学年の段からくり返す
  while (chosen.length < n && pool.length) chosen.push(sh(topS.length ? topS : pool)[0]);
  const items: Item[] = [];
  for (const c of chosen) {
    try {
      if (c.t === "math") items.push({ t: "math", step: c.no, title: c.title, p: genMath(c.no) });
      else items.push({ t: "sansu", step: c.no, title: c.title, p: genSansu(c.no) });
    } catch {
      // 作れない段はとばす
    }
  }
  // 段の番号順（やさしい順）にならべる
  return items.sort((a, b) => (a.t === b.t ? a.step - b.step : a.t === "sansu" ? -1 : 1));
}

const fields = (it: Item) => (it.t === "math" ? fieldCount(it.p.answer) : it.p.fields.length);
const isOk = (it: Item, inp: string[]) => (it.t === "math" ? judgeMath(it.p.answer, inp).every((v) => v === "ok") : judgeSansu(it.p.fields, inp).every((v) => v.v === "ok"));
const answerOf = (it: Item) => (it.t === "math" ? (it.p.show ?? answerText(it.p.answer)) : (it.p.show ?? it.p.fields.map(fieldText)));
const hrefOf = (it: Item) => (it.t === "math" ? `/learn/math/${it.step}` : `/learn/sansu/${it.step}`);

export function KenteiCalcTest({ range, levelHref }: { range: CalcRange; levelHref: string }) {
  const [items, setItems] = useState<Item[]>(() => build(range, 20));
  const [inputs, setInputs] = useState<string[][]>(() => items.map((it) => Array(fields(it)).fill("")));
  const [res, setRes] = useState<boolean[] | null>(null);
  const kids = !range.math?.length;

  function again() {
    const xs = build(range, 20);
    setItems(xs);
    setInputs(xs.map((it) => Array(fields(it)).fill("")));
    setRes(null);
    window.scrollTo({ top: 0 });
  }

  const score = res?.filter(Boolean).length ?? 0;
  const wrongSteps = res ? [...new Map(items.filter((_, i) => !res[i]).map((it) => [hrefOf(it), it])).values()] : [];

  return (
    <div className="mt-4">
      {res && (
        <section className="mb-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[0_3px_0_#15172B]">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">結果</p>
          <p className="m-0 mt-1 text-[28px] font-black">
            {score} / {items.length}
            <span className="ml-1 text-[16px]">問 正解</span>
          </p>
          {wrongSteps.length > 0 && (
            <>
              <p className="m-0 mt-3 text-[14px] font-black">まちがえた問題の段で練習する</p>
              <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0 text-[14px] font-bold">
                {wrongSteps.map((it) => (
                  <li key={hrefOf(it)}>
                    <Link href={hrefOf(it)} className="text-[#1533B8]">
                      {it.t === "math" ? "中学数学" : "小学算数"} 第{it.step}段「{it.title}」→
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={again} className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[15px] font-black text-white shadow-[0_4px_0_#0B1F7A]">
              新しい問題でもう一度
            </button>
            <Link href={levelHref} className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-black text-[#15172B] no-underline shadow-[0_3px_0_#15172B]">
              この級の練習のページへ
            </Link>
          </div>
        </section>
      )}
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {items.map((it, pi) => {
          const ok = res?.[pi];
          return (
            <li key={pi} className={`rounded-[16px] border-[1.5px] bg-white p-4 ${res ? (ok ? "border-[#1533B8]" : "border-[#D9341F]") : "border-[#15172B]"}`}>
              <p className="m-0 text-[11.5px] font-black text-[#3A3D55]">
                ({pi + 1})　{it.title}
                {res && <span className={`ml-2 text-[16px] ${ok ? "text-[#1533B8]" : "text-[#D9341F]"}`}>{ok ? "○" : "✕"}</span>}
              </p>
              {it.p.lead && (it.t === "math" ? <MathText src={it.p.lead} className="text-[14px] text-[#3A3D55]" /> : <SansuText src={it.p.lead} className="text-[15px] font-bold" />)}
              {it.p.q && <div className="mt-1">{it.t === "math" ? <MathText src={it.p.q} className="text-[22px] font-bold" /> : <SansuText src={it.p.q} className="text-[24px] font-bold" />}</div>}
              {inputs[pi].map((val, fi) => (
                <div key={fi} className="mt-2">
                  <label className="flex items-center gap-2">
                    {it.p.labels?.[fi] ? <span className="shrink-0 text-[16px] font-bold">{it.p.labels[fi]}</span> : null}
                    <input
                      value={val}
                      disabled={!!res}
                      onChange={(e) => setInputs((xs) => xs.map((row, i) => (i === pi ? row.map((x, j) => (j === fi ? e.target.value : x)) : row)))}
                      inputMode={it.t === "sansu" ? "decimal" : undefined}
                      autoCapitalize="off"
                      autoCorrect="off"
                      autoComplete="off"
                      spellCheck={false}
                      aria-label={`問題${pi + 1}の答え`}
                      className="min-h-[44px] w-full min-w-0 rounded-lg border-[1.5px] border-[#9A9CB0] px-3 text-[18px] disabled:opacity-80"
                    />
                    {it.t === "sansu" && it.p.units?.[fi] ? <span className="shrink-0 text-[16px] font-bold">{it.p.units[fi]}</span> : null}
                  </label>
                  {val && !res && <div className="mt-1 pl-1 text-[15px] text-[#3A3D55]">{it.t === "math" ? <MathText src={normalize(val)} /> : <SansuText src={normalizeInput(val)} />}</div>}
                </div>
              ))}
              {res && !ok && (
                <p className="m-0 mt-2 text-[14px]">
                  答え：
                  {answerOf(it).map((a, k) => (
                    <span key={k} className="mr-2 font-bold">
                      {it.t === "math" ? <MathText src={a} /> : <SansuText src={a} />}
                    </span>
                  ))}
                  <Link href={hrefOf(it)} className="ml-1 text-[13px] font-bold text-[#1533B8]">
                    この段で練習 →
                  </Link>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {!res && (
        <>
          <p className="m-0 mt-3 text-[12px] text-[#3A3D55]">
            {kids ? "分数は 2/3、帯分数は 1と2/3、小数は 0.5 のように入れます。" : "記号は キーボードの - / ( ) と、√ は「√」(ルートと入力して変換)、2乗は ^2 で入れられます。"}わからない問題は空欄のままでかまいません。
          </p>
          <button
            type="button"
            onClick={() => {
              const r = items.map((it, i) => isOk(it, inputs[i]));
              setRes(r);
              trackEvent("kentei_test_done", { kentei_kind: "sugaku", kentei_kyu: levelHref.split("/").pop() ?? "", score: r.filter(Boolean).length, total: items.length });
              window.scrollTo({ top: 0 });
            }}
            className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] text-[17px] font-black text-white shadow-[0_4px_0_#0B1F7A]"
          >
            まとめて採点する
          </button>
        </>
      )}
    </div>
  );
}
