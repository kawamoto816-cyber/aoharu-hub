import type { Metadata } from "next";
import { NobelList, type NobelListItem } from "@/components/nobel/NobelList";
import { LearnShell } from "@/components/learn/LearnShell";
import { NOBEL, nobelHref } from "@/lib/nobel";
import { prizeWeight, yenLabel } from "@/lib/nobel/money";

// /learn/nobel: 沼るシリーズ「ノーベル賞（理科）」の入口。試作のあいだは検索にのせない。

export const metadata: Metadata = {
  title: "ノーベル賞（理科）｜沼るシリーズ｜アオハルラーン",
  description:
    "物理学・化学・生理学医学のノーベル賞を、受賞者1人ずつ「何がわからなかったか → どう考えたか → どう確かめられたか」で読む。",
  robots: { index: false, follow: false },
};

export default function Page() {
  const all: (NobelListItem & { world: boolean })[] = [...NOBEL]
    .sort((a, b) => a.year - b.year)
    .map((l) => {
      const w = prizeWeight(l.year, l.share);
      return {
        id: l.id,
        href: nobelHref(l.id),
        name: l.name,
        year: l.year,
        field: l.field,
        motivationJa: l.motivationJa,
        weight: w ? yenLabel(w.yen) : null,
        world: l.group === "world",
      };
    });
  const items = all.filter((l) => !l.world);
  const world = all.filter((l) => l.world);
  const h2 = "m-0 mt-9 border-b-2 border-[#15172B] pb-1 text-[19px] font-black";
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: "/learn/numaru", label: "沼るシリーズ" },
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
          どう確かめられたか」の3段で読みます。1949年の湯川秀樹から2026年まで、日本出身の受賞者
          {items.length}
          人をとり上げています。下の「世界の受賞者」には、1901年のレントゲンから、いま
          {world.length}
          ページあります。共同受賞の人たちは1ページにまとめています（いまは試作で、少しずつ足していきます）。
        </p>
        <h2 className={h2}>日本出身の受賞者</h2>
        <NobelList items={items} />
        {world.length > 0 && (
          <>
            <h2 className={h2}>世界の受賞者</h2>
            <NobelList items={world} />
          </>
        )}
        <p className="m-0 mt-4 text-[13px] text-[#5A5D73]">
          「賞金の重み」は、受賞の年の賞金を今に近い価値に直した遊びの指標です。本人の収入ではありません。くわしい式は各ページの下にあります。
        </p>
      </article>
    </LearnShell>
  );
}
