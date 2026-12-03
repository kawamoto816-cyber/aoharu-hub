import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { ART_HOME, artWorkHref, getArtWork } from "@/lib/art";
import {
  ART_HISTORY,
  ART_HISTORY_HOME,
  HISTORY_AREA_LABEL,
  artHistoryHref,
  getArtHistoryEra,
} from "@/lib/art/history";

// /learn/art/history/<時代>: アート鑑賞の技法 第3部「流れで見る」の1時代。中身は lib/art/history.ts。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return ART_HISTORY.map((e) => ({ id: e.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const e = getArtHistoryEra(id);
  if (!e) return {};
  const url = `${SITE}${artHistoryHref(id)}`;
  const title = `${HISTORY_AREA_LABEL[e.area]}の美術「${e.title}」｜流れで見る｜アート鑑賞の技法｜アオハルラーン`;
  return {
    title,
    description: e.lead,
    alternates: { canonical: url },
    openGraph: { title, description: e.lead, url },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const e = getArtHistoryEra(id);
  if (!e) notFound();
  const i = ART_HISTORY.findIndex((x) => x.id === e.id);
  const prev = ART_HISTORY[i - 1];
  const next = ART_HISTORY[i + 1];
  const works = e.works.map((w) => getArtWork(w)).filter((w) => !!w);
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { href: ART_HISTORY_HOME, label: "流れで見る" },
        { label: e.title },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#B8892E]">
          第3部 流れで見る ／ {HISTORY_AREA_LABEL[e.area]} {e.no}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {e.title}
        </h1>
        <p className="m-0 mt-1 text-[13px] font-bold text-[#5A5D73]">
          {e.span}
        </p>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          {e.lead}
        </p>
        <h2 className="m-0 mb-3 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          この時代の見どころ
        </h2>
        <ol className="m-0 grid list-none gap-4 p-0">
          {e.points.map((p) => {
            const w = p.work ? getArtWork(p.work) : undefined;
            return (
              <li
                key={p.title}
                className="flex gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-4 pt-3.5 shadow-[3px_3px_0_#15172B]"
              >
                {w?.image ? (
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    width={80}
                    height={Math.round((80 * w.image.height) / w.image.width)}
                    className="h-auto w-[80px] shrink-0 self-start rounded"
                  />
                ) : null}
                <div className="min-w-0">
                  <b className="block text-[16.5px]">{p.title}</b>
                  <p className="m-0 mt-1">{p.body}</p>
                  {w ? (
                    <Link
                      href={artWorkHref(w.id)}
                      className="text-[14px] font-bold text-[#1533B8] underline"
                    >
                      「{w.title}」のページへ →
                    </Link>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        {works.length ? (
          <>
            <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              この時代の作品
            </h2>
            <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:grid-cols-4">
              {works.map((w) => (
                <li key={w.id}>
                  <Link href={artWorkHref(w.id)} className="block">
                    {w.image ? (
                      <Image
                        src={w.image.src}
                        alt={w.image.alt}
                        width={160}
                        height={160}
                        className="aspect-square h-auto w-full rounded object-cover"
                      />
                    ) : null}
                    <span className="mt-1 block text-[12.5px] font-bold leading-snug text-[#1533B8]">
                      {w.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          前後の時代とのつながり
        </h2>
        <p className="m-0">{e.link}</p>
        {e.sources ? (
          <>
            <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              出典
            </h2>
            <ul className="m-0 grid gap-1 pl-5 text-[13px]">
              {e.sources.map((x) => (
                <li key={x.url}>
                  <a
                    href={x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1533B8] underline"
                  >
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <nav className="mt-9 flex flex-wrap justify-between gap-3 text-[14px] font-bold">
          {prev ? (
            <Link
              href={artHistoryHref(prev.id)}
              className="text-[#1533B8] underline"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={artHistoryHref(next.id)}
              className="text-[#1533B8] underline"
            >
              {next.title} →
            </Link>
          ) : null}
        </nav>
        <p className="m-0 mt-6 text-[12px] text-[#5A5D73]">
          年代や作品についての事実は、それぞれの作品ページで所蔵先や公的な資料をもとに確かめ、出典をつけています。
        </p>
      </article>
    </LearnShell>
  );
}
