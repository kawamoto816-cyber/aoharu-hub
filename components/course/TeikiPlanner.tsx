"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { BookChapter } from "@/lib/lecture/book";

// lib/moshi はレクチャーの全データを読むので、クライアントでは import しない（moshiHref と同じ形をここで作る）
const moshiHref = (units: string[]) => `/learn/moshi/play?units=${units.map(encodeURIComponent).join(",")}`;
import type { KyokaKey, Level } from "@/lib/learn/kyoka";
import { teikiPlan, isYmd, daysBetween, TEIKI_MAX_DAYS } from "@/lib/course/teiki";
import type { CoursePlan } from "@/lib/course/types";
import { todayJst } from "@/lib/report/card";
import { lectureV2Href } from "@/lib/lecture/v2";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { trackEvent } from "@/lib/analytics";
import { KeepNote } from "@/components/plus/KeepNote";

// 定期テスト前コースの画面（2026-12-16 戦略キュー S32）。選んだ範囲とテストの日は、この端末だけに保存する（名前・学校は聞かない）。

export interface TeikiBook {
  level: Level;
  kyoka: KyokaKey;
  name: string;
  chapters: BookChapter[];
}

interface Saved {
  level: Level;
  kyoka: KyokaKey;
  units: string[];
  test: string;
  /** 計画を作った日。計画はこの日から数えるので、日がたっても並びは変わらない（すぎた日は薄くなる） */
  start: string;
}

const KEY = "aoharu_teiki_v1";
const EVENT = "aoharu-teiki";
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
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as Saved;
    return s && Array.isArray(s.units) && typeof s.test === "string" && typeof s.start === "string" ? s : null;
  } catch {
    return null;
  }
};
const save = (s: Saved | null) => {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* 保存できない端末では、その場だけの計画になる */
  }
  window.dispatchEvent(new Event(EVENT));
};

const LEVELS: { key: Level; label: string }[] = [
  { key: "chu", label: "中学生" },
  { key: "ko", label: "高校生" },
];
const fmt = (d: string) => `${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${"日月火水木金土"[new Date(`${d}T00:00:00Z`).getUTCDay()]}）`;
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function TeikiPlanner({ books }: { books: TeikiBook[] }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const saved = parse(raw);
  if (!today) return null;
  return saved ? <PlanView books={books} saved={saved} today={today} /> : <Setup books={books} today={today} />;
}

function Setup({ books, today }: { books: TeikiBook[]; today: string }) {
  const [level, setLevel] = useState<Level | null>(null);
  const [kyoka, setKyoka] = useState<KyokaKey | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [test, setTest] = useState("");
  const book = books.find((b) => b.level === level && b.kyoka === kyoka);
  const left = isYmd(test) ? daysBetween(today, test) : NaN;
  const ok = book && picked.length > 0 && left >= 1;
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const make = () => {
    if (!ok || !level || !kyoka) return;
    // 教科書の順に並べ直して保存する
    const order = book.chapters.flatMap((c) => c.units.map((u) => u.id));
    const units = order.filter((id) => picked.includes(id));
    trackEvent("teiki_plan_make", { level, kyoka, units: units.length, days: left });
    save({ level, kyoka, units, test, start: today });
  };
  return (
    <div className="mt-6 grid gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="text-[15px] font-black">① 学校</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {LEVELS.map((l) => (
            <button key={l.key} type="button" aria-pressed={level === l.key} onClick={() => { setLevel(l.key); setKyoka(null); setPicked([]); }} className={`${btn} ${level === l.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
              {l.label}
            </button>
          ))}
        </div>
      </fieldset>
      {level && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-[15px] font-black">② 教科</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {books.filter((b) => b.level === level).map((b) => (
              <button key={b.kyoka} type="button" aria-pressed={kyoka === b.kyoka} onClick={() => { setKyoka(b.kyoka); setPicked([]); }} className={`${btn} ${kyoka === b.kyoka ? "bg-[#15172B] text-white" : "bg-white"}`}>
                {b.name}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {book && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-[15px] font-black">③ テストの範囲（単元をえらぶ）</legend>
          <p className="m-0 mt-1 text-[13px] text-[#3A3D55]">えらんだ単元：{picked.length}</p>
          <div className="mt-2 grid gap-2">
            {book.chapters.map((c) => (
              <details key={c.title} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2">
                <summary className="min-h-[36px] cursor-pointer text-[14px] font-black">
                  {c.title}（{c.units.filter((u) => picked.includes(u.id)).length}/{c.units.length}）
                </summary>
                <ul className="m-0 mt-1 grid list-none gap-1 p-0">
                  {c.units.map((u) => (
                    <li key={u.id}>
                      <label className="flex min-h-[40px] cursor-pointer items-center gap-2.5 text-[14px]">
                        <input type="checkbox" checked={picked.includes(u.id)} onChange={() => toggle(u.id)} className="h-5 w-5 flex-none accent-[#1533B8]" />
                        <span>{u.name}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </fieldset>
      )}
      {book && (
        <div>
          <label htmlFor="teiki-test" className="text-[15px] font-black">④ テストの日</label>
          <input id="teiki-test" type="date" min={today} value={test} onChange={(e) => setTest(e.target.value)} className="mt-2 block min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px]" />
          {isYmd(test) && left < 1 && <p className="m-0 mt-1 text-[13px] font-bold text-[#B42318]">あした以降の日をえらんでください。</p>}
          {left > TEIKI_MAX_DAYS && <p className="m-0 mt-1 text-[13px] text-[#3A3D55]">計画はテストの{TEIKI_MAX_DAYS}日前から始まります。</p>}
        </div>
      )}
      {book && (
        <button type="button" disabled={!ok} onClick={make} className={`${btn} bg-[#FFE45C] disabled:cursor-not-allowed disabled:opacity-40`}>
          計画を作る
        </button>
      )}
    </div>
  );
}

function PlanView({ books, saved, today }: { books: TeikiBook[]; saved: Saved; today: string }) {
  const flows = useAllFlow();
  const book = books.find((b) => b.level === saved.level && b.kyoka === saved.kyoka);
  const names = useMemo(() => new Map(book?.chapters.flatMap((c) => c.units.map((u) => [u.id, u.name] as const)) ?? []), [book]);
  const units = saved.units.filter((id) => names.has(id)).map((id) => ({ id, name: names.get(id) ?? id }));
  const plan: CoursePlan | null = teikiPlan({ units, today: saved.start, test: saved.test });
  const done = (unit: string) => {
    const f = flows[unit];
    return !!f && ((f.post?.length ?? 0) > 0 || !!f.teach);
  };
  const left = daysBetween(today, saved.test);
  return (
    <div className="mt-6">
      <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-4 text-white">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#FFE45C]">{book?.name ?? ""}のテスト：{fmt(saved.test)}</p>
        <p className="m-0 mt-1 text-[22px] font-black">{left >= 1 ? `あと${left}日` : left === 0 ? "きょうがテストの日" : "テストは終わりました"}</p>
        <p className="m-0 mt-1 text-[13px] text-white/80">範囲：{units.length}単元・できた：{units.filter((u) => done(u.id)).length}</p>
      </div>
      {plan?.heavy && <p className="m-0 mt-3 text-[13px] font-bold text-[#B42318]">1日に3単元以上の日があります。範囲をしぼるか、むずかしい単元から先に進めましょう。</p>}
      {plan && left >= 1 && (
        <ol className="m-0 mt-4 grid list-none gap-2.5 p-0">
          {plan.days.map((d) => {
            const isToday = d.date === today;
            const past = d.date < today;
            return (
              <li key={d.date} className={`rounded-[14px] border-[1.5px] border-[#15172B] p-3.5 ${isToday ? "bg-[#FFFBE6]" : "bg-white"} ${past ? "opacity-60" : ""}`}>
                <p className="m-0 text-[13px] font-black text-[#1533B8]">
                  {fmt(d.date)}{isToday && "・きょう"}
                </p>
                <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
                  {d.steps.map((s) =>
                    s.kind === "unit" ? (
                      <li key={s.unit}>
                        <Link href={lectureV2Href(s.unit)} onClick={() => trackEvent("teiki_unit_open", { unit: s.unit })} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[14px] font-black text-[#15172B] no-underline">
                          <span>{done(s.unit) ? "✓ " : ""}{s.name}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ) : s.kind === "moshi" ? (
                      <li key="moshi">
                        <Link href={moshiHref(s.units)} onClick={() => trackEvent("teiki_moshi_open", { units: s.units.length })} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[14px] font-black text-[#15172B] no-underline">
                          <span>単元模試で範囲をまとめて解く（{s.units.length}単元）</span>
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
        範囲とテストの日を入れ直す
      </button>
      <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55]"><KeepNote what="計画" before="計画はこの端末にだけ保存されます" k="aoharu_teiki_v1" />名前や学校は入れません。</p>
    </div>
  );
}
