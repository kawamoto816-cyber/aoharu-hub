"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 百人一首「決まり字 → 下の句」（2026-12-20 第5便 K2）。決まり字を見て、取り札（下の句）を4つからえらぶ。10問で1回。
// まちがいの札は、まず同じ出だしの札（友札）から、足りなければ同じ音で始まる札から出す。何も保存しない。

export interface KimarijiCard {
  n: number;
  ji: string;
  len: number;
  head: string;
  tomo: number[];
  kami: string;
  shimo: string;
  shimoKana: string;
  poet: string;
}
interface Q {
  card: KimarijiCard;
  choices: KimarijiCard[];
}
function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
function makeRound(cards: KimarijiCard[], min: number, max: number): Q[] {
  const pool = cards.filter((c) => c.len >= min && c.len <= max);
  return shuffle(pool)
    .slice(0, 10)
    .map((card) => {
      const others = cards.filter((c) => c.n !== card.n);
      const tomo = shuffle(others.filter((c) => card.tomo.includes(c.n)));
      const same = shuffle(others.filter((c) => c.head === card.head && !card.tomo.includes(c.n)));
      const rest = shuffle(others.filter((c) => c.head !== card.head));
      return { card, choices: shuffle([card, ...[...tomo, ...same, ...rest].slice(0, 3)]) };
    });
}
const RANGES: [number, number, string][] = [
  [1, 6, "全部"],
  [1, 2, "1字・2字"],
  [3, 3, "3字"],
  [4, 6, "4〜6字"],
];
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function KimarijiQuiz({ cards }: { cards: KimarijiCard[] }) {
  const [round, setRound] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const start = (min: number, max: number) => {
    trackEvent("kimariji_quiz_start", { range: `${min}-${max}` });
    setRound(makeRound(cards, min, max));
    setI(0);
    setPicked(null);
    setScore(0);
  };
  if (!round)
    return (
      <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
        <p className="m-0 text-[15px] font-black">決まり字で札をとる（10問）</p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">決まり字を見て、取り札（下の句）を4つからえらびます。決まり字の長さをえらぶと始まります。</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {RANGES.map(([a, b, label]) => (
            <button key={label} type="button" onClick={() => start(a, b)} className={`${btn} bg-white`}>
              {label}
            </button>
          ))}
        </div>
      </div>
    );
  if (i >= round.length)
    return (
      <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
        <p className="m-0 text-[20px] font-black">
          {round.length}問中 {score}問 正解
        </p>
        <button type="button" onClick={() => setRound(null)} className={`${btn} mt-3 bg-[#FFE45C]`}>
          もう一度
        </button>
      </div>
    );
  const q = round[i];
  const done = picked !== null;
  return (
    <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
      <p className="m-0 text-[12px] font-black text-[#1533B8]">
        {i + 1}／{round.length}問　{q.card.len}字決まり
      </p>
      <p className="m-0 mt-1 text-[30px] font-black leading-tight tracking-wider">{q.card.ji}</p>
      <div className="mt-3 grid gap-2">
        {q.choices.map((c) => {
          const right = c.n === q.card.n;
          const state = !done ? "bg-white" : right ? "bg-[#E6EAFB] border-[#1533B8]" : picked === c.n ? "bg-[#FFF1EE] border-[#D9341F]" : "bg-white opacity-60";
          return (
            <button
              key={c.n}
              type="button"
              disabled={done}
              onClick={() => {
                setPicked(c.n);
                if (right) setScore((s) => s + 1);
              }}
              className={`min-h-[52px] rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-2 text-left leading-snug ${state}`}
            >
              <span className="block text-[15px] font-bold">
                {done && right ? "○ " : done && picked === c.n ? "✕ " : ""}
                {c.shimoKana}
              </span>
              <span className="block text-[12px] text-[#3A3D55]">{c.shimo}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3">
          <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">
            {q.card.n}番　{q.card.kami}（{q.card.poet}）
          </p>
          <button
            type="button"
            onClick={() => {
              if (i + 1 >= round.length) trackEvent("kimariji_quiz_done", { score: score });
              setI(i + 1);
              setPicked(null);
            }}
            className={`${btn} mt-2 w-full bg-[#FFE45C]`}
          >
            {i + 1 >= round.length ? "結果を見る" : "次へ"}
          </button>
        </div>
      )}
    </div>
  );
}
