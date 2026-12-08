import type { Metadata } from "next";
import Link from "next/link";
import { EnShell } from "@/components/en/EnShell";
import { ART_HOME, ART_WORKS } from "@/lib/art";
import { ART_EN, ART_EN_HOME, GROUP_LABEL_EN, artEnHref } from "@/lib/art/en";

// /en/learn/art: アート鑑賞の技法の英語版の入口。英語の文がある作品だけならべる。

const TITLE = "How to look at art: one masterpiece per page | Aoharu Learn";
const DESC =
  "One work per page: three things to look at, the stories behind it, and why it is valued. Every fact is checked against museums and public databases, which are listed on each page.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: ART_EN_HOME,
    languages: { en: ART_EN_HOME, ja: ART_HOME, "x-default": ART_EN_HOME },
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    siteName: "Aoharu Learn",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  const items = ART_WORKS.filter((s) => ART_EN[s.id]);
  return (
    <EnShell
      narrow
      jaHref={ART_HOME}
      crumbs={[{ href: "/en", label: "Home" }, { label: "How to look at art" }]}
    >
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <h1 className="m-0 text-[28px] font-black leading-tight sm:text-[32px]">
          How to look at art
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          One place per page: what to look at, the stories behind it, and why it
          is valued. Written in plain language, with sources on every page.
        </p>
        <ul className="m-0 mt-6 grid list-none gap-2.5 p-0">
          {items.map((s) => (
            <li key={s.id}>
              <Link
                href={artEnHref(s.id)}
                className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[#15172B] no-underline hover:border-[#B8892E]"
              >
                <span className="block text-[12px] font-black text-[#8A6418]">
                  {GROUP_LABEL_EN[s.group]}
                </span>
                <b className="block text-[17px]">
                  {ART_EN[s.id].title} · {ART_EN[s.id].artist}
                </b>
                <span className="block text-[14px] text-[#3A3D55]">
                  {ART_EN[s.id].tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-5 text-[13px] text-[#5A5D73]">
          More works are being added. The Japanese edition has more pages.
        </p>
      </article>
    </EnShell>
  );
}
