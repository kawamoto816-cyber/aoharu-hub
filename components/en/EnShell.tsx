import type { ReactNode } from "react";
import Link from "next/link";
import { zen } from "@/components/landing/fonts";

// 英語のページ（/en/…）の外枠。日本語の LearnShell と同じ方眼紙の見た目で、文字だけ英語。
// 右上の「日本語」は、同じ内容の日本語のページへのリンク（jaHref）。
// html の lang はサイト全体で "ja" なので、この枠に lang="en" をつける。

const paper =
  "bg-[#F7F6F1] [background-image:linear-gradient(#E4E2D8_1px,transparent_1px),linear-gradient(90deg,#E4E2D8_1px,transparent_1px)] [background-size:28px_28px]";

export function EnShell({
  crumbs,
  children,
  narrow = false,
  jaHref,
}: {
  crumbs: { href?: string; label: string }[];
  children: ReactNode;
  narrow?: boolean;
  jaHref?: string;
}) {
  return (
    <main
      lang="en"
      className={`${zen.className} ${paper} min-h-screen flex-1 text-[#15172B]`}
    >
      <header className="border-b border-[#E4E2D8] bg-[#F7F6F1]/95">
        <div className="mx-auto flex max-w-[1100px] items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/en"
            className="flex items-center gap-2 text-[#15172B] no-underline"
          >
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-[#1533B8] text-base font-black text-white">
              A
            </span>
            <span className="whitespace-nowrap text-lg font-black">
              Aoharu Learn
            </span>
          </Link>
          <span className="flex-1" />
          {jaHref ? (
            <Link
              href={jaHref}
              hrefLang="ja"
              lang="ja"
              className="whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1 text-[13px] font-bold text-[#15172B] no-underline"
            >
              日本語
            </Link>
          ) : null}
        </div>
      </header>
      <div
        className={`mx-auto px-4 pb-16 pt-5 sm:px-6 ${narrow ? "max-w-[620px]" : "max-w-[1100px]"}`}
      >
        {crumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="-my-3 text-xs font-bold leading-none text-[#3A3D55]"
          >
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 && <span className="mx-1.5">/</span>}
                {c.href ? (
                  <Link
                    href={c.href}
                    className="inline-block py-3 text-[#3A3D55] hover:text-[#1533B8]"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className={crumbs.length > 0 ? "mt-4" : ""}>{children}</div>
        <p className="mb-0 mt-12 text-center text-xs text-[#3A3D55]">
          Aoharu Learn is made by Bluespring Inc., Japan. Facts on this page
          were checked against the sources listed above.
        </p>
      </div>
    </main>
  );
}
