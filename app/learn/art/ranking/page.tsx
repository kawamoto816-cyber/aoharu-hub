import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import {
  ART_HOME,
  ART_RANKING,
  ART_WORKS,
  artWorkHref,
  priceRanking,
} from "@/lib/art";
import { FX, yenLabel } from "@/lib/art/price";

// /learn/art/ranking: アオハル推定価格ランキングの一覧（2026-12-02 じゅんさん「推定価格ランキング一覧でも見れるように」）。
// 順位は作品ページと同じ priceRanking()。計算式は各作品ページに公開している。

const URL = `https://app.bluespring.co.jp${ART_RANKING}`;
const TITLE =
  "アオハル推定価格ランキング｜もし名作が売られたら？｜アート鑑賞の技法";
const DESC =
  "国宝や世界の名作が、もし売られたらいくら？ 過去の落札記録をもとに、公開した計算式で出した「遊びの推定価格」を高い順に。式と出典は各作品ページに。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default function ArtRanking() {
  const list = priceRanking();
  return (
    <LearnShell
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: "推定価格ランキング" },
      ]}
    >
      <p className="m-0 text-xs font-black tracking-wider text-[#B8892E]">
        もし売られたら？
      </p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-snug">
        アオハル推定価格ランキング
      </h1>
      <p className="m-0 mt-2 max-w-[42em] text-[15px] leading-[1.85] text-[#15172B]">
        過去の落札記録を基準に、物価・知名度・美術史の重み（5つの物差し）・状態で計算した推定価格を、高い順に並べました。計算の式と出典は、それぞれの作品ページに書いています。
      </p>
      <p className="m-0 mt-2 max-w-[42em] rounded-[10px] border border-[#B8892E] bg-[#FFF7E0] px-3 py-2 text-[13px] leading-relaxed">
        これは公開した計算式による「遊びの推定」です。実際に売買されるものではなく、美術館や寺社の所蔵品の多くは売られることがありません。
      </p>
      <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
        計算ずみ {list.length} 点（全{ART_WORKS.length}点中）。{FX.label}
      </p>

      <ol className="m-0 mt-5 grid list-none gap-2 p-0">
        {list.map(({ work: w, yen, low, high }, i) => (
          <li key={w.id} className="min-w-0">
            <Link
              href={artWorkHref(w.id)}
              className="flex items-center gap-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-2.5 text-[#15172B] no-underline shadow-[2px_2px_0_#15172B]"
            >
              <span
                className={`w-9 flex-none text-center text-[20px] font-black tabular-nums ${i < 3 ? "text-[#B8892E]" : "text-[#15172B]"}`}
              >
                {i + 1}
              </span>
              <span className="relative block h-[60px] w-[60px] flex-none overflow-hidden rounded-[8px] bg-[#F7F6F1]">
                {w.image ? (
                  <Image
                    src={w.image.src}
                    alt=""
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                ) : null}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block text-[15px] leading-snug">
                  {w.title}
                  {w.kokuho ? (
                    <span className="ml-1.5 rounded bg-[#B8892E] px-1.5 text-[10.5px] text-white">
                      国宝
                    </span>
                  ) : null}
                </b>
                <span className="block text-[12px] text-[#5A5D73]">
                  {w.artist}
                </span>
              </span>
              <span className="flex-none text-right">
                <b className="block text-[17px] font-black tabular-nums sm:text-[20px]">
                  {yenLabel(yen)}
                </b>
                <span className="hidden text-[11px] text-[#5A5D73] sm:block">
                  幅 {yenLabel(low)}〜{yenLabel(high)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-[13.5px]">
        <Link href={ART_HOME} className="font-bold text-[#1533B8] underline">
          作品の一覧にもどる
        </Link>
      </p>
    </LearnShell>
  );
}
