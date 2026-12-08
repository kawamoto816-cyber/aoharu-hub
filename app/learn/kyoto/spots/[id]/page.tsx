import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KyotoSpotPage } from "@/components/kyoto/KyotoSpotPage";
import { LearnShell } from "@/components/learn/LearnShell";
import Link from "next/link";
import { KYOTO_HOME, KYOTO_SPOTS, getKyotoSpot } from "@/lib/kyoto";
import { KYOTO_EN, kyotoEnHref } from "@/lib/kyoto/en";

// /learn/kyoto/spots/<id>: 京都観光の技法の寺社ページ。試作のあいだは検索にのせない（noindex）。

export function generateStaticParams() {
  return KYOTO_SPOTS.map((s) => ({ id: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = getKyotoSpot(id);
  if (!s) return {};
  return {
    title: `${s.name}の見方｜京都観光の技法｜アオハルラーン`,
    description: s.hitokoto,
    robots: { index: false, follow: false },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = getKyotoSpot(id);
  if (!s) notFound();
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/learn", label: "まなぶ" },
        { href: KYOTO_HOME, label: "京都観光の技法" },
        { label: s.name },
      ]}
    >
      <KyotoSpotPage s={s} />
      {KYOTO_EN[s.id] ? (
        <p className="m-0 mt-6 text-[13px]">
          <Link
            href={kyotoEnHref(s.id)}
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
