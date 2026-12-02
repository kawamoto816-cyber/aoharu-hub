import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME } from "@/lib/art";
import {
  ART_PRACTICE,
  artPracticeHref,
  getArtPractice,
} from "@/lib/art/practice";

// /learn/art/practice/<id>: アート鑑賞の技法 第4部「実践」。中身は lib/art/practice.ts。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return ART_PRACTICE.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = getArtPractice(id);
  if (!p) return {};
  const url = `${SITE}${artPracticeHref(id)}`;
  const title = `${p.title}｜実践｜アート鑑賞の技法｜アオハルラーン`;
  return {
    title,
    description: p.lead,
    alternates: { canonical: url },
    openGraph: { title, description: p.lead, url },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = getArtPractice(id);
  if (!p) notFound();
  const i = ART_PRACTICE.findIndex((x) => x.id === p.id);
  const prev = ART_PRACTICE[i - 1];
  const next = ART_PRACTICE[i + 1];
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: `実践：${p.title}` },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#2E7D5B]">
          アート鑑賞の技法 ／ 第4部 実践 {p.no}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {p.title}
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#2E7D5B] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          {p.lead}
        </p>
        <ol className="m-0 mt-6 grid list-none gap-4 p-0">
          {p.steps.map((s) => (
            <li
              key={s.title}
              className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-4 pt-3.5 shadow-[3px_3px_0_#15172B]"
            >
              <b className="block text-[16.5px]">{s.title}</b>
              <p className="m-0 mt-1.5">{s.body}</p>
              {s.link ? (
                <Link
                  href={s.link.href}
                  className="mt-1 inline-block text-[14px] font-bold text-[#1533B8] underline"
                >
                  {s.link.label} →
                </Link>
              ) : null}
            </li>
          ))}
        </ol>
        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          やってみよう
        </h2>
        <ol className="m-0 grid gap-2 pl-5">
          {p.try.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <nav className="mt-9 flex flex-wrap justify-between gap-3 text-[14px] font-bold">
          {prev ? (
            <Link
              href={artPracticeHref(prev.id)}
              className="text-[#1533B8] underline"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={artPracticeHref(next.id)}
              className="text-[#1533B8] underline"
            >
              {next.title} →
            </Link>
          ) : null}
        </nav>
        <p className="m-0 mt-6 text-[12px] text-[#5A5D73]">
          開館日・時間・料金・公開日は変わることがあります。お出かけの前に、各施設の公式サイトで確かめてください。
        </p>
      </article>
    </LearnShell>
  );
}
