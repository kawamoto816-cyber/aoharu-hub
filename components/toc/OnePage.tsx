import type { ReactNode } from "react";
import { FigGoal, FigMail } from "@/components/plus/figures";
import type { PriceMapData } from "@/lib/toc/price-map";
import { FigCard, FigFork, FigPick, FigScore, FigSend, FigThree } from "./figs";

// 「1枚でわかる」使い方（2026-12-31 じゅんさんの依頼：/start・/parents にも、チュートリアルを1枚で）。
//   start  … はじめての人（生徒も見る）：えらぶ → 1単元 → たしかめる → 見せる → つづける → 保護者の方にも
//   parent … 保護者の方：送る → お子さんが1単元 → カードが届く → 無料登録 → メールアドレスの登録 → つづけるかを決める
// 1こま＝番号・図・短い題・1文・「0円」などの札。どこまでが0円かを、札でならべて見せる。
// アオハル プラスルームの公開のあと（TOC_LIVE.plusRoom）にだけ、呼ぶ側が出す。値は lib/toc/price-map.ts。
// 生徒も見る面（start）には、値段を書かない（値段は、下の「料金のしくみ」と、保護者の方のページに）。

export type Pill = "free" | "trial" | "paid";
export interface PosterStep {
  fig: ReactNode;
  title: string;
  text: string;
  pill: Pill;
  label: string;
}
type Step = PosterStep;

const PILL: Record<Pill, string> = {
  free: "bg-[#E7F6EC] text-[#11643A]",
  trial: "bg-[#DCE4FF] text-[#1533B8]",
  paid: "bg-[#FFE45C] text-[#15172B] border border-[#15172B]",
};
const fig = "block h-auto w-full";

function steps(face: "start" | "parent", d: PriceMapData): Step[] {
  const trial = `はじめの${d.plus.trialDays}日は0円`;
  if (face === "start")
    return [
      { fig: <FigPick className={fig} />, title: "えらぶ", text: "学年と教科から、単元を1つ。登録は要りません。", pill: "free", label: "0円" },
      { fig: <FigThree className={fig} />, title: "1単元、やってみる", text: "ためす（3問）→ わかる（図解）→ 教える（AIの生徒に）。10〜15分です。", pill: "free", label: "0円" },
      { fig: <FigScore className={fig} />, title: "力を、たしかめる", text: "単元模試と、入試の形の模試。自動で採点して、弱い単元がわかります。", pill: "free", label: "0円" },
      { fig: <FigCard className={fig} />, title: "おうちの人に、見せる", text: "きょうの記録のカードを、LINEなどで送れます。名前は入りません。", pill: "free", label: "0円" },
      { fig: <FigGoal className={fig} />, title: "つづける", text: "無料登録すると、記録が残る「あなたの部屋」が開きます。目標を決めると、きょうやることが出ます。", pill: "trial", label: trial },
      { fig: <FigMail className={fig} />, title: "保護者の方にも", text: "保護者の方がメールアドレスを登録すると、週に1回のまとめが届きます。", pill: "trial", label: trial },
    ];
  return [
    { fig: <FigSend className={fig} />, title: "お子さんに、送る", text: "下の文を、LINEなどで送ります。保護者の方の登録は要りません。", pill: "free", label: "0円" },
    { fig: <FigThree className={fig} />, title: "お子さんが、1単元やってみる", text: "ためす（3問）→ わかる（図解）→ 教える。登録なしで、10〜15分です。", pill: "free", label: "0円" },
    { fig: <FigCard className={fig} />, title: "きょうの記録のカードが届く", text: "学んだ単元と、読む前・読んだあとの正解の数。名前は入りません。", pill: "free", label: "0円" },
    { fig: <FigGoal className={fig} />, title: "お子さんが、無料登録する", text: `記録が残る「部屋」が開きます。お試しは${d.plus.trialDays}日。カードの登録は要りません。`, pill: "free", label: "0円" },
    { fig: <FigMail className={fig} />, title: "保護者の方の、メールアドレスを登録", text: "週のまとめ（月曜の朝）と、見守りのお知らせが届くようになります。", pill: "free", label: "0円" },
    { fig: <FigFork className={fig} paid={`月${d.plus.monthly}円`} />, title: "つづけるかを、決める", text: "続けるときだけ、お申し込み。申し込まなければ、0円のままです。", pill: "paid", label: "えらんだときだけ" },
  ];
}

/**
 * 1枚の形（紺の帯の題 → 番号つきのこま → 下の1行 → その下に置くもの）。こまの中身は、呼ぶ側が決める。
 * /start・/parents は下の OnePage から、先生のページ（/learn/sensei）は、じかに使う。
 */
export function Poster({
  id,
  title,
  steps: list,
  foot,
  wide = false,
  children,
  className = "",
}: {
  id: string;
  title: string;
  steps: PosterStep[];
  /** こまの下の1行（どこまでが0円か、など） */
  foot: ReactNode;
  /** 広いページ：3つずつ、2段にならべる */
  wide?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`overflow-hidden rounded-[20px] border-2 border-[#15172B] bg-white text-[#15172B] shadow-[4px_4px_0_#15172B] print:shadow-none ${className}`}>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 bg-[#15172B] px-3.5 py-2.5 text-white sm:px-4">
        <span className="rounded-full bg-[#FFE45C] px-2.5 py-0.5 text-[11.5px] font-black text-[#15172B]">1枚でわかる</span>
        <h2 id={id} className="m-0 text-[18px] font-black leading-snug">
          {title}
        </h2>
      </div>
      <ol className={`m-0 grid list-none grid-cols-2 gap-2 p-2.5 sm:gap-2.5 sm:p-3.5 ${wide ? "md:grid-cols-3" : ""}`}>
        {list.map((s, i) => (
          <li key={s.title} className="relative flex min-w-0 flex-col rounded-[14px] border-[1.5px] border-[#15172B]/20 bg-white p-2">
            <span aria-hidden="true" className="absolute left-1 top-1 z-[1] flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#15172B] text-[13.5px] font-black text-white">
              {i + 1}
            </span>
            {s.fig}
            <p className="m-0 mt-1.5 text-[14px] font-black leading-snug">{s.title}</p>
            <p className="m-0 mt-0.5 flex-1 text-[12px] leading-[1.6] text-[#3A3D55]">{s.text}</p>
            <p className={`m-0 mt-1.5 w-fit rounded-full px-2 py-0.5 text-[11px] font-black leading-snug ${PILL[s.pill]}`}>{s.label}</p>
          </li>
        ))}
      </ol>
      <p className="m-0 border-t border-[#15172B]/15 bg-[#FBF8EE] px-3.5 py-2.5 text-[12.5px] font-bold leading-relaxed sm:px-4 print:bg-white">{foot}</p>
      {children && <div className="border-t border-[#15172B]/15 p-3.5 sm:p-4">{children}</div>}
    </section>
  );
}

export function OnePage({
  face,
  d,
  wide = false,
  children,
  className = "",
}: {
  face: "start" | "parent";
  d: PriceMapData;
  /** 広いページ（/parents）：3つずつ、2段にならべる */
  wide?: boolean;
  /** 1枚の下に置くもの（お子さんに送る文とボタン など） */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Poster
      id={`ichimai-${face}`}
      title={face === "start" ? "アオハルの使い方" : "はじめ方から、届くものまで"}
      steps={steps(face, d)}
      wide={wide}
      className={className}
      foot={
        face === "start"
          ? `1〜4は、ずっと0円です。5・6は「${d.plus.name}」の機能で、無料登録から${d.plus.trialDays}日のあいだ使えます。そのあとのことは、下の「料金のしくみ」に書いています。`
          : `1〜5は、0円です。料金がかかるのは、6で「つづける」をえらんだときだけ（月${d.plus.monthly}円・税込。家族プラン 月${d.plus.family}円・1年パス ${d.plus.year}円）。`
      }
    >
      {children}
    </Poster>
  );
}
