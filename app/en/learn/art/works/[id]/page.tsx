import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EnShell } from "@/components/en/EnShell";
import { ART_WORKS, artWorkHref, getArtWork } from "@/lib/art";
import {
  ART_EN,
  ART_EN_HOME,
  ART_KATA_LABEL_EN,
  ART_VALUE_LABEL_EN,
  GROUP_LABEL_EN,
  artEnHref,
  getArtEn,
} from "@/lib/art/en";
import type { ArtImage } from "@/lib/art/types";
import { enLabel, hasJa } from "@/lib/nobel/en";

// /en/learn/art/works/[id]: アート鑑賞の技法の作品ページの英語版。
// 英語の文がある作品（lib/art/en）だけページができる。事実・写真・出典・点数は日本語のデータと同じもの。
// 世界の検索にのせる（12/8 じゅんさん「世界市場向けのSEO対策も」）。日本語のページへは hreflang でつなぐ。
// アオハル推定価格と「比べて見る」は、英語版にはまだ出さない。

const SITE = "https://app.bluespring.co.jp";

export const dynamicParams = false;

export function generateStaticParams() {
  return ART_WORKS.filter((w) => ART_EN[w.id]).map((w) => ({ id: w.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const w = getArtWork(id);
  const en = getArtEn(id);
  if (!w || !en) return {};
  const title = `${en.title} (${en.artist}): what to look at, and why it matters | Aoharu Learn`;
  return {
    title,
    description: en.tagline,
    alternates: {
      canonical: artEnHref(id),
      languages: {
        en: artEnHref(id),
        ja: artWorkHref(id),
        "x-default": artEnHref(id),
      },
    },
    openGraph: {
      title,
      description: en.tagline,
      url: `${SITE}${artEnHref(id)}`,
      siteName: "Aoharu Learn",
      locale: "en_US",
      type: "article",
      ...(w.image ? { images: [{ url: `${SITE}${w.image.src}` }] } : {}),
    },
  };
}

function Photo({
  im,
  alt,
  caption,
  sizes,
}: {
  im: ArtImage;
  alt: string;
  caption?: string;
  sizes: string;
}) {
  const c = im.credit;
  // 出どころの注記（日本語）は、分かるものだけ英語にする。ほかは、そのまま出す（クレジットは消さない）
  const viaEn = c.via.replace(
    "（東京国立博物館の画像による）",
    " (from an image by the Tokyo National Museum)",
  );
  const via = hasJa(viaEn) ? <span lang="ja">{viaEn}</span> : viaEn;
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
        Photo:{" "}
        <a
          href={c.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#5A5D73] underline"
        >
          {via}
        </a>{" "}
        / <span lang={hasJa(c.author) ? "ja" : undefined}>{c.author}</span> /{" "}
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

/** 出典のラベル：日本語の題なので、サイト名とパスで出す */
function sourceLabel(url: string) {
  try {
    const u = new URL(url);
    // 日本語の入ったアドレスは、読める形にもどさずにサイト名だけ出す
    const path = decodeURIComponent(u.pathname);
    return hasJa(path) ? u.hostname : `${u.hostname}${path}`;
  } catch {
    return url;
  }
}

const H2 =
  "m-0 mb-2 mt-8 border-b border-[#E4E2D8] pb-1.5 text-[18px] font-black";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const w = getArtWork(id);
  const en = getArtEn(id);
  if (!w || !en) notFound();
  const total = w.values.reduce((n, v) => n + v.score, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${en.title}: what to look at, and why it matters`,
    description: en.tagline,
    inLanguage: "en",
    url: `${SITE}${artEnHref(id)}`,
    about: {
      "@type": "VisualArtwork",
      name: en.title,
      alternateName: w.title,
      creator: { "@type": "Person", name: en.artist },
    },
    publisher: { "@type": "Organization", name: "Bluespring Inc." },
    dateModified: w.checkedAt,
    citation: w.sources.map((x) => x.url),
    ...(w.image ? { image: `${SITE}${w.image.src}` } : {}),
  };
  return (
    <EnShell
      narrow
      jaHref={artWorkHref(id)}
      crumbs={[
        { href: "/en", label: "Home" },
        { href: ART_EN_HOME, label: "How to look at art" },
        { label: en.title },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#8A2E4B]">
          {GROUP_LABEL_EN[w.group]}
          {w.kokuho ? " · National Treasure" : ""}
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight sm:text-[32px]">
          {en.title}
        </h1>
        <p className="m-0 text-[14px] text-[#3A3D55]">
          {en.artist} · <span lang="ja">{w.title}</span>
        </p>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#8A2E4B] py-0.5 pl-3.5 text-[18px] font-bold leading-relaxed">
          {en.tagline}
        </p>

        {w.image ? (
          <div className="mt-5">
            <Photo
              im={w.image}
              alt={en.imageAlt ?? en.title}
              caption={en.imageNote}
              sizes="(max-width: 768px) 100vw, 720px"
            />
          </div>
        ) : null}

        <h2 className={H2}>Key facts</h2>
        <table className="w-full border-collapse text-[14.5px]">
          <tbody>
            {en.data.map(([k, v]) => (
              <tr key={k}>
                <th
                  scope="row"
                  className="w-[9em] border-b border-[#E4E2D8] py-1.5 pr-2 text-left align-top font-bold text-[#5A5D73]"
                >
                  {k}
                </th>
                <td className="border-b border-[#E4E2D8] py-1.5">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className={H2}>Three things to look at</h2>
        <div className="grid gap-3">
          {en.points.map((p, i) => {
            const jp = w.points[i];
            return (
              <section
                key={p.title}
                className="rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3"
              >
                <h3 className="m-0 text-[16px] font-black">{p.title}</h3>
                {jp?.kata?.length ? (
                  <p className="m-0 text-[11.5px] font-bold text-[#8A2E4B]">
                    Lens: {jp.kata.map((k) => ART_KATA_LABEL_EN[k]).join(" · ")}
                  </p>
                ) : null}
                <p className="m-0 mt-1">{p.body}</p>
              </section>
            );
          })}
        </div>

        <h2 className={H2}>Stories worth retelling</h2>
        <div className="grid gap-4">
          {en.stories.map((st) => (
            <section key={st.title}>
              <h3 className="m-0 text-[16px] font-black">{st.title}</h3>
              <p className="m-0 mt-0.5">{st.body}</p>
            </section>
          ))}
        </div>

        <h2 className={H2}>Why it is valued (five yardsticks)</h2>
        <p className="m-0 mb-2 text-[13px] text-[#5A5D73]">
          Aoharu Learn’s own scores, each out of 5, with the reason beside it.
          Total: {total} / 25.
        </p>
        <ul className="m-0 grid list-none gap-1.5 p-0">
          {w.values.map((v, i) => (
            <li
              key={v.key}
              className="grid grid-cols-[minmax(0,8em)_3.2em_minmax(0,1fr)] items-baseline gap-2 border-b border-[#E4E2D8] py-1.5 text-[14.5px]"
            >
              <b>{ART_VALUE_LABEL_EN[v.key]}</b>
              <span className="font-black text-[#8A2E4B]">{v.score} / 5</span>
              <span>{en.values[i]}</span>
            </li>
          ))}
        </ul>

        <h2 className={H2}>Three practice questions</h2>
        <ol className="m-0 grid list-decimal gap-2.5 pl-5">
          {en.quiz.map((q) => (
            <li key={q.q}>
              <span className="block font-bold">{q.q}</span>
              <details className="mt-0.5 text-[14.5px]">
                <summary className="cursor-pointer text-[#1533B8]">
                  Show the answer
                </summary>
                <p className="m-0 mt-1">
                  <b>{q.a}</b> — {q.why}
                </p>
              </details>
            </li>
          ))}
        </ol>

        <h2 className={H2}>Sources</h2>
        <ul className="m-0 grid list-none gap-1 p-0 text-[13px]">
          {w.sources.map((x) => (
            <li key={x.url}>
              <a
                href={x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-[#1533B8] underline"
              >
                {sourceLabel(x.url)}
              </a>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12.5px] text-[#5A5D73]">
          Facts checked on {w.checkedAt}. English text by Aoharu Learn, based on
          its Japanese page.
        </p>
      </article>
    </EnShell>
  );
}
