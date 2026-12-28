"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { measureZoom } from "@/components/station/ReportPrintFit";

// 月ごとの学習レポートを、何人ぶんもならべて、まとめて刷るページの入れもの（/juku/report?all=1。2026-12-28）。
//   ・1人ずつ、印刷に出すかどうかをえらべる（先生ご自身の分や、記録のない人をはずす）
//   ・1枚ずつ、A4 たて1枚に入る割合を測って、--mm-zoom に入れる（印刷の決まりは components/station/report-parts.tsx の sheetsPrintCss）
// 紙そのもの（components/juku/MonthReport.tsx）は、サーバーで作ったものを children で受け取る。ここでは、中身にさわらない。

export interface SheetItem {
  /** 先生用の表の番号 */
  no: number;
  /** 表の名前 */
  name: string;
  /** その人だけのレポートのページ */
  href: string;
  /** この月に、記録も課題も無い */
  empty: boolean;
}

const small = "inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[12.5px] font-black text-[#15172B]";

export function SheetList({ items, children }: { items: SheetItem[]; children: ReactNode }) {
  const kids = Children.toArray(children);
  const [off, setOff] = useState<ReadonlySet<number>>(new Set());
  const box = useRef<HTMLDivElement>(null);
  const on = items.filter((x) => !off.has(x.no));
  const last = on.length ? on[on.length - 1].no : -1;
  const empties = items.filter((x) => x.empty);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    let alive = true;
    const fitOne = (el: HTMLElement) => {
      const z = measureZoom(el);
      if (z !== null) el.style.setProperty("--mm-zoom", String(z));
    };
    // 画面を止めないように、1枚ずつ、間をあけて測る
    const queue = new Set<HTMLElement>();
    let timer = 0;
    const run = () => {
      timer = 0;
      if (!alive) return;
      const el = queue.values().next().value;
      if (!el) return;
      queue.delete(el);
      fitOne(el);
      if (queue.size) timer = window.setTimeout(run, 0);
    };
    const kick = () => {
      if (!timer && queue.size) timer = window.setTimeout(run, 0);
    };
    const sheets = () => [...root.querySelectorAll<HTMLElement>(".mm-sheet")];
    const again = () => {
      for (const el of sheets()) queue.add(el);
      kick();
    };
    // 紙の大きさが変わったら（はじめに見えたとき・書体が届いたとき・「先生から」に打ったとき）、その1枚を測り直す
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver((entries) => {
      for (const e of entries) queue.add(e.target as HTMLElement);
      kick();
    });
    if (ro) for (const el of sheets()) ro.observe(el);
    else again();
    document.fonts?.ready.then(again).catch(() => {});
    // 印刷の直前：まだ測っていない紙を、測ってから刷る
    const flush = () => {
      for (const el of queue) fitOne(el);
      queue.clear();
    };
    window.addEventListener("beforeprint", flush);
    return () => {
      alive = false;
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("beforeprint", flush);
      ro?.disconnect();
    };
  }, []);

  const toggle = (no: number) =>
    setOff((prev) => {
      const next = new Set(prev);
      if (next.has(no)) next.delete(no);
      else next.add(no);
      return next;
    });

  return (
    <div ref={box}>
      <div className="mb-2 flex flex-wrap items-center gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] px-3 py-2">
        <p role="status" className="m-0 mr-auto text-[14px] font-black">
          {on.length}人分を印刷します<span className="ml-1 text-[12.5px] font-bold text-[#3A3D55]">（1人1枚・A4 たて。{items.length}人のうち）</span>
        </p>
        {empties.length > 0 && empties.some((x) => !off.has(x.no)) && (
          <button type="button" className={small} onClick={() => setOff((prev) => new Set([...prev, ...empties.map((x) => x.no)]))}>
            この月に記録のない人をはずす（{empties.length}人）
          </button>
        )}
        {off.size > 0 && (
          <button type="button" className={small} onClick={() => setOff(new Set())}>
            全員にチェックをもどす
          </button>
        )}
      </div>
      {items.map((x, i) => {
        const skip = off.has(x.no);
        return (
          <div key={x.no} className="mm-wrap" data-skip={skip ? "" : undefined} data-last={x.no === last ? "" : undefined}>
            <div className="mb-1.5 mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[14.5px] font-black">
                <input type="checkbox" checked={!skip} onChange={() => toggle(x.no)} className="h-5 w-5 accent-[#1533B8]" />
                <span>
                  {x.no}. {x.name} さん{skip ? "（印刷しない）" : ""}
                  {x.empty && <span className="ml-1.5 text-[12px] font-bold text-[#5A5D75]">この月の記録なし</span>}
                </span>
              </label>
              <a href={x.href} className="flex min-h-[44px] items-center text-[13px] font-black text-[#1533B8] underline underline-offset-2">
                この人だけ開く
              </a>
            </div>
            <div className={skip ? "opacity-40" : undefined}>{kids[i]}</div>
          </div>
        );
      })}
    </div>
  );
}
