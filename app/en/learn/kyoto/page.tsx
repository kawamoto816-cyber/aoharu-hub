import type { Metadata } from "next";
import Link from "next/link";
import { EnShell } from "@/components/en/EnShell";
import { KYOTO_HOME, KYOTO_SPOTS } from "@/lib/kyoto";
import {
  KIND_LABEL_EN,
  KYOTO_EN,
  KYOTO_EN_HOME,
  kyotoEnHref,
} from "@/lib/kyoto/en";

// /en/learn/kyoto: 京都観光の技法の英語版の入口。英語の文がある寺社だけならべる。

const TITLE = "Kyoto, with a trained eye: temples and shrines | Aoharu Learn";
const DESC =
  "One temple, shrine or castle per page: what to look at, the stories behind it, and why it is valued. Every fact is checked against official and public sources, which are listed on each page.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: KYOTO_EN_HOME,
    languages: { en: KYOTO_EN_HOME, "x-default": KYOTO_EN_HOME },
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
  const items = KYOTO_SPOTS.filter((s) => KYOTO_EN[s.id]);
  return (
    <EnShell
      narrow
      jaHref={KYOTO_HOME}
      crumbs={[
        { href: "/en", label: "Home" },
        { label: "Kyoto, with a trained eye" },
      ]}
    >
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <h1 className="m-0 text-[28px] font-black leading-tight sm:text-[32px]">
          Kyoto, with a trained eye
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#B8892E] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          One place per page: what to look at, the stories behind it, and why it
          is valued. Written in plain language, with sources on every page.
        </p>
        <ul className="m-0 mt-6 grid list-none gap-2.5 p-0">
          {items.map((s) => (
            <li key={s.id}>
              <Link
                href={kyotoEnHref(s.id)}
                className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-3 text-[#15172B] no-underline hover:border-[#B8892E]"
              >
                <span className="block text-[12px] font-black text-[#8A6418]">
                  {KIND_LABEL_EN[s.kind]}
                </span>
                <b className="block text-[17px]">{KYOTO_EN[s.id].name}</b>
                <span className="block text-[14px] text-[#3A3D55]">
                  {KYOTO_EN[s.id].tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-5 text-[13px] text-[#5A5D73]">
          More places are being added. The Japanese edition has more pages.
          Admission fees and opening hours are not listed; please check each
          official page.
        </p>
      </article>
    </EnShell>
  );
}
