import type { Metadata } from "next";
import Link from "next/link";
import { EnShell } from "@/components/en/EnShell";
import { ART_EN, ART_EN_HOME } from "@/lib/art/en";
import { KYOTO_EN, KYOTO_EN_HOME } from "@/lib/kyoto/en";
import { NOBEL_EN, NOBEL_EN_HOME } from "@/lib/nobel/en";

// /en: 英語版の入口。いまはノーベル賞（理科）だけ。京都・美術は、英語の文ができたらここに足す。

const TITLE = "Aoharu Learn (English): learn with sources, in plain language";
const DESC =
  "Short, source-checked explainers from Japan. Start with Nobel Prizes in Science, explained in three steps.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: {
    canonical: "/en",
    languages: { en: "/en", ja: "/learn", "x-default": "/en" },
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
  return (
    <EnShell narrow jaHref="/learn" crumbs={[]}>
      <article className="text-[16px] leading-[1.75] text-[#15172B]">
        <h1 className="m-0 text-[28px] font-black leading-tight sm:text-[32px]">
          Aoharu Learn
        </h1>
        <p className="m-0 mt-4 max-w-[36em] border-l-4 border-[#1533B8] py-0.5 pl-3.5 text-[17px] font-bold leading-relaxed">
          Short explainers made in Japan, written in plain language and checked
          against official sources.
        </p>
        <div className="mt-6 grid gap-3">
          <Link
            href={NOBEL_EN_HOME}
            className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-4 text-[#15172B] no-underline hover:border-[#1533B8]"
          >
            <b className="block text-[18px]">Nobel Prizes in Science</b>
            <span className="block text-[14px] text-[#3A3D55]">
              {Object.keys(NOBEL_EN).length} laureates so far. What was unknown,
              how they thought about it, how it was confirmed.
            </span>
          </Link>
          <Link
            href={KYOTO_EN_HOME}
            className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-4 text-[#15172B] no-underline hover:border-[#B8892E]"
          >
            <b className="block text-[18px]">Kyoto, with a trained eye</b>
            <span className="block text-[14px] text-[#3A3D55]">
              {Object.keys(KYOTO_EN).length} places so far. What to look at, the
              stories behind it, and why it is valued.
            </span>
          </Link>
          <Link
            href={ART_EN_HOME}
            className="block rounded-[12px] border border-[#E4E2D8] bg-white px-4 py-4 text-[#15172B] no-underline hover:border-[#8A2E4B]"
          >
            <b className="block text-[18px]">How to look at art</b>
            <span className="block text-[14px] text-[#3A3D55]">
              {Object.keys(ART_EN).length} works so far. Three things to look
              at, the stories behind each work, and why it is valued.
            </span>
          </Link>
        </div>
        <p className="m-0 mt-6 text-[13px] text-[#5A5D73]">
          The full service (school subjects for Japanese students) is in
          Japanese.
        </p>
      </article>
    </EnShell>
  );
}
