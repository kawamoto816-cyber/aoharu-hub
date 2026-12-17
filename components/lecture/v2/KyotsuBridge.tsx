"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";

// 高校の単元ページ v2 から、共通テストの直前の練習へ（2026-12-16 戦略キュー S30）。
// 日付は令和9年度大学入学共通テスト実施要項（文部科学省）で確認：本試験 2027/1/16・17、追・再試験 1/23・24。
//   https://www.mext.go.jp/content/20260928-mxt_daigakuc02-000052178_5-8.pdf
// 生徒も見るページなので、無料のもの（共通テスト模試・過去問チャレンジ）だけを出す。有料の直前コースは /report の保護者の画面から。
// 日数は見る人の日付で数えるので、サーバーの出力には出さない（静的なページのまま）。
const EXAM_DAY = "2027-01-16";
const SHOW_UNTIL = "2027-01-15";

const subscribe = () => () => {};
const dayNum = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86_400_000;

// 2026-12-17 じゅんさんの OK で、いまの高校の単元ページ（v1）と高校生向けの記事にも出す（1/15まで）。
// 記事では unit に "guide:<slug>" を入れ、文の「この単元を読んだら」を place="guide" で言いかえる。
export function KyotsuBridge({ unit, place = "unit" }: { unit: string; place?: "unit" | "guide" }) {
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  if (!today || today > SHOW_UNTIL) return null;
  const left = dayNum(EXAM_DAY) - dayNum(today);
  const go = (to: string) => trackEvent("kyotsu_bridge_click", { unit, to });
  return (
    <aside aria-label="共通テストの直前の練習" className="mt-8 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#EEF2FF] p-4">
      <p className="m-0 text-[12px] font-black tracking-wider text-[#1533B8]">共通テストまで あと{left}日</p>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">本試験は 2027年1月16日（土）・17日（日）。{place === "guide" ? "時間を計って解く練習は、こちらから。" : "この単元を読んだら、時間を計って解く練習へ。"}</p>
      <div className="mt-3 grid gap-2">
        <Link
          href="/learn/kyotsu-moshi"
          onClick={() => go("kyotsu-moshi")}
          className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline"
        >
          <span>共通テスト模試（無料・マーク式）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href="/learn/kakomon"
          onClick={() => go("kakomon")}
          className="flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline"
        >
          <span>過去問チャレンジ（令和6〜8年度）</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  );
}
