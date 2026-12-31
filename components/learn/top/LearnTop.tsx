"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Avatar } from "@/components/jugyo/Avatar";
import { trackEvent } from "@/lib/analytics";
import type { TopBook, TopShelf } from "@/lib/learn/top";
import { useReadLog } from "@/lib/lecture/readLog";
import { OpenBook } from "./OpenBook";
import { Spines } from "./Spines";

// アオハルラーンの表紙の新しい形「開いている本棚」の、動くところ（2026-12-28）。考え方は lib/learn/top.ts の頭に書いてある。
//   1. 本棚（学年をえらぶ）＋単元の名前でさがす＋つづきから
//   2. えらんだ学年の棚（教科 → 単元）
//   3. 1冊ひらいてみる（OpenBook）
// えらんだ学年は、この端末にだけ覚える（いまの /learn の「学年→教科→単元」と同じ場所 aoharu.learn.picker）。名前や学校は聞かない。
// 読んだ単元の印は、この端末の記録（lib/lecture/readLog.ts）から。
// 値段・鍵・「有料」の絵は、この本棚には無い（単元は、どれもそのまま読めるので）。

const KEY = "aoharu.learn.picker";
const levelOf = (g: string): TopBook["level"] => (g.startsWith("小") ? "sho" : g.startsWith("中") ? "chu" : "ko");
const lectureUrl = (id: string) => `/learn/lecture/${id}`;
/** さがすときの文字のそろえ方（全角・半角、大文字・小文字、カタカナ・ひらがな） */
const fold = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

interface Hit {
  id: string;
  name: string;
  subject: string;
  color: string;
  grades: string[];
  key: string;
}

function useIndex(shelves: TopShelf[]): Hit[] {
  return useMemo(() => {
    const m = new Map<string, Hit>();
    for (const sh of shelves)
      for (const s of sh.subjects)
        for (const g of s.groups)
          for (const u of g.units) {
            const h = m.get(u.id);
            if (h) {
              if (!h.grades.includes(sh.grade)) h.grades.push(sh.grade);
              h.key += ` ${fold(sh.grade)}`;
            } else m.set(u.id, { id: u.id, name: u.name, subject: s.name, color: s.color, grades: [sh.grade], key: fold(`${u.name} ${s.name} ${g.title} ${sh.grade}`) });
          }
    return [...m.values()];
  }, [shelves]);
}
const gradeLabel = (g: string[]) => (g.length > 1 ? `${g[0]}〜${g[g.length - 1].replace(/^[小中]/, "")}` : (g[0] ?? ""));

function Search({ index }: { index: Hit[] }) {
  const [q, setQ] = useState("");
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hits = words.length ? index.filter((h) => words.every((w) => h.key.includes(w))).sort((a, b) => Number(fold(b.name).startsWith(words[0])) - Number(fold(a.name).startsWith(words[0]))) : [];
  return (
    <div className="relative">
      <label className="flex min-h-[54px] items-center gap-2.5 rounded-[16px] bg-white px-4 text-[#15172B] shadow-[0_6px_18px_rgba(8,16,72,.22)] focus-within:ring-4 focus-within:ring-[#FFE45C]">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="#1533B8" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M12.8 12.8 17 17" />
        </svg>
        <span className="sr-only">単元の名前でさがす</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="単元をさがす（例：一次関数）"
          autoComplete="off"
          enterKeyHint="search"
          className="min-w-0 flex-1 border-0 bg-transparent text-[16px] font-bold outline-none placeholder:font-bold placeholder:text-[#7A7D92]"
        />
      </label>
      {words.length > 0 && (
        <div role="region" aria-label="さがした結果" className="absolute inset-x-0 top-[60px] z-20 max-h-[330px] overflow-y-auto rounded-[16px] bg-white p-2 text-[#15172B] shadow-[0_14px_34px_rgba(8,16,72,.32)]">
          <p role="status" className="m-0 px-2 py-1 text-[12px] font-bold text-[#5A5D73]">
            {hits.length ? `${hits.length}冊` : "見つかりませんでした。短い言葉で、もう一度さがしてください"}
          </p>
          <ul className="m-0 list-none p-0">
            {hits.slice(0, 12).map((h) => (
              <li key={h.id}>
                <Link href={lectureUrl(h.id)} onClick={() => trackEvent("learn_top_unit", { unit: h.id, from: "search" })} className="flex min-h-[48px] items-center gap-2.5 rounded-[12px] px-2 text-[#15172B] no-underline hover:bg-[#EEF1FF]">
                  <span aria-hidden="true" className="h-8 w-[7px] flex-none rounded-[2px]" style={{ background: h.color }} />
                  <span className="min-w-0 flex-1 text-[15px] font-black leading-snug">{h.name}</span>
                  <span className="flex-none text-[12px] font-bold text-[#5A5D73]">
                    {gradeLabel(h.grades)}・{h.subject}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** 棚の幅と段の数。スマホは1列に3つ、パソコンは小学校を6つ・中学校を3つならべるので、別々に決める（足りない段は Spines の rowsFor で確かめた） */
const SIZE = {
  sho: { sp: { w: 104, rows: 4 }, pc: { w: 72, rows: 6 }, span: "" },
  chu: { sp: { w: 104, rows: 8 }, pc: { w: 160, rows: 5 }, span: "lg:col-span-2" },
  ko: { sp: { w: 330, rows: 8 }, pc: { w: 490, rows: 5 }, span: "col-span-3 lg:col-span-6" },
} as const;

function ShelfButton({ shelf, on, onPick }: { shelf: TopShelf; on: boolean; onPick: (g: string) => void }) {
  const size = SIZE[levelOf(shelf.grade)];
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${shelf.grade}の棚（${shelf.n}単元）をひらく`}
      onClick={() => onPick(shelf.grade)}
      className={`group block w-full cursor-pointer rounded-[14px] border-2 px-2 pb-2 pt-1.5 text-left transition duration-150 motion-safe:hover:-translate-y-0.5 ${on ? "border-[#15172B] bg-[#FFE45C]" : "border-transparent bg-white hover:border-[#1533B8]"} ${size.span}`}
    >
      <span className="flex items-baseline justify-between px-0.5">
        <span className="text-[17px] font-black leading-tight text-[#15172B] sm:text-[19px]">{shelf.grade}</span>
        <span className="text-[11.5px] font-bold tabular-nums text-[#5A5D73]">{shelf.n}</span>
      </span>
      <Spines subjects={shelf.subjects} w={size.sp.w} rows={size.sp.rows} className="mt-1 block lg:hidden" />
      <Spines subjects={shelf.subjects} w={size.pc.w} rows={size.pc.rows} className="mt-1 hidden lg:block" />
    </button>
  );
}

function Shelf({ shelf, readIds, from }: { shelf: TopShelf; readIds: Record<string, number>; from: (unit: string, where: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const readN = shelf.subjects.reduce((a, s) => a + s.groups.reduce((b, g) => b + g.units.filter((u) => readIds[u.id]).length, 0), 0);
  const list = (units: { id: string; name: string }[], color: string) => (
    <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 lg:grid-cols-4">
      {units.map((u) => (
        <li key={u.id}>
          <Link
            href={lectureUrl(u.id)}
            onClick={() => from(u.id, "shelf")}
            className="relative flex h-full min-h-[56px] items-center gap-1.5 overflow-hidden rounded-[4px_12px_12px_4px] bg-white py-2 pl-4 pr-2.5 text-[14px] font-black leading-snug text-[#15172B] no-underline shadow-[0_2px_6px_rgba(21,23,43,.1)] transition hover:shadow-[0_5px_14px_rgba(21,23,43,.18)] motion-safe:hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[7px]" style={{ background: color }} />
            <span className="min-w-0 flex-1">{u.name}</span>
            {readIds[u.id] ? (
              <span className="flex-none text-[11px] font-black text-[#11643A]">
                <span aria-hidden="true">✓</span>
                <span className="sr-only">読みました</span>
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 id="tana-h" className="m-0 text-[24px] font-black leading-tight sm:text-[28px]">
          {shelf.grade}の棚
          <span className="ml-2 text-[14px] font-bold text-[#5A5D73]">
            {shelf.n}単元{readN ? `（読んだ ${readN}）` : ""}
          </span>
        </h2>
        <a href="#hondana" className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-4">
          学年をかえる
        </a>
      </div>
      {shelf.today && (
        <Link href={lectureUrl(shelf.today.id)} onClick={() => from(shelf.today!.id, "today")} className="mt-2 flex min-h-[60px] items-center gap-3 rounded-[16px] bg-[#FFE45C] px-4 py-2.5 text-[#15172B] no-underline shadow-[0_3px_0_#D9BE2E]">
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-black">まよったら、きょうの1冊</span>
            <span className="block text-[17px] font-black leading-snug">
              {shelf.today.name}
              <span className="ml-1.5 text-[12.5px] font-bold">{shelf.today.subject}</span>
            </span>
          </span>
          <span aria-hidden="true" className="flex-none text-[18px] font-black">
            →
          </span>
        </Link>
      )}
      <ul className="m-0 mt-3 grid list-none gap-2 p-0">
        {shelf.subjects.map((s) => {
          const on = open === s.name;
          const id = `tana-${s.name}`;
          const many = s.groups.length > 1;
          return (
            <li key={s.name} className="rounded-[16px] bg-[#EFEADB]">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={id}
                onClick={() => {
                  setOpen(on ? null : s.name);
                  if (!on) trackEvent("learn_top_subject", { grade: shelf.grade, subject: s.name });
                }}
                className="flex min-h-[58px] w-full cursor-pointer items-center gap-3 rounded-[16px] border-0 bg-transparent px-4 text-left"
              >
                <span aria-hidden="true" className="h-9 w-[10px] flex-none rounded-[2px]" style={{ background: s.color }} />
                <span className="flex-none text-[17px] font-black text-[#15172B]">{s.name}</span>
                <span className="flex-none text-[12.5px] font-bold text-[#5A5D73]">{s.n}</span>
                <span aria-hidden="true" className="ml-1 hidden min-w-0 flex-1 overflow-hidden sm:block">
                  <Spines subjects={[s]} w={820} rows={1} />
                </span>
                <span aria-hidden="true" className={`ml-auto flex-none text-[18px] font-black text-[#1533B8] transition-transform ${on ? "rotate-90" : ""}`}>
                  ›
                </span>
              </button>
              {on && (
                <div id={id} className="px-3 pb-3">
                  {many
                    ? s.groups.map((g) => (
                        <details key={g.title} className="group mb-2 rounded-[12px] bg-[#F7F4EA] last:mb-0">
                          <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-2 px-3 text-[15px] font-black [&::-webkit-details-marker]:hidden">
                            {g.title}
                            <span className="text-[12px] font-bold text-[#5A5D73]">{g.units.length}</span>
                            <span aria-hidden="true" className="ml-auto text-[16px] font-black text-[#1533B8] transition-transform group-open:rotate-90">
                              ›
                            </span>
                          </summary>
                          <div className="px-2 pb-2">{list(g.units, s.color)}</div>
                        </details>
                      ))
                    : list(s.groups[0].units, s.color)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LearnTop({
  shelves,
  books,
  figures,
  units,
  place,
  after,
}: {
  shelves: TopShelf[];
  books: TopBook[];
  /** books と同じ順の、図（サーバーで描いたもの） */
  figures: ReactNode[];
  units: number;
  /** 計測の印（v2_preview・live） */
  place: string;
  /** 本棚のすぐ下（「1冊、ひらいてみる」の前）に置くもの。アオハル プラスルームの公開のあとの、とびらへの入口 */
  after?: ReactNode;
}) {
  const [grade, setGrade] = useState<string | null>(null);
  const [level, setLevel] = useState<TopBook["level"]>("chu");
  const tana = useRef<HTMLElement>(null);
  const index = useIndex(shelves);
  const log = useReadLog();
  const last = log.last ? index.find((h) => h.id === log.last) : undefined;
  const shelf = shelves.find((s) => s.grade === grade);

  // 前にえらんだ学年を、一度だけ戻す（この端末の中だけ。棚は開くが、画面は動かさない）
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as { grade?: string } | null;
      if (v?.grade && shelves.some((s) => s.grade === v.grade)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- 保存した選択を一度だけ戻す
        setGrade(v.grade);
        setLevel(levelOf(v.grade));
      }
    } catch {}
  }, [shelves]);

  const pick = (g: string) => {
    setGrade(g);
    setLevel(levelOf(g));
    trackEvent("learn_top_grade", { grade: g, place });
    try {
      localStorage.setItem(KEY, JSON.stringify({ grade: g, subject: "", unit: "" }));
    } catch {}
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => tana.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }));
  };
  const from = (unit: string, where: string) => trackEvent("learn_top_unit", { unit, from: where });

  return (
    <>
      {/* 1. 本棚：棚そのものが、学年をえらぶボタン */}
      <section aria-labelledby="top-h" className="relative rounded-[28px] bg-[#1533B8] px-4 pb-4 pt-6 text-white sm:px-8 sm:pb-8 sm:pt-9 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10">
        <div>
          <p className="m-0 text-[13px] font-black tracking-[0.08em] text-[#FFE45C]">アオハルラーン</p>
          <h1 id="top-h" className="m-0 mt-1.5 text-[31px] font-black leading-[1.32] sm:text-[42px]">
            きょうは、
            <br />
            どの1冊を<span className="whitespace-nowrap">開く？</span>
          </h1>
          <p className="m-0 mt-2.5 text-[14.5px] font-bold leading-[1.8] text-[#DDE3FA] sm:text-[15.5px]">
            小1から高校まで、{units}単元。
            <br />
            登録しなくても、そのまま読めます。
          </p>
          <div className="mt-4">
            <Search index={index} />
          </div>
          {last && (
            <Link href={lectureUrl(last.id)} onClick={() => from(last.id, "resume")} className="mt-3 flex min-h-[56px] items-center gap-3 rounded-[16px] bg-[#FFE45C] px-4 text-[#15172B] no-underline">
              <span className="rounded-full bg-[#15172B] px-2.5 py-1 text-[11.5px] font-black text-white">つづきから</span>
              <span className="min-w-0 flex-1 text-[15.5px] font-black leading-snug">{last.name}</span>
              <span aria-hidden="true" className="font-black">
                →
              </span>
            </Link>
          )}
          <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#C9D2F7]">無料で使えます（一部の機能は有料）。</p>
        </div>

        <div id="hondana" className="relative mt-12 scroll-mt-14 lg:mt-7">
          {/* 棚の上の案内役（授業に出てくるキャラクター） */}
          <div aria-hidden="true" className="absolute -top-[34px] left-5 flex gap-1.5">
            <Avatar look="chapi" size={40} />
            <Avatar look="minori" size={40} />
            <Avatar look="tokiwa" size={40} />
          </div>
          <p className="absolute -top-[17px] right-5 z-10 m-0 rounded-[8px] border-2 border-[#15172B] bg-[#FFE45C] px-3 py-1 text-[13px] font-black text-[#15172B]">ひらいています</p>
          <div className="relative overflow-hidden rounded-[20px] bg-[#F3ECD6] p-2.5 pt-5 text-[#15172B] sm:p-4 sm:pt-6">
            <p className="sr-only">学年をえらぶと、その学年の棚がひらきます</p>
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 lg:grid-cols-6">
              {shelves.map((x) => (
                <ShelfButton key={x.grade} shelf={x} on={grade === x.grade} onPick={pick} />
              ))}
            </div>
            {/* はじめに、扉がひらく（飾り。動きをへらす設定の人には出さない） */}
            <span aria-hidden="true" className="lt-door lt-door-l" />
            <span aria-hidden="true" className="lt-door lt-door-r" />
          </div>
        </div>
      </section>

      {/* 2. えらんだ学年の棚 */}
      {shelf && (
        <section ref={tana} id="tana" aria-labelledby="tana-h" className="mt-10 scroll-mt-4">
          <Shelf key={shelf.grade} shelf={shelf} readIds={log.read} from={from} />
        </section>
      )}

      {after}

      {/* 3. 1冊ひらいてみる */}
      <OpenBook books={books} figures={figures} level={level} onLevel={setLevel} />
    </>
  );
}
