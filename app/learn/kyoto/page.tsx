import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import {
  KYOTO_HOME,
  KYOTO_SPOTS,
  kyotoKataHref,
  kyotoSpotHref,
} from "@/lib/kyoto";
import { KATA_LESSONS } from "@/lib/kyoto/kata";
import {
  ANABA,
  ASSETS_SOURCE,
  POPULARITY,
  POPULARITY_PERIOD,
  anabaScore,
  assetPoints,
} from "@/lib/kyoto/popularity";
import { KYOTO_STAMP_HOME } from "@/lib/kyoto/stamp";
import { KYOTO_SHINISE, kyotoShiniseHref } from "@/lib/kyoto/shinise";
import { KYOTO_KATA } from "@/lib/kyoto/types";

// /learn/kyoto: 京都観光の技法（キーコンセプト「教養としての京都」。2026-12-02 じゅんさんの決定）。
// いまは試作（トップ・建物の型・清水寺・下鴨神社）。じゅんさんの OK まで検索にのせない（noindex）。2026-12-04 から /learn のトップと沼るシリーズの入口からリンクする。

export const metadata: Metadata = {
  title: "京都観光の技法｜教養としての京都｜アオハルラーン",
  description:
    "どこへ行くかではなく、どう見るか。6つの見方の型で、京都の寺社を自分で読みとく。事実は寺社の公式資料で確かめ、出典をつけています。",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <LearnShell
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: "/learn/numaru", label: "沼るシリーズ" },
        { label: "京都観光の技法" },
      ]}
    >
      <div className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 inline-block rounded bg-[#B8892E] px-2 py-0.5 text-[11.5px] font-black text-white">
          試作（公開前）
        </p>
        <h1 className="m-0 mt-2 text-[28px] font-black leading-snug sm:text-[34px]">
          京都観光の技法
        </h1>
        <p className="m-0 text-[15px] font-bold text-[#5A5D73]">
          教養としての京都
        </p>
        <p className="m-0 mt-4 max-w-[38em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[18px] font-bold leading-relaxed">
          どこへ行くかではなく、どう見るか。6つの見方の型をおぼえると、はじめての寺や神社でも、自分で読みとけるようになります。
        </p>
        <p className="m-0 mt-4">
          <Link
            href={KYOTO_STAMP_HOME}
            className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#C8321E] bg-white px-4 text-[14.5px] font-black text-[#C8321E] no-underline"
          >
            アオハルスタンプラリー（無料）→
          </Link>
        </p>

        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          型から入る（6つの見方の型）
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {KYOTO_KATA.map((k) => {
            const ready = KATA_LESSONS.some((l) => l.key === k.key);
            const body = (
              <>
                <b className="block text-[16px]">
                  {k.no} {k.label}
                </b>
                <span className="block text-[13px] text-[#5A5D73]">
                  見るもの：{k.see}
                </span>
                <span className="block text-[13.5px]">{k.get}</span>
                {ready ? null : (
                  <span className="mt-1 inline-block text-[11.5px] font-bold text-[#5A5D73]">
                    準備中
                  </span>
                )}
              </>
            );
            return (
              <li key={k.key}>
                {ready ? (
                  <Link
                    href={kyotoKataHref(k.key)}
                    className="block h-full rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] shadow-[3px_3px_0_#15172B]"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="h-full rounded-[14px] border border-dashed border-[#C9C6B8] bg-[#F7F6F1] px-4 py-3">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          寺社から入る
        </h2>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {KYOTO_SPOTS.map((s) => (
            <li key={s.id}>
              <Link
                href={kyotoSpotHref(s.id)}
                className="block h-full overflow-hidden rounded-[14px] border-[1.5px] border-[#15172B] bg-white text-[#15172B] shadow-[3px_3px_0_#15172B]"
              >
                {s.image ? (
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    width={s.image.width}
                    height={s.image.height}
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="block aspect-[16/9] h-auto w-full object-cover"
                  />
                ) : null}
                <span className="block px-4 py-3">
                  <b className="block text-[17px]">{s.name}</b>
                  <span className="block text-[13.5px]">{s.hitokoto}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          老舗から入る
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {KYOTO_SHINISE.map((s) => (
            <li key={s.id}>
              <Link
                href={kyotoShiniseHref(s.id)}
                className="block h-full rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] shadow-[3px_3px_0_#15172B]"
              >
                <span className="text-[11.5px] font-black text-[#B8892E]">
                  {s.trade}
                </span>
                <b className="block text-[17px]">{s.name}</b>
                <span className="block text-[13.5px]">{s.hitokoto}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/learn/kyoto/hisoka"
          className="mt-4 block rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-4 py-3 text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]"
        >
          <span className="text-[11.5px] font-black text-[#B8892E]">
            番外編
          </span>
          <b className="block text-[17px]">
            「京都人の密かな愉しみ」聖地巡礼版
          </b>
          <span className="block text-[13.5px]">
            ドラマに出てくるといわれる場所を、根拠の強さとあわせて一覧に。
          </span>
        </Link>

        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          ランキングから入る（人気ランキング・世界遺産17か所）
        </h2>
        <ol className="m-0 grid list-none gap-1.5 p-0">
          {POPULARITY.map((r, i) => (
            <li
              key={r.article}
              className="grid grid-cols-[2.2em_minmax(0,1fr)_auto] items-center gap-x-2 rounded-[10px] border border-[#E4E2D8] bg-white px-3 py-1.5 text-[14px]"
            >
              <span className="font-black tabular-nums text-[#B8892E]">
                {i + 1}
              </span>
              <span className="min-w-0 font-bold">
                {r.spotId ? (
                  <Link
                    href={kyotoSpotHref(r.spotId)}
                    className="text-[#1533B8] underline"
                  >
                    {r.name}
                  </Link>
                ) : (
                  r.name
                )}
              </span>
              <span className="tabular-nums text-[#5A5D73]">
                {r.views.toLocaleString("ja-JP")}回
              </span>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
          日本語版 Wikipedia の記事が読まれた回数（{POPULARITY_PERIOD}
          ）でくらべた、人気の目安です。「金閣寺」「銀閣寺」のような別名で開かれた分も足しています。来場者数ではありません。寺社の値打ちや信仰の優劣を表すものでもありません。
        </p>
        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          穴場ランキング（文化財のわりに、あまり調べられていない順）
        </h2>
        <ol className="m-0 grid list-none gap-1.5 p-0">
          {ANABA.map((r, i) => (
            <li
              key={r.article}
              className="grid grid-cols-[2.2em_minmax(0,1fr)_auto] items-center gap-x-2 rounded-[10px] border border-[#E4E2D8] bg-white px-3 py-1.5 text-[14px]"
            >
              <span className="font-black tabular-nums text-[#2E7D5B]">
                {i + 1}
              </span>
              <span className="min-w-0">
                <b>
                  {r.spotId ? (
                    <Link
                      href={kyotoSpotHref(r.spotId)}
                      className="text-[#1533B8] underline"
                    >
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </b>
                <span className="block text-[11.5px] text-[#5A5D73]">
                  国宝{r.assets.kokuho}・重文{r.assets.jubun}
                  {r.assets.tokumei ? `・特別名勝${r.assets.tokumei}` : ""}
                  {r.assets.meisho ? `・名勝${r.assets.meisho}` : ""}
                  （文化財の点 {assetPoints(r)}）
                </span>
              </span>
              <span className="tabular-nums text-[#5A5D73]">
                {anabaScore(r).toFixed(1)}
              </span>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 text-[12px] text-[#5A5D73]">
          右の数字は「閲覧1万回あたりの文化財の点」です。文化財の点＝国宝の建物×3＋重要文化財の建物×0.5＋特別名勝の庭×3＋名勝の庭×0.5（アオハルラーンが決めた目安の式）。数は、世界遺産に登録されたときに資産にふくまれていた建物（棟）と庭の数で、仏像や絵などはふくみません。寺社の値打ちや信仰の優劣を表すものではありません。出典：
          <a
            href={ASSETS_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {ASSETS_SOURCE.label}
          </a>
        </p>
        <p className="m-0 mt-6 text-[12.5px] text-[#5A5D73]">
          「時代から入る」「地図から入る」は準備中です。
          <Link href={KYOTO_HOME} className="sr-only">
            京都観光の技法
          </Link>
        </p>
      </div>
    </LearnShell>
  );
}
