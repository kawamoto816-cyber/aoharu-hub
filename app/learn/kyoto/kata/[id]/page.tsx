import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { KYOTO_HOME, getKyotoSpot, kyotoSpotHref } from "@/lib/kyoto";
import { KATA_LESSONS, getKataLesson } from "@/lib/kyoto/kata";
import { KYOTO_KATA } from "@/lib/kyoto/types";

// /learn/kyoto/kata/<型>: 京都観光の技法の「見方の型」のページ。試作は「立地の型」と「建物の型」。試作のあいだは noindex。

export function generateStaticParams() {
  return KATA_LESSONS.map((k) => ({ id: k.key }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const k = KYOTO_KATA.find((x) => x.key === id);
  if (!k) return {};
  return {
    title: `${k.label}｜京都観光の技法｜アオハルラーン`,
    description: k.get,
    robots: { index: false, follow: false },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getKataLesson(id);
  const k = KYOTO_KATA.find((x) => x.key === id);
  if (!lesson || !k) notFound();
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: KYOTO_HOME, label: "京都観光の技法" },
        { label: k.label },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
          京都観光の技法 ／ 見方の型 {k.no}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {k.label}
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          {lesson.lead}
        </p>
        <ol className="m-0 mt-6 grid list-none gap-4 p-0">
          {lesson.questions.map((x) => {
            const s = x.spot ? getKyotoSpot(x.spot) : undefined;
            return (
              <li
                key={x.q}
                className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-4 pt-3.5 shadow-[3px_3px_0_#15172B]"
              >
                <b className="block text-[16.5px]">{x.q}</b>
                <p className="m-0 mt-1.5">{x.how}</p>
                {x.example ? (
                  <div className="mt-2.5 rounded-[10px] bg-[#FFF7E0] px-3.5 py-2.5 text-[14px]">
                    <span className="text-[11.5px] font-black text-[#B8892E]">
                      たとえば
                    </span>
                    <p className="m-0">{x.example}</p>
                    {s ? (
                      <Link
                        href={kyotoSpotHref(s.id)}
                        className="font-bold text-[#1533B8] underline"
                      >
                        {s.name}のページで確かめる →
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
        <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
          練習
        </h2>
        <ol className="m-0 grid gap-3 pl-5">
          {lesson.practice.map((p) => (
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
        {lesson.links ? (
          <>
            <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              作品ページで見る
            </h2>
            <ul className="m-0 grid gap-1 pl-5 text-[14px]">
              {lesson.links.map((x) => (
                <li key={x.href}>
                  <Link href={x.href} className="text-[#1533B8] underline">
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {lesson.sources ? (
          <>
            <h2 className="m-0 mb-3 mt-9 border-b border-[#E4E2D8] pb-1.5 text-[19px] font-black">
              出典
            </h2>
            <ul className="m-0 grid gap-1 pl-5 text-[13px]">
              {lesson.sources.map((x) => (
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
        <p className="m-0 mt-6 text-[12px] text-[#5A5D73]">
          寺社の例にあげた事実は、寺社のページ（清水寺・下鴨神社は公式サイト）、作品ページ、上の出典で確かめています。
        </p>
      </article>
    </LearnShell>
  );
}
