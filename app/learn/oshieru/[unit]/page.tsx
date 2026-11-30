import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { OshieruPlay } from "@/components/oshieru/OshieruPlay";
import Link from "next/link";
import { OSHIERU_HOME, getOshieru } from "@/lib/oshieru";
import { oshieruAiHref } from "@/lib/oshieru/ai-lesson-home";
import { toMockScript, toPublic } from "@/lib/oshieru/public";

const SITE = "https://app.bluespring.co.jp";

// /learn/oshieru/<単元id>: オシエル（AIの生徒ハルに教える）の1回分。入口は図解レクチャーのページの「ハルに教える」。
// 2026-11-23 代表の公開OKで公開（検索に出す・サイトマップに入れる）。
// ?mock=1 で台本モード（AIなし）。誤解セットのうち、言い直しのまちがいの有無と採点の条件はクライアントに渡さない（台本モードのときだけ台本を渡す）。

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  const u = getOshieru(unit);
  const name = u?.set.topic ?? "オシエル";
  return {
    title: `${name}をAIの生徒ハルに教える｜オシエル｜アオハルラーン`,
    description: `「${name}」でまちがえているAIの生徒ハルに、自分の言葉で説明して教える練習です。登録なしでも1日1回ためせます。`,
    alternates: { canonical: `/learn/oshieru/${unit}` },
  };
}

export default async function Page({ params, searchParams }: { params: Promise<{ unit: string }>; searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { unit } = await params;
  const sp = await searchParams;
  const u = getOshieru(unit);
  if (!u) notFound();
  const pub = toPublic(u);
  const mock = sp.mock === "1";
  // 検索エンジン向けの構造化データ (学習教材・パンくず)。2026-11-30 打ち手1。ページに出ている事実だけ。
  const ldUrl = `${SITE}/learn/oshieru/${unit}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${pub.name}をAIの生徒ハルに教える（オシエル）`,
      description: `「${pub.name}」でまちがえているAIの生徒ハルに、自分の言葉で説明して教える練習。正確さ・わかりやすさ・たとえ／例・つまずきへの対応の4つで確かめる。`,
      url: ldUrl,
      inLanguage: "ja",
      learningResourceType: "説明の練習（AIの生徒に教える）",
      interactivityType: "active",
      isAccessibleForFree: true,
      audience: { "@type": "EducationalAudience", educationalRole: "student" },
      publisher: { "@type": "Organization", name: "株式会社ブルースプリング", url: SITE },
      isPartOf: { "@type": "WebSite", name: "アオハルラーン", url: `${SITE}/learn` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: "オシエル", item: `${SITE}${OSHIERU_HOME}` },
        { "@type": "ListItem", position: 3, name: pub.name, item: ldUrl },
      ],
    },
  ];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: OSHIERU_HOME, label: "オシエル" }, { label: pub.name }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">オシエル　教えてマスター{pub.label && `　${pub.label}`}</p>
      <h1 className="m-0 mt-1 text-[24px] font-black leading-tight">{pub.name}</h1>
      <p className="m-0 mb-4 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">AIの生徒ハルが、この単元でつまずいています。あなたが先生になって、わかるまで教えてあげよう。</p>
      <Link href={oshieruAiHref(unit)} className="mb-4 flex min-h-[44px] items-center justify-between rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3.5 text-[13.5px] font-black text-[#15172B] no-underline">
        <span>声で教える：オシエルAI</span>
        <span aria-hidden="true">→</span>
      </Link>
      <OshieruPlay key={mock ? "mock" : "live"} unit={pub} mock={mock} mockScript={mock ? toMockScript(u) : undefined} />
    </LearnShell>
  );
}
