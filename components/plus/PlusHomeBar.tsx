"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { PLUS } from "@/lib/plus/config";
import { StepIcon } from "./figures";

// まなぶの表紙（/learn）のいちばん上に、ログイン中の人にだけ出す「あなたの部屋へ」（アオハル プラスルームの公開のあとだけ。2026-12-31）。
// 登録した人にとって、部屋は「きょうやること」が出る場所。表紙を開いたら、1回で行けるようにする
// （前は、本棚の下のカードまでスクロールするか、ヘッダーの小さな「プラスルーム」を見つける必要があった）。
// 値段・申し込みは書かない（生徒の画面）。ログインしていない人には、出さない（本棚の下の、案内のカードは、そのまま）。

/** 見た目だけ（読みこみと分けてある：画面の確認で、幅を確かめられるように） */
export function PlusHomeBarView() {
  return (
    <Link href={PLUS.path} className="mb-3 flex items-center gap-2.5 rounded-[16px] border-2 border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8] transition hover:-translate-y-0.5">
      <StepIcon name="door" className="h-9 w-9 flex-none" />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-black leading-snug">あなたの部屋へ</span>
        <span className="block text-[11.5px] font-bold leading-snug text-[#3A3D55]">きょうのクエスト・自習室・学習の記録</span>
      </span>
      <span aria-hidden="true" className="flex-none text-[18px] font-black text-[#1533B8]">
        →
      </span>
    </Link>
  );
}

export function PlusHomeBar() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded || !isSignedIn) return null;
  return <PlusHomeBarView />;
}
