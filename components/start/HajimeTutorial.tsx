"use client";

import Link from "next/link";
import { useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import type { TeachOptionKind } from "@/lib/oshieru/pick";
import { lectureV2Href } from "@/lib/lecture/v2";
import { trackEvent } from "@/lib/analytics";

// アオハルラーンのはじめかた（5画面。2026-12-16 戦略キュー S40）。
// 1 あるある → 2 60秒の体験（ためす → ハルに教える）→ 3 約束 → 4 宣言 → 5 最初の1単元。
// AI は呼ばない。名前や学校は聞かない。宣言はこの端末にだけ保存する。

export interface HajimeDemo {
  level: "sho" | "chu" | "ko";
  unit: string;
  name: string;
  check: { q: string; a: string; why: string };
  teach: { opener: string; right: string; why: string; ack: string; order: TeachOptionKind[] };
}

const PAINS = [
  { key: "read", label: "教科書を読んでも、よくわからない" },
  { key: "test", label: "わかったつもりでも、テストでできない" },
  { key: "where", label: "どこからやり直せばいいか、わからない" },
] as const;
const PAIN_REPLY: Record<(typeof PAINS)[number]["key"], string> = {
  read: "読むだけだと、わかったかどうかが自分で見えません。アオハルラーンでは、読む前に3問ためして、自分の「わからない」を先に見つけます。",
  test: "「わかった」と「できる」はちがいます。アオハルラーンでは、読んだあとにもう一度ためして、さらに人に教えてみて、できるかをたしかめます。",
  where: "まちがえた問題には、その前に必要な単元があります。アオハルラーンでは、つまずいたら前の学年までさかのぼる道を、1つだけ出します。",
};
const LEVELS = [
  { key: "sho", label: "小学生" },
  { key: "chu", label: "中学生" },
  { key: "ko", label: "高校生" },
] as const;
const GOALS = [
  { key: "teiki", label: "定期テストにそなえたい", href: "/learn/teiki", cta: "テストの日から計画を作る" },
  { key: "haru", label: "前の学年の苦手をなくしたい", href: "/learn/haru", cta: "さかのぼる単元を見る" },
  { key: "kentei", label: "検定（漢検・英検・数検）にそなえたい", href: "/learn/kentei", cta: "級をえらぶ" },
  { key: "unit", label: "まずは1単元やってみたい", href: "", cta: "" },
] as const;
const STEPS = ["あるある", "体験", "約束", "宣言", "はじめる"];
const btn = "min-h-[48px] w-full rounded-[14px] border-[1.5px] border-[#15172B] px-4 text-left text-[15px] font-black";
const KEY = "aoharu_hajime_v1";

export function HajimeTutorial({ demos }: { demos: HajimeDemo[] }) {
  const [step, setStep] = useState(0);
  const [pain, setPain] = useState<(typeof PAINS)[number]["key"] | null>(null);
  const [level, setLevel] = useState<HajimeDemo["level"] | null>(null);
  const [goal, setGoal] = useState<(typeof GOALS)[number]["key"] | null>(null);
  const demo = demos.find((d) => d.level === level) ?? null;
  const next = () => {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };
  return (
    <div>
      <ol aria-label="すすみぐあい" className="m-0 flex list-none gap-1 p-0">
        {STEPS.map((s, i) => (
          <li key={s} className={`flex-1 rounded-full py-1 text-center text-[11px] font-black ${i <= step ? "bg-[#15172B] text-white" : "bg-[#E7E5DA] text-[#5A5D75]"}`}>
            {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section className="mt-6">
          <h1 className="m-0 text-[24px] font-black leading-snug">勉強していて、いちばん近いのは？</h1>
          <div className="mt-4 grid gap-2">
            {PAINS.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={pain === p.key}
                onClick={() => {
                  setPain(p.key);
                  trackEvent("tut_pain", { choice: p.key, v: "hajime" });
                }}
                className={`${btn} ${pain === p.key ? "bg-[#15172B] text-white" : "bg-white"}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          {pain && (
            <>
              <p className="m-0 mt-4 rounded-[14px] bg-[#FFFBE6] p-4 text-[15px] leading-relaxed">{PAIN_REPLY[pain]}</p>
              <button type="button" onClick={next} className={`${btn} mt-4 bg-[#FFE45C] text-center`}>
                60秒でためしてみる →
              </button>
            </>
          )}
        </section>
      )}

      {step === 1 && <Demo demos={demos} level={level} setLevel={setLevel} demo={demo} onDone={next} />}

      {step === 2 && (
        <section className="mt-6">
          <h1 className="m-0 text-[24px] font-black leading-snug">アオハルラーンの学び方</h1>
          <ol className="m-0 mt-4 grid list-none gap-2 p-0">
            {[
              ["宣言", "何のために、いつまでに。目標を1つ決める"],
              ["ためす", "読む前に3問。自分の「わからない」を先に見つける"],
              ["わかる", "図と授業で、わからなかった所だけ読む"],
              ["教える", "まちがえているハルに、正しく教える"],
              ["報告", "きょうの記録を、家の人に送る（名前は入らない）"],
            ].map(([h, t], i) => (
              <li key={h} className="flex gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">{i + 1}</span>
                <span>
                  <b className="block text-[15px]">{h}</b>
                  <span className="text-[13.5px] text-[#3A3D55]">{t}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-3 text-[14px] leading-relaxed text-[#3A3D55]">まちがえたら、前の学年までさかのぼります。授業と問題は無料で、登録しなくても使えます。</p>
          <button type="button" onClick={next} className={`${btn} mt-4 bg-[#FFE45C] text-center`}>
            目標を決める →
          </button>
        </section>
      )}

      {step === 3 && (
        <section className="mt-6">
          <h1 className="m-0 text-[24px] font-black leading-snug">あなたの目標は？</h1>
          <div className="mt-4 grid gap-2">
            {GOALS.map((g) => (
              <button key={g.key} type="button" aria-pressed={goal === g.key} onClick={() => setGoal(g.key)} className={`${btn} ${goal === g.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
                {g.label}
              </button>
            ))}
          </div>
          {goal && (
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.setItem(KEY, JSON.stringify({ goal, level, at: Date.now() }));
                } catch {
                  /* 保存できなくても進める */
                }
                trackEvent("tut_declare", { goal, level: level ?? "", v: "hajime" });
                next();
              }}
              className={`${btn} mt-4 bg-[#FFE45C] text-center`}
            >
              「毎日1単元」で、これを目標にする
            </button>
          )}
        </section>
      )}

      {step === 4 && (
        <section className="mt-6">
          <h1 className="m-0 text-[24px] font-black leading-snug">きょうの1単元から</h1>
          <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">いまの体験と同じ流れ（ためす → わかる → 教える → 報告）で、1単元ずつ進めます。</p>
          <div className="mt-4 grid gap-2">
            {(() => {
              const g = GOALS.find((x) => x.key === goal);
              const first = g && g.href ? { href: g.href, label: g.cta } : demo ? { href: lectureV2Href(demo.unit), label: `「${demo.name}」をやってみる` } : { href: "/learn", label: "単元をえらぶ" };
              return (
                <Link
                  href={first.href}
                  onClick={() => trackEvent("tut_first_unit", { goal: goal ?? "", v: "hajime" })}
                  className="flex min-h-[52px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[15px] font-black text-[#15172B] no-underline"
                >
                  <span>{first.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              );
            })()}
            <Link href="/learn" className="flex min-h-[44px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
              <span>ほかの単元をえらぶ</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

function Demo({ demos, level, setLevel, demo, onDone }: { demos: HajimeDemo[]; level: HajimeDemo["level"] | null; setLevel: (l: HajimeDemo["level"]) => void; demo: HajimeDemo | null; onDone: () => void }) {
  const [shown, setShown] = useState(false);
  const [self, setSelf] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<TeachOptionKind | null>(null);
  const reset = (l: HajimeDemo["level"]) => {
    setLevel(l);
    setShown(false);
    setSelf(null);
    setPicked(null);
  };
  const label = (k: TeachOptionKind, d: HajimeDemo) => (k === "agree" ? "うん、そのとおりだよ" : k === "noWhy" ? `ちがうよ。${d.teach.right}` : `ちがうよ。${d.teach.right}。${d.teach.why}`);
  return (
    <section className="mt-6">
      <h1 className="m-0 text-[24px] font-black leading-snug">60秒でためす</h1>
      <p className="m-0 mt-1 text-[14px] text-[#3A3D55]">学校をえらんでください。</p>
      <div className="mt-3 flex gap-2">
        {LEVELS.filter((l) => demos.some((d) => d.level === l.key)).map((l) => (
          <button key={l.key} type="button" aria-pressed={level === l.key} onClick={() => reset(l.key)} className={`min-h-[44px] flex-1 rounded-[12px] border-[1.5px] border-[#15172B] text-[14px] font-black ${level === l.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
            {l.label}
          </button>
        ))}
      </div>
      {demo && (
        <div className="mt-5 grid gap-4">
          <div className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
            <p className="m-0 text-[12px] font-black text-[#1533B8]">① ためす（{demo.name}）</p>
            <p className="m-0 mt-1.5 text-[15px] font-bold leading-relaxed">
              <Rich text={demo.check.q} />
            </p>
            {!shown ? (
              <button type="button" onClick={() => setShown(true)} className="mt-3 min-h-[44px] rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black">
                頭の中で答えたら、答えを見る
              </button>
            ) : (
              <div className="mt-3 rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                <p className="m-0 text-[15px] font-black">
                  答え：<Rich text={demo.check.a} />
                </p>
                <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                  <Rich text={demo.check.why} />
                </p>
                <div className="mt-2 flex gap-2">
                  {[true, false].map((v) => (
                    <button key={String(v)} type="button" aria-pressed={self === v} onClick={() => setSelf(v)} className={`min-h-[40px] flex-1 rounded-full border-[1.5px] border-[#15172B] text-[13px] font-black ${self === v ? "bg-[#15172B] text-white" : "bg-white"}`}>
                      {v ? "できた" : "まだ"}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {self !== null && (
            <div className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
              <p className="m-0 text-[12px] font-black text-[#1533B8]">② ハルに教える</p>
              <p className="m-0 mt-1.5 rounded-[12px] bg-[#EEF2FF] px-3 py-2 text-[14.5px] leading-relaxed">
                ハル「<Rich text={demo.teach.opener} />」
              </p>
              <p className="m-0 mt-2 text-[13px] font-bold">どう教える？</p>
              <div className="mt-1.5 grid gap-2">
                {demo.teach.order.map((k) => {
                  const sel = picked === k;
                  const tone = !picked ? "bg-white" : k === "best" ? "bg-[#DFF3E4]" : sel ? "bg-[#FBE3E0]" : "bg-white opacity-60";
                  return (
                    <button
                      key={k}
                      type="button"
                      disabled={!!picked}
                      onClick={() => {
                        setPicked(k);
                        trackEvent("tut_demo_done", { unit: demo.unit, pick: k, v: "hajime" });
                      }}
                      className={`rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-2.5 text-left text-[14px] leading-relaxed ${tone}`}
                    >
                      <Rich text={label(k, demo)} />
                      {picked && k === "best" ? "　○" : sel ? (k === "noWhy" ? "　△" : "　✕") : ""}
                    </button>
                  );
                })}
              </div>
              {picked && (
                <p className="m-0 mt-3 text-[14px] leading-relaxed">
                  {picked === "best" ? (
                    <>
                      ハル「<Rich text={demo.teach.ack} />」
                    </>
                  ) : picked === "noWhy" ? (
                    "正しい内容は言えました。でも、わけを言わないと、ハルはまた同じまちがいをします。○の教え方を見てみましょう。"
                  ) : (
                    "ハルの思いこみに賛成してしまいました。まちがえた所こそ、教えるチャンスです。○の教え方を見てみましょう。"
                  )}
                </p>
              )}
            </div>
          )}
          {picked && (
            <button type="button" onClick={onDone} className={`${btn} bg-[#FFE45C] text-center`}>
              これがアオハルラーンの学び方 →
            </button>
          )}
        </div>
      )}
    </section>
  );
}
