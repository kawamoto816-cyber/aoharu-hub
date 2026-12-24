import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeworkSet, type HwItem } from "@/components/course/HomeworkSet";
import { LearnShell } from "@/components/learn/LearnShell";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { Worksheet } from "@/components/worksheet/Sheet";
import { getMatsu, MATSU_HOME, matsuHref, matsuPrintHref } from "@/lib/course/matsu";
import { courseUnits } from "@/lib/course/tokiGrades";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { GAKUNENMATSU_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { buildCloze } from "@/lib/worksheet/cloze";

// /learn/gakunenmatsu/<学年>/print：学年末の対策プリントセット（2026-12-25）。冬休みの宿題セットと同じ部品。?c=<コース>
const SITE = "https://app.bluespring.co.jp";
type P = { params: Promise<{ grade: string }>; searchParams: Promise<{ c?: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = getMatsu((await params).grade);
  if (!m) return {};
  const url = `${SITE}${matsuPrintHref(m.g.key)}`;
  const title = `${m.g.label} 学年末テスト対策プリントセット（無料・表紙と答えつき）｜アオハルラーン`;
  const description = `${m.g.long}の学年末の復習プリントを、1回で印刷できます。単元をえらぶと、表紙・穴うめと確認の問いのプリント・答えがそろいます。無料・登録なし。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, robots: seasonRobots(GAKUNENMATSU_PUBLIC) };
}

export default async function Page({ params, searchParams }: P) {
  const m = getMatsu((await params).grade);
  if (!m) notFound();
  const { g } = m;
  const { c } = await searchParams;
  const course = m.courses.find((x) => x.key === c) ?? m.sample;
  const items: HwItem[] = courseUnits(g.fuyu, course).flatMap((u) => {
    const lec = getLecture(u.id);
    if (!lec) return [];
    const info = lectureUnitInfo(u.id);
    const p = { lec, name: u.name, label: info ? `${info.level}・${info.subject}` : "", kids: g.kids, cloze: buildCloze(lec), bare: true };
    return [{ id: u.id, name: u.name, kyoka: u.kyoka, q: <Worksheet key="q" {...p} part="q" />, a: <Worksheet key="a" {...p} part="a" /> }];
  });
  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black no-underline ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
  return (
    <LearnShell narrow printWide crumbs={[{ href: MATSU_HOME, label: "学年末テスト対策" }, { href: matsuHref(g.key), label: g.label }, { label: "プリントセット" }]}>
      <SeasonLand event="matsu_set_view" id={g.key} />
      <div className="print:hidden">
        <h1 className="m-0 text-[26px] font-black leading-tight">{g.label} 対策プリントセット</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">単元をえらんで、ボタンを1回。表紙、プリント、答えがそろって印刷できます。学校・塾・家庭で、無料で使えます。</p>
        <nav aria-label="範囲" className="mt-4 flex flex-wrap gap-1.5">
          {m.courses.map((x) => (
            <Link key={x.key} href={`${matsuPrintHref(g.key)}?c=${x.key}`} aria-current={x.key === course.key ? "page" : undefined} className={chip(x.key === course.key)}>{x.name.replace("コース", "")}</Link>
          ))}
        </nav>
        <h2 className="m-0 mt-6 text-[17px] font-black">単元をえらぶ</h2>
      </div>
      <HomeworkSet key={`${g.key}-${course.key}`} title="学年末のまとめ" items={items} gradeLabel={g.label} gradeKey={`matsu-${g.key}`} qr={<QrCode key="qr" url={`${SITE}${matsuHref(g.key)}`} size={72} label="学年末テスト対策のページの QR コード" />} />
    </LearnShell>
  );
}
