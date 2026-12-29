"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { readExamResults } from "@/lib/exam/results";
import { prefLabel } from "@/lib/learn/japan-tiles";
import type { PickUniv } from "@/components/exam/UnivPicker";
import { JapanTiles } from "./JapanTiles";
import { panel, StepHead } from "./parts";

// 大学別模試の「大学をえらぶ」画面（地図の形）：日本地図で都道府県をえらぶと、その県の大学が出る。
// 名前・科目・国公私でのしぼりこみは、いままでと同じ（地図の数字も、しぼりこみに合わせて変わる）。
// 全部の大学の一覧は、下の「地方ごとの一覧」にたたんで残す（検索から来た人・地図を使わない人のため）。

const KINDS = ["国立", "公立", "私立"];
const KIND_COLOR: Record<string, string> = { 国立: "#1533B8", 公立: "#11643A", 私立: "#C2255C" };
const chip = "min-h-[44px] shrink-0 cursor-pointer rounded-full border-[1.5px] px-3.5 text-[13.5px] font-black";
const on = "border-[#15172B] bg-[#15172B] text-white";
const off = "border-[#C9C6B8] bg-white text-[#15172B]";

/** 全角・カタカナ・空白のちがいをならす */
const norm = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・]/g, "");

export function UnivMapPicker({ list, areas }: { list: PickUniv[]; areas: string[] }) {
  const [q, setQ] = useState("");
  const [kamoku, setKamoku] = useState("");
  const [kind, setKind] = useState("");
  const [pref, setPref] = useState<string | null>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const result = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const t = window.setTimeout(() => {
      const slugs = readExamResults()
        .filter((a) => a.mode === "daigaku")
        .map((a) => a.spec.split(":")[1]?.split("-")[0] ?? "");
      setRecent([...new Set(slugs)].slice(0, 4));
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (moved.current && pref) result.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [pref]);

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
  const counts: Record<string, number> = {};
  for (const u of hit) counts[u.pref] = (counts[u.pref] ?? 0) + 1;
  const active = new Set(Object.keys(counts));
  const shown = pref ? hit.filter((u) => u.pref === pref) : [];
  const last = recent.map((s) => list.find((u) => u.slug === s)).filter((u): u is PickUniv => !!u);
  const href = (u: PickUniv) => {
    const s = kamoku ? u.subjects.find((x) => x.name === kamoku) : undefined;
    return `/learn/daigaku-moshi/${u.slug}${s ? `#${s.key}` : ""}`;
  };
  const small = (u: PickUniv) => (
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
  const big = (u: PickUniv) => (
    <li key={u.slug} className="min-w-0">
      <Link
        href={href(u)}
        prefetch={false}
        onClick={() => trackEvent("exam_picker", { page: "daigaku-moshi", step: "open" })}
        className="flex h-full min-h-[72px] items-center gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-3 text-[#15172B] no-underline shadow-[3px_3px_0_#15172B] transition-transform hover:-translate-y-0.5 hover:bg-[#FFFBE6] active:translate-y-0 active:shadow-none"
      >
        <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-[13px] font-black text-white" style={{ background: KIND_COLOR[u.kind] ?? "#15172B" }}>
          {u.kind.slice(0, 1)}
        </span>
        <span className="min-w-0 flex-1">
          <b className="block text-[16.5px] leading-snug">{u.univ}</b>
          <span className="block truncate text-[12px] font-bold text-[#5A5D73]">
            {u.kind}・{u.subjects.map((s) => s.name).join("・")}
          </span>
        </span>
        <span aria-hidden="true" className="text-[18px] font-black text-[#1533B8]">
          →
        </span>
      </Link>
    </li>
  );
  const grid = "m-0 mt-2 grid list-none grid-cols-3 gap-1.5 p-0 sm:grid-cols-4 sm:gap-2 lg:grid-cols-6";
  const clear = () => {
    setQ("");
    setKamoku("");
    setKind("");
  };
  const byArea = (us: PickUniv[]) =>
    areas.map((a) => {
      const xs = us.filter((u) => u.area === a);
      if (xs.length === 0) return null;
      return (
        <section key={a} aria-label={a} className="mt-4">
          <h3 className="m-0 text-[15px] font-black">
            {a}
            <span className="ml-1.5 text-[12.5px] text-[#5A5D73]">{xs.length}</span>
          </h3>
          <ul className={grid}>{xs.map(small)}</ul>
        </section>
      );
    });

  return (
    <div className="mt-5">
      {last.length > 0 && !filtered && (
        <section aria-labelledby="univ-recent" className="mb-4">
          <h2 id="univ-recent" className="m-0 text-[15px] font-black">
            最近解いた大学
          </h2>
          <ul className={grid}>{last.map(small)}</ul>
        </section>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:items-start">
        <section aria-labelledby="univ-s1" className={`${panel} min-w-0`}>
          <StepHead n={1} done={!!pref}>
            <span id="univ-s1">地図からさがす</span>
          </StepHead>
          <div className="mt-3">
            <JapanTiles
              active={active}
              value={pref && active.has(pref) ? pref : null}
              counts={counts}
              unit="大学"
              hint="大学のある都道府県をタップ"
              emptyWord="あてはまる大学なし"
              onPick={(p) => {
                moved.current = true;
                setPref(p);
                trackEvent("exam_picker", { page: "daigaku-moshi", step: "pref" });
              }}
            />
          </div>
          <p className="m-0 mt-2 text-[12px] font-bold text-[#5A5D73]">マスの数字は、大学の数です（大学の本部のある都道府県）。</p>
        </section>

        <div className="grid min-w-0 gap-4">
          <section aria-labelledby="univ-s0" className={`${panel} min-w-0`}>
            <label htmlFor="univ-q" id="univ-s0" className="text-[15px] font-black">
              名前でさがす・しぼりこむ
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
            <p role="status" className="m-0 mt-3 flex flex-wrap items-center gap-x-3 text-[13.5px] font-black text-[#3A3D55]">
              {filtered ? `あてはまるのは ${hit.length}大学` : `全${list.length}大学`}
              {filtered && (
                <button type="button" onClick={clear} className="min-h-[40px] cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
                  しぼりこみをやめる
                </button>
              )}
            </p>
          </section>

          <div ref={result} className="min-w-0">
            {pref && shown.length > 0 && (
              <section aria-labelledby="univ-s2" className={panel}>
                <StepHead n={2}>
                  <span id="univ-s2">
                    {prefLabel(pref)}の大学
                    <span className="ml-1.5 text-[13px] text-[#5A5D73]">{shown.length}</span>
                  </span>
                </StepHead>
                <ul className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{shown.map(big)}</ul>
                <button type="button" onClick={() => setPref(null)} className="mt-3 min-h-[40px] cursor-pointer border-0 bg-transparent p-0 text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
                  県のえらびをやめる
                </button>
              </section>
            )}
            {pref && shown.length === 0 && <p className="m-0 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-white p-4 text-[14px] font-bold leading-relaxed">{prefLabel(pref)}には、しぼりこみにあてはまる大学がありません。</p>}
            {!pref && !filtered && <p className="m-0 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-center text-[14px] font-black">地図で都道府県をえらぶと、ここに大学が出ます</p>}
            {hit.length === 0 && (
              <p className="m-0 mt-2 rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-white p-4 text-[14px] font-bold leading-relaxed">あてはまる大学がありません。別の書き方（ひらがな・都道府県の名前）でもさがせます。まだ作っていない大学もあります。</p>
            )}
            {!pref && filtered && hit.length > 0 && (
              <section aria-label="あてはまる大学" className={panel}>
                <h2 className="m-0 text-[16px] font-black">あてはまる大学</h2>
                {byArea(hit)}
              </section>
            )}
          </div>
        </div>
      </div>

      <details className="mt-5 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
        <summary className="cursor-pointer text-[15px] font-black">地方ごとの一覧で見る（全{list.length}大学）</summary>
        {byArea(list)}
      </details>
    </div>
  );
}
