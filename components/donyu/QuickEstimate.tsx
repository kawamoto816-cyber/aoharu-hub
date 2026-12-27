"use client";

import Link from "next/link";
import { useState } from "react";
import { usePick } from "@/components/donyu/pick";
import { readSeats, SeatInputs, SeatLines, seatText, type SeatText } from "@/components/juku/SeatInputs";
import { trackEvent } from "@/lib/analytics";
import type { GuideKey } from "@/lib/donyu/content";
import { seatsQuery } from "@/lib/team-pass/estimate";
import { MAX_STUDENTS, monthlyPrice, seatTotal, yen, type SeatCount } from "@/lib/team-pass/pricing";
import { TEACHER_SEATS } from "@/lib/team-pass/seats";

// 導入のご案内：席の数を入れると、その場で月額が出る。計算は lib/team-pass/pricing.ts（ここに数字を書かない）。
// 上でえらんだ「教室・学校の種類」に合わせて、はじめの数を入れる。読む人が数を直したあとは、勝手に変えない。
// 入れた数は、どこにも送らない・保存しない。
// はじめの数（presets）は、ページ（サーバー側）から受け取る：文をまとめたファイルを、画面の側に持ちこまないため。

export function QuickEstimate({ presets }: { presets: Record<GuideKey, SeatCount> }) {
  const pick = usePick();
  const [text, setText] = useState<SeatText>(() => seatText(presets[pick.kind]));
  const [touched, setTouched] = useState(false);
  const [base, setBase] = useState(pick.kind);
  if (base !== pick.kind) {
    setBase(pick.kind);
    if (!touched) setText(seatText(presets[pick.kind]));
  }

  const seats = readSeats(text);
  const monthly = seats ? monthlyPrice(seats) : 0;
  const students = seats ? seatTotal(seats) : 0;

  function change(v: SeatText) {
    if (!touched) trackEvent("donyu_estimate_use", { kind: pick.kind });
    setTouched(true);
    setText(v);
  }

  return (
    <div className="rounded-[18px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4 sm:p-5 print:hidden">
      <h3 className="m-0 text-[17px] font-black">その場で、料金を試算する</h3>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
        生徒さんの人数を、席ごとに入れてください。合わせて1人からです。入れた数は、送信も保存もされません。
      </p>
      <div className="mt-3">
        <SeatInputs value={text} onChange={change} legend="席の数（生徒さんの人数）" />
      </div>

      {seats ? (
        <div aria-live="polite" className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">生徒{students}人のとき（概算）</p>
          <p className="m-0 mt-1 text-[14px] font-bold">月額（税込）</p>
          <p className="m-0 text-[34px] font-black leading-tight tabular-nums">{yen(monthly)}</p>
          <SeatLines seats={seats} className="mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]" />
          <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">先生 {TEACHER_SEATS}人 ＝ 無料</p>
          <p className="m-0 mt-2 border-t border-[#E4E2D8] pt-2 text-[13.5px] tabular-nums">
            12か月つづけたとき：<b className="font-black">{yen(monthly * 12)}</b>
            <span className="text-[12.5px] text-[#5A5D75]">（月払い・とちゅうで席の数を変えられます）</span>
          </p>
          <Link
            href={`/juku/mitsumori?${seatsQuery(seats)}`}
            onClick={() => trackEvent("donyu_cta_click", { location: "estimate", to: "mitsumori" })}
            className="mt-3 flex min-h-[50px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-center text-[14.5px] font-black text-[#15172B] no-underline"
          >
            開始日を入れて、お支払いの予定まで出す（印刷できます）→
          </Link>
        </div>
      ) : (
        <p role="alert" className="m-0 mt-4 rounded-xl border-[1.5px] border-[#B42318] bg-white p-3 text-[14px] font-bold leading-relaxed text-[#B42318]">
          席の数は、合わせて1〜{MAX_STUDENTS}人で入れてください。{MAX_STUDENTS}人をこえるときは、下のフォームでご相談ください。
        </p>
      )}
    </div>
  );
}
