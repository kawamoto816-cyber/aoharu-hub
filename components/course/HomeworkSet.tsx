"use client";

import { useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { ForPrinters } from "@/components/toc/ForPrinters";

// 冬休みの宿題セット（2026-12-24。先生・塾向け）。単元をえらぶと、表紙（宿題の表）→ プリント → 答え の順で1回で印刷できる。
// プリントと答えの中身はサーバーで作って受け取る（components/worksheet/Sheet.tsx の part="q" と part="a"）。名前や学校は入れない。
export interface HwItem {
  id: string;
  name: string;
  kyoka: string;
  q: ReactNode;
  a: ReactNode;
}

const FIRST = 10;

export function HomeworkSet({ items, gradeLabel, gradeKey, qr, focus, title = "冬休みの宿題" }: { items: HwItem[]; gradeLabel: string; gradeKey: string; qr: ReactNode; /** プリントのページから来たとき：その単元は、はじめからえらんでおく */ focus?: string; /** 表紙の題 */ title?: string }) {
  const kyokas = [...new Set(items.map((x) => x.kyoka))];
  // はじめは、教科ごとにほぼ同じ枚数で10枚まで
  const [on, setOn] = useState<Set<string>>(() => {
    const per = Math.ceil(FIRST / kyokas.length);
    const ids = kyokas.flatMap((k) => items.filter((x) => x.kyoka === k).slice(0, per)).slice(0, FIRST).map((x) => x.id);
    return new Set(focus && items.some((x) => x.id === focus) ? [focus, ...ids] : ids);
  });
  const [answers, setAnswers] = useState(true);
  const picked = items.filter((x) => on.has(x.id));
  const toggle = (id: string) => setOn((s) => { const n = new Set(s); if (!n.delete(id)) n.add(id); return n; });
  const all = (k: string, v: boolean) => setOn((s) => { const n = new Set(s); for (const x of items) if (x.kyoka === k) { if (v) n.add(x.id); else n.delete(x.id); } return n; });
  const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[13.5px] font-black";
  return (
    <>
      <div className="print:hidden">
        {kyokas.map((k) => (
          <fieldset key={k} className="m-0 mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-4 pb-3 pt-1">
            <legend className="px-1.5 text-[15px] font-black">{k}</legend>
            <div className="flex gap-2">
              <button type="button" onClick={() => all(k, true)} className="min-h-[40px] text-[13px] font-bold text-[#1533B8] underline underline-offset-2">ぜんぶえらぶ</button>
              <button type="button" onClick={() => all(k, false)} className="min-h-[40px] text-[13px] font-bold text-[#1533B8] underline underline-offset-2">ぜんぶはずす</button>
            </div>
            {items.filter((x) => x.kyoka === k).map((x) => (
              <label key={x.id} className="flex min-h-[44px] cursor-pointer items-center gap-2.5 border-t border-[#E4E2D8] text-[14.5px] font-bold">
                <input type="checkbox" checked={on.has(x.id)} onChange={() => toggle(x.id)} className="h-5 w-5 accent-[#1533B8]" />
                {x.name}
              </label>
            ))}
          </fieldset>
        ))}
        <label className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[14.5px] font-black">
          <input type="checkbox" checked={answers} onChange={() => setAnswers(!answers)} className="h-5 w-5 accent-[#1533B8]" />
          答えを、さいごにつける
        </label>
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => {
            trackEvent("shukudai_print", { grade: gradeKey, sheets: picked.length });
            window.print();
          }}
          className={`${btn} mt-2 min-h-[56px] w-full bg-[#FFE45C] !text-[16px] shadow-[3px_3px_0_#15172B] disabled:bg-[#E4E2D8] disabled:shadow-none`}
        >
          {picked.length ? `表紙＋プリント${picked.length}枚を印刷する` : "単元をえらんでください"}
        </button>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">A4たて。1単元がおよそ1枚です（単元によっては2枚になります）。PDFで保存して配ることもできます。</p>
        <ForPrinters place="shukudai" gradeKey={gradeKey} className="mt-4" />
      </div>

      {/* 表紙 */}
      <section className="relative hidden print:block">
        <div className="absolute right-0 top-0">{qr}</div>
        <p className="m-0 text-[12px] font-black">{gradeLabel}</p>
        <h2 className="m-0 mt-1 text-[26px] font-black">{title}</h2>
        <p className="m-0 mt-3 text-[13px]">　　　年　　　組　　名前（　　　　　　　　　　　　　　　）</p>
        <p className="m-0 mt-2 text-[13px]">出す日：　　月　　日（　　）</p>
        <table className="mt-4 w-full border-collapse text-[12.5px]">
          <thead>
            <tr>
              {["No.", "教科", "プリント", "やった日", "できた"].map((h, i) => (
                <th key={h} className={`border border-[#15172B] px-2 py-1.5 text-left ${["w-[8%]", "w-[14%]", "", "w-[18%]", "w-[12%]"][i]}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {picked.map((x, i) => (
              <tr key={x.id} className="break-inside-avoid">
                <td className="border border-[#15172B] px-2 py-1.5">{i + 1}</td>
                <td className="border border-[#15172B] px-2 py-1.5">{x.kyoka}</td>
                <td className="border border-[#15172B] px-2 py-1.5 font-bold">{x.name}</td>
                <td className="border border-[#15172B] px-2 py-1.5 text-center">　/</td>
                <td className="border border-[#15172B] px-2 py-1.5" />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-4 text-[13px]">いちばんおもしろかったプリント：No.（　　）　わけ（　　　　　　　　　　　　　　　　　　　　　　　　）</p>
        <p className="m-0 mt-3 text-[13px]">おうちの人から（　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　）</p>
        <p className="m-0 mt-4 text-[11px] leading-relaxed">わからないときは、各プリントの QR コードから図解のページを開けます（無料・登録なし）。出典：アオハルラーン（app.bluespring.co.jp/learn）</p>
      </section>

      {picked.map((x) => (
        <div key={x.id} className="hidden print:block print:break-before-page">{x.q}</div>
      ))}
      {answers && picked.length > 0 && (
        <section className="hidden print:block print:break-before-page">
          <h2 className="m-0 mb-3 text-[20px] font-black">答え</h2>
          {picked.map((x) => (
            <div key={x.id}>{x.a}</div>
          ))}
        </section>
      )}
    </>
  );
}
