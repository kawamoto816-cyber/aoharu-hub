import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { SenseiPanel } from "@/components/lecture/sensei/SenseiPanel";

// /learn/lecture/<単元id>/sensei：先生向けパネル（2026-12-17 戦略キュー S51）。
// 印刷（確認の問いを1枚に）・見せる（1問ずつ大きく）・配る（単元ページのリンク）。ログインなし、何も保存しない。
// 確認用の別ルート：noindex・canonical はいまの単元ページ・robots で止める・サイトマップに入れない・どこからもリンクしない。
// 単元は開かれたときに作る（generateStaticParams なし）。

const SITE = "https://app.bluespring.co.jp";

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const { unit } = await params;
  if (!getLecture(unit)) return {};
  const name = lectureUnitInfo(unit)?.name ?? unit;
  return {
    title: `${name}（先生向け）｜図解レクチャー｜アオハルラーン`,
    robots: { index: false, follow: false },
    alternates: { canonical: `${SITE}/learn/lecture/${unit}` },
  };
}

export default async function Page({ params }: { params: Promise<{ unit: string }> }) {
  const { unit } = await params;
  const lec = getLecture(unit);
  if (!lec) notFound();
  const info = lectureUnitInfo(unit);
  const name = info?.name ?? unit;
  const group = info ? `${info.level}・${info.subject}` : "";
  const url = `${SITE}/learn/lecture/${unit}`;
  return (
    <main className="mx-auto max-w-[760px] bg-[#FBFAF4] px-4 pb-16 pt-6 text-[#15172B] print:max-w-none print:bg-white print:px-0 print:pt-0">
      <div className="print:hidden">
        <p className="m-0 text-[12px] font-black tracking-wider text-[#1533B8]">先生向け</p>
        <h1 className="m-0 mt-1 text-[22px] font-black">{name}</h1>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
          授業で使えるように、この単元の確認の問いを印刷したり、教室で1問ずつ見せたりできます。登録はいりません。生徒の名前や答えは、どこにも送らず保存もしません。
        </p>
        <Link href={`/learn/lecture/${unit}`} className="mt-2 inline-block text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          単元のページを開く
        </Link>
      </div>
      <div className="mt-5 print:mt-0">
        <SenseiPanel unit={unit} name={name} group={group} checks={lec.check} url={url} />
      </div>
    </main>
  );
}
