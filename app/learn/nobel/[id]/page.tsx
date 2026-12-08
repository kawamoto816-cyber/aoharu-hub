import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { FX } from "@/lib/art/price";
import { NOBEL, NOBEL_HOME, getNobel } from "@/lib/nobel";
import {
  PRIZE_TABLE_SOURCE,
  SEK_PER_USD,
  YEN_PER_SEK,
  prizeWeight,
  yenLabel,
} from "@/lib/nobel/money";
import { NobelFig } from "@/components/nobel/figures";
import { FIELD_LABEL, type NobelImage } from "@/lib/nobel/types";
import { NOBEL_EN, nobelEnHref } from "@/lib/nobel/en";

// /learn/nobel/[id]: ノーベル賞の受賞者1人のページ（試作のあいだは検索にのせない）。

export function generateStaticParams() {
  return NOBEL.map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const l = getNobel((await params).id);
  if (!l) return {};
  return {
    title: `${l.name}（${l.year}年 ${FIELD_LABEL[l.field]}）｜ノーベル賞（理科）｜アオハルラーン`,
    description: l.hitokoto,
    robots: { index: false, follow: false },
  };
}

function Photo({ im, sizes }: { im: NobelImage; sizes: string }) {
  const c = im.credit;
  return (
    <figure className="m-0 overflow-hidden rounded-[10px] border border-[#D9D6C8] bg-white">
      <Image
        src={im.src}
        alt={im.alt}
        width={im.width}
        height={im.height}
        sizes={sizes}
        className="block h-auto w-full bg-[#F7F6F1]"
      />
      <figcaption className="px-2.5 pb-2 pt-1.5 text-[11px] leading-snug text-[#5A5D73]">
        {im.caption ? (
          <b className="mb-0.5 block text-[12.5px] text-[#15172B]">
            {im.caption}
          </b>
        ) : null}
        出典：
        <a
          href={c.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5A5D73] underline"
        >
          {c.via}
        </a>
        ／{c.author}／
        {c.licenseUrl ? (
          <a
            href={c.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {c.license}
          </a>
        ) : (
          c.license
        )}
      </figcaption>
    </figure>
  );
}

const H2 =
  "m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[17px] font-black";
const SEK = (n: number) => `${n.toLocaleString("ja-JP")}クローナ`;

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const l = getNobel((await params).id);
  if (!l) notFound();
  const w = prizeWeight(l.year, l.share);
  const shareLabel =
    l.share === 1
      ? "単独受賞"
      : `受賞者の取り分は${Math.round(1 / l.share)}分の1`;
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: NOBEL_HOME, label: "ノーベル賞（理科）" },
        { label: l.name },
      ]}
    >
      <article className="text-[15px] leading-[1.85] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          {l.year}年 ノーベル{FIELD_LABEL[l.field]}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug sm:text-[30px]">
          {l.name}
          <span className="ml-2 text-[15px] font-bold text-[#5A5D73]">
            {l.reading}／{l.nameEn}
          </span>
        </h1>
        <div className="mt-4 rounded-[12px] border border-[#D6DBF5] bg-[#F3F5FD] px-4 py-3">
          <p className="m-0 text-[12px] font-bold text-[#5A5D73]">受賞理由</p>
          <p className="m-0 mt-1 text-[16px] font-bold leading-relaxed">
            {l.motivationJa}
          </p>
          <p className="m-0 mt-1 text-[13px] text-[#5A5D73]">
            “{l.motivationEn}”（ノーベル財団の英文。訳はアオハル）
          </p>
        </div>
        <div
          className={
            l.photo
              ? "mt-4 grid items-start gap-4 sm:grid-cols-[180px_minmax(0,1fr)]"
              : "mt-4"
          }
        >
          {l.photo ? (
            <div className="mx-auto w-[60%] max-w-[220px] sm:w-full">
              <Photo im={l.photo} sizes="220px" />
            </div>
          ) : null}
          <p className="m-0 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[16px] font-bold leading-relaxed">
            {l.hitokoto}
          </p>
        </div>

        {l.living ? (
          <p className="m-0 mt-3 text-[13px] text-[#5A5D73]">
            存命の方です。このページには、公表された業績と、所属先が公表している仕事のことだけを書いています。
          </p>
        ) : null}

        <h2 className={H2}>発見を3段で</h2>
        <ol className="m-0 grid list-none gap-3 p-0">
          {l.steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3"
            >
              <b className="block text-[15.5px]">
                {i + 1}. {s.title}
              </b>
              <span className="block">{s.body}</span>
              {s.fig ? <NobelFig k={s.fig} /> : null}
            </li>
          ))}
        </ol>

        <h2 className={H2}>語りたくなる話</h2>
        <div className="grid gap-4">
          {l.stories.map((s) => (
            <section key={s.title}>
              <h3 className="m-0 text-[15.5px] font-black">{s.title}</h3>
              <p className="m-0 mt-1">{s.body}</p>
              {s.image ? (
                <div className="mt-2 max-w-[520px]">
                  <Photo im={s.image} sizes="(max-width: 640px) 100vw, 520px" />
                </div>
              ) : null}
            </section>
          ))}
        </div>

        <h2 className={H2}>基本データ</h2>
        <dl className="m-0 grid grid-cols-[7.5em_1fr] gap-x-3 gap-y-1.5 text-[14px]">
          {l.data.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-bold text-[#5A5D73]">{k}</dt>
              <dd className="m-0">{v}</dd>
            </div>
          ))}
        </dl>

        {w && (
          <>
            <h2 className={H2}>アオハルの数字：賞金の重み</h2>
            <p className="m-0 text-[30px] font-black text-[#1533B8]">
              {yenLabel(w.yen)}
            </p>
            <p className="m-0 mt-1 text-[13.5px]">
              {l.year}年の賞金は {SEK(Math.round(w.nominal / l.share))}（
              {shareLabel}）。ノーベル財団の表で2021年12月の価値に直すと、
              {l.share === 1 ? "" : "取り分は"}
              {SEK(w.real2021)}。これを円にしました。
            </p>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
              式：2021年12月の価値の賞金 × 受賞の割合 × 1クローナ＝
              {YEN_PER_SEK.toFixed(2)}円（{FX.label}を、1ドル＝
              {SEK_PER_USD.value}
              クローナで割った値）。遊びの指標で、本人の収入ではありません。2022年以降の物価の動きは入っていません。
            </p>
            <ul className="m-0 mt-1 grid gap-0.5 pl-5 text-[12.5px]">
              {[PRIZE_TABLE_SOURCE, SEK_PER_USD.source, FX.source].map((s) => (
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
          </>
        )}

        {l.impact ? (
          <>
            <h2 className={H2}>世の中へのひろがり</h2>
            <p className="m-0">{l.impact.lead}</p>
            {l.impact.image ? (
              <div className="mt-3 max-w-[560px]">
                <Photo
                  im={l.impact.image}
                  sizes="(max-width: 640px) 100vw, 560px"
                />
              </div>
            ) : null}
            <div className="mt-3 grid gap-2.5">
              {l.impact.items.map((x) => (
                <div
                  key={x.label}
                  className="rounded-[12px] border border-[#D6DBF5] bg-[#F3F5FD] px-4 py-3"
                >
                  <p className="m-0 text-[12px] font-bold text-[#5A5D73]">
                    {x.label}
                  </p>
                  <p className="m-0 text-[17px] font-black text-[#1533B8]">
                    {x.value}
                  </p>
                  <p className="m-0 mt-0.5 text-[13.5px]">{x.note}</p>
                  <p className="m-0 mt-1 text-[12px]">
                    出典：
                    <a
                      href={x.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1533B8] underline"
                    >
                      {x.source.label}
                    </a>
                  </p>
                </div>
              ))}
            </div>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
              {l.impact.moneyNote}
            </p>
          </>
        ) : null}

        <h2 className={H2}>学校の単元とつなげる</h2>
        <ul className="m-0 grid gap-1 pl-5">
          {l.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="text-[#1533B8] underline">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className={H2}>出典</h2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          {l.sources.map((s) => (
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
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          事実を確かめた日：{l.checkedAt}
        </p>
        {NOBEL_EN[l.id] ? (
          <p className="m-0 mt-2 text-[12.5px]">
            <Link
              href={nobelEnHref(l.id)}
              hrefLang="en"
              lang="en"
              className="text-[#1533B8] underline"
            >
              Read this page in English
            </Link>
          </p>
        ) : null}
      </article>
    </LearnShell>
  );
}
