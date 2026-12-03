import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import { KENTEI_LEVELS, KENTEI_SOURCES, kenteiHref } from "@/lib/art/kentei";

// /learn/art/kentei: 美術検定をめざす人の学習コース（非公式）の入口。試作のあいだは検索にのせない。

export const metadata: Metadata = {
  title:
    "美術検定をめざす人の学習コース（非公式）｜アート鑑賞の技法｜アオハルラーン",
  description:
    "美術検定の4級・3級の出題範囲にそって、このサイトの作品ページ・通史・見方の型で学ぶ道すじと、自作の練習問題。美術検定協会の公式の教材ではありません。",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: "美術検定をめざす人へ" },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          アート鑑賞の技法 ／ 学習コース
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          美術検定をめざす人の学習コース
          <span className="ml-1 text-[16px] font-bold text-[#5A5D73]">
            （非公式）
          </span>
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
          美術検定の出題範囲にそって、このサイトの作品ページ・通史・見方の型を、どの順番で読めばよいかをまとめました。練習問題もついています。
        </p>
        <div className="mt-4 rounded-[12px] border border-[#E2CC97] bg-[#FFF7E0] px-4 py-3 text-[13.5px] leading-relaxed">
          <b>ご注意</b>
          ：このコースは、アオハルラーンが独自に作ったもので、美術検定協会の公式の教材ではありません。過去問や公式テキストは使っていません。練習問題は、このサイトの作品ページのデータから作っています。試験の申しこみ・日程・受験料は、美術検定の公式サイトで確かめてください。
        </div>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0">
          {KENTEI_LEVELS.map((l) => (
            <li key={l.id}>
              <Link
                href={kenteiHref(l.id)}
                className="block rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 text-[#15172B] shadow-[3px_3px_0_#15172B]"
              >
                <b className="block text-[17px]">{l.title}</b>
                <span className="block text-[13.5px]">{l.aim}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-4 text-[13px] text-[#5A5D73]">
          2級・1級（現代美術・東洋美術・美術館や美術行政・論述など）は、まだ準備していません。
        </p>
        <h2 className="m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[17px] font-black">
          出典
        </h2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          {KENTEI_SOURCES.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1533B8] underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </article>
    </LearnShell>
  );
}
