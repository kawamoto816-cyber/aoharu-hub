import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { PrintButton } from "@/components/station/PrintButton";
import { SeasonLand } from "@/components/season/SeasonLand";
import { Worksheet } from "@/components/worksheet/Sheet";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { MATOME_SETS, getMatomeSet } from "@/lib/matome/sets";
import { buildCloze } from "@/lib/worksheet/cloze";

// /learn/worksheet/set/<set>/print：その学年・科目のプリントを全部つなげた、印刷用のページ（2026-12-19 流入づくり 第4便 I3）。
// 中身は単元ごとのプリントと同じなので、検索には出さない（noindex。canonical はプリント集のページ）。
// 印刷すると、単元ごとに「問題の紙 → 答えの紙」の順で出る。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return MATOME_SETS.map((s) => ({ set: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }): Promise<Metadata> {
  const set = getMatomeSet((await params).set);
  if (!set) return {};
  return { title: `${set.name}のプリントをまとめて印刷（全${set.units.length}枚）｜アオハルラーン`, robots: { index: false, follow: true }, alternates: { canonical: `${SITE}/learn/worksheet/set/${set.id}` } };
}

export default async function Page({ params }: { params: Promise<{ set: string }> }) {
  const set = getMatomeSet((await params).set);
  if (!set) notFound();
  const kids = set.level === "sho";
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/worksheet", label: "プリント" }, { href: `/learn/worksheet/set/${set.id}`, label: set.name }, { label: "まとめて印刷" }]}>
      <SeasonLand event="worksheet_pack_view" id={set.id} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">まとめて印刷</p>
        <h1 className="m-0 mt-1 text-[24px] font-black leading-tight">{set.name}のプリント（全{set.units.length}枚）</h1>
        <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">
          下のボタンで、{set.units.length}単元のプリントを1回で印刷できます。単元ごとに「問題の紙 → 答えの紙」の順に出ます。必要な単元だけ刷りたいときは、印刷の画面でページをえらぶか、
          <Link href={`/learn/worksheet/set/${set.id}`} className="font-bold text-[#1533B8] underline underline-offset-2">
            単元ごとのプリント
          </Link>
          を開いてください。
        </p>
        <PrintButton event="worksheet_pack_print" id={set.id} className="mt-3 min-h-[48px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-5 text-[15px] font-black text-[#15172B]" />
      </div>
      <div>
        {set.units.map((u) => {
          const lec = getLecture(u.id);
          if (!lec) return null;
          const info = lectureUnitInfo(u.id);
          return <Worksheet key={u.id} bare lec={lec} name={u.name} label={info ? `${info.level}・${info.subject}` : ""} kids={kids} cloze={buildCloze(lec)} />;
        })}
      </div>
    </LearnShell>
  );
}
