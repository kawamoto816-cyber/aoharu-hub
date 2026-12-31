"use client";

import { watchFromHm } from "@/lib/plus/watch";
import Link from "next/link";
import { useEffect, useState } from "react";
import { StepIcon, type IconName } from "./figures";
import type { Tab, TodayQuests } from "./PlusRoom";
import { chip } from "./room-ui";

// 部屋の「きょう、ここから」（2026-12-31 じゅんさんの指摘：「あなたの部屋」から自習室への道がない。何をどう始めたらいいか、分からない）。
// 自分のカードのすぐ下に、きょうの入口をまとめる：
//   1) 見守りの予定がある日は、時刻と「自習室に入る」（保護者の方が、設定ページで決めた予定。予定の無い人には、何も出さない）
//   2) つぎのクエスト（1つだけ。「はじめる」で、その授業・単元模試へ行く）。学年をまだえらんでいない人には、先に「学年をえらんでください」
//   3) 入口 3つ：クエストを見る／自習室に入る／授業をさがす
// 生徒が見る画面なので、値段・申し込みは書かない。保護者の方に何が届くかは、本人にも見せる。

/** 自由席（アオハル自習室の、タイマーのある部屋）。from=plus を付けると、自由席の上に「あなたの部屋にもどる」が出る（components/station/MimamoriToday.tsx） */
export const JISHU_FROM_PLUS = "/station/room?from=plus";
/** 部屋から、まなぶのページへ行くリンク（行った先の左下に「← あなたの部屋」が出る。components/plus/BackToRoomChip.tsx） */
export const fromPlus = (href: string) => `${href}${href.includes("?") ? "&" : "?"}from=plus`;

/** 見守りの予定（GET /api/station/mimamori の答えのうち、ここで使うもの） */
export interface WatchView {
  member?: boolean;
  kind?: "plus";
  plan?: string;
  paused?: boolean;
  today?: { start: string; end: string; entered: boolean; over: boolean } | null;
  /** きょうの予定は、始まりの時刻をすぎてから決まったので、きょうは数えない */
  skipToday?: boolean;
}

const btn = "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-[#15172B] bg-[#FFE45C] px-5 text-[14px] font-black text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]";
const tile = "flex min-h-[92px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[14px] border-2 border-[#15172B] px-1 py-2 text-center text-[#15172B] no-underline";

/** 19:00 → 19:00、07:05 → 7:05 */
const hm = (s: string) => s.replace(/^0/, "");

function Entrance({ icon, title, sub }: { icon: IconName; title: string; sub: string }) {
  return (
    <>
      <StepIcon name={icon} className="h-9 w-9 flex-none" />
      <span className="block text-[13px] font-black leading-tight">{title}</span>
      <span className="block text-[10.5px] font-bold leading-tight text-[#5A5D73]">{sub}</span>
    </>
  );
}

/** 見た目だけ（読みこみと分けてある：画面の確認で、見守りの予定のあり・なしを確かめられるように） */
export function RoomStartView({
  tq,
  go,
  watch,
  grades = null,
  onGrade,
}: {
  tq: TodayQuests;
  go: (t: Tab) => void;
  watch: WatchView | null;
  /** 学年をまだえらんでいない人にだけ渡す（えらべる学年）。えらぶまで、クエストのかわりに、学年のボタンを出す */
  grades?: readonly string[] | null;
  onGrade?: (g: string) => void;
}) {
  const plan = watch?.member && watch.kind === "plus" && !watch.paused ? (watch.plan ?? "") : "";
  const t = plan ? (watch?.today ?? null) : null;
  const span = t ? `${hm(t.start)}〜${hm(t.end)}` : "";
  const next = tq.next;

  return (
    <section aria-label="きょう、ここから" className="mt-3 rounded-[20px] border-2 border-[#15172B] bg-white p-3 shadow-[4px_4px_0_#15172B] sm:p-4">
      <h2 className="m-0 text-[17px] font-black leading-snug">きょう、ここから</h2>

      {/* ---- 見守りの予定（おうちの人が決めた日だけ） ---- */}
      {t &&
        (t.entered ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[14px] border-2 border-[#11643A] bg-[#E9F7EF] p-3">
            <p className="m-0 min-w-0 flex-1 text-[15px] font-black leading-snug text-[#0B4A2A]">✓ きょうの入室を記録しました（{span}）</p>
            <Link href={JISHU_FROM_PLUS} className="text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
              自習室にもどる →
            </Link>
          </div>
        ) : t.over ? (
          <p className="m-0 mt-2.5 rounded-[14px] border-[1.5px] border-[#9A9DB0] bg-[#F1EFE6] px-3 py-2.5 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">きょうの自習の予定（{span}）は、終わりました。</p>
        ) : (
          <div className="mt-2.5 rounded-[14px] border-2 border-[#15172B] bg-[#FFF6C4] p-3">
            <div className="flex items-start gap-2.5">
              <StepIcon name="clock" className="h-10 w-10 flex-none" />
              <div className="min-w-0 flex-1">
                <p className="m-0 text-[11.5px] font-black text-[#1533B8]">おうちの人が決めた、自習の予定</p>
                <p className="m-0 mt-0.5 text-[17px] font-black leading-snug">きょうは {span}</p>
                <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed">自習室で「集中をはじめる」を押すと、入室になります（{watchFromHm(t.start)} から {hm(t.end)} までに始めたとき）。</p>
                <p className="m-0 mt-1 text-[11.5px] leading-relaxed text-[#3A3D55]">おうちの人に届くもの：入室の時刻・集中した時間・解いた問題の数・単元の名前。点数や、きみが書いた文は、届きません。</p>
              </div>
            </div>
            <Link href={JISHU_FROM_PLUS} className={`${btn} mt-2.5 w-full sm:w-auto`}>
              自習室に入る →
            </Link>
          </div>
        ))}
      {plan && !t && <p className="m-0 mt-2 text-[12.5px] font-bold leading-relaxed text-[#5A5D73]">自習の予定（おうちの人が決めた予定）：{plan}。{watch?.skipToday ? "きょうの分は、数えません（きょうの始まりの時刻のあとに、決まった予定のため）。次の予定の日から、入室を記録します。" : "きょうは、予定の日ではありません。"}</p>}

      {/* ---- つぎのクエスト（1つだけ）。学年をえらんでいない人には、先に学年 ---- */}
      {grades && onGrade ? (
        <div className="mt-2.5 rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3">
          <p className="m-0 text-[12px] font-black text-[#1533B8]">はじめに</p>
          <p className="m-0 mt-0.5 text-[16.5px] font-black leading-snug">学年をえらんでください</p>
          <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#5A5D73]">えらんだ学年の単元から、きょうのクエストを出します。あとで、上のカードで、いつでも変えられます。</p>
          <div role="group" aria-label="学年をえらぶ" className="mt-2 grid grid-cols-5 gap-1.5">
            {grades.map((g) => (
              <button key={g} type="button" onClick={() => onGrade(g)} className="min-h-[44px] cursor-pointer rounded-[10px] border-2 border-[#15172B] bg-white px-0.5 text-[14px] font-black text-[#15172B]">
                {g}
              </button>
            ))}
          </div>
        </div>
      ) : tq.night ? (
        <p className="m-0 mt-2.5 rounded-[14px] bg-[#F1EFE6] px-3 py-2.5 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">夜10時から朝7時は、クエストを出しません。ゆっくり休んで、つづきは朝に。</p>
      ) : tq.list.length === 0 ? (
        <p className="m-0 mt-2.5 rounded-[14px] bg-[#F1EFE6] px-3 py-2.5 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">きょうのクエストは、ありません。下の「授業をさがす」から、気になる単元をえらべます。</p>
      ) : tq.all || !next ? (
        <p className="m-0 mt-2.5 rounded-[14px] border-2 border-[#11643A] bg-[#E9F7EF] px-3 py-2.5 text-[14px] font-black leading-relaxed text-[#0B4A2A]">
          きょうのクエストは、ぜんぶクリア（{tq.doneN}／{tq.list.length}）。つづきは、あした。
        </p>
      ) : (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2.5 rounded-[14px] border-2 border-[#15172B] bg-[#FFFBE6] p-3">
          <div className="min-w-0 flex-1 basis-[200px]">
            <p className="m-0 flex flex-wrap items-center gap-1.5">
              <span className="text-[12px] font-black text-[#1533B8]">つぎのクエスト</span>
              <span className={`${chip} bg-white`}>
                {tq.doneN}／{tq.list.length} クリア
              </span>
              <span className="text-[11.5px] font-bold text-[#5A5D73]">約{next.minutes}分</span>
            </p>
            <p className="m-0 mt-1 text-[16.5px] font-black leading-snug">{next.title}</p>
            <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#5A5D73]">{next.note}</p>
          </div>
          <div className="flex w-full flex-none flex-wrap items-center gap-2 sm:w-auto">
            <Link href={fromPlus(next.href)} className={`${btn} min-w-0 flex-1 sm:flex-none`}>
              はじめる →
            </Link>
            {/* 記録から自動でクリアにならないクエスト（まちがいノートの解き直し など）は、ここで自分で「やった」にできる（もどってきても、同じクエストが出たままになるので） */}
            {next.check.t === "manual" && (
              <button type="button" onClick={() => tq.toggle(next.id)} className="inline-flex min-h-[44px] flex-none cursor-pointer items-center justify-center rounded-full border-2 border-[#15172B] bg-white px-4 text-[13.5px] font-black text-[#15172B]">
                やった ✓
              </button>
            )}
          </div>
        </div>
      )}

      {/* ---- 入口 3つ ---- */}
      <ul className="m-0 mt-2.5 grid list-none grid-cols-3 gap-2 p-0">
        <li className="min-w-0">
          <button type="button" onClick={() => go("クエスト")} className={`${tile} bg-[#F7F6F1]`}>
            <Entrance icon="quest" title="クエスト" sub="きょうやること" />
          </button>
        </li>
        <li className="min-w-0">
          <Link href={JISHU_FROM_PLUS} className={`${tile} bg-[#DCE4FF]`}>
            <Entrance icon="door" title="自習室に入る" sub="25分 集中する" />
          </Link>
        </li>
        <li className="min-w-0">
          <Link href={fromPlus("/learn")} className={`${tile} bg-[#F7F6F1]`}>
            <Entrance icon="book" title="授業をさがす" sub="アオハルラーン" />
          </Link>
        </li>
      </ul>
    </section>
  );
}

/** 見守りの予定を読む（部屋で1回だけ。「きょう、ここから」と、道具の面の集中タイマーの注意で、同じものを使う） */
export function useWatchView(): WatchView | null {
  const [watch, setWatch] = useState<WatchView | null>(null);
  useEffect(() => {
    let alive = true;
    let member = false;
    let last = 0;
    const load = () => {
      last = Date.now();
      return fetch("/api/station/mimamori", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<WatchView>) : null))
        .then((j) => {
          if (!alive || !j) return;
          member = !!j.member;
          setWatch(j);
        })
        .catch(() => undefined);
    };
    void load();
    // 自習室からもどってきたときに、「入室を記録しました」に変わるように、画面にもどったら読み直す。
    // 読み直すのは、見守りの予定がある人だけ・30秒に1回まで（タブを行き来するたびに、サーバーに聞きにいかない）
    const onShow = () => {
      if (document.visibilityState === "visible" && member && Date.now() - last > 30_000) void load();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);
  return watch;
}

/** きょうの見守りの予定が、まだ「これから」か（入室していない・終わっていない・止めていない） */
export function watchDue(watch: WatchView | null): { start: string; end: string } | null {
  const t = watch?.member && watch.kind === "plus" && !watch.paused ? (watch.today ?? null) : null;
  return t && !t.entered && !t.over ? { start: hm(t.start), end: hm(t.end) } : null;
}
