"use client";

import { PAID_PLANS } from "@/lib/billing/sale";
import Link from "next/link";
import { card } from "@/components/drill/DrillPlay";
import { canSeeTimeAnalysis, PRICING_HREF } from "@/lib/exam/access";
import { daimonNo } from "@/lib/exam/daimon-no";
import { useExamPlan, useExamQuiet } from "./plan-context";
import { RootFinderLink } from "@/components/sakanobori/RootFinderLink";
import type { JudgeResult } from "@/lib/exam/judge";

// 試験モードの結果に足す部分: 時間配分 (大問ごとに画面に出していた時間と、配点から見た目安)・弱い単元 (レクチャーと単元模試へ)・これまでの記録。
// MoshiPlay の結果画面から使う (examMode のときだけ)。
// 時間配分の分析 (大問ごとの棒) は Pro・Max だけ。登録なし・無料登録には、ぼかした見本と1行の説明を出す (プランは ExamGate の ExamPlanContext。分からないときは全部見せる)。

export interface ExamResultData {
  parts: { title: string; score: number; total: number; sec: number }[];
  usedSec: number;
  minutes: number;
  total: number;
  timeout: boolean;
  weak: { unit: string; name: string; score: number; total: number; pct: number; lecture?: string; moshi?: string }[];
  /** この仕様を解いた回数 (今回をふくむ)・これまでの最高の得点率。保存できなければ null */
  count: number | null;
  prevBest: number | null;
  /** さかのぼり (/learn/sakanobori) へ、まちがえた小問の手がかりを渡すリンク。まちがいがなければ undefined */
  roots?: string;
  /** 苦手に合わせた次の回 (苦手な単元を URL の ?w= で渡して組み直す)。苦手がなければ undefined */
  retune?: { href: string; names: string[] };
  /** 前の回は苦手に合わせて組んだが、苦手が直った (次はふつうの出題) */
  recovered?: boolean;
  /** 大学別型のときだけ: A〜E の判定 */
  judge?: JudgeResult;
}

/** 判定の帯の色 (A ほど濃い) */
const RANK_BG: Record<string, string> = {
  A: "bg-[#1533B8] text-white",
  B: "bg-[#2E7D32] text-white",
  C: "bg-[#E8A33D] text-[#15172B]",
  D: "bg-[#E8E9F2] text-[#15172B]",
  E: "bg-[#E8E9F2] text-[#15172B]",
};

const ms = (sec: number) => `${Math.floor(sec / 60)}分${String(Math.round(sec % 60)).padStart(2, "0")}秒`;

export function ExamResultPanel({ data }: { data: ExamResultData }) {
  const limit = data.minutes * 60;
  const seen = data.parts.reduce((a, p) => a + p.sec, 0) || 1;
  const pct = data.total ? Math.round((data.parts.reduce((a, p) => a + p.score, 0) / data.total) * 100) : 0;
  const plan = useExamPlan();
  const locked = plan !== null && !canSeeTimeAnalysis(plan);
  // 中学生・小学生が解く型では、見られない人に、ぼかした見本と有料の案内を出さない（スイッチが入っているときだけ。lib/exam/kids.ts）
  const quiet = useExamQuiet();
  const noSample = locked && quiet;
  return (
    <div className="mt-4 grid gap-4">
      {data.judge && (
        <section aria-labelledby="ex-judge" className={`${card} min-w-0`}>
          <h3 id="ex-judge" className="m-0 text-[15px] font-black">
            判定（この型での目安）
          </h3>
          <div className="mt-2 flex items-center gap-3">
            <span
              aria-hidden
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] text-[24px] font-black ${RANK_BG[data.judge.rank] ?? RANK_BG.D}`}
            >
              {data.judge.rank}
            </span>
            <p className="m-0 min-w-0 text-[14px] font-bold leading-relaxed text-[#15172B]">
              <span className="sr-only">判定 {data.judge.rank}。</span>
              {data.judge.label}（得点率 {data.judge.percent}%）
            </p>
          </div>
          <p className="m-0 mt-2 text-[11.5px] leading-relaxed text-[#5A5D73]">{data.judge.note}</p>
          {data.judge.reference && (
            <p className="m-0 mt-1.5 text-[11.5px] leading-relaxed text-[#5A5D73]">{data.judge.reference}</p>
          )}
        </section>
      )}
      <section aria-labelledby="ex-time" className={`${card} min-w-0`}>
        <h3 id="ex-time" className="m-0 text-[15px] font-black">
          時間配分
        </h3>
        <p className="m-0 mt-1 text-[13px] font-bold text-[#3A3D55]">
          {data.timeout ? "時間切れで自動提出しました。" : `制限時間 ${data.minutes}分のうち ${ms(data.usedSec)} で提出しました。`}
          {data.count !== null && (
            <span className="ml-1">
              この型は{data.count}回目
              {data.prevBest !== null && `（これまでの最高 ${data.prevBest}%${pct > data.prevBest ? "・自己ベスト更新" : ""}）`}。
            </span>
          )}
        </p>
        {!noSample && (
        <div className={locked ? "relative min-h-[150px]" : "relative"}>
          <div aria-hidden={locked || undefined} inert={locked || undefined} className={locked ? "pointer-events-none select-none blur-[5px]" : undefined}>
            <ul className="m-0 mt-3 grid list-none gap-3 p-0">
              {data.parts.map((p, i) => {
                const spent = Math.round((data.usedSec * p.sec) / seen);
                const target = Math.round((limit * p.total) / (data.total || 1));
                const wide = Math.max(spent, target, 1);
                return (
                  <li key={i} className="grid gap-1">
                    <span className="flex items-baseline justify-between gap-2 text-[13.5px] font-bold">
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        {[daimonNo(p.title, i), p.title].filter(Boolean).join("　")}
                      </span>
                      <span className="shrink-0 font-black tabular-nums">
                        {ms(spent)}
                        <span className="ml-1 text-[11.5px] font-bold text-[#5A5D73]">目安 {ms(target)}</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="relative block h-2.5 overflow-hidden rounded-full border border-[#15172B] bg-white">
                      <span className={`block h-full ${spent > target * 1.3 ? "bg-[#D9341F]" : "bg-[#1533B8]"}`} style={{ width: `${Math.min(100, (spent / wide) * 100)}%` }} />
                      <span className="absolute inset-y-0 w-[2px] bg-[#15172B]" style={{ left: `${Math.min(99, (target / wide) * 100)}%` }} />
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="m-0 mt-2 text-[11.5px] leading-relaxed text-[#5A5D73]">時間は、その大問が画面のまんなかにあった時間から見積もった目安です。目安の時間は配点に比例させたもの（黒い線）。</p>
          </div>
          {locked && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center">
              <p className="m-0 rounded-[10px] bg-white/90 px-3 py-2 text-[13px] font-bold leading-relaxed text-[#15172B]">
                {PAID_PLANS} では、大問ごとに使った時間と配点から見た目安を比べる「時間配分の分析」が見られます。
              </p>
              <Link href={PRICING_HREF} className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[13px] font-black text-white no-underline">
                プランを見る →
              </Link>
            </div>
          )}
        </div>
        )}
      </section>

      <section aria-labelledby="ex-weak" className={`${card} min-w-0`}>
        <h3 id="ex-weak" className="m-0 text-[15px] font-black">
          弱い単元
        </h3>
        {data.weak.length === 0 ? (
          <p className="m-0 mt-1 text-[13.5px] font-bold text-[#3A3D55]">どの単元も得点率 60% 以上でした。</p>
        ) : (
          <>
            <p className="m-0 mt-1 text-[13px] font-bold text-[#3A3D55]">得点率が 60% に届かなかった単元です。レクチャーで確かめてから、単元模試で解きなおしましょう。</p>
            <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
              {data.weak.slice(0, 8).map((u) => (
                <li key={u.unit} className="rounded-[12px] bg-[#F7F6F1] p-3">
                  <p className="m-0 flex items-baseline justify-between gap-2 text-[14px] font-black">
                    <span className="min-w-0 [overflow-wrap:anywhere]">{u.name}</span>
                    <span className="shrink-0 tabular-nums text-[#D9341F]">
                      {u.score}/{u.total}
                    </span>
                  </p>
                  {(u.lecture || u.moshi) && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {u.lecture && (
                        <Link href={u.lecture} className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[13px] font-black text-white no-underline">
                          図解レクチャー →
                        </Link>
                      )}
                      {u.moshi && (
                        <Link href={u.moshi} className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline">
                          単元模試 →
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
        {data.roots && <RootFinderLink href={data.roots} compact />}
      </section>

      {(data.retune || data.recovered) && (
        <section aria-labelledby="ex-retune" className={`${card} min-w-0`}>
          <h3 id="ex-retune" className="m-0 text-[15px] font-black">
            苦手に合わせた次の回
          </h3>
          {data.retune ? (
            <>
              <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed text-[#3A3D55]">
                これまでの答えから、まだ身についていない単元（{data.retune.names.join("・")}）の問題を、全体の約4割まで増やした回を作ります。できるようになれば、ふつうの出題にもどります。
              </p>
              <Link
                href={data.retune.href}
                className="mt-3 flex min-h-[52px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 text-[16px] font-black text-[#15172B] no-underline shadow-[0_3px_0_#15172B]"
              >
                苦手に合わせて次の回を作る →
              </Link>
            </>
          ) : (
            <p className="m-0 mt-1 text-[13.5px] font-bold leading-relaxed text-[#1533B8]">苦手だった単元ができるようになりました。次の回は、ふつうの出題にもどります。</p>
          )}
        </section>
      )}
    </div>
  );
}
