"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { haruPlan, HARU_DAYS, type HaruUnit } from "@/lib/course/haru";
import { todayJst } from "@/lib/report/card";
import { lectureV2Href } from "@/lib/lecture/v2";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { trackEvent } from "@/lib/analytics";
import { KeepNote } from "@/components/plus/KeepNote";

// 春のさかのぼりコースの画面（2026-12-16 戦略キュー S34）。えらんだ学年と始めた日は、この端末だけに保存する（名前・学校は聞かない）。
// lib/moshi はクライアントでは import しない（全データを読むため）。moshiHref と同じ形をここで作る。
const moshiHref = (units: string[]) => `/learn/moshi/play?units=${units.map(encodeURIComponent).join(",")}`;

export interface HaruGrade {
  key: string;
  label: string;
  units: HaruUnit[];
}
interface Saved {
  grade: string;
  start: string;
}

const KEY = "aoharu_haru_v1";
const EVENT = "aoharu-haru";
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
const parse = (raw: string): Saved | null => {
  try {
    const s = raw ? (JSON.parse(raw) as Saved) : null;
    return s && typeof s.grade === "string" && typeof s.start === "string" ? s : null;
  } catch {
    return null;
  }
};
const save = (s: Saved | null) => {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* 保存できない端末では、その場だけ */
  }
  window.dispatchEvent(new Event(EVENT));
};
const fmt = (d: string) => `${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${"日月火水木金土"[new Date(`${d}T00:00:00Z`).getUTCDay()]}）`;
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function HaruPlanner({ grades }: { grades: HaruGrade[] }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const saved = parse(raw);
  const grade = saved && grades.find((g) => g.key === saved.grade);
  if (!today) return null;
  return saved && grade ? <PlanView grade={grade} start={saved.start} today={today} /> : <Setup grades={grades} today={today} />;
}

function Setup({ grades, today }: { grades: HaruGrade[]; today: string }) {
  const [key, setKey] = useState<string | null>(null);
  const [start, setStart] = useState(today);
  const g = grades.find((x) => x.key === key);
  return (
    <div className="mt-6 grid gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="text-[15px] font-black">① 春から何年生？</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {grades.map((x) => (
            <button key={x.key} type="button" aria-pressed={key === x.key} onClick={() => setKey(x.key)} className={`${btn} ${key === x.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
              {x.label}
            </button>
          ))}
        </div>
      </fieldset>
      {g && (
        <div>
          <p className="m-0 text-[15px] font-black">② さかのぼる単元（{g.units.length}）</p>
          <ul className="m-0 mt-2 grid list-none gap-1 p-0 text-[14px]">
            {g.units.map((u) => (
              <li key={u.id} className="rounded-[10px] bg-white px-3 py-2">
                <span className="mr-2 text-[12px] font-black text-[#1533B8]">{u.kyoka}</span>
                {u.name}
              </li>
            ))}
          </ul>
        </div>
      )}
      {g && (
        <div>
          <label htmlFor="haru-start" className="text-[15px] font-black">③ 始める日</label>
          <input id="haru-start" type="date" min={today} value={start} onChange={(e) => setStart(e.target.value || today)} className="mt-2 block min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px]" />
          <button
            type="button"
            onClick={() => {
              trackEvent("haru_plan_make", { grade: g.key, units: g.units.length });
              save({ grade: g.key, start });
            }}
            className={`${btn} mt-4 w-full bg-[#FFE45C]`}
          >
            {HARU_DAYS}日の計画を作る
          </button>
        </div>
      )}
    </div>
  );
}

function PlanView({ grade, start, today }: { grade: HaruGrade; start: string; today: string }) {
  const flows = useAllFlow();
  const plan = haruPlan(grade.units, start);
  const done = (unit: string) => {
    const f = flows[unit];
    return !!f && ((f.post?.length ?? 0) > 0 || !!f.teach);
  };
  return (
    <div className="mt-6">
      <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-4 text-white">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#FFE45C]">{grade.label}前の{HARU_DAYS}日</p>
        <p className="m-0 mt-1 text-[22px] font-black">{start > today ? `${fmt(start)}から` : `${fmt(start)}に始めた`}</p>
        <p className="m-0 mt-1 text-[13px] text-white/80">
          単元：{grade.units.length}・できた：{grade.units.filter((u) => done(u.id)).length}
        </p>
      </div>
      {plan && (
        <ol className="m-0 mt-4 grid list-none gap-2.5 p-0">
          {plan.days.map((d) => {
            const isToday = d.date === today;
            return (
              <li key={d.date} className={`rounded-[14px] border-[1.5px] border-[#15172B] p-3.5 ${isToday ? "bg-[#FFFBE6]" : "bg-white"} ${d.date < today ? "opacity-60" : ""}`}>
                <p className="m-0 text-[13px] font-black text-[#1533B8]">
                  {d.day}日目　{fmt(d.date)}{isToday && "・きょう"}
                </p>
                <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
                  {d.steps.map((s) =>
                    s.kind === "unit" ? (
                      <li key={s.unit}>
                        <Link href={lectureV2Href(s.unit)} onClick={() => trackEvent("haru_unit_open", { unit: s.unit })} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[14px] font-black text-[#15172B] no-underline">
                          <span>{done(s.unit) ? "✓ " : ""}{s.name}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ) : s.kind === "moshi" ? (
                      <li key="moshi">
                        <Link href={moshiHref(s.units)} onClick={() => trackEvent("haru_moshi_open", { units: s.units.length })} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[14px] font-black text-[#15172B] no-underline">
                          <span>単元模試でまとめて解く（{s.units.length}単元）</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              </li>
            );
          })}
        </ol>
      )}
      <button type="button" onClick={() => save(null)} className="mt-5 min-h-[40px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[13px] font-black">
        学年をえらび直す
      </button>
      <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55]"><KeepNote what="計画" before="計画はこの端末にだけ保存されます" k="aoharu_haru_v1" />名前や学校は入れません。</p>
    </div>
  );
}
