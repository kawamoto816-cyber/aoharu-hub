"use client";

import { useMemo, useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import { QrCode } from "@/components/season/QrCode";
import { trackEvent } from "@/lib/analytics";
import type { YogoCard } from "@/lib/yogo/cards";

// 用語の暗記カード（2026-12-20 第5便 L4）。
// 画面：カードをおすと答えが出る。「おぼえた」「もう一度」で分けて、さいごに「もう一度」のカードだけやり直せる。
// 印刷：左に説明（用語のところは（　　　））、右に用語。よこの線で切って、まん中の点線で折ると紙のカードになる。
// 何をおぼえたかは、ページを開いている間だけ持つ（どこにも送らない・残さない）。

const SITE = "https://app.bluespring.co.jp";
type Mode = "d" | "t";
type Order = "r" | "m";
type Mark = "ok" | "ng";

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function YogoCards({ setId, setName, kids, cards, path }: { setId: string; setName: string; kids: boolean; cards: YogoCard[]; path: string }) {
  const units = useMemo(() => {
    const m = new Map<string, { id: string; name: string; n: number }>();
    for (const c of cards) {
      const u = m.get(c.unit);
      if (u) u.n++;
      else m.set(c.unit, { id: c.unit, name: c.unitName, n: 1 });
    }
    return [...m.values()];
  }, [cards]);
  const [mode, setMode] = useState<Mode>("d");
  const [order, setOrder] = useState<Order>("r");
  const [unit, setUnit] = useState("");
  const [seed, setSeed] = useState(1);
  const [retry, setRetry] = useState<number[] | null>(null);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [marks, setMarks] = useState<Record<number, Mark>>({});

  // 単元でしぼり、「まぜる」のときは並べかえる（カードは cards の中で何番目かで持つ）
  const base = useMemo(() => {
    const idx = cards.map((_c, i) => i).filter((i) => !unit || cards[i].unit === unit);
    if (order === "m" && idx.length > 1) {
      const r = rng(seed * 7919 + idx.length);
      for (let k = idx.length - 1; k > 0; k--) {
        const j = Math.floor(r() * (k + 1));
        [idx[k], idx[j]] = [idx[j], idx[k]];
      }
    }
    return idx;
  }, [cards, unit, order, seed]);
  const deck = retry ?? base;
  const done = pos >= deck.length;
  const cur = done ? undefined : cards[deck[pos]];
  const okCount = deck.reduce((a, i) => a + (marks[i] === "ok" ? 1 : 0), 0);
  const ngList = deck.filter((i) => marks[i] === "ng");

  const restart = () => {
    setRetry(null);
    setPos(0);
    setFlipped(false);
    setMarks({});
  };
  const mark = (m: Mark) => {
    if (!cur) return;
    const next = { ...marks, [deck[pos]]: m };
    setMarks(next);
    setFlipped(false);
    if (pos + 1 >= deck.length) trackEvent("yogo_cards_done", { id: setId, n: String(deck.length), ok: String(deck.reduce((a, i) => a + (next[i] === "ok" ? 1 : 0), 0)) });
    setPos(pos + 1);
  };
  const print = () => {
    trackEvent("yogo_cards_print", { id: setId, n: String(base.length) });
    window.print();
  };

  const T = kids
    ? {
        modeD: "説明《せつめい》を 見《み》て、ことばを 答《こた》える",
        modeT: "ことばを 見《み》て、意味《いみ》を 言《い》う",
        orderR: "単元《たんげん》の じゅん",
        orderM: "まぜる",
        all: "ぜんぶの 単元《たんげん》",
        flip: "めくる",
        again: "もう一度《いちど》",
        ok: "おぼえた",
        prev: "前《まえ》の カード",
        ans: "答《こた》え",
        mean: "意味《いみ》",
        of: "まい目《め》",
        known: "おぼえた",
        doneTitle: "さいごまで めくりました",
        retry: "「もう一度《いちど》」の カードだけ、やり直《なお》す",
        restart: "はじめから",
        print: "おって 作《つく》る カードを 印刷《いんさつ》する",
        tap: "カードを おすと、答《こた》えが 出《で》ます",
        cardTitle: "暗記《あんき》カード",
        pick: "カードの えらび方《かた》",
        paper: "紙《かみ》の カードに する",
        howto: "① よこの 線《せん》で 切《き》る　② まん中《なか》の 点線《てんせん》で 山《やま》おりに して、のりで はる　→ 表《おもて》が 説明《せつめい》、うらが ことばの カードに なります。切《き》らずに、点線《てんせん》で 紙《かみ》ごと おって、答《こた》えを かくす 使《つか》い方《かた》も できます。",
        go: "語《ご》",
      }
    : {
        modeD: "説明を見て、用語を答える",
        modeT: "用語を見て、意味を言う",
        orderR: "単元の順",
        orderM: "まぜる",
        all: "ぜんぶの単元",
        flip: "めくる",
        again: "もう一度",
        ok: "おぼえた",
        prev: "前のカード",
        ans: "答え",
        mean: "意味",
        of: "まい目",
        known: "おぼえた",
        doneTitle: "さいごまでめくりました",
        retry: "「もう一度」のカードだけ、やり直す",
        restart: "はじめから",
        print: "折って作るカードを印刷する",
        tap: "カードをおすと、答えが出ます",
        cardTitle: "暗記カード",
        pick: "カードのえらび方",
        paper: "紙のカードにする",
        howto: "① よこの線で切る　② まん中の点線で山折りにして、のりではる　→ 表が説明、裏が用語のカードになります。切らずに、点線で紙ごと折って、答えをかくす使い方もできます。",
        go: "語",
      };
  const seg = (on: boolean) => `min-h-[40px] rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13px] font-black ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
  const big = "min-h-[52px] flex-1 rounded-[14px] border-[1.5px] border-[#15172B] px-4 text-[16px] font-black text-[#15172B]";

  return (
    <div>
      <style>{`@media print { @page { size: A4 portrait; margin: 12mm; } }`}</style>

      <div className="print:hidden">
        <p className="m-0 flex items-center justify-between text-[13px] font-black text-[#3A3D55]" aria-live="polite">
          <span>
            <Rich text={done ? T.doneTitle : `${pos + 1}／${deck.length}${T.of}`} />
          </span>
          <span>
            {T.known} {okCount}／{deck.length}
          </span>
        </p>

        {cur ? (
          <>
            <button
              type="button"
              onClick={() => setFlipped((v) => !v)}
              aria-label="カードをめくる"
              className="mt-2 flex min-h-[230px] w-full flex-col justify-center rounded-[18px] border-2 border-[#15172B] bg-white p-5 text-left text-[#15172B] shadow-[0_4px_0_#15172B]"
            >
              <span className="block text-[12px] font-black text-[#1533B8]">
                <Rich text={cur.unitName} />
              </span>
              <span className={`mt-2 block font-black ${mode === "d" ? (kids ? "text-[18px] leading-[2.1]" : "text-[18px] leading-relaxed") : "text-[26px] leading-snug"}`}>
                <Rich text={mode === "d" ? cur.cloze : cur.term} />
              </span>
              {flipped ? (
                <span className="mt-4 block border-t-[1.5px] border-dashed border-[#15172B] pt-3">
                  <span className="block text-[12px] font-black text-[#3A3D55]">
                    <Rich text={mode === "d" ? T.ans : T.mean} />
                  </span>
                  <span className={`mt-1 block font-black ${mode === "d" ? "text-[26px] leading-snug text-[#1533B8]" : kids ? "text-[16px] leading-[2.1]" : "text-[16px] leading-relaxed"}`}>
                    <Rich text={mode === "d" ? cur.term : cur.text} />
                  </span>
                </span>
              ) : (
                <span className="mt-4 block text-[12px] font-bold text-[#3A3D55]">
                  <Rich text={T.tap} />
                </span>
              )}
            </button>
            <div className="mt-3 flex gap-2">
              {flipped ? (
                <>
                  <button type="button" onClick={() => mark("ng")} className={`${big} bg-white`}>
                    <Rich text={T.again} />
                  </button>
                  <button type="button" onClick={() => mark("ok")} className={`${big} bg-[#FFE45C]`}>
                    {T.ok}
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => setFlipped(true)} className={`${big} bg-[#FFE45C]`}>
                  {T.flip}
                </button>
              )}
            </div>
            {pos > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPos(pos - 1);
                  setFlipped(false);
                }}
                className="mt-1 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2"
              >
                <span>
                  ← <Rich text={T.prev} />
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="mt-2 rounded-[18px] border-2 border-[#15172B] bg-[#FFFBE6] p-5">
            <p className="m-0 text-[20px] font-black">
              {T.known} {okCount}／{deck.length}
            </p>
            <div className="mt-3 grid gap-2">
              {ngList.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setRetry(ngList);
                    setPos(0);
                    setFlipped(false);
                    setMarks({});
                  }}
                  className="min-h-[52px] rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[15px] font-black text-[#15172B]"
                >
                  <Rich text={`${T.retry}（${ngList.length}）`} />
                </button>
              )}
              <button type="button" onClick={restart} className="min-h-[48px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B]">
                {T.restart}
              </button>
            </div>
          </div>
        )}

        <h2 className="m-0 mt-7 text-[15px] font-black">
          <Rich text={T.pick} />
        </h2>
        <div className="mt-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={mode === "d"}
            onClick={() => {
              setMode("d");
              setFlipped(false);
            }}
            className={seg(mode === "d")}
          >
            <Rich text={T.modeD} />
          </button>
          <button
            type="button"
            aria-pressed={mode === "t"}
            onClick={() => {
              setMode("t");
              setFlipped(false);
            }}
            className={seg(mode === "t")}
          >
            <Rich text={T.modeT} />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={order === "r"}
            onClick={() => {
              setOrder("r");
              restart();
            }}
            className={seg(order === "r")}
          >
            <Rich text={T.orderR} />
          </button>
          <button
            type="button"
            aria-pressed={order === "m"}
            onClick={() => {
              setOrder("m");
              setSeed((v) => v + 1);
              restart();
            }}
            className={seg(order === "m")}
          >
            {T.orderM}
          </button>
          {units.length > 1 && (
            <select
              value={unit}
              onChange={(e) => {
                setUnit(e.target.value);
                restart();
              }}
              aria-label="単元をえらぶ"
              className="min-h-[44px] max-w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-bold"
            >
              <option value="">
                {kids ? "ぜんぶの単元" : T.all}（{cards.length}語）
              </option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name.replace(/《[^》]*》/g, "").replace(/｜/g, "")}（{u.n}語）
                </option>
              ))}
            </select>
          )}
        </div>

        </div>

        <h2 className="m-0 mt-7 text-[15px] font-black">
          <Rich text={T.paper} />
        </h2>
        <p className={`m-0 mt-1 text-[13px] text-[#3A3D55] ${kids ? "leading-[2]" : "leading-relaxed"}`}>
          <Rich text={T.howto} />
        </p>
        <button type="button" onClick={print} className="mt-2 min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B]">
          <Rich text={`${T.print}（${base.length}${T.go}）`} />
        </button>
      </div>

      {/* 印刷のときだけ：折って作るカード（左＝説明、右＝用語） */}
      <section className="relative hidden print:block" aria-hidden="true">
        <p className="m-0 pr-[84px] text-[17px] font-black">
          <Rich text={`${setName}の${T.cardTitle}（${base.length}${T.go}）`} />
        </p>
        <QrCode url={`${SITE}${path}`} size={68} label="この暗記カードの QR コード" className="absolute right-0 top-0" />
        <p className={`m-0 mt-1 pr-[84px] text-[10px] text-[#3A3D55] ${kids ? "leading-[2]" : "leading-relaxed"}`}>
          <Rich text={T.howto} />
        </p>
        <p className="m-0 mt-0.5 text-[9px] text-[#3A3D55]">アオハルラーン　app.bluespring.co.jp{path}</p>
        <div className="mt-3">
          {base.map((i) => {
            const c = cards[i];
            return (
              <div key={i} className="-mt-px grid min-h-[30mm] break-inside-avoid grid-cols-2 border border-[#555]">
                <div className="flex flex-col justify-center border-r border-dashed border-[#555] px-[4mm] py-[3mm]">
                  <p className={`m-0 text-[12px] font-bold ${kids ? "leading-[2.1]" : "leading-relaxed"}`}>
                    <Rich text={c.cloze} />
                  </p>
                </div>
                <div className="flex flex-col justify-center px-[4mm] py-[3mm]">
                  <p className="m-0 text-[20px] font-black leading-snug">
                    <Rich text={c.term} />
                  </p>
                  <p className="m-0 mt-1 text-[9px] text-[#3A3D55]">
                    <Rich text={c.unitName} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
