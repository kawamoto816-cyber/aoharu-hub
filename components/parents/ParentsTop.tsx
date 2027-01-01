"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MiniReport, MiniTry } from "@/components/toc/Minis";
import { SceneCard } from "@/components/toc/SceneCard";
import { TrackedLink } from "@/components/TrackedLink";
import { trackEvent } from "@/lib/analytics";
import { OnePage } from "@/components/toc/OnePage";
import { PvCard } from "@/components/pv/PvCard";
import { PriceMap } from "@/components/toc/PriceMap";
import type { PriceMapData } from "@/lib/toc/price-map";
import { GRADES, isGrade, type Grade, type Scene } from "@/lib/toc/scenes";

// 保護者の方へ（新しい形）の、最初の画面（2026-12-28。じゅんさん OK）。
//   「お子さんの勉強は、無料。払うのは、必要なときだけ。」→ 学年をえらぶ → ①お子さんがすること ②届くもの ③お金がかかる場面 → はじめ方
// 3つの学年の中身は、はじめから全部ページに入れておく（検索と印刷のため）。見せるのは、えらんだ1つだけ。
// 値段・期限・単元の問いは、サーバー側（ParentsV2.tsx）で、もとの定義から作って渡す。ここに数字を書かない。
// ?g=sho|chu|ko で、はじめにえらぶ学年を決められる（印刷のページなどから来たとき）。

export interface GradeView {
  /** 画面の見本にする単元（本物の単元の、確認の問いの1問め） */
  sample: { unit: string; level: string; name: string; q: string };
  does: string[];
  gets: string[];
  scenes: Scene[];
  /** お金がかかる場面がないときの文 */
  none: string | null;
  /** ③の下に小さく書く文 */
  note: string;
  /** 料金の図の、プラスルームの箱の下に出す「お子さんの画面を見る」（新しい料金の図のときだけ使う） */
  kidLinks?: { label: string; href: string }[];
}

export interface ParentsTopData {
  grades: Record<Grade, GradeView>;
  /** 見本のカード（/report/…） */
  reportHref: string;
  /** お子さんに送る文 */
  message: string;
  /** 新しい料金の図と「1枚でわかる」に出す値（アオハル プラスルームの公開のあとだけ。それまでは null で、前の形のまま） */
  map?: PriceMapData | null;
}

const card = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B] sm:p-5 print:shadow-none";
const num = "flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white";
const h2 = "m-0 flex items-center gap-2 text-[17px] font-black leading-snug";
const textLink = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";

export function ParentsTop({ data }: { data: ParentsTopData }) {
  const [grade, setGrade] = useState<Grade>("chu");
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // ?g= で来たとき（表示のあとで読む。サーバーで作った画面とずれないように）
  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get("g");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL は表示のあとでしか読めない
    if (isGrade(g)) setGrade(g);
  }, []);

  function choose(g: Grade, focusIndex?: number) {
    setGrade(g);
    trackEvent("parents_grade_pick", { grade: g });
    if (focusIndex !== undefined) tabs.current[focusIndex]?.focus();
  }
  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + GRADES.length) % GRADES.length;
    choose(GRADES[next].key, next);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(data.message);
      setCopied(true);
      trackEvent("share_to_child", { method: "copy", grade, place: "parents_top" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* クリップボードが使えない環境では何もしない（文は画面に出ている） */
    }
  }

  // お子さんに送るボタン（LINE・コピー）と、先に自分で見るリンク
  const sendButtons = (
    <>
      <a
        href={`https://line.me/R/share?text=${encodeURIComponent(data.message)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("share_to_child", { method: "line", grade, place: "parents_top" })}
        className="flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#06C755] px-4 text-[15px] font-black text-white no-underline"
      >
        LINEで、お子さんに送る
      </a>
      <button type="button" onClick={copy} className="flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B]">
        {copied ? "コピーしました" : "文をコピーする"}
      </button>
      <Link
        href={`/learn/lecture/${data.grades[grade].sample.unit}`}
        onClick={() => trackEvent("parents_cta_click", { target: "sample_unit", grade })}
        className="flex min-h-[52px] items-center justify-center px-2 text-[14px] font-black text-[#15172B] underline underline-offset-2"
      >
        先に、自分で1単元見てみる →
      </Link>
    </>
  );

  return (
    <div className="bg-[#FBF8EE] text-[#15172B] print:bg-white">
      <section className="mx-auto max-w-4xl px-4 pb-6 pt-14 sm:px-6 sm:pt-16">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 保護者の方へ</p>
        <h1 className="m-0 mt-2 text-[27px] font-black leading-[1.35] sm:text-[38px]">
          お子さんの勉強は、無料。
          <br />
          払うのは、<span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">必要なときだけ。</span>
        </h1>
        <p className="m-0 mt-3 max-w-2xl text-[14.5px] leading-[1.85] text-[#3A3D55]">
          小学校から高校までの授業・テスト・プリントは、無料です（一部の機能は有料）。有料になるのは、下の「{data.map ? "料金のしくみ" : "お金がかかる場面"}」{data.map ? "にあるもの" : ""}だけ。申し込まないかぎり、請求はありません。登録はメールアドレスだけで、カードの登録は要りません。
        </p>

        {data.map && (
          <p className="m-0 mt-3 flex flex-wrap gap-2 print:hidden">
            <a href="#hajimekata" className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] px-4 text-[13.5px] font-black text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]">
              1枚でわかる：はじめ方 ↓
            </a>
            <a href={`#oya-ryokin-${grade}`} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#15172B] bg-white px-4 text-[13.5px] font-black text-[#15172B] no-underline">
              料金のしくみ（図）↓
            </a>
          </p>
        )}

        <p id="gakunen-h" className="m-0 mt-5 text-[15px] font-black">
          お子さんの学年
        </p>
        <div role="tablist" aria-labelledby="gakunen-h" className="mt-2 grid grid-cols-3 gap-2 print:hidden">
          {GRADES.map((g, i) => {
            const on = g.key === grade;
            return (
              <button
                key={g.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`oya-tab-${g.key}`}
                aria-selected={on}
                aria-controls={`oya-panel-${g.key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(g.key)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-[50px] rounded-[14px] border-[1.5px] border-[#15172B] px-2 text-[15px] font-black ${
                  on ? "bg-[#15172B] text-white shadow-[3px_3px_0_#1533B8]" : "bg-white text-[#15172B]"
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </section>

      {GRADES.map((g) => {
        const v = data.grades[g.key];
        const on = g.key === grade;
        return (
          <section
            key={g.key}
            role="tabpanel"
            id={`oya-panel-${g.key}`}
            aria-labelledby={`oya-tab-${g.key}`}
            className={`${on ? "grid" : "hidden print:grid"} mx-auto max-w-4xl gap-3 px-4 pb-6 sm:px-6`}
          >
            <p className="m-0 hidden text-[15px] font-black print:block">{g.label}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className={card}>
                <h2 className={h2}>
                  <span className={num}>1</span>お子さんがすること
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,200px)_1fr] md:grid-cols-1">
                  <MiniTry level={v.sample.level} name={v.sample.name} q={v.sample.q} />
                  <ul className="m-0 grid list-disc content-start gap-1.5 pl-5 text-[13.5px] leading-relaxed">
                    {v.does.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={card}>
                <h2 className={h2}>
                  <span className={num}>2</span>保護者の方に届くもの
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,200px)_1fr] md:grid-cols-1">
                  <MiniReport level={v.sample.level} name={v.sample.name} pre={1} post={3} total={3} />
                  <div>
                    <ul className="m-0 grid list-disc content-start gap-1.5 pl-5 text-[13.5px] leading-relaxed">
                      {v.gets.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <TrackedLink href={data.reportHref} event="parents_cta_click" params={{ target: "report_sample", grade: g.key }} className={`${textLink} print:hidden`}>
                      見本のカードを開く →
                    </TrackedLink>
                  </div>
                </div>
              </div>
            </div>

            {data.map ? (
              // アオハル プラスルームの公開のあと：場面ごとのカードのかわりに、料金の図（0円の土台＋必要な人だけ）。学年で、関係するものだけ出す
              <div id={`oya-ryokin-${g.key}`} className={`${card} scroll-mt-16`}>
                <h2 className={h2}>
                  <span className={num}>3</span>料金のしくみ（図）
                </h2>
                <PriceMap d={data.map} face="parent" grade={g.key} wide bare kidLinks={v.kidLinks} className="mt-2.5" />
                <p className="m-0 mt-2.5 text-[12px] leading-relaxed text-[#5A5D75]">{v.note}</p>
              </div>
            ) : (
              <div className={card}>
                <h2 className={h2}>
                  <span className={num}>3</span>お金がかかるのは、この場面だけ
                </h2>
                {v.none && <p className="m-0 mt-3 rounded-[12px] bg-[#E7F6EC] px-3.5 py-3 text-[13.5px] font-bold leading-relaxed">{v.none}</p>}
                {v.scenes.length > 0 && (
                  <div className="mt-3 grid gap-2.5 md:grid-cols-2">
                    {v.scenes.map((s) => (
                      <SceneCard key={s.key} scene={s} face="parent" place={`parents_${g.key}`} />
                    ))}
                  </div>
                )}
                <p className="m-0 mt-2.5 text-[12px] leading-relaxed text-[#5A5D75]">{v.note}</p>
              </div>
            )}
          </section>
        );
      })}

      <section id="hajimekata" className="mx-auto max-w-4xl scroll-mt-16 px-4 pb-10 sm:px-6">
        {data.map ? (
          // アオハル プラスルームの公開のあと：「はじめ方」を、1枚の図に（送る → 1単元 → カード → 登録 → メール → つづけるかを決める）。送る文とボタンは、その下に
          <OnePage face="parent" d={data.map} wide>
            <p className="m-0 text-[14px] font-black">1 で、お子さんに送る文</p>
            <p className="m-0 mt-1.5 rounded-[12px] border border-[#15172B]/20 bg-[#FBF8EE] px-3 py-2.5 text-[13px] leading-relaxed">{data.message}</p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-[1fr_1fr_auto] print:hidden">{sendButtons}</div>
            {/* 保護者の方むけの動画（見守りの流れと値段） */}
            <PvCard id="oya" place="parents" className="mt-3" />
          </OnePage>
        ) : (
        <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-4 sm:p-5 print:bg-white">
          <h2 className="m-0 text-[17px] font-black">はじめ方</h2>
          <ol className="m-0 mt-2 grid list-none gap-1.5 p-0 text-[13.5px] font-bold leading-relaxed sm:grid-cols-3">
            {["下の文を、お子さんに送る", "お子さんが、1単元やってみる（登録は要りません）", "きょうの記録のカードが、お子さんから届く"].map((x, i) => (
              <li key={x} className="flex items-start gap-2 rounded-[12px] bg-white/70 px-3 py-2">
                <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#15172B] text-[12px] font-black text-white">
                  {i + 1}
                </span>
                {x}
              </li>
            ))}
          </ol>
          <p className="m-0 mt-3 rounded-[12px] bg-white px-3 py-2.5 text-[13px] leading-relaxed">{data.message}</p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-[1fr_1fr_auto] print:hidden">{sendButtons}</div>
        </div>
        )}
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#3A3D55] print:hidden">
          塾・学校の先生は、
          <Link href="/donyu" className="font-bold text-[#1533B8] underline underline-offset-2">
            導入のご案内
          </Link>
          へ。
        </p>
      </section>
    </div>
  );
}
