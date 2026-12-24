import { ClassroomShare } from "@/components/season/ClassroomShare";
import { SENSEI_LINKS } from "@/lib/season/flags";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Lecture } from "@/lib/lecture/types";
import { PrintButton } from "@/components/station/PrintButton";
import { Rich } from "../Rich";

// 単元ページ v2 の下の「おうちの方へ」「先生へ」（2026-12-16 戦略キュー S14）。
// 中身はレクチャーのデータ（よくあるまちがい・確認の問い）の並べかえだけで、新しい事実は足さない。
// 有料の案内は入れない（生徒も開くページなので。有料の案内は /report の保護者の画面だけ）。
export function ForAdults({ lec, extra }: { lec: Lecture; extra?: ReactNode }) {
  const mis = lec.mistakes.slice(0, 3);
  const box = "mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3";
  const sum = "min-h-[32px] cursor-pointer text-[14px] font-black";
  return (
    <section aria-label="おとなの方へ" className="mt-8">
      <details className={box}>
        <summary className={sum}>おうちの方へ</summary>
        <div className="mt-2 text-[13.5px] leading-relaxed text-[#15172B]">
          <p className="m-0 font-black text-[#1533B8]">この単元で、つまずきやすいところ</p>
          <ul className="m-0 mt-1.5 grid list-none gap-2 p-0">
            {mis.map((m) => (
              <li key={m.wrong} className="rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                <p className="m-0">
                  お子さんが「<Rich text={m.wrong} />」と考えていたら、
                </p>
                <p className="m-0 mt-1 font-bold">
                  正しくは：<Rich text={m.right} />
                </p>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-4 font-black text-[#1533B8]">声のかけ方（3つの型）</p>
          <ol className="m-0 mt-1.5 grid list-decimal gap-1 pl-5">
            <li>答えを言う前に「どうして、そう思った？」と聞く。</li>
            <li>まちがえたら、しからずに「どこまでは分かっていた？」と一緒にさかのぼる。</li>
            <li>最後に「ハルに教えるつもりで、説明してみて」と、説明をたのむ。</li>
          </ol>
          <p className="m-0 mt-4 font-black text-[#1533B8]">きょうの記録を受け取るには</p>
          <p className="m-0 mt-1">
            すぐ上の「きょうの成果」にある「家の人に見せるカードを作る」から、お子さんが LINE などで記録を送れます。カードには名前・学校は入りません。
          </p>
        </div>
      </details>
      <details className={box}>
        <summary className={sum}>先生へ</summary>
        <div className="mt-2 text-[13.5px] leading-relaxed text-[#15172B]">
          <p className="m-0">
            授業のはじめと終わりに、上の「ためす」（確認の問い {Math.min(3, lec.check.length)} 問）を同じ問いで出すと、読んだ前とあとの変化が見えます。答えと理由は各問いの「答えを見る」に入っています。
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 print:hidden">
            <PrintButton className="min-h-[40px] rounded-full border-[1.5px] border-[#15172B] bg-[#15172B] px-4 text-[13px] font-black text-white" />
            <Link href="/learn/sensei" className="text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
              先生向けの無料のひな形
            </Link>
          </div>
          {SENSEI_LINKS && (
            <ul className="m-0 mt-3 grid list-none gap-1 p-0 print:hidden">
              {extra && <li>{extra}</li>}
              <li>
                <Link href={`/learn/worksheet/${lec.unit}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  この単元のプリント（穴うめ・答えつき）を印刷する
                </Link>
              </li>
              <li>
                <Link href={`/learn/lecture/${lec.unit}/sensei`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                  教室で1問ずつ見せる（先生向けパネル）
                </Link>
              </li>
              <li>
                <ClassroomShare path={`/learn/lecture/${lec.unit}`} place="unit" className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2" />
              </li>
            </ul>
          )}
        </div>
      </details>
    </section>
  );
}
