import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Photo } from "@/components/kyoto/KyotoSpotPage";
import { ShiniseFig, ShiniseTimeline } from "@/components/kyoto/ShiniseFigs";
import { LearnShell } from "@/components/learn/LearnShell";
import { KYOTO_HOME } from "@/lib/kyoto";
import { KYOTO_SHINISE, getKyotoShinise } from "@/lib/kyoto/shinise";
import { kataLabel } from "@/lib/kyoto/types";

// /learn/kyoto/shinise/<id>: 京都観光の技法「⑥ くらしの型」の老舗ページ。試作のあいだは検索にのせない（noindex）。

export function generateStaticParams() {
  return KYOTO_SHINISE.map((s) => ({ id: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = getKyotoShinise(id);
  if (!s) return {};
  return {
    title: `${s.name}（${s.trade}）の見方｜京都観光の技法｜アオハルラーン`,
    description: s.hitokoto,
    robots: { index: false, follow: false },
  };
}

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
  const s = getKyotoShinise(id);
  if (!s) notFound();
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: KYOTO_HOME, label: "京都観光の技法" },
        { label: s.name },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#5A5D73]">
          京都観光の技法 ／ 老舗 ／ {s.trade}
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-snug sm:text-[32px]">
          {s.name}
        </h1>
        <p className="m-0 text-[13px] text-[#5A5D73]">{s.reading}</p>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          {s.hitokoto}
        </p>

        {s.image && (
          <div className="mt-5">
            <Photo im={s.image} sizes="(max-width: 600px) 100vw, 560px" />
          </div>
        )}

        <dl className="m-0 mt-5 grid grid-cols-[7.5em_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[14px]">
          {s.data.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-bold text-[#5A5D73]">{k}</dt>
              <dd className="m-0">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          値段・営業時間・お休みは変わることがあるので、のせていません。
          <a
            href={s.official.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1533B8] underline"
          >
            {s.official.label}
          </a>
          で確かめてください。
        </p>

        <H2>見どころ3つ</H2>
        <ol className="m-0 grid list-none gap-3 p-0">
          {s.points.map((p, i) => (
            <li
              key={p.title}
              className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 pb-3.5 pt-3 shadow-[3px_3px_0_#15172B]"
            >
              <b className="block text-[16.5px]">
                <span className="mr-2 text-[#1533B8]">{i + 1}</span>
                {p.title}
              </b>
              <p className="m-0 mt-1">{p.body}</p>
              {p.fig && <ShiniseFig k={p.fig} />}
              {p.image && (
                <div className="mt-2">
                  <Photo im={p.image} sizes="(max-width: 600px) 100vw, 520px" />
                </div>
              )}
              <p className="m-0 mt-1.5">
                {p.kata.map((k) => (
                  <span
                    key={k}
                    className="mr-1.5 inline-block rounded bg-[#E6EBFA] px-2 py-0.5 text-[11.5px] font-bold text-[#1533B8]"
                  >
                    {kataLabel(k)}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>

        <H2>語りたくなる話</H2>
        <ul className="m-0 grid list-none gap-3 p-0">
          {s.stories.map((p) => (
            <li
              key={p.title}
              className="rounded-[14px] border border-[#E2CC97] bg-[#FFF7E0] px-4 py-3"
            >
              <b className="block text-[15.5px]">{p.title}</b>
              <p className="m-0 mt-1">{p.body}</p>
            </li>
          ))}
        </ul>

        <H2>寺社とのつながり</H2>
        <ul className="m-0 grid list-none gap-3 p-0">
          {s.ties.map((t) => (
            <li
              key={t.name}
              className="rounded-[14px] border border-[#C9CFEA] bg-[#EEF1FF] px-4 py-3"
            >
              <b className="block text-[15.5px]">{t.name}</b>
              <p className="m-0 mt-1">{t.text}</p>
              {t.image && (
                <div className="mt-2">
                  <Photo im={t.image} sizes="(max-width: 600px) 100vw, 520px" />
                </div>
              )}
              {t.href && (
                <p className="m-0 mt-2 text-[14px]">
                  <Link
                    href={t.href}
                    className="font-bold text-[#1533B8] underline"
                  >
                    {t.name}のページを見る →
                  </Link>
                </p>
              )}
            </li>
          ))}
        </ul>

        <H2>年表</H2>
        <ShiniseTimeline items={s.timeline} />
        <ol className="m-0 grid list-none gap-0 border-l-2 border-[#B8892E] p-0 pl-4">
          {s.timeline.map((t) => (
            <li key={t.year} className="relative py-1.5">
              <span className="absolute -left-[22px] top-[13px] h-2.5 w-2.5 rounded-full bg-[#B8892E]" />
              <b className="block text-[13.5px] text-[#8A6A1E]">{t.year}</b>
              <span>{t.text}</span>
            </li>
          ))}
        </ol>

        <H2>その場クイズ</H2>
        <ol className="m-0 grid gap-3 pl-5">
          {s.quiz.map((q) => (
            <li key={q.q}>
              <p className="m-0">{q.q}</p>
              <details className="mt-1 rounded-[8px] border border-[#E4E2D8] bg-white px-3 py-1.5 text-[14px]">
                <summary className="cursor-pointer font-bold text-[#1533B8]">
                  答えを見る
                </summary>
                <p className="m-0 mt-1">
                  <b>{q.a}</b>　{q.why}
                </p>
              </details>
            </li>
          ))}
        </ol>

        <H2>出典</H2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          {s.sources.map((x) => (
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
        <p className="m-0 mt-3 text-[12px] text-[#5A5D73]">
          確かめた日：{s.checkedAt}
          。このページは広告ではありません。店からの依頼や対価は受けていません。
        </p>
      </article>
    </LearnShell>
  );
}
