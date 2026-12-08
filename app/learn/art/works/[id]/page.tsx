import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtWorkPage } from "@/components/art/ArtWorkPage";
import { LearnShell } from "@/components/learn/LearnShell";
import Link from "next/link";
import { ART_HOME, ART_WORKS, artWorkHref, getArtWork } from "@/lib/art";
import { ART_EN, artEnHref } from "@/lib/art/en";

// /learn/art/works/<作品id>: アート鑑賞の技法の作品ページ（1点）。中身は lib/art/works。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return ART_WORKS.map((w) => ({ id: w.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const w = getArtWork(id);
  if (!w) return {};
  const url = `${SITE}${artWorkHref(id)}`;
  const title = `${w.title}（${w.artist}）の見どころ｜アート鑑賞の技法｜アオハルラーン`;
  const description = `${w.hitokoto}見どころ3つ・語りたくなる話・比べて見る作品・練習問題つき。出典つき・登録なし・無料。`;
  return {
    title,
    description,
    // 英語版がある作品は、hreflang で英語のページとつなぐ
    alternates: ART_EN[id]
      ? {
          canonical: url,
          languages: {
            ja: artWorkHref(id),
            en: artEnHref(id),
            "x-default": artEnHref(id),
          },
        }
      : { canonical: url },
    openGraph: {
      title,
      description,
      url,
      ...(w.image ? { images: [{ url: `${SITE}${w.image.src}` }] } : {}),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const w = getArtWork(id);
  if (!w) notFound();
  const url = `${SITE}${artWorkHref(id)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${w.title}の見どころ（アート鑑賞の技法）`,
      description: w.hitokoto,
      url,
      inLanguage: "ja",
      isAccessibleForFree: true,
      about: {
        "@type": "VisualArtwork",
        name: w.title,
        creator: { "@type": "Person", name: w.artist },
      },
      publisher: {
        "@type": "Organization",
        name: "株式会社ブルースプリング",
        url: SITE,
      },
      isPartOf: {
        "@type": "WebSite",
        name: "アオハルラーン",
        url: `${SITE}/learn`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "まなぶ",
          item: `${SITE}/learn`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "アート鑑賞の技法",
          item: `${SITE}${ART_HOME}`,
        },
        { "@type": "ListItem", position: 3, name: w.title, item: url },
      ],
    },
  ];
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: ART_HOME, label: "アート鑑賞の技法" },
        { label: w.title },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ArtWorkPage w={w} />
      {ART_EN[w.id] ? (
        <p className="m-0 mt-6 text-[13px]">
          <Link
            href={artEnHref(w.id)}
            hrefLang="en"
            lang="en"
            className="text-[#1533B8] underline"
          >
            Read this page in English
          </Link>
        </p>
      ) : null}
    </LearnShell>
  );
}
