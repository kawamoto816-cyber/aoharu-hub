"use client";

import { useMemo, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 英検ライティングの点検（AI の費用がかからない形。2026-12-16 戦略キュー S56）。
// ① ブラウザの中で数える（語数・文・段落・つなぎ言葉・くり返し）② 観点ごとの自己チェック ③ 自分の AI に貼るお願い文。
// 文章はサーバーに送らない。語数・観点は、日本英語検定協会の公式ページで確かめたものだけを型にする。

const TYPES = [
  { key: "g3-essay", label: "3級 英作文", min: 25, max: 35, note: "語数の目安は25語〜35語。自分の考えと、それに沿った理由2つ。" },
  { key: "g2-summary", label: "2級 英文要約", min: 45, max: 55, note: "語数は45〜55語（2025年度第1回から）。" },
  { key: "other", label: "そのほか（語数を入れる）", min: 0, max: 0, note: "問題用紙の指示にある語数を入れてください。" },
] as const;

const CONNECTORS = ["first", "second", "third", "firstly", "secondly", "also", "in addition", "moreover", "however", "but", "because", "so", "therefore", "for example", "for these reasons", "in conclusion", "finally", "on the other hand"];
const STOP = new Set("i you he she it we they a an the is am are was were be been to of in on at for and or but so that this these those my your our their with as by from not do does did have has had will would can could should there here it's i'm don't".split(" "));

const CHECKS = [
  ["内容", "問題で聞かれていることに答えている（意見と、それに沿った理由）"],
  ["構成", "意見 → 理由 → まとめ の順で、つなぎ言葉で流れがわかる"],
  ["語彙", "同じ語ばかりくり返さず、場面に合った語を使っている"],
  ["文法", "主語と動詞、時制、三人称の s、冠詞にまちがいがない"],
] as const;

function analyze(text: string) {
  const words = text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? [];
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => /[A-Za-z]/.test(s));
  const paragraphs = text.split(/\n\s*\n/).filter((p) => /[A-Za-z]/.test(p)).length;
  const lower = ` ${text.toLowerCase().replace(/\s+/g, " ")} `;
  const used = CONNECTORS.filter((c) => new RegExp(`[^a-z]${c}[^a-z]`).test(lower));
  const freq = new Map<string, number>();
  for (const w of words) {
    const k = w.toLowerCase();
    if (k.length < 3 || STOP.has(k)) continue;
    freq.set(k, (freq.get(k) ?? 0) + 1);
  }
  const repeats = [...freq.entries()].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]);
  return { words: words.length, sentences: sentences.length, paragraphs, used, repeats };
}

export function EikenWritingCheck() {
  const [type, setType] = useState<(typeof TYPES)[number]["key"]>("g3-essay");
  const [text, setText] = useState("");
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const t = TYPES.find((x) => x.key === type)!;
  const lo = type === "other" ? min : t.min;
  const hi = type === "other" ? max : t.max;
  const a = useMemo(() => analyze(text), [text]);
  const inRange = lo > 0 && hi > 0 ? a.words >= lo && a.words <= hi : null;
  const prompt = `次の英文は、英検の${t.label === "そのほか（語数を入れる）" ? "ライティング" : t.label}の答案です。${lo && hi ? `語数は${lo}〜${hi}語です。` : ""}\n内容・構成・語彙・文法の4つの観点ごとに、よい所と直す所を日本語で教えてください。答えを全部書き直さず、直す所は1つずつ「なぜか」もそえてください。\n\n---\n${text.trim()}\n---`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      trackEvent("eiken_writing_copy", { type });
    } catch {
      setCopied(false);
    }
  };
  const box = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4";
  return (
    <div className="mt-5 grid gap-4">
      <div className="flex flex-wrap gap-2">
        {TYPES.map((x) => (
          <button key={x.key} type="button" aria-pressed={type === x.key} onClick={() => setType(x.key)} className={`min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] px-3 text-[14px] font-black ${type === x.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
            {x.label}
          </button>
        ))}
      </div>
      <p className="m-0 text-[13px] text-[#3A3D55]">{t.note}</p>
      {type === "other" && (
        <div className="flex items-center gap-2 text-[14px]">
          <input type="number" inputMode="numeric" min={0} value={min || ""} onChange={(e) => setMin(+e.target.value)} className="h-[40px] w-20 rounded-[10px] border-[1.5px] border-[#15172B] px-2" aria-label="語数の下限" />〜
          <input type="number" inputMode="numeric" min={0} value={max || ""} onChange={(e) => setMax(+e.target.value)} className="h-[40px] w-20 rounded-[10px] border-[1.5px] border-[#15172B] px-2" aria-label="語数の上限" />語
        </div>
      )}
      <label className="text-[14px] font-black">
        答案（英文）を貼る・書く
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} className="mt-1.5 block w-full rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-3 text-[15px] font-normal leading-relaxed" placeholder="I think ..." />
      </label>

      <section className={box} aria-label="点検">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">① 数える（この画面の中だけで数えます）</p>
        <ul className="m-0 mt-2 grid gap-1 pl-5 text-[14px]">
          <li>
            語数：<b>{a.words}語</b>
            {inRange === true && "（範囲内）"}
            {inRange === false && <b className="text-[#B42318]">（{a.words < lo ? `${lo - a.words}語たりない` : `${a.words - hi}語多い`}）</b>}
          </li>
          <li>文の数：{a.sentences}　段落：{a.paragraphs}</li>
          <li>つなぎ言葉：{a.used.length ? a.used.join(", ") : <b className="text-[#B42318]">見つからない</b>}</li>
          <li>3回以上くり返した語：{a.repeats.length ? a.repeats.map(([w, n]) => `${w}（${n}）`).join(", ") : "なし"}</li>
        </ul>
        <p className="m-0 mt-2 text-[12px] text-[#5A5D75]">語数は、英単語のまとまりを機械的に数えた目安です。</p>
      </section>

      <section className={box} aria-label="自己チェック">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">② 4つの観点で、自分でたしかめる</p>
        <p className="m-0 mt-1 text-[12.5px] text-[#3A3D55]">3級のライティングは、内容・構成・語彙・文法の4つの観点で、それぞれ0〜4点で採点されます（日本英語検定協会）。</p>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0">
          {CHECKS.map(([h, d]) => (
            <li key={h}>
              <label className="flex cursor-pointer items-start gap-2.5 text-[14px] leading-relaxed">
                <input type="checkbox" checked={!!checked[h]} onChange={() => setChecked((c) => ({ ...c, [h]: !c[h] }))} className="mt-1 h-5 w-5 flex-none accent-[#1533B8]" />
                <span>
                  <b>{h}</b>　{d}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className={box} aria-label="自分のAIにたのむ">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">③ 自分の AI にたのむ（お願い文をコピー）</p>
        <p className="m-0 mt-1 text-[12.5px] text-[#3A3D55]">ふだん使っている AI に貼りつけると、観点ごとに見てもらえます。アオハルラーンは文章を受け取りません。</p>
        <pre className="m-0 mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-[10px] bg-[#F6F5EE] p-3 text-[12.5px] leading-relaxed">{prompt}</pre>
        <button type="button" disabled={!text.trim()} onClick={copy} className="mt-2 min-h-[44px] rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black disabled:opacity-40">
          {copied ? "コピーしました" : "お願い文をコピー"}
        </button>
      </section>
    </div>
  );
}
