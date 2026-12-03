import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME, ART_WORKS, artWorkHref } from "@/lib/art";
import {
  ERA_LABEL,
  ERA_ORDER,
  GENRE_LABEL,
  GENRE_ORDER,
  eraOf,
  genreOf,
} from "@/lib/art/facets";

// /learn/art/kokuho: 国宝の入口（12/3 じゅんさんの決定「D」）。サイトの国宝100点を時代順・分野別に並べ、全件は文化庁のデータベースへ案内する。
// データは作品ファイルのものだけ（新しい事実は足さない）。国宝の全件数は、公的な出典で確かめた数がないので書かない。

const SITE = "https://app.bluespring.co.jp";
const URL = `${SITE}${ART_HOME}/kokuho`;
const TITLE = "国宝100選を時代順に｜アート鑑賞の技法｜アオハルラーン";
const DESC =
  "縄文から江戸まで、国宝100点を時代順・分野別に。1点ずつ見どころ・語りたくなる話・練習問題つき。全件は文化庁の国指定文化財等データベースへ。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

const DB = "https://kunishitei.bunka.go.jp/";

function dataOf(w: (typeof ART_WORKS)[number], keys: string[]) {
  for (const k of keys) {
    const v = w.data.find(([l]) => l === k)?.[1];
    if (v) return v;
  }
  return "";
}

export default function Page() {
  const works = ART_WORKS.filter((w) => w.group === "kokuho")
    .map((w) => ({ w, ...eraOf(w), genre: genreOf(w) }))
    .sort((a, b) => a.year - b.year);
  const eras = ERA_ORDER.filter((e) => works.some((x) => x.era === e));
  const genreCount = GENRE_ORDER.map((g) => ({
    g,
    n: works.filter((x) => x.genre === g).length,
  })).filter((x) => x.n > 0);
  return (
    <LearnShell
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: "国宝100選" },
      ]}
    >
      <p className="m-0 text-xs font-black tracking-wider text-[#8A6A1E]">
        アート鑑賞の技法 ／ 国宝
      </p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-snug">
        国宝100選を、時代順に
      </h1>
      <p className="m-0 mt-2 max-w-[42em] text-[15px] leading-[1.85]">
        このサイトで見どころを解説している国宝 {works.length}{" "}
        点を、つくられた時代の順に並べました。1点ずつ、見どころ・語りたくなる話・練習問題がついています。国宝はこのほかにもたくさんあります。すべての国宝は、文化庁の
        <a
          href={DB}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#1533B8] underline"
        >
          国指定文化財等データベース
        </a>
        で、分野や都道府県から調べられます。
      </p>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 text-[12.5px]">
        {genreCount.map(({ g, n }) => (
          <li
            key={g}
            className="rounded-full bg-[#FFF7E0] px-3 py-1 font-bold text-[#8A6A1E]"
          >
            {GENRE_LABEL[g]} {n}
          </li>
        ))}
      </ul>
      <nav className="mt-4 flex flex-wrap gap-2 text-[13px] font-bold">
        {eras.map((e) => (
          <a
            key={e}
            href={`#${e}`}
            className="rounded-full border border-[#E2CC97] bg-white px-3 py-1 text-[#8A6A1E]"
          >
            {ERA_LABEL[e]}
          </a>
        ))}
      </nav>

      {eras.map((e) => {
        const list = works.filter((x) => x.era === e);
        return (
          <section key={e} id={e} className="mt-9 scroll-mt-20">
            <h2 className="m-0 mb-3 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              {ERA_LABEL[e]}
              <span className="ml-2 text-[13px] font-bold text-[#5A5D73]">
                {list.length}点
              </span>
            </h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-4">
              {list.map(({ w, genre }) => (
                <li key={w.id} className="min-w-0">
                  <Link
                    href={artWorkHref(w.id)}
                    className="block h-full overflow-hidden rounded-[12px] border-[1.5px] border-[#15172B] bg-white text-[#15172B] shadow-[2px_2px_0_#15172B]"
                  >
                    {w.image ? (
                      <Image
                        src={w.image.src}
                        alt={w.image.alt}
                        width={320}
                        height={240}
                        sizes="(max-width: 640px) 50vw, 240px"
                        className="block aspect-[4/3] h-auto w-full object-cover"
                      />
                    ) : (
                      <span className="flex aspect-[4/3] items-center justify-center bg-[#F2F0E8] px-2 text-center text-[11.5px] text-[#5A5D73]">
                        画像なし
                      </span>
                    )}
                    <span className="block px-2.5 py-2">
                      <span className="text-[10.5px] font-black text-[#8A6A1E]">
                        {GENRE_LABEL[genre]}
                      </span>
                      <b className="block text-[13.5px] leading-snug">
                        {w.title}
                      </b>
                      <span className="block text-[11.5px] leading-snug text-[#5A5D73]">
                        {dataOf(w, ["時代", "制作"])}
                      </span>
                      <span className="block text-[11.5px] leading-snug text-[#5A5D73]">
                        {dataOf(w, ["所蔵", "所在", "所蔵・所在"])}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="mt-10 rounded-[14px] border border-[#E4E2D8] bg-[#F7F6F1] px-4 py-3 text-[13.5px] leading-relaxed">
        <b>ほかの国宝を調べるには</b>
        ：文化庁の
        <a
          href={DB}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#1533B8] underline"
        >
          国指定文化財等データベース
        </a>
        で、「国宝」にしぼって、分野（絵画・彫刻・工芸品・書跡・建造物など）や都道府県から探せます。見に行く前は、
        <Link
          href="/learn/art/practice/trip"
          className="font-bold text-[#1533B8] underline"
        >
          「国宝を見に行く旅の計画」
        </Link>
        も読んでみてください。時代の分け方は、作品ページの年代から機械的に分けた目安です。
      </section>
    </LearnShell>
  );
}
