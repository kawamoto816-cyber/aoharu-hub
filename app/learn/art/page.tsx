import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import {
  ART_GROUP_ORDER,
  ART_HOME,
  ART_RANKING,
  ART_WORKS,
  artWorkHref,
} from "@/lib/art";
import { GROUP_LABEL } from "@/lib/art/types";

// /learn/art: アート鑑賞の技法（大人向け・まず無料。2026-11-29 じゅんさんの決定）。
// いまは作品ページ（試作10点を本番の型で作り直したもの）。見方の型14・通史20・実践4は、作品ページのあとで足す。

const URL = `https://app.bluespring.co.jp${ART_HOME}`;
const TITLE = "アート鑑賞の技法｜名作の見どころを、出典つきで｜アオハルラーン";
const DESC =
  "国宝と世界の名作を、見どころ3つ・語りたくなる話・比べて見る作品・練習問題で。年代や所蔵は所蔵先の公式情報で確かめ、出典をつけています。登録なし・無料。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default function ArtHome() {
  return (
    <LearnShell
      crumbs={[
        { href: "/learn", label: "まなぶ" },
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
        名作の前で「何を見ればいいのか」が分かるように、1点ずつ、見どころ・語りたくなる話・比べて見る作品・練習問題をまとめました。年代や所蔵などの事実は、所蔵先や公的なデータベースで確かめ、出典をつけています。
      </p>
      <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
        いまは {ART_WORKS.length}{" "}
        点。国宝・西洋・アジアと世界の名作を、順に増やしていきます。
      </p>
      <Link
        href={ART_RANKING}
        className="mt-4 flex items-center justify-between gap-3 rounded-[14px] border-2 border-[#B8892E] bg-[#FFF7E0] px-4 py-3 text-[#15172B] no-underline"
      >
        <span className="min-w-0">
          <b className="block text-[16px] font-black">
            アオハル推定価格ランキング
          </b>
          <span className="block text-[12.5px] text-[#5A5D73]">
            もし名作が売られたら、いくら？
            公開した計算式で出した推定価格を高い順に
          </span>
        </span>
        <span className="flex-none text-[20px] font-black text-[#B8892E]">
          →
        </span>
      </Link>

      {ART_GROUP_ORDER.map((g) => {
        const works = ART_WORKS.filter((w) => w.group === g);
        if (!works.length) return null;
        return (
          <section key={g} className="mt-8">
            <h2 className="m-0 mb-3 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              {GROUP_LABEL[g]}
            </h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {works.map((w) => (
                <li key={w.id} className="min-w-0">
                  <Link
                    href={artWorkHref(w.id)}
                    className="flex h-full gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]"
                  >
                    <span className="relative block h-[84px] w-[84px] flex-none overflow-hidden rounded-[8px] bg-[#F7F6F1]">
                      {w.image ? (
                        <Image
                          src={w.image.src}
                          alt=""
                          fill
                          sizes="84px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-[11px] text-[#8A8C9C]">
                          画像準備中
                        </span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <b className="block text-[15.5px] leading-snug">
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
                      <span className="mt-1 block text-[12.5px] leading-snug">
                        {w.hitokoto}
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
        <b>これから足すもの</b>
        ：見方の型（見る順番・構図・図像学・屏風や絵巻の見方など14）、時代の流れで見る通史、美術館の歩き方。中学生向けには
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
