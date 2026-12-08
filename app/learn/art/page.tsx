import type { Metadata } from "next";
import Link from "next/link";
import {
  ArtExplorer,
  type ExplorerItem,
  type Facet,
} from "@/components/art/ArtExplorer";
import { LearnShell } from "@/components/learn/LearnShell";
import {
  ART_GROUP_ORDER,
  ART_HOME,
  ART_RANKING,
  ART_WORKS,
  artWorkHref,
  priceRanking,
} from "@/lib/art";
import {
  ERA_LABEL,
  ERA_ORDER,
  GENRE_LABEL,
  GENRE_ORDER,
  REGION_LABEL,
  REGION_ORDER,
  artistKey,
  eraOf,
  genreOf,
  regionOf,
} from "@/lib/art/facets";
import {
  ART_HISTORY,
  ART_HISTORY_HOME,
  artHistoryHref,
} from "@/lib/art/history";
import { ART_KATA_LESSONS, artKataHref } from "@/lib/art/kata-lessons";
import { ART_PRACTICE, artPracticeHref } from "@/lib/art/practice";
import { yenLabel } from "@/lib/art/price";
import { GROUP_LABEL, KATA_LABEL, type ViewKata } from "@/lib/art/types";

// /learn/art: アート鑑賞の技法（大人向け・まず無料。2026-11-29 じゅんさんの決定）。
// 2026-12-02 じゅんさん「トップが作品の羅列になったので、推定価格ランキングのように切り口で整え、AI時代の使いやすい図鑑に」→
// 検索・おすすめの切り口・今日の1点・切り口（時代／かたち／見方の型／見られる場所／作家）で絞る図鑑に作り直した。

const URL = `https://app.bluespring.co.jp${ART_HOME}`;
const TITLE = "アート鑑賞の技法｜名作の見どころを、出典つきで｜アオハルラーン";
const DESC =
  "国宝と世界の名作を、時代・かたち・見方・見られる場所から探せる図鑑。見どころ3つ・語りたくなる話・比べて見る作品・練習問題つき。年代や所蔵は所蔵先の公式情報で確かめ、出典をつけています。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: URL,
    languages: {
      ja: ART_HOME,
      en: "/en/learn/art",
      "x-default": "/en/learn/art",
    },
  },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

function count<K extends string>(
  keys: K[],
  labels: Record<K, string>,
  values: string[],
): Facet[] {
  return keys
    .map((k) => ({
      key: k,
      label: labels[k],
      count: values.filter((v) => v === k).length,
    }))
    .filter((x) => x.count > 0);
}

export default function ArtHome() {
  const rank = new Map(
    priceRanking().map((r, i) => [r.work.id, { yen: r.yen, rank: i + 1 }]),
  );

  const items: ExplorerItem[] = ART_WORKS.map((w, i) => {
    const e = eraOf(w);
    const g = genreOf(w);
    const r = regionOf(w);
    const p = rank.get(w.id);
    return {
      id: w.id,
      href: artWorkHref(w.id),
      title: w.title,
      reading: w.reading,
      artist: w.artist,
      artistKey: artistKey(w),
      kokuho: !!w.kokuho,
      group: w.group,
      groupLabel: GROUP_LABEL[w.group],
      hitokoto: w.hitokoto,
      img: w.image ? { src: w.image.src, alt: w.image.alt } : undefined,
      era: e.era,
      eraLabel: ERA_LABEL[e.era],
      year: e.year,
      genre: g,
      genreLabel: GENRE_LABEL[g],
      region: r,
      regionLabel: REGION_LABEL[r],
      kata: w.kata.map((k) => ({ key: k, label: KATA_LABEL[k] })),
      yen: p?.yen,
      yenLabel: p ? yenLabel(p.yen) : undefined,
      rank: p?.rank,
      order: i,
    };
  });

  const kataKeys = Object.keys(KATA_LABEL) as ViewKata[];
  const artists = new Map<string, number>();
  for (const it of items)
    if (it.artistKey)
      artists.set(it.artistKey, (artists.get(it.artistKey) ?? 0) + 1);

  const facets = {
    group: count(
      ART_GROUP_ORDER,
      GROUP_LABEL,
      items.map((x) => x.group),
    ),
    era: count(
      ERA_ORDER,
      ERA_LABEL,
      items.map((x) => x.era),
    ),
    genre: count(
      GENRE_ORDER,
      GENRE_LABEL,
      items.map((x) => x.genre),
    ),
    region: count(
      REGION_ORDER,
      REGION_LABEL,
      items.map((x) => x.region),
    ),
    kata: kataKeys
      .map((k) => ({
        key: k,
        label: KATA_LABEL[k],
        count: items.filter((x) => x.kata.some((y) => y.key === k)).length,
      }))
      .filter((x) => x.count > 0)
      .sort((a, b) => b.count - a.count),
    artist: [...artists.entries()]
      .filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => ({ key: k, label: k, count: n })),
  };

  const nKokuho = items.filter((x) => x.group === "kokuho").length;

  return (
    <LearnShell
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: "/learn/numaru", label: "沼るシリーズ" },
        { label: "アート鑑賞の技法" },
      ]}
    >
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        大人のための美術の見方
      </p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-snug">
        アート鑑賞の技法
      </h1>
      <p className="m-0 mt-2 max-w-[42em] text-[15px] leading-[1.85] text-[#15172B]">
        名作の前で「何を見ればいいのか」が分かる図鑑です。時代・かたち・見方・見られる場所から探せて、1点ずつ見どころ・語りたくなる話・比べて見る作品・練習問題がついています。年代や所蔵などの事実は、所蔵先や公的なデータベースで確かめ、出典をつけています。
      </p>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 text-[12.5px]">
        <li className="rounded-full bg-[#15172B] px-3 py-1 font-bold text-white">
          いま {items.length} 点
        </li>
        <li className="rounded-full bg-[#FFF7E0] px-3 py-1 font-bold text-[#8A6A1E]">
          国宝 {nKokuho} 点
        </li>
        <li className="rounded-full bg-[#EEF1FF] px-3 py-1 font-bold text-[#1533B8]">
          見方の型 {facets.kata.length} 種
        </li>
        <li className="rounded-full bg-[#F2F0E8] px-3 py-1 font-bold text-[#5A5D73]">
          登録なし・無料
        </li>
      </ul>

      <ArtExplorer items={items} facets={facets} rankingHref={ART_RANKING} />

      <section className="mt-10">
        <h2 className="m-0 mb-1 text-[19px] font-black">第1部 見方の型</h2>
        <p className="m-0 mb-3 text-[13.5px] text-[#5A5D73]">
          作品の前で使える「見方の型」を、このサイトの作品を例に1つずつ解説します（全14の型）。
        </p>
        <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          {ART_KATA_LESSONS.map((l) => (
            <li key={l.id}>
              <Link
                href={artKataHref(l.id)}
                className="block rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 shadow-[2px_2px_0_#15172B]"
              >
                <span className="text-[11.5px] font-black text-[#1533B8]">
                  型 {l.no}
                </span>
                <b className="block text-[15.5px]">{l.title}</b>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="m-0 mb-1 text-[19px] font-black">第3部 流れで見る</h2>
        <p className="m-0 mb-3 text-[13.5px] text-[#5A5D73]">
          作品を時代の流れの中に置き直します（全{ART_HISTORY.length}の時代）。
          <Link
            href={ART_HISTORY_HOME}
            className="font-bold text-[#1533B8] underline"
          >
            一覧へ
          </Link>
        </p>
        <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13.5px]">
          {ART_HISTORY.map((e) => (
            <li key={e.id}>
              <Link
                href={artHistoryHref(e.id)}
                className="inline-block rounded-full border border-[#E2CC97] bg-[#FFF7E0] px-3 py-1 font-bold text-[#8A6A1E]"
              >
                {e.title}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="m-0 mb-1 text-[19px] font-black">第4部 実践</h2>
        <p className="m-0 mb-3 text-[13.5px] text-[#5A5D73]">
          見方の型と通史を、美術館や旅で使うための4つの手引きです。
        </p>
        <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          {ART_PRACTICE.map((p) => (
            <li key={p.id}>
              <Link
                href={artPracticeHref(p.id)}
                className="block rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 shadow-[2px_2px_0_#15172B]"
              >
                <span className="text-[11.5px] font-black text-[#2E7D5B]">
                  実践 {p.no}
                </span>
                <b className="block text-[15.5px]">{p.title}</b>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 rounded-[14px] border border-[#E4E2D8] bg-[#F7F6F1] px-4 py-3 text-[13.5px] leading-relaxed">
        <b>国宝から入る</b>：
        <Link
          href={`${ART_HOME}/kokuho`}
          className="font-bold text-[#1533B8] underline"
        >
          国宝100選を時代順に
        </Link>
        （全件は文化庁のデータベースへ案内しています）。
        <b>検定をめざす人へ</b>：
        <Link
          href="/learn/art/kentei"
          className="font-bold text-[#1533B8] underline"
        >
          美術検定をめざす人の学習コース（非公式・試作）
        </Link>
        。中学生向けには
        <Link
          href="/learn/school"
          className="font-bold text-[#1533B8] underline"
        >
          学校の教科の地図
        </Link>
        の「中学 美術」から、図解の授業が読めます。
      </section>
    </LearnShell>
  );
}
