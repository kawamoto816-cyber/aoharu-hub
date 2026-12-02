import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME, ART_WORKS, artWorkHref, getArtWork } from "@/lib/art";
import {
  ART_KATA_LESSONS,
  artKataHref,
  getArtKataLesson,
} from "@/lib/art/kata-lessons";

// /learn/art/kata/<型>: アート鑑賞の技法 第1部「見方の型」の解説ページ。中身は lib/art/kata-lessons.ts。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return ART_KATA_LESSONS.map((k) => ({ id: k.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const l = getArtKataLesson(id);
  if (!l) return {};
  const url = `${SITE}${artKataHref(id)}`;
  const title = `見方の型${l.no}「${l.title}」｜アート鑑賞の技法｜アオハルラーン`;
  return {
    title,
    description: l.lead,
    alternates: { canonical: url },
    openGraph: { title, description: l.lead, url },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = getArtKataLesson(id);
  if (!l) notFound();
  const more = ART_WORKS.filter((w) =>
    w.kata.some((k) => l.keys.includes(k)),
  ).slice(0, 12);
  const i = ART_KATA_LESSONS.findIndex((x) => x.id === l.id);
  const prev = ART_KATA_LESSONS[i - 1];
  const next = ART_KATA_LESSONS[i + 1];
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: `見方の型：${l.title}` },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          アート鑑賞の技法 ／ 第1部 見方の型 {l.no}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {l.title}
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          {l.lead}
        </p>
        <ol className="m-0 mt-6 grid list-none gap-4 p-0">
          {l.steps.map((s) => {
            const w = getArtWork(s.example.work);
            return (
              <li
                key={s.q}
                className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-4 pt-3.5 shadow-[3px_3px_0_#15172B]"
              >
                <b className="block text-[16.5px]">{s.q}</b>
                <p className="m-0 mt-1.5">{s.how}</p>
                <div className="mt-2.5 flex gap-3 rounded-[10px] bg-[#EEF1FF] px-3.5 py-2.5 text-[14px]">
                  {w?.image ? (
                    <Image
                      src={w.image.src}
                      alt={w.image.alt}
                      width={72}
                      height={Math.round((72 * w.image.height) / w.image.width)}
                      className="h-auto w-[72px] shrink-0 self-start rounded"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <span className="text-[11.5px] font-black text-[#1533B8]">
                      たとえば
                    </span>
                    <p className="m-0">{s.example.text}</p>
                    {w ? (
                      <Link
                        href={artWorkHref(w.id)}
                        className="font-bold text-[#1533B8] underline"
                      >
                        「{w.title}」のページで確かめる →
                      </Link>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          練習
        </h2>
        <ol className="m-0 grid gap-3 pl-5">
          {l.practice.map((p) => (
            <li key={p.q}>
              <p className="m-0">{p.q}</p>
              <details className="mt-1 rounded-[8px] border border-[#E4E2D8] bg-white px-3 py-1.5 text-[14px]">
                <summary className="cursor-pointer font-bold text-[#1533B8]">
                  答えを見る
                </summary>
                <p className="m-0 mt-1">{p.a}</p>
              </details>
            </li>
          ))}
        </ol>
        {more.length ? (
          <>
            <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              この型で見られる作品
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13.5px]">
              {more.map((w) => (
                <li key={w.id}>
                  <Link
                    href={artWorkHref(w.id)}
                    className="inline-block rounded-full border border-[#C9CFEA] bg-white px-3 py-1 font-bold text-[#1533B8]"
                  >
                    {w.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <nav className="mt-9 flex flex-wrap justify-between gap-3 text-[14px] font-bold">
          {prev ? (
            <Link
              href={artKataHref(prev.id)}
              className="text-[#1533B8] underline"
            >
              ← 型{prev.no}「{prev.title}」
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={artKataHref(next.id)}
              className="text-[#1533B8] underline"
            >
              型{next.no}「{next.title}」 →
            </Link>
          ) : null}
        </nav>
        <p className="m-0 mt-6 text-[12px] text-[#5A5D73]">
          例にあげた事実は、それぞれの作品ページで所蔵先の公式情報をもとに確かめ、出典をつけています。
        </p>
      </article>
    </LearnShell>
  );
}
