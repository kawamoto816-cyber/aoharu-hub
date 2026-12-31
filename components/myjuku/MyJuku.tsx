"use client";

import { useEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { PREF_TILES, REGION_COLOR, TILE_COLS, TILE_ROWS } from "@/lib/learn/japan-tiles";
import {
  BATTLES,
  GRADUATE_AT,
  HERO,
  MATH_TREND,
  POWERS,
  PREF_CLEARED,
  QUESTS,
  SUBJECTS,
  TEIKI,
  TITLES,
  TSUMAZUKI,
  TSUMAZUKI_COUNT,
  WEEK_REPORT,
  daysBetween,
  heat,
  levelOf,
  reviewGapDays,
  reviewPlan,
  suggestGoal,
  teikiFocus,
  teikiStage,
  totalDone,
  totalUnits,
  unitStates,
  type SubjectStat,
} from "@/lib/myjuku/demo";

// 「自分のページ」（呼び名：マイジュク）の見本。数字は lib/myjuku/demo.ts の架空のデータ。
// 生徒が見る画面なので、値段・申し込み・ランキングは置かない。書きこむ欄（作戦・やりたいこと・ふりかえり）は、この端末の中だけに残す。
// 6つの面：ステータス／クエスト／学習歴／図鑑／作戦室／道具。考え方は docs/myjuku.md。
// 言葉は、たたかいの重さを出さない（2026-12-31 じゅんさん：「戦歴」→「学習歴」、「たたかいの記録」→「挑戦の書」）。「冒険の書」は他社の登録商標なので使わない。

const INK = "#15172B";
const card = "rounded-[20px] border-2 border-[#15172B] bg-white p-4 shadow-[5px_5px_0_#15172B] sm:p-5";
const h2 = "m-0 text-[18px] font-black leading-snug";
const sub = "m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D73]";
const chip = "inline-flex items-center rounded-full border-[1.5px] border-[#15172B] px-2.5 py-0.5 text-[11.5px] font-black text-[#15172B]";

// ---- この端末の中だけに残す、書きこみ ----
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
const KEY = (k: string) => `aoharu.myjuku.demo.${k}`;
function readStored(k: string): string | null {
  try {
    return window.localStorage.getItem(KEY(k));
  } catch {
    return null;
  }
}
function writeStored(k: string, v: string) {
  try {
    window.localStorage.setItem(KEY(k), v);
  } catch {
    // 保存できない端末でも、画面はそのまま使える
  }
  listeners.forEach((f) => f());
}
function useStored(k: string, initial: string): [string, (v: string) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => readStored(k),
    () => null,
  );
  return [raw ?? initial, (v) => writeStored(k, v)];
}

const TABS = [
  { key: "ステータス", sub: "いまのちから" },
  { key: "クエスト", sub: "きょうやること" },
  { key: "学習歴", sub: "模試とテスト" },
  { key: "図鑑", sub: "あつめる" },
  { key: "作戦室", sub: "めあてと計画" },
  { key: "道具", sub: "タイマーなど" },
] as const;
type Tab = (typeof TABS)[number]["key"];

export function MyJuku() {
  const [tab, setTab] = useState<Tab>("ステータス");
  const top = useRef<HTMLDivElement>(null);
  // 下のほうから面を切りかえたときは、メニューの位置までもどす
  const go = (t: Tab) => {
    setTab(t);
    top.current?.scrollIntoView({ block: "start" });
  };
  const done = totalDone();
  const lv = levelOf(done);
  // めあては2つ（定期テスト・入試）。カードの「あと何日」は、近いほうを先に出す。テストの日は自分で変えられる
  const [teikiDay, setTeikiDay] = useStored("teiki.day", HERO.teikiDay);
  const teikiLeft = daysBetween(HERO.today, isYmd(teikiDay) ? teikiDay : HERO.teikiDay);
  const examLeft = daysBetween(HERO.today, HERO.examDay);
  const [picked, setPicked] = useStored("goal", "");
  const goal: "teiki" | "exam" = picked === "teiki" || picked === "exam" ? picked : teikiLeft >= 0 && teikiLeft <= examLeft ? "teiki" : "exam";
  const left = goal === "teiki" ? teikiLeft : examLeft;
  const goalName = goal === "teiki" ? HERO.teikiName : `${HERO.wish}の入試`;
  const idx = TABS.findIndex((t) => t.key === tab);
  const prev = TABS[idx - 1]?.key;
  const next = TABS[idx + 1]?.key;
  const navBtn = "min-h-[44px] cursor-pointer rounded-full border-2 border-[#15172B] px-4 text-[14px] font-black shadow-[3px_3px_0_#15172B]";

  return (
    <div className="mx-auto max-w-[860px]">
      <p className="m-0 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3 py-2 text-[12.5px] font-bold leading-relaxed">
        これは見本です。数字は、架空の中学3年生「ハル」のものです。書きこんだ内容は、この端末の中だけに残ります。
      </p>

      {/* ---- 冒険者カード ---- */}
      <section aria-label="自分のカード" className="relative mt-4 overflow-hidden rounded-[24px] border-2 border-[#15172B] bg-[#15172B] p-4 text-white shadow-[6px_6px_0_#FFE45C] sm:p-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(#FFE45C_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
        <div className="relative flex flex-wrap items-center gap-4">
          <div className="relative flex-none">
            <span className="flex h-[84px] w-[84px] items-center justify-center rounded-[22px] border-[3px] border-[#FFE45C] bg-[#1533B8] text-[40px] font-black">ハ</span>
            <span className="absolute -bottom-2 -right-3 rotate-[-6deg] rounded-[10px] border-2 border-[#15172B] bg-[#FFE45C] px-2 py-0.5 text-[15px] font-black text-[#15172B]">Lv.{lv.lv}</span>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="m-0 text-[12px] font-bold text-[#FFE45C]">称号「{HERO.title}」</p>
            <p className="m-0 mt-0.5 text-[26px] font-black leading-tight">
              {HERO.nickname}
              <span className="ml-2 text-[13px] font-bold text-[#C9CCE0]">{HERO.grade}</span>
            </p>
            <div className="mt-2">
              <div className="flex flex-wrap items-center justify-between gap-x-2 text-[11.5px] font-bold text-[#C9CCE0]">
                <span>
                  習得した単元 {done}／{totalUnits()}
                </span>
                <span>次のレベルまで あと{lv.next}単元</span>
              </div>
              <div className="mt-1 h-[14px] overflow-hidden rounded-full border-2 border-white bg-[#2A2D4A]">
                <div className="h-full rounded-full bg-[#FFE45C]" style={{ width: `${Math.max(8, lv.ratio * 100)}%` }} />
              </div>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-stretch gap-3 sm:w-auto sm:flex-none sm:flex-nowrap">
            <div className="min-w-[150px] flex-1 rounded-[16px] border-2 border-[#FFE45C] bg-[#1F2240] px-3 py-2 text-center sm:flex-none">
              <div role="group" aria-label="めあてをえらぶ" className="flex justify-center gap-1">
                {(
                  [
                    ["teiki", "定期テスト"],
                    ["exam", "入試"],
                  ] as const
                ).map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={goal === k} onClick={() => setPicked(k)} className={`min-h-[28px] cursor-pointer rounded-full border px-2.5 text-[11px] font-black ${goal === k ? "border-[#FFE45C] bg-[#FFE45C] text-[#15172B]" : "border-[#5A5D7F] bg-transparent text-[#C9CCE0]"}`}>
                    {label}
                  </button>
                ))}
              </div>
              <p className="m-0 mt-1 text-[11px] font-bold text-[#C9CCE0]">{goalName}まで</p>
              <p className="m-0 text-[13px] font-black">
                あと<span className="mx-1 text-[38px] leading-none text-[#FFE45C]">{Math.max(0, left)}</span>日
              </p>
            </div>
            <div className="min-w-[204px] flex-1 rounded-[16px] border-2 border-[#3A3D5F] bg-[#1F2240] px-3 py-2 sm:flex-none">
              <p className="m-0 text-[11px] font-bold text-[#C9CCE0]">今週の足あと</p>
              <div className="mt-1.5 flex gap-1">
                {["月", "火", "水", "木", "金", "土", "日"].map((d, i) => {
                  const on = HERO.week[i];
                  const future = i > HERO.todayDow;
                  return (
                    <span key={d} className={`flex h-[26px] min-w-[22px] flex-1 flex-col items-center justify-center rounded-[7px] text-[10px] font-black ${on ? "bg-[#FFE45C] text-[#15172B]" : future ? "border border-dashed border-[#5A5D7F] text-[#8A8DA8]" : "bg-[#2A2D4A] text-[#8A8DA8]"}`}>
                      {d}
                    </span>
                  );
                })}
              </div>
              <p className="m-0 mt-1 text-[10.5px] font-bold text-[#C9CCE0]">休んだ日があっても、記録は消えません</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- メニュー（面の切りかえ） ---- */}
      <div ref={top} className="scroll-mt-2" />
      <div role="tablist" aria-label="自分のページのメニュー" className="z-10 -mx-1 mt-3 grid grid-cols-3 gap-2 bg-[#F7F6F1]/95 px-1 py-2 sm:sticky sm:top-0 sm:grid-cols-6">
        {TABS.map((t, i) => {
          const on = tab === t.key;
          return (
            <button key={t.key} type="button" role="tab" id={`myjuku-tab-${i}`} aria-selected={on} aria-controls="myjuku-panel" onClick={() => setTab(t.key)} className={`min-h-[52px] cursor-pointer rounded-[14px] border-2 border-[#15172B] px-1 py-1.5 text-center ${on ? "bg-[#15172B] text-[#FFE45C] shadow-[3px_3px_0_#FFE45C]" : "bg-white text-[#15172B] shadow-[3px_3px_0_#15172B]"}`}>
              <span className="block text-[14.5px] font-black leading-tight">{t.key}</span>
              <span className={`mt-0.5 block text-[10.5px] font-bold leading-tight ${on ? "text-white" : "text-[#5A5D73]"}`}>{t.sub}</span>
            </button>
          );
        })}
      </div>

      <div id="myjuku-panel" role="tabpanel" aria-labelledby={`myjuku-tab-${idx}`} className="mt-3 grid gap-4">
        {tab === "ステータス" && <Status go={go} />}
        {tab === "クエスト" && <Quests left={left} goalName={goalName} />}
        {tab === "学習歴" && <Battles />}
        {tab === "図鑑" && <Zukan />}
        {tab === "作戦室" && <Sakusen left={left} goalName={goalName} teikiDay={isYmd(teikiDay) ? teikiDay : HERO.teikiDay} setTeikiDay={setTeikiDay} teikiLeft={teikiLeft} examLeft={examLeft} />}
        {tab === "道具" && <Tools />}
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
        このページには、ランキングはありません。くらべる相手は、きのうの自分だけです。夜10時から朝7時は、クエストやお知らせを出しません。聞くのはニックネームと学年だけで、本名や学校名は聞きません。
      </p>
    </div>
  );
}

const isYmd = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00+09:00`));

function Mark({ s, size = 34 }: { s: SubjectStat; size?: number }) {
  return (
    <span aria-hidden="true" className="flex flex-none items-center justify-center rounded-full font-black text-white" style={{ width: size, height: size, background: s.color, fontSize: size * 0.45 }}>
      {s.ch}
    </span>
  );
}

function Ring({ ratio, color }: { ratio: number; color: string }) {
  const r = 34;
  const L = 2 * Math.PI * r;
  const pct = Math.round(ratio * 100);
  return (
    <svg viewBox="0 0 84 84" width={84} height={84} role="img" aria-label={`${pct}%`} className="flex-none">
      <circle cx={42} cy={42} r={r} fill="#fff" stroke="#F1EFE6" strokeWidth={10} />
      <circle cx={42} cy={42} r={r} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - ratio)} transform="rotate(-90 42 42)" />
      <text x={42} y={48} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        {pct}%
      </text>
    </svg>
  );
}

// =====================================================================
// ステータス
// =====================================================================
function Radar() {
  const R = 88;
  const C = 110;
  const pt = (i: number, r: number) => {
    const a = (-90 + i * 72) * (Math.PI / 180);
    return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
  };
  const ring = (k: number) => SUBJECTS.map((_, i) => pt(i, R * k).join(",")).join(" ");
  const shape = SUBJECTS.map((s, i) => pt(i, R * (s.done / s.total)).join(",")).join(" ");
  return (
    <svg viewBox="0 0 220 220" role="img" aria-label={`5教科の習得の割合：${SUBJECTS.map((s) => `${s.name}${Math.round((s.done / s.total) * 100)}%`).join("、")}`} className="mx-auto block h-auto w-full max-w-[260px]">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={ring(k)} fill={k === 1 ? "#FFFBE6" : "none"} stroke="#C9C7BC" strokeWidth={k === 1 ? 2 : 1} />
      ))}
      {SUBJECTS.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="#C9C7BC" strokeWidth={1} />;
      })}
      <polygon points={shape} fill="#FFE45C" fillOpacity={0.75} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {SUBJECTS.map((s, i) => {
        const [x, y] = pt(i, R * (s.done / s.total));
        const [lx, ly] = pt(i, R + 15);
        return (
          <g key={s.key}>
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

// 暗い地の上で読める、5つのちからの色
const POWER_COLOR = ["#FF6B57", "#6F8DFF", "#3CC486", "#C08BF5", "#FFB23E"];

function StatusWindow() {
  const [focus, setFocus] = useStored("power", "ふりかえる力");
  return (
    <section aria-label="ステータス" className="rounded-[20px] border-2 border-[#15172B] bg-[#15172B] p-1.5 shadow-[5px_5px_0_#FFE45C]">
      <div className="rounded-[15px] border-2 border-white p-4 text-white sm:p-5">
        <h2 className={h2}>ステータス</h2>
        <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#C9CCE0]">点数ではなく、学び方の記録から出す、5つのちからです。今月のばしたい力を、1つえらべます。</p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {POWERS.map((p, i) => {
            const on = focus === p.name;
            return (
              <li key={p.name}>
                <button type="button" aria-pressed={on} onClick={() => setFocus(p.name)} className={`block w-full cursor-pointer rounded-[12px] border-2 p-2.5 text-left text-white ${on ? "border-[#FFE45C] bg-[#262A4F]" : "border-[#3A3D5F] bg-[#1F2240]"}`}>
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-black">
                      {p.name}
                      {on && <span className="ml-2 rounded-full bg-[#FFE45C] px-2 py-0.5 text-[10.5px] font-black text-[#15172B]">今月のばす</span>}
                    </span>
                    <span className="text-[22px] font-black leading-none tabular-nums text-[#FFE45C]">{p.value}</span>
                  </span>
                  <span className="mt-1.5 block h-[10px] overflow-hidden rounded-full bg-[#34385C]">
                    <span className="block h-full rounded-full" style={{ width: `${p.value}%`, background: POWER_COLOR[i] }} />
                  </span>
                  <span className="mt-1 block text-[11.5px] text-[#C9CCE0]">{p.how}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Collect({ go }: { go: (t: Tab) => void }) {
  const items = [
    { name: "単元図鑑", have: totalDone(), all: totalUnits(), unit: "単元", color: "#1533B8" },
    { name: "全国制覇マップ", have: PREF_CLEARED.length, all: 47, unit: "都道府県", color: "#E8412C" },
    { name: "つまずき図鑑", have: TSUMAZUKI_COUNT.cleared, all: TSUMAZUKI_COUNT.met, unit: "こ", color: "#7B2FBE" },
    { name: "称号", have: TITLES.filter((t) => t.got).length, all: TITLES.length, unit: "こ", color: "#B26A00" },
    { name: "66日の地図", have: HERO.habitDays, all: 66, unit: "日", color: "#11643A" },
  ];
  return (
    <section className={card}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={h2}>あつめたもの</h2>
          <p className={sub}>学ぶほど、5つの図鑑がうまっていきます。</p>
        </div>
        <button type="button" onClick={() => go("図鑑")} className="min-h-[40px] cursor-pointer rounded-full border-2 border-[#15172B] bg-[#FFE45C] px-4 text-[13px] font-black shadow-[2px_2px_0_#15172B]">
          図鑑をひらく →
        </button>
      </div>
      <ul className="m-0 mt-3 grid list-none gap-2 p-0">
        {items.map((c) => (
          <li key={c.name} className="flex items-center gap-2.5">
            <span className="w-[104px] flex-none text-[13px] font-black">{c.name}</span>
            <span className="block h-[12px] min-w-0 flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
              <span className="block h-full" style={{ width: `${(c.have / c.all) * 100}%`, background: c.color }} />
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
  );
}

function Status({ go }: { go: (t: Tab) => void }) {
  const cells = useMemo(() => heat(), []);
  const tone = (m: number) => (m === 0 ? "#ECEAE0" : m < 30 ? "#CFE0FF" : m < 60 ? "#7FA2F5" : "#1533B8");
  return (
    <>
      <section className={card}>
        <h2 className={h2}>5教科のちから</h2>
        <p className={sub}>習得した単元の割合です。単元模試に合格すると、1つ進みます。うすい色は、学習中の単元です。</p>
        <div className="mt-3 grid items-center gap-4 sm:grid-cols-[260px_1fr]">
          <Radar />
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {SUBJECTS.map((s) => (
              <li key={s.key} className="flex items-center gap-2.5">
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
                    <div style={{ width: `${(s.done / s.total) * 100}%`, background: s.color }} />
                    <div style={{ width: `${(s.doing / s.total) * 100}%`, background: s.pale }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StatusWindow />

      <Collect go={go} />

      <section className={card}>
        <h2 className={h2}>学習の足あと（12週間）</h2>
        <p className={sub}>色がこいほど、長く学習した日です。</p>
        <div className="mt-3 grid grid-flow-col grid-rows-7 justify-start gap-[4px]" role="img" aria-label="12週間の学習時間の表">
          {cells.map((m, i) => (
            <span key={i} className="h-[16px] w-[16px] rounded-[4px] sm:h-[20px] sm:w-[20px]" style={{ background: tone(m) }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["習得した単元", `${totalDone()}`, "単元"],
            ["集中した時間", "61", "時間"],
            ["説明した回数", "12", "回"],
          ].map(([a, b, c]) => (
            <div key={a} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-2 py-2">
              <p className="m-0 text-[11px] font-bold text-[#5A5D73]">{a}</p>
              <p className="m-0 text-[24px] font-black leading-tight">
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
const QUEST_COLOR: Record<string, string> = { omoidasu: "#FFE45C", atarashii: "#DCE4FF", mazeru: "#D5F0E0", oshieru: "#EBDDFB" };

function Quests({ left, goalName }: { left: number; goalName: string }) {
  const [doneRaw, setDone] = useStored("quests", "");
  const done = useMemo(() => new Set(doneRaw.split(",").filter(Boolean)), [doneRaw]);
  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setDone([...next].join(","));
  };
  const [moshi, setMoshi] = useStored("if", "夕食が終わったら");
  const [nara, setNara] = useStored("then", "机で、思い出しクエストをする");
  const gap = reviewGapDays(left);
  const all = done.size >= QUESTS.length;
  return (
    <>
      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className={h2}>きょうのクエスト</h2>
            <p className={sub}>
              {goalName}まで{Math.max(0, left)}日なので、復習は約{gap}日あけて出しています。
            </p>
          </div>
          <span className={`${chip} ${all ? "bg-[#D5F0E0]" : "bg-[#FFE45C]"}`}>
            {done.size}／{QUESTS.length} クリア
          </span>
        </div>
        <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
          {QUESTS.map((q) => {
            const s = SUBJECTS.find((x) => x.key === q.subject)!;
            const ok = done.has(q.id);
            return (
              <li key={q.id}>
                <button type="button" aria-pressed={ok} onClick={() => toggle(q.id)} className={`flex w-full cursor-pointer items-center gap-3 rounded-[16px] border-2 border-[#15172B] p-3 text-left text-[#15172B] ${ok ? "bg-[#F1EFE6]" : "bg-white shadow-[3px_3px_0_#15172B]"}`}>
                  <span aria-hidden="true" className={`flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[9px] border-2 border-[#15172B] text-[16px] font-black ${ok ? "bg-[#15172B] text-[#FFE45C]" : "bg-white text-transparent"}`}>
                    ✓
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className={chip} style={{ background: QUEST_COLOR[q.kind] }}>
                        {q.label}
                      </span>
                      <span className="text-[11.5px] font-bold text-[#5A5D73]">
                        {s.name}・約{q.minutes}分
                      </span>
                    </span>
                    <span className={`mt-1 block text-[15.5px] font-black leading-snug ${ok ? "text-[#8A8C9E] line-through" : ""}`}>{q.title}</span>
                    <span className="mt-0.5 block text-[12px] leading-relaxed text-[#5A5D73]">
                      {q.kind === "omoidasu" ? `${gap}日前に学んだ単元。` : ""}
                      {q.note}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {all && <p className="m-0 mt-3 rounded-[12px] border-2 border-[#15172B] bg-[#D5F0E0] px-3 py-2 text-[13.5px] font-black">きょうのクエストは、ぜんぶクリア。つづきは、あした。</p>}
        <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#5A5D73]">
          カードは、日をあけて{GRADUATE_AT}回、正しく思い出せたら「卒業」します。きょうの分が終わったら、それ以上は出しません。
        </p>
      </section>

      <section className={card}>
        <h2 className={h2}>今週の作戦（もし〜なら）</h2>
        <p className={sub}>「いつ・どこで・何をするか」を、先に決めておく方法です。動き出す助けになることが、多くの研究で報告されています。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <label className="block rounded-[14px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
            <span className="text-[12px] font-black">もし</span>
            <input value={moshi} onChange={(e) => setMoshi(e.target.value)} maxLength={30} className="mt-1 block w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[15px] font-bold" />
          </label>
          <label className="block rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3">
            <span className="text-[12px] font-black">なら</span>
            <input value={nara} onChange={(e) => setNara(e.target.value)} maxLength={30} className="mt-1 block w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[15px] font-bold" />
          </label>
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>みんなのゲージ</h2>
        <p className={sub}>順位はありません。全員の集中した時間を合わせて、いっしょにゴールをめざします。</p>
        <div className="mt-3 h-[22px] overflow-hidden rounded-full border-2 border-[#15172B] bg-[#F1EFE6]">
          <div className="flex h-full items-center justify-end rounded-full bg-[#11643A] pr-2 text-[11px] font-black text-white" style={{ width: "86%" }}>
            1,284時間
          </div>
        </div>
        <p className="m-0 mt-1.5 text-[12px] font-bold">今週のゴール 1,500時間まで、あと216時間。とどいたら、全員に称号「冬のなかま」。</p>
      </section>
    </>
  );
}

// =====================================================================
// 学習歴（模試・過去問チャレンジ・テストの記録。たたかいの言葉は使わない）
// =====================================================================
function Trend() {
  const W = 300;
  const H = 130;
  const xs = MATH_TREND.map((_, i) => 24 + (i * (W - 48)) / (MATH_TREND.length - 1));
  // 40点が下の端、85点が上の端。点の数字は丸の下、目標の線の名前は左上に置いて、重ならないようにする
  const y = (v: number) => H - 34 - ((v - 40) / 45) * 78;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`数学の模試の点：${MATH_TREND.join("点、")}点。目標は80点`} className="block h-auto w-full max-w-[420px]">
      <line x1={12} x2={W - 12} y1={y(80)} y2={y(80)} stroke="#E8412C" strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={12} y={y(80) - 5} textAnchor="start" fontSize={10} fontWeight={700} fill="#E8412C">
        目標 80点
      </text>
      <polyline points={MATH_TREND.map((v, i) => `${xs[i]},${y(v)}`).join(" ")} fill="none" stroke="#1533B8" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      {MATH_TREND.map((v, i) => (
        <g key={i}>
          <circle cx={xs[i]} cy={y(v)} r={6} fill={i === MATH_TREND.length - 1 ? "#FFE45C" : "#fff"} stroke={INK} strokeWidth={2} />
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

function Battles() {
  const waiting = BATTLES.filter((b) => b.revenge === 0);
  return (
    <>
      <section className={card}>
        <h2 className={h2}>学習歴</h2>
        <p className={sub}>模試・過去問チャレンジ・テストの記録です。くらべる相手は、前の自分の点だけです。</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["挑戦", "14", "回", "#DCE4FF"],
            ["自己ベスト", "5", "回", "#FFE45C"],
            ["ぬりかえ", "3", "回", "#D5F0E0"],
          ].map(([a, b, c, bg]) => (
            <div key={a} className="rounded-[14px] border-2 border-[#15172B] px-2 py-2" style={{ background: bg }}>
              <p className="m-0 text-[11.5px] font-black">{a}</p>
              <p className="m-0 text-[28px] font-black leading-tight">
                {b}
                <span className="ml-0.5 text-[11px] font-bold">{c}</span>
              </p>
            </div>
          ))}
        </div>
        {waiting.map((b) => (
          <p key={b.name} className="m-0 mt-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3 py-2 text-[12.5px] font-bold leading-relaxed">
            もう一度まち：{b.name}（{SUBJECTS.find((x) => x.key === b.subject)!.name} {b.score}点）。もう一度挑戦して前の点をこえると、「ぬりかえ」に変わります。
          </p>
        ))}
        <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-3">
          <p className="m-0 text-[13px] font-black">数学の模試：48点から72点へ</p>
          <Trend />
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>挑戦の書</h2>
        <p className={sub}>挑戦した順に、1行ずつ書きたされます。</p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {BATTLES.map((b) => {
            const s = SUBJECTS.find((x) => x.key === b.subject)!;
            return (
              <li key={b.date + b.name} className="flex items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-2.5">
                <Mark s={s} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[11.5px] font-bold text-[#5A5D73]">
                    {b.date}・{b.kind}
                  </p>
                  <p className="m-0 text-[14px] font-black leading-snug">{b.name}</p>
                  <p className="m-0 mt-1 flex flex-wrap gap-1 empty:hidden">
                    {b.best && <span className={`${chip} bg-[#FFE45C]`}>自己ベスト</span>}
                    {b.revenge !== undefined && b.revenge > 0 && <span className={`${chip} bg-[#D5F0E0]`}>ぬりかえ +{b.revenge}点</span>}
                    {b.revenge === 0 && <span className={`${chip} bg-white`}>もう一度まち</span>}
                  </p>
                </div>
                <p className="m-0 flex-none text-right text-[26px] font-black leading-none">
                  {b.score}
                  <span className="ml-0.5 text-[11px] font-bold">点</span>
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

// =====================================================================
// 図鑑
// =====================================================================
function PrefMap() {
  const U = 30;
  const G = 2.5;
  const got = new Set(PREF_CLEARED);
  return (
    <svg viewBox={`0 0 ${TILE_COLS * U} ${TILE_ROWS * U}`} role="img" aria-label={`過去問チャレンジを解いた都道府県：${PREF_CLEARED.join("、")}`} className="mx-auto block h-auto w-full max-w-[460px]">
      {PREF_TILES.map((p) => {
        const on = got.has(p.name);
        const c = REGION_COLOR[p.region];
        const w = (p.w ?? 1) * U - G;
        return (
          <g key={p.name}>
            <rect x={p.x * U} y={p.y * U} width={w} height={U - G} rx={6} fill={on ? c.deep : "#ECEAE0"} stroke={on ? INK : "#D4D2C6"} strokeWidth={on ? 1.8 : 1} />
            <text x={p.x * U + w / 2} y={p.y * U + (U - G) / 2 + 3.5} textAnchor="middle" fontSize={p.short.length > 2 ? 8 : 9.5} fontWeight={900} fill={on ? "#fff" : "#A9A79B"}>
              {p.short}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Zukan() {
  const [key, setKey] = useState<SubjectStat["key"]>("sugaku");
  const s = SUBJECTS.find((x) => x.key === key)!;
  const states = useMemo(() => unitStates(s), [s]);
  return (
    <>
      <section className={card}>
        <h2 className={h2}>単元図鑑</h2>
        <p className={sub}>習得した単元に色がつきます。うすい色は学習中、「？」はまだ出会っていない単元です。</p>
        <div role="group" aria-label="教科をえらぶ" className="mt-3 flex flex-wrap gap-1.5">
          {SUBJECTS.map((x) => (
            <button key={x.key} type="button" aria-pressed={x.key === key} onClick={() => setKey(x.key)} className={`min-h-[40px] cursor-pointer rounded-full border-2 border-[#15172B] px-3.5 text-[13.5px] font-black ${x.key === key ? "text-white" : "bg-white text-[#15172B]"}`} style={x.key === key ? { background: x.color } : undefined}>
              {x.name} {x.done}／{x.total}
            </button>
          ))}
        </div>
        <div className="mt-3 grid items-start gap-3 sm:grid-cols-[1fr_170px]">
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
            {states.map((st, i) => (
              <span key={i} className="flex aspect-square items-center justify-center rounded-[9px] border-[1.5px] text-[12px] font-black" style={st === "done" ? { background: s.color, borderColor: INK, color: "#fff" } : st === "doing" ? { background: s.pale, borderColor: INK, color: INK } : { background: "#F1EFE6", borderColor: "#D4D2C6", color: "#B5B3A7" }}>
                {st === "todo" ? "？" : i + 1}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3 sm:flex-col sm:text-center">
            <Ring ratio={s.done / s.total} color={s.color} />
            <p className="m-0 text-[13px] font-black leading-snug">
              コンプリートまで
              <br />
              あと{s.total - s.done}単元
            </p>
          </div>
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>全国制覇マップ</h2>
        <p className={sub}>公立高校入試の過去問チャレンジを解いた都道府県に、色がつきます。</p>
        <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_170px]">
          <PrefMap />
          <div className="rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3 text-center">
            <p className="m-0 text-[12px] font-black">制覇した都道府県</p>
            <p className="m-0 text-[40px] font-black leading-none">
              {PREF_CLEARED.length}
              <span className="text-[14px]">／47</span>
            </p>
            <p className="m-0 mt-1 text-[11.5px] font-bold leading-snug">
              次のおすすめ
              <br />
              となりの千葉県
            </p>
          </div>
        </div>
      </section>

      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <h2 className={h2}>つまずき図鑑</h2>
            <p className={sub}>
              まちがえ方に、名前がつきます。日をあけて解き直し、{GRADUATE_AT}回つづけて正解すると「のりこえた」に変わります。
            </p>
          </div>
          <span className={`${chip} bg-[#EBDDFB]`}>
            のりこえた {TSUMAZUKI_COUNT.cleared}／{TSUMAZUKI_COUNT.met}
          </span>
        </div>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {TSUMAZUKI.map((t) => (
            <li key={t.name} className={`flex items-center gap-2.5 rounded-[14px] border-[1.5px] border-[#15172B] p-2.5 ${t.cleared ? "bg-[#FFFBE6]" : "border-dashed bg-white"}`}>
              <Mark s={SUBJECTS.find((x) => x.key === t.subject)!} size={30} />
              <div className="min-w-0 flex-1">
                <p className="m-0 text-[13px] font-black leading-snug">{t.name}</p>
                <p className="m-0 mt-0.5 text-[11.5px] font-bold text-[#5A5D73]">{t.cleared ? `のりこえた（${t.note}）` : t.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className={h2}>称号</h2>
        <p className={sub}>付ける称号は、自分でえらべます。「？？？」は、ヒントだけ見えます。</p>
        <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {TITLES.map((t, i) => (
            <li key={i} className={`rounded-[14px] border-2 p-2.5 text-center ${t.got ? "border-[#15172B] bg-[#FFFBE6]" : "border-dashed border-[#B5B3A7] bg-[#F1EFE6]"}`}>
              <span aria-hidden="true" className={`mx-auto flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 text-[18px] font-black ${t.got ? "border-[#15172B] bg-[#FFE45C]" : "border-[#B5B3A7] bg-white text-[#B5B3A7]"}`}>
                {t.got ? "★" : "？"}
              </span>
              <p className={`m-0 mt-1.5 text-[13px] font-black ${t.got ? "" : "text-[#8A8C9E]"}`}>
                {t.name}
              </p>
              {t.got && t.name === HERO.title && <p className="m-0 mx-auto mt-1 w-fit whitespace-nowrap rounded-full bg-[#15172B] px-2 py-0.5 text-[10px] font-black text-[#FFE45C]">いま付けている</p>}
              <p className="m-0 mt-0.5 text-[11px] leading-snug text-[#5A5D73]">{t.how}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={card}>
        <h2 className={h2}>66日の地図</h2>
        <p className={sub}>学習した日の数だけ、道が進みます。続けて学習しなくても、もどりません。</p>
        <div className="mt-3 grid max-w-[440px] grid-cols-11 gap-1.5">
          {Array.from({ length: 66 }, (_, i) => {
            const on = i < HERO.habitDays;
            const flag = i === 6 || i === 20 || i === 65;
            return (
              <span key={i} className={`flex aspect-square items-center justify-center rounded-full border-[1.5px] text-[10px] font-black ${on ? "border-[#15172B] bg-[#11643A] text-white" : flag ? "border-[#15172B] bg-[#FFE45C] text-[#15172B]" : "border-[#D4D2C6] bg-[#F1EFE6]"}`}>
                {flag ? i + 1 : ""}
              </span>
            );
          })}
        </div>
        <p className="m-0 mt-2 text-[12px] font-bold">
          いま{HERO.habitDays}日め。66日まで、あと{66 - HERO.habitDays}日。
        </p>
      </section>
    </>
  );
}

// =====================================================================
// 作戦室
// =====================================================================
const WOOP: { k: string; label: string; ask: string; init: string; bg: string }[] = [
  { k: "wish", label: "① 願い", ask: "かなえたいことは？", init: "あおぞら高校に合格する", bg: "#DCE4FF" },
  { k: "outcome", label: "② いちばんいい結果", ask: "かなったら、どうなる？", init: "吹奏楽部でホルンをふく", bg: "#FFE45C" },
  { k: "obstacle", label: "③ じゃまになるもの", ask: "自分の中の、いちばんのじゃまは？", init: "夜、スマホを見てしまう", bg: "#FFE1DB" },
  { k: "plan", label: "④ もし〜なら", ask: "じゃまが出たら、どうする？", init: "もし夜9時になったら、スマホを居間に置いて、机にすわる", bg: "#D5F0E0" },
];

function Field({ k, init, rows = 2, max = 60 }: { k: string; init: string; rows?: number; max?: number }) {
  const [v, setV] = useStored(k, init);
  return <textarea value={v} onChange={(e) => setV(e.target.value)} rows={rows} maxLength={max} className="mt-1 block w-full resize-none rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[14.5px] font-bold leading-snug" />;
}

function WishList() {
  const [raw, setRaw] = useStored("wishes", "吹奏楽部に入る\n友だちと遊園地に行く\n自分の部屋のもようがえ");
  const items = raw.split("\n").filter(Boolean);
  const [text, setText] = useState("");
  const add = () => {
    const t = text.trim();
    if (!t || items.length >= 10) return;
    setRaw([...items, t].join("\n"));
    setText("");
  };
  return (
    <section className={card}>
      <h2 className={h2}>合格したら、やりたいことリスト</h2>
      <p className={sub}>楽しみを書いたら、上の「③ じゃま」と「④ もし〜なら」もいっしょに見直しましょう。楽しみだけを思いえがくのではなく、じゃまとセットで考える方法が、研究で使われています。</p>
      <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
        {items.map((x, i) => (
          <li key={i} className="flex items-center gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3 py-2">
            <span aria-hidden="true" className="flex h-[24px] w-[24px] flex-none items-center justify-center rounded-full bg-[#15172B] text-[12px] font-black text-[#FFE45C]">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 break-words text-[14.5px] font-bold">{x}</span>
            <button type="button" onClick={() => setRaw(items.filter((_, j) => j !== i).join("\n"))} aria-label={`「${x}」を消す`} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-[#15172B] bg-white px-2.5 text-[12px] font-black text-[#15172B]">
              消す
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && add()} maxLength={30} placeholder="やりたいことを書く" aria-label="やりたいことを書く" className="min-w-0 flex-1 rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[14.5px] font-bold" />
        <button type="button" onClick={add} className="min-h-[44px] cursor-pointer rounded-[10px] border-2 border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] shadow-[2px_2px_0_#15172B]">
          足す
        </button>
      </div>
      <p className="m-0 mt-2 text-[11.5px] text-[#5A5D73]">名前・住所・電話番号は書かないでください。ここに書いたことは、この端末の中だけに残ります（10こまで）。</p>
    </section>
  );
}

function TeikiGoal({ teikiDay, setTeikiDay, teikiLeft }: { teikiDay: string; setTeikiDay: (v: string) => void; teikiLeft: number }) {
  const [raw, setRaw] = useStored("teiki.goals", "");
  const goals = useMemo(() => {
    const out: Record<string, number> = {};
    for (const s of TEIKI) out[s.key] = suggestGoal(s.last);
    for (const part of raw.split(",")) {
      const [k, v] = part.split(":");
      const n = Number(v);
      if (k in out && Number.isInteger(n) && n >= 0 && n <= 100) out[k] = n;
    }
    return out;
  }, [raw]);
  const setGoal = (k: string, v: number) => setRaw(Object.entries({ ...goals, [k]: Math.max(0, Math.min(100, v)) }).map(([a, b]) => `${a}:${b}`).join(","));
  const stage = teikiStage(teikiLeft);
  const focus = teikiFocus(goals)[0];
  const fs = SUBJECTS.find((x) => x.key === focus.key)!;
  const step = "flex h-[32px] w-[32px] flex-none cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-white text-[16px] font-black text-[#15172B]";
  return (
    <section className={card}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={h2}>テストのめあて</h2>
          <p className={sub}>テストの日・範囲・目標点を決めると、きょうやることが自動で出ます。</p>
        </div>
        <span className={`${chip} bg-[#FFE45C]`}>
          {HERO.teikiName}まで あと{Math.max(0, teikiLeft)}日
        </span>
      </div>
      <label className="mt-3 flex flex-wrap items-center gap-2 rounded-[14px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
        <span className="text-[13px] font-black">{HERO.teikiName}の日</span>
        <input type="date" value={teikiDay} min={HERO.today} max="2027-12-31" onChange={(e) => e.target.value && setTeikiDay(e.target.value)} className="min-h-[40px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-bold" />
        <span className="text-[12px] font-bold text-[#3A3D55]">日を変えると、カードの「あと何日」と復習の間隔も変わります。</span>
      </label>
      <ul className="m-0 mt-3 grid list-none gap-2 p-0">
        {TEIKI.map((t) => {
          const s = SUBJECTS.find((x) => x.key === t.key)!;
          const g = goals[t.key];
          const hint = suggestGoal(t.last);
          return (
            <li key={t.key} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-2.5">
              <div className="flex items-center gap-2.5">
                <Mark s={s} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[13.5px] font-black leading-snug">{t.range}</p>
                  <p className="m-0 text-[11.5px] font-bold text-[#5A5D73]">
                    範囲の単元 {t.done}／{t.units} 習得
                  </p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <div className="flex h-[10px] basis-full overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6] sm:min-w-[80px] sm:flex-1 sm:basis-0">
                  <div style={{ width: `${(t.done / t.units) * 100}%`, background: s.color }} />
                </div>
                <span className="text-[12px] font-bold text-[#5A5D73]">前回 {t.last}点 →</span>
                <button type="button" onClick={() => setGoal(t.key, g - 1)} aria-label={`${s.name}の目標点を1点下げる`} className={step}>
                  −
                </button>
                <span className="w-[62px] text-center text-[15px] font-black tabular-nums">目標 {g}</span>
                <button type="button" onClick={() => setGoal(t.key, g + 1)} aria-label={`${s.name}の目標点を1点上げる`} className={step}>
                  ＋
                </button>
                {g !== hint && (
                  <button type="button" onClick={() => setGoal(t.key, hint)} className="min-h-[32px] cursor-pointer rounded-full border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-2.5 text-[11.5px] font-black text-[#15172B]">
                    おすすめ {hint}点にもどす
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3">
        <p className="m-0 text-[12px] font-black">きょうのおすすめ（自動）：{stage.name}</p>
        <p className="m-0 mt-0.5 text-[14.5px] font-black leading-snug">
          {teikiLeft < 0 ? stage.what : `${fs.name}を多めに。${stage.what}。`}
        </p>
        <p className="m-0 mt-1 text-[11.5px] font-bold text-[#3A3D55]">目標と前回の差がいちばん大きい教科を、多めにしています。範囲と目標点のはじめの印は、おすすめです（学年と時期、前回の点から）。決めるのは自分です。</p>
      </div>
    </section>
  );
}

function Sakusen({ left, goalName, teikiDay, setTeikiDay, teikiLeft, examLeft }: { left: number; goalName: string; teikiDay: string; setTeikiDay: (v: string) => void; teikiLeft: number; examLeft: number }) {
  const now = SUBJECTS.reduce((a, s) => a + s.now, 0);
  const goal = SUBJECTS.reduce((a, s) => a + s.goal, 0);
  const weeks = Math.max(1, Math.floor(examLeft / 7));
  const plan = reviewPlan(Math.max(1, left));
  const widest = [...SUBJECTS].sort((a, b) => b.goal - b.now - (a.goal - a.now))[0];
  return (
    <>
      <TeikiGoal teikiDay={teikiDay} setTeikiDay={setTeikiDay} teikiLeft={teikiLeft} />

      <section className={card}>
        <h2 className={h2}>志望校到達ゲージ</h2>
        <p className={sub}>
          {HERO.wish}（見本の学校）の目標 {goal}点まで、あと{goal - now}点。入試まで{weeks}週なので、1週に約{Math.ceil((goal - now) / weeks)}点ずつ。
        </p>
        <div className="relative mt-3 h-[30px] overflow-hidden rounded-full border-2 border-[#15172B] bg-[#F1EFE6]">
          <div className="flex h-full items-center justify-end bg-[#1533B8] pr-2 text-[13px] font-black text-white" style={{ width: `${(now / 500) * 100}%` }}>
            いま {now}点
          </div>
          <div aria-hidden="true" className="absolute top-0 h-full border-l-[3px] border-dashed border-[#E8412C]" style={{ left: `${(goal / 500) * 100}%` }} />
        </div>
        <p className="m-0 mt-1 text-right text-[11.5px] font-black text-[#E8412C]">点線＝目標 {goal}点（500点満点）</p>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0">
          {SUBJECTS.map((s) => (
            <li key={s.key} className="flex items-center gap-2.5">
              <Mark s={s} size={30} />
              <div className="relative h-[16px] flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
                <div className="h-full" style={{ width: `${s.now}%`, background: s.color }} />
                <div aria-hidden="true" className="absolute top-0 h-full border-l-2 border-dashed border-[#15172B]" style={{ left: `${s.goal}%` }} />
              </div>
              <span className="w-[86px] flex-none text-right text-[12.5px] font-black">
                {s.now} → {s.goal}点
              </span>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12px] font-bold">
          のびしろがいちばん大きいのは、{widest.name}（あと{widest.goal - widest.now}点）。来週のクエストに、{widest.name}を1つ足せます。
        </p>
      </section>

      <section className={card}>
        <h2 className={h2}>志望校到達シート</h2>
        <p className={sub}>4つを順に書きます。学期が変わったら、作り直しましょう。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {WOOP.map((w) => (
            <label key={w.k} className="block rounded-[14px] border-2 border-[#15172B] p-3" style={{ background: w.bg }}>
              <span className="block text-[13px] font-black">{w.label}</span>
              <span className="block text-[11.5px] font-bold text-[#3A3D55]">{w.ask}</span>
              <Field k={`woop.${w.k}`} init={w.init} />
            </label>
          ))}
        </div>
      </section>

      <WishList />

      <section className={card}>
        <h2 className={h2}>復習カレンダー（これから14日）</h2>
        <p className={sub}>
          {goalName}までの日数から、復習の間隔を決めています。いまは約{reviewGapDays(Math.max(1, left))}日おきです。その日が近づくと、間隔は短くなります。「+3日」は、3日後のことです。
        </p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {plan.map((p) => (
            <div key={p.day} className={`rounded-[10px] border-[1.5px] px-0.5 py-1.5 text-center ${p.n ? "border-[#15172B] bg-[#FFE45C]" : "border-[#D4D2C6] bg-white"}`}>
              <p className="m-0 whitespace-nowrap text-[10px] font-bold text-[#5A5D73]">{p.day === 0 ? "きょう" : `+${p.day}日`}</p>
              <p className="m-0 text-[15px] font-black leading-tight">{p.n ? `${p.n}枚` : "—"}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>週のふりかえり</h2>
        <p className={sub}>3つの問いに、ひとことずつ。書いた文は、この端末の中だけに残ります。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {[
            ["good", "うまくいったこと", "まぜまぜ復習で、関数の問題が解けた"],
            ["hard", "つまずいたこと", "理科の計算で、単位をまちがえた"],
            ["next", "来週、変えること", "理科は、朝のうちにやる"],
          ].map(([k, label, init]) => (
            <label key={k} className="block rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3">
              <span className="block text-[13px] font-black">{label}</span>
              <Field k={`furikaeri.${k}`} init={init} rows={3} max={80} />
            </label>
          ))}
        </div>
      </section>
    </>
  );
}

// =====================================================================
// 道具
// =====================================================================
const PRESETS = [
  { name: "24分＋休けい6分", focus: 24, rest: 6 },
  { name: "12分＋休けい3分", focus: 12, rest: 3 },
];
// 残り時間は「終わる時刻」から数える（画面を閉じているあいだも、ずれない）
interface Timer {
  preset: number;
  mode: "focus" | "rest";
  left: number;
  rounds: number;
  endAt: number | null;
}
type TimerAct = { t: "tick"; now: number } | { t: "start"; now: number } | { t: "stop"; now: number } | { t: "reset" } | { t: "preset"; i: number };
function timerReducer(s: Timer, a: TimerAct): Timer {
  const p = PRESETS[s.preset];
  switch (a.t) {
    case "start":
      return { ...s, endAt: a.now + s.left * 1000 };
    case "stop":
      return { ...s, left: s.endAt === null ? s.left : Math.max(1, Math.ceil((s.endAt - a.now) / 1000)), endAt: null };
    case "reset":
      return { ...s, mode: "focus", left: p.focus * 60, endAt: null };
    case "preset":
      return { preset: a.i, mode: "focus", left: PRESETS[a.i].focus * 60, rounds: s.rounds, endAt: null };
    case "tick": {
      if (s.endAt === null) return s;
      const left = Math.ceil((s.endAt - a.now) / 1000);
      if (left > 0) return left === s.left ? s : { ...s, left };
      // 区切りをこえた：集中 → 休けい → 集中 と、自動で進む
      const mode = s.mode === "focus" ? "rest" : "focus";
      const endAt = s.endAt + (mode === "focus" ? p.focus : p.rest) * 60_000;
      return { ...s, mode, rounds: s.rounds + (s.mode === "focus" ? 1 : 0), endAt, left: Math.max(1, Math.ceil((endAt - a.now) / 1000)) };
    }
  }
}
const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

function FocusTimer() {
  const [s, act] = useReducer(timerReducer, { preset: 0, mode: "focus", left: PRESETS[0].focus * 60, rounds: 0, endAt: null });
  const running = s.endAt !== null;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => act({ t: "tick", now: Date.now() }), 250);
    return () => window.clearInterval(id);
  }, [running]);
  const p = PRESETS[s.preset];
  const all = (s.mode === "focus" ? p.focus : p.rest) * 60;
  const R = 62;
  const L = 2 * Math.PI * R;
  const tone = s.mode === "focus" ? "#1533B8" : "#11643A";
  return (
    <section className={card}>
      <h2 className={h2}>集中タイマー</h2>
      <p className={sub}>休けいの時間を、先に決めておくタイマーです。休けいを自分でその場で決めるより、つかれにくかったという研究があります。</p>
      <div role="group" aria-label="時間のえらび方" className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === s.preset} onClick={() => act({ t: "preset", i })} className={`min-h-[40px] cursor-pointer rounded-full border-2 border-[#15172B] px-3.5 text-[13px] font-black ${i === s.preset ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-5">
        <div className="relative h-[160px] w-[160px]">
          <svg viewBox="0 0 160 160" aria-hidden="true" className="h-full w-full -rotate-90">
            <circle cx={80} cy={80} r={R} fill="none" stroke="#F1EFE6" strokeWidth={14} />
            <circle cx={80} cy={80} r={R} fill="none" stroke={tone} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - s.left / all)} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[12px] font-black" style={{ color: tone }}>
              {s.mode === "focus" ? "集中" : "休けい"}
            </span>
            <span className="text-[34px] font-black leading-none tabular-nums">{mmss(s.left)}</span>
          </div>
        </div>
        <div className="grid gap-2">
          <button type="button" onClick={() => act({ t: running ? "stop" : "start", now: Date.now() })} className="min-h-[48px] cursor-pointer rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] px-6 text-[16px] font-black text-[#15172B] shadow-[3px_3px_0_#15172B]">
            {running ? "止める" : "始める"}
          </button>
          <button type="button" onClick={() => act({ t: "reset" })} className="min-h-[44px] cursor-pointer rounded-[14px] border-2 border-[#15172B] bg-white px-6 text-[14px] font-black text-[#15172B]">
            はじめにもどす
          </button>
          <p className="m-0 text-center text-[12.5px] font-bold">きょうの集中：{s.rounds}回</p>
        </div>
      </div>
    </section>
  );
}

function SelfRoom() {
  const [since, setSince] = useState<number | null>(null);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (since === null) return;
    const id = window.setInterval(() => setSec(Math.floor((Date.now() - since) / 1000)), 500);
    return () => window.clearInterval(id);
  }, [since]);
  const inRoom = since !== null;
  return (
    <section className={card}>
      <h2 className={h2}>セルフ自習室</h2>
      <p className={sub}>ひとりで入る自習室です。話しかけられることはなく、同じ時間に学習している人数だけが見えます。</p>
      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[16px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
        <div className="flex -space-x-2" aria-hidden="true">
          {["#E8412C", "#11643A", "#7B2FBE", "#B26A00", "#1533B8"].map((c) => (
            <span key={c} className="h-[30px] w-[30px] rounded-full border-2 border-[#15172B]" style={{ background: c }} />
          ))}
        </div>
        <p className="m-0 min-w-[150px] flex-1 text-[13.5px] font-black">
          いま、23人が自習中（見本）
          {inRoom && <span className="ml-2 tabular-nums">あなた：{mmss(sec)}</span>}
        </p>
        <button
          type="button"
          onClick={() => {
            setSec(0);
            setSince(inRoom ? null : Date.now());
          }}
          className={`min-h-[44px] cursor-pointer rounded-[12px] border-2 border-[#15172B] px-5 text-[14.5px] font-black text-[#15172B] shadow-[2px_2px_0_#15172B] ${inRoom ? "bg-white" : "bg-[#FFE45C]"}`}
        >
          {inRoom ? "退室する" : "入室する"}
        </button>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <>
      <FocusTimer />
      <SelfRoom />
      <section className={card}>
        <h2 className={h2}>おうちの人に届く、週の報告（見本）</h2>
        <p className={sub}>月曜の朝に、事実と数字だけが届きます。評価や注意の言葉は入りません。何が届くかは、いつでもここで見られます。</p>
        <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-3 text-[13.5px] leading-relaxed">
          <p className="m-0 font-black">ハルさんの先週（12月21日〜27日）</p>
          <ul className="m-0 mt-1 list-disc pl-5">
            <li>
              学習した日：{WEEK_REPORT.days}日（合わせて{Math.floor(WEEK_REPORT.minutes / 60)}時間{WEEK_REPORT.minutes % 60}分）
            </li>
            <li>クリアしたクエスト：{WEEK_REPORT.quests}こ</li>
            <li>受けた模試：{WEEK_REPORT.exams}</li>
            <li>学んだ単元：{WEEK_REPORT.units.join("、")}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
