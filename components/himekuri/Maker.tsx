"use client";

import { useEffect, useMemo, useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import { trackEvent } from "@/lib/analytics";
import { HIMEKURI_EVENTS, HIMEKURI_HOLIDAYS, HIMEKURI_HOLIDAYS_UNTIL, type HimekuriQ } from "@/lib/himekuri";
import { qrMatrix, qrPath } from "@/lib/qr";

// 日めくりカウントダウンメーカー（2026-12-20 第5便 K4）。
// 目標の日・数え方・何日前から・紙の使い方・1日1問の学年をえらぶと、「あと何日」の日めくりができる。印刷は window.print()。
// えらんだ内容は、この端末の中にだけ残す（localStorage）。自由に書いた題も、どこにも送らない。名前や学校名は聞かない。

const KEY = "aoharu_himekuri_v1";
const WD = ["日", "月", "火", "水", "木", "金", "土"];
const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dateText = (s: string) => {
  const d = parse(s);
  return `${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）`;
};

export interface Preset {
  key: string;
  label: string;
  /** YYYY-MM-DD */
  date: string;
  /** えらぶ欄に出す名前（例：千葉県の公立高校 学力検査 2月16日） */
  name: string;
}
interface Grade {
  key: string;
  label: string;
}
type Mode = "every" | "school";
type Back = 10 | 20 | 30 | 50 | 100 | 0; // 0 = きょうから全部
type Up = 1 | 2 | 4;
interface Saved {
  ev: string;
  custom: string;
  date: string;
  mode: Mode;
  back: Back;
  up: Up;
  grade: string;
  over: Record<string, boolean>;
}
export interface Day {
  date: string;
  n: number;
}

const MAX_ALL = 200;

/** 数える日（古い順）と、目標の日（n=0）。over は手でえらんだ日（true＝数える、false＝のぞく） */
export function buildDays(target: string, today: string, mode: Mode, back: Back, over: Record<string, boolean>): Day[] {
  if (!target) return [];
  const T = parse(target);
  const t0 = parse(today);
  if (Number.isNaN(T.getTime()) || T < t0) return [];
  const limit = back === 0 ? MAX_ALL : back;
  const days: string[] = [];
  for (let d = addDays(T, -1); d >= t0 && days.length < limit; d = addDays(d, -1)) {
    const s = ymd(d);
    const auto = mode === "every" || !(d.getDay() === 0 || d.getDay() === 6 || HIMEKURI_HOLIDAYS[s]);
    if (over[s] ?? auto) days.push(s);
  }
  days.reverse();
  return [...days.map((date, i) => ({ date, n: days.length - i })), { date: target, n: 0 }];
}

function Qr({ url, size }: { url: string; size: string }) {
  const m = useMemo(() => qrMatrix(url), [url]);
  if (!m) return null;
  const n = m.length + 8;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`-4 -4 ${n} ${n}`} style={{ width: size, height: size, flexShrink: 0 }} role="img" aria-label="この問いの図解の QR コード" shapeRendering="crispEdges">
      <rect x={-4} y={-4} width={n} height={n} fill="#fff" />
      <path d={qrPath(m)} fill="#000" />
    </svg>
  );
}

/** 1日ぶんのカード。大きさは入れものにまかせる（cqw・cqh で字の大きさを決める） */
export function HimekuriCard({ day, label, day0, q, prev, up }: { day: Day; label: string; day0: string; q?: HimekuriQ; prev?: HimekuriQ; up: Up }) {
  const digits = String(day.n).length;
  const numSize = `min(${up === 2 ? 46 : 36}cqh, ${digits >= 3 ? 27 : digits === 2 ? 40 : 60}cqw)`;
  return (
    <div style={{ containerType: "size", width: "100%", height: "100%" }} className="bg-white text-[#15172B]">
      <div className="flex h-full flex-col" style={{ padding: "3.5cqh 5cqw" }}>
        <div className="flex flex-wrap items-baseline justify-between" style={{ columnGap: "2cqw" }}>
          <p className="m-0 min-w-0 font-black" style={{ fontSize: "min(6cqh, 8cqw)", lineHeight: 1.2 }}>
            {label}
          </p>
          <p className="m-0 shrink-0 font-bold" style={{ fontSize: "min(3.6cqh, 5cqw)" }}>
            {dateText(day.date)}
          </p>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          {day.n > 0 ? (
            <div className="flex items-baseline justify-center" style={{ gap: "2.5cqw" }}>
              <span className="font-black" style={{ fontSize: "min(7cqh, 9cqw)" }}>
                あと
              </span>
              <span className="font-black" style={{ fontSize: numSize, lineHeight: 1, letterSpacing: "-0.02em" }}>
                {day.n}
              </span>
              <span className="font-black" style={{ fontSize: "min(7cqh, 9cqw)" }}>
                日
              </span>
            </div>
          ) : (
            <span className="text-center font-black" style={{ fontSize: "min(13cqh, 13cqw)", lineHeight: 1.3 }}>
              {day0}
            </span>
          )}
        </div>
        {(q || prev) && (
          <div className="border-t-[1.5px] border-[#15172B]" style={{ paddingTop: "1.4cqh" }}>
            {q && (
              <div className="flex items-end justify-between" style={{ gap: "2cqw" }}>
                <div className="min-w-0">
                  <p className="m-0 font-black" style={{ fontSize: "min(2.5cqh, 3.4cqw)" }}>
                    きょうの1問
                    <span className="font-bold" style={{ marginLeft: "1.5cqw" }}>
                      <Rich text={q.from} />
                    </span>
                  </p>
                  <p className="m-0 font-bold" style={{ fontSize: "min(3.3cqh, 4.4cqw)", lineHeight: 1.7 }}>
                    <Rich text={q.q} />
                  </p>
                </div>
                {up !== 4 && <Qr url={`https://app.bluespring.co.jp/learn/lecture/${q.unit}`} size="min(11cqh, 15cqw)" />}
              </div>
            )}
            {prev && (
              <p className="m-0" style={{ fontSize: "min(2.4cqh, 3.3cqw)", lineHeight: 1.7, marginTop: "0.6cqh" }}>
                <b>きのうの答え：</b>
                <Rich text={prev.a} />
              </p>
            )}
          </div>
        )}
        <p className="m-0 text-[#3A3D55]" style={{ fontSize: "min(1.7cqh, 2.4cqw)", marginTop: "1cqh" }}>
          アオハルラーン　app.bluespring.co.jp/learn/himekuri{q && up !== 4 ? "　／　QR：きょうの1問の図解" : ""}
        </p>
      </div>
    </div>
  );
}

const sel = "min-h-[48px] w-full rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-bold text-[#15172B]";
const chip = (on: boolean) => `min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black ${on ? "bg-[#FFE45C]" : "bg-white"}`;
// 画面の見本のたてよこ（A4 のふち 8mm をのぞいた 194×279mm を、1・2・4つに分けた形）
const RATIO: Record<Up, string> = { 1: "194 / 279", 2: "194 / 139.5", 4: "97 / 139.5" };

export function HimekuriMaker({ presets, grades }: { presets: Preset[]; grades: Grade[] }) {
  const [today, setToday] = useState("");
  const [ev, setEv] = useState("sotsugyo");
  const [custom, setCustom] = useState("");
  const [date, setDate] = useState("");
  const [mode, setMode] = useState<Mode>("school");
  const [back, setBack] = useState<Back>(30);
  const [up, setUp] = useState<Up>(1);
  const [grade, setGrade] = useState("");
  const [over, setOver] = useState<Record<string, boolean>>({});
  const [qs, setQs] = useState<HimekuriQ[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [offFrom, setOffFrom] = useState("");
  const [offTo, setOffTo] = useState("");

  useEffect(() => {
    setToday(ymd(new Date()));
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Saved> | null;
      if (s) {
        if (typeof s.ev === "string") setEv(s.ev);
        if (typeof s.custom === "string") setCustom(s.custom.slice(0, 16));
        if (typeof s.date === "string") setDate(s.date);
        if (s.mode === "every" || s.mode === "school") setMode(s.mode);
        if ([10, 20, 30, 50, 100, 0].includes(s.back as number)) setBack(s.back as Back);
        if ([1, 2, 4].includes(s.up as number)) setUp(s.up as Up);
        if (typeof s.grade === "string") setGrade(s.grade);
        if (s.over && typeof s.over === "object") setOver(s.over);
      }
    } catch {
      /* 保存が読めないときは、はじめの状態で始める */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ ev, custom, date, mode, back, up, grade, over } satisfies Saved));
    } catch {
      /* 保存できない端末では、そのまま使う */
    }
  }, [loaded, ev, custom, date, mode, back, up, grade, over]);
  useEffect(() => {
    if (!grade) {
      setQs([]);
      return;
    }
    let live = true;
    fetch(`/learn/himekuri/q/${grade}`)
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((j: { items?: HimekuriQ[] }) => {
        if (live) setQs(j.items ?? []);
      })
      .catch(() => {
        if (live) setQs([]);
      });
    return () => {
      live = false;
    };
  }, [grade]);

  const event = HIMEKURI_EVENTS.find((e) => e.key === ev) ?? HIMEKURI_EVENTS[0];
  const label = ev === "custom" ? custom.trim() || "その日まで" : event.label;
  const days = useMemo(() => (today ? buildDays(date, today, mode, back, over) : []), [date, today, mode, back, over]);
  const first = days[0]?.date;
  // えらべる日の一覧（最初のカードの日から、目標の日の前の日まで）
  const span = useMemo(() => {
    if (!first || !date) return [] as { date: string; on: boolean; n?: number; holiday?: string }[];
    const on = new Map(days.map((d) => [d.date, d.n]));
    const out: { date: string; on: boolean; n?: number; holiday?: string }[] = [];
    for (let d = parse(first); ymd(d) < date; d = addDays(d, 1)) {
      const s = ymd(d);
      out.push({ date: s, on: on.has(s), n: on.get(s), holiday: HIMEKURI_HOLIDAYS[s] });
    }
    return out;
  }, [days, first, date]);
  const withQ = (i: number) => ({ q: days[i].n > 0 ? qs[i] : undefined, prev: i > 0 ? qs[i - 1] : undefined });
  const pages: Day[][] = [];
  for (let i = 0; i < days.length; i += up) pages.push(days.slice(i, i + up));
  const max = today ? ymd(addDays(parse(today), 400)) : undefined;
  const print = () => {
    trackEvent("himekuri_print", { ev, mode, up: String(up), days: String(days.length), grade: grade || "none" });
    window.print();
  };

  return (
    <>
      {/* 印刷のときだけ使う紙の決まり（A4・ふちは8mm）。このページを開いているあいだだけ効く */}
      <style>{`@media print { @page { size: A4 portrait; margin: 8mm; } .hk-page { height: 279mm; break-after: page; display: grid; gap: 0; } .hk-page:last-child { break-after: auto; } .hk-page.up1 { grid-template: 1fr / 1fr; } .hk-page.up2 { grid-template: 1fr 1fr / 1fr; } .hk-page.up4 { grid-template: 1fr 1fr / 1fr 1fr; } .hk-cell { overflow: hidden; } .hk-page.up2 .hk-cell, .hk-page.up4 .hk-cell { outline: 0.3mm dashed #999; outline-offset: -0.15mm; } }`}</style>

      <div className="print:hidden">
        <section className="rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
          <h2 className="m-0 text-[17px] font-black">1　何の日まで？</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {HIMEKURI_EVENTS.map((e) => (
              <button key={e.key} type="button" onClick={() => setEv(e.key)} aria-pressed={ev === e.key} className={chip(ev === e.key)}>
                {e.key === "custom" ? "自分で書く" : e.label}
              </button>
            ))}
          </div>
          {ev === "custom" && (
            <label className="mt-3 block text-[13px] font-bold text-[#3A3D55]">
              カードの上に出す文（16文字まで。例：6年2組 卒業まで）
              <input type="text" value={custom} maxLength={16} onChange={(e) => setCustom(e.target.value)} className={`${sel} mt-1`} />
              <span className="mt-1 block text-[12px] font-normal">書いた文は、この端末の中だけで使います。どこにも送りません。</span>
            </label>
          )}
          <label className="mt-3 block text-[13px] font-bold text-[#3A3D55]">
            その日（卒業式・入試・テストの日）
            <input type="date" value={date} min={today || undefined} max={max} onChange={(e) => { setDate(e.target.value); setOver({}); }} className={`${sel} mt-1`} />
          </label>
          {presets.length > 0 && (
            <label className="mt-3 block text-[13px] font-bold text-[#3A3D55]">
              試験の日からえらぶ（公式の資料で確かめた日）
              <select
                value=""
                onChange={(e) => {
                  const p = presets.find((x) => x.key === e.target.value);
                  if (!p) return;
                  setDate(p.date);
                  setOver({});
                  setEv(p.key === "kyotsu" ? "kyotsu" : "nyushi");
                }}
                className={`${sel} mt-1`}
              >
                <option value="">えらぶと、日が入ります</option>
                {presets.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </section>

        <section className="mt-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
          <h2 className="m-0 text-[17px] font-black">2　数え方と、紙の使い方</h2>
          <p className="m-0 mt-2 text-[13px] font-bold text-[#3A3D55]">数え方</p>
          <div className="mt-1 flex flex-wrap gap-2">
            <button type="button" onClick={() => { setMode("school"); setOver({}); }} aria-pressed={mode === "school"} className={chip(mode === "school")}>
              学校のある日だけ（土日・祝日をのぞく）
            </button>
            <button type="button" onClick={() => { setMode("every"); setOver({}); }} aria-pressed={mode === "every"} className={chip(mode === "every")}>
              毎日
            </button>
          </div>
          <p className="m-0 mt-3 text-[13px] font-bold text-[#3A3D55]">何日前から作る？</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {([10, 20, 30, 50, 100, 0] as Back[]).map((b) => (
              <button key={b} type="button" onClick={() => setBack(b)} aria-pressed={back === b} className={chip(back === b)}>
                {b === 0 ? "きょうから全部" : `あと${b}日から`}
              </button>
            ))}
          </div>
          <p className="m-0 mt-3 text-[13px] font-bold text-[#3A3D55]">A4の紙1枚に</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {([1, 2, 4] as Up[]).map((u) => (
              <button key={u} type="button" onClick={() => setUp(u)} aria-pressed={up === u} className={chip(up === u)}>
                {u === 1 ? "1日ぶん（大きく）" : `${u}日ぶん（切って使う）`}
              </button>
            ))}
          </div>
          <label className="mt-3 block text-[13px] font-bold text-[#3A3D55]">
            1日1問をつける（その学年の確認の問いが、1日に1問ずつ入ります）
            <select value={grade} onChange={(e) => setGrade(e.target.value)} className={`${sel} mt-1`}>
              <option value="">つけない</option>
              {grades.map((g) => (
                <option key={g.key} value={g.key}>
                  {g.label}の問い
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="mt-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4" aria-live="polite">
          <h2 className="m-0 text-[17px] font-black">3　できあがり</h2>
          {days.length === 0 ? (
            <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#3A3D55]">{date && today && date < today ? "その日は、もう過ぎています。きょうより先の日をえらんでください。" : "「その日」をえらぶと、ここに日めくりができます。"}</p>
          ) : (
            <>
              <p className="m-0 mt-2 text-[15px] font-bold leading-relaxed">
                {dateText(days[0].date)}の「あと{days[0].n}日」から、{dateText(date)}の当日まで、{days.length}日ぶん（A4で{pages.length}枚）です。
              </p>
              <button type="button" onClick={print} className="mt-3 min-h-[52px] w-full rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[16px] font-black text-[#15172B]">
                印刷する・PDFで保存する
              </button>
              <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#3A3D55]">印刷の画面で、用紙は A4、倍率は100%（「用紙に合わせる」はオフ）にしてください。</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[0, days.length - 1].filter((i, k, a) => a.indexOf(i) === k).map((i) => (
                  <div key={days[i].date} className="overflow-hidden rounded-[10px] border-[1.5px] border-[#15172B]" style={{ aspectRatio: RATIO[up] }}>
                    <HimekuriCard day={days[i]} label={label} day0={event.day0} up={up} {...withQ(i)} />
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        {span.length > 0 && (
          <section className="mt-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
            <h2 className="m-0 text-[15px] font-black">数える日を直す</h2>
            <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
              日をおすと、数える・のぞくが切りかわります（学校の休みの日、土曜授業の日など）。黄色が数える日です。
              {date > HIMEKURI_HOLIDAYS_UNTIL ? " 祝日は2027年5月までしか入っていません。それより先の祝日は、自分でのぞいてください。" : ""}
            </p>
            <div className="mt-2 flex flex-wrap items-end gap-2 rounded-[12px] bg-[#F7F6F1] p-2.5">
              <label className="text-[12px] font-bold text-[#3A3D55]">
                まとめてのぞく（冬休みなど）
                <span className="mt-1 flex flex-wrap items-center gap-1.5">
                  <input type="date" aria-label="のぞく期間のはじめ" value={offFrom} min={today || undefined} max={date || undefined} onChange={(e) => setOffFrom(e.target.value)} className="min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-bold" />
                  <span>から</span>
                  <input type="date" aria-label="のぞく期間のおわり" value={offTo} min={offFrom || today || undefined} max={date || undefined} onChange={(e) => setOffTo(e.target.value)} className="min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-bold" />
                  <span>まで</span>
                </span>
              </label>
              <button
                type="button"
                disabled={!offFrom || !offTo || offFrom > offTo}
                onClick={() => {
                  const add: Record<string, boolean> = {};
                  for (let d = parse(offFrom), k = 0; ymd(d) <= offTo && k < 120; d = addDays(d, 1), k++) if (ymd(d) !== date) add[ymd(d)] = false;
                  setOver((o) => ({ ...o, ...add }));
                }}
                className="min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] disabled:opacity-40"
              >
                この期間をのぞく
              </button>
              {Object.keys(over).length > 0 && (
                <button type="button" onClick={() => setOver({})} className="min-h-[44px] px-2 text-[12.5px] font-bold text-[#1533B8] underline underline-offset-2">
                  直したところを元にもどす
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {span.map((d) => (
                <button key={d.date} type="button" onClick={() => setOver((o) => ({ ...o, [d.date]: !d.on }))} aria-pressed={d.on} title={d.holiday} className={`min-h-[44px] min-w-[64px] rounded-[10px] border-[1.5px] px-1.5 text-[12px] font-bold leading-tight ${d.on ? "border-[#15172B] bg-[#FFE45C] text-[#15172B]" : "border-[#C9C6B4] bg-white text-[#8A8C9E]"}`}>
                  <span className="block">{dateText(d.date).replace("（", " ").replace("）", "")}</span>
                  <span className="block text-[11px]">{d.on ? `あと${d.n}日` : (d.holiday ?? "のぞく")}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 印刷のときだけ：日めくりの紙 */}
      <div className="hidden print:block">
        {pages.map((pg, pi) => (
          <div key={pg[0].date} className={`hk-page up${up}`}>
            {pg.map((d, k) => (
              <div key={d.date} className="hk-cell">
                <HimekuriCard day={d} label={label} day0={event.day0} up={up} {...withQ(pi * up + k)} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
