"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useAuth } from "@clerk/nextjs";
import { watchFromHm } from "@/lib/plus/watch";
import { hmLabel } from "@/lib/station/mimamori";
import { useRoom } from "@/lib/station/room";
import { SEATED_EVENT } from "./useLiveRoom";

// 自由席（無料の自習室）の画面に、見守りコースを使っている人にだけ出す「きょうの予定」（2026-12-28）。
// 2026-12-31：アオハル プラスルームの「見守りの設定」（保護者の方が、設定ページで決めた予定）がある人にも出す。
// 使っていない人には、何も出さない（お子さんの画面で、有料のコースを勧めない）。
// 保護者の方に何が届くかを、お子さん本人にも、ここで知らせる。
export interface View {
  member: boolean;
  today: { start: string; end: string; entered: boolean; over: boolean } | null;
  /** plus＝アオハル プラスルームの「見守りの設定」（保護者の方が、設定ページで決めた予定）。無ければ、見守りコース */
  kind?: "plus";
  /** 予定（「月・水・金 19:00〜20:00」の形。プラスルームのときだけ） */
  plan?: string;
  /** 保護者の方が、お知らせを止めている（プラスルームのときだけ） */
  paused?: boolean;
  /** きょうの予定は、始まりの時刻をすぎてから決まったので、きょうは数えない（プラスルームのときだけ） */
  skipToday?: boolean;
}

const EVERY_MS = 2 * 60 * 1000;

/**
 * 下のタイマーが、いま出している画面（components/station/AoharuRoom.tsx の Timer）。
 * setup＝やることを書いて始める／focus＝集中している／look＝前の集中のふり返りが残っている／rest＝休憩。
 * 帯の「やり方」を、いま見えているボタンの名前で書くために使う（2026-12-31：ふり返りが残っていて、「集中をはじめる」が見つからなかった）。
 */
export type TimerPhase = "setup" | "focus" | "look" | "rest";

const HOW: Record<TimerPhase, string> = {
  setup: "やり方：下のタイマーで「やること」を書いて、「集中をはじめる」を押します。ニックネームは、決めなくても記録されます。",
  look: "いま、下のタイマーには、前の集中の「ふり返り」が残っています。「できた・半分できた・できなかった」から1つえらんで「記録して、次の集中へ」を押すと、「集中をはじめる」が出ます。",
  rest: "いま、下のタイマーは「休憩」です。「休憩を終えて、次のサイクルへ」を押すと、「集中をはじめる」が出ます。",
  focus: "集中しています。入室は、1分ほどで記録されます（この帯が「✓ きょうの入室を記録しました」に変わります）。",
};

const noSub = () => () => undefined;
/** あなたの部屋（アオハル プラスルーム）の「自習室に入る」から来たか（/station/room?from=plus） */
const fromPlusNow = () => new URLSearchParams(window.location.search).get("from") === "plus";

/**
 * あなたの部屋へ、もどる道と、タイマーへの近道（部屋から来た人と、見守りの予定がある人にだけ出す。ほかの人の画面は、変えない）。
 * スマホでは、タイマーがページの下のほうにあるので、すぐ行けるようにする（タイマーの見出しの id は room-timer。components/station/AoharuRoom.tsx）。
 */
export function BackToPlus() {
  return (
    <p className="m-0 mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px]">
      <a href="#room-timer" className="inline-flex min-h-[40px] items-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] px-4 font-black text-[#15172B] no-underline shadow-[2px_2px_0_#15172B]">
        集中タイマーへ ↓
      </a>
      <Link href="/plus" className="inline-flex min-h-[36px] items-center font-black text-[#1533B8] underline underline-offset-2">
        ← あなたの部屋にもどる
      </Link>
    </p>
  );
}

export function MimamoriToday() {
  const { isLoaded, isSignedIn } = useAuth();
  const [v, setV] = useState<View | null>(null);
  const fromPlus = useSyncExternalStore(noSub, fromPlusNow, () => false);
  // 下のタイマーと同じ、この端末の状態を読む
  const room = useRoom();
  const phase: TimerPhase = room.running ? "focus" : room.pending ? "look" : room.restUntil ? "rest" : "setup";

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let alive = true;
    let timer = 0;
    let member = false;
    const load = () =>
      fetch("/api/station/mimamori", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<View>) : null))
        .then((j) => {
          if (!alive || !j) return;
          setV(j);
          member = j.member;
          // 見守りコースを使っていない人は、1回たしかめたら、もう聞きにいかない
          if (!j.member) window.clearInterval(timer);
        })
        .catch(() => undefined);
    void load();
    timer = window.setInterval(() => void load(), EVERY_MS);
    // 集中を始めて、席にいることが届いたら、すぐに読み直す（「入室を記録しました」を、待たせずに出す）
    const onSeated = () => {
      if (member) void load();
    };
    window.addEventListener(SEATED_EVENT, onSeated);
    return () => {
      alive = false;
      window.clearInterval(timer);
      window.removeEventListener(SEATED_EVENT, onSeated);
    };
  }, [isLoaded, isSignedIn]);

  const back = fromPlus || (!!v?.member && v.kind === "plus");
  return (
    <>
      {back && <BackToPlus />}
      {v ? <TodayStrip v={v} phase={phase} /> : null}
    </>
  );
}

/** 帯の見た目（読みこみと分けてある：画面の確認で、見え方だけを確かめられるように）。phase＝下のタイマーが、いま出している画面 */
export function TodayStrip({ v, phase = "setup" }: { v: View; phase?: TimerPhase }) {
  if (!v.member) return null;
  const t = v.today;
  const span = t ? `${hmLabel(t.start)}〜${hmLabel(t.end)}` : "";
  // アオハル プラスルームの「見守りの設定」：届くものがちがう（正解の数・点数は届かない）ので、文を分ける
  if (v.kind === "plus")
    return (
      <section aria-label="見守りの予定" className="mb-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF6C4] px-3.5 py-3 text-[#15172B]">
        <p className="m-0 text-[12px] font-black text-[#1533B8]">見守りの予定（アオハル プラスルーム）</p>
        <p className="m-0 mt-0.5 text-[16px] font-black leading-snug">
          {v.paused
            ? "いまは、お知らせが止まっています"
            : !t
              ? v.skipToday
                ? "きょうの分は、数えません。次の予定の日から、入室を記録します"
                : "きょうは、予定の日ではありません"
              : t.entered
                ? `✓ きょうの入室を記録しました（${span}）`
                : t.over
                  ? `きょうの予定（${span}）は、終わりました`
                  : `きょうの自習は ${span}。「集中をはじめる」を押すと、入室になります`}
        </p>
        {!v.paused && t && !t.entered && !t.over && (
          <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed">
            入室になるのは、{watchFromHm(t.start)} から {hmLabel(t.end)} までに始めたときです。{HOW[phase]}
          </p>
        )}
        {!v.paused && !t && v.skipToday && <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed">おうちの人が、きょうの始まりの時刻のあとに、予定を決めたためです。下のタイマーは、いつでも使えます。</p>}
        {!v.paused && t && !t.entered && t.over && <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed">きょうは、入室の記録がありません。次の予定の日に、また入りましょう。下のタイマーは、いつでも使えます。</p>}
        {/* 何が届くかは、本人にも知らせる。長いので、たたんでおく（題に、いちばん大事な1つを書く）。あなたの部屋の「きょう、ここから」にも、同じことが出ている */}
        <details className="mt-1">
          <summary className="cursor-pointer text-[12.5px] font-bold text-[#3A3D55]">おうちの人に届くもの（点数や、きみが書いた文は、届きません）</summary>
          <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
            おうちの人が決めた予定です{v.plan ? `（${v.plan}）` : ""}。
            {v.paused ? "おうちの人が再開すると、入室の時刻・集中した時間・解いた問題の数・単元の名前が届きます。" : "おうちの人に届くのは、入室の時刻・集中した時間・解いた問題の数・単元の名前です。予定の時刻に入室がないときも、お知らせが届きます。"}
            点数や、きみが書いた文は、届きません。
          </p>
        </details>
      </section>
    );
  return (
    <section aria-label="見守りコースの、きょうの予定" className="mb-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF6C4] px-3.5 py-3 text-[#15172B]">
      <p className="m-0 text-[12px] font-black text-[#1533B8]">見守りコース</p>
      <p className="m-0 mt-0.5 text-[16px] font-black leading-snug">
        {!t ? "きょうは、予定の日ではありません" : t.entered ? `きょうの入室を記録しました（${span}）` : t.over ? `きょうの予定（${span}）は、終わりました` : `きょうの自習は ${span}。集中を始めると、入室になります`}
      </p>
      <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
        おうちの人に届くのは、入室の時刻・集中した時間・解いた問題の数と正解の数・単元の名前です（単元ごとの正解の割合と、学びの地図も、おうちの人が見られます）。やることの文や、ひとことは届きません。
      </p>
    </section>
  );
}
