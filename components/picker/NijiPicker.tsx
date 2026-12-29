"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { prefLabel } from "@/lib/learn/japan-tiles";
import { JapanTiles } from "./JapanTiles";
import { KYOKA_ORDER, kyokaOf, panel, pickCard, Segments, StepHead, SubjectMark } from "./parts";

// 2次試験の過去問チャレンジの「えらぶ」画面：① 日本地図か大学の名前で大学 → ② 年度 → ③ 科目（教科ごと）。
// 前にえらんだ大学は、この端末におぼえておく（サーバーには送らない）。

export interface NijiItem {
  id: string;
  univ: string;
  /** 大学の本部のある都道府県（地図のマス） */
  pref: string;
  year: string;
  subject: string;
  kind: string;
  minutes: number;
  daimon: number;
}

const KEY = "aoharu.picker.niji-univ";

export function NijiPicker({ items, univs }: { items: NijiItem[]; /** 大学の名前（出す順） */ univs: string[] }) {
  const prefOfUniv = useMemo(() => new Map(items.map((x) => [x.univ, x.pref])), [items]);
  const active = useMemo(() => new Set(items.map((x) => x.pref).filter(Boolean)), [items]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const u of univs) {
      const p = prefOfUniv.get(u);
      if (p) c[p] = (c[p] ?? 0) + 1;
    }
    return c;
  }, [univs, prefOfUniv]);
  const [univ, setUniv] = useState<string | null>(null);
  const [year, setYear] = useState("");
  const next = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const v = window.localStorage.getItem(KEY);
        if (v && univs.includes(v)) setUniv(v);
      } catch {
        // おぼえられない環境では、毎回えらんでもらう
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [univs]);
  useEffect(() => {
    if (moved.current && univ) next.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [univ]);
  const pick = (u: string) => {
    moved.current = true;
    setUniv(u);
    trackEvent("exam_picker", { page: "niji", step: "univ" });
    try {
      window.localStorage.setItem(KEY, u);
    } catch {
      // 何もしない
    }
  };

  const pref = univ ? (prefOfUniv.get(univ) ?? null) : null;
  const mine = items.filter((x) => x.univ === univ);
  const years = [...new Set(mine.map((x) => x.year))];
  const y = years.includes(year) ? year : (years[0] ?? "");
  const list = mine.filter((x) => x.year === y);
  const groups = KYOKA_ORDER.map((g) => ({ g, es: list.filter((e) => kyokaOf(e.subject).group === g) })).filter((x) => x.es.length);

  return (
    <div className="mt-4 grid gap-4">
      <section aria-labelledby="niji-s1" className={panel}>
        <StepHead n={1} done={!!univ}>
          <span id="niji-s1">大学をえらぶ</span>
        </StepHead>
        <div className="mt-3">
          <JapanTiles
            active={active}
            value={pref}
            counts={counts}
            unit="大学"
            hint="地図か、下の名前から大学をタップ"
            emptyWord="まだありません"
            onPick={(p) => {
              const first = univs.find((u) => prefOfUniv.get(u) === p);
              if (first) pick(first);
            }}
          />
        </div>
        <div role="group" aria-label="大学" className="mt-3 flex flex-wrap gap-2">
          {univs.map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={u === univ}
              onClick={() => pick(u)}
              className={`min-h-[48px] cursor-pointer rounded-[14px] border-[1.5px] border-[#15172B] px-3.5 text-left text-[15px] font-black ${u === univ ? "bg-[#FFE45C] shadow-[0_3px_0_#15172B]" : "bg-white"}`}
            >
              {u}
              <span className="ml-1.5 text-[11.5px] font-bold text-[#5A5D73]">{prefLabel(prefOfUniv.get(u) ?? "")}</span>
            </button>
          ))}
        </div>
        <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
          いまは {univs.length} 大学です。ほかの大学は、出題の形に寄せたオリジナル問題の
          <Link href="/learn/daigaku-moshi" className="font-black text-[#1533B8]">
            大学別模試
          </Link>
          でさがせます。
        </p>
      </section>

      <div ref={next}>
        {univ ? (
          <section aria-labelledby="niji-s2" className={panel}>
            <StepHead n={2}>
              <span id="niji-s2">{univ}の、年度と科目をえらぶ</span>
            </StepHead>
            <div className="mt-3">{years.length > 1 ? <Segments items={years} value={y} onPick={setYear} label="年度" /> : <p className="m-0 inline-flex min-h-[36px] items-center rounded-full bg-[#15172B] px-3.5 text-[13.5px] font-black text-white">{y}</p>}</div>
            {groups.map(({ g, es }) => (
              <div key={g} className="mt-4">
                <h3 className="m-0 text-[13px] font-black text-[#3A3D55]">{g}</h3>
                <ul className="m-0 mt-1.5 grid list-none gap-2.5 p-0 sm:grid-cols-2">
                  {es.map((e) => (
                    <li key={e.id}>
                      <Link href={`/learn/niji/${e.id}`} onClick={() => trackEvent("exam_picker", { page: "niji", step: "open" })} className={pickCard}>
                        <SubjectMark subject={e.subject} />
                        <span className="min-w-0 flex-1">
                          <b className="block text-[16px] leading-snug">{e.subject}</b>
                          <span className="text-[12px] font-bold text-[#5A5D73]">
                            {e.minutes}分・大問{e.daimon}題
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-[18px] font-black text-[#1533B8]">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ) : (
          <p className="m-0 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-center text-[14px] font-black">大学をえらぶと、ここに年度と科目が出ます</p>
        )}
      </div>
    </div>
  );
}
