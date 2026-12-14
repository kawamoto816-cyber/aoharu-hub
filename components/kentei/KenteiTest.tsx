"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { TestQ } from "@/lib/kentei/test";

// 検定の級ごとの練習テスト（4択）。1問ずつ答えて、すぐに○×と説明。最後に点数と、まちがえた問題の見直し先。

function Body({ text }: { text: string }) {
  // 【 】の中を強調。改行は行を分ける
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className={i === 0 ? "block" : "mt-1 block text-[14px] font-bold text-[#3A3D55]"}>
          {line.split(/(【[^】]*】)/).map((p, j) =>
            p.startsWith("【") ? (
              <span key={j} className="mx-0.5 rounded-[6px] bg-[#FFE45C] px-1.5 font-black">
                {p.slice(1, -1)}
              </span>
            ) : (
              <span key={j}>{p}</span>
            ),
          )}
        </span>
      ))}
    </>
  );
}

export function KenteiTest({ qs, kids, again, levelHref, prevHref, prevLabel, track }: { qs: TestQ[]; kids: boolean; again: string; levelHref: string; prevHref?: string; prevLabel?: string; track?: { kind: string; kyu: string } }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(() => qs.map(() => null));
  const done = i >= qs.length;
  const score = picked.filter((p, k) => p === qs[k]?.answer).length;
  // 解き終えたら1回だけ記録（どの級のテストが使われているかを見るため）
  useEffect(() => {
    if (done && track) trackEvent("kentei_test_done", { kentei_kind: track.kind, kentei_kyu: track.kyu, score, total: qs.length });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (done) {
    const wrong = qs.map((q, k) => ({ q, p: picked[k] })).filter((x) => x.p !== x.q.answer);
    const backs = [...new Map(wrong.filter((x) => x.q.back).map((x) => [x.q.back!.href, x.q.back!])).values()];
    return (
      <section className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[0_3px_0_#15172B]">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">{kids ? "けっか" : "結果"}</p>
        <p className="m-0 mt-1 text-[28px] font-black">
          {score} / {qs.length}
          <span className="ml-1 text-[16px]">{kids ? "もん せいかい" : "問 正解"}</span>
        </p>
        {wrong.length > 0 ? (
          <>
            <h2 className="m-0 mt-4 text-[16px] font-black">{kids ? "まちがえた もんだい" : "まちがえた問題"}</h2>
            <ul className="m-0 mt-2 grid list-none gap-2 p-0">
              {wrong.map(({ q, p }, k) => (
                <li key={k} className="rounded-[12px] bg-[#F7F6F1] p-3 text-[14px]">
                  <span className="text-[11px] font-black text-[#1533B8]">{q.kind}</span>
                  <span className="mt-0.5 block font-bold">
                    <Body text={q.body} />
                  </span>
                  <span className="mt-1 block text-[13px] text-[#3A3D55]">
                    {kids ? "こたえ" : "答え"}：<b className="text-[#15172B]">{q.choices[q.answer]}</b>
                    {p !== null && <>　{kids ? "えらんだ もの" : "選んだもの"}：{q.choices[p]}</>}
                  </span>
                  <span className="mt-1 block text-[12.5px] text-[#3A3D55]">{q.explain}</span>
                </li>
              ))}
            </ul>
            {backs.length > 0 && (
              <>
                <h2 className="m-0 mt-4 text-[16px] font-black">{kids ? "見なおす ところ" : "見直すところ"}</h2>
                <ul className="m-0 mt-2 grid list-none gap-1.5 p-0 text-[14px] font-bold">
                  {backs.map((b) => (
                    <li key={b.href}>
                      <Link href={b.href} className="text-[#1533B8]">
                        {b.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        ) : (
          <p className="m-0 mt-2 text-[14px] font-bold">{kids ? "ぜんぶ せいかいです。" : "全問正解です。"}</p>
        )}
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <a href={again} className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[15px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]">
            {kids ? "ちがう もんだいで もう一ど" : "新しい問題でもう一度"}
          </a>
          <Link href={levelHref} className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-black text-[#15172B] no-underline shadow-[0_3px_0_#15172B]">
            {kids ? "この きゅうの れんしゅうへ" : "この級の練習のページへ"}
          </Link>
          {prevHref && score < qs.length * 0.6 && (
            <Link href={prevHref} className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3 text-[15px] font-black text-[#15172B] no-underline sm:col-span-2">
              {prevLabel} →
            </Link>
          )}
        </div>
      </section>
    );
  }

  const q = qs[i];
  const p = picked[i];
  const answered = p !== null;
  return (
    <section className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[0_3px_0_#15172B]">
      <p className="m-0 flex items-center justify-between text-[12px] font-black text-[#3A3D55]">
        <span className="text-[#1533B8]">{q.kind}</span>
        <span>
          {i + 1} / {qs.length}
        </span>
      </p>
      <p className="m-0 mt-2 text-[13.5px] font-bold text-[#3A3D55]">{q.lead}</p>
      <p className="m-0 mt-2 text-[20px] font-bold leading-relaxed">
        <Body text={q.body} />
      </p>
      <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
        {q.choices.map((c, k) => {
          const isRight = k === q.answer;
          const cls = !answered
            ? "border-[#15172B] bg-white"
            : isRight
              ? "border-[#0E7A3E] bg-[#E3F6EA]"
              : k === p
                ? "border-[#B3261E] bg-[#FDE7E5]"
                : "border-[#C9C6B4] bg-white opacity-70";
          return (
            <li key={k}>
              <button
                type="button"
                disabled={answered}
                onClick={() => setPicked((a) => a.map((x, n) => (n === i ? k : x)))}
                className={`flex min-h-[52px] w-full items-center gap-2 rounded-[12px] border-[1.5px] px-3 py-2 text-left text-[17px] font-bold text-[#15172B] ${cls}`}
              >
                <span className="text-[12px] font-black text-[#3A3D55]">{"アイウエ"[k]}</span>
                <span className="min-w-0 break-words">{c}</span>
                {answered && isRight && <span className="ml-auto font-black text-[#0E7A3E]">○</span>}
                {answered && k === p && !isRight && <span className="ml-auto font-black text-[#B3261E]">×</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {answered && (
        <div className="mt-3">
          <p className="m-0 rounded-[10px] bg-[#F7F6F1] p-2.5 text-[13.5px] leading-relaxed">{q.explain}</p>
          <button
            type="button"
            onClick={() => setI(i + 1)}
            className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] text-[15px] font-black text-white"
          >
            {i + 1 < qs.length ? (kids ? "つぎへ →" : "次へ →") : kids ? "けっかを 見る" : "結果を見る"}
          </button>
        </div>
      )}
    </section>
  );
}
