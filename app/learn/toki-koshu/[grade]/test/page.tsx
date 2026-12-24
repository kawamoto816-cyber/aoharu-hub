import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TokiTest, type TokiQ } from "@/components/course/TokiTest";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { TOKI_HOME, TOKI_NAME, tokiHref } from "@/lib/course/toki";
import { courseUnits, getToki, TOKI_GRADES } from "@/lib/course/tokiGrades";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { needsOf } from "@/lib/sakanobori";

// 冬期講習のたしかめテスト（2026-12-24）。問いの中身は学年のまとめテストと重なるので、検索には出さない。
export const metadata: Metadata = { title: "たしかめテスト｜アオハル冬期講習", robots: { index: false, follow: true } };
export function generateStaticParams() {
  return TOKI_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = getToki((await params).grade);
  if (!g) notFound();
  const data: Record<string, TokiQ> = {};
  for (const s of g.fuyu.sets)
    for (const u of s.units) {
      const lec = getLecture(u.id);
      if (!lec || data[u.id]) continue;
      const need = needsOf(u.id).map((n) => ({ n, info: lectureUnitInfo(n.unit) })).find((x) => x.info);
      data[u.id] = {
        name: lec.nameRuby ?? u.name,
        qs: lec.check.slice(0, 2).map((c) => [c.q, c.a, c.why]),
        ...(need ? { back: { href: `/learn/lecture/${need.n.unit}`, label: `${need.info!.group}　${need.info!.name}`, why: need.n.why } } : {}),
      };
    }
  return (
    <LearnShell narrow crumbs={[{ href: TOKI_HOME, label: TOKI_NAME }, { href: tokiHref(g.key), label: g.label }, { label: "たしかめテスト" }]}>
      <h1 className="m-0 text-[24px] font-black leading-tight">
        <Rich text={g.kids ? `${g.label}　たしかめテスト` : `${g.label}　たしかめテスト`} />
      </h1>
      <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-[#3A3D55]">
        <Rich text={g.kids ? "時間割《じかんわり》で 学《まな》んだ 単元《たんげん》から、1問《もん》ずつ 出《で》ます。" : "時間割で学んだ単元から、1問ずつ出ます。"} />
      </p>
      <TokiTest grade={g.fuyu.key} data={data} fallback={courseUnits(g.fuyu, g.sample).map((u) => u.id)} kids={g.kids} />
    </LearnShell>
  );
}
