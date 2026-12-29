"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { prefLabel } from "@/lib/learn/japan-tiles";
import { JapanTiles } from "./JapanTiles";
import { KYOKA_ORDER, kyokaOf, panel, pickCard, Segments, StepHead, SubjectMark, usePref } from "./parts";

// 公立高校入試の過去問チャレンジの「えらぶ」画面：① 日本地図で都道府県 → ② 年度 → ③ 教科。
// えらんだ県はこの端末におぼえておき、次に開いたときは ② から始まる。

export interface KokoItem {
  id: string;
  pref: string;
  /** 「東京都立高校」など */
  school: string;
  year: string;
  subject: string;
  minutes: number;
  total: number;
  daimon: number;
}

export function KokoPicker({ items }: { items: KokoItem[] }) {
  const active = useMemo(() => new Set(items.map((x) => x.pref)), [items]);
  const [pref, setPref] = usePref(active);
  const [year, setYear] = useState("");
  const next = useRef<HTMLDivElement>(null);
  const mine = items.filter((x) => x.pref === pref);
  const years = [...new Set(mine.map((x) => x.year))];
  const y = years.includes(year) ? year : (years[0] ?? "");
  const list = mine.filter((x) => x.year === y).sort((a, b) => KYOKA_ORDER.indexOf(kyokaOf(a.subject).group) - KYOKA_ORDER.indexOf(kyokaOf(b.subject).group));
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current && pref) next.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [pref]);

  return (
    <div className="mt-4 grid gap-4">
      <section aria-labelledby="koko-s1" className={panel}>
        <StepHead n={1} done={!!pref}>
          <span id="koko-s1">都道府県をえらぶ</span>
        </StepHead>
        <div className="mt-3">
          <JapanTiles
            active={active}
            value={pref}
            hint="地図から、あなたの都道府県をタップ"
            onPick={(p) => {
              moved.current = true;
              setPref(p);
              trackEvent("exam_picker", { page: "koko-nyushi", step: "pref" });
            }}
          />
        </div>
        <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
          うすい灰色の県は、まだありません（いま {active.size} 都府県）。どの県の人も、
          <Link href="/learn/koko-moshi" className="font-black text-[#1533B8]">
            公立高校入試模試
          </Link>
          （オリジナル問題）は使えます。
        </p>
      </section>

      <div ref={next}>
        {pref ? (
          <section aria-labelledby="koko-s2" className={panel}>
            <StepHead n={2}>
              <span id="koko-s2">{prefLabel(pref)}の、年度と教科をえらぶ</span>
            </StepHead>
            <p className="m-0 mt-1 text-[12.5px] font-bold text-[#5A5D73]">{mine[0]?.school}</p>
            {years.length > 1 && (
              <div className="mt-3">
                <Segments items={years} value={y} onPick={setYear} label="年度" />
              </div>
            )}
            {years.length === 1 && <p className="m-0 mt-3 inline-flex min-h-[36px] items-center rounded-full bg-[#15172B] px-3.5 text-[13.5px] font-black text-white">{y}</p>}
            <ul className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-2">
              {list.map((e) => (
                <li key={e.id}>
                  <Link href={`/learn/koko-nyushi/${e.id}`} onClick={() => trackEvent("exam_picker", { page: "koko-nyushi", step: "open" })} className={pickCard}>
                    <SubjectMark subject={e.subject} />
                    <span className="min-w-0 flex-1">
                      <b className="block text-[16.5px] leading-snug">{e.subject}</b>
                      <span className="text-[12px] font-bold text-[#5A5D73]">
                        {e.minutes}分・{e.total}点・大問{e.daimon}題
                      </span>
                    </span>
                    <span aria-hidden="true" className="text-[18px] font-black text-[#1533B8]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="m-0 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-center text-[14px] font-black">都道府県をえらぶと、ここに年度と教科が出ます</p>
        )}
      </div>
    </div>
  );
}
