"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { kenteiPlan, KENTEI_DAYS } from "@/lib/course/kentei";
import type { KenteiLink } from "@/lib/kentei";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";
import { KeepNote } from "@/components/plus/KeepNote";

// 検定コース（30日）の画面（2026-12-16 戦略キュー S33）。始めた日と、できた日は、この端末だけに保存する（名前・学校は聞かない）。

interface Saved {
  start: string;
  done: number[];
}
const KEY = "aoharu_kentei_plan_v1";
const EVENT = "aoharu-kentei-plan";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const readRaw = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const readAll = (raw: string): Record<string, Saved> => {
  try {
    const o = raw ? JSON.parse(raw) : {};
    return o && typeof o === "object" ? o : {};
  } catch {
    return {};
  }
};
const write = (id: string, s: Saved | null) => {
  const all = readAll(readRaw());
  if (s) all[id] = s;
  else delete all[id];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* 保存できない端末では、その場だけ */
  }
  window.dispatchEvent(new Event(EVENT));
};
const fmt = (d: string) => `${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${"日月火水木金土"[new Date(`${d}T00:00:00Z`).getUTCDay()]}）`;
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function KenteiPlanner({ id, links, testHref, gap }: { id: string; links: KenteiLink[]; testHref: string | null; gap?: string }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const [start, setStart] = useState("");
  if (!today) return null;
  const saved = readAll(raw)[id];
  if (!saved || typeof saved.start !== "string") {
    return (
      <div className="mt-6">
        {gap && <p className="m-0 mb-3 rounded-[10px] bg-[#FFFBE6] px-3 py-2 text-[13px] leading-relaxed text-[#3A3D55]">まだこのサイトに教材がない範囲：{gap}</p>}
        <label htmlFor="kentei-start" className="text-[15px] font-black">始める日</label>
        <input id="kentei-start" type="date" min={today} value={start || today} onChange={(e) => setStart(e.target.value)} className="mt-2 block min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px]" />
        <button
          type="button"
          onClick={() => {
            trackEvent("kentei_plan_make", { id });
            write(id, { start: start || today, done: [] });
          }}
          className={`${btn} mt-4 w-full bg-[#FFE45C]`}
        >
          {KENTEI_DAYS}日の計画を作る
        </button>
      </div>
    );
  }
  const plan = kenteiPlan(links, testHref, saved.start);
  const done = new Set(Array.isArray(saved.done) ? saved.done : []);
  const toggle = (d: number) => write(id, { start: saved.start, done: done.has(d) ? [...done].filter((x) => x !== d) : [...done, d] });
  return (
    <div className="mt-6">
      <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-4 text-white">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#FFE45C]">{fmt(saved.start)}から{KENTEI_DAYS}日</p>
        <p className="m-0 mt-1 text-[22px] font-black">
          {done.size} / {KENTEI_DAYS}日 できた
        </p>
      </div>
      <ol className="m-0 mt-4 grid list-none gap-2.5 p-0">
        {plan?.days.map((d) => {
          const isToday = d.date === today;
          return (
            <li key={d.day} className={`rounded-[14px] border-[1.5px] border-[#15172B] p-3.5 ${isToday ? "bg-[#FFFBE6]" : "bg-white"} ${d.date < today && !done.has(d.day) ? "opacity-60" : ""}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="m-0 text-[13px] font-black text-[#1533B8]">
                  {d.day}日目　{fmt(d.date)}{isToday && "・きょう"}
                </p>
                <label className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[12.5px] font-bold">
                  <input type="checkbox" checked={done.has(d.day)} onChange={() => toggle(d.day)} className="h-5 w-5 accent-[#1533B8]" />
                  できた
                </label>
              </div>
              {d.steps.map((s, i) =>
                s.kind === "link" ? (
                  <Link key={i} href={s.href} onClick={() => trackEvent("kentei_plan_open", { id, day: d.day })} className="mt-1.5 flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-1.5 text-[14px] font-black text-[#15172B] no-underline">
                    <span>
                      {s.label}
                      {s.note && <span className="block text-[12px] font-bold text-[#3A3D55]">{s.note}</span>}
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : s.kind === "test" ? (
                  <Link key={i} href={s.href} onClick={() => trackEvent("kentei_plan_test", { id, day: d.day })} className="mt-1.5 flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[14px] font-black text-[#15172B] no-underline">
                    <span>{d.day === KENTEI_DAYS ? "練習テストで仕上げ" : "練習テストでたしかめる"}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : null,
              )}
            </li>
          );
        })}
      </ol>
      <button type="button" onClick={() => write(id, null)} className="mt-5 min-h-[40px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[13px] font-black">
        始める日を入れ直す
      </button>
      <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55]"><KeepNote what="計画と「できた」の印" before="計画と「できた」の印は、この端末にだけ保存されます" k="aoharu_kentei_plan_v1" />名前や学校は入れません。</p>
    </div>
  );
}
