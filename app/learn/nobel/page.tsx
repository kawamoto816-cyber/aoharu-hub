import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { NOBEL, nobelHref } from "@/lib/nobel";
import { prizeWeight, yenLabel } from "@/lib/nobel/money";
import { FIELD_LABEL } from "@/lib/nobel/types";

// /learn/nobel: 沼るシリーズ「ノーベル賞（理科）」の入口。試作のあいだは検索にのせない。

export const metadata: Metadata = {
  title: "ノーベル賞（理科）｜沼るシリーズ｜アオハルラーン",
  description:
    "物理学・化学・生理学医学のノーベル賞を、受賞者1人ずつ「何がわからなかったか → どう考えたか → どう確かめられたか」で読む。",
  robots: { index: false, follow: false },
};

export default function Page() {
  const list = [...NOBEL].sort((a, b) => a.year - b.year);
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { label: "ノーベル賞（理科）" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          沼るシリーズ ／ 理科
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          ノーベル賞（理科）
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
          受賞者1人ずつ、「何がわからなかったか → どう考えたか →
          どう確かめられたか」の3段で読みます。日本出身の受賞者は全員をとり上げる予定です（いまは試作）。
        </p>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0">
          {list.map((l) => {
            const w = prizeWeight(l.year, l.share);
            return (
              <li key={l.id}>
                <Link
                  href={nobelHref(l.id)}
                  className="block rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] shadow-[3px_3px_0_#15172B]"
                >
                  <span className="block text-xs font-bold text-[#5A5D73]">
                    {l.year}年 {FIELD_LABEL[l.field]}
                  </span>
                  <b className="block text-[17px]">{l.name}</b>
                  <span className="block text-[13.5px]">{l.motivationJa}</span>
                  {w && (
                    <span className="mt-1 block text-[12.5px] text-[#5A5D73]">
                      賞金の重み {yenLabel(w.yen)}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="m-0 mt-4 text-[13px] text-[#5A5D73]">
          「賞金の重み」は、受賞の年の賞金を今に近い価値に直した遊びの指標です。本人の収入ではありません。くわしい式は各ページの下にあります。
        </p>
      </article>
    </LearnShell>
  );
}
