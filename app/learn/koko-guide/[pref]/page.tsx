import { seasonOgImages } from "@/lib/season/og";
import { SeasonLand } from "@/components/season/SeasonLand";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { KOKO } from "@/lib/koko";
import { getKokoPref } from "@/lib/exam/koko";
import { TOC_LIVE } from "@/lib/toc/flags";
import { KOKO_GUIDES, findKokoGuide, type KokoGuideRow } from "@/lib/koko/guide";
import { DaysLeft } from "@/components/season/DaysLeft";
import { kokoExamOf } from "@/lib/season/countdown";
import { KOKO_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/koko-guide/<県>：公立高校入試の県別ガイド（2026-12-16 戦略キュー S31）。公式の実施要綱で確かめた項目だけ。
// 新しい見た目のページなので、本番で目で確かめるまで検索には出さない（noindex・robots・どこからもリンクしない）。

export function generateStaticParams() {
  return KOKO_GUIDES.map((g) => ({ pref: g.id }));
}
export const dynamicParams = false;

type P = { params: Promise<{ pref: string }> };
const fmt = (d: string) => `${+d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8, 10)}日`;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = findKokoGuide((await params).pref);
  if (!g) return {};
  const url = `https://app.bluespring.co.jp/learn/koko-guide/${g.id}`;
  const title = `${g.pref}の公立高校入試 2027年（令和9年度）の日程・教科・配点｜アオハルラーン`;
  const description = `${g.pref}の公立高校入試 ${g.year}の日程、学力検査の教科と時間、調査書と点の合わせ方を、教育委員会の実施要綱から整理しました。出典つき（${fmt(g.checked)}に確認）。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("koko-guide", title) }, robots: seasonRobots(KOKO_PUBLIC) };
}

function Table({ title, rows }: { title: string; rows: KokoGuideRow[] }) {
  return (
    <section className="mt-8">
      <h2 className="m-0 text-[19px] font-black">{title}</h2>
      <dl className="m-0 mt-3 grid gap-2">
        {rows.map((r) => (
          <div key={r.label} className="rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5">
            <dt className="text-[12.5px] font-black text-[#1533B8]">{r.label}</dt>
            <dd className="m-0 mt-0.5 text-[14.5px] leading-relaxed">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default async function KokoGuidePage({ params }: P) {
  const g = findKokoGuide((await params).pref);
  if (!g) notFound();
  const exams = KOKO.filter((e) => e.univ === g.kokoUniv);
  const latest = exams.map((e) => e.year).sort().at(-1);
  const kakomon = exams.filter((e) => e.year === latest);
  const exam = kokoExamOf(g.id);
  const moshi = TOC_LIVE.kokoPrefMoshi ? getKokoPref(g.id) : undefined;
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/koko-guide", label: "公立高校入試ガイド" }, { label: g.pref }]}>
      <SeasonLand event="koko_guide_view" id={g.id} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">公立高校入試ガイド</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        {g.pref}の公立高校入試
        <span className="block text-[17px]">{g.year}の日程・教科・調査書</span>
      </h1>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-[#3A3D55]">{g.lead}</p>
      <p className="m-0 mt-2 text-[12.5px] text-[#3A3D55]">公式の資料で確かめた日：{fmt(g.checked)}</p>
      {exam && (
        <p className="m-0 mt-3 flex flex-wrap items-center gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2.5 text-[14px] font-black">
          <span>
            {exam.name}：{exam.dateText}
          </span>
          <DaysLeft date={exam.date} className="rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-2.5 py-0.5 text-[13px]" />
        </p>
      )}

      <Table title="日程" rows={g.schedule} />
      <Table title="学力検査" rows={g.exam} />
      <Table title="調査書と点の合わせ方" rows={g.report} />

      <section className="mt-8 rounded-[14px] bg-[#FFFBE6] px-4 py-3 text-[13.5px] leading-relaxed">
        <p className="m-0 font-black">注意</p>
        <ul className="m-0 mt-1 grid gap-1 pl-5">
          {[...g.notes, ...g.unchecked].map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      {kakomon.length > 0 && (
        <section className="mt-8">
          <h2 className="m-0 text-[19px] font-black">過去問チャレンジ（{latest}）</h2>
          <p className="m-0 mt-1 text-[13px] text-[#3A3D55]">教育委員会が公開している問題を見ながら、時間を計って解き、答えを入れて採点します（無料）。</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {kakomon.map((e) => (
              <li key={e.id}>
                <Link href={`/learn/koko-nyushi/${e.id}`} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[#15172B] no-underline">
                  <span>
                    <b className="block text-[15px]">{e.subject}</b>
                    <span className="text-[12px] text-[#5A5D75]">{e.minutes}分・{e.total}点</span>
                  </span>
                  <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {moshi && (
        <section className="mt-6">
          <Link href={`/learn/koko-moshi/${moshi.slug}`} className="flex min-h-[56px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[#15172B] no-underline">
            <span>
              <b className="block text-[15px]">{g.pref}の入試の型の模試（5教科）</b>
              <span className="text-[12px] text-[#5A5D75]">時間・満点・大問の並びを寄せたオリジナル問題です（公式の問題ではありません）</span>
            </span>
            <span aria-hidden="true" className="font-black text-[#1533B8]">→</span>
          </Link>
        </section>
      )}
      <section className="mt-6">
        <Link href="/learn/teiki" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>苦手な単元を、テストの日から逆算して進める</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <nav aria-label="ほかのページ" className="mt-3 grid gap-2">
        <Link href="/learn/nyushi-matome" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>高校入試の総まとめ（中学3年間・5教科の要点）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/test-maker/chu3" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>中3の範囲テストメーカー（単元をえらんで確認テストを印刷）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/gakunen/chu3" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>中3の総復習（5教科のまとめ・まとめテスト・プリント）</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/learn/koko-guide" className="inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
          ほかの都道府県の日程と配点
        </Link>
      </nav>

      <section className="mt-8">
        <h2 className="m-0 text-[14px] font-black text-[#3A3D55]">出典</h2>
        <ul className="m-0 mt-2 grid gap-1.5 pl-5 text-[12.5px] leading-relaxed">
          {g.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </LearnShell>
  );
}
