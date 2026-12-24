"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Rich } from "@/components/lecture/Rich";
import { patchToki, useToki } from "@/lib/course/tokiStore";
import { TOKI_PLAN } from "@/lib/course/toki";
import { trackEvent } from "@/lib/analytics";

// 冬期講習のたしかめテスト（2026-12-24）。時間割で学んだ単元だけから、1単元1問ずつ出す（多いときは間引く）。
// 問いは図解レクチャーの確認の問い。頭の中で答えて、できた／まだ を自分でえらぶ（単元ページの「ためす」と同じ形）。
// 「まだ」の単元には、もう一度読む道と、前の学年の単元へさかのぼる道を出す。記録はこの端末だけ。
export interface TokiQ {
  name: string;
  qs: [string, string, string][];
  back?: { href: string; label: string; why: string };
}
const MAX = 14;
const noop = () => () => {};

export function TokiTest({ grade, data, fallback, kids }: { grade: string; data: Record<string, TokiQ>; fallback: string[]; kids: boolean }) {
  const plan = useToki();
  const t = useSyncExternalStore(noop, () => (new URLSearchParams(window.location.search).get("t") === "2" ? 2 : 1), () => 0) as 0 | 1 | 2;
  const [marks, setMarks] = useState<boolean[]>([]);
  const [open, setOpen] = useState(false);
  const [again, setAgain] = useState(false);
  if (!t) return <p className="m-0 mt-6 text-[14px] text-[#3A3D55]">問いを用意しています。</p>;

  const mine = plan && plan.grade === grade && plan.days ? plan : null;
  const cut = mine ? mine.days!.findIndex((d) => d.includes("t:1")) : -1;
  const ids = mine ? mine.days!.slice(0, t === 1 && cut >= 0 ? cut : undefined).flat().filter((x) => x.startsWith("u:")).map((x) => x.slice(2)) : fallback;
  const all = ids.filter((u) => data[u]?.qs.length);
  const units = all.length <= MAX ? all : Array.from({ length: MAX }, (_, i) => all[Math.floor((i * all.length) / MAX)]);
  const total = units.length;
  const saved = !again && mine?.scores?.[t] ? { score: mine.scores[t], miss: mine.miss?.[t] ?? [] } : null;
  const done = marks.length === total && total > 0;
  const result = done ? { score: [marks.filter(Boolean).length, total] as [number, number], miss: units.filter((_, i) => !marks[i]) } : saved;
  if (!total) return <p className="m-0 mt-6 text-[14px]">この学年の時間割がまだありません。</p>;

  const mark = (ok: boolean) => {
    const next = [...marks, ok];
    setMarks(next);
    setOpen(false);
    if (next.length === total) {
      const score: [number, number] = [next.filter(Boolean).length, total];
      trackEvent("toki_test_done", { t, score: score[0], total });
      if (mine) patchToki((s) => ({ done: [...new Set([...(s.done ?? []), `t:${t}`])], scores: { ...s.scores, [t]: score }, miss: { ...s.miss, [t]: units.filter((_, i) => !next[i]) } }));
    }
  };

  if (result) {
    const miss = result.miss.filter((u) => data[u]);
    return (
      <section className="mt-5">
        <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-5 text-center shadow-[3px_3px_0_#15172B]">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">できた</p>
          <p className="m-0 text-[40px] font-black leading-tight">
            {result.score[0]}
            <span className="text-[20px]">／{result.score[1]}</span>
          </p>
        </div>
        {miss.length > 0 ? (
          <>
            <h2 className="m-0 mt-6 text-[18px] font-black">
              <Rich text={kids ? "「まだ」の 単元《たんげん》は、ここから もどれます" : "「まだ」の単元は、ここからもどれます"} />
            </h2>
            <ul className="m-0 mt-2.5 grid list-none gap-2.5 p-0">
              {miss.map((u) => {
                const b = data[u].back;
                return (
                  <li key={u} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                    <b className="block text-[15px]">
                      <Rich text={data[u].name} />
                    </b>
                    <Link href={`/learn/lecture/${u}`} className="mt-1 flex min-h-[44px] items-center text-[14px] font-bold text-[#1533B8] underline underline-offset-2">
                      <Rich text={kids ? "図解《ずかい》で もう一度《いちど》 読《よ》む →" : "図解でもう一度読む →"} />
                    </Link>
                    {b && (
                      <Link href={b.href} onClick={() => trackEvent("toki_saka_open", { unit: u })} className="mt-1 block rounded-[10px] bg-[#EEF1FD] px-3 py-2.5 text-[14px] font-black leading-snug text-[#15172B] no-underline">
                        <span className="block text-[12px] text-[#1533B8]">
                          <Rich text={kids ? "もとに なる 単元《たんげん》へ さかのぼる" : "もとになる単元へさかのぼる"} />
                        </span>
                        {b.label} →
                        <span className="mt-0.5 block text-[12.5px] font-normal text-[#3A3D55]">{b.why}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="m-0 mt-4 text-[15px] font-bold leading-relaxed">
            <Rich text={kids ? "ぜんぶ できました。この ちょうしで、つぎの コマへ。" : "ぜんぶできました。この調子で、次のコマへ。"} />
          </p>
        )}
        {mine && (
          <Link href={`${TOKI_PLAN}#kyou`} className="mt-5 flex min-h-[56px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[15px] font-black text-white no-underline">
            <span><Rich text={kids ? "時間割《じかんわり》に もどって、スタンプを おす" : "時間割にもどって、スタンプをおす"} /></span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        <button
          type="button"
          onClick={() => {
            setMarks([]);
            setAgain(true);
          }}
          className="mt-3 min-h-[44px] bg-transparent p-0 text-[13.5px] font-bold text-[#3A3D55] underline underline-offset-2"
        >
          <Rich text={kids ? "もう一度《いちど》 やる" : "もう一度やる"} />
        </button>
      </section>
    );
  }

  const u = units[marks.length];
  const qs = data[u].qs;
  const [q, a, why] = qs[Math.min(t - 1, qs.length - 1)];
  return (
    <section className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[3px_3px_0_#15172B] sm:p-5">
      <p className="m-0 flex items-center justify-between text-[12.5px] font-bold text-[#3A3D55]">
        <span><Rich text={data[u].name} /></span>
        <span>{marks.length + 1}／{total}</span>
      </p>
      <p className="m-0 mt-3 text-[16px] font-bold leading-[1.8]"><Rich text={q} /></p>
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="mt-4 min-h-[52px] w-full rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black">
          <Rich text={kids ? "頭《あたま》の中《なか》で答《こた》えたら、答《こた》えを見《み》る" : "頭の中で答えたら、答えを見る"} />
        </button>
      ) : (
        <>
          <div className="mt-3 rounded-[12px] bg-[#FFFBE6] px-3.5 py-2.5">
            <p className="m-0 text-[15.5px] font-black"><Rich text={a} /></p>
            <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]"><Rich text={why} /></p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => mark(true)} className="min-h-[52px] rounded-full border-[1.5px] border-[#15172B] bg-[#1533B8] text-[15px] font-black text-white">できた</button>
            <button type="button" onClick={() => mark(false)} className="min-h-[52px] rounded-full border-[1.5px] border-[#15172B] bg-white text-[15px] font-black">まだ</button>
          </div>
        </>
      )}
    </section>
  );
}
