"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState } from "react";
import { jstDateKey } from "@/lib/gakko/timetable";
import { PREF_TILES, REGION_COLOR, TILE_COLS, TILE_ROWS } from "@/lib/learn/japan-tiles";
import { FOCUS_KEY, TEST_NAMES, addFocus, isYmd, parseFocus, seasonTestName, suggestRange, type TeikiSubjectGoal } from "@/lib/plus/goal";
import { LAST_STAGE } from "@/lib/zukan/schedule";
import type { RoomProps } from "./PlusRoom";
import { Empty, INK, Mark, Ring, card, chip, field, h2, hm, mmss, pill, readKey, sub, useLocalText, writeKey } from "./room-ui";
import { JISHU_FROM_PLUS, watchDue, type WatchView } from "./RoomStart";
import { WatchNoteView } from "./WatchNote";

// プラスルームの部屋の、うしろ3つの面：図鑑／作戦室／道具（components/plus/PlusRoom.tsx から使う）。

const dayLabel = (key: string) => `${Number(key.slice(5, 7))}月${Number(key.slice(8, 10))}日`;

// =====================================================================
// 図鑑
// =====================================================================
function PrefMap({ prefs }: { prefs: string[] }) {
  const U = 30;
  const G = 2.5;
  const got = new Set(prefs);
  return (
    <svg viewBox={`0 0 ${TILE_COLS * U} ${TILE_ROWS * U}`} role="img" aria-label={prefs.length ? `模試・過去問チャレンジを解いた都道府県：${prefs.join("、")}` : "まだ、色のついた都道府県はありません"} className="mx-auto block h-auto w-full max-w-[460px]">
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

export function Zukan({ m, goal, saveGoal }: RoomProps) {
  const [pick, setPick] = useState<string | null>(null);
  const s = m.subjects.find((x) => x.name === pick) ?? m.subjects[0];
  const days = Math.min(66, m.learnedDays);
  const nextUp = s ? s.units.filter((u) => u.state === "todo").slice(0, 3) : [];
  return (
    <>
      {s && (
        <section className={card}>
          <h2 className={h2}>単元図鑑（{m.grade}）</h2>
          <p className={sub}>習得した単元に色がつきます。うすい色は学習中、「？」はまだ出会っていない単元です。マスを押すと、その単元の授業がひらきます。</p>
          <div role="group" aria-label="教科をえらぶ" className="mt-3 flex flex-wrap gap-1.5">
            {m.subjects.map((x) => (
              <button key={x.name} type="button" aria-pressed={x.name === s.name} onClick={() => setPick(x.name)} className={`min-h-[40px] cursor-pointer rounded-full border-2 border-[#15172B] px-3.5 text-[13.5px] font-black ${x.name === s.name ? "text-white" : "bg-white text-[#15172B]"}`} style={x.name === s.name ? { background: x.color } : undefined}>
                {x.name} {x.done}／{x.total}
              </button>
            ))}
          </div>
          <div className="mt-3 grid items-start gap-3 sm:grid-cols-[1fr_170px]">
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
              {s.units.map((u, i) => (
                <Link key={u.id} href={`/learn/lecture/${u.id}`} title={u.name} aria-label={`${i + 1}　${u.name}（${u.state === "done" ? "習得" : u.state === "doing" ? "学習中" : "まだ"}）`} className="flex aspect-square items-center justify-center rounded-[9px] border-[1.5px] text-[12px] font-black no-underline" style={u.state === "done" ? { background: s.color, borderColor: INK, color: "#fff" } : u.state === "doing" ? { background: s.pale, borderColor: INK, color: INK } : { background: "#F1EFE6", borderColor: "#D4D2C6", color: "#B5B3A7" }}>
                  {u.state === "todo" ? "？" : i + 1}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3 sm:flex-col sm:text-center">
              <Ring ratio={s.total ? s.done / s.total : 0} color={s.color} />
              <p className="m-0 text-[13px] font-black leading-snug">
                コンプリートまで
                <br />
                あと{s.total - s.done}単元
              </p>
            </div>
          </div>
          {nextUp.length > 0 && (
            <p className="m-0 mt-3 text-[12.5px] font-bold leading-relaxed">
              つぎに出会う単元：
              {nextUp.map((u, i) => (
                <span key={u.id}>
                  {i > 0 && "、"}
                  <Link href={`/learn/lecture/${u.id}`} className="font-black text-[#1533B8]">
                    {u.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </section>
      )}

      <section className={card}>
        <h2 className={h2}>全国制覇マップ</h2>
        <p className={sub}>公立高校入試の模試・過去問チャレンジを解いた都道府県に、色がつきます。</p>
        <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_170px]">
          <PrefMap prefs={m.prefs} />
          <div className="rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3 text-center">
            <p className="m-0 text-[12px] font-black">色のついた都道府県</p>
            <p className="m-0 text-[40px] font-black leading-none">
              {m.prefs.length}
              <span className="text-[14px]">／47</span>
            </p>
            <Link href="/learn/koko-moshi" className="mt-1.5 inline-block text-[12px] font-black text-[#15172B]">
              都道府県の模試をさがす →
            </Link>
          </div>
        </div>
      </section>

      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <h2 className={h2}>つまずき図鑑</h2>
            <p className={sub}>単元模試でまちがえた問題が、カードになります。日をあけて{LAST_STAGE + 1}回、正しく思い出せると「のりこえた」に変わります。</p>
          </div>
          <span className={`${chip} bg-[#EBDDFB]`}>
            のりこえた {m.tsumazuki.cleared}／{m.tsumazuki.met}
          </span>
        </div>
        {m.tsumazuki.cards.length === 0 ? (
          <Empty>まだ、カードはありません。単元模試でまちがえた問題が、ここに集まります。</Empty>
        ) : (
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
            {m.tsumazuki.cards.map((t) => (
              <li key={t.id} className={`flex items-center gap-2.5 rounded-[14px] border-[1.5px] border-[#15172B] p-2.5 ${t.cleared ? "bg-[#FFFBE6]" : "border-dashed bg-white"}`}>
                <Mark s={m.subjects.find((x) => x.name === t.subject) ?? null} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="m-0 break-words text-[13px] font-black leading-snug">{t.name}</p>
                  <p className="m-0 mt-0.5 text-[11.5px] font-bold text-[#5A5D73]">{t.note}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/learn/zukan" className={`${pill} bg-[#FFE45C] shadow-[2px_2px_0_#15172B]`}>
            つまずき図鑑で復習する{m.tsumazuki.due > 0 ? `（きょう${m.tsumazuki.due}枚）` : ""} →
          </Link>
          {m.mistakes > 0 && (
            <Link href="/learn/note" className={`${pill} bg-white`}>
              まちがいノート（{m.mistakes}問）→
            </Link>
          )}
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>称号</h2>
        <p className={sub}>記録が進むと、称号がふえます。取った称号を押すと、カードに付けられます。</p>
        <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {m.titles.map((t) => {
            const on = m.title?.id === t.id;
            const body = (
              <>
                <span aria-hidden="true" className={`mx-auto flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 text-[18px] font-black ${t.got ? "border-[#15172B] bg-[#FFE45C] text-[#15172B]" : "border-[#B5B3A7] bg-white text-[#B5B3A7]"}`}>
                  {t.got ? "★" : "？"}
                </span>
                <span className={`mt-1.5 block text-[13px] font-black ${t.got ? "text-[#15172B]" : "text-[#8A8C9E]"}`}>{t.name}</span>
                {on && <span className="mx-auto mt-1 block w-fit whitespace-nowrap rounded-full bg-[#15172B] px-2 py-0.5 text-[10px] font-black text-[#FFE45C]">いま付けている</span>}
                <span className="mt-0.5 block text-[11px] leading-snug text-[#5A5D73]">{t.how}</span>
              </>
            );
            return (
              <li key={t.id}>
                {t.got ? (
                  <button type="button" aria-pressed={on} onClick={() => saveGoal({ ...goal, title: t.id })} className="block h-full w-full cursor-pointer rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-2.5 text-center">
                    {body}
                  </button>
                ) : (
                  <div className="h-full rounded-[14px] border-2 border-dashed border-[#B5B3A7] bg-[#F1EFE6] p-2.5 text-center">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className={card}>
        <h2 className={h2}>66日の地図</h2>
        <p className={sub}>学習した日の数だけ、道が進みます。続けて学習しなくても、もどりません。</p>
        <div className="mt-3 grid max-w-[440px] grid-cols-11 gap-1.5">
          {Array.from({ length: 66 }, (_, i) => {
            const on = i < days;
            const flag = i === 6 || i === 20 || i === 65;
            return (
              <span key={i} className={`flex aspect-square items-center justify-center rounded-full border-[1.5px] text-[10px] font-black ${on ? "border-[#15172B] bg-[#11643A] text-white" : flag ? "border-[#15172B] bg-[#FFE45C] text-[#15172B]" : "border-[#D4D2C6] bg-[#F1EFE6]"}`}>
                {flag ? i + 1 : ""}
              </span>
            );
          })}
        </div>
        <p className="m-0 mt-2 text-[12px] font-bold">{days >= 66 ? `66日の地図を歩ききりました（学習した日：${m.learnedDays}日）。` : `いま${days}日め。66日まで、あと${66 - days}日。`}</p>
      </section>
    </>
  );
}

// =====================================================================
// 作戦室
// =====================================================================
const step = "flex h-[36px] w-[36px] flex-none cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-white text-[16px] font-black text-[#15172B]";
const toPoint = (v: string): number | null => {
  const n = Number(v);
  return v.trim() !== "" && Number.isInteger(n) && n >= 0 && n <= 100 ? n : null;
};

function TeikiEditor({ m, goal, saveGoal }: RoomProps) {
  const t = goal.teiki;
  const month = Number(m.today.slice(5, 7));
  const [name, setName] = useState(seasonTestName(month));
  const [day, setDay] = useState("");
  const [scores, setScores] = useState<Record<string, string>>({});
  const [sure, setSure] = useState(false);

  if (!t) {
    const ready = isYmd(day) && day >= m.today;
    const create = () => {
      if (!ready) return;
      const last = goal.done[goal.done.length - 1];
      const subjects: Record<string, TeikiSubjectGoal> = {};
      for (const s of m.subjects) subjects[s.name] = { range: suggestRange(s.units.map((u) => u.id), month), last: last?.scores[s.name] ?? null, goal: null };
      saveGoal({ ...goal, teiki: { name, day, subjects } });
    };
    return (
      <section className={card}>
        <h2 className={h2}>次のテストの目標</h2>
        <p className={sub}>テストの日・範囲・目標点を決めると、きょうやることが自動で出ます。範囲には、学年と時期からのおすすめの印を先につけます（学校によってちがうので、あとで直せます）。</p>
        <div className="mt-3 flex flex-wrap items-end gap-2 rounded-[14px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
          <label className="grid gap-1 text-[12px] font-black">
            テストの名前
            <select value={name} onChange={(e) => setName(e.target.value)} className={`${field} min-h-[44px]`}>
              {TEST_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-[12px] font-black">
            テストの日
            <input type="date" value={day} min={m.today} onChange={(e) => setDay(e.target.value)} className={`${field} min-h-[44px]`} />
          </label>
          <button type="button" onClick={create} disabled={!ready} className={`${pill} min-h-[44px] bg-[#FFE45C] shadow-[2px_2px_0_#15172B] disabled:opacity-50`}>
            目標を作る
          </button>
          {/* 押せない理由（押せないボタンだけがあると、何をすればいいか分からない。2026-12-31） */}
          {!ready && <p className="m-0 w-full text-[12.5px] font-bold text-[#15172B]">「テストの日」をえらぶと、押せます（範囲と目標点は、作ったあとで直せます）。</p>}
        </div>
      </section>
    );
  }

  const left = m.goal.teikiLeft ?? 0;
  const over = left < 0;
  const setSub = (subject: string, patch: Partial<TeikiSubjectGoal>) => saveGoal({ ...goal, teiki: { ...t, subjects: { ...t.subjects, [subject]: { ...(t.subjects[subject] ?? { range: [], last: null, goal: null }), ...patch } } } });
  const close = (withScores: boolean) => {
    const out: Record<string, number> = {};
    if (withScores) for (const [s, v] of Object.entries(scores)) if (toPoint(v) !== null) out[s] = toPoint(v) as number;
    saveGoal({ ...goal, teiki: null, done: Object.keys(out).length ? [...goal.done, { name: t.name, day: t.day, scores: out }].slice(-30) : goal.done });
    setScores({});
    setSure(false);
  };

  return (
    <section className={card}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={h2}>次のテストの目標</h2>
          <p className={sub}>テストの日・範囲・目標点を決めると、きょうやることが自動で出ます。</p>
        </div>
        <span className={`${chip} ${over ? "bg-white" : "bg-[#FFE45C]"}`}>{over ? `${t.name}は、終わりました` : `${t.name}まで あと${left}日`}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-2 rounded-[14px] border-2 border-[#15172B] bg-[#DCE4FF] p-3">
        <label className="grid gap-1 text-[12px] font-black">
          テストの名前
          <select value={t.name} onChange={(e) => saveGoal({ ...goal, teiki: { ...t, name: e.target.value } })} className={`${field} min-h-[44px]`}>
            {TEST_NAMES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-[12px] font-black">
          テストの日
          <input type="date" value={t.day} onChange={(e) => isYmd(e.target.value) && saveGoal({ ...goal, teiki: { ...t, day: e.target.value } })} className={`${field} min-h-[44px]`} />
        </label>
        <span className="text-[12px] font-bold text-[#3A3D55]">日を変えると、カードの「あと何日」と復習の間隔も変わります。</span>
      </div>

      {over ? (
        <div className="mt-3 rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3">
          <p className="m-0 text-[14px] font-black">おつかれさまでした。点を入れると、学習歴にのります。</p>
          <p className="m-0 mt-0.5 text-[12px] font-bold text-[#5A5D73]">入れるのは、入れたい教科だけで大丈夫です（0〜100点）。次のテストの目標を作るとき、「前回の点」に入ります。</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {m.subjects.map((s) => (
              <label key={s.name} className="flex items-center gap-2 text-[13px] font-black">
                <Mark s={s} size={28} />
                <span className="w-[3em]">{s.name}</span>
                <input inputMode="numeric" value={scores[s.name] ?? ""} onChange={(e) => setScores({ ...scores, [s.name]: e.target.value.replace(/[^0-9]/g, "").slice(0, 3) })} aria-label={`${s.name}の点`} className={`${field} w-[72px] text-center`} />
              </label>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => close(true)} disabled={!Object.values(scores).some((v) => toPoint(v) !== null)} className={`${pill} bg-[#FFE45C] shadow-[2px_2px_0_#15172B] disabled:opacity-50`}>
              学習歴にのせて、次の目標へ
            </button>
            <button type="button" onClick={() => close(false)} className={`${pill} bg-white`}>
              点を入れずに閉じる
            </button>
          </div>
          {!Object.values(scores).some((v) => toPoint(v) !== null) && <p className="m-0 mt-1.5 text-[12.5px] font-bold text-[#15172B]">点を1つでも入れると、「学習歴にのせて、次の目標へ」が押せます。</p>}
        </div>
      ) : (
        <>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {m.goal.rows.map((r) => {
              const s = m.subjects.find((x) => x.name === r.subject);
              if (!s) return null;
              const g = r.goal ?? r.hint;
              return (
                <li key={r.subject} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-2.5">
                  <div className="flex items-center gap-2.5">
                    <Mark s={s} size={30} />
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-[13.5px] font-black leading-snug">
                        {s.name}
                        <span className="ml-2 text-[11.5px] font-bold text-[#5A5D73]">{r.units ? `範囲の単元 ${r.done}／${r.units} 習得` : "範囲は、まだえらんでいません"}</span>
                      </p>
                      <div className="mt-1 flex h-[10px] overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
                        <div style={{ width: `${r.units ? (r.done / r.units) * 100 : 0}%`, background: s.color }} />
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1.5 text-[12px] font-bold text-[#5A5D73]">
                      前回
                      <input inputMode="numeric" value={r.last ?? ""} onChange={(e) => setSub(r.subject, { last: toPoint(e.target.value.replace(/[^0-9]/g, "").slice(0, 3)) })} aria-label={`${s.name}の前回の点`} placeholder="—" className={`${field} w-[64px] px-1 py-1 text-center`} />点 →
                    </label>
                    {g === null ? (
                      <button type="button" onClick={() => setSub(r.subject, { goal: 80 })} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3 text-[12px] font-black text-[#15172B]">
                        目標点を決める
                      </button>
                    ) : (
                      <>
                        <button type="button" onClick={() => setSub(r.subject, { goal: Math.max(0, g - 1) })} aria-label={`${s.name}の目標点を1点下げる`} className={step}>
                          −
                        </button>
                        <span className="w-[62px] text-center text-[15px] font-black tabular-nums">目標 {g}</span>
                        <button type="button" onClick={() => setSub(r.subject, { goal: Math.min(100, g + 1) })} aria-label={`${s.name}の目標点を1点上げる`} className={step}>
                          ＋
                        </button>
                        {r.hint !== null && r.goal !== null && r.goal !== r.hint && (
                          <button type="button" onClick={() => setSub(r.subject, { goal: null })} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-2.5 text-[11.5px] font-black text-[#15172B]">
                            おすすめ {r.hint}点にもどす
                          </button>
                        )}
                      </>
                    )}
                  </div>
                  <details className="mt-2">
                    <summary className="min-h-[32px] cursor-pointer text-[12.5px] font-black text-[#1533B8]">範囲をえらぶ（いま{r.units}単元）</summary>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <button type="button" onClick={() => setSub(r.subject, { range: suggestRange(s.units.map((u) => u.id), month) })} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3 text-[12px] font-black text-[#15172B]">
                        この時期のおすすめに印をつける
                      </button>
                      <button type="button" onClick={() => setSub(r.subject, { range: [] })} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[12px] font-black text-[#15172B]">
                        ぜんぶ外す
                      </button>
                    </div>
                    <ul className="m-0 mt-2 grid list-none gap-1 p-0 sm:grid-cols-2">
                      {s.units.map((u) => {
                        const on = r.range.includes(u.id);
                        return (
                          <li key={u.id}>
                            <label className={`flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[10px] border-[1.5px] px-2.5 py-1 text-[13px] font-bold ${on ? "border-[#15172B] bg-[#FFFBE6]" : "border-[#D4D2C6] bg-white"}`}>
                              <input type="checkbox" checked={on} onChange={() => setSub(r.subject, { range: on ? r.range.filter((id) => id !== u.id) : [...r.range, u.id] })} className="h-[18px] w-[18px] flex-none accent-[#15172B]" />
                              <span className="min-w-0 flex-1 break-words">{u.name}</span>
                              {u.state === "done" && <span className="flex-none text-[10.5px] font-black text-[#11643A]">習得</span>}
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>
          {m.goal.stage && (
            <div className="mt-3 rounded-[14px] border-2 border-[#15172B] bg-[#FFE45C] p-3">
              <p className="m-0 text-[12px] font-black">きょうのおすすめ（自動）：{m.goal.stage.name}</p>
              <p className="m-0 mt-0.5 text-[14.5px] font-black leading-snug">
                {m.goal.focus ? `${m.goal.focus}を多めに。` : ""}
                {m.goal.stage.what}。
              </p>
              <p className="m-0 mt-1 text-[11.5px] font-bold text-[#3A3D55]">目標と前回の差がいちばん大きい教科を、多めにしています。範囲と目標点のはじめの印は、おすすめです（学年と時期、前回の点から）。決めるのは自分です。</p>
            </div>
          )}
        </>
      )}
      <div className="mt-3 text-right">
        {sure ? (
          <button type="button" onClick={() => close(false)} className="min-h-[36px] cursor-pointer rounded-full border-[1.5px] border-[#B3261E] bg-white px-3 text-[12px] font-black text-[#B3261E]">
            この目標を消す（もとにもどせません）
          </button>
        ) : (
          !over && (
            <button type="button" onClick={() => setSure(true)} className="min-h-[36px] cursor-pointer border-0 bg-transparent px-1 text-[12px] font-bold text-[#5A5D73] underline">
              この目標をやめる
            </button>
          )
        )}
      </div>
    </section>
  );
}

function LocalField({ k, rows = 2, max = 60, placeholder }: { k: string; rows?: number; max?: number; placeholder: string }) {
  const [v, setV] = useLocalText(k);
  return <textarea value={v} onChange={(e) => setV(e.target.value)} rows={rows} maxLength={max} placeholder={placeholder} className="mt-1 block w-full resize-none rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[14.5px] font-bold leading-snug" />;
}

const WOOP: { k: string; label: string; ask: string; eg: string; bg: string }[] = [
  { k: "wish", label: "① 願い", ask: "かなえたいことは？", eg: "例：学年末テストで、数学を80点にする", bg: "#DCE4FF" },
  { k: "outcome", label: "② いちばんいい結果", ask: "かなったら、どうなる？", eg: "例：数学がすきになる", bg: "#FFE45C" },
  { k: "obstacle", label: "③ じゃまになるもの", ask: "自分の中の、いちばんのじゃまは？", eg: "例：夜、スマホを見てしまう", bg: "#FFE1DB" },
  { k: "plan", label: "④ もし〜なら", ask: "じゃまが出たら、どうする？", eg: "例：もし夜9時になったら、スマホを居間に置いて、机にすわる", bg: "#D5F0E0" },
];

function WishList() {
  const [raw, setRaw] = useLocalText("wishes");
  const items = raw.split("\n").filter(Boolean);
  const [text, setText] = useState("");
  const add = () => {
    const v = text.trim();
    if (!v || items.length >= 10) return;
    setRaw([...items, v].join("\n"));
    setText("");
  };
  return (
    <section className={card}>
      <h2 className={h2}>かなったら、やりたいことリスト</h2>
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
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && add()} maxLength={30} placeholder="やりたいことを書く" aria-label="やりたいことを書く" className={`${field} min-w-0 flex-1`} />
        <button type="button" onClick={add} className={`${pill} min-h-[44px] rounded-[10px] bg-[#FFE45C] shadow-[2px_2px_0_#15172B]`}>
          足す
        </button>
      </div>
      <p className="m-0 mt-2 text-[11.5px] text-[#5A5D73]">名前・住所・電話番号は書かないでください。ここに書いたことは、この端末の中だけに残ります（10こまで）。</p>
    </section>
  );
}

export function Sakusen(p: RoomProps) {
  const { m, goal, saveGoal } = p;
  const [wish, setWish] = useLocalText("wish");
  const gauge = m.goal.rows.map((r) => ({ r, s: m.subjects.find((x) => x.name === r.subject), target: r.goal ?? r.hint })).filter((x) => x.s && x.target !== null && x.s.now !== null);
  return (
    <>
      <TeikiEditor {...p} />

      <section className={card}>
        <h2 className={h2}>入試の目標</h2>
        <p className={sub}>入試の日を入れると、カードの「あと何日」に出せます。定期テストと両方あるときは、カードで切りかえられます。</p>
        <div className="mt-3 flex flex-wrap items-end gap-2 rounded-[14px] border-2 border-[#15172B] bg-[#FFE1DB] p-3">
          <label className="grid gap-1 text-[12px] font-black">
            入試の日
            <input type="date" value={goal.examDay ?? ""} min={m.today} onChange={(e) => saveGoal({ ...goal, examDay: isYmd(e.target.value) ? e.target.value : null })} className={`${field} min-h-[44px]`} />
          </label>
          <label className="grid min-w-[180px] flex-1 gap-1 text-[12px] font-black">
            めざす学校（この端末の中だけに残ります）
            <input value={wish} onChange={(e) => setWish(e.target.value)} maxLength={30} placeholder="例：◯◯高校" className={`${field} min-h-[44px]`} />
          </label>
          {m.goal.examLeft !== null && m.goal.examLeft >= 0 && <span className={`${chip} bg-white`}>あと{m.goal.examLeft}日</span>}
        </div>
      </section>

      {gauge.length > 0 && (
        <section className={card}>
          <h2 className={h2}>目標までのゲージ</h2>
          <p className={sub}>色の棒は、単元模試のいちばん新しい点の平均です。点線は、テストの目標点です。</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {gauge.map(({ r, s, target }) => (
              <li key={r.subject} className="flex items-center gap-2.5">
                <Mark s={s ?? null} size={30} />
                <div className="relative h-[16px] flex-1 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-[#F1EFE6]">
                  <div className="h-full" style={{ width: `${s?.now ?? 0}%`, background: s?.color }} />
                  <div aria-hidden="true" className="absolute top-0 h-full border-l-2 border-dashed border-[#15172B]" style={{ left: `${target}%` }} />
                </div>
                <span className="w-[92px] flex-none text-right text-[12.5px] font-black">
                  {s?.now}% → {target}点
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={card}>
        <h2 className={h2}>到達シート</h2>
        <p className={sub}>4つを順に書きます。学期が変わったら、作り直しましょう。書いた文は、この端末の中だけに残ります。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {WOOP.map((w) => (
            <label key={w.k} className="block rounded-[14px] border-2 border-[#15172B] p-3" style={{ background: w.bg }}>
              <span className="block text-[13px] font-black">{w.label}</span>
              <span className="block text-[11.5px] font-bold text-[#3A3D55]">{w.ask}</span>
              <LocalField k={`woop.${w.k}`} placeholder={w.eg} />
            </label>
          ))}
        </div>
      </section>

      <WishList />

      <section className={card}>
        <h2 className={h2}>復習カレンダー（これから14日）</h2>
        <p className={sub}>
          つまずき図鑑のカードが、復習の日をむかえる枚数です。{m.goal.name && m.goal.left !== null ? `${m.goal.name}まで${m.goal.left}日なので、忘れかけた単元の思い出しクエストは、約${m.goal.gap}日あけて出しています。` : ""}
          「+3日」は、3日後のことです。
        </p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {m.tsumazuki.plan.map((n, day) => (
            <div key={day} className={`rounded-[10px] border-[1.5px] px-0.5 py-1.5 text-center ${n ? "border-[#15172B] bg-[#FFE45C]" : "border-[#D4D2C6] bg-white"}`}>
              <p className="m-0 whitespace-nowrap text-[10px] font-bold text-[#5A5D73]">{day === 0 ? "きょう" : `+${day}日`}</p>
              <p className="m-0 text-[15px] font-black leading-tight">{n ? `${n}枚` : "—"}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>週のふりかえり</h2>
        <p className={sub}>3つの問いに、ひとことずつ。書いた文は、この端末の中だけに残ります。</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {[
            ["good", "うまくいったこと", "例：単元模試で、関数の問題が解けた"],
            ["hard", "つまずいたこと", "例：理科の計算で、単位をまちがえた"],
            ["next", "来週、変えること", "例：理科は、朝のうちにやる"],
          ].map(([k, label, eg]) => (
            <label key={k} className="block rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3">
              <span className="block text-[13px] font-black">{label}</span>
              <LocalField k={`furikaeri.${k}`} rows={3} max={80} placeholder={eg} />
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
  /** 終わった集中の、合わせた分（記録に足す分） */
  minutes: number;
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
      return { ...s, preset: a.i, mode: "focus", left: PRESETS[a.i].focus * 60, endAt: null };
    case "tick": {
      if (s.endAt === null) return s;
      const left = Math.ceil((s.endAt - a.now) / 1000);
      if (left > 0) return left === s.left ? s : { ...s, left };
      // 区切りをこえた：集中 → 休けい → 集中 と、自動で進む
      const mode = s.mode === "focus" ? "rest" : "focus";
      const endAt = s.endAt + (mode === "focus" ? p.focus : p.rest) * 60_000;
      const ended = s.mode === "focus";
      return { ...s, mode, rounds: s.rounds + (ended ? 1 : 0), minutes: s.minutes + (ended ? p.focus : 0), endAt, left: Math.max(1, Math.ceil((endAt - a.now) / 1000)) };
    }
  }
}

function FocusTimer({ today }: { today: number }) {
  const [s, act] = useReducer(timerReducer, { preset: 0, mode: "focus", left: PRESETS[0].focus * 60, rounds: 0, minutes: 0, endAt: null });
  const running = s.endAt !== null;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => act({ t: "tick", now: Date.now() }), 250);
    return () => window.clearInterval(id);
  }, [running]);
  // 集中の1区切りが終わるたびに、その分を記録に足す（端末に置き、プラスルームの人はサーバーにも写る。数字だけ）
  const saved = useRef(0);
  useEffect(() => {
    if (s.minutes <= saved.current) return;
    const add = s.minutes - saved.current;
    saved.current = s.minutes;
    writeKey(FOCUS_KEY, JSON.stringify(addFocus(parseFocus(readKey(FOCUS_KEY)), jstDateKey(), add)));
  }, [s.minutes]);
  const p = PRESETS[s.preset];
  const all = (s.mode === "focus" ? p.focus : p.rest) * 60;
  const R = 62;
  const L = 2 * Math.PI * R;
  const tone = s.mode === "focus" ? "#1533B8" : "#11643A";
  return (
    <section className={card}>
      <h2 className={h2}>集中タイマー</h2>
      <p className={sub}>休けいの時間を、先に決めておくタイマーです。休けいを自分でその場で決めるより、つかれにくかったという研究があります。集中の1区切りが終わると、その時間が記録されます。</p>
      <div role="group" aria-label="時間のえらび方" className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === s.preset} disabled={running} onClick={() => act({ t: "preset", i })} className={`min-h-[40px] cursor-pointer rounded-full border-2 border-[#15172B] px-3.5 text-[13px] font-black disabled:opacity-60 ${i === s.preset ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}>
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
          <p className="m-0 text-center text-[12.5px] font-bold">きょうの集中：{hm(today)}</p>
        </div>
      </div>
    </section>
  );
}

export function Tools({ m, watch = null }: RoomProps & { watch?: WatchView | null }) {
  const r = m.report;
  const due = watchDue(watch);
  const planned = !!watch?.member && watch.kind === "plus" && !watch.paused && !!watch.plan;
  return (
    <>
      {/* タイマーが2つある（この部屋の集中タイマーと、自習室のタイマー）ので、見守りの予定がある人には、どちらが「入室」になるかを先に知らせる（2026-12-31） */}
      {due ? (
        <section className="rounded-[20px] border-2 border-[#15172B] bg-[#FFF6C4] p-4 shadow-[5px_5px_0_#15172B]">
          <h2 className={h2}>
            きょうの自習の予定（{due.start}〜{due.end}）は、自習室で
          </h2>
          <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed text-[#15172B]">おうちの人に届く「入室」は、自習室のタイマーで記録されます。下の「集中タイマー」では、入室になりません。</p>
          <div className="mt-3">
            <Link href={JISHU_FROM_PLUS} className={`${pill} bg-[#FFE45C] shadow-[2px_2px_0_#15172B]`}>
              自習室に入る →
            </Link>
          </div>
        </section>
      ) : planned ? (
        <p className="m-0 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3 py-2.5 text-[12.5px] font-bold leading-relaxed text-[#15172B]">
          おうちの人が決めた自習の予定（{watch?.plan}）の「入室」は、自習室のタイマーで記録されます。下の「集中タイマー」は、この部屋でひとりで使うタイマーです。
        </p>
      ) : null}
      <FocusTimer today={m.focus.today} />

      <section className={card}>
        <h2 className={h2}>アオハル自習室</h2>
        <p className={sub}>同じ時間に学習している人といっしょに、だまって集中する部屋です。声・映像・チャットはありません。「やること」を書いて「集中をはじめる」を押すと、25分のタイマーが動きます。</p>
        <div className="mt-3">
          <Link href={JISHU_FROM_PLUS} className={`${pill} bg-[#DCE4FF] shadow-[2px_2px_0_#15172B]`}>
            自習室に入る →
          </Link>
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>今週のまとめ</h2>
        <p className={sub}>
          {dayLabel(r.from)}（月）から、きょうまでの記録です。事実と数字だけを出します。
        </p>
        <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-3 text-[13.5px] leading-relaxed">
          <ul className="m-0 list-disc pl-5">
            <li>
              学習した日：{r.days}日{r.minutes > 0 ? `（集中タイマー 合わせて${hm(r.minutes)}）` : ""}
            </li>
            <li>
              読んだ授業：{r.readN}こ{r.read.length ? `（${r.read.join("、")}${r.readN > r.read.length ? " ほか" : ""}）` : ""}
            </li>
            <li>受けた単元模試・模試：{r.tests}回</li>
          </ul>
        </div>
        <p className={`${sub} mt-2`}>
          おうちの人が、メールアドレスを登録しているとき（申し込んでいるときも）は、この数（学習した日・読んだ授業・受けた回数・集中の時間）が、週に1回、おうちの人にメールで届きます。点数や、きみが書いた文は、届きません。
        </p>
        <WatchNoteView v={watch} className={`${sub} mt-2`} />
      </section>
    </>
  );
}
