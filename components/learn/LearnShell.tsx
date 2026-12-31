import type { ReactNode } from "react";
import Link from "next/link";
import { zen } from "@/components/landing/fonts";
import { SUPERVISION } from "@/lib/learn/types";
import { HeaderAccount } from "@/components/HeaderAccount";
import { TokiBand } from "@/components/course/TokiBand";
import { BackToRoomChip } from "@/components/plus/BackToRoomChip";
import { PlusHeaderLinks } from "@/components/plus/PlusHeaderLinks";
import { PlusNotice } from "@/components/plus/PlusNotice";
import { TOC_LIVE } from "@/lib/toc/flags";

// 「まなぶ」各ページの外枠 (方眼紙の背景・ヘッダー・パンくず・監修表記)。
// 右上はレイアウト共通の「無料登録」ボタンが重なるので空けておく (sm 以上)。スマホでログイン中は、ヘッダーの中にアバターを出す (HeaderAccount)。

const paper =
  "bg-[#F7F6F1] [background-image:linear-gradient(#E4E2D8_1px,transparent_1px),linear-gradient(90deg,#E4E2D8_1px,transparent_1px)] [background-size:28px_28px]";

// パンくずの先頭の「アオハルOS」はヘッダーのロゴと同じなので、ページによってあったりなかったりしないよう、ここで外してそろえる。
// printWide：印刷のときだけ、紙の幅いっぱいに使う（まとめ・一問一答・プリントのように、紙に刷るためのページ）。画面は変わらない。
export function LearnShell({
  crumbs: rawCrumbs,
  children,
  narrow = false,
  homeHref = "/learn",
  printWide = false,
  printBare = false,
}: {
  crumbs: { href?: string; label: string }[];
  children: ReactNode;
  narrow?: boolean;
  homeHref?: string;
  printWide?: boolean;
  /** 印刷のとき、監修の1行も出さない（日めくりのように、紙いっぱいに刷るページ） */
  printBare?: boolean;
}) {
  const crumbs = rawCrumbs.filter((c, i) => !(i === 0 && c.href === "/" && c.label === "アオハルOS"));
  return (
    <main className={`${zen.className} ${paper} min-h-screen flex-1 text-[#15172B] print:bg-white print:[background-image:none]`}>
      <header className="border-b border-[#E4E2D8] bg-[#F7F6F1]/95 print:hidden">
        <div className="mx-auto flex max-w-[1100px] items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 sm:pr-[230px]">
          <Link href="/" className="flex items-center gap-2 text-[#15172B] no-underline">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-[#1533B8] text-base font-black text-white">ア</span>
            <span className="whitespace-nowrap text-lg font-black">アオハルOS</span>
          </Link>
          <Link href={homeHref} className="whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1 text-sm font-black text-[#15172B] no-underline">
            まなぶ
          </Link>
          {/* アオハル プラスルームの公開のあと：とびら（/plus）への入口を足す（スマホの幅では、ログイン中の人にだけ。components/plus/PlusHeaderLinks.tsx） */}
          {TOC_LIVE.plusRoom ? (
            <PlusHeaderLinks />
          ) : (
            <Link href="/start" className="whitespace-nowrap py-2 text-[12.5px] font-bold text-[#1533B8] max-[359px]:hidden sm:text-[13px] underline-offset-2 hover:underline">
              はじめての方へ
            </Link>
          )}
          <HeaderAccount />
        </div>
      </header>
      <TokiBand />
      {/* 「学習の記録が、その日かぎりになる」お知らせ（プラスルームの公開のあとだけ。components/plus/PlusNotice.tsx） */}
      <PlusNotice live={TOC_LIVE.plusRoom} />
      <div className={`mx-auto px-4 pb-16 pt-5 sm:px-6 ${narrow ? "max-w-[560px]" : "max-w-[1100px]"} ${printWide ? "print:max-w-none print:px-0 print:pb-0 print:pt-0" : ""}`}>
        {crumbs.length > 0 && (
          <nav aria-label="パンくずリスト" className="-my-3 text-xs font-bold leading-none text-[#3A3D55] print:hidden">
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 && <span className="mx-1.5">/</span>}
                {c.href ? (
                  <Link href={c.href} className="inline-block py-3 text-[#3A3D55] hover:text-[#1533B8]">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className={`${crumbs.length > 0 ? "mt-4" : ""} ${printWide ? "relative print:mt-0" : ""}`}>{children}</div>
        <p className={`mb-0 mt-12 text-center text-xs text-[#3A3D55] ${printBare ? "print:hidden" : printWide ? "print:mt-6 print:text-[10px]" : ""}`}>{SUPERVISION}</p>
      </div>
      {/* あなたの部屋（アオハル プラスルーム）から来た人にだけ、左下に「← あなたの部屋」（来ていない人には、何も出ない） */}
      <BackToRoomChip />
    </main>
  );
}
