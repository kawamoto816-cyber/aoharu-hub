import type { Metadata } from "next";
import Link from "next/link";
import { KyotoStampBook } from "@/components/kyoto/KyotoStampBook";
import { LearnShell } from "@/components/learn/LearnShell";
import { KYOTO_HOME, KYOTO_SPOTS, kyotoSpotHref } from "@/lib/kyoto";
import { KYOTO_GEO } from "@/lib/kyoto/geo";
import { KYOTO_STAMP_HOME } from "@/lib/kyoto/stamp";
import { KeepNote } from "@/components/plus/KeepNote";

// /learn/kyoto/stamp: アオハルスタンプラリーのスタンプ帳（自分だけのページ。12/4 じゅんさんの決定、無料）。
// 2026-12-13 から公開版（検索にのせる）。

export const metadata: Metadata = {
  title: "アオハルスタンプラリー｜京都観光の技法｜アオハルラーン",
  description:
    "京都の寺社で「現場ミッション」に答えると、スタンプがもらえます。御朱印めぐりのように、自分だけのスタンプ帳をうめていこう。無料。",
};

export default function Page() {
  const spots = KYOTO_SPOTS.filter((s) => s.missions?.length).map((s) => ({
    id: s.id,
    name: s.name,
    href: `${kyotoSpotHref(s.id)}#mission`,
    missions: s.missions!.length,
    // 「ここへ行く」（方角と距離の案内）。位置が確かめられた寺社だけ
    geo: KYOTO_GEO[s.id],
    access: s.data.find(([k]) => k === "場所")?.[1],
  }));
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: KYOTO_HOME, label: "京都観光の技法" },
        { label: "スタンプラリー" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#C8321E]">
          京都観光の技法 ／ 無料
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          アオハルスタンプラリー
        </h1>
        <p className="m-0 mt-3 max-w-[36em] border-l-4 border-[#C8321E] py-0.5 pl-3.5 text-[16.5px] font-bold leading-relaxed">
          寺社の「現場ミッション」は、現地で見つけて・数えて・読んで答えるクイズです。1つ正解すると、その寺社のスタンプがもらえます。
        </p>
        <div className="mt-5">
          <KyotoStampBook spots={spots} here={KYOTO_STAMP_HOME} />
        </div>
        <h2 className="m-0 mb-2 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[18px] font-black">
          きまり
        </h2>
        <ul className="m-0 grid gap-1 pl-5 text-[14px]">
          <li><KeepNote what="スタンプ" before="スタンプは無料です。登録しなくても、この端末の中に残ります" lead="スタンプは無料です。" base="登録しなくても、この端末の中に残ります" k="aoharu.kyoto.stamp.v1" after="登録すると、アカウントに残ります。" /></li>
          <li>
            「ここへ行く」は、いまいる場所からの方角と距離を出します。位置は画面の中で使うだけで、サイトには送られません。道順は出ないので、歩ける道をえらんで進んでください。
          </li>
          <li>
            ミッションで撮った写真は、画面に表示するだけです。サイトには送られず、保存もされません。
          </li>
          <li>
            立入禁止の場所には入らず、撮影禁止の場所では撮らないでください。
          </li>
          <li>
            スタンプは遊びのしるしです。寺社の御朱印とは別のもので、寺社が出しているものではありません。
          </li>
        </ul>
        <p className="m-0 mt-5 text-[13px]">
          <Link
            href={KYOTO_HOME}
            className="font-bold text-[#1533B8] underline"
          >
            ← 京都観光の技法のトップへ
          </Link>
        </p>
      </article>
    </LearnShell>
  );
}
