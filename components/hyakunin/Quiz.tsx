"use client";

import { useState } from "react";
import type { Poem } from "@/lib/hyakunin/data";
import { trackEvent } from "@/lib/analytics";

// 百人一首「下の句えらび」（2026-12-19 流入づくり F12）。上の句を見て、下の句を4つからえらぶ。10問で1回。
// 何も保存しない（名前も記録も）。問題は、開くたびに変わる。

interface Q {
  poem: Poem;
  choices: Poem[];
}
function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
function makeRound(poems: Poem[], from: number, to: number): Q[] {
  const pool = poems.filter((p) => p.n >= from && p.n <= to);
  return shuffle(pool)
    .slice(0, 10)
    .map((poem) => ({ poem, choices: shuffle([poem, ...shuffle(pool.filter((p) => p.n !== poem.n)).slice(0, 3)]) }));
}
const RANGES: [number, number, string][] = [
  [1, 100, "全部"],
  [1, 20, "1〜20"],
  [21, 40, "21〜40"],
  [41, 60, "41〜60"],
  [61, 80, "61〜80"],
  [81, 100, "81〜100"],
];
const btn = "min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black";

export function HyakuninQuiz({ poems }: { poems: Poem[] }) {
  const [round, setRound] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const start = (from: number, to: number) => {
    trackEvent("hyakunin_quiz_start", { range: `${from}-${to}` });
    setRound(makeRound(poems, from, to));
    setI(0);
    setPicked(null);
    setScore(0);
  };
  if (!round)
    return (
      <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
        <p className="m-0 text-[15px] font-black">下の句えらび（10問）</p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">上の句を見て、下の句を4つからえらびます。番号のはんいをえらぶと始まります。</p>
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
        {i + 1}／{round.length}問
      </p>
      <p className="m-0 mt-1 text-[18px] font-black leading-relaxed">{q.poem.kami}</p>
      <p className="m-0 text-[12.5px] text-[#3A3D55]">{q.poem.kamiKana}</p>
      <div className="mt-3 grid gap-2">
        {q.choices.map((c) => {
          const right = c.n === q.poem.n;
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
              className={`min-h-[48px] rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-2 text-left text-[15px] font-bold leading-snug ${state}`}
            >
              {done && right ? "○ " : done && picked === c.n ? "✕ " : ""}
              {c.shimo}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3">
          <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">
            {q.poem.n}番　{q.poem.poet}（{q.poem.poetYomi}）
          </p>
          <button
            type="button"
            onClick={() => {
              if (i + 1 >= round.length) trackEvent("hyakunin_quiz_done", { score: score });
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
