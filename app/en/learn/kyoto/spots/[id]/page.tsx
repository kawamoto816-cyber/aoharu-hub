import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EnShell } from "@/components/en/EnShell";
import { KYOTO_SPOTS, getKyotoSpot, kyotoSpotHref } from "@/lib/kyoto";
import {
  KATA_LABEL_EN,
  KIND_LABEL_EN,
  KYOTO_EN,
  KYOTO_EN_HOME,
  VALUE_LABEL_EN,
  getKyotoEn,
  kyotoEnHref,
} from "@/lib/kyoto/en";
import type { KyotoImage } from "@/lib/kyoto/types";
import { enLabel, hasJa } from "@/lib/nobel/en";

// /en/learn/kyoto/spots/[id]: 京都観光の技法の寺社ページの英語版。
// 英語の文がある寺社（lib/kyoto/en）だけページができる。事実・写真・出典・点数は日本語のデータと同じもの。
// 世界の検索にのせる（12/8 じゅんさん「世界市場向けのSEO対策も」）。日本語のページは試作で noindex なので、hreflang は英語だけ。
// 値段・時間は書かない。現場ミッション（スタンプラリー）と「くらべてみよう」は、英語版にはまだ出さない。

const SITE = "https://app.bluespring.co.jp";

export const dynamicParams = false;

export function generateStaticParams() {
  return KYOTO_SPOTS.filter((s) => KYOTO_EN[s.id]).map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = getKyotoSpot(id);
  const en = getKyotoEn(id);
  if (!s || !en) return {};
  const title = `${en.name} (${s.name}): what to look at, and why it matters | Aoharu Learn`;
  return {
    title,
    description: en.tagline,
    alternates: {
      canonical: kyotoEnHref(id),
      languages: { en: kyotoEnHref(id), "x-default": kyotoEnHref(id) },
    },
    openGraph: {
      title,
      description: en.tagline,
      url: `${SITE}${kyotoEnHref(id)}`,
      siteName: "Aoharu Learn",
      locale: "en_US",
      type: "article",
      ...(s.image ? { images: [{ url: `${SITE}${s.image.src}` }] } : {}),
    },
  };
}

function Photo({
  im,
  alt,
  caption,
  sizes,
}: {
  im: KyotoImage;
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
  const s = getKyotoSpot(id);
  const en = getKyotoEn(id);
  if (!s || !en) notFound();
  const total = s.values.reduce((n, v) => n + v.score, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${en.name}: what to look at, and why it matters`,
    description: en.tagline,
    inLanguage: "en",
    url: `${SITE}${kyotoEnHref(id)}`,
    about: { "@type": "Place", name: en.name, alternateName: s.name },
    publisher: { "@type": "Organization", name: "Bluespring Inc." },
    dateModified: s.checkedAt,
    citation: s.sources.map((x) => x.url),
    ...(s.image ? { image: `${SITE}${s.image.src}` } : {}),
  };
  return (
    <EnShell
      narrow
      jaHref={kyotoSpotHref(id)}
      crumbs={[
        { href: "/en", label: "Home" },
        { href: KYOTO_EN_HOME, label: "Kyoto, with a trained eye" },
        { label: en.name },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <p className="m-0 text-xs font-black tracking-wider text-[#8A6418]">
          Kyoto · {KIND_LABEL_EN[s.kind]}
        </p>
        <h1 className="m-0 mt-1 text-[28px] font-black leading-tight sm:text-[32px]">
          {en.name}
        </h1>
        <p className="m-0 text-[13px] text-[#5A5D73]">
          <span lang="ja">{s.name}</span>
          {en.formal ? ` · formally ${en.formal}` : ""}
        </p>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[18px] font-bold leading-relaxed">
          {en.tagline}
        </p>

        {s.image ? (
          <div className="mt-5">
            <Photo
              im={s.image}
              alt={en.imageAlt ?? en.name}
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
        <p className="m-0 mt-2 text-[13px] text-[#5A5D73]">
          For visiting information, see the official page:{" "}
          <a
            href={s.official.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1533B8] underline"
          >
            {sourceLabel(s.official.url)}
          </a>
        </p>

        {s.tour?.length && en.tour?.length === s.tour.length ? (
          <>
            <h2 className={H2}>A walk in photos ({s.tour.length})</h2>
            <p className="m-0 mb-2 text-[13px] text-[#5A5D73]">
              In walking order. Scroll sideways.
            </p>
            <ol className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-0 pb-2">
              {s.tour.map((im, i) => (
                <li
                  key={im.src}
                  className="w-[82%] flex-none snap-start sm:w-[46%]"
                >
                  <Photo
                    im={im}
                    alt={en.tour![i].alt}
                    caption={`${i + 1}/${s.tour!.length}  ${en.tour![i].caption}`}
                    sizes="(max-width: 640px) 82vw, 400px"
                  />
                </li>
              ))}
            </ol>
          </>
        ) : null}

        <h2 className={H2}>What to look at</h2>
        <div className="grid gap-3">
          {en.points.map((p, i) => {
            const jp = s.points[i];
            return (
              <section
                key={p.title}
                className="rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3"
              >
                <h3 className="m-0 text-[16px] font-black">{p.title}</h3>
                {jp?.kata?.length ? (
                  <p className="m-0 text-[11.5px] font-bold text-[#8A6418]">
                    Lens: {jp.kata.map((k) => KATA_LABEL_EN[k]).join(" · ")}
                  </p>
                ) : null}
                <p className="m-0 mt-1">{p.body}</p>
                {jp?.image ? (
                  <div className="mt-2.5 max-w-[420px]">
                    <Photo
                      im={jp.image}
                      alt={p.imageAlt ?? p.title}
                      caption={p.imageCaption}
                      sizes="(max-width: 640px) 100vw, 420px"
                    />
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        <h2 className={H2}>Stories worth retelling</h2>
        <div className="grid gap-4">
          {en.stories.map((st, i) => {
            const im = s.stories[i]?.image;
            return (
              <section key={st.title}>
                <h3 className="m-0 text-[16px] font-black">{st.title}</h3>
                <p className="m-0 mt-0.5">{st.body}</p>
                {im ? (
                  <div className="mt-2.5 max-w-[420px]">
                    <Photo
                      im={im}
                      alt={st.imageAlt ?? st.title}
                      caption={st.imageCaption}
                      sizes="(max-width: 640px) 100vw, 420px"
                    />
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        <h2 className={H2}>Why it is valued (five yardsticks)</h2>
        <p className="m-0 mb-2 text-[13px] text-[#5A5D73]">
          Aoharu Learn’s own scores, each out of 5, with the reason beside it.
          Total: {total} / 25.
        </p>
        <ul className="m-0 grid list-none gap-1.5 p-0">
          {s.values.map((v, i) => (
            <li
              key={v.key}
              className="grid grid-cols-[minmax(0,10em)_3.2em_minmax(0,1fr)] items-baseline gap-2 border-b border-[#E4E2D8] py-1.5 text-[14.5px]"
            >
              <b>{VALUE_LABEL_EN[v.key]}</b>
              <span className="font-black text-[#8A6418]">{v.score} / 5</span>
              <span>{en.values[i]}</span>
            </li>
          ))}
        </ul>

        <h2 className={H2}>Three questions to answer on site</h2>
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
          {s.sources.map((x) => (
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
          Facts checked on {s.checkedAt}. English text by Aoharu Learn, based on
          its Japanese page. Admission fees and opening hours are not listed
          here; please check the official page.
        </p>
      </article>
    </EnShell>
  );
}
