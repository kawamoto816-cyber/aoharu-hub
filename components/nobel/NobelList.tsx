"use client";

import Link from "next/link";
import { useState } from "react";
import { FIELD_LABEL, type NobelField } from "@/lib/nobel/types";

// /learn/nobel の一覧。賞の種類でしぼり、年代ごとに見出しをつける（表示だけ）。

export interface NobelListItem {
  id: string;
  href: string;
  name: string;
  year: number;
  field: NobelField;
  motivationJa: string;
  weight: string | null;
}

const FIELD_COLOR: Record<NobelField, string> = {
  physics: "#1533B8",
  chemistry: "#3A9D5D",
  medicine: "#C2410C",
};

const FIELDS: NobelField[] = ["physics", "chemistry", "medicine"];

function era(year: number) {
  if (year < 2000) return "1999年まで";
  return `${Math.floor(year / 10) * 10}年代`;
}

export function NobelList({ items }: { items: NobelListItem[] }) {
  const [field, setField] = useState<NobelField | "all">("all");
  const shown = items.filter((l) => field === "all" || l.field === field);
  const groups: { era: string; list: NobelListItem[] }[] = [];
  for (const l of shown) {
    const e = era(l.year);
    const last = groups[groups.length - 1];
    if (last && last.era === e) last.list.push(l);
    else groups.push({ era: e, list: [l] });
  }
  const tabs: { key: NobelField | "all"; label: string; n: number }[] = [
    { key: "all", label: "すべて", n: items.length },
    ...FIELDS.map((f) => ({
      key: f,
      label: FIELD_LABEL[f],
      n: items.filter((l) => l.field === f).length,
    })),
  ];
  return (
    <div className="mt-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="賞の種類でしぼる"
      >
        {tabs.map((t) => {
          const on = field === t.key;
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={on}
              onClick={() => setField(t.key)}
              className={`rounded-full border-[1.5px] border-[#15172B] px-3 py-1.5 text-[13px] font-bold ${
                on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"
              }`}
            >
              {t.label}
              <span className="ml-1 font-normal">{t.n}人</span>
            </button>
          );
        })}
      </div>
      {groups.map((g) => (
        <section key={g.era} className="mt-6">
          <h2 className="m-0 flex items-baseline gap-2 text-[15px] font-black">
            {g.era}
            <span className="text-xs font-normal text-[#5A5D73]">
              {g.list.length}人
            </span>
          </h2>
          <ul className="m-0 mt-2.5 grid list-none gap-3 p-0 sm:grid-cols-2">
            {g.list.map((l) => (
              <li key={l.id} className="min-w-0">
                <Link
                  href={l.href}
                  className="block h-full rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] shadow-[3px_3px_0_#15172B]"
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#5A5D73]">
                    <span
                      aria-hidden
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ background: FIELD_COLOR[l.field] }}
                    />
                    {l.year}年 {FIELD_LABEL[l.field]}
                  </span>
                  <b className="block text-[17px]">{l.name}</b>
                  <span className="block text-[13.5px]">{l.motivationJa}</span>
                  {l.weight && (
                    <span className="mt-1 block text-[12.5px] text-[#5A5D73]">
                      賞金の重み {l.weight}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
