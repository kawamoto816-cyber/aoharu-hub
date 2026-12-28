"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Avatar } from "@/components/jugyo/Avatar";
import { Rich } from "@/components/lecture/Rich";
import { Haru } from "@/components/oshieru/Haru";
import { trackEvent } from "@/lib/analytics";
import type { TopBook } from "@/lib/learn/top";

// 「1冊、ひらいてみる」：本物の教材を、表紙のページの上でそのまま動かす（2026-12-28）。
// しおり（5つ）：見る（図）→ 聞く（声）→ とく（1問）→ 戻る（さかのぼる道）→ 教える（AIの生徒ハル）。
// 中身は、単元のページ・声の授業・さかのぼりのデータと同じもの（lib/learn/top.ts の topBooks）。登録もログインも要らない。
// 声は、押したときだけ鳴らす。鳴らせないとき（音のファイルが読めない・消音の端末）は、字幕だけで先へ進む。

const TABS = [
  { key: "miru", name: "見る" },
  { key: "kiku", name: "聞く" },
  { key: "toku", name: "とく" },
  { key: "modoru", name: "戻る" },
  { key: "oshieru", name: "教える" },
] as const;
type Tab = (typeof TABS)[number]["key"];

const LEVELS: { key: TopBook["level"]; name: string }[] = [
  { key: "sho", name: "小学校" },
  { key: "chu", name: "中学校" },
  { key: "ko", name: "高校" },
];
const go = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-5 text-[15px] font-black no-underline";

function Kiku({ book }: { book: TopBook }) {
  const [at, setAt] = useState<number | null>(null);
  const [shown, setShown] = useState(1);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const a = audio.current;
    if (a) {
      a.onended = null;
      a.onerror = null;
      a.pause();
    }
    setAt(null);
  }, []);
  useEffect(() => stop, [stop]);
  const play = (i: number) => {
    if (i >= book.lines.length) {
      stop();
      return;
    }
    setAt(i);
    setShown((n) => Math.max(n, i + 1));
    const a = (audio.current ??= new Audio());
    let moved = false;
    const next = () => {
      if (moved) return;
      moved = true;
      timer.current = setTimeout(() => play(i + 1), 260);
    };
    a.onended = next;
    // 音が出せないときは、読むのにかかるくらいの時間だけ待って、次の字幕へ
    const bySub = () => {
      if (moved) return;
      a.onended = null;
      a.onerror = null;
      moved = true;
      timer.current = setTimeout(() => play(i + 1), Math.min(6500, 900 + book.lines[i].text.length * 75));
    };
    a.onerror = bySub;
    a.src = book.lines[i].src;
    a.play().catch(bySub);
  };
  const on = at !== null;
  return (
    <div>
      <ol className="m-0 grid list-none gap-2.5 p-0">
        {book.lines.slice(0, shown).map((l, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <Avatar look={l.look} size={42} talking={at === i} />
            <p className={`m-0 min-w-0 flex-1 rounded-[4px_16px_16px_16px] px-3.5 py-2.5 text-[14.5px] leading-[1.8] transition-colors ${at === i ? "bg-[#FFF3B0]" : "bg-[#F3F0E6]"}`}>
              <span className="block text-[11.5px] font-black text-[#5A5D73]">{l.name}</span>
              <Rich text={l.text} />
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (on) stop();
            else {
              setShown(1);
              trackEvent("learn_top_book", { tab: "kiku_play", level: book.level });
              play(0);
            }
          }}
          className={`${go} cursor-pointer border-0 bg-[#1533B8] text-white`}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            {on ? <path d="M3 3h10v10H3z" /> : <path d="M4 2.5v11l9-5.5z" />}
          </svg>
          {on ? "とめる" : shown > 1 ? "もう一度きく" : "声できく"}
        </button>
        <span className="text-[11.5px] text-[#5A5D73]">{book.credit}</span>
      </div>
    </div>
  );
}

function Toku({ book, onBack }: { book: TopBook; onBack: () => void }) {
  const [pick, setPick] = useState<string | null>(null);
  const q = book.question;
  const ok = pick === q.answer;
  return (
    <div>
      <p className="m-0 text-[17px] font-black leading-[1.75]">
        <Rich text={q.q} />
      </p>
      <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
        {q.choices.map((c, i) => {
          const chosen = pick === c;
          const right = pick !== null && c === q.answer;
          return (
            <li key={c}>
              <button
                type="button"
                disabled={pick !== null}
                onClick={() => {
                  setPick(c);
                  trackEvent("learn_top_book", { tab: "toku_answer", level: book.level, ok: c === q.answer ? "1" : "0" });
                }}
                className={`flex min-h-[56px] w-full items-center gap-3 rounded-[14px] border-2 px-3.5 py-2.5 text-left text-[15px] font-bold leading-snug text-[#15172B] ${pick === null ? "cursor-pointer border-[#C9CEE8] bg-white hover:border-[#1533B8] hover:bg-[#EEF1FF]" : right ? "border-[#1C8A4E] bg-[#E7F6EC]" : chosen ? "border-[#D14B3C] bg-[#FDECEA]" : "border-[#E3E0D4] bg-white opacity-60"}`}
              >
                <span aria-hidden="true" className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-[14px] font-black ${right ? "bg-[#1C8A4E] text-white" : chosen ? "bg-[#D14B3C] text-white" : "bg-[#EEF1FF] text-[#1533B8]"}`}>
                  {right ? "○" : chosen ? "×" : "アイウエ"[i]}
                </span>
                <span className="min-w-0 flex-1">
                  <Rich text={c} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {pick !== null && (
        <div role="status" className="mt-3 rounded-[14px] bg-[#F3F0E6] px-4 py-3">
          <p className="m-0 text-[15.5px] font-black">{ok ? "正解です。" : "だいじょうぶ。戻れば、わかります。"}</p>
          <p className="m-0 mt-1 text-[14px] leading-[1.8]">
            <Rich text={q.why} />
          </p>
          <button type="button" onClick={onBack} className={`${go} mt-3 cursor-pointer border-0 bg-[#FFE45C] text-[#15172B] shadow-[0_3px_0_#D9BE2E]`}>
            どこまで戻れるか見る →
          </button>
        </div>
      )}
    </div>
  );
}

/** さかのぼる道：この単元から、前の学年へ1段ずつ下りる階段。1段が1冊（押すと、その単元がひらく） */
function Modoru({ book }: { book: TopBook }) {
  return (
    <ol className="m-0 grid list-none gap-2 p-0">
      {book.path.map((s, i) => (
        <li key={s.unit} className="lt-step" style={{ marginLeft: `calc(${i} * clamp(10px, 3.4vw, 34px))`, animationDelay: `${i * 170}ms` }}>
          <Link
            href={`/learn/lecture/${s.unit}`}
            onClick={() => trackEvent("learn_top_unit", { unit: s.unit, from: "path" })}
            className={`relative flex min-h-[54px] items-center gap-3 overflow-hidden rounded-[4px_12px_12px_4px] py-1.5 pl-5 pr-3 text-[#15172B] no-underline shadow-[0_2px_7px_rgba(21,23,43,.13)] ${i === 0 ? "bg-[#FFE45C]" : "bg-white"}`}
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[9px]" style={{ background: book.color }} />
            <span className="flex-none text-[13px] font-black text-[#1533B8]">{s.grade}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15.5px] font-black leading-snug">{s.name}</span>
              {s.why ? <span className="block text-[12px] leading-snug text-[#5A5D73]">{s.why}</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function OpenBook({ books, figures, level, onLevel }: { books: TopBook[]; figures: ReactNode[]; level: TopBook["level"]; onLevel: (l: TopBook["level"]) => void }) {
  const [tab, setTab] = useState<Tab>("miru");
  const at = Math.max(
    0,
    books.findIndex((b) => b.level === level),
  );
  const book = books[at];
  if (!book) return null;
  const open = (t: Tab) => {
    setTab(t);
    trackEvent("learn_top_book", { tab: t, level: book.level });
  };
  const step = TABS.findIndex((t) => t.key === tab);
  const next = TABS[step + 1];
  return (
    <section aria-labelledby="hiraku-h" className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="hiraku-h" className="m-0 text-[24px] font-black leading-tight sm:text-[28px]">
          1冊、ひらいてみる
        </h2>
        <div role="group" aria-label="見本の学年" className="flex rounded-full bg-[#E9E4D3] p-1">
          {LEVELS.map((l) => (
            <button key={l.key} type="button" aria-pressed={level === l.key} onClick={() => onLevel(l.key)} className={`min-h-[40px] cursor-pointer rounded-full border-0 px-3.5 text-[13.5px] font-black ${level === l.key ? "bg-white text-[#15172B] shadow-[0_2px_6px_rgba(21,23,43,.16)]" : "bg-transparent text-[#5A5D73]"}`}>
              {l.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        {/* 左のページ（表紙）：何の本か・この1冊に入っているもの */}
        <div className="relative hidden overflow-hidden rounded-[8px_0_0_26px] px-8 py-8 text-white lg:flex lg:flex-col" style={{ background: book.color }}>
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[14px] bg-black/20" />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[26px] bg-[linear-gradient(90deg,transparent,rgba(0,0,0,.22))]" />
          <p className="m-0 text-[14px] font-black">
            {book.grade}　{book.subject}
          </p>
          <p className="m-0 mt-1 text-[34px] font-black leading-[1.35]">{book.name}</p>
          <ul className="m-0 mt-7 grid list-none gap-1 p-0">
            {book.parts.map((p) => (
              <li key={p.label}>
                <Link href={p.href} className="flex min-h-[44px] items-center justify-between border-b border-white/35 text-[15.5px] font-black text-white no-underline hover:border-white">
                  {p.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 右のページ：しおりで切りかわる */}
        <div>
          <div role="tablist" aria-label="この1冊のしおり" className="relative z-[1] flex gap-1 px-2 lg:px-5">
            {TABS.map((t) => {
              const on = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  id={`sio-${t.key}`}
                  aria-selected={on}
                  aria-controls="hiraku-page"
                  onClick={() => open(t.key)}
                  className={`min-w-0 flex-1 cursor-pointer rounded-t-[12px] border-0 px-0.5 text-[14.5px] font-black transition-all ${on ? "min-h-[50px] bg-white text-[#15172B]" : "mt-1.5 min-h-[44px] bg-[#DDE3FA] text-[#1533B8] hover:bg-[#CBD5F8]"}`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
          <div id="hiraku-page" role="tabpanel" aria-labelledby={`sio-${tab}`} className="relative rounded-[18px] bg-white px-4 pb-5 pt-4 shadow-[0_12px_30px_rgba(21,23,43,.12)] sm:px-7 sm:pb-7 sm:pt-6 lg:min-h-[480px] lg:rounded-[0_26px_26px_0]">
            <p className="m-0 mb-3 flex items-center gap-2 text-[13px] font-black text-[#5A5D73] lg:hidden">
              <span aria-hidden="true" className="h-5 w-[7px] rounded-[2px]" style={{ background: book.color }} />
              {book.grade} {book.subject}
              <span className="text-[16px] text-[#15172B]">{book.name}</span>
            </p>
            <div key={`${book.unit}-${tab}`}>
              {/* 図の外枠（黒い線と影）は、本のページの中では二重になるので外す */}
              {tab === "miru" && <div className="[&>figure]:mt-0 [&>figure]:rounded-none [&>figure]:border-0 [&>figure]:p-0 [&>figure]:shadow-none">{figures[at]}</div>}
              {tab === "kiku" && <Kiku book={book} />}
              {tab === "toku" && <Toku book={book} onBack={() => open("modoru")} />}
              {tab === "modoru" && <Modoru book={book} />}
              {tab === "oshieru" && (
                <div>
                  <div className="flex items-start gap-3">
                    <Haru face="thinking" size={60} />
                    <p className="m-0 min-w-0 flex-1 rounded-[4px_18px_18px_18px] bg-[#EEF1FF] px-4 py-3 text-[15.5px] font-bold leading-[1.85]">{book.teach}</p>
                  </div>
                  <Link href={`/learn/oshieru/${book.unit}`} onClick={() => trackEvent("learn_top_unit", { unit: book.unit, from: "haru" })} className={`${go} mt-4 bg-[#FFE45C] text-[#15172B] shadow-[0_3px_0_#D9BE2E]`}>
                    ハルに教える →
                  </Link>
                </div>
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ECE7D8] pt-4">
              <Link href={book.href} onClick={() => trackEvent("learn_top_unit", { unit: book.unit, from: "book" })} className={`${go} bg-[#1533B8] text-white`}>
                この1冊を、はじめから読む
              </Link>
              {next && (
                <button type="button" onClick={() => open(next.key)} className={`${go} cursor-pointer border-0 bg-[#EEF1FF] text-[#1533B8]`}>
                  つぎは「{next.name}」 →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* スマホ：この1冊に入っているもの */}
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 lg:hidden">
        {book.parts.map((p) => (
          <li key={p.label}>
            <Link href={p.href} className="inline-flex min-h-[44px] items-center rounded-full bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline shadow-[0_2px_6px_rgba(21,23,43,.1)]">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
