"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { PLUS } from "@/lib/plus/config";

// まなぶのヘッダーの「プラスルーム」と「はじめての方へ」（アオハル プラスルームの公開のあとだけ。components/learn/LearnShell.tsx）。
// 「プラスルーム」は、とびら（/plus）への入口。値段・申し込みは出さない（生徒の画面なので）。
// スマホの幅（と、右上にアカウントの枠が出る 640〜767px）には、2つならべる場所が無いので、768px より せまい画面では：
//   ログイン中の人 … 「プラスルーム」を出す（「はじめての方へ」は、広い画面でだけ）
//   ログインしていない人 … 「はじめての方へ」を出す（「プラスルーム」は、広い画面でだけ。せまい画面では、まなぶの表紙のカードから入る）
// ログインしているかは、読みこみのあとで分かるので、はじめは「ログインしていない人」の形で出す。

// 390px より せまい画面（360px の端末が多い）では、枠のない文字のリンクにする（枠をつけると、ヘッダーにおさまらない）
const plus =
  "whitespace-nowrap py-2 text-[11.5px] font-black text-[#15172B] underline decoration-[#1533B8] decoration-2 underline-offset-4 min-[390px]:rounded-full min-[390px]:border-[1.5px] min-[390px]:border-[#15172B] min-[390px]:bg-white min-[390px]:px-2.5 min-[390px]:py-1 min-[390px]:text-[12.5px] min-[390px]:no-underline min-[390px]:hover:bg-[#EEF1FF] sm:px-3 sm:text-sm";
const start = "whitespace-nowrap py-2 text-[12.5px] font-bold text-[#1533B8] underline-offset-2 hover:underline sm:text-[13px]";

/** 見た目だけ（読みこみと分けてある：画面の確認で、幅を確かめられるように） */
export function PlusHeaderLinksView({ signed }: { signed: boolean }) {
  return (
    <>
      <Link href={PLUS.path} className={`${plus} ${signed ? "max-[359px]:hidden" : "max-md:hidden"}`}>
        {PLUS.name}
      </Link>
      <Link href="/start" className={`${start} ${signed ? "max-md:hidden" : "max-[359px]:hidden"}`}>
        はじめての方へ
      </Link>
    </>
  );
}

export function PlusHeaderLinks() {
  const { isLoaded, isSignedIn } = useAuth();
  return <PlusHeaderLinksView signed={isLoaded && !!isSignedIn} />;
}
