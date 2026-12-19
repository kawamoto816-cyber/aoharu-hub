"use client";

import { useEffect, useMemo, useState } from "react";
import { QrCode } from "@/components/season/QrCode";
import { SendRow } from "@/components/season/SendRow";
import { trackEvent } from "@/lib/analytics";
import { HT_HOME, HT_SEEDS, HT_TYPES, htBuild, htHash, htNormRange, htTypeLabel, type HtOrder, type HtScript, type HtType } from "@/lib/hyakunin/test";

// 百人一首の暗記テストメーカー（2026-12-20 第5便 M1）。
// 番号の範囲・形・文字・順番をえらぶと、テストと答えのページができる。印刷は window.print()。
// えらんだ内容は、ページのリンク（# のうしろ）に入る（番号の範囲と形だけ。名前などは聞かない・残さない）。

const SITE = "https://app.bluespring.co.jp";
const TENS = Array.from({ length: 10 }, (_, i) => [i * 10 + 1, i * 10 + 10] as const);
const WIDE = [
  [1, 20],
  [21, 40],
  [41, 60],
  [61, 80],
  [81, 100],
  [1, 50],
  [51, 100],
  [1, 100],
] as const;
const NUMS = Array.from({ length: 100 }, (_, i) => i + 1);
const asType = (v: string | null): HtType => (v === "k" || v === "p" || v === "z" ? v : "s");
const asScript = (v: string | null): HtScript => (v === "k" ? "k" : "j");
const asOrder = (v: string | null): HtOrder => (v === "m" ? "m" : "r");
const asSeed = (v: string | null): number => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 && n < HT_SEEDS ? n : 0;
};

export function HyakuninTestMaker({ from, to, path }: { from: number; to: number; path: string }) {
  const [a, setA] = useState(from);
  const [b, setB] = useState(to);
  const [type, setType] = useState<HtType>("s");
  const [script, setScript] = useState<HtScript>("j");
  const [order, setOrder] = useState<HtOrder>("r");
  const [seed, setSeed] = useState(0);
  const [ans, setAns] = useState(true);
  const [ready, setReady] = useState(false);

  // 開いたとき：リンクに範囲と形が入っていれば、それを使う
  useEffect(() => {
    const read = () => {
      const h = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      if (!h.get("a") || !h.get("b")) return;
      const [x, y] = htNormRange(Number(h.get("a")), Number(h.get("b")));
      setA(x);
      setB(y);
      setType(asType(h.get("t")));
      setScript(asScript(h.get("h")));
      setOrder(asOrder(h.get("o")));
      setSeed(asSeed(h.get("s")));
    };
    read();
    setReady(true);
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const items = useMemo(() => htBuild(a, b, type, script, order, seed), [a, b, type, script, order, seed]);
  const hash = htHash(a, b, type, script, order, seed);
  // このページのはじめの形（範囲のページの番号・下の句を書く・漢字とかな・番号の順）のままなら、リンクに # をつけない
  const isDefault = a === from && b === to && type === "s" && script === "j" && order === "r";
  const sharePath = isDefault ? path : `${HT_HOME}#${hash}`;

  useEffect(() => {
    if (!ready) return;
    try {
      window.history.replaceState(null, "", isDefault ? window.location.pathname + window.location.search : `#${hash}`);
    } catch {
      /* リンクを書きかえられなくても、そのまま使える */
    }
  }, [ready, isDefault, hash]);

  const setRange = (x: number, y: number) => {
    const [p, q] = htNormRange(x, y);
    setA(p);
    setB(q);
  };
  const print = () => {
    trackEvent("hyakunin_test_print", { from: String(a), to: String(b), type, script, order, ans: ans ? "1" : "0" });
    window.print();
  };

  const typeLabel = htTypeLabel(type);
  const lead = HT_TYPES.find((x) => x.key === type)?.lead ?? "";
  const title = `百人一首テスト　${a}〜${b}番（${HT_TYPES.find((x) => x.key === type)?.short ?? typeLabel}）`;
  const wide = type === "z" || type === "p";
  const seg = (on: boolean) => `min-h-[40px] rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13px] font-black ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
  const chip = (on: boolean) => `min-h-[40px] rounded-[10px] border-[1.5px] border-[#15172B] px-2.5 text-[12.5px] font-black ${on ? "bg-[#FFE45C]" : "bg-white"} text-[#15172B]`;
  const label = "m-0 text-[13px] font-black text-[#3A3D55]";
  const select = "min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[15px] font-bold";

  return (
    <div>
      <style>{`@media print { @page { size: A4 portrait; margin: 12mm; } }`}</style>

      <div className="print:hidden">
        <h2 className="m-0 text-[17px] font-black">1. 番号の範囲をえらぶ</h2>
        <p className={`${label} mt-2`}>10首ずつ</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {TENS.map(([x, y]) => (
            <button key={x} type="button" aria-pressed={a === x && b === y} onClick={() => setRange(x, y)} className={chip(a === x && b === y)}>
              {x}〜{y}
            </button>
          ))}
        </div>
        <p className={`${label} mt-3`}>20首ずつ・まとめて</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {WIDE.map(([x, y]) => (
            <button key={`${x}-${y}`} type="button" aria-pressed={a === x && b === y} onClick={() => setRange(x, y)} className={chip(a === x && b === y)}>
              {x}〜{y}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px] font-bold">
          <label htmlFor="ht-from" className={label}>
            自分でえらぶ
          </label>
          <select id="ht-from" value={a} onChange={(e) => setRange(Number(e.target.value), Math.max(Number(e.target.value), b))} className={select} aria-label="何番から">
            {NUMS.map((n) => (
              <option key={n} value={n}>
                {n}番
              </option>
            ))}
          </select>
          <span>から</span>
          <select id="ht-to" value={b} onChange={(e) => setRange(Math.min(a, Number(e.target.value)), Number(e.target.value))} className={select} aria-label="何番まで">
            {NUMS.map((n) => (
              <option key={n} value={n}>
                {n}番
              </option>
            ))}
          </select>
          <span>まで</span>
        </div>

        <h2 className="m-0 mt-6 text-[17px] font-black">2. テストの形をえらぶ</h2>
        <div className="mt-2 grid gap-3">
          <div>
            <p className={label}>書くところ</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {HT_TYPES.map((t) => (
                <button key={t.key} type="button" aria-pressed={type === t.key} onClick={() => setType(t.key)} className={seg(type === t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className={label}>問いの文字</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={script === "j"} onClick={() => setScript("j")} className={seg(script === "j")}>
                漢字とかな
              </button>
              <button type="button" aria-pressed={script === "k"} onClick={() => setScript("k")} className={seg(script === "k")}>
                ひらがな
              </button>
            </div>
          </div>
          <div>
            <p className={label}>順番</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={order === "r"} onClick={() => setOrder("r")} className={seg(order === "r")}>
                番号の順
              </button>
              <button type="button" aria-pressed={order === "m"} onClick={() => setOrder("m")} className={seg(order === "m")}>
                まぜる
              </button>
            </div>
          </div>
          <div>
            <p className={label}>答えのページ</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={ans} onClick={() => setAns(true)} className={seg(ans)}>
                つける
              </button>
              <button type="button" aria-pressed={!ans} onClick={() => setAns(false)} className={seg(!ans)}>
                つけない
              </button>
            </div>
          </div>
        </div>

        <div className="sticky bottom-2 z-10 mt-5 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 shadow-[0_3px_0_#15172B]">
          <p className="m-0 text-[13.5px] font-black" aria-live="polite">
            {a}〜{b}番・{items.length}首・{typeLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {order === "m" && items.length > 1 && (
              <button type="button" onClick={() => setSeed((v) => (v + 1) % HT_SEEDS)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B]">
                並びを入れかえる
              </button>
            )}
            <button type="button" onClick={print} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B]">
              印刷する・PDFで保存する
            </button>
          </div>
        </div>
      </div>

      {/* テスト（画面では「答えを見る」で開く。印刷では、問い → 答えのページ） */}
      <section className="mt-6 print:mt-0" aria-label="テスト">
        <h2 className="m-0 text-[17px] font-black print:hidden">
          {a}〜{b}番のテスト（{items.length}首・{typeLabel}）
        </h2>
        <div className="hidden print:block">
          <div className="flex items-end justify-between gap-3 border-b-2 border-black pb-1">
            <p className="m-0 text-[17px] font-black leading-tight">{title}</p>
            <p className="m-0 shrink-0 text-[12px]">　　月　　日　　名前（　　　　　　　　　　　　）　　　　／{items.length}</p>
          </div>
          <p className="m-0 mt-1 text-[9.5px] text-[#3A3D55]">アオハルラーンの百人一首テストメーカーで作成　app.bluespring.co.jp{HT_HOME}</p>
        </div>
        <p className="m-0 mt-2 text-[14px] font-bold leading-relaxed print:mt-2 print:text-[12px]">{lead}</p>
        <ol className={`m-0 mt-2 grid list-none gap-2 p-0 print:mt-2 print:block ${wide ? "" : "print:columns-2 print:gap-8"}`}>
          {items.map((c) => (
            <li key={c.n} className="break-inside-avoid rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-3 print:mb-2 print:rounded-none print:border-0 print:p-0">
              <p className="m-0 text-[15px] font-bold leading-relaxed print:text-[12.5px]">
                <span className="mr-2 inline-block min-w-[2.2em] font-black text-[#1533B8] print:text-black">{c.n}</span>
                {c.q}
                {type === "p" && (
                  <span aria-hidden="true" className="hidden font-normal print:inline">
                    　（　　　　　　　　　　　　　　）
                  </span>
                )}
              </p>
              {type !== "p" && <div aria-hidden="true" className="mt-1 hidden h-[24px] border-b border-dashed border-[#999] print:block" />}
              {type === "z" && <div aria-hidden="true" className="hidden h-[26px] border-b border-dashed border-[#999] print:block" />}
              <details className="mt-1.5 print:hidden">
                <summary className="inline-flex min-h-[36px] cursor-pointer list-none items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[12.5px] font-black [&::-webkit-details-marker]:hidden">
                  答えを見る
                </summary>
                <div className="mt-2 rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                  <p className="m-0 text-[15px] font-black leading-relaxed">{c.a}</p>
                  <p className="m-0 text-[12.5px] leading-relaxed text-[#3A3D55]">{c.aKana}</p>
                  {type !== "p" && <p className="m-0 mt-0.5 text-[12px] text-[#3A3D55]">作者：{c.poet}</p>}
                </div>
              </details>
            </li>
          ))}
        </ol>

        {/* 印刷のときだけ：答えのページ（「つけない」のときは出さない） */}
        {ans && (
          <section className="relative hidden print:block print:break-before-page">
            <p className="m-0 pr-[84px] text-[16px] font-black">{title}　答え</p>
            <QrCode url={`${SITE}${sharePath}`} size={72} label="このテストの QR コード" className="absolute right-0 top-0" />
            <p className="m-0 mt-0.5 pr-[84px] text-[9.5px] text-[#3A3D55]">このテストを画面で開く：右の QR コード</p>
            <ol className={`m-0 mt-8 list-none p-0 ${type === "z" ? "" : "columns-2 gap-8"}`}>
              {items.map((c) => (
                <li key={`a-${c.n}`} className="mb-1.5 break-inside-avoid text-[12px] leading-snug">
                  <b className="mr-1.5 inline-block min-w-[2.2em]">{c.n}</b>
                  <b>{c.a}</b>
                  <span className="block pl-[2.6em] text-[10px] text-[#3A3D55]">{c.aKana}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </section>

      <div className="mt-6 print:hidden">
        <SendRow path={sharePath} text={`百人一首テスト ${a}〜${b}番（${typeLabel}・答えつき）`} place="hyakunin_test" />
      </div>
    </div>
  );
}
