import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnShell } from "@/components/en/EnShell";
import { NobelFig } from "@/components/nobel/figures";
import { NOBEL, getNobel, nobelHref } from "@/lib/nobel";
import {
  FIELD_LABEL_EN,
  NOBEL_EN,
  NOBEL_EN_HOME,
  enLabel,
  getNobelEn,
  hasJa,
  nobelEnHref,
} from "@/lib/nobel/en";
import {
  PRIZE_TABLE_SOURCE,
  SEK_PER_USD,
  prizeWeight,
} from "@/lib/nobel/money";
import type { NobelImage } from "@/lib/nobel/types";

// /en/learn/nobel/[id]: ノーベル賞の受賞者1人のページの英語版。
// 英語の文がある人（lib/nobel/en）だけページができる。事実・写真・出典は日本語のデータと同じもの。
// 世界の検索にのせる（12/8 じゅんさん「世界市場向けのSEO対策も」）。日本語のページへは hreflang でつなぐ。
// 図解は、英語の文字の表（lib/nobel/en/figText.ts）がそろっている図だけ出す。

const SITE = "https://app.bluespring.co.jp";

export const dynamicParams = false;

export function generateStaticParams() {
  return NOBEL.filter((l) => NOBEL_EN[l.id]).map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const l = getNobel(id);
  const en = getNobelEn(id);
  if (!l || !en) return {};
  const title = `${l.nameEn}: Nobel Prize in ${FIELD_LABEL_EN[l.field]} ${l.year}, explained in 3 steps | Aoharu Learn`;
  return {
    title,
    description: en.tagline,
    alternates: {
      canonical: nobelEnHref(id),
      languages: {
        en: nobelEnHref(id),
        ja: nobelHref(id),
        "x-default": nobelEnHref(id),
      },
    },
    openGraph: {
      title,
      description: en.tagline,
      url: `${SITE}${nobelEnHref(id)}`,
      siteName: "Aoharu Learn",
      locale: "en_US",
      type: "article",
    },
  };
}

function Photo({
  im,
  alt,
  caption,
  sizes,
}: {
  im: NobelImage;
  alt: string;
  caption?: string;
  sizes: string;
}) {
  const c = im.credit;
  return (
    <figure className="m-0 overflow-hidden rounded-[10px] border border-[#D9D6C8] bg-white">
      <Image
        src={im.src}
        alt={alt}
        width={im.width}
        height={im.height}
        sizes={sizes}
        className="block h-auto w-full bg-[#F7F6F1]"
      />
      <figcaption className="px-2.5 pb-2 pt-1.5 text-[11px] leading-snug text-[#5A5D73]">
        {caption ? (
          <b className="mb-0.5 block text-[12.5px] text-[#15172B]">{caption}</b>
        ) : null}
        Source:{" "}
        <a
          href={c.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5A5D73] underline"
        >
          {enLabel(c.via)}
        </a>{" "}
        / {enLabel(c.author)} /{" "}
        {c.licenseUrl ? (
          <a
            href={c.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5A5D73] underline"
          >
            {enLabel(c.license)}
          </a>
        ) : (
          enLabel(c.license)
        )}
      </figcaption>
    </figure>
  );
}

/** 出典のラベル：日本語がのこるときは、サイト名とパスにする */
function sourceLabel(label: string, url: string) {
  const s = enLabel(label);
  if (!hasJa(s)) return s;
  try {
    const u = new URL(url);
    return `${u.hostname}${u.pathname}`;
  } catch {
    return url;
  }
}

const H2 =
  "m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[18px] font-black";
const num = (n: number) => n.toLocaleString("en-US");

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const l = getNobel(id);
  const en = getNobelEn(id);
  if (!l || !en) notFound();
  const w = prizeWeight(l.year, l.share);
  const related = l.related
    .map((r) => r.href.match(/^\/learn\/nobel\/([\w-]+)$/)?.[1])
    .filter((x): x is string => !!x && !!NOBEL_EN[x])
    .map((x) => getNobel(x))
    .filter((x): x is NonNullable<typeof x> => !!x);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${l.nameEn}: Nobel Prize in ${FIELD_LABEL_EN[l.field]} ${l.year}`,
    description: en.tagline,
    inLanguage: "en",
    url: `${SITE}${nobelEnHref(id)}`,
    about: { "@type": "Person", name: l.nameEn },
    publisher: { "@type": "Organization", name: "Bluespring Inc." },
    dateModified: l.checkedAt,
    citation: l.sources.map((s) => s.url),
  };
  return (
    <EnShell
      narrow
      jaHref={nobelHref(id)}
      crumbs={[
        { href: "/en", label: "Home" },
        { href: NOBEL_EN_HOME, label: "Nobel Prizes in Science" },
        { label: l.nameEn },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          Nobel Prize in {FIELD_LABEL_EN[l.field]} {l.year}
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight sm:text-[32px]">
          {l.nameEn}
        </h1>
        <div className="mt-4 rounded-[12px] border border-[#D6DBF5] bg-[#F3F5FD] px-4 py-3">
          <p className="m-0 text-[12px] font-bold text-[#5A5D73]">
            Prize motivation (Nobel Foundation)
          </p>
          <p className="m-0 mt-1 text-[16px] font-bold leading-relaxed">
            “{l.motivationEn}”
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
              <Photo
                im={l.photo}
                alt={en.photoAlt ?? `Portrait of ${l.nameEn}`}
                caption={en.photoCaption ?? l.nameEn}
                sizes="220px"
              />
            </div>
          ) : null}
          <p className="m-0 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
            {en.tagline}
          </p>
        </div>

        {l.living ? (
          <p className="m-0 mt-3 text-[13px] text-[#5A5D73]">
            This laureate is living. This page covers only published work and
            what their institutions have made public.
          </p>
        ) : null}

        <h2 className={H2}>The discovery in 3 steps</h2>
        <ol className="m-0 grid list-none gap-3 p-0">
          {en.steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3"
            >
              <b className="block text-[16px]">
                {i + 1}. {s.title}
              </b>
              <span className="block">{s.body}</span>
              {l.steps[i]?.fig ? (
                <NobelFig k={l.steps[i].fig} lang="en" />
              ) : null}
            </li>
          ))}
        </ol>

        <h2 className={H2}>Stories worth retelling</h2>
        <div className="grid gap-4">
          {en.stories.map((s, i) => {
            const im = l.stories[i]?.image;
            return (
              <section key={s.title}>
                <h3 className="m-0 text-[16px] font-black">{s.title}</h3>
                <p className="m-0 mt-1">{s.body}</p>
                {im ? (
                  <div className="mt-2 max-w-[520px]">
                    <Photo
                      im={im}
                      alt={s.imageAlt ?? s.title}
                      caption={s.imageCaption}
                      sizes="(max-width: 640px) 100vw, 520px"
                    />
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        <h2 className={H2}>Key facts</h2>
        <dl className="m-0 grid grid-cols-[8.5em_1fr] gap-x-3 gap-y-1.5 text-[14.5px]">
          {en.data.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-bold text-[#5A5D73]">{k}</dt>
              <dd className="m-0">{v}</dd>
            </div>
          ))}
        </dl>

        {w && (
          <>
            <h2 className={H2}>The weight of the prize money</h2>
            <p className="m-0 text-[28px] font-black text-[#1533B8]">
              about SEK {num(w.real2021)}
            </p>
            <p className="m-0 mt-1 text-[14px]">
              The {l.year} prize was SEK {num(Math.round(w.nominal / l.share))}
              {l.share === 1
                ? " (sole laureate)"
                : ` (this laureate’s share: 1/${Math.round(1 / l.share)})`}
              . Converted to December 2021 value using the Nobel Foundation’s
              table, {l.share === 1 ? "that is" : "the share is"} SEK{" "}
              {num(w.real2021)}, or roughly US$
              {num(Math.round(w.real2021 / SEK_PER_USD.value / 1000) * 1000)}.
            </p>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
              This is a just-for-fun indicator, not the laureate’s income. Price
              changes after 2021 are not included. US dollars use the October
              2026 monthly average rate (1 USD = {SEK_PER_USD.value} SEK).
            </p>
            <ul className="m-0 mt-1 grid gap-0.5 pl-5 text-[12.5px]">
              {[PRIZE_TABLE_SOURCE, SEK_PER_USD.source].map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1533B8] underline"
                  >
                    {sourceLabel(s.label, s.url)}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        {l.impact && en.impact ? (
          <>
            <h2 className={H2}>How it spread into the world</h2>
            <p className="m-0">{en.impact.lead}</p>
            {l.impact.image ? (
              <div className="mt-3 max-w-[560px]">
                <Photo
                  im={l.impact.image}
                  alt={en.impact.imageAlt ?? "Related photo"}
                  caption={en.impact.imageCaption}
                  sizes="(max-width: 640px) 100vw, 560px"
                />
              </div>
            ) : null}
            <div className="mt-3 grid gap-2.5">
              {en.impact.items.map((x, i) => {
                const src = l.impact?.items[i]?.source;
                return (
                  <div
                    key={x.label}
                    className="rounded-[12px] border border-[#D6DBF5] bg-[#F3F5FD] px-4 py-3"
                  >
                    <p className="m-0 text-[12px] font-bold text-[#5A5D73]">
                      {x.label}
                    </p>
                    <p className="m-0 text-[18px] font-black text-[#1533B8]">
                      {x.value}
                    </p>
                    <p className="m-0 mt-0.5 text-[14px]">{x.note}</p>
                    {src ? (
                      <p className="m-0 mt-1 text-[12px]">
                        Source:{" "}
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1533B8] underline"
                        >
                          {sourceLabel(src.label, src.url)}
                        </a>
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
              {en.impact.moneyNote}
            </p>
          </>
        ) : null}

        {related.length > 0 ? (
          <>
            <h2 className={H2}>Related laureates</h2>
            <ul className="m-0 grid gap-1 pl-5">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    href={nobelEnHref(r.id)}
                    className="text-[#1533B8] underline"
                  >
                    {r.nameEn} ({FIELD_LABEL_EN[r.field]} {r.year})
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <h2 className={H2}>Sources</h2>
        <ul className="m-0 grid gap-1 pl-5 text-[13px]">
          {l.sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1533B8] underline"
              >
                {sourceLabel(s.label, s.url)}
              </a>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          Facts checked on {l.checkedAt}. English text by Aoharu Learn, based on
          its Japanese page.
        </p>
      </article>
    </EnShell>
  );
}
