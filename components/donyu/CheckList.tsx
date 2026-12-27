"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 導入のご案内：導入の前に確かめること。チェックをつけながら読める（チェックは保存しない・どこにも送らない）。
// 「このページを印刷する」は、会議の資料にするためのボタン。印刷のときは、よくある質問などの折りたたみを全部開く。

export function CheckList({ groups }: { groups: { group: string; items: { id: string; text: string }[] }[] }) {
  const [done, setDone] = useState<string[]>([]);
  const total = groups.reduce((a, g) => a + g.items.length, 0);

  // 印刷の前に、ページの中の折りたたみ（details）を開き、終わったら元にもどす
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      closed = [...document.querySelectorAll<HTMLDetailsElement>("main details:not([open])")];
      for (const d of closed) d.open = true;
    };
    const after = () => {
      for (const d of closed) d.open = false;
      closed = [];
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {groups.map((g) => (
          <fieldset key={g.group} className="m-0 min-w-0 break-inside-avoid rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
            <legend className="px-1 text-[14.5px] font-black">{g.group}</legend>
            <ul className="m-0 grid list-none gap-2 p-0">
              {g.items.map((x) => {
                const on = done.includes(x.id);
                return (
                  <li key={x.id}>
                    <label className="grid cursor-pointer grid-cols-[auto_1fr] items-start gap-2.5 text-[13.5px] leading-relaxed">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={(e) => setDone(e.target.checked ? [...done, x.id] : done.filter((d) => d !== x.id))}
                        className="mt-[3px] h-5 w-5 flex-none accent-[#1533B8]"
                      />
                      <span className={on ? "text-[#5A5D75]" : ""}>{x.text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 print:hidden">
        <p aria-live="polite" className="m-0 text-[13.5px] font-black tabular-nums">
          {done.length} / {total} を確かめました
        </p>
        <button
          type="button"
          onClick={() => {
            trackEvent("donyu_print", { checked: done.length });
            window.print();
          }}
          className="inline-flex min-h-[46px] items-center rounded-xl border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B]"
        >
          このページを印刷する（会議の資料に）
        </button>
      </div>
      <p className="m-0 mt-1 text-[12px] text-[#5A5D75] print:hidden">チェックは、この画面の中だけのものです。保存や送信はされません。</p>
    </div>
  );
}
