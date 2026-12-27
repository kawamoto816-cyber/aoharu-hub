"use client";

import { useRef } from "react";
import { pickKind, usePick } from "@/components/donyu/pick";
import { trackEvent } from "@/lib/analytics";
import type { GuideKey, KindGuide } from "@/lib/donyu/content";

// 導入のご案内：教室・学校の種類をえらぶと、合う使い方と、席の目安が出る。
// 4つの中身は、はじめから全部ページに入れておく（検索と印刷のため）。見せるのは、えらんだ1つだけ。

export function TypePicker({ guides }: { guides: KindGuide[] }) {
  const { kind } = usePick();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function choose(k: GuideKey, focusIndex?: number) {
    pickKind(k);
    trackEvent("donyu_kind_pick", { kind: k });
    if (focusIndex !== undefined) tabs.current[focusIndex]?.focus();
  }
  // 左右の矢印キーで、となりのタブへ
  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + guides.length) % guides.length;
    choose(guides[next].key, next);
  }

  return (
    <div>
      <div role="tablist" aria-label="教室・学校の種類" className="grid grid-cols-2 gap-2 sm:grid-cols-4 print:hidden">
        {guides.map((g, i) => {
          const on = g.key === kind;
          return (
            <button
              key={g.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`donyu-tab-${g.key}`}
              aria-selected={on}
              aria-controls={`donyu-panel-${g.key}`}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(g.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-[56px] rounded-[14px] border-[1.5px] border-[#15172B] px-2 text-[14px] font-black leading-snug ${
                on ? "bg-[#15172B] text-white shadow-[3px_3px_0_#1533B8]" : "bg-white text-[#15172B]"
              }`}
            >
              {g.tab}
            </button>
          );
        })}
      </div>

      {guides.map((g) => {
        const on = g.key === kind;
        return (
          <div
            key={g.key}
            role="tabpanel"
            id={`donyu-panel-${g.key}`}
            aria-labelledby={`donyu-tab-${g.key}`}
            className={`${on ? "block" : "hidden print:block"} mt-3 break-inside-avoid rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5 print:shadow-none`}
          >
            <p className="m-0 text-[12px] font-black text-[#1533B8]">{g.tab}</p>
            <h3 className="m-0 mt-0.5 text-[19px] font-black leading-snug">{g.title}</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-[2fr_3fr]">
              <div>
                <p className="m-0 text-[13px] font-black text-[#5A5D75]">よくある場面</p>
                <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
                  {g.scenes.map((s) => (
                    <li key={s} className="rounded-xl bg-[#FFF8E1] px-3 py-2 text-[13.5px] font-bold leading-relaxed">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="m-0 text-[13px] font-black text-[#5A5D75]">アオハルOSでできること</p>
                <ul className="m-0 mt-1.5 grid list-none gap-2 p-0">
                  {g.can.map((s) => (
                    <li key={s} className="grid grid-cols-[auto_1fr] gap-2 text-[14px] leading-relaxed">
                      <span aria-hidden="true" className="mt-[3px] grid h-5 w-5 place-items-center rounded-full bg-[#1533B8] text-[11px] font-black text-white">
                        ✓
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {g.note && (
              <p className="m-0 mt-3 rounded-xl border border-[#C9C7BC] bg-[#FBFAF6] px-3 py-2 text-[13px] leading-relaxed text-[#3A3D55]">
                <b className="font-black text-[#15172B]">知っておいていただきたいこと：</b>
                {g.note}
              </p>
            )}
            <p className="m-0 mt-3 text-[13.5px] leading-relaxed">
              <b className="font-black">席の目安：</b>
              {g.seats}
            </p>
            <a
              href="#ryokin"
              className="mt-3 inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[14px] font-black text-[#15172B] no-underline print:hidden"
            >
              この形で、料金を試算する ↓
            </a>
          </div>
        );
      })}
    </div>
  );
}
