"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { useFlowGeneration, useUnitFlow, writeFlow } from "@/lib/lecture/unitFlow";
import type { TeachOptionKind, TeachPickData } from "@/lib/oshieru/pick";
import { Haru } from "@/components/oshieru/Haru";
import { Rich } from "../Rich";

// 単元ページの1本道の「教える」＝えらんで教える（AIなし）（2026-12-16 戦略キュー S15）。
// ハルの思いこみに、教え方を3つからえらび、ハルの言い直しが合っているかを見ぬく。中身は lib/oshieru/pick.ts（レクチャーと誤解セットから）。
// AIは呼ばないので、何回やっても費用はかからない。AIのハルと話すオシエルは「もっと教える」として下に残す。
// 採点はこの画面の中だけ（点はつけない。記録はこの端末だけ）。

interface Props {
  unit: string;
  data: TeachPickData;
  kids: boolean;
  /** AIのハルと話すオシエルのページ（「もっと教える」） */
  oshieruHref: string;
}

export function TeachPick(props: Props) {
  // 「はじめからやる」を押したら、途中の状態も最初にもどす
  const gen = useFlowGeneration();
  return <TeachPickInner key={gen} {...props} />;
}

function TeachPickInner({ unit, data, kids, oshieruHref }: Props) {
  const flow = useUnitFlow(unit);
  const [picked, setPicked] = useState<TeachOptionKind | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [judged, setJudged] = useState<boolean | null>(null);
  const [again, setAgain] = useState(false);
  const low = data.low;
  const k = (std: string, kid: string, lowText?: string) => (low && lowText ? lowText : kids ? kid : std);

  const done = !again && flow.teach && picked === null ? flow.teach : judged !== null && picked !== null ? { pick: picked === "best", judge: judged === data.restatement.flawed } : null;

  const choose = (kind: TeachOptionKind) => {
    if (picked) return;
    trackEvent("unit_teach_start", { unit, pick: kind });
    setPicked(kind);
  };
  const judge = (saysWrong: boolean) => {
    if (judged !== null || picked === null) return;
    setJudged(saysWrong);
    const res = { pick: picked === "best", judge: saysWrong === data.restatement.flawed };
    writeFlow(unit, { teach: res });
    setAgain(false);
    trackEvent("unit_teach_done", { unit, pick: res.pick ? 1 : 0, judge: res.judge ? 1 : 0 });
  };
  const retry = () => {
    setPicked(null);
    setJudged(null);
    setStep(1);
    setAgain(true);
  };

  const card = "w-full rounded-[14px] border-[1.5px] border-[#15172B] px-3.5 py-3 text-left";
  return (
    <section id="lec-teach" aria-labelledby="lec-teach-h" className="mt-10 scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#E6EAFB] p-4 shadow-[3px_3px_0_#15172B] sm:p-5">
      <h2 id="lec-teach-h" className="m-0 flex items-center gap-2 text-[17px] font-black">
        <span aria-hidden="true" className="rounded-full bg-[#1533B8] px-2.5 py-0.5 text-[12px] text-white">
          3
        </span>
        <Rich text={k("ハルに教える", "ハルに教《おし》える", "ハルに おしえる")} />
      </h2>
      <p className="m-0 mt-1.5 text-[13px] font-bold leading-relaxed text-[#3A3D55]">
        <Rich
          text={k(
            "AIの生徒ハルが、かんちがいをしています。先生になって、教えてあげましょう。",
            "AIの生徒《せいと》ハルが、かんちがいをしているよ。先生《せんせい》になって、教《おし》えてあげよう。",
            "AIの せいと ハルが、かんちがいを して いるよ。せんせいに なって、おしえて あげよう。",
          )}
        />
      </p>

      <Bubble face={done ? "happy" : "thinking"}>
        <Rich text={data.opener} />
      </Bubble>

      {done && picked === null ? (
        <Result done={done} k={k} />
      ) : step === 1 ? (
        <>
          <p className="m-0 mt-4 text-[14px] font-black">
            <Rich text={k("どう教える？　いちばんよい教え方をえらぼう。", "どう教《おし》える？　いちばんよい教《おし》え方《かた》をえらぼう。", "どう おしえる？　いちばん よい おしえかたを えらぼう。")} />
          </p>
          <div className="mt-2 grid gap-2">
            {data.order.map((kind, i) => {
              const sel = picked === kind;
              const tone = !picked ? "bg-white" : kind === "best" ? "bg-[#DFF3E4]" : sel ? "bg-[#FBE3E0]" : "bg-white opacity-60";
              return (
                <button key={kind} type="button" onClick={() => choose(kind)} disabled={!!picked} aria-pressed={sel} className={`${card} ${tone}`}>
                  <span className="block text-[12px] font-black text-[#1533B8]">
                    {"アイウ"[i]}
                    {picked && kind === "best" ? "　○" : sel ? (kind === "noWhy" ? "　△" : "　✕") : ""}
                  </span>
                  {kind === "agree" ? (
                    <span className="mt-0.5 block text-[14.5px] font-bold leading-[1.75]">
                      <Rich text={k("「そのとおり。」", "「そのとおり。」", "「その とおり。」")} />
                      <span className="mt-0.5 block">
                        <Rich text={data.wrong} />
                      </span>
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-[14.5px] font-bold leading-[1.75]">
                      <Rich text={k("「ちがうよ。」", "「ちがうよ。」", "「ちがうよ。」")} />
                      <span className="mt-0.5 block">
                        <span className="mr-1 text-[12px] font-black text-[#3A3D55]">
                          <Rich text={k("正しくは", "正《ただ》しくは", "ただしくは")} />
                        </span>
                        <Rich text={data.right} />
                      </span>
                      <span className="mt-0.5 block">
                        <span className="mr-1 text-[12px] font-black text-[#3A3D55]">わけ</span>
                        {kind === "best" ? <Rich text={data.why} /> : <Rich text={k("（わけは言わない）", "（わけは言《い》わない）", "（わけは いわない）")} />}
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {picked && (
            <>
              <p className="m-0 mt-3 rounded-[12px] bg-white px-3.5 py-2.5 text-[14px] font-bold leading-[1.8]">
                <Rich
                  text={
                    picked === "best"
                      ? k("わけまで伝えたので、ハルは納得しました。", "わけまで伝《つた》えたので、ハルはなっとくしたよ。", "わけまで つたえたので、ハルは なっとく したよ。")
                      : picked === "noWhy"
                        ? k("おしい。正しい内容は合っています。わけも伝えると、ハルは納得します。", "おしい。正《ただ》しい内容《ないよう》は合《あ》っているよ。わけも伝《つた》えると、ハルはなっとくするよ。", "おしい。ただしい ことは あって いるよ。わけも つたえると、ハルは なっとく するよ。")
                        : k("ハルの思いこみは、よくあるまちがいです。正しい内容とわけを、上でたしかめましょう。", "ハルの思《おも》いこみは、よくあるまちがい。正《ただ》しい内容《ないよう》とわけを、上《うえ》でたしかめよう。", "ハルの おもいこみは、よく ある まちがい。ただしい ことと わけを、うえで たしかめよう。")
                  }
                />
              </p>
              {picked === "best" && (
                <Bubble face="happy">
                  <Rich text={data.ack} />
                </Bubble>
              )}
              <button type="button" onClick={() => setStep(2)} className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black text-[#15172B]">
                <Rich text={k("つぎへ：ハルの言い直しを聞く", "つぎへ：ハルの言《い》い直《なお》しを聞《き》く", "つぎへ：ハルの いいなおしを きく")} />
              </button>
            </>
          )}
        </>
      ) : (
        <>
          <p className="m-0 mt-4 text-[14px] font-black">
            <Rich text={k("ハルが、自分の言葉で言い直しました。", "ハルが、自分《じぶん》の言葉《ことば》で言《い》い直《なお》したよ。", "ハルが、じぶんの ことばで いいなおしたよ。")} />
          </p>
          <Bubble face="normal">
            <Rich text={data.restatement.text} />
          </Bubble>
          {judged === null ? (
            <>
              <p className="m-0 mt-3 text-[14px] font-black">
                <Rich text={k("この言い直しは、合っている？", "この言《い》い直《なお》しは、合《あ》っている？", "この いいなおしは、あって いる？")} />
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => judge(false)} className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-black text-[#15172B]">
                  <Rich text={k("合っている", "合《あ》っている", "あって いる")} />
                </button>
                <button type="button" onClick={() => judge(true)} className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-black text-[#15172B]">
                  <Rich text={k("ちがう所がある", "ちがう所《ところ》がある", "ちがう ところが ある")} />
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="m-0 mt-3 rounded-[12px] bg-white px-3.5 py-2.5 text-[14px] font-bold leading-[1.8]">
                <span className="font-black text-[#1533B8]">{judged === data.restatement.flawed ? "○　" : "✕　"}</span>
                {data.restatement.flawed ? (
                  <>
                    <Rich text={k("この言い直しには、ちがう所があります。", "この言《い》い直《なお》しには、ちがう所《ところ》があるよ。", "この いいなおしには、ちがう ところが あるよ。")} />
                    {data.restatement.flaw && (
                      <span className="mt-1 block">
                        <Rich text={data.restatement.flaw} />
                      </span>
                    )}
                    {data.restatement.fix && (
                      <span className="mt-1 block">
                        <span className="mr-1 text-[12px] font-black text-[#3A3D55]">
                          <Rich text={k("正しくは", "正《ただ》しくは", "ただしくは")} />
                        </span>
                        <Rich text={data.restatement.fix} />
                      </span>
                    )}
                  </>
                ) : (
                  <Rich text={k("この言い直しは、合っています。", "この言《い》い直《なお》しは、合《あ》っているよ。", "この いいなおしは、あって いるよ。")} />
                )}
              </p>
              {done && <Result done={done} k={k} />}
            </>
          )}
        </>
      )}

      {done && (
        <div className="mt-3 grid gap-2">
          <a href="#lec-retry" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-4 py-2 text-[15px] font-black text-white no-underline">
            <span>
              <Rich text={k("もう一度ためす", "もう一度《いちど》ためす", "もう いちど ためす")} />
            </span>
            <span aria-hidden="true">↓</span>
          </a>
          <Link href={oshieruHref} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14px] font-black text-[#15172B] no-underline">
            <span>
              <span className="block text-[12px] font-bold text-[#3A3D55]">
                <Rich text={k("もっと教える", "もっと教《おし》える", "もっと おしえる")} />
              </span>
              <Rich text={k("自分の言葉で、AIのハルと話す（オシエル）", "自分《じぶん》の言葉《ことば》で、AIのハルと話《はな》す（オシエル）", "じぶんの ことばで、AIの ハルと はなす（オシエル）")} />
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <button type="button" onClick={retry} className="min-h-[40px] justify-self-start bg-transparent p-0 text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
            <Rich text={k("もう一度教える", "もう一度《いちど》教《おし》える", "もう いちど おしえる")} />
          </button>
        </div>
      )}
    </section>
  );
}

function Bubble({ face, children }: { face: "normal" | "thinking" | "happy"; children: React.ReactNode }) {
  return (
    <div className="mt-3 flex items-start gap-2.5">
      <Haru face={face} size={40} />
      <p className="m-0 min-w-0 flex-1 rounded-[14px] rounded-tl-[4px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[14.5px] font-bold leading-[1.8]">{children}</p>
    </div>
  );
}

function Result({ done, k }: { done: { pick: boolean; judge: boolean }; k: (std: string, kid: string, low?: string) => string }) {
  return (
    <p className="m-0 mt-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3.5 py-2.5 text-[14px] font-black leading-[1.8]">
      <Rich text={k("教え方", "教《おし》え方《かた》", "おしえかた")} />
      <span className="mx-1 text-[#1533B8]">{done.pick ? "○" : "△"}</span>
      <span className="mx-1.5 text-[#C9C6B4]">／</span>
      <Rich text={k("言い直しを見ぬく", "言《い》い直《なお》しを見《み》ぬく", "いいなおしを みぬく")} />
      <span className="mx-1 text-[#1533B8]">{done.judge ? "○" : "✕"}</span>
    </p>
  );
}
