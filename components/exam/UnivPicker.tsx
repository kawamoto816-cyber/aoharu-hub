"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { readExamResults } from "@/lib/exam/results";

// 大学別模試の「大学をえらぶ」部分。大学を地方ごとに小さなボタンで並べ、名前・科目・国公私でしぼりこむ。
// 押すと大学ごとのページ (/learn/daigaku-moshi/<slug>) へ。科目でしぼっているときは、その科目のカードの位置へ飛ぶ。
// 最近解いた大学は、この端末の記録から出す (読めない環境では出さないだけ)。

export interface PickUniv {
  slug: string;
  /** 「大学」を取った短い名前 */
  name: string;
  univ: string;
  area: string;
  kind: string;
  pref: string;
  yomi: string;
  /** 科目 → その科目の模試の key (数学は文系・理系をまとめる) */
  subjects: { name: string; key: string }[];
}

const KINDS = ["国立", "公立", "私立"];
const chip = "min-h-[40px] shrink-0 cursor-pointer rounded-full border-[1.5px] px-3.5 text-[13.5px] font-black";
const on = "border-[#15172B] bg-[#15172B] text-white";
const off = "border-[#C9C6B8] bg-white text-[#15172B]";

/** 全角・カタカナ・空白のちがいをならす */
const norm = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・]/g, "");

export function UnivPicker({ list, areas }: { list: PickUniv[]; areas: string[] }) {
  const [q, setQ] = useState("");
  const [kamoku, setKamoku] = useState("");
  const [kind, setKind] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    const t = window.setTimeout(() => {
      const slugs = readExamResults()
        .filter((a) => a.mode === "daigaku")
        .map((a) => a.spec.split(":")[1]?.split("-")[0] ?? "");
      setRecent([...new Set(slugs)].slice(0, 4));
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const kamokuNames = useMemo(() => {
    const all = new Set(list.flatMap((u) => u.subjects.map((s) => s.name)));
    return ["英語", "数学", "国語", "日本史", "世界史", "地理", "物理", "化学", "生物", "地学", "総合問題"].filter((x) => all.has(x));
  }, [list]);

  const words = norm(q);
  const hit = list.filter(
    (u) =>
      (!words || [u.univ, u.pref, ...u.yomi.split(" ")].some((t) => norm(t).includes(words))) &&
      (!kamoku || u.subjects.some((s) => s.name === kamoku)) &&
      (!kind || u.kind === kind),
  );
  const filtered = !!(words || kamoku || kind);
  const last = recent.map((s) => list.find((u) => u.slug === s)).filter((u): u is PickUniv => !!u);
  const href = (u: PickUniv) => {
    const s = kamoku ? u.subjects.find((x) => x.name === kamoku) : undefined;
    return `/learn/daigaku-moshi/${u.slug}${s ? `#${s.key}` : ""}`;
  };
  const card = (u: PickUniv) => (
    <li key={u.slug} className="min-w-0">
      <Link
        href={href(u)}
        prefetch={false}
        aria-label={`${u.univ}（${u.kind}・${u.subjects.length}科目）`}
        className="flex h-full min-h-[56px] flex-col justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2.5 py-1.5 text-[#15172B] no-underline hover:bg-[#FFF7CC] sm:px-3"
      >
        <span className="text-[14px] font-black leading-tight sm:text-[15px]">{u.name}</span>
        <span className="mt-0.5 text-[11px] font-bold text-[#5A5D73]">
          {u.kind}・{u.subjects.length}科目
        </span>
      </Link>
    </li>
  );
  const grid = "m-0 mt-2 grid list-none grid-cols-3 gap-1.5 p-0 sm:grid-cols-4 sm:gap-2 lg:grid-cols-6";

  return (
    <div className="mt-5">
      <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B]">
        <label htmlFor="univ-q" className="text-[14px] font-black">
          大学の名前でさがす
        </label>
        <input
          id="univ-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="例：なごや、阪大、岡山県"
          autoComplete="off"
          className="mt-1.5 block min-h-[48px] w-full rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] font-bold text-[#15172B] placeholder:text-[#6B6E84]"
        />
        <p id="univ-kamoku" className="m-0 mt-3 text-[13px] font-black">
          科目
        </p>
        <div role="group" aria-labelledby="univ-kamoku" className="-mx-4 mt-1.5 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {kamokuNames.map((x) => (
            <button key={x} type="button" aria-pressed={kamoku === x} onClick={() => setKamoku(kamoku === x ? "" : x)} className={`${chip} ${kamoku === x ? on : off}`}>
              {x}
            </button>
          ))}
        </div>
        <p id="univ-kind" className="m-0 mt-2 text-[13px] font-black">
          国公私
        </p>
        <div role="group" aria-labelledby="univ-kind" className="mt-1.5 flex flex-wrap gap-1.5">
          {KINDS.map((x) => (
            <button key={x} type="button" aria-pressed={kind === x} onClick={() => setKind(kind === x ? "" : x)} className={`${chip} ${kind === x ? on : off}`}>
              {x}
            </button>
          ))}
        </div>
      </div>

      {last.length > 0 && !filtered && (
        <section aria-labelledby="univ-recent" className="mt-5">
          <h2 id="univ-recent" className="m-0 text-[16px] font-black">
            最近解いた大学
          </h2>
          <ul className={grid}>{last.map(card)}</ul>
        </section>
      )}

      <p role="status" className="m-0 mt-5 flex flex-wrap items-center gap-x-3 text-[13.5px] font-black text-[#3A3D55]">
        {filtered ? `${hit.length}大学` : `全${list.length}大学`}
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              setKamoku("");
              setKind("");
            }}
            className="min-h-[40px] cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-black text-[#1533B8] underline underline-offset-2"
          >
            しぼりこみをやめる
          </button>
        )}
      </p>
      {hit.length === 0 && (
        <p className="m-0 mt-2 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-white p-4 text-[14px] font-bold leading-relaxed">
          あてはまる大学がありません。別の書き方（ひらがな・都道府県の名前）でもさがせます。まだ作っていない大学もあります。
        </p>
      )}
      {areas.map((a) => {
        const us = hit.filter((u) => u.area === a);
        if (us.length === 0) return null;
        return (
          <section key={a} aria-label={a} className="mt-4">
            <h2 className="m-0 text-[16px] font-black">
              {a}
              <span className="ml-1.5 text-[12.5px] text-[#5A5D73]">{us.length}</span>
            </h2>
            <ul className={grid}>{us.map(card)}</ul>
          </section>
        );
      })}
    </div>
  );
}
