"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { prefLabel } from "@/lib/learn/japan-tiles";
import type { KokoMoshiCard } from "@/lib/exam/koko/cards";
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

export function KokoPicker({ items, moshi = [], guides = {} }: { items: KokoItem[]; /** 県別の型の模試 */ moshi?: KokoMoshiCard[]; /** 県の名前 → 県別ガイドの id */ guides?: Record<string, string> }) {
  const active = useMemo(() => new Set([...items, ...moshi].map((x) => x.pref)), [items, moshi]);
  const kakomonPrefs = new Set(items.map((x) => x.pref)).size;
  const [pref, setPref] = usePref(active);
  const [year, setYear] = useState("");
  const next = useRef<HTMLDivElement>(null);
  const mine = items.filter((x) => x.pref === pref);
  const card = moshi.find((x) => x.pref === pref);
  const guide = pref ? guides[pref] : undefined;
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
          {moshi.length > 0 ? (
            <>
              過去問は {kakomonPrefs} 都道府県、入試の型の模試（オリジナル問題）は {moshi.length} 都道府県にあります。
              {active.size < 47 && "うすい灰色の県は、順に足しています。その県の人も、"}
              {active.size < 47 && (
                <Link href="/learn/koko-moshi" className="font-black text-[#1533B8]">
                  公立高校入試模試
                </Link>
              )}
              {active.size < 47 && "は使えます。"}
            </>
          ) : (
            <>
              うすい灰色の県は、まだありません（いま {active.size} 都道府県）。どの県の人も、
              <Link href="/learn/koko-moshi" className="font-black text-[#1533B8]">
                公立高校入試模試
              </Link>
              （オリジナル問題）は使えます。
            </>
          )}
        </p>
      </section>

      <div ref={next} className="grid gap-4">
        {pref && (mine.length > 0 || card) && (
          <h2 className="m-0 flex flex-wrap items-baseline justify-between gap-x-3 text-[19px] font-black">
            {pref}
            {guide && (
              <Link href={`/learn/koko-guide/${guide}`} className="inline-flex min-h-[44px] items-center text-[13px] font-black text-[#1533B8]">
                日程・配点のガイド →
              </Link>
            )}
          </h2>
        )}
        {pref && mine.length > 0 && (
          <section aria-labelledby="koko-s2" className={panel}>
            <StepHead n={2}>
              <span id="koko-s2">{prefLabel(pref)}の過去問：年度と教科をえらぶ</span>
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
        )}
        {card && (
          <section aria-labelledby="koko-s3" className={panel}>
            <StepHead n={mine.length > 0 ? 3 : 2}>
              <span id="koko-s3">{prefLabel(card.pref)}の入試の型の模試をえらぶ</span>
            </StepHead>
            <p className="m-0 mt-1 text-[12.5px] font-bold leading-relaxed text-[#5A5D73]">
              {card.meyasu ? `時間と満点を${prefLabel(card.pref)}の入試に合わせた、オリジナル問題です（過去問ではありません）。大問の並びと配点は、目安です。` : `時間・満点・大問の並びを${prefLabel(card.pref)}の入試に寄せた、オリジナル問題です（過去問ではありません）。`}
              各教科に第1回〜第6回とおまかせがあります。
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-2">
              {card.subjects.map((s) => (
                <li key={s.key}>
                  <Link href={`/learn/koko-moshi/${card.slug}#${card.slug}-${s.key}`} onClick={() => trackEvent("exam_picker", { page: "koko-nyushi", step: "moshi" })} className={pickCard}>
                    <SubjectMark subject={s.name} />
                    <span className="min-w-0 flex-1">
                      <b className="block text-[16.5px] leading-snug">{s.name}</b>
                      <span className="text-[12px] font-bold text-[#5A5D73]">
                        {s.minutes}分・{card.total}点・大問{s.daimon}題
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
        )}
        {!pref && (
          <p className="m-0 rounded-[16px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-center text-[14px] font-black">都道府県をえらぶと、ここに年度と教科が出ます</p>
        )}
      </div>
    </div>
  );
}
