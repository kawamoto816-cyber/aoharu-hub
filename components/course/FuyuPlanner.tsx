"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { defaultUpto, fuyuPlan, fuyuUnits, FUYU_DAYS, type FuyuGrade, type FuyuSet } from "@/lib/course/fuyu";
import { todayJst } from "@/lib/report/card";
import { lectureV2Href } from "@/lib/lecture/v2";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { trackEvent } from "@/lib/analytics";

// 冬休みの学習計画メーカーの画面（2026-12-19 流入づくり F5）。
// えらんだ学年・教科・「ここまで習った」・始める日は、この端末だけに保存する（名前・学校は聞かない。サーバーには送らない）。

interface Saved {
  grade: string;
  sets: string[];
  upto: Record<string, number>;
  start: string;
}

const KEY = "aoharu_fuyu_v1";
const EVENT = "aoharu-fuyu";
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
    return s && typeof s.grade === "string" && typeof s.start === "string" && Array.isArray(s.sets) && s.sets.every((x) => typeof x === "string") && typeof s.upto === "object" && s.upto !== null ? s : null;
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

export function FuyuPlanner({ grades, qr }: { grades: FuyuGrade[]; qr?: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const saved = parse(raw);
  const grade = saved && grades.find((g) => g.key === saved.grade);
  const sets = grade ? grade.sets.filter((s) => saved!.sets.includes(s.id)) : [];
  if (!today) return null;
  return saved && grade && sets.length ? <PlanView grade={grade} sets={sets} saved={saved} today={today} qr={qr} /> : <Setup grades={grades} today={today} />;
}

function Setup({ grades, today }: { grades: FuyuGrade[]; today: string }) {
  const [key, setKey] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [upto, setUpto] = useState<Record<string, number>>({});
  const [start, setStart] = useState(today);
  const g = grades.find((x) => x.key === key);
  const sets = g ? g.sets.filter((s) => picked.includes(s.id)) : [];
  const units = g ? fuyuUnits(sets, upto, g.byGrade) : [];
  const perDay = Math.ceil(units.length / 12);
  return (
    <div className="mt-6 grid gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="text-[15px] font-black">① 学年をえらぶ</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {grades.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={key === x.key}
              onClick={() => {
                setKey(x.key);
                setPicked([]);
                setUpto({});
              }}
              className={`${btn} ${key === x.key ? "bg-[#15172B] text-white" : "bg-white"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </fieldset>

      {g && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-[15px] font-black">② 教科をえらぶ（いくつでも）</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {g.sets.map((s) => {
              const on = picked.includes(s.id);
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== s.id) : [...picked, s.id])} className={`${btn} ${on ? "bg-[#15172B] text-white" : "bg-white"}`}>
                  {s.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {g && sets.length > 0 && (
        <div>
          <p className="m-0 text-[15px] font-black">③ どこまで習った？</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">色のついた単元を復習します。ちがっていたら、習った最後の単元をおしてください。</p>
          <div className="mt-3 grid gap-4">
            {sets.map((s) => {
              const n = Math.min(s.units.length, Math.max(1, upto[s.id] ?? defaultUpto(s.units.length, g.byGrade)));
              return (
                <fieldset key={s.id} className="m-0 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
                  <legend className="px-1 text-[13px] font-black text-[#1533B8]">
                    {s.label}（{n}／{s.units.length}単元）
                  </legend>
                  <ol className="m-0 grid list-none gap-1 p-0">
                    {s.units.map((u, i) => (
                      <li key={u.id}>
                        <button
                          type="button"
                          aria-pressed={i + 1 === n}
                          aria-label={`${u.name}まで習った`}
                          onClick={() => setUpto({ ...upto, [s.id]: i + 1 })}
                          className={`flex min-h-[40px] w-full items-center gap-2 rounded-[10px] border px-3 text-left text-[13.5px] font-bold ${i < n ? "border-[#15172B] bg-[#FFE45C] text-[#15172B]" : "border-[#E4E1D2] bg-white text-[#8A8C9C]"}`}
                        >
                          <span className="w-5 shrink-0 text-right text-[11.5px] font-black">{i + 1}</span>
                          <span className="flex-1">{u.name}</span>
                          {i + 1 === n && <span className="shrink-0 text-[11px] font-black">ここまで</span>}
                        </button>
                      </li>
                    ))}
                  </ol>
                </fieldset>
              );
            })}
          </div>
        </div>
      )}

      {g && sets.length > 0 && (
        <div>
          <label htmlFor="fuyu-start" className="text-[15px] font-black">
            ④ 始める日
          </label>
          <input id="fuyu-start" type="date" min={today} value={start} onChange={(e) => setStart(e.target.value || today)} className="mt-2 block min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px]" />
          <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55]">
            復習する単元：{units.length}（1日 {perDay <= 1 ? "1" : `1〜${perDay}`}単元）。7日目と14日目は、一問一答テストでたしかめます。
          </p>
          {perDay >= 4 && <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed text-[#B42318]">1日の単元が多めです。教科をへらすか、「ここまで」を手前にすると、続けやすくなります。</p>}
          <button
            type="button"
            onClick={() => {
              trackEvent("fuyu_plan_make", { grade: g.key, sets: sets.length, units: units.length });
              save({ grade: g.key, sets: sets.map((s) => s.id), upto: Object.fromEntries(sets.map((s) => [s.id, Math.min(s.units.length, Math.max(1, upto[s.id] ?? defaultUpto(s.units.length, g.byGrade)))])), start });
            }}
            className={`${btn} mt-4 w-full bg-[#FFE45C]`}
          >
            {FUYU_DAYS}日の計画を作る
          </button>
        </div>
      )}
    </div>
  );
}

function PlanView({ grade, sets, saved, today, qr }: { grade: FuyuGrade; sets: FuyuSet[]; saved: Saved; today: string; qr?: ReactNode }) {
  const flows = useAllFlow();
  const units = fuyuUnits(sets, saved.upto, grade.byGrade);
  const plan = fuyuPlan(units, saved.start);
  const kyokaOf = new Map(units.map((u) => [u.id, u.kyoka]));
  const done = (unit: string) => {
    const f = flows[unit];
    return !!f && ((f.post?.length ?? 0) > 0 || !!f.teach);
  };
  const start = saved.start;
  return (
    <div className="mt-6 print:mt-0">
      <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-4 text-white print:hidden">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#FFE45C]">
          {grade.label}・冬休みの{FUYU_DAYS}日
        </p>
        <p className="m-0 mt-1 text-[22px] font-black">{start > today ? `${fmt(start)}から` : `${fmt(start)}に始めた`}</p>
        <p className="m-0 mt-1 text-[13px] text-white/80">
          {sets.map((s) => s.label).join("・")}　単元：{units.length}・できた：{units.filter((u) => done(u.id)).length}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 print:hidden">
        <button
          type="button"
          onClick={() => {
            trackEvent("fuyu_print", { units: units.length });
            window.print();
          }}
          className={`${btn} bg-[#FFE45C]`}
        >
          計画表を印刷する
        </button>
        <button type="button" onClick={() => save(null)} className={`${btn} bg-white`}>
          えらび直す
        </button>
      </div>

      {plan && (
        <ol className="m-0 mt-4 grid list-none gap-2.5 p-0 print:hidden">
          {plan.days.map((d) => {
            const isToday = d.date === today;
            return (
              <li key={d.date} className={`rounded-[14px] border-[1.5px] border-[#15172B] p-3.5 ${isToday ? "bg-[#FFFBE6]" : "bg-white"} ${d.date < today ? "opacity-60" : ""}`}>
                <p className="m-0 text-[13px] font-black text-[#1533B8]">
                  {d.day}日目　{fmt(d.date)}
                  {isToday && "・きょう"}
                </p>
                <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0">
                  {d.steps.map((s) =>
                    s.kind === "unit" ? (
                      <li key={s.unit} className="flex items-stretch gap-1.5">
                        <Link href={lectureV2Href(s.unit)} onClick={() => trackEvent("fuyu_unit_open", { unit: s.unit })} className="flex min-h-[44px] flex-1 items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[14px] font-black text-[#15172B] no-underline">
                          <span>
                            {done(s.unit) ? "✓ " : ""}
                            <span className="mr-1.5 text-[11.5px] text-[#1533B8]">{kyokaOf.get(s.unit)}</span>
                            {s.name}
                          </span>
                          <span aria-hidden="true">→</span>
                        </Link>
                        <Link href={`/learn/worksheet/${s.unit}`} onClick={() => trackEvent("fuyu_sheet_open", { unit: s.unit })} className="inline-flex min-h-[44px] shrink-0 items-center rounded-[10px] border-[1.5px] border-[#C9C6B4] bg-white px-2.5 text-[12px] font-black text-[#15172B] no-underline">
                          プリント
                        </Link>
                      </li>
                    ) : s.kind === "moshi" ? (
                      sets.map((set) => (
                        <li key={set.id}>
                          <Link href={`/learn/matome/${set.id}/test`} onClick={() => trackEvent("fuyu_test_open", { set: set.id, day: d.day })} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[14px] font-black text-[#15172B] no-underline">
                            <span>一問一答テストでたしかめる（{set.name}）</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))
                    ) : null,
                  )}
                </ul>
              </li>
            );
          })}
        </ol>
      )}
      <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55] print:hidden">計画はこの端末にだけ保存されます。名前や学校は入れません。</p>

      {/* 印刷のときだけ：計画表 */}
      {plan && (
        <div className="relative hidden print:block">
          {qr && <div className="absolute right-0 top-0">{qr}</div>}
          <p className="m-0 text-[11px] font-black">アオハルラーン　冬休みの学習計画</p>
          <h2 className="m-0 mt-0.5 text-[20px] font-black">
            {grade.label}　冬休みの{FUYU_DAYS}日の計画表
          </h2>
          <p className="m-0 mt-1.5 text-[12px]">
            名前（　　　　　　　　　　　　）　　教科：{sets.map((s) => s.label).join("・")}　　{fmt(start)}から
          </p>
          <table className="mt-3 w-full border-collapse text-[12px]">
            <thead>
              <tr>
                <th className="w-[9%] border border-[#15172B] px-1.5 py-1 text-left">日</th>
                <th className="w-[19%] border border-[#15172B] px-1.5 py-1 text-left">日づけ</th>
                <th className="border border-[#15172B] px-1.5 py-1 text-left">やること</th>
                <th className="w-[11%] border border-[#15172B] px-1.5 py-1 text-center">できた</th>
              </tr>
            </thead>
            <tbody>
              {plan.days.map((d) => (
                <tr key={d.date} className="break-inside-avoid">
                  <td className="border border-[#15172B] px-1.5 py-1.5 align-top font-black">{d.day}</td>
                  <td className="border border-[#15172B] px-1.5 py-1.5 align-top">{fmt(d.date)}</td>
                  <td className="border border-[#15172B] px-1.5 py-1.5 align-top leading-relaxed">
                    {d.steps.map((s) =>
                      s.kind === "unit" ? (
                        <div key={s.unit}>
                          <b>{kyokaOf.get(s.unit)}</b>　{s.name}
                        </div>
                      ) : s.kind === "moshi" ? (
                        <div key="test">
                          <b>一問一答テスト</b>　{sets.map((x) => x.name).join("・")}
                        </div>
                      ) : null,
                    )}
                  </td>
                  <td className="border border-[#15172B] px-1.5 py-1.5 text-center align-middle text-[16px]">□</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="m-0 mt-2 text-[11px] leading-relaxed">計画を作った端末で app.bluespring.co.jp/learn/fuyu を開くと、単元の図解・プリント・一問一答テストへ進めます（無料・登録なし）。</p>
        </div>
      )}
    </div>
  );
}
