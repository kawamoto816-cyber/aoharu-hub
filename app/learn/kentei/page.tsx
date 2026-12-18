import { SEASON_PUBLIC } from "@/lib/season/flags";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { hasSugakuKoTest } from "@/lib/kentei/test";
import { KENTEI_KINDS, KENTEI_NOTE, calcRange, kenteiLevels, type KenteiKind } from "@/lib/kentei";

// /learn/kentei: 検定の級の目安に合わせて、いまある教材を並べた入口。協会の公式の教材ではない。過去問は載せない。

const URL = "https://app.bluespring.co.jp/learn/kentei";
const TITLE = "検定の級に合わせた練習｜漢字・英語・数学を無料で｜アオハルラーン｜アオハルOS";
const DESC = "漢字検定・英語検定・数学検定（算数検定）の級の目安に合わせて、無料の教材を並べました。級の範囲は各協会の公式ページをもとにしています。登録なしで使えます。";

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: URL }, openGraph: { title: TITLE, description: DESC, url: URL } };

const KINDS: KenteiKind[] = ["kanji", "eigo", "sugaku"];

export default function KenteiTop() {
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "検定の級に合わせた練習" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">AOHARU LEARN　検定</p>
      <h1 className="m-0 mt-1 text-[26px] font-black sm:text-[32px]">検定の級に合わせた練習</h1>
      <p className="mb-0 mt-2 max-w-[720px] text-[15px] leading-relaxed text-[#3A3D55]">
        級の目安に合わせて、このサイトの教材を並べました。どの級から始めるかを選ぶと、その級の範囲の練習に進めます。多くの級には、解くたびに問題が変わる20問の練習テストもあります。すべて無料、登録なしで使えます。
      </p>
      {SEASON_PUBLIC && (
        <Link href="/learn/eiken-writing" className="mt-4 flex min-h-[52px] max-w-[720px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2 text-[#15172B] no-underline">
          <span>
            <b className="block text-[15px]">英検ライティングの語数カウントと自己採点</b>
            <span className="text-[12.5px] font-bold">3級の英作文・2級の英文要約</span>
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
      {KINDS.map((k) => (
        <section key={k} className="mt-8">
          <h2 className="m-0 text-[20px] font-black">{KENTEI_KINDS[k].title}</h2>
          <p className="m-0 mt-1 max-w-[720px] text-[14px] leading-relaxed text-[#3A3D55]">{KENTEI_KINDS[k].lead}</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {kenteiLevels(k).map((l) => (
              <li key={l.kyu} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white shadow-[0_3px_0_#15172B]">
                <Link href={`/learn/kentei/${k}/${l.kyu}`} className="block p-3 pb-1 text-[#15172B] no-underline">
                  <span className="block text-[17px] font-black">{l.name}の範囲</span>
                  <span className="mt-0.5 block text-[13px] text-[#3A3D55]">{l.meyasu}</span>
                </Link>
                {((k !== "sugaku" && !l.noTest) || calcRange(l) || hasSugakuKoTest(l)) && (
                  <a href={`/learn/kentei/${k}/${l.kyu}/test`} className="block px-3 pb-2.5 pt-1 text-[13.5px] font-black text-[#1533B8]">
                    練習テスト（20問）→
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="m-0 mt-3 max-w-[720px] text-[12px] leading-relaxed text-[#6B6E85]">{KENTEI_NOTE(k)}</p>
        </section>
      ))}
    </LearnShell>
  );
}
