"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { KenteiQuestion } from "@/lib/art/kentei";

// 美術検定をめざす人の練習問題（選択式）。答えはその場で表示。記録は残さない。

export function KenteiQuiz({ questions }: { questions: KenteiQuestion[] }) {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const done = Object.keys(picked).length;
  const right = questions.filter((q) => picked[q.id] === q.answer).length;
  return (
    <div>
      <p className="m-0 mb-3 text-[13.5px] font-bold text-[#5A5D73]">
        {done}/{questions.length} 問　正解 {right}
      </p>
      <ol className="m-0 grid list-none gap-4 p-0">
        {questions.map((q, n) => {
          const p = picked[q.id];
          const answered = p !== undefined;
          return (
            <li
              key={q.id}
              className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-4 pt-3 shadow-[3px_3px_0_#15172B]"
            >
              <div className="flex gap-3">
                {q.work?.src && q.work.w && q.work.h ? (
                  <Image
                    src={q.work.src}
                    alt={q.work.alt ?? ""}
                    width={96}
                    height={Math.round((96 * q.work.h) / q.work.w)}
                    className="h-auto w-[96px] shrink-0 self-start rounded"
                  />
                ) : null}
                <p className="m-0 min-w-0 text-[15.5px] font-bold">
                  <span className="mr-1.5 text-[#1533B8]">Q{n + 1}</span>
                  {q.q}
                </p>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.choices.map((c, i) => {
                  const isAns = i === q.answer;
                  const isPick = i === p;
                  const tone = !answered
                    ? "border-[#C9CFEA] bg-white hover:bg-[#EEF1FF]"
                    : isAns
                      ? "border-[#2E7D5B] bg-[#EAF5EE]"
                      : isPick
                        ? "border-[#C0392B] bg-[#FBEAEA]"
                        : "border-[#E4E2D8] bg-white opacity-70";
                  return (
                    <button
                      key={c}
                      type="button"
                      disabled={answered}
                      onClick={() => setPicked((x) => ({ ...x, [q.id]: i }))}
                      className={`rounded-[10px] border-[1.5px] px-3 py-2 text-left text-[14px] ${tone}`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <p className="m-0 mt-2.5 text-[13.5px] leading-relaxed">
                  <b
                    className={
                      p === q.answer ? "text-[#2E7D5B]" : "text-[#C0392B]"
                    }
                  >
                    {p === q.answer ? "正解" : "ざんねん"}
                  </b>
                  　答え：{q.choices[q.answer]}。{q.why}
                  {q.work ? (
                    <Link
                      href={`/learn/art/works/${q.work.id}`}
                      className="ml-1 font-bold text-[#1533B8] underline"
                    >
                      作品ページへ
                    </Link>
                  ) : q.more ? (
                    <Link
                      href={q.more.href}
                      className="ml-1 font-bold text-[#1533B8] underline"
                    >
                      {q.more.label}へ
                    </Link>
                  ) : null}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
