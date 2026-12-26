"use client";

import { useState } from "react";
import { yen } from "@/lib/team-pass/pricing";
import { anRow, fullMonthly, KYOKA_CHOICES, KYOKA_OVER10_OFF, KYOKA_PER_STUDENT_AN, kyokaMonthly, splitEarlyMonthly } from "@/lib/team-pass/pricing-an";

// /admin/juku-ryokin の試算。人数と、教科プランの値段の候補を変えて、月額を比べる。どこにも保存しない・送らない。

const input = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-base tabular-nums";
const clean = (v: string) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : 0;
};

export function JukuRyokinCalc() {
  const [full, setFull] = useState("2");
  const [kyoka, setKyoka] = useState("6");
  const [per, setPer] = useState<number>(KYOKA_PER_STUDENT_AN);
  const f = clean(full);
  const k = clean(kyoka);
  const r = anRow(f, k, per);
  const cells: { label: string; note: string; value: number; strong?: boolean }[] = [
    { label: "いまの料金で、総合型選抜の生徒だけ", note: `${f}人`, value: r.onlyFull },
    { label: "分けた料金（案）", note: `総合型選抜 ${f}人＋教科 ${k}人`, value: r.split, strong: true },
    { label: "いまの料金で、全員", note: `${f + k}人`, value: r.allNow },
  ];
  return (
    <div className="mt-3 rounded-xl border border-slate-300 bg-white p-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-bold">
          総合型選抜プランの人数
          <input type="number" inputMode="numeric" min={0} max={100} value={full} onChange={(e) => setFull(e.target.value)} className={input} />
        </label>
        <label className="text-sm font-bold">
          教科プランの人数
          <input type="number" inputMode="numeric" min={0} max={100} value={kyoka} onChange={(e) => setKyoka(e.target.value)} className={input} />
        </label>
        <label className="text-sm font-bold">
          教科プランの値段（1人・月）
          <select value={per} onChange={(e) => setPer(Number(e.target.value))} className={input}>
            {KYOKA_CHOICES.map((c) => (
              <option key={c} value={c}>
                {c}円（11人目から{c - KYOKA_OVER10_OFF}円）
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul className="mt-4 grid list-none gap-2 p-0 sm:grid-cols-3">
        {cells.map((c) => (
          <li key={c.label} className={`rounded-lg border p-3 ${c.strong ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-slate-50"}`}>
            <p className="text-xs font-bold text-slate-600">{c.label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">
              {yen(c.value)}
              <span className="text-xs font-bold text-slate-500"> / 月</span>
            </p>
            <p className="text-xs text-slate-500">
              {c.note}・年 {yen(c.value * 12)}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-slate-700">
        内訳：総合型選抜プラン {yen(fullMonthly(f))}＋教科プラン {yen(kyokaMonthly(k, per))}。早期スタート割を教科プランにも付けると、最初の3回は 月{yen(splitEarlyMonthly(f, k, per))}。
      </p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        「11人目から」は、プランごとに数えています。税込。人数を変えなかった場合の金額です。
      </p>
    </div>
  );
}
