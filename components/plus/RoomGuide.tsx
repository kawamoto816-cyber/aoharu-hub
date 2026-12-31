"use client";

import Link from "next/link";
import { useState } from "react";
import type { RoomModel } from "@/lib/plus/room";
import { StepIcon, type IconName } from "./figures";
import type { Tab } from "./PlusRoom";
import { JISHU_FROM_PLUS } from "./RoomStart";
import { LOCAL, useKey, writeKey } from "./room-ui";

// プラスルームの部屋の「はじめての3ステップ」と「つかいかた」（2026-12-31 じゅんさんの依頼：何をどう始めて、毎日どう使うかを、わかりやすく）。
//   はじめての3ステップ … 部屋を開いたときに、メニューの上に出す。やったことは、本物の記録から自動でチェックが付く。
//       1 次のテストの目標を決める（作戦室）／2 きょうのクエストを1つやる（クエスト）／3 単元模試を1回うける（学習歴に点が残る）
//       「とじる」で消せる（この端末だけ。もう一度見たいときは「つかいかた」から）。3つともできたら、小さな1行になる。
//   つかいかた … 「毎日のつかいかた（ひらく → クエスト → 記録がたまる）」と「6つの面の、つかいどころ」。いつでも開ける。
// 生徒が見る画面なので、値段・申し込みは書かない。ランキング・ほかの人とのくらべ方も書かない。

/** この端末で、はじめての3ステップをとじたか（"x"＝とじた） */
const GUIDE_KEY = LOCAL("guide");

const btn = "inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] px-4 text-[13px] font-black text-[#15172B]";
const ghost = "inline-flex min-h-[36px] flex-none cursor-pointer items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[12.5px] font-black text-[#15172B]";

interface Step {
  icon: IconName;
  title: string;
  text: string;
  done: boolean;
  to: Tab;
  go: string;
  /** 部屋の外へ行くとき（単元模試をさがす） */
  href?: string;
}

function stepsOf(m: RoomModel): Step[] {
  return [
    { icon: "flag", title: "次のテストの目標を決める", text: "テストの日と範囲をえらぶと、「あと何日」と、きょうやることが出ます。", done: m.goal.shown !== null, to: "作戦室", go: "作戦室で決める" },
    { icon: "quest", title: "きょうのクエストを1つやる", text: "授業を1つ読む、単元模試を1回うける、など。1つで、きょうの足あとに色がつきます。", done: m.week[m.todayDow] === true, to: "クエスト", go: "クエストを見る" },
    { icon: "chart", title: "単元模試を1回うける", text: "点が「学習歴」に残ります。80%以上で、その単元は「習得」になります。", done: m.counts.tries > 0, to: "学習歴", go: "単元模試をさがす", href: "/learn/moshi" },
  ];
}

/** 毎日のつかいかた（3つの絵と矢印） */
const DAILY: { icon: IconName; title: string; text: string }[] = [
  { icon: "door", title: "ひらく", text: "きょうのクエストが、もう出ています。" },
  { icon: "book", title: "クエストを1つ", text: "授業を読む・単元模試・集中タイマー。1つでOK。" },
  { icon: "star", title: "記録がたまる", text: "足あと・レベル・図鑑に、色がつきます。" },
];

/** 6つの面の、つかいどころ */
const ROOMS: { tab: Tab; when: string }[] = [
  { tab: "ステータス", when: "教科ごとの、いまの力を見る" },
  { tab: "クエスト", when: "きょうやることを見る（まいにち）" },
  { tab: "学習歴", when: "模試とテストの点の、うつりかわりを見る" },
  { tab: "図鑑", when: "あつめたもの・まちがえた所を見る" },
  { tab: "作戦室", when: "次のテストの目標を決める・直す" },
  { tab: "道具", when: "集中タイマーと、今週のまとめ" },
];

function HowTo({ go, onClose }: { go: (t: Tab) => void; onClose: () => void }) {
  return (
    <div className="mt-3 rounded-[16px] border-2 border-[#15172B] bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="m-0 text-[16.5px] font-black leading-snug">毎日のつかいかた（3分でOK）</h3>
        <button type="button" onClick={onClose} className={ghost}>
          とじる
        </button>
      </div>
      <ol className="m-0 mt-3 grid list-none grid-cols-3 gap-1.5 p-0 sm:gap-3">
        {DAILY.map((d, i) => (
          <li key={d.title} className="relative min-w-0 rounded-[14px] bg-[#F7F6F1] px-2 py-3 text-center">
            <StepIcon name={d.icon} className="mx-auto block h-11 w-11" />
            <p className="m-0 mt-1.5 text-[13.5px] font-black leading-snug">
              {i + 1}. {d.title}
            </p>
            <p className="m-0 mt-0.5 text-[11.5px] leading-snug text-[#3A3D55]">{d.text}</p>
            {i < DAILY.length - 1 && (
              <span aria-hidden="true" className="absolute -right-2 top-[26px] z-[1] text-[16px] font-black text-[#1533B8] sm:-right-3">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">休んだ日があっても、記録は消えません。くらべる相手は、前の自分だけです。</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#DCE4FF] p-3">
        <StepIcon name="door" className="h-10 w-10 flex-none" />
        <div className="min-w-0 flex-1 basis-[180px]">
          <p className="m-0 text-[14px] font-black leading-snug">集中したいときは、自習室へ</p>
          <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#2A2D45]">同じ時間に学習している人と、だまって集中する部屋です（声・映像・チャットなし）。「やること」を書いて「集中をはじめる」を押すと、25分のタイマーが動きます。</p>
        </div>
        <Link href={JISHU_FROM_PLUS} className={`${ghost} no-underline`}>
          自習室に入る →
        </Link>
      </div>

      <h3 className="m-0 mt-4 text-[15px] font-black leading-snug">6つの面の、つかいどころ</h3>
      <ul className="m-0 mt-2 grid list-none gap-1.5 p-0 sm:grid-cols-2">
        {ROOMS.map((r) => (
          <li key={r.tab}>
            <button type="button" onClick={() => go(r.tab)} className="flex min-h-[44px] w-full cursor-pointer items-center gap-2 rounded-[12px] border-[1.5px] border-[#C9CCE0] bg-white px-3 text-left">
              <span className="w-[5.2em] flex-none text-[13.5px] font-black text-[#1533B8]">{r.tab}</span>
              <span className="min-w-0 text-[12.5px] leading-snug text-[#2A2D45]">{r.when}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-3 text-[12px] leading-relaxed text-[#5A5D73]">テストの前は「作戦室」で目標を決める。テストのあとは、点を入れて「学習歴」に残す。それだけで、次の目標が作りやすくなります。</p>
    </div>
  );
}

export function RoomGuide({ m, go }: { m: RoomModel; go: (t: Tab) => void }) {
  const closed = useKey(GUIDE_KEY) === "x";
  const [how, setHow] = useState(false);
  // せまい画面では、いまの1つだけを出す（3つならべると、スマホでは画面1枚ぶんになり、下のメニューが遠くなる）。「ぜんぶ見る」で、3つとも出す
  const [all, setAll] = useState(false);
  const steps = stepsOf(m);
  const doneN = steps.filter((s) => s.done).length;
  const next = steps.find((s) => !s.done) ?? null;
  const toggleHow = (
    <button type="button" onClick={() => setHow((v) => !v)} aria-expanded={how} className={ghost}>
      {how ? "つかいかたを とじる" : "？ つかいかた"}
    </button>
  );

  // とじたあと・3つともできたあとは、小さな1行だけ（「つかいかた」は、いつでも開ける）
  if (closed || !next) {
    return (
      <section aria-label="プラスルームのつかいかた" className="mt-3">
        <div className="flex flex-wrap items-center justify-end gap-2">
          {!next && !closed && <p className="m-0 mr-auto text-[13px] font-black text-[#11643A]">はじめての3ステップ、ぜんぶできました。</p>}
          {toggleHow}
        </div>
        {how && <HowTo go={go} onClose={() => setHow(false)} />}
      </section>
    );
  }

  const action = (s: Step, cls = "") =>
    s.href ? (
      <Link href={s.href} className={`${btn} no-underline ${cls}`}>
        {s.go} →
      </Link>
    ) : (
      <button type="button" onClick={() => go(s.to)} className={`${btn} ${cls}`}>
        {s.go} →
      </button>
    );

  return (
    <section aria-label="はじめての3ステップ" className="mt-3 rounded-[20px] border-2 border-[#15172B] bg-[#FFFBE6] p-3 shadow-[4px_4px_0_#15172B] sm:p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <h2 className="m-0 mr-auto flex items-center gap-2 text-[16px] font-black leading-snug sm:text-[17px]">
          はじめての3ステップ
          {/* 進み具合（3つの丸） */}
          <span className="flex items-center gap-1" aria-hidden="true">
            {steps.map((s) => (
              <span key={s.title} className={`h-2.5 w-2.5 rounded-full border-[1.5px] border-[#15172B] ${s.done ? "bg-[#11643A]" : "bg-white"}`} />
            ))}
          </span>
          <span className="text-[12.5px] font-black text-[#1533B8]">
            {doneN}／{steps.length} できた
          </span>
        </h2>
        <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className={`${ghost} sm:hidden`}>
          {all ? "たたむ" : "ぜんぶ見る"}
        </button>
        {toggleHow}
        <button type="button" onClick={() => writeKey(GUIDE_KEY, "x")} className={`${ghost} ${all ? "" : "max-sm:hidden"}`}>
          とじる
        </button>
      </div>

      {/* せまい画面：いまの1つだけ */}
      {!all && (
        <div className="mt-2.5 flex items-center gap-2.5 rounded-[14px] border-2 border-[#15172B] bg-white p-2.5 sm:hidden">
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#15172B] text-[14px] font-black text-white" aria-label={`${steps.indexOf(next) + 1}つめ`}>
            {steps.indexOf(next) + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[14.5px] font-black leading-snug">{next.title}</p>
            <p className="m-0 mt-0.5 text-[11.5px] leading-snug text-[#3A3D55]">{next.text}</p>
            {action(next, "mt-2")}
          </div>
        </div>
      )}

      {/* 3つとも（広い画面は、いつも。せまい画面は「ぜんぶ見る」を押したとき） */}
      <ol className={`m-0 mt-3 list-none gap-2 p-0 sm:grid sm:grid-cols-3 ${all ? "grid" : "hidden"}`}>
        {steps.map((s, i) => {
          const now = s === next;
          return (
            <li key={s.title} className={`flex min-w-0 items-start gap-2.5 rounded-[14px] border-2 p-2.5 sm:block ${s.done ? "border-[#11643A] bg-[#E9F7EF]" : now ? "border-[#15172B] bg-white" : "border-dashed border-[#9A9DB0] bg-white"}`}>
              <div className="flex flex-none items-center gap-1.5">
                <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-[14px] font-black text-white ${s.done ? "bg-[#11643A]" : "bg-[#15172B]"}`} aria-label={s.done ? "できた" : `${i + 1}つめ`}>
                  {s.done ? "✓" : i + 1}
                </span>
                <StepIcon name={s.icon} className="h-10 w-10 flex-none" />
              </div>
              <div className="min-w-0 sm:mt-2">
                <p className="m-0 text-[14.5px] font-black leading-snug">{s.title}</p>
                <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#3A3D55]">{s.text}</p>
                {now && action(s, "mt-2")}
              </div>
            </li>
          );
        })}
      </ol>
      {how && <HowTo go={go} onClose={() => setHow(false)} />}
    </section>
  );
}
