import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KenteiQuiz } from "@/components/art/KenteiQuiz";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import {
  KENTEI_HOME,
  KENTEI_LEVELS,
  KENTEI_SOURCES,
  getKenteiLevel,
  kenteiQuiz,
  type Coverage,
} from "@/lib/art/kentei";

// /learn/art/kentei/<級>: 美術検定をめざす人の学習コース（非公式）。試作のあいだは検索にのせない。

export function generateStaticParams() {
  return KENTEI_LEVELS.map((l) => ({ id: l.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const l = getKenteiLevel(id);
  if (!l) return {};
  return {
    title: `${l.title}｜美術検定をめざす人の学習コース（非公式）｜アオハルラーン`,
    description: l.aim,
    robots: { index: false, follow: false },
  };
}

const MARK: Record<Coverage, { t: string; c: string }> = {
  ok: { t: "学べる", c: "bg-[#EAF5EE] text-[#2E7D5B]" },
  part: { t: "一部", c: "bg-[#FFF7E0] text-[#8A6A1E]" },
  todo: { t: "準備中", c: "bg-[#F2F0E8] text-[#5A5D73]" },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
      {children}
    </h2>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = getKenteiLevel(id);
  if (!l) notFound();
  const quiz = kenteiQuiz(l.id);
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { href: KENTEI_HOME, label: "美術検定をめざす人へ" },
        { label: l.title },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          美術検定をめざす人の学習コース（非公式）
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {l.title}
        </h1>
        <p className="m-0 mt-3 text-[14px] text-[#5A5D73]">
          美術検定協会が示すねらい：{l.aim}
        </p>

        <H2>試験の範囲と形式（協会の発表より）</H2>
        <dl className="m-0 grid grid-cols-[6.5em_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[14px]">
          {l.official.map((o) => (
            <div key={o.label} className="contents">
              <dt className="font-bold text-[#5A5D73]">{o.label}</dt>
              <dd className="m-0">{o.value}</dd>
            </div>
          ))}
        </dl>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          2026年7月の協会の発表にもとづいています。最新の内容は
          <a
            href={KENTEI_SOURCES[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            美術検定の公式サイト
          </a>
          で確かめてください。
        </p>

        <H2>このサイトで学べる範囲</H2>
        <ul className="m-0 grid list-none gap-2 p-0">
          {l.coverage.map((c) => (
            <li
              key={c.label}
              className="grid grid-cols-[4.5em_minmax(0,1fr)] items-start gap-2 rounded-[10px] border border-[#E4E2D8] bg-white px-3 py-2 text-[14px]"
            >
              <span
                className={`rounded px-1.5 py-0.5 text-center text-[11.5px] font-black ${MARK[c.status].c}`}
              >
                {MARK[c.status].t}
              </span>
              <span className="min-w-0">
                <b>{c.label}</b>　{c.note}
                {c.href ? (
                  <Link
                    href={c.href}
                    className="ml-1 font-bold text-[#1533B8] underline"
                  >
                    開く
                  </Link>
                ) : null}
              </span>
            </li>
          ))}
        </ul>

        <H2>学習の道すじ</H2>
        <ol className="m-0 grid list-none gap-3 p-0">
          {l.steps.map((s) => (
            <li
              key={s.title}
              className="rounded-[14px] border border-[#C9CFEA] bg-[#EEF1FF] px-4 py-3"
            >
              <b className="block text-[15.5px]">{s.title}</b>
              <p className="m-0 mt-1">{s.body}</p>
              {s.links.length ? (
                <p className="m-0 mt-1 flex flex-wrap gap-x-3 text-[14px]">
                  {s.links.map((x) => (
                    <Link
                      key={x.href + x.label}
                      href={x.href}
                      className="font-bold text-[#1533B8] underline"
                    >
                      {x.label} →
                    </Link>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ol>

        <H2>練習問題（{quiz.length}問）</H2>
        <p className="m-0 mb-3 text-[13px] text-[#5A5D73]">
          このサイトの作品ページ・通史・基礎知識のページの内容から作った、自作の問題です。本番の問題とは関係ありません。
        </p>
        <KenteiQuiz questions={quiz} />

        <div className="mt-8 rounded-[12px] border border-[#E2CC97] bg-[#FFF7E0] px-4 py-3 text-[13px] leading-relaxed">
          このコースは、アオハルラーンが独自に作ったもので、美術検定協会の公式の教材ではありません。過去問や公式テキストは使っていません。
        </div>
      </article>
    </LearnShell>
  );
}
