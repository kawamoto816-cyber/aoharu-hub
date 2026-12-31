"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ATTENDANCE_KEY, GRADE_KEY } from "@/lib/gakko/store";
import type { DashData } from "@/lib/gakko/dashboard";
import { GAKKO_GRADES } from "@/lib/gakko/timetable";
import { EXAM_RESULTS_KEY } from "@/lib/exam/results";
import { NOTE_KEY } from "@/lib/learn/mistakes";
import { MOSHI_RESULTS_KEY } from "@/lib/moshi/results";
import { OSHIERU_SAVE_KEY } from "@/lib/oshieru/storage";
import { FOCUS_KEY, GOAL_KEY, parseFocus, parseGoal, serializeGoal, type GoalState } from "@/lib/plus/goal";
import { PASS, buildRoom, questDone, type RoomInput, type RoomModel, type RoomQuest, type RoomSubject } from "@/lib/plus/room";
import { TSUKKOMI_SAVE_KEY } from "@/lib/tsukkomi/storage";
import { LAST_STAGE } from "@/lib/zukan/schedule";
import { ZUKAN_KEY } from "@/lib/zukan/store";
import { Sakusen, Tools, Zukan } from "./PlusRoomMore";
import { RoomGuide } from "./RoomGuide";
import { RoomStartView, fromPlus, useWatchView } from "./RoomStart";
import { Empty, INK, LOCAL, Mark, card, chip, h2, pill, sub, useKey, useLocalText, useNow, writeKey } from "./room-ui";

// プラスルームの部屋（本物の記録で動くダッシュボード。2026-12-31。形は見本 components/myjuku/MyJuku.tsx、中身は lib/plus/room.ts）。
// 生徒が見る画面なので、値段・申し込み・ランキングは置かない。くらべる相手は、前の自分だけ。
// 6つの面：ステータス／クエスト／学習歴／図鑑／作戦室／道具。
// 記録は、ほかのページ（授業・単元模試・模試・つまずき図鑑 など）が端末に書いたものを読むだけ。ここで書くのは、目標・集中タイマー・称号とのばす力のえらび方。
// 自由に書く欄（作戦・やりたいこと・ふりかえり・志望校の名前）は、この端末の中だけに残す（サーバーに写さない）。

/** 読んだ授業の記録（lib/lecture/readLog.ts の置き場） */
const READ_KEY = "aoharu_lecture_read_v1";

const TABS = [
  { key: "ステータス", sub: "いまのちから" },
  { key: "クエスト", sub: "きょうやること" },
  { key: "学習歴", sub: "模試とテスト" },
  { key: "図鑑", sub: "あつめる" },
  { key: "作戦室", sub: "目標と計画" },
  { key: "道具", sub: "タイマーなど" },
] as const;
export type Tab = (typeof TABS)[number]["key"];

export interface RoomProps {
  m: RoomModel;
  goal: GoalState;
  saveGoal: (g: GoalState) => void;
  go: (t: Tab) => void;
  /** 単元の一覧（目標の範囲をえらぶときに使う） */
  data: DashData;
}

export function PlusRoom({ data, oshieru, nick, memberGrade }: { data: DashData; oshieru: string[]; nick: string | null; memberGrade: string | null }) {
  const now = useNow();
  const gradeRaw = useKey(GRADE_KEY);
  const attendance = useKey(ATTENDANCE_KEY);
  const read = useKey(READ_KEY);
  const moshi = useKey(MOSHI_RESULTS_KEY);
  const exam = useKey(EXAM_RESULTS_KEY);
  const tsukkomi = useKey(TSUKKOMI_SAVE_KEY);
  const zukan = useKey(ZUKAN_KEY);
  const mistakes = useKey(NOTE_KEY);
  const oshieruRaw = useKey(OSHIERU_SAVE_KEY);
  const goalRaw = useKey(GOAL_KEY);
  const focusRaw = useKey(FOCUS_KEY);

  const goal = useMemo(() => parseGoal(goalRaw), [goalRaw]);
  // 学年：この端末でえらんだもの → 自習室で決めた学年（高1・高2・高3 は「高校」）→ まだ（空）。
  // まだのときは、「きょう、ここから」で、はじめに学年をえらんでもらう（えらばないと、中1 のクエストが出てしまう。2026-12-31）
  const memberG = memberGrade?.startsWith("高") ? "高校" : (memberGrade ?? "");
  const grade = GAKKO_GRADES.includes(gradeRaw ?? "") ? (gradeRaw as string) : GAKKO_GRADES.includes(memberG) ? memberG : "";
  const input: RoomInput | null = useMemo(
    () => (now ? { data, oshieru, now, grade, raw: { attendance, read, moshi, exam, tsukkomi, zukan, mistakes, oshieru: oshieruRaw }, goal, focus: parseFocus(focusRaw) } : null),
    [data, oshieru, now, grade, attendance, read, moshi, exam, tsukkomi, zukan, mistakes, oshieruRaw, goal, focusRaw],
  );
  const m = useMemo(() => (input ? buildRoom(input) : null), [input]);
  const tq = useTodayQuests(m, input, grade !== "");
  const watch = useWatchView();

  const [tab, setTab] = useState<Tab>("ステータス");
  const top = useRef<HTMLDivElement>(null);
  // 下のほうから面を切りかえたときは、メニューの位置までもどす
  const go = (t: Tab) => {
    setTab(t);
    top.current?.scrollIntoView({ block: "start" });
  };
  const saveGoal = (g: GoalState) => writeKey(GOAL_KEY, serializeGoal(g));

  if (!m || !input) return <p className="m-0 py-16 text-center text-[14px] font-bold text-[#5A5D73]">記録を読みこんでいます…</p>;

  const idx = TABS.findIndex((t) => t.key === tab);
  const prev = TABS[idx - 1]?.key;
  const next = TABS[idx + 1]?.key;
  const navBtn = "min-h-[44px] cursor-pointer rounded-full border-2 border-[#15172B] px-4 text-[14px] font-black text-[#15172B] shadow-[3px_3px_0_#15172B]";
  const both = (m.goal.teikiLeft ?? -1) >= 0 && (m.goal.examLeft ?? -1) >= 0;
  const p: RoomProps = { m, goal, saveGoal, go, data };

  return (
    <div className="mx-auto max-w-[860px]">
      {/* ---- 自分のカード ----
          スマホでは、うすくする（2026-12-31：カードだけで最初の画面がうまり、「次にやること」が見えなかった）。
          1段め＝顔・名前・レベル／2段め＝目標（あと何日）と、今週の足あとを、横に2つ。広い画面は、これまでの形。 */}
      <section aria-label="自分のカード" className="relative overflow-hidden rounded-[20px] border-2 border-[#15172B] bg-[#15172B] p-3 text-white shadow-[4px_4px_0_#FFE45C] sm:rounded-[24px] sm:p-6 sm:shadow-[6px_6px_0_#FFE45C]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(#FFE45C_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
        <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-4">
          <div className="relative flex-none">
            <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[15px] border-[3px] border-[#FFE45C] bg-[#1533B8] text-[25px] font-black sm:h-[84px] sm:w-[84px] sm:rounded-[22px] sm:text-[40px]">{(nick ?? "あ").slice(0, 1)}</span>
            <span className="absolute -bottom-2 -right-3 rotate-[-6deg] rounded-[9px] border-2 border-[#15172B] bg-[#FFE45C] px-1.5 py-0.5 text-[12px] font-black text-[#15172B] sm:rounded-[10px] sm:px-2 sm:text-[15px]">Lv.{m.level.lv}</span>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="m-0 text-[11px] font-bold text-[#FFE45C] sm:text-[12px]">{m.title ? `称号「${m.title.name}」` : "称号は、これから"}</p>
            <p className="m-0 mt-0.5 flex flex-wrap items-center gap-x-2 text-[20px] font-black leading-tight sm:text-[24px]">
              {nick ? `${nick}さん` : "あなたの部屋"}
              <label className="text-[12px] font-bold text-[#C9CCE0]">
                <span className="sr-only">学年</span>
                <select value={m.grade} onChange={(e) => writeKey(GRADE_KEY, e.target.value)} className="min-h-[32px] cursor-pointer rounded-[8px] border border-[#5A5D7F] bg-[#1F2240] px-1.5 text-[13px] font-bold text-white">
                  {GAKKO_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            </p>
            <div className="mt-1.5 sm:mt-2">
              <div className="flex flex-wrap items-center justify-between gap-x-2 text-[11px] font-bold text-[#C9CCE0] sm:text-[11.5px]">
                <span>
                  習得した単元 {m.done}／{m.total}
                </span>
                <span>次のレベルまで あと{m.level.next}単元</span>
              </div>
              <div className="mt-1 h-[11px] overflow-hidden rounded-full border-2 border-white bg-[#2A2D4A] sm:h-[14px]">
                <div className="h-full rounded-full bg-[#FFE45C]" style={{ width: `${Math.max(8, m.level.ratio * 100)}%` }} />
              </div>
            </div>
          </div>
          <div className="grid w-full grid-cols-2 items-stretch gap-2 sm:flex sm:w-auto sm:flex-none sm:flex-nowrap sm:gap-3">
            <div className="flex min-w-0 flex-col justify-center rounded-[14px] border-2 border-[#FFE45C] bg-[#1F2240] px-2 py-1.5 text-center sm:min-w-[150px] sm:flex-none sm:rounded-[16px] sm:px-3 sm:py-2">
              {m.goal.shown && m.goal.left !== null ? (
                <>
                  {both && (
                    <div role="group" aria-label="目標をえらぶ" className="flex justify-center gap-1">
                      {(
                        [
                          ["teiki", "定期テスト"],
                          ["exam", "入試"],
                        ] as const
                      ).map(([k, label]) => (
                        <button key={k} type="button" aria-pressed={m.goal.shown === k} onClick={() => saveGoal({ ...goal, picked: k })} className={`min-h-[28px] cursor-pointer rounded-full border px-2.5 text-[11px] font-black ${m.goal.shown === k ? "border-[#FFE45C] bg-[#FFE45C] text-[#15172B]" : "border-[#5A5D7F] bg-transparent text-[#C9CCE0]"}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="m-0 mt-0.5 truncate text-[11px] font-bold text-[#C9CCE0] sm:mt-1">{m.goal.name}まで</p>
                  <p className="m-0 text-[13px] font-black">
                    あと<span className="mx-1 text-[28px] leading-none text-[#FFE45C] sm:text-[38px]">{m.goal.left}</span>日
                  </p>
                </>
              ) : (
                <>
                  <p className="m-0 text-[10.5px] font-bold leading-snug text-[#C9CCE0] sm:text-[11px]">
                    <span className="sm:hidden">テストまで、あと何日？</span>
                    <span className="hidden sm:inline">テストや入試の日を決めると、「あと何日」が出ます</span>
                  </p>
                  <button type="button" onClick={() => go("作戦室")} aria-label="次のテストの目標を決める" className="mt-1 min-h-[34px] cursor-pointer rounded-full border-2 border-[#FFE45C] bg-[#FFE45C] px-2.5 text-[12.5px] font-black text-[#15172B] sm:mt-1.5 sm:min-h-[36px] sm:px-3">
                    <span className="sm:hidden">目標を決める →</span>
                    <span className="hidden sm:inline">次のテストの目標を決める →</span>
                  </button>
                </>
              )}
            </div>
            <div className="flex min-w-0 flex-col justify-center rounded-[14px] border-2 border-[#3A3D5F] bg-[#1F2240] px-2 py-1.5 sm:min-w-[204px] sm:flex-none sm:rounded-[16px] sm:px-3 sm:py-2">
              <p className="m-0 text-[10.5px] font-bold text-[#C9CCE0] sm:text-[11px]">今週の足あと</p>
              <div className="mt-1 flex gap-[3px] sm:mt-1.5 sm:gap-1">
                {["月", "火", "水", "木", "金", "土", "日"].map((d, i) => {
                  const on = m.week[i];
                  const future = i > m.todayDow;
                  return (
                    <span key={d} className={`flex h-[24px] min-w-0 flex-1 flex-col items-center justify-center rounded-[6px] text-[10px] font-black sm:h-[26px] sm:min-w-[22px] sm:rounded-[7px] ${on ? "bg-[#FFE45C] text-[#15172B]" : future ? "border border-dashed border-[#5A5D7F] text-[#8A8DA8]" : "bg-[#2A2D4A] text-[#8A8DA8]"}`}>
                      {d}
                    </span>
                  );
                })}
              </div>
              <p className="m-0 mt-1 hidden text-[10.5px] font-bold text-[#C9CCE0] sm:block">休んだ日があっても、記録は消えません</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- きょう、ここから（つぎのクエスト・自習室・授業への入口。components/plus/RoomStart.tsx） ---- */}
      <RoomStartView tq={tq} go={go} watch={watch} grades={grade === "" ? GAKKO_GRADES : null} onGrade={(g) => writeKey(GRADE_KEY, g)} />

      {/* ---- はじめての3ステップ・つかいかた（components/plus/RoomGuide.tsx） ---- */}
      <RoomGuide m={m} go={go} />

      {/* ---- メニュー（面の切りかえ） ---- */}
      <div ref={top} className="scroll-mt-2" />
      <div role="tablist" aria-label="部屋のメニュー" className="z-10 -mx-1 mt-3 grid grid-cols-3 gap-2 bg-[#F7F6F1]/95 px-1 py-2 sm:sticky sm:top-0 sm:grid-cols-6">
        {TABS.map((t, i) => {
          const on = tab === t.key;
          return (
            <button key={t.key} type="button" role="tab" id={`plusroom-tab-${i}`} aria-selected={on} aria-controls="plusroom-panel" onClick={() => setTab(t.key)} className={`min-h-[52px] cursor-pointer rounded-[14px] border-2 border-[#15172B] px-1 py-1.5 text-center ${on ? "bg-[#15172B] text-[#FFE45C] shadow-[3px_3px_0_#FFE45C]" : "bg-white text-[#15172B] shadow-[3px_3px_0_#15172B]"}`}>
              <span className="block text-[14.5px] font-black leading-tight">{t.key}</span>
              <span className={`mt-0.5 block text-[10.5px] font-bold leading-tight ${on ? "text-white" : "text-[#5A5D73]"}`}>{t.sub}</span>
            </button>
          );
        })}
      </div>

      <div id="plusroom-panel" role="tabpanel" aria-labelledby={`plusroom-tab-${idx}`} className="mt-3 grid gap-4">
        {tab === "ステータス" && <Status {...p} />}
        {tab === "クエスト" && <Quests {...p} tq={tq} />}
        {tab === "学習歴" && <Battles {...p} />}
        {tab === "図鑑" && <Zukan {...p} />}
        {tab === "作戦室" && <Sakusen {...p} />}
        {tab === "道具" && <Tools {...p} watch={watch} />}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        {prev ? (
          <button type="button" onClick={() => go(prev)} className={`${navBtn} bg-white`}>
            ← {prev}
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button type="button" onClick={() => go(next)} className={`${navBtn} bg-[#FFE45C]`}>
            {next} →
          </button>
        ) : (
          <span />
        )}
      </div>

      <p className="m-0 mt-6 text-[12px] leading-relaxed text-[#5A5D73]">
        この部屋には、ランキングはありません。くらべる相手は、前の自分だけです。夜10時から朝7時は、クエストを出しません。「習得」は、単元模試で{PASS}%以上をとった単元です。
      </p>
    </div>
  );
}

const subjectOf = (m: RoomModel, name: string | null): RoomSubject | null => m.subjects.find((s) => s.name === name) ?? null;

// =====================================================================
// ステータス
// =====================================================================
function Radar({ subjects }: { subjects: RoomSubject[] }) {
  const R = 88;
  const C = 110;
  const n = subjects.length;
  const pt = (i: number, r: number) => {
    const a = (-90 + (i * 360) / n) * (Math.PI / 180);
    return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
  };
  const ratio = (s: RoomSubject) => (s.total ? s.done / s.total : 0);
  const ring = (k: number) => subjects.map((_, i) => pt(i, R * k).join(",")).join(" ");
  // 習得が0でも形が見えるように、まん中に小さな丸をのこす。うすい形は、学習中もふくめた割合
  const shape = subjects.map((s, i) => pt(i, R * Math.max(0.04, ratio(s))).join(",")).join(" ");
  const wide = subjects.map((s, i) => pt(i, R * Math.max(0.04, s.total ? (s.done + s.doing) / s.total : 0)).join(",")).join(" ");
  return (
    <svg viewBox="0 0 220 220" role="img" aria-label={`教科ごとの習得の割合：${subjects.map((s) => `${s.name}${Math.round(ratio(s) * 100)}%`).join("、")}`} className="mx-auto block h-auto w-full max-w-[260px]">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={ring(k)} fill={k === 1 ? "#FFFBE6" : "none"} stroke="#C9C7BC" strokeWidth={k === 1 ? 2 : 1} />
      ))}
      {subjects.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="#C9C7BC" strokeWidth={1} />;
      })}
      <polygon points={wide} fill="#FFE45C" fillOpacity={0.3} stroke={INK} strokeWidth={1.2} strokeDasharray="4 3" strokeLinejoin="round" />
      <polygon points={shape} fill="#FFE45C" fillOpacity={0.85} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {subjects.map((s, i) => {
        const [x, y] = pt(i, R * Math.max(0.04, ratio(s)));
        const [lx, ly] = pt(i, R + 15);
        return (
          <g key={s.name}>
            <circle cx={x} cy={y} r={4.5} fill={s.color} stroke={INK} strokeWidth={1.5} />
            <circle cx={lx} cy={ly} r={11} fill={s.color} />
            <text x={lx} y={ly + 4} textAnchor="middle" fontSize={11} fontWeight={900} fill="#fff">
              {s.ch}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// 暗い地の上で読める、ちからの色
const POWER_COLOR = ["#FF6B57", "#6F8DFF", "#3CC486"];

function Status({ m, goal, saveGoal, go }: RoomProps) {
  const tone = (v: number) => (v < 0 ? "transparent" : v === 0 ? "#ECEAE0" : v < 30 ? "#CFE0FF" : v < 60 ? "#7FA2F5" : "#1533B8");
  const collect = [
    { name: "単元図鑑", have: m.done, all: m.total, unit: "単元", color: "#1533B8" },
    { name: "全国制覇マップ", have: m.prefs.length, all: 47, unit: "都道府県", color: "#E8412C" },
    { name: "つまずき図鑑", have: m.tsumazuki.cleared, all: m.tsumazuki.met, unit: "こ", color: "#7B2FBE" },
    { name: "称号", have: m.titles.filter((t) => t.got).length, all: m.titles.length, unit: "こ", color: "#B26A00" },
    { name: "66日の地図", have: Math.min(66, m.learnedDays), all: 66, unit: "日", color: "#11643A" },
  ];
  return (
    <>
      <section className={card}>
        <h2 className={h2}>教科のちから（{m.grade}）</h2>
        <p className={sub}>習得した単元の割合です。単元模試で{PASS}%以上をとると、1つ進みます。うすい色・点線は、学習中の単元もふくめた割合です。</p>
        <div className={`mt-3 grid items-center gap-4 ${m.subjects.length >= 3 ? "sm:grid-cols-[260px_1fr]" : ""}`}>
          {m.subjects.length >= 3 && <Radar subjects={m.subjects} />}
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {m.subjects.map((s) => (
              <li key={s.name} className="flex items-center gap-2.5">
                <Mark s={s} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between text-[13px] font-black">
                    <span>{s.name}</span>
                    <span>
                      {s.done}
                      <span className="text-[11px] font-bold text-[#5A5D73]">／{s.total}単元</span>
                    </span>
                  </div>
                  <div className="mt-1 flex h-[12px] overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
                    <div style={{ width: `${(s.done / Math.max(1, s.total)) * 100}%`, background: s.color }} />
                    <div style={{ width: `${(s.doing / Math.max(1, s.total)) * 100}%`, background: s.pale }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="ステータス" className="rounded-[20px] border-2 border-[#15172B] bg-[#15172B] p-1.5 shadow-[5px_5px_0_#FFE45C]">
        <div className="rounded-[15px] border-2 border-white p-4 text-white sm:p-5">
          <h2 className={h2}>ステータス</h2>
          <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#C9CCE0]">学び方の記録から出す、3つのちからです。今月のばしたい力を、1つえらべます。</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
            {m.powers.map((pw, i) => {
              const on = goal.power === pw.name;
              return (
                <li key={pw.name}>
                  <button type="button" aria-pressed={on} onClick={() => saveGoal({ ...goal, power: on ? null : pw.name })} className={`block h-full w-full cursor-pointer rounded-[12px] border-2 p-2.5 text-left text-white ${on ? "border-[#FFE45C] bg-[#262A4F]" : "border-[#3A3D5F] bg-[#1F2240]"}`}>
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[14px] font-black">{pw.name}</span>
                      <span className="text-[22px] font-black leading-none tabular-nums text-[#FFE45C]">{pw.value ?? "—"}</span>
                    </span>
                    <span className="mt-1.5 block h-[10px] overflow-hidden rounded-full bg-[#34385C]">
                      <span className="block h-full rounded-full" style={{ width: `${pw.value ?? 0}%`, background: POWER_COLOR[i] }} />
                    </span>
                    <span className="mt-1 block text-[11.5px] text-[#C9CCE0]">{pw.how}</span>
                    {on && <span className="mt-1.5 inline-block rounded-full bg-[#FFE45C] px-2 py-0.5 text-[10.5px] font-black text-[#15172B]">今月のばす</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className={h2}>あつめたもの</h2>
            <p className={sub}>学ぶほど、5つの図鑑がうまっていきます。</p>
          </div>
          <button type="button" onClick={() => go("図鑑")} className={`${pill} bg-[#FFE45C] shadow-[2px_2px_0_#15172B]`}>
            図鑑をひらく →
          </button>
        </div>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {collect.map((c) => (
            <li key={c.name} className="flex items-center gap-2.5">
              <span className="w-[104px] flex-none text-[13px] font-black">{c.name}</span>
              <span className="block h-[12px] min-w-0 flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
                <span className="block h-full" style={{ width: `${c.all ? (c.have / c.all) * 100 : 0}%`, background: c.color }} />
              </span>
              <span className="w-[92px] flex-none text-right text-[15px] font-black tabular-nums">
                {c.have}
                <span className="text-[11px] font-bold text-[#5A5D73]">
                  ／{c.all}
                  {c.unit}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className={h2}>学習の足あと（12週間）</h2>
        <p className={sub}>色がこいほど、たくさん学習した日です（読んだ授業・受けた模試・復習・集中タイマーの時間から）。</p>
        <div className="mt-3 grid grid-flow-col grid-rows-7 justify-start gap-[4px]" role="img" aria-label={`12週間の学習の表。これまでに学習した日は${m.learnedDays}日`}>
          {m.heat.map((v, i) => (
            <span key={i} className={`h-[16px] w-[16px] rounded-[4px] sm:h-[20px] sm:w-[20px] ${v < 0 ? "border border-dashed border-[#D4D2C6]" : ""}`} style={{ background: tone(v) }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["学習した日", `${m.learnedDays}`, "日"],
            m.focus.total >= 60 ? ["集中した時間", (m.focus.total / 60).toFixed(1).replace(/\.0$/, ""), "時間"] : ["集中した時間", `${m.focus.total}`, "分"],
            ["教えた単元", `${m.taught}`, "こ"],
          ].map(([a, b, c]) => (
            <div key={a} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-2 py-2">
              <p className="m-0 text-[11px] font-bold text-[#5A5D73]">{a}</p>
              <p className="m-0 text-[22px] font-black leading-tight">
                {b}
                <span className="ml-0.5 text-[11px] font-bold">{c}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

// =====================================================================
// クエスト
// =====================================================================
const QUEST_COLOR: Record<RoomQuest["kind"], string> = { omoidasu: "#FFE45C", atarashii: "#DCE4FF", mazeru: "#D5F0E0", oshieru: "#EBDDFB" };

interface Frozen {
  day: string;
  /** 止めたときの学年（学年を変えたら、その学年のクエストに作り直す） */
  grade?: string;
  list: RoomQuest[];
  done: string[];
}
function parseFrozen(raw: string | null): Frozen | null {
  try {
    const v = raw ? (JSON.parse(raw) as Partial<Frozen>) : null;
    if (v && typeof v.day === "string" && Array.isArray(v.list) && Array.isArray(v.done)) return { day: v.day, grade: typeof v.grade === "string" ? v.grade : "", list: v.list.filter((q) => q && typeof q.id === "string" && typeof q.href === "string" && q.href.startsWith("/learn/") && q.check), done: v.done.filter((x) => typeof x === "string") };
  } catch {
    // こわれていたら、作り直す
  }
  return null;
}

/** きょうのクエスト（その日にはじめて部屋を開いたときの中身で止めたもの）と、済んだ数 */
export interface TodayQuests {
  list: RoomQuest[];
  isDone: (q: RoomQuest) => boolean;
  doneN: number;
  /** ぜんぶクリア */
  all: boolean;
  /** 夜10時〜朝7時（クエストを出さない） */
  night: boolean;
  /** まだ済んでいない、最初のクエスト（無ければ null） */
  next: RoomQuest | null;
  /** 自分でチェックを付ける・外す */
  toggle: (id: string) => void;
}

const QKEY = LOCAL("quests.v1");

/**
 * きょうのクエストは、その日にはじめて開いたときの中身で止める（1つ終えるたびに、次のものにすりかわらないように）。端末の中だけの覚え書き。
 * クエストの面と「きょう、ここから」（components/plus/RoomStart.tsx）で、同じものを使うので、部屋で1回だけ読む。
 * 学年を変えたら、その学年のクエストに作り直す。学年をまだえらんでいない人（gradeChosen が false）のぶんは、止めない（えらんだあとに、その学年で止める）。
 */
function useTodayQuests(m: RoomModel | null, input: RoomInput | null, gradeChosen: boolean): TodayQuests {
  const raw = useKey(QKEY);
  const saved = useMemo(() => parseFrozen(raw), [raw]);
  const today = m?.today ?? "";
  const grade = m?.grade ?? "";
  const quests = m?.quests;
  const fresh = !saved || saved.day !== today || (saved.grade ?? "") !== grade;
  useEffect(() => {
    if (today && fresh && gradeChosen && quests?.length) writeKey(QKEY, JSON.stringify({ day: today, grade, list: quests, done: [] } satisfies Frozen));
  }, [fresh, gradeChosen, quests, today, grade]);
  const list = fresh ? (quests ?? []) : saved.list;
  const manual = useMemo(() => new Set(fresh ? [] : saved.done), [fresh, saved]);
  const toggle = (id: string) => {
    if (!today) return;
    const next = new Set(manual);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeKey(QKEY, JSON.stringify({ day: today, grade, list, done: [...next] } satisfies Frozen));
  };
  const hour = input ? new Date(input.now + 9 * 3_600_000).getUTCHours() : 12;
  const night = hour >= 22 || hour < 7;
  const isDone = (q: RoomQuest) => manual.has(q.id) || (!!input && questDone(q, input));
  const doneN = list.filter(isDone).length;
  const all = list.length > 0 && doneN >= list.length;
  return { list, isDone, doneN, all, night, next: list.find((q) => !isDone(q)) ?? null, toggle };
}

function Quests({ m, tq }: RoomProps & { tq: TodayQuests }) {
  const { list, isDone, doneN, all, night, toggle } = tq;
  const [moshi, setMoshi] = useLocalText("if");
  const [nara, setNara] = useLocalText("then");

  return (
    <>
      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className={h2}>きょうのクエスト</h2>
            <p className={sub}>{m.goal.name && m.goal.left !== null ? `${m.goal.name}まで${m.goal.left}日なので、復習は約${m.goal.gap}日あけて出しています。` : "次のテストの目標（テストや入試の日）を決めると、その日から逆算して出します。"}</p>
          </div>
          {!night && list.length > 0 && (
            <span className={`${chip} ${all ? "bg-[#D5F0E0]" : "bg-[#FFE45C]"}`}>
              {doneN}／{list.length} クリア
            </span>
          )}
        </div>
        {night ? (
          <Empty>夜10時から朝7時は、クエストを出しません。ゆっくり休んで、つづきは朝に。</Empty>
        ) : list.length === 0 ? (
          <Empty>きょうのクエストは、ありません。学年の単元をぜんぶ読み終えています。図鑑で、まだ習得していない単元をさがしてみましょう。</Empty>
        ) : (
          <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
            {list.map((q) => {
              const ok = isDone(q);
              const s = subjectOf(m, q.subject);
              return (
                <li key={q.id} className={`flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[16px] border-2 border-[#15172B] p-3 text-[#15172B] ${ok ? "bg-[#F1EFE6]" : "bg-white shadow-[3px_3px_0_#15172B]"}`}>
                  <button type="button" aria-pressed={ok} aria-label={`「${q.title}」を${ok ? "まだにもどす" : "クリアにする"}`} onClick={() => toggle(q.id)} className={`flex h-[40px] w-[40px] flex-none cursor-pointer items-center justify-center rounded-[11px] border-2 border-[#15172B] text-[18px] font-black ${ok ? "bg-[#15172B] text-[#FFE45C]" : "bg-white text-transparent"}`}>
                    ✓
                  </button>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className={chip} style={{ background: QUEST_COLOR[q.kind] }}>
                        {q.label}
                      </span>
                      <span className="text-[11.5px] font-bold text-[#5A5D73]">
                        {s ? `${s.name}・` : ""}約{q.minutes}分
                      </span>
                    </span>
                    <span className={`mt-1 block text-[15.5px] font-black leading-snug ${ok ? "text-[#8A8C9E] line-through" : ""}`}>{q.title}</span>
                    <span className="mt-0.5 block text-[12px] leading-relaxed text-[#5A5D73]">{q.note}</span>
                  </span>
                  {!ok && (
                    <Link href={fromPlus(q.href)} className={`${pill} w-full flex-none bg-[#FFE45C] shadow-[2px_2px_0_#15172B] sm:w-auto`}>
                      はじめる →
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {!night && all && <p className="m-0 mt-3 rounded-[12px] border-2 border-[#15172B] bg-[#D5F0E0] px-3 py-2 text-[13.5px] font-black">きょうのクエストは、ぜんぶクリア。つづきは、あした。</p>}
        <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#5A5D73]">
          授業を読む・単元模試を受ける・つまずき図鑑で復習すると、自動でクリアになります。つまずきのカードは、日をあけて{LAST_STAGE + 1}回、正しく思い出せると「のりこえた」に変わります。きょうの分が終わったら、それ以上は出しません。
        </p>
      </section>

      <section className={card}>
        <h2 className={h2}>今週の作戦（もし〜なら）</h2>
        <p className={sub}>「いつ・どこで・何をするか」を、先に決めておく方法です。動き出す助けになることが、多くの研究で報告されています。書いた文は、この端末の中だけに残ります。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <label className="block rounded-[14px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
            <span className="text-[12px] font-black">もし</span>
            <input value={moshi} onChange={(e) => setMoshi(e.target.value)} maxLength={30} placeholder="例：夕食が終わったら" className="mt-1 block w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[15px] font-bold" />
          </label>
          <label className="block rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3">
            <span className="text-[12px] font-black">なら</span>
            <input value={nara} onChange={(e) => setNara(e.target.value)} maxLength={30} placeholder="例：机で、思い出しクエストをする" className="mt-1 block w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[15px] font-bold" />
          </label>
        </div>
      </section>
    </>
  );
}

// =====================================================================
// 学習歴（模試・過去問チャレンジ・テストの記録。たたかいの言葉は使わない）
// =====================================================================
function Trend({ values, title }: { values: number[]; title: string }) {
  const W = 300;
  const H = 130;
  const lo = Math.max(0, Math.min(...values) - 15);
  const hi = Math.min(100, Math.max(...values) + 10);
  const xs = values.map((_, i) => 24 + (i * (W - 48)) / Math.max(1, values.length - 1));
  const y = (v: number) => H - 34 - ((v - lo) / Math.max(1, hi - lo)) * 78;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}の点のうつりかわり：${values.join("%、")}%`} className="block h-auto w-full max-w-[420px]">
      <polyline points={values.map((v, i) => `${xs[i]},${y(v)}`).join(" ")} fill="none" stroke="#1533B8" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      {values.map((v, i) => (
        <g key={i}>
          <circle cx={xs[i]} cy={y(v)} r={6} fill={i === values.length - 1 ? "#FFE45C" : "#fff"} stroke={INK} strokeWidth={2} />
          <text x={xs[i]} y={y(v) + 20} textAnchor="middle" fontSize={12} fontWeight={900} fill={INK}>
            {v}
          </text>
          <text x={xs[i]} y={H - 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#5A5D73">
            {i + 1}回め
          </text>
        </g>
      ))}
    </svg>
  );
}

function Battles({ m }: RoomProps) {
  const waiting = m.attempts.filter((b) => b.wait).slice(0, 2);
  const shown = m.attempts.slice(0, 40);
  return (
    <>
      <section className={card}>
        <h2 className={h2}>学習歴</h2>
        <p className={sub}>単元模試・模試・過去問チャレンジ・テストの記録です。くらべる相手は、前の自分の点だけです。</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {(
            [
              ["挑戦", m.counts.tries, "#DCE4FF"],
              ["自己ベスト", m.counts.best, "#FFE45C"],
              ["ぬりかえ", m.counts.nurikae, "#D5F0E0"],
            ] as const
          ).map(([a, b, bg]) => (
            <div key={a} className="rounded-[14px] border-2 border-[#15172B] px-2 py-2" style={{ background: bg }}>
              <p className="m-0 text-[11.5px] font-black">{a}</p>
              <p className="m-0 text-[28px] font-black leading-tight">
                {b}
                <span className="ml-0.5 text-[11px] font-bold">回</span>
              </p>
            </div>
          ))}
        </div>
        {waiting.map((b) => (
          <p key={`${b.at}-${b.name}`} className="m-0 mt-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3 py-2 text-[12.5px] font-bold leading-relaxed">
            もう一度まち：{b.name}（{b.pct}%）。もう一度挑戦して前の点をこえると、「ぬりかえ」に変わります。
            {b.href && (
              <Link href={b.href} className="ml-1 font-black text-[#1533B8]">
                もう一度挑戦する →
              </Link>
            )}
          </p>
        ))}
        {m.trend && m.trend.values.length >= 2 && (
          <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-3">
            <p className="m-0 text-[13px] font-black">
              {m.trend.title}：{m.trend.values[0]}%から{m.trend.values[m.trend.values.length - 1]}%へ
            </p>
            <Trend values={m.trend.values} title={m.trend.title} />
          </div>
        )}
      </section>

      <section className={card}>
        <h2 className={h2}>挑戦の書</h2>
        <p className={sub}>挑戦した順に、1行ずつ書きたされます。定期テストの点は、作戦室の「次のテストの目標」から入れられます。</p>
        {shown.length === 0 ? (
          <Empty>
            まだ、1行もありません。授業を読んだら、単元模試に挑戦してみましょう。
            <Link href="/learn/moshi" className="ml-1 font-black text-[#1533B8]">
              単元模試をさがす →
            </Link>
          </Empty>
        ) : (
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {shown.map((b) => (
              <li key={`${b.at}-${b.kind}-${b.name}`} className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-2.5">
                <Mark s={subjectOf(m, b.subject)} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[11.5px] font-bold text-[#5A5D73]">
                    {b.date}・{b.kind}
                  </p>
                  <p className="m-0 break-words text-[14px] font-black leading-snug">{b.name}</p>
                  <p className="m-0 mt-1 flex flex-wrap gap-1 empty:hidden">
                    {b.best && <span className={`${chip} bg-[#FFE45C]`}>自己ベスト</span>}
                    {b.nurikae !== null && <span className={`${chip} bg-[#D5F0E0]`}>ぬりかえ{b.nurikae === true ? "" : ` +${b.nurikae}`}</span>}
                    {b.wait && <span className={`${chip} bg-white`}>もう一度まち</span>}
                  </p>
                </div>
                <p className="m-0 flex-none text-right text-[24px] font-black leading-none">
                  {b.kind === "単元模試" ? b.pct : b.score}
                  <span className="ml-0.5 text-[11px] font-bold">{b.kind === "単元模試" ? "%" : `／${b.total}点`}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
