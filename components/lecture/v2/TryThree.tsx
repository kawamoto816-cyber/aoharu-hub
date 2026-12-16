"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { doneCount, useFlowGeneration, useUnitFlow, writeFlow } from "@/lib/lecture/unitFlow";
import { Rich } from "../Rich";

// 単元ページの1本道の「ためす」（2026-12-16 戦略キュー S10）。
// レクチャーの確認の問い（lec.check。いまのページでは下のほうに「確認しよう」として出ているもの）を、
// 読む前（pre）と読んだあと（post）に、1問ずつ出す。頭の中で答えてから答えを見て、「できた／まだ」を自分でえらぶ。
// 新しい問題は作らない。記録はこの端末だけ（lib/lecture/unitFlow）。

interface Q {
  q: string;
  a: string;
  why: string;
}

const T = {
  pre: {
    kids: { title: "ためす", lead: "読《よ》む前《まえ》に、いまの力《ちから》をためそう。まちがえても大丈夫《だいじょうぶ》。", id: "lec-try" },
    std: { title: "ためす", lead: "読む前に、いまの力をためします。まちがえても大丈夫です。", id: "lec-try" },
  },
  post: {
    kids: { title: "もう一度《いちど》ためす", lead: "はじめの問《と》いを、もう一度《いちど》。読《よ》む前《まえ》とくらべよう。", id: "lec-retry" },
    std: { title: "もう一度ためす", lead: "はじめの問いを、もう一度。読む前とくらべます。", id: "lec-retry" },
  },
} as const;

interface Props {
  unit: string;
  items: Q[];
  kids: boolean;
  phase: "pre" | "post";
  /** 1問もできなかったときに出す、前の学年の単元（さかのぼり。なければ出さない） */
  back?: { label: string; href: string };
}

export function TryThree(props: Props) {
  // 「はじめからやる」を押したら、途中の状態も最初にもどす
  const gen = useFlowGeneration();
  return <TryThreeInner key={gen} {...props} />;
}

function TryThreeInner({ unit, items, kids, phase, back }: Props) {
  const flow = useUnitFlow(unit);
  const saved = phase === "pre" ? flow.pre : flow.post;
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [open, setOpen] = useState(false);
  const [again, setAgain] = useState(false);
  const t = T[phase][kids ? "kids" : "std"];
  const total = items.length;
  if (total === 0) return null;

  // 記録があれば結果を出す（「もう一度」を押したら、解きなおす）
  const result = !again && saved && saved.length === total ? saved : null;
  const i = answers.length;
  const cur = items[Math.min(i, total - 1)];

  const reveal = () => {
    if (i === 0 && !open) trackEvent("unit_try_start", { unit, phase });
    setOpen(true);
  };
  const mark = (ok: boolean) => {
    const next = [...answers, ok];
    setOpen(false);
    if (next.length < total) {
      setAnswers(next);
      return;
    }
    // 終わったら、記録（この端末）に書いて、結果はその記録から出す
    writeFlow(unit, phase === "pre" ? { pre: next } : { post: next });
    setAnswers([]);
    setAgain(false);
    trackEvent("unit_try_done", { unit, phase, score: next.filter(Boolean).length, total });
  };
  const retry = () => {
    setAnswers([]);
    setOpen(false);
    setAgain(true);
  };

  return (
    <section id={t.id} aria-labelledby={`${t.id}-h`} className="mt-5 scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[3px_3px_0_#15172B] sm:p-5">
      <h2 id={`${t.id}-h`} className="m-0 flex items-center gap-2 text-[17px] font-black">
        <span aria-hidden="true" className="rounded-full bg-[#1533B8] px-2.5 py-0.5 text-[12px] text-white">
          {phase === "pre" ? "1" : "4"}
        </span>
        <Rich text={t.title} />
        <span className="ml-auto text-[12px] font-bold text-[#3A3D55]">
          {result ? `${total}/${total}` : `${i + 1}/${total}`}
        </span>
      </h2>
      {!result ? (
        <>
          <p className="m-0 mt-1.5 text-[13px] font-bold leading-relaxed text-[#3A3D55]">
            <Rich text={t.lead} />
          </p>
          <p className="m-0 mt-3 text-[15.5px] font-bold leading-[1.8]">
            <span className="mr-1.5 font-black text-[#1533B8]">Q{i + 1}.</span>
            <Rich text={cur.q} />
          </p>
          {!open ? (
            <button
              type="button"
              onClick={reveal}
              className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black text-[#15172B]"
            >
              <Rich text={kids ? "頭《あたま》の中《なか》で答《こた》えたら、答《こた》えを見《み》る" : "頭の中で答えたら、答えを見る"} />
            </button>
          ) : (
            <>
              <div className="mt-3 rounded-[12px] bg-[#FFFBE6] px-3.5 py-2.5">
                <p className="m-0 text-[15px] font-black">
                  <Rich text={kids ? "答《こた》え：" : "答え："} />
                  <Rich text={cur.a} />
                </p>
                <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                  <Rich text={cur.why} />
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => mark(true)}
                  className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[15px] font-black text-white"
                >
                  できた
                </button>
                <button
                  type="button"
                  onClick={() => mark(false)}
                  className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-black text-[#15172B]"
                >
                  まだ
                </button>
              </div>
            </>
          )}
        </>
      ) : (
        <TryResult total={total} result={result} pre={flow.pre} kids={kids} phase={phase} back={back} onRetry={retry} />
      )}
    </section>
  );
}

function TryResult({
  total,
  result,
  pre,
  kids,
  phase,
  back,
  onRetry,
}: {
  total: number;
  result: boolean[];
  pre: boolean[] | undefined;
  kids: boolean;
  phase: "pre" | "post";
  back?: { label: string; href: string };
  onRetry: () => void;
}) {
  const n = result.filter(Boolean).length;
  const before = doneCount(pre);
  const btn = "mt-3 flex min-h-[48px] w-full items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] px-4 py-2 text-[15px] font-black no-underline";
  return (
    <div className="mt-2">
      <p className="m-0 text-[22px] font-black leading-snug">
        {phase === "post" && pre ? (
          <>
            <span className="text-[14px] font-bold text-[#3A3D55]">
              <Rich text={kids ? "読《よ》む前《まえ》 " : "読む前 "} />
            </span>
            {before}/{total}
            <span aria-hidden="true" className="mx-2 text-[#1533B8]">
              →
            </span>
            <span className="text-[14px] font-bold text-[#3A3D55]">いま </span>
            <span className="text-[#1533B8]">
              {n}/{total}
            </span>
          </>
        ) : (
          <>
            {total}
            <Rich text={kids ? "問《もん》のうち " : "問のうち "} />
            <span className="text-[#1533B8]">{n}</span>
            <Rich text={kids ? "問《もん》 できた" : "問 できた"} />
          </>
        )}
      </p>
      {phase === "pre" ? (
        n === total ? (
          <>
            <p className="m-0 mt-1.5 text-[14px] font-bold leading-relaxed text-[#3A3D55]">
              <Rich text={kids ? "もうできているね。ハルに教《おし》えて、たしかめよう。" : "もうできています。ハルに教えて、たしかめましょう。"} />
            </p>
            <a href="#lec-teach" className={`${btn} bg-[#1533B8] text-white`}>
              <span>
                <Rich text={kids ? "ハルに教《おし》える" : "ハルに教える"} />
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          </>
        ) : (
          <>
            <p className="m-0 mt-1.5 text-[14px] font-bold leading-relaxed text-[#3A3D55]">
              <Rich
                text={
                  n === 0
                    ? kids
                      ? "だいじょうぶ。これから読《よ》めば、できるようになるよ。"
                      : "大丈夫です。これから読めば、できるようになります。"
                    : kids
                      ? "「まだ」だった所《ところ》を、下《した》の本文《ほんぶん》でたしかめよう。"
                      : "「まだ」だった所を、下の本文でたしかめましょう。"
                }
              />
            </p>
            <a href="#lec-s1" className={`${btn} bg-[#1533B8] text-white`}>
              <span>
                <Rich text={kids ? "本文《ほんぶん》を読《よ》む" : "本文を読む"} />
              </span>
              <span aria-hidden="true">↓</span>
            </a>
            {n === 0 && back && (
              <Link href={back.href} className={`${btn} bg-[#FFFBE6] text-[#15172B]`}>
                <span>
                  <span className="block text-[12px] font-bold text-[#3A3D55]">
                    <Rich text={kids ? "むずかしかったら、前《まえ》の単元《たんげん》から" : "むずかしかったら、前の単元から"} />
                  </span>
                  <Rich text={back.label} />
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </>
        )
      ) : (
        <p className="m-0 mt-1.5 text-[14px] font-bold leading-relaxed text-[#3A3D55]">
          <Rich
            text={
              n === total
                ? kids
                  ? "ぜんぶできた。この単元《たんげん》は、もう自分《じぶん》のもの。"
                  : "全部できました。この単元は、もう自分のものです。"
                : kids
                  ? "「まだ」の問《と》いは、本文《ほんぶん》にもどってたしかめよう。"
                  : "「まだ」の問いは、本文にもどってたしかめましょう。"
            }
          />
        </p>
      )}
      <button type="button" onClick={onRetry} className="mt-3 min-h-[40px] bg-transparent p-0 text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
        <Rich text={kids ? "もう一度《いちど》やる" : "もう一度やる"} />
      </button>
    </div>
  );
}
