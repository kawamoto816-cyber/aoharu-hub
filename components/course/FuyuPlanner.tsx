"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Rich } from "@/components/lecture/Rich";
import { defaultUpto, fuyuUnits, withFirst, FUYU_DAYS, type FuyuGrade, type FuyuSet } from "@/lib/course/fuyu";
import { certHref, daysUntil, tokiPlan, tokiTestHref, type TokiDay, type TokiStep } from "@/lib/course/toki";
import { patchToki, pressStamp, saveToki, stampedOn, useToki, type TokiSaved } from "@/lib/course/tokiStore";
import { CAL_TIMES, googleCalHref, icsHref } from "@/lib/course/tokiCal";
import { todayJst } from "@/lib/report/card";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { trackEvent } from "@/lib/analytics";
import css from "./toki.module.css";
import { KeepNote } from "@/components/plus/KeepNote";
import { keepStatic } from "@/lib/plus/keep-note";
import { TOC_LIVE } from "@/lib/toc/flags";

// 冬休みの学習計画メーカー（2026-12-19 流入づくり F5）と、冬期講習の時間割（2026-12-24）の画面。
// 時間割がまだない人には、えらぶ画面（Setup）。ある人には、きょうのコマ・出席スタンプ・時間割（PlanView）を出す。
// えらんだ学年・教科・範囲・始める日・スタンプは、この端末だけに保存する（名前・学校は聞かない。サーバーには送らない）。
// スタンプは「何日目」におす（日づけではない）。休んだ日があっても、つづきから始められる。

const noop = () => () => {};
const fmt = (d: string) => `${+d.slice(5, 7)}月${+d.slice(8, 10)}日（${"日月火水木金土"[new Date(`${d}T00:00:00Z`).getUTCDay()]}）`;
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function FuyuPlanner({ grades, qr, intro }: { grades: FuyuGrade[]; qr?: ReactNode; intro?: ReactNode }) {
  const saved = useToki();
  const today = useSyncExternalStore(noop, () => todayJst(), () => "");
  const grade = saved && grades.find((g) => g.key === saved.grade);
  const sets = grade ? saved.sets.map((id) => grade.sets.find((s) => s.id === id)).filter((s): s is FuyuSet => !!s) : [];
  if (today && saved && grade && sets.length) return <PlanView key={`${saved.grade}${saved.start}${saved.sets.join()}`} grade={grade} sets={sets} saved={saved} today={today} qr={qr} />;
  return (
    <>
      {intro}
      {today && <Setup grades={grades} today={today} />}
    </>
  );
}

function Setup({ grades, today }: { grades: FuyuGrade[]; today: string }) {
  // 高校の科目えらびなど、ほかのページから ?g=<学年> で来たときは、その学年をえらんだ状態で開く
  const [key, setKey] = useState<string | null>(() => new URLSearchParams(window.location.search).get("g"));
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
            復習する単元：{units.length}（1日 {perDay <= 1 ? "1" : `1〜${perDay}`}単元）。7日目と14日目は、学んだ単元だけのたしかめテストです。
          </p>
          {perDay >= 4 && <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed text-[#B42318]">1日の単元が多めです。教科をへらすか、「ここまで」を手前にすると、続けやすくなります。</p>}
          <button
            type="button"
            onClick={() => {
              trackEvent("fuyu_plan_make", { grade: g.key, sets: sets.length, units: units.length });
              const range = Object.fromEntries(sets.map((s) => [s.id, Math.min(s.units.length, Math.max(1, upto[s.id] ?? defaultUpto(s.units.length, g.byGrade)))]));
              saveToki({ grade: g.key, sets: sets.map((s) => s.id), upto: range, start, days: tokiPlan(units, start).map((d) => d.steps.map((x) => x.id)) });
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

const tokiKey = (g: string) => (g[0] === "e" ? `sho${g.slice(1)}` : g[0] === "j" ? `chu${g.slice(1)}` : "ko");

function PlanView({ grade, sets, saved, today, qr }: { grade: FuyuGrade; sets: FuyuSet[]; saved: TokiSaved; today: string; qr?: ReactNode }) {
  const flows = useAllFlow();
  const kids = grade.key[0] === "e";
  const k = (kid: string, std: string) => <Rich text={kids ? kid : std} />;
  const units = withFirst(fuyuUnits(sets, saved.upto, grade.byGrade, saved.from), grade.sets, saved.first);
  const days = tokiPlan(units, saved.start, saved.len, saved.first);
  const ids = days.map((d) => d.steps.map((s) => s.id));
  const same = JSON.stringify(ids) === JSON.stringify(saved.days);
  const [fresh, setFresh] = useState<number | null>(null);
  const [ask, setAsk] = useState(false);

  // 前からある計画（時間割の並びを保存していなかったもの）と、単元が足されて並びが変わったものを、いまの並びにそろえる
  useEffect(() => {
    if (!same) patchToki(() => ({ days: ids }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [same]);

  const manual = new Set(saved.done ?? []);
  const isDone = (s: TokiStep) => {
    const f = s.unit ? flows[s.unit] : undefined;
    return manual.has(s.id) || (s.kind === "unit" && !!f && ((f.post?.length ?? 0) > 0 || !!f.teach)) || (s.kind === "teach" && !!f?.teach);
  };
  const stamps = saved.stamps ?? {};
  const count = days.filter((d) => stamps[d.day]).length;
  const cur = days.find((d) => !stamps[d.day]);
  const learned = days.flatMap((d) => d.steps).filter((s) => s.kind === "unit" && isDone(s)).length;
  const lastStamp = Object.values(stamps).sort().at(-1) ?? today;

  const press = (d: TokiDay) => {
    pressStamp(d.day, today, "plan");
    setFresh(d.day);
  };
  const doneToday = stampedOn(saved, today);
  const matsu = saved.kind === "matsu";
  const examLeft = saved.exam ? daysUntil(today, saved.exam) : null;
  const toggle = (s: TokiStep) => patchToki((v) => ({ done: (v.done ?? []).includes(s.id) ? (v.done ?? []).filter((x) => x !== s.id) : [...(v.done ?? []), s.id] }));

  const row = (s: TokiStep) => {
    const done = isDone(s);
    const href = s.kind === "unit" ? `/learn/lecture/${s.unit}` : s.kind === "teach" ? `/learn/lecture/${s.unit}#lec-teach` : s.kind === "sheet" ? `/learn/worksheet/${s.unit}` : tokiTestHref(tokiKey(grade.key), s.t ?? 1);
    const tag = s.kind === "unit" ? k("授業《じゅぎょう》", "授業") : s.kind === "teach" ? k("教《おし》える", "教える") : s.kind === "sheet" ? "プリント" : "テスト";
    const score = s.t ? saved.scores?.[s.t] : undefined;
    return (
      <li key={s.id} className="flex items-stretch gap-1.5">
        <Link
          href={href}
          onClick={() => trackEvent("toki_koma_open", { kind: s.kind })}
          className={`flex min-h-[52px] flex-1 items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-1.5 text-[14.5px] font-black leading-snug text-[#15172B] no-underline ${s.kind === "test" ? "bg-[#FFE45C]" : "bg-white"}`}
        >
          <span>
            <span className="mr-1.5 text-[11.5px] text-[#1533B8]">
              {s.kyoka && `${s.kyoka}・`}
              {tag}
            </span>
            <span className="block">{s.kind === "teach" ? k(`ハルに「${s.name}」を 教《おし》える`, `ハルに「${s.name}」を教える`) : s.name}</span>
            {score && <span className="block text-[12px] font-bold text-[#3A3D55]">できた {score[0]}／{score[1]}</span>}
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        <button
          type="button"
          aria-pressed={done}
          aria-label={`${s.name}：できた`}
          onClick={() => toggle(s)}
          className={`flex w-[58px] shrink-0 flex-col items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] text-[11px] font-black ${done ? "bg-[#1533B8] text-white" : "bg-white text-[#3A3D55]"}`}
        >
          <span aria-hidden="true" className="text-[17px] leading-none">{done ? "✓" : "□"}</span>
          できた
        </button>
      </li>
    );
  };

  return (
    <div className="print:mt-0">
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{matsu ? k("学年末《がくねんまつ》テスト対策《たいさく》", "学年末テスト対策") : k("アオハル冬期講習《とうきこうしゅう》", "アオハル冬期講習")}</p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
          {grade.label}　{k("わたしの 時間割《じかんわり》", "わたしの時間割")}
        </h1>
        <p className="m-0 mt-1 text-[13px] font-bold text-[#3A3D55]">{sets.map((s) => s.label).join("・")}</p>
        {examLeft !== null && examLeft >= 0 && (
          <p className="m-0 mt-2 inline-block rounded-[10px] bg-[#FFE45C] px-2.5 py-1 text-[14px] font-black">
            {examLeft === 0 ? k("きょうは テストの 日《ひ》", "きょうはテストの日") : k(`テストまで あと${examLeft}日《にち》`, `テストまであと${examLeft}日`)}
            <span className="ml-1.5 text-[12px] font-bold">{fmt(saved.exam!)}</span>
          </p>
        )}

        {/* 出席カード */}
        <section aria-label="出席カード" className="mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-3.5 shadow-[3px_3px_0_#15172B]">
          <p className="m-0 flex items-baseline justify-between text-[14px] font-black">
            <span>{k("出席《しゅっせき》カード", "出席カード")}</span>
            <span className="text-[#1533B8]">{count}／{days.length}</span>
          </p>
          <ol className="m-0 mt-2.5 grid list-none grid-cols-7 gap-1.5 p-0">
            {days.map((d) => {
              const on = stamps[d.day];
              return (
                <li key={d.day} className={`relative flex aspect-square items-center justify-center rounded-full border-[1.5px] ${d.day === cur?.day ? "border-[#15172B] bg-[#FFFBE6]" : on ? "border-transparent" : "border-dashed border-[#C9C6B4]"}`}>
                  {on ? (
                    <span className={`flex h-full w-full rotate-[-10deg] flex-col items-center justify-center rounded-full border-[2.5px] border-[#D9341F] text-[#D9341F] ${fresh === d.day ? css.pon : ""}`}>
                      <span className="text-[12px] font-black leading-none">出席</span>
                      <span className="mt-0.5 text-[9.5px] font-bold leading-none">{+on.slice(5, 7)}/{+on.slice(8, 10)}</span>
                    </span>
                  ) : (
                    <span className="text-[13px] font-black text-[#6B6D80]">{d.day}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        {cur && count > 0 && <ComeBack kids={kids} today={today} from={doneToday ? 1 : 0} left={days.length - count} strong={doneToday} />}

        {/* きょうのコマ */}
        {cur ? (
          <section id="kyou" aria-labelledby="kyou-h" className="mt-5 scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
            <h2 id="kyou-h" className="m-0 text-[20px] font-black">
              {doneToday ? k(`あしたの コマ（${cur.day}日目《にちめ》）`, `あしたのコマ（${cur.day}日目）`) : k(`${cur.day}日目《にちめ》の コマ`, `${cur.day}日目のコマ`)}
            </h2>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              {cur.steps[0].kind === "test"
                ? k("学《まな》んだ 単元《たんげん》だけの テストです。まちがえた 単元は、前《まえ》の 学年《がくねん》まで もどれます。", "学んだ単元だけのテストです。まちがえた単元は、前の学年までもどれます。")
                : k("1つ できたら、スタンプが おせます。紙《かみ》で やったときは「できた」を おしてください。", "1つできたら、スタンプがおせます。紙でやったときは「できた」をおしてください。")}
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0">{cur.steps.map(row)}</ul>
            <button
              type="button"
              disabled={!cur.steps.some(isDone)}
              onClick={() => press(cur)}
              className="mt-3.5 min-h-[56px] w-full rounded-[14px] border-[1.5px] border-[#15172B] bg-[#D9341F] px-4 text-[17px] font-black text-white shadow-[3px_3px_0_#15172B] active:translate-y-0.5 active:shadow-none disabled:bg-[#E4E2D8] disabled:text-[#5A5D73] disabled:shadow-none"
            >
              {k("出席《しゅっせき》スタンプを おす", "出席スタンプをおす")}
            </button>
            {doneToday && (
              <p role="status" className="m-0 mt-2.5 text-[13.5px] font-bold leading-relaxed">
                {k("きょうの スタンプは おしました。つづけて やっても だいじょうぶです。", "きょうのスタンプはおしました。続けてやっても大丈夫です。")}
              </p>
            )}
          </section>
        ) : (
          <section id="kyou" aria-labelledby="kyou-h" className="mt-5 scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-5 text-white">
            <p className="m-0 text-[13px] font-black text-[#FFE45C]">{days.length}{k("日ぶん、ぜんぶ", "日ぶん、ぜんぶ")}</p>
            <h2 id="kyou-h" className="m-0 mt-1 text-[22px] font-black">{matsu ? k("時間割《じかんわり》を、さいごまで やりました", "時間割を、最後までやりました") : k("冬期講習《とうきこうしゅう》を 修了《しゅうりょう》しました", "冬期講習を修了しました")}</h2>
            {!matsu && (
              <Link href={`${certHref({ grade: grade.key, sets: sets.map((s) => s.id), units: learned, start: saved.start < lastStamp ? saved.start : lastStamp, end: lastStamp })}?from=me`} className="mt-4 flex min-h-[56px] items-center justify-between rounded-[14px] bg-[#FFE45C] px-4 text-[17px] font-black text-[#15172B] no-underline">
                <span>{k("修了証《しゅうりょうしょう》を 受《う》け取《と》る", "修了証を受け取る")}</span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </section>
        )}

        <details className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3">
          <summary className="min-h-[32px] cursor-pointer text-[15px] font-black">
            {days.length}{k("日《にち》の 時間割《じかんわり》を ぜんぶ 見《み》る", "日の時間割をぜんぶ見る")}
          </summary>
          <ol className="m-0 mt-3 grid list-none gap-4 p-0">
            {days.map((d) => (
              <li key={d.day}>
                <p className="m-0 mb-1.5 text-[13px] font-black text-[#1533B8]">
                  {d.day}日目　<span className="font-bold text-[#3A3D55]">{fmt(d.date)}のよてい{stamps[d.day] ? "・出席ずみ" : ""}</span>
                </p>
                <ul className="m-0 grid list-none gap-1.5 p-0">{d.steps.map(row)}</ul>
              </li>
            ))}
          </ol>
        </details>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              trackEvent("toki_print", { place: "plan" });
              window.print();
            }}
            className={`${btn} bg-[#FFE45C]`}
          >
            {k("時間割《じかんわり》を 印刷《いんさつ》する", "時間割を印刷する")}
          </button>
          <button type="button" onClick={() => (count > 0 && !ask ? setAsk(true) : saveToki(null))} className={`${btn} bg-white`}>
            {ask ? "スタンプを消して、えらび直す" : k("えらび直《なお》す", "えらび直す")}
          </button>
          {ask && (
            <button type="button" onClick={() => setAsk(false)} className={`${btn} bg-white`}>
              やめる
            </button>
          )}
        </div>
        {ask && <p role="alert" className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">えらび直すと、いまのスタンプ（{count}こ）は消えます。</p>}
        <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#3A3D55]"><KeepNote what="時間割とスタンプ" before="時間割とスタンプは、この端末のブラウザにだけ保存されます" k="aoharu_fuyu_v1" />名前や学校は入れません。{matsu ? "範囲は目安なので、学校の範囲表とちがうときは、学年末テスト対策のページでえらび直してください。" : "範囲は12月までに習う目安なので、学校とちがうときは「えらび直す」から変えられます。"}</p>
      </div>

      {/* 印刷のときだけ：時間割と出席らん */}
      <div className="relative hidden print:block">
        {qr && <div className="absolute right-0 top-0">{qr}</div>}
        <p className="m-0 text-[11px] font-black">アオハルラーン　{matsu ? "学年末テスト対策" : "アオハル冬期講習"}</p>
        <h2 className="m-0 mt-0.5 text-[20px] font-black">{grade.label}　{days.length}日の時間割</h2>
        <p className="m-0 mt-1.5 text-[12px]">名前（　　　　　　　　　　　　）　　教科：{sets.map((s) => s.label).join("・")}</p>
        <table className="mt-3 w-full border-collapse text-[11.5px]">
          <thead>
            <tr>
              <th className="w-[8%] border border-[#15172B] px-1.5 py-1 text-left">日</th>
              <th className="w-[18%] border border-[#15172B] px-1.5 py-1 text-left">よてい</th>
              <th className="border border-[#15172B] px-1.5 py-1 text-left">やること</th>
              <th className="w-[11%] border border-[#15172B] px-1.5 py-1 text-center">出席</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.day} className="break-inside-avoid">
                <td className="border border-[#15172B] px-1.5 py-1 font-black">{d.day}</td>
                <td className="border border-[#15172B] px-1.5 py-1">{fmt(d.date)}</td>
                <td className="border border-[#15172B] px-1.5 py-1 leading-relaxed">
                  {d.steps.map((s) => (
                    <div key={s.id}>
                      {s.kyoka && <b>{s.kyoka}　</b>}
                      {s.name}
                      {s.kind === "sheet" ? "（プリント）" : s.kind === "teach" ? "（ハルに教える）" : ""}
                    </div>
                  ))}
                </td>
                <td className="border border-[#15172B] px-1.5 py-1 text-center text-[18px] leading-none">{stamps[d.day] ? "●" : "○"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-2 text-[11px] leading-relaxed">{keepStatic(TOC_LIVE.plusRoom, "時間割を作った端末で", "時間割が残っている端末で")} app.bluespring.co.jp/learn/fuyu を開くと、授業・プリント・テストへ進めます（無料・登録なし）。</p>
      </div>
    </div>
  );
}

const addDay = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** あしたも もどって来るための道（2026-12-25）：カレンダーに入れる・ホーム画面に追加。登録も通知もないので、思い出すきっかけを自分の端末に置いてもらう */
function ComeBack({ kids, today, from, left, strong }: { kids: boolean; today: string; from: number; left: number; strong: boolean }) {
  const [t, setT] = useState<string>("1900");
  const k = (kid: string, std: string) => <Rich text={kids ? kid : std} />;
  const d = addDay(today, from);
  const n = Math.min(14, Math.max(1, left));
  const b = "inline-flex min-h-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13.5px] font-black text-[#15172B] no-underline";
  return (
    <section aria-labelledby="comeback-h" className={`mt-4 rounded-[16px] border-[1.5px] border-[#15172B] p-3.5 ${strong ? "bg-[#EEF1FD]" : "bg-white"}`}>
      <h2 id="comeback-h" className="m-0 text-[14.5px] font-black">{k("あしたも、ここへ もどって来《く》るために", "あしたも、ここへもどって来るために")}</h2>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1.5 text-[13px] font-bold">
          <span>{k("毎日《まいにち》", "毎日")}</span>
          <select value={t} onChange={(e) => setT(e.target.value)} className="min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-black">
            {CAL_TIMES.map((x) => (
              <option key={x.t} value={x.t}>{x.label}</option>
            ))}
          </select>
          <span>に</span>
        </label>
        <a href={icsHref(d, t, n)} onClick={() => trackEvent("toki_cal_add", { kind: "ics" })} className={`${b} !bg-[#FFE45C]`}>{k("カレンダーに 入《い》れる", "カレンダーに入れる")}</a>
        <a href={googleCalHref(d, t, n)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("toki_cal_add", { kind: "google" })} className={b}>Google カレンダー</a>
      </div>
      <details className="mt-2" onToggle={(e) => e.currentTarget.open && trackEvent("toki_home_how")}>
        <summary className="min-h-[36px] cursor-pointer text-[13.5px] font-black text-[#1533B8]">{k("ホーム画面《がめん》に この 時間割《じかんわり》を 置《お》く やり方《かた》", "ホーム画面にこの時間割を置くやり方")}</summary>
        <ul className="m-0 mt-1 grid list-disc gap-1 pl-5 text-[13px] leading-relaxed">
          <li>iPhone（Safari）：画面の下の「共有」（四角から矢印が出ているボタン）→「ホーム画面に追加」</li>
          <li>Android（Chrome）：右上の「︙」→「ホーム画面に追加」</li>
        </ul>
        <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">できたアイコンをおすと、この時間割が開きます。カレンダーの予定は、あなたのカレンダーに入るだけで、こちらには何も送られません。</p>
      </details>
    </section>
  );
}
