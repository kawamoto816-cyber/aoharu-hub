import type { Metadata } from "next";
import Link from "next/link";
import { EnShell } from "@/components/en/EnShell";
import { NOBEL, NOBEL_HOME } from "@/lib/nobel";
import {
  FIELD_LABEL_EN,
  NOBEL_EN,
  NOBEL_EN_HOME,
  nobelEnHref,
} from "@/lib/nobel/en";

// /en/learn/nobel: ノーベル賞（理科）の英語版の入口。英語の文がある人だけならべる。

const TITLE = "Nobel Prizes in Science, explained in 3 steps | Aoharu Learn";
const DESC =
  "Physics, Chemistry, and Physiology or Medicine laureates, one at a time: what was unknown, how they thought about it, and how it was confirmed. Every fact is checked against nobelprize.org.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: NOBEL_EN_HOME,
    languages: {
      en: NOBEL_EN_HOME,
      ja: NOBEL_HOME,
      "x-default": NOBEL_EN_HOME,
    },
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
  const items = NOBEL.filter((l) => NOBEL_EN[l.id]).sort(
    (a, b) => a.year - b.year,
  );
  return (
    <EnShell
      narrow
      jaHref={NOBEL_HOME}
      crumbs={[
        { href: "/en", label: "Home" },
        { label: "Nobel Prizes in Science" },
      ]}
    >
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <h1 className="m-0 text-[28px] font-black leading-tight sm:text-[32px]">
          Nobel Prizes in Science
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          One laureate per page, in three steps: what was unknown, how they
          thought about it, and how it was confirmed. Written in plain language
          for students, with sources on every page.
        </p>
        <ul className="m-0 mt-6 grid list-none gap-2.5 p-0">
          {items.map((l) => (
            <li key={l.id}>
              <Link
                href={nobelEnHref(l.id)}
                className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[#15172B] no-underline hover:border-[#1533B8]"
              >
                <span className="block text-[12px] font-black text-[#1533B8]">
                  {l.year} · {FIELD_LABEL_EN[l.field]}
                </span>
                <b className="block text-[17px]">{l.nameEn}</b>
                <span className="block text-[14px] text-[#3A3D55]">
                  {NOBEL_EN[l.id].tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-5 text-[13px] text-[#5A5D73]">
          More laureates are being added. The Japanese edition has more pages.
        </p>
      </article>
    </EnShell>
  );
}
