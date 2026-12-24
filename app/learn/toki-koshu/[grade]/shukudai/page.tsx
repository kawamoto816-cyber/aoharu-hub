import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeworkSet, type HwItem } from "@/components/course/HomeworkSet";
import { LearnShell } from "@/components/learn/LearnShell";
import { ClassroomShare } from "@/components/season/ClassroomShare";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { Worksheet } from "@/components/worksheet/Sheet";
import { shukudaiHref, TOKI_HOME, TOKI_NAME, tokiHref } from "@/lib/course/toki";
import { courseUnits, getToki, TOKI_GRADES } from "@/lib/course/tokiGrades";
import { gakunenTestHref } from "@/lib/gakunen";
import { getLecture, lectureUnitInfo } from "@/lib/lecture";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { seasonOgImages } from "@/lib/season/og";
import { buildCloze } from "@/lib/worksheet/cloze";

// /learn/toki-koshu/<学年>/shukudai：先生・塾向けの「冬休みの宿題セット」（2026-12-24）。
// 表紙（宿題の表）・プリント・答えを1回で印刷する。中身は単元ごとのプリントと同じ。?c=<コース> で教科の組み合わせを変える。
const SITE = "https://app.bluespring.co.jp";
type P = { params: Promise<{ grade: string }>; searchParams: Promise<{ c?: string; u?: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = getToki((await params).grade);
  if (!g) return {};
  const url = `${SITE}${shukudaiHref(g.key)}`;
  const name = g.key === "ko" ? "高校" : g.label;
  const title = `${name} 冬休みの宿題プリントセット（無料・表紙と答えつき）｜先生・塾の方へ｜アオハルラーン`;
  const description = `${g.long}の冬休みの宿題を、1回で印刷できます。単元をえらぶと、宿題の表（表紙）・穴うめと確認の問いのプリント・答えがそろいます。学校・塾・家庭で、無料・申込なしで使えます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("toki", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params, searchParams }: P) {
  const g = getToki((await params).grade);
  if (!g) notFound();
  const { c, u: focus } = await searchParams;
  const course = g.courses.find((x) => x.key === c) ?? g.sample;
  const name = g.key === "ko" ? "高校" : g.label;
  // プリントのページから来たとき（?u=）：その単元が範囲の目安の外でも、同じ教科なら先頭に足す
  const base = courseUnits(g.fuyu, course);
  const extra = focus && !base.some((u) => u.id === focus) ? course.sets.flatMap((id) => g.fuyu.sets.filter((s) => s.id === id).flatMap((s) => s.units.filter((u) => u.id === focus).map((u) => ({ ...u, kyoka: s.label })))) : [];
  const items: HwItem[] = [...extra, ...base].flatMap((u) => {
    const lec = getLecture(u.id);
    if (!lec) return [];
    const info = lectureUnitInfo(u.id);
    const p = { lec, name: u.name, label: info ? `${info.level}・${info.subject}` : "", kids: g.kids, cloze: buildCloze(lec), bare: true };
    return [{ id: u.id, name: u.name, kyoka: u.kyoka, q: <Worksheet key="q" {...p} part="q" />, a: <Worksheet key="a" {...p} part="a" /> }];
  });
  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 text-[14px] font-black no-underline ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
  return (
    <LearnShell narrow printWide crumbs={[{ href: TOKI_HOME, label: TOKI_NAME }, { href: tokiHref(g.key), label: name }, { label: "宿題セット" }]}>
      <SeasonLand event="shukudai_view" id={g.key} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">先生・塾の方へ</p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">{name} 冬休みの宿題セット</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
          単元をえらんで、ボタンを1回。宿題の表（表紙）、プリント、答えがそろって印刷できます。授業や家庭学習のためなら、無料・申込なしで配れます。
        </p>
        <nav aria-label="学年" className="mt-4 flex flex-wrap gap-1.5">
          {TOKI_GRADES.map((x) => (
            <Link key={x.key} href={shukudaiHref(x.key)} aria-current={x.key === g.key ? "page" : undefined} className={chip(x.key === g.key)}>{x.label}</Link>
          ))}
        </nav>
        <h2 className="m-0 mt-6 text-[17px] font-black">教科の組み合わせ</h2>
        <nav aria-label="教科の組み合わせ" className="mt-2 flex flex-wrap gap-1.5">
          {g.courses.map((x) => (
            <Link key={x.key} href={`${shukudaiHref(g.key)}?c=${x.key}`} aria-current={x.key === course.key ? "page" : undefined} className={chip(x.key === course.key)}>{x.name.replace("コース", "")}</Link>
          ))}
        </nav>
        <h2 className="m-0 mt-6 text-[17px] font-black">単元をえらぶ</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{g.key === "ko" ? "科目の全単元から、習った所だけを残してください。" : "12月までに習う目安の単元です。学校の進み方に合わせて、足したり外したりしてください。"}</p>
      </div>
      <HomeworkSet key={`${g.key}-${course.key}`} focus={focus} items={items} gradeLabel={name} gradeKey={g.key} qr={<QrCode key="qr" url={`${SITE}${tokiHref(g.key)}`} size={72} label="冬期講習のページの QR コード" />} />
      <div className="mt-6 grid gap-2 print:hidden">
        <ClassroomShare path={tokiHref(g.key)} place="shukudai" />
        {[
          { href: tokiHref(g.key), label: `${name}の14日の時間割（出席らんつき・1枚）` },
          ...(g.key === "ko" ? [] : [{ href: gakunenTestHref(g.key), label: "学年のまとめテスト（印刷できます）" }]),
          { href: "/learn/test-maker", label: "範囲テストメーカー（冬休み明けの確認テストに）" },
          { href: "/learn/sensei#riyo", label: "使い方の決まり（出典を書けば自由に配れます）" },
        ].map((x) => (
          <Link key={x.href} href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
            <span>{x.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </LearnShell>
  );
}
