"use client";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";
import { EXAM_RESULTS_KEY, type ExamAttempt } from "@/lib/exam/results";
import { CoursePaid } from "./CoursePaid";
import { DayHead } from "./DayHead";
import { StLink, useJishu } from "./StLink";
import { JISHU } from "@/lib/station/brand";
import { courseDay, daysUntil, fromYmd, TODAY_KEY, weeksBetween, ymd, type TodayList, daysToZenki, firstWeek, laterWeeks, HISTORY, latestBySpec, strategy, subjectsFor, type CourseSubject, type CourseUniv, type Line, type UnitInfo } from "@/lib/station/course";
import { PLUS } from "@/lib/plus/config";
import { KYOTSU_EXAM_DAY, type CourseDef } from "@/lib/station/course-kinds";
import { TOC_LIVE } from "@/lib/toc/flags";

// 直前コースの画面（共通テスト・大学入試（国公立2次・私大）・公立高校入試・私立高校入試。どれも販売中。種類は lib/station/course-kinds.ts）。
// ① 志望校（2次）または受ける科目・試験日（共通テスト・高校入試） ② 診断 ③ 作戦表 ④ 最初の週の計画 ⑤ 2週目から（有料の伴走。components/station/CoursePaid.tsx）。
// えらんだもの・目標・チェックは、このブラウザにだけ残す。診断の結果は模試の記録（この端末）から読む。
// 2026-12-28：top＝新しい最初の画面（下の CourseTop。「あと何日・無料の1歩・有料の線」）。top でないときは、いままでの1行（今日から○日）のまま。
//   数える出来事：course_open（コースを開いた）・course_diag_start（診断の模試を開いた）・course_top_step（最初の画面のボタンを押した）

export interface CourseState {
  univ: string;
  line: Line;
  history: string;
  rate: number;
  checked: string[];
  /** コースを始めた日（YYYY-MM-DD） */
  start?: string;
  /** 共通テスト・高校入試：受ける科目（省略＝高校入試は5教科ぜんぶ・共通テストは未選択）と、試験日（YYYY-MM-DD） */
  picked?: string[];
  exam?: string;
  /** 大学入試：志望校の科目のうち、受けない科目（大学別模試の型の key） */
  off?: string[];
  /** 試作：有料（伴走）の画面を見る */
  paid?: boolean;
  /** 週ごとのふり返り */
  reviews?: Record<string, Review>;
}
export interface Review {
  better: string;
  worry: string;
  hours: number;
}
const INITIAL: CourseState = { univ: "", line: "文系", history: "日本史", rate: 0.6, checked: [] };

// ---- このブラウザの記録（コースの設定と、模試の結果）を読む ----
const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  const on = () => l();
  window.addEventListener("storage", on);
  window.addEventListener("focus", on);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", on);
    window.removeEventListener("focus", on);
  };
}
const raw = (k: string) => {
  try {
    return window.localStorage.getItem(k) ?? "";
  } catch {
    return "";
  }
};
function save(key: string, s: CourseState) {
  try {
    window.localStorage.setItem(key, JSON.stringify(s));
  } catch {
    /* 保存できなくても続ける */
  }
  for (const l of listeners) l();
}
function parse<T>(s: string, fallback: T): T {
  try {
    return s ? (JSON.parse(s) as T) : fallback;
  } catch {
    return fallback;
  }
}

const card = "rounded-[14px] border-[2px] border-[#15172B] bg-white p-4";
const step = (n: number, title: string, sub?: string) => (
  <div className="flex flex-wrap items-baseline gap-2">
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#15172B] text-[14px] font-black text-white">{n}</span>
    <h2 className="m-0 text-[18px] font-black">{title}</h2>
    {sub && <span className="text-[12px] font-bold text-[#5A5D73]">{sub}</span>}
  </div>
);

export function Course({ def, univs = [], pool = [], units, serverToday, top = false }: { def: CourseDef; univs?: CourseUniv[]; /** 共通テスト・高校入試：えらべる科目 */ pool?: CourseSubject[]; units: Record<string, UnitInfo>; serverToday: string; /** 新しい最初の画面を出す */ top?: boolean }) {
  const KEY = def.storeKey;
  // 新しい名前（アオハル自習室）で出すか。無料の自習室の呼び名（アオハルーム → 自由席）だけが変わる
  const jishu = useJishu();
  // 大学入試（国公立2次・私大）は、志望校 → 科目の順にえらぶ。変数の名前は、もとの「国公立2次コース」のまま
  const niji = def.kind === "daigaku";
  const sRaw = useSyncExternalStore(subscribe, () => raw(KEY), () => "");
  const rRaw = useSyncExternalStore(subscribe, () => raw(EXAM_RESULTS_KEY), () => "");
  const s = useMemo(() => ({ ...INITIAL, ...parse<Partial<CourseState>>(sRaw, {}) }), [sRaw]);
  const results = useMemo(() => parse<ExamAttempt[]>(rRaw, []).filter((a) => a && typeof a.spec === "string" && Array.isArray(a.parts)), [rRaw]);
  const set = (p: Partial<CourseState>) => save(KEY, { ...s, ...p });

  const u = univs.find((x) => x.univ === s.univ);
  const all = u ? subjectsFor(u, s.line) : [];
  const hasBoth = HISTORY.every((h) => all.some((x) => x.kamoku === h));
  // 共通テスト・高校入試は、えらんだ科目（高校入試は最初から5教科ぜんぶ）
  const picked = s.picked ?? (def.kind === "koko" ? pool.map((x) => x.key) : def.kind === "shikoko" ? pool.filter((x) => ["国語", "数学", "英語"].includes(x.kamoku)).map((x) => x.key) : []);
  // 大学入試：受けない科目（off）をのぞく。まだえらんでいなければ、日本史と世界史の両方があるときは片方（history）だけにしておく
  const off = s.off ?? (hasBoth ? all.filter((x) => HISTORY.includes(x.kamoku) && x.kamoku !== s.history).map((x) => x.key) : []);
  const subjects = niji ? all.filter((x) => !off.includes(x.key)) : pool.filter((x) => picked.includes(x.key));
  const ready = niji ? !!u && subjects.length > 0 : subjects.length > 0;
  const latest = latestBySpec(results, subjects.map((x) => x.key), def.specPrefix);
  const rows = strategy(subjects, latest, s.rate);
  const diagnosed = rows.filter((r) => r.attempt);
  const plan = firstWeek(rows, units, def.moshi);
  // 試験日（共通テストは 2027年1月16日が最初から入っている。高校入試は都道府県でちがうので自分で入れる）と、コース全体の週数
  // 大学入試は、試験日を入れなければこれまでどおり5週間
  const examDay = s.exam ?? (def.kind === "kyotsu" ? KYOTSU_EXAM_DAY : undefined);
  const weeks = weeksBetween(s.start, examDay);
  // 今日の日付（YYYY-MM-DD）。サーバーが描くときは日本時間の今日（serverToday）を使い、ブラウザで動き出したらその端末の今日に置きかえる。
  // 以前はサーバー側を空にしていたので、配られる HTML では「今日から — 日」になり、ブラウザで動き出すまで日数が出なかった。
  const today = useSyncExternalStore(subscribe, () => ymd(new Date()), () => serverToday);
  const zenki = daysToZenki(fromYmd(today));
  const cur = courseDay(s.start, fromYmd(today), weeks);
  const plans = laterWeeks(rows, units, { weeks, moshi: def.moshi, mark: def.mark });
  const left = examDay ? daysUntil(examDay, fromYmd(today)) : null;
  const todayTasks = cur ? (cur.week === 1 ? plan : plans.find((p) => p.week === cur.week)?.days ?? []).find((d) => d.no === cur.day)?.tasks ?? [] : [];
  const todayText = todayTasks.map((x) => x.text).join("\n");
  const todayIds = todayTasks.map((x) => x.id).join("\n");

  // アオハルームの「今日のやること」の候補として、このブラウザに置く
  useEffect(() => {
    if (!cur || !ready) return;
    const v: TodayList = { date: ymd(new Date()), univ: u?.univ ?? def.short, week: cur.week, day: cur.day, items: todayText ? todayText.split("\n") : [], ids: todayIds ? todayIds.split("\n") : [], key: KEY, href: def.href };
    try {
      window.localStorage.setItem(TODAY_KEY, JSON.stringify(v));
    } catch {
      /* 保存できなくても続ける */
    }
  }, [cur?.week, cur?.day, u?.univ, ready, todayText, todayIds]); // eslint-disable-line react-hooks/exhaustive-deps

  // コースを開いた数（いままでの形と新しい形をくらべられるように、どちらでも送る）
  useEffect(() => {
    trackEvent("course_open", { kind: def.kind, form: top ? "v2" : "v1" });
  }, [def.kind, top]);

  const toggleSubject = (k: string) => set({ picked: picked.includes(k) ? picked.filter((x) => x !== k) : [...picked, k] });
  const cats = [...new Set(pool.map((x) => x.category ?? ""))];

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {top ? (
        <CourseTop
          def={def}
          examDay={examDay}
          left={left}
          zenkiDays={niji && left === null ? zenki.days : null}
          setExam={(v) => set({ exam: v })}
          next={!ready ? "erabu" : diagnosed.length === 0 ? "shindan" : cur ? "keikaku" : "sakusen"}
          cur={cur}
        />
      ) : niji && left === null ? (
        <p className="m-0 rounded-[12px] bg-[#E6EAFB] px-4 py-2 text-[13.5px] font-bold">
          国公立の前期日程は例年2月25日から。今日から<b className="text-[18px]"> {zenki.days} </b>日です。私立大学は大学・方式ごとに日程がちがいます（募集要項で確かめて、下の①で試験日を入れてください）。
        </p>
      ) : (
        <p className="m-0 rounded-[12px] bg-[#E6EAFB] px-4 py-2 text-[13.5px] font-bold">
          {left === null ? (
            "下の①で試験日を入れると、今日から何日かと、試験日までの週数に合わせた計画が出ます。"
          ) : left >= 0 ? (
            <>
              {def.exam}（{fromYmd(examDay!).getMonth() + 1}月{fromYmd(examDay!).getDate()}日）まで、今日から<b className="text-[18px]"> {left} </b>日です。
            </>
          ) : (
            `${def.exam}の試験日（${fromYmd(examDay!).getMonth() + 1}月${fromYmd(examDay!).getDate()}日）は過ぎています。①で試験日を直せます。`
          )}
        </p>
      )}

      {/* ① 受ける科目と試験日（共通テスト・高校入試） */}
      {!niji && (
        <section id="c-erabu" aria-label="受ける科目と試験日" className={`${card} scroll-mt-4`}>
          {step(1, def.kind === "kyotsu" ? "受ける科目と、試験日" : "試験日と、受ける教科", `${subjects.length}科目 えらんだ`)}
          <label className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-bold">
            試験日
            <input type="date" value={examDay ?? ""} onChange={(e) => set({ exam: e.target.value || undefined })} className="rounded-[8px] border-[1.5px] border-[#15172B] bg-white px-2 py-1 text-[13px]" />
            <span className="text-[12px] font-bold text-[#5A5D73]">
              {def.kind === "koko" ? "都道府県でちがいます。学校の先生か、教育委員会の発表で確かめて入れてください。" : def.kind === "shikoko" ? "学校ごとにちがいます。募集要項で確かめて入れてください。" : "令和9年度は2027年1月16日・17日（受験案内で確かめてください）。"}
            </span>
          </label>
          {cats.map((c) => (
            <div key={c} className="mt-3">
              {c && <p className="m-0 text-[12px] font-black text-[#1533B8]">{c}</p>}
              <ul className="m-0 mt-1 flex list-none flex-wrap gap-1.5 p-0">
                {pool
                  .filter((x) => (x.category ?? "") === c)
                  .map((x) => {
                    const on = picked.includes(x.key);
                    return (
                      <li key={x.key}>
                        <button type="button" aria-pressed={on} onClick={() => toggleSubject(x.key)} className={`rounded-[10px] border-[1.5px] border-[#15172B] px-3 py-1.5 text-[13.5px] font-black ${on ? "bg-[#FFE45C]" : "bg-white"}`}>
                          {on ? "✓ " : ""}
                          {x.kamoku}
                          <span className="ml-1 text-[11px] font-bold text-[#5A5D73]">
                            {x.minutes}分・{x.total}点
                          </span>
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
          {subjects.length === 0 && <p className="m-0 mt-3 rounded-[10px] bg-[#FFF8D6] px-3 py-2 text-[13.5px] font-bold">受ける科目を1つ以上えらぶと、診断に進めます。</p>}
        </section>
      )}

      {/* ① 志望校と受ける科目（大学入試：国公立2次・私大） */}
      {niji && (
      <section id="c-erabu" aria-label="志望校をえらぶ" className={`${card} scroll-mt-4`}>
        {step(1, "志望校と、受ける科目", "選べるのは、大学別模試がある大学です。1回のお申し込みで、どの大学にも切りかえられます")}
        <div role="radiogroup" aria-label="系統" className="mt-3 flex gap-2">
          {(["文系", "理系"] as Line[]).map((l) => (
            <button key={l} type="button" role="radio" aria-checked={s.line === l} onClick={() => set({ line: l })} className={`rounded-[10px] border-[1.5px] border-[#15172B] px-4 py-1.5 text-[14px] font-black ${s.line === l ? "bg-[#1533B8] text-white" : "bg-white"}`}>
              {l}
            </button>
          ))}
        </div>
        {[...new Set(univs.map((x) => x.tier ?? ""))].map((tier) => (
          <div key={tier} className="mt-3">
            {tier && <p className="m-0 text-[12px] font-black text-[#1533B8]">{tier}</p>}
            <ul className="m-0 mt-1 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
              {univs
                .filter((x) => (x.tier ?? "") === tier)
                .map((x) => {
                  const n = subjectsFor(x, s.line).length;
                  return (
                    <li key={x.univ}>
                      <button
                        type="button"
                        aria-pressed={s.univ === x.univ}
                        disabled={n === 0}
                        onClick={() => set({ univ: x.univ, off: undefined })}
                        className={`w-full rounded-[10px] border-[1.5px] border-[#15172B] px-2 py-2 text-left text-[14px] font-black disabled:opacity-40 ${s.univ === x.univ ? "bg-[#FFE45C]" : "bg-white"}`}
                      >
                        {x.univ}
                        <span className="block text-[11px] font-bold text-[#5A5D73]">{n ? `${s.line}で${n}科目` : "この系統はまだ"}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
        {u && all.length > 0 && (
          <div className="mt-4">
            <p className="m-0 text-[13px] font-bold">
              {u.univ}で受ける科目<span className="ml-1.5 text-[12px] text-[#5A5D73]">受けない科目は押して外してください（学部・方式でちがいます。募集要項で確かめてください）</span>
            </p>
            <ul className="m-0 mt-1 flex list-none flex-wrap gap-1.5 p-0">
              {all.map((x) => {
                const on = !off.includes(x.key);
                return (
                  <li key={x.key}>
                    <button type="button" aria-pressed={on} onClick={() => set({ off: on ? [...off, x.key] : off.filter((k) => k !== x.key) })} className={`rounded-[10px] border-[1.5px] border-[#15172B] px-3 py-1.5 text-[13.5px] font-black ${on ? "bg-[#FFE45C]" : "bg-white"}`}>
                      {on ? "✓ " : ""}
                      {x.kamoku}
                      <span className="ml-1 text-[11px] font-bold text-[#5A5D73]">
                        {x.minutes}分・{x.total}点
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <label className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-bold">
              試験日
              <input type="date" value={s.exam ?? ""} onChange={(e) => set({ exam: e.target.value || undefined })} className="rounded-[8px] border-[1.5px] border-[#15172B] bg-white px-2 py-1 text-[13px]" />
              <span className="text-[12px] font-bold text-[#5A5D73]">入れると、試験日までの週数（2〜8週）に計画を合わせます。入れなければ5週間の計画になります。</span>
            </label>
            {subjects.length === 0 && <p className="m-0 mt-3 rounded-[10px] bg-[#FFF8D6] px-3 py-2 text-[13.5px] font-bold">受ける科目を1つ以上えらぶと、診断に進めます。</p>}
          </div>
        )}
      </section>
      )}

      {ready && (
        <>
          {/* ② 診断 */}
          <section id="c-shindan" aria-label="診断" className={`${card} scroll-mt-4`}>
            {step(2, `診断：${def.moshi}を1回ずつ`, `${diagnosed.length}/${subjects.length}科目 できた`)}
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              {niji
                ? `${u?.univ}型の出題形式に寄せたオリジナル問題で、いまの点を測ります（大学の公式の問題・形式ではありません）。`
                : def.kind === "kyotsu"
                  ? "マーク式の共通テスト型のオリジナル問題で、いまの点を測ります（公式の問題・形式ではありません）。"
                  : def.kind === "shikoko"
                    ? "私立入試型（中学の全範囲・50分・標準〜発展を多めにしたオリジナル問題）で、いまの点を測ります（特定の学校の入試を再現するものではありません）。"
                    : "一般的な公立高校入試の傾向に寄せたオリジナル問題で、いまの点を測ります（都道府県ごとの実際の形式・難しさとはちがいます）。"}
              本番の時間で解いて、終わったらこのページに戻ってください（結果は自動で読みこみます）。模試は無料で、何回でも解けます。
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
              {rows.map((r) => (
                <li key={r.subject.key} className="flex items-center gap-2 rounded-[10px] bg-[#F7F6F1] px-3 py-2">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-black">{r.subject.kamoku}</span>
                    <span className="block text-[12px] text-[#5A5D73]">
                      {r.subject.minutes}分・{r.total}点{r.attempt ? `・診断 ${new Date(r.attempt.at).getMonth() + 1}/${new Date(r.attempt.at).getDate()}` : ""}
                    </span>
                  </span>
                  {r.attempt ? (
                    <span className="text-[16px] font-black tabular-nums">
                      {r.score}
                      <span className="text-[12px] text-[#5A5D73]">/{r.total}</span>
                    </span>
                  ) : null}
                  <Link
                    href={r.subject.play}
                    target="_blank"
                    onClick={() => trackEvent("course_diag_start", { kind: def.kind, again: !!r.attempt, form: top ? "v2" : "v1" })}
                    className="rounded-[9px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1 text-[12.5px] font-black text-[#15172B] no-underline"
                  >
                    {r.attempt ? "もう一度" : "診断する ↗"}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ③ 作戦表 */}
          <section id="c-sakusen" aria-label="作戦表" className={`${card} scroll-mt-4`}>
            {step(3, "作戦表：目標まであと何点")}
            <label className="mt-2 flex flex-wrap items-center gap-2 text-[13px] font-bold">
              目標の得点率
              <input type="range" min={0.4} max={0.9} step={0.05} value={s.rate} onChange={(e) => set({ rate: Number(e.target.value) })} className="w-[160px]" />
              <span className="text-[16px] font-black tabular-nums">{Math.round(s.rate * 100)}%</span>
            </label>
            <p className="m-0 mt-1 text-[12px] leading-relaxed text-[#5A5D73]">
              {niji
                ? "既定の60%は仮の目安です。大学が公表している合格最低点や配点を見て、自分で決めてください。点は大学別模試の満点で見た目安で、実際の試験の配点とは同じではありません。"
                : def.kind === "kyotsu"
                  ? "既定の60%は仮の目安です。志望校が公表している共通テストの得点率の目安を見て、自分で決めてください。点は共通テスト模試（オリジナル問題）での目安で、本番の点数を予想するものではありません。"
                  : `既定の60%は仮の目安です。志望校の目安は、学校の先生に確かめて自分で決めてください。点は${def.moshi}（オリジナル問題）での目安で、本番の点数を予想するものではありません。`}
            </p>
            {diagnosed.length === 0 ? (
              <p className="m-0 mt-3 rounded-[10px] bg-[#FFF8D6] px-3 py-2 text-[13.5px] font-bold">②の診断を1科目でも終えると、ここに作戦表が出ます。</p>
            ) : (
              <>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-[13.5px]">
                    <thead>
                      <tr className="border-b-[1.5px] border-[#15172B] text-left text-[12px] text-[#5A5D73]">
                        <th className="py-1.5 pr-2">科目</th>
                        <th className="py-1.5 pr-2 text-right">いま</th>
                        <th className="py-1.5 pr-2 text-right">目標</th>
                        <th className="py-1.5 pr-2 text-right">あと</th>
                        <th className="py-1.5">失点の大きい大問</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.subject.key} className="border-b border-[#E3E1D8] align-top">
                          <td className="py-2 pr-2 font-black">{r.subject.kamoku}</td>
                          <td className="py-2 pr-2 text-right tabular-nums">{r.attempt ? `${r.score}/${r.total}` : "—"}</td>
                          <td className="py-2 pr-2 text-right tabular-nums">{r.target}</td>
                          <td className={`whitespace-nowrap py-2 pr-2 text-right font-black tabular-nums ${r.gap > 0 ? "text-[#B42318]" : "text-[#11643A]"}`}>{r.attempt ? (r.gap > 0 ? `${r.gap}点` : "届いた") : "未診断"}</td>
                          <td className="py-2 text-[12.5px]">{r.parts.map((p) => `${p.title}（${p.score}/${p.total}）`).join("、") || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="font-black">
                        <td className="py-2 pr-2">合計（診断した科目）</td>
                        <td className="py-2 pr-2 text-right tabular-nums">
                          {diagnosed.reduce((a, r) => a + r.score, 0)}/{diagnosed.reduce((a, r) => a + r.total, 0)}
                        </td>
                        <td className="py-2 pr-2 text-right tabular-nums">{diagnosed.reduce((a, r) => a + r.target, 0)}</td>
                        <td className="whitespace-nowrap py-2 pr-2 text-right tabular-nums text-[#B42318]">{diagnosed.reduce((a, r) => a + r.gap, 0)}点</td>
                        <td />
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <h3 className="m-0 mt-3 text-[14px] font-black">点を取りもどしやすい単元（診断で得点率70%未満）</h3>
                <ul className="m-0 mt-1 flex list-none flex-wrap gap-1.5 p-0">
                  {diagnosed.flatMap((r) =>
                    r.units.map((x) => (
                      <li key={r.subject.key + x.unit} className="rounded-full bg-[#FDECEA] px-2.5 py-1 text-[12.5px] font-bold">
                        {r.subject.kamoku}・{units[x.unit]?.name ?? x.unit} {x.pct}%
                      </li>
                    )),
                  )}
                  {diagnosed.every((r) => !r.units.length) && <li className="text-[12.5px] text-[#5A5D73]">目立って低い単元はありません。大問ごとの見直しから始めます。</li>}
                </ul>
              </>
            )}
          </section>

          {/* ④ 最初の週 */}
          <section id="c-keikaku" aria-label="最初の週の計画" className={`${card} scroll-mt-4`}>
            {step(4, "最初の週の計画", "ここまで無料")}
            {plan.length > 0 && <StartDay s={s} set={set} cur={cur} today={today} niji={niji} weeks={weeks} examDay={examDay} />}
            {plan.length === 0 ? (
              <p className="m-0 mt-2 text-[13.5px] text-[#5A5D73]">診断の結果から、7日分のやることを並べます。</p>
            ) : (
              <ol className="m-0 mt-3 grid list-none gap-2 p-0">
                {plan.map((d) => (
                  <li key={d.no} className={`rounded-[12px] border-[1.5px] p-3 ${cur?.week === 1 && cur.day === d.no ? "border-[#1533B8] bg-[#F3F5FF]" : "border-[#C9C7BD]"}`}>
                    <DayHead no={d.no} isToday={cur?.week === 1 && cur.day === d.no} />
                    <ul className="m-0 mt-1 grid list-none gap-1.5 p-0">
                      {d.tasks.map((t) => {
                        const on = s.checked.includes(t.id);
                        return (
                          <li key={t.id} className="flex flex-wrap items-start gap-x-2 gap-y-1 sm:flex-nowrap">
                            <input
                              type="checkbox"
                              aria-label={`${d.no}日目：${t.text}`}
                              checked={on}
                              onChange={() => set({ checked: on ? s.checked.filter((x) => x !== t.id) : [...s.checked, t.id] })}
                              className="mt-1 h-4 w-4 shrink-0"
                            />
                            <span className={`min-w-0 flex-1 text-[13.5px] leading-relaxed ${on ? "text-[#8A8C9C] line-through" : ""}`}>{t.text}</span>
                            <span className="flex w-full shrink-0 flex-wrap gap-1 pl-6 sm:w-auto sm:pl-0">
                              {t.links.map((l) => (
                                <Link key={l.href} href={l.href} target="_blank" className="rounded-[8px] border border-[#15172B] bg-white px-2 py-0.5 text-[11.5px] font-black text-[#15172B] no-underline">
                                  {l.label}
                                </Link>
                              ))}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ol>
            )}
            {plan.length > 0 && (
              <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
                1日の目安は2〜3時間。
                <StLink href="/station/room" className="font-bold text-[#1533B8]">
                  {jishu ? JISHU.free : "アオハルーム"}
                </StLink>
                で25分ずつ区切ると、学びポイントにもなります。
              </p>
            )}
          </section>

          {/* ⑤ 2週目から：有料の伴走（試作は切りかえボタン） */}
          <CoursePaid def={def} weeks={weeks} s={s} set={set} rows={rows} units={units} results={results} subjects={subjects} cur={cur} week1Total={plan.reduce((a, d) => a + d.tasks.length, 0)} />
        </>
      )}
    </div>
  );
}

const yen = (n: number) => n.toLocaleString("ja-JP");
const TOP_NEXT: Record<"erabu" | "shindan" | "sakusen" | "keikaku", string> = { erabu: "#c-erabu", shindan: "#c-shindan", sakusen: "#c-sakusen", keikaku: "#c-keikaku" };

/**
 * 新しい最初の画面（2026-12-28 じゅんさん OK の提案）：あと何日 → 無料の1歩（ボタン1つ）→ 有料の線。
 * 公立・私立高校入試（中学生向け。お申し込みは保護者の方あてのリンクだけ）には、値段を出さない。値段は、保護者の方のページ（/parents#course）と、下の⑤に書いてある。
 */
function CourseTop({
  def,
  examDay,
  left,
  zenkiDays,
  setExam,
  next,
  cur,
}: {
  def: CourseDef;
  examDay?: string;
  /** 試験日まで今日から何日か（入れていなければ null） */
  left: number | null;
  /** 大学入試で試験日を入れていないとき：国公立の前期日程（例年2月25日）までの日数 */
  zenkiDays: number | null;
  setExam: (v: string | undefined) => void;
  /** いまの進み具合で、つぎに行く場所 */
  next: "erabu" | "shindan" | "sakusen" | "keikaku";
  cur: { week: number; day: number } | null;
}) {
  const sale = def.sale;
  const junior = !!sale?.parentOnly;
  const md = examDay ? `${fromYmd(examDay).getMonth() + 1}月${fromYmd(examDay).getDate()}日` : "";
  const days = left !== null ? left : zenkiDays;
  const label =
    left !== null
      ? left >= 0
        ? `${def.exam}（${md}）まで`
        : `${def.exam}の試験日（${md}）は過ぎています`
      : zenkiDays !== null
        ? "国公立の前期日程（例年2月25日から）まで"
        : `${def.exam}まで`;
  const stepLabel =
    next === "erabu"
      ? def.kind === "daigaku"
        ? "志望校をえらぶ"
        : "受ける科目をえらぶ"
      : next === "shindan"
        ? `${def.moshi}で、診断する`
        : next === "keikaku" && cur
          ? `きょうのやることを見る（${cur.week}週目の${cur.day}日目）`
          : "作戦表と、最初の1週間の計画を見る";
  const tag = "flex-none rounded-full px-2 py-0.5 text-[11.5px] font-black";
  return (
    <section aria-label="このコースの入口" className="overflow-hidden rounded-[18px] border-[2px] border-[#15172B] bg-white shadow-[4px_4px_0_#1533B8]">
      <div className="bg-[#15172B] px-4 py-3 text-white">
        <p className="m-0 text-[13px] font-black text-[#FFE45C]">{label}</p>
        {days !== null && days >= 0 ? (
          <p className="m-0 mt-0.5 text-[16px] font-black">
            あと <b className="mx-0.5 text-[44px] leading-none text-[#FFE45C] tabular-nums">{days}</b> 日
          </p>
        ) : left !== null ? (
          <p className="m-0 mt-1 text-[13.5px] font-bold">
            <a href="#c-erabu" className="text-white underline underline-offset-2">
              下の①で、試験日を直せます
            </a>
          </p>
        ) : (
          <label className="mt-1.5 flex flex-wrap items-center gap-2 text-[14.5px] font-black">
            入試の日
            <input type="date" value={examDay ?? ""} onChange={(e) => setExam(e.target.value || undefined)} className="min-h-[40px] rounded-[10px] border-[1.5px] border-white bg-white px-2 text-[15px] font-bold text-[#15172B]" />
            <span className="basis-full text-[12px] font-bold text-white/85">
              入れると、あと何日かが出ます。{def.kind === "koko" ? "日は都道府県でちがいます。学校の先生か、教育委員会の発表で確かめてください。" : "日は学校ごとにちがいます。募集要項で確かめてください。"}
            </span>
          </label>
        )}
        {zenkiDays !== null && left === null && <p className="m-0 mt-1 text-[12px] font-bold leading-relaxed text-white/85">私立大学は、大学・方式ごとに日程がちがいます。下の①で試験日を入れると、その日までの日数になります。</p>}
      </div>
      <div className="grid gap-3 p-4">
        <div className="grid grid-cols-[auto_1fr] items-start gap-x-2 text-[14px] leading-relaxed">
          <span className={`${tag} bg-[#E7F6EC] text-[#11643A]`}>無料</span>
          <span className="font-bold">{def.moshi}で診断 → 作戦表（目標まであと何点・どの単元か）→ 最初の1週間の計画</span>
        </div>
        <a
          href={TOP_NEXT[next]}
          onClick={() => trackEvent("course_top_step", { kind: def.kind, to: next })}
          className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-center text-[15.5px] font-black text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]"
        >
          {stepLabel} <span aria-hidden="true">↓</span>
        </a>
        {/* アオハル プラスルームの公開のあと：直前コースは、プラスルームにまとめた（値段と「有料」の言葉は出さない） */}
        {sale && TOC_LIVE.plusRoom && (
          <div className="grid grid-cols-[auto_1fr] items-start gap-x-2 border-t border-dashed border-[#1533B8] pt-3 text-[13px] leading-relaxed">
            <span className={`${tag} bg-[#1533B8] text-white`}>{PLUS.name}</span>
            <span>
              <b>2週目からの伴走</b>（毎週の計画の作り直し・週のふり返り）
              <span className="mt-0.5 block text-[12.5px] text-[#3A3D55]">
                {PLUS.name}のとびらが開いていると、使えます。模試・授業・さかのぼりは、これまでどおり使えます。
                <Link href={PLUS.path} onClick={() => trackEvent("course_top_step", { kind: def.kind, to: "plus" })} className="ml-1 font-black text-[#1533B8] underline underline-offset-2">
                  {PLUS.name} →
                </Link>
              </span>
            </span>
          </div>
        )}
        {sale && !TOC_LIVE.plusRoom && (
          <div className="grid grid-cols-[auto_1fr] items-start gap-x-2 border-t border-dashed border-[#1533B8] pt-3 text-[13px] leading-relaxed">
            <span className={`${tag} bg-[#1533B8] text-white`}>有料</span>
            <span>
              <b>2週目からの伴走</b>（毎週の計画の作り直し・週のふり返り）
              {junior ? (
                <span className="mt-0.5 block text-[12.5px] text-[#3A3D55]">
                  お申し込みは、保護者の方あてのリンクからです。くわしくは、おうちの人のページに書いています。
                  <Link href="/parents#course" onClick={() => trackEvent("course_top_step", { kind: def.kind, to: "parents" })} className="ml-1 font-black text-[#1533B8] underline underline-offset-2">
                    保護者の方へ →
                  </Link>
                </span>
              ) : (
                <span className="mt-0.5 block text-[12.5px] text-[#3A3D55]">
                  {yen(sale.priceJpy)}円・1回払い・自動更新なし（{sale.endsLabel}まで使えます{def.kind === "daigaku" ? "。1回のお申し込みで、どの大学にも切りかえられます" : ""}）。申し込まなくても、模試・授業・さかのぼりは無料のまま使えます。
                </span>
              )}
            </span>
          </div>
        )}
        <p className="m-0 text-[11.5px] leading-relaxed text-[#5A5D73]">計画と模試の結果は、このブラウザに残ります。同じ端末・同じブラウザで続けてください。</p>
      </div>
    </section>
  );
}

/** コースを始める日と、いまは何週目か */
function StartDay({ s, set, cur, today, niji, weeks, examDay }: { s: CourseState; set: (p: Partial<CourseState>) => void; cur: { week: number; day: number } | null; today: string; niji: boolean; weeks: number; examDay?: string }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 rounded-[10px] bg-[#F7F6F1] px-3 py-2 text-[13px]">
      <label className="flex items-center gap-1.5 font-bold">
        コースを始める日
        <input type="date" value={s.start ?? ""} onChange={(e) => set({ start: e.target.value || undefined })} className="rounded-[8px] border-[1.5px] border-[#15172B] bg-white px-2 py-1 text-[13px]" />
      </label>
      {!s.start && today && (
        <button type="button" onClick={() => set({ start: today })} className="rounded-[8px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1 text-[12.5px] font-black">
          今日から始める
        </button>
      )}
      {cur ? (
        <span className="font-black text-[#1533B8]">
          いまは{cur.week}週目の{cur.day}日目
          {`（全${weeks}週）`}
          {cur.week > 1 ? "（2週目からの計画は、下の伴走にあります）" : ""}
        </span>
      ) : s.start ? (
        <span className="text-[#5A5D73]">始める日になると、その日のやることに印がつきます</span>
      ) : (
        <span className="text-[#5A5D73]">{niji ? "国公立2次は、共通テストのあと（1月中旬〜）に始めると前期日程にちょうど5週間です" : examDay ? "始める日を決めると、試験日までの週数（2〜8週）に合わせて計画を並べます" : "上の①で試験日も入れてください"}</span>
      )}
    </div>
  );
}
