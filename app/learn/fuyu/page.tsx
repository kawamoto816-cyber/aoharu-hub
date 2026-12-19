import { QrCode } from "@/components/season/QrCode";
import { SendRow } from "@/components/season/SendRow";
import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { FuyuPlanner } from "@/components/course/FuyuPlanner";
import { FUYU_DAYS, type FuyuGrade, type FuyuSet } from "@/lib/course/fuyu";
import { MATOME_SETS, matomeHref, type MatomeSet } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/fuyu：冬休みの学習計画メーカー（2026-12-19 流入づくり F5）。
// 学年と教科をえらび、「ここまで習った」単元までを、14日で復習する計画にする。7日目と14日目は一問一答テスト。計画表は印刷できる。
// えらんだ内容は端末にだけ保存する（名前・学校は聞かない）。SEASON_PUBLIC が false のあいだは確認用（noindex）。

const SITE = "https://app.bluespring.co.jp";
const PAGE_URL = `${SITE}/learn/fuyu`;
const TITLE = `冬休みの学習計画メーカー｜学年と教科をえらんで${FUYU_DAYS}日の復習計画（無料・印刷できる）｜アオハルラーン`;
const DESCRIPTION = `学年と教科をえらぶと、12月までに習った単元を${FUYU_DAYS}日で復習する計画ができます。小学校・中学校・高校に対応。7日目と14日目は一問一答テスト。計画表は印刷できます。登録なし・無料。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL },
  robots: seasonRobots(SEASON_PUBLIC),
};

const toSet = (s: MatomeSet, label: string): FuyuSet => ({ id: s.id, label, name: s.name, units: s.units });

function buildGrades(): FuyuGrade[] {
  const out: FuyuGrade[] = [];
  const sho = MATOME_SETS.filter((s) => s.level === "sho");
  for (let n = 1; n <= 6; n++) {
    const sets = sho.filter((s) => s.group === `小${n}` || (s.group.includes("小3・4") && (n === 3 || n === 4)) || (s.group.includes("小5・6") && (n === 5 || n === 6)));
    if (sets.length) out.push({ key: `e${n}`, label: `小${n}`, byGrade: true, sets: sets.map((s) => toSet(s, s.subject)) });
  }
  const chu = MATOME_SETS.filter((s) => s.level === "chu" && s.subjectKey !== "bijutsu");
  for (let n = 1; n <= 3; n++) {
    const sets = chu.filter((s) => s.group === `中${n}` || s.subjectKey === "shakai");
    if (sets.length) out.push({ key: `j${n}`, label: `中${n}`, byGrade: true, sets: sets.map((s) => toSet(s, s.group === `中${n}` ? s.subject : s.name.replace(/^中学/, ""))) });
  }
  const ko = MATOME_SETS.filter((s) => s.level === "ko");
  if (ko.length) out.push({ key: "h", label: "高校", byGrade: false, sets: ko.map((s) => toSet(s, s.name)) });
  return out;
}

const GRADES = buildGrades();
const LEVELS = [
  { key: "sho", name: "小学校" },
  { key: "chu", name: "中学校" },
  { key: "ko", name: "高校" },
] as const;

export default function FuyuPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "冬休みの学習計画メーカー", item: PAGE_URL },
    ],
  };
  return (
    <LearnShell narrow printWide crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "冬休みの学習計画" }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">冬休み</p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">冬休みの学習計画メーカー</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
          学年と教科をえらぶと、12月までに習った単元を{FUYU_DAYS}日で復習する計画ができます。毎日の単元は図解で読んで3問でためし、7日目と14日目は一問一答テストでたしかめます。計画表は印刷できます。
        </p>
      </div>

      <FuyuPlanner grades={GRADES} qr={<QrCode url={PAGE_URL} size={64} label="冬休みの学習計画メーカーの QR コード" />} />
      <div className="mt-6">
        <SendRow path="/learn/fuyu" text={`冬休みの学習計画メーカー（${FUYU_DAYS}日の計画表）`} place="fuyu" />
      </div>
      {/* 冬休みのあとのテストへの入口（2026-12-20 第5便 N3） */}
      <nav aria-label="冬休みのあとのテストに" className="mt-3 grid gap-2 print:hidden">
        <Link href="/guide/fuyuyasumi-ake-test" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
          <span>冬休み明けのテスト（課題テスト・実力テスト）の前にやること</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/test-maker" className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
          <span>範囲テストメーカー（テスト範囲の単元で確認テストを印刷）</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>

      <section className="mt-10 print:hidden">
        <h2 className="m-0 text-[17px] font-black">使い方</h2>
        <ol className="m-0 mt-2 grid list-decimal gap-1.5 pl-5 text-[14px] leading-relaxed">
          <li>学年と教科をえらびます。教科は、いくつでもえらべます。</li>
          <li>「どこまで習った？」で、習った最後の単元をおします。そこまでの単元が、復習の範囲になります。</li>
          <li>始める日を決めて「{FUYU_DAYS}日の計画を作る」をおすと、1日ごとの単元がならびます。</li>
          <li>単元をおすと図解のページが開きます。紙で解きたいときは「プリント」から印刷できます。</li>
        </ol>
        <p className="m-0 mt-3 text-[13px] leading-relaxed text-[#3A3D55]">えらんだ内容は、この端末にだけ保存されます。名前や学校を入れる所はありません。登録なしで使えます。</p>
      </section>

      <section className="mt-8 print:hidden">
        <h2 className="m-0 text-[17px] font-black">学年・科目ごとのまとめ</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">計画を作らずに、要点だけ見たいときはこちら。単元ごとの要点3行と、まちがえやすい所をまとめています。</p>
        {LEVELS.map((l) => (
          <div key={l.key} className="mt-3">
            <h3 className="m-0 text-[13px] font-black text-[#1533B8]">{l.name}</h3>
            <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-3 gap-y-0 p-0 text-[13.5px] font-bold">
              {MATOME_SETS.filter((s) => s.level === l.key).map((s) => (
                <li key={s.id}>
                  <Link href={matomeHref(s.id)} className="inline-flex min-h-[40px] items-center text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </LearnShell>
  );
}
