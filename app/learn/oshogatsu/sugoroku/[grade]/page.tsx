import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich, noRuby } from "@/components/lecture/Rich";
import { QrCode } from "@/components/season/QrCode";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { PrintButton } from "@/components/station/PrintButton";
import { cellAt, COLS, OSHOGATSU, QUIZ_CELLS, ROWS, SPECIAL, SUGOROKU_KEYS, sugorokuHref } from "@/lib/course/oshogatsu";
import { TOKI_NAME, tokiHref } from "@/lib/course/toki";
import { courseUnits, getToki } from "@/lib/course/tokiGrades";
import { getLecture } from "@/lib/lecture";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/oshogatsu/sugoroku/<学年>：一問一答すごろく（2026-12-24）。盤1枚＋答え1枚。
// 問いは、単元の確認の問い（lec.check）のうち、マスに入る短いもの。12月までに習う目安の単元から、教科をまぜて出す。
const SITE = "https://app.bluespring.co.jp";
const LAST = COLS * ROWS - 1;

export function generateStaticParams() {
  return SUGOROKU_KEYS.map((grade) => ({ grade }));
}
export const dynamicParams = false;

type P = { params: Promise<{ grade: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = getToki((await params).grade);
  if (!g) return {};
  const url = `${SITE}${sugorokuHref(g.key)}`;
  const title = `${g.label} 一問一答すごろく（無料・印刷用・答えつき）｜お正月の学習あそび｜アオハルラーン`;
  const description = `${g.long}の学習すごろくです。A4に印刷して、サイコロをふって、止まったマスの問いに答えて進みます。12月までに習う目安の単元から${QUIZ_CELLS.length}問。答えの紙つき、無料・登録なし。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, robots: seasonRobots(SEASON_PUBLIC) };
}

interface Q {
  q: string;
  a: string;
  unit: string;
  name: string;
  kyoka: string;
}

/** 教科を順番に回しながら、単元が重ならないように QUIZ_CELLS の数だけえらぶ */
function pick(key: string): Q[] {
  const g = getToki(key)!;
  const len = (s: string) => [...noRuby(s).replace(/\s/g, "")].length;
  const wide = g.courses.find((c) => c.key === "5") ?? g.sample;
  const units = [...new Map([...courseUnits(g.fuyu, wide), ...courseUnits(g.fuyu, g.sample)].map((u) => [u.id, u])).values()];
  const by = new Map<string, Q[][]>();
  for (const u of units) {
    const qs = (getLecture(u.id)?.check ?? []).filter((c) => len(c.q) <= 34 && len(c.a) <= 20 && !/図|表の|グラフ|絵/.test(c.q)).map((c) => ({ q: c.q, a: c.a, unit: u.id, name: u.name, kyoka: u.kyoka }));
    if (qs.length) by.set(u.kyoka, [...(by.get(u.kyoka) ?? []), qs]);
  }
  const pools = [...by.values()].map((us) => {
    const out: Q[] = [];
    for (let i = 0; i < 4; i++) for (const qs of us) if (qs[i]) out.push(qs[i]);
    return out;
  });
  const res: Q[] = [];
  for (let i = 0; res.length < QUIZ_CELLS.length && i < 200; i++) {
    const q = pools[i % pools.length].shift();
    if (q) res.push(q);
  }
  return res;
}

export default async function Page({ params }: P) {
  const { grade } = await params;
  const g = getToki(grade);
  if (!g || !(SUGOROKU_KEYS as readonly string[]).includes(grade)) notFound();
  const qs = pick(grade);
  const qAt = new Map(QUIZ_CELLS.map((n, i) => [n, qs[i]]));
  const url = `${SITE}${sugorokuHref(grade)}`;
  return (
    <LearnShell narrow printWide printBare crumbs={[{ href: "/learn", label: "まなぶ" }, { href: OSHOGATSU, label: "お正月の学習あそび" }, { label: `${g.label}のすごろく` }]}>
      <SeasonLand event="oshogatsu_view" id={grade} />
      <div className="print:hidden">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">お正月の学習あそび</p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">{g.label} 一問一答すごろく</h1>
        <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">A4に2枚（すごろくと答え）。サイコロと、人数分のこまを用意してください。</p>
        <PrintButton event="sugoroku_print" id={grade} className="mt-3 min-h-[52px] w-full rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[16px] font-black text-[#15172B]" />
        <h2 className="m-0 mt-5 text-[16px] font-black">遊び方</h2>
        <ol className="m-0 mt-1 grid list-decimal gap-1 pl-5 text-[14px] leading-relaxed">
          <li>サイコロをふって、出た数だけ進む。</li>
          <li>止まったマスの問いに答える。答えの紙は、おうちの人か、次の番の人が見る。</li>
          <li>まちがえたら、答えを聞いて、もとのマスにもどる。</li>
          <li>ゴールは、ぴったりでなくても上がり。</li>
        </ol>
        <h2 className="m-0 mt-6 text-[16px] font-black">すごろくの見本</h2>
      </div>

      <section className="relative mt-3 print:mt-0">
        <div className="mb-[2mm] hidden items-end justify-between print:flex">
          <div>
            <p className="m-0 text-[10.5px]">アオハルラーン　お正月の学習あそび</p>
            <p className="m-0 text-[22px] font-black">{g.label} 一問一答すごろく</p>
            <p className="m-0 text-[10.5px]">サイコロの数だけ進む → 問いに答える → まちがえたら、もとのマスへ。ゴールは、ぴったりでなくてよい。</p>
          </div>
          <QrCode url={url} size={58} label="このページの QR コード" />
        </div>
        <div className="overflow-x-auto print:overflow-visible">
          <div className="grid min-w-[620px] border-[2.5px] border-[#15172B] bg-white print:min-w-0" style={{ gridTemplateColumns: `repeat(${COLS},minmax(0,1fr))` }}>
            {Array.from({ length: ROWS * COLS }, (_, i) => {
              const row = Math.floor(i / COLS);
              const n = cellAt(row, i % COLS);
              const q = qAt.get(n);
              const up = ROWS - 1 - row;
              const turn = n % COLS === COLS - 1 && n !== LAST;
              const arrow = n === LAST ? "" : turn ? "↑" : up % 2 === 0 ? "→" : "←";
              const bg = n === 0 || n === LAST ? "bg-[#D9341F] text-white print:bg-white print:text-[#D9341F]" : q ? "bg-white" : "bg-[#FFE45C]";
              return (
                <div key={n} className={`relative flex min-h-[122px] flex-col border border-[#15172B] p-2 print:h-[39mm] print:min-h-0 print:p-[2mm] ${bg}`}>
                  <span className="flex items-center justify-between text-[12px] font-black">
                    <span>{n === 0 ? "スタート" : n === LAST ? "ゴール" : n}</span>
                    <span aria-hidden="true">{arrow}</span>
                  </span>
                  <span className={`flex flex-1 items-center ${q ? `text-[12.5px] font-bold print:text-[10.5px] ${g.kids ? "leading-[1.9]" : "leading-[1.55]"}` : "justify-center text-center text-[14px] font-black leading-snug print:text-[13px]"}`}>
                    <span className="min-w-0">{n === 0 ? "あけまして おめでとう" : n === LAST ? "おめでとう！" : q ? <Rich text={q.q} /> : SPECIAL[n]}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <details className="mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3 print:hidden">
        <summary className="min-h-[32px] cursor-pointer text-[15px] font-black">答えを見る</summary>
        <Answers rows={QUIZ_CELLS.map((n) => [n, qAt.get(n)])} />
      </details>
      <section className="hidden print:block print:break-before-page">
        <h2 className="m-0 text-[20px] font-black">{g.label} 一問一答すごろく　答え</h2>
        <Answers rows={QUIZ_CELLS.map((n) => [n, qAt.get(n)])} />
      </section>

      <div className="mt-6 grid gap-2 print:hidden">
        <Link href={tokiHref(grade)} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>{TOKI_NAME}　{g.label}（0円・14日の時間割）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <SendRow path={sugorokuHref(grade)} text={`${g.label} 一問一答すごろく（無料・印刷用）`} place="oshogatsu" kids={g.kids} />
        <nav aria-label="ほかの学年" className="mt-2 flex flex-wrap gap-2">
          {SUGOROKU_KEYS.filter((k) => k !== grade).map((k) => (
            <Link key={k} href={sugorokuHref(k)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
              {getToki(k)!.label}
            </Link>
          ))}
        </nav>
      </div>
    </LearnShell>
  );
}

function Answers({ rows }: { rows: [number, Q | undefined][] }) {
  return (
    <ol className="m-0 mt-2 grid list-none gap-1.5 p-0 text-[13.5px] leading-relaxed print:text-[12px]">
      {rows.map(([n, q]) =>
        q ? (
          <li key={n} className="flex gap-2 border-b border-[#E4E2D8] pb-1">
            <span className="w-[2em] flex-none font-black text-[#1533B8]">{n}</span>
            <span className="min-w-0">
              <b><Rich text={q.a} /></b>
              <span className="ml-2 text-[12px] text-[#3A3D55] print:text-[10.5px]">
                {q.kyoka}・<Link href={`/learn/lecture/${q.unit}`} className="text-[#1533B8] underline underline-offset-2 print:text-[#15172B] print:no-underline">{q.name}</Link>
              </span>
            </span>
          </li>
        ) : null,
      )}
    </ol>
  );
}
