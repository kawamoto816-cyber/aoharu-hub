import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { KOKO } from "@/lib/koko";
import { KOKO_GUIDES, findKokoGuide, type KokoGuideRow } from "@/lib/koko/guide";

// /learn/koko-guide/<県>：公立高校入試の県別ガイド（2026-12-16 戦略キュー S31）。公式の実施要綱で確かめた項目だけ。
// 新しい見た目のページなので、本番で目で確かめるまで検索には出さない（noindex・robots・どこからもリンクしない）。

export function generateStaticParams() {
  return KOKO_GUIDES.map((g) => ({ pref: g.id }));
}
export const dynamicParams = false;

type P = { params: Promise<{ pref: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = findKokoGuide((await params).pref);
  if (!g) return {};
  return { title: `${g.pref}の公立高校入試 ${g.year}の日程と配点（確認用）｜アオハルラーン`, robots: { index: false, follow: false } };
}

const fmt = (d: string) => `${+d.slice(0, 4)}年${+d.slice(5, 7)}月${+d.slice(8, 10)}日`;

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
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/koko-nyushi", label: "公立高校入試" }, { label: g.pref }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">公立高校入試ガイド</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        {g.pref}の公立高校入試
        <span className="block text-[17px]">{g.year}の日程・教科・調査書</span>
      </h1>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-[#3A3D55]">{g.lead}</p>
      <p className="m-0 mt-2 text-[12.5px] text-[#3A3D55]">公式の資料で確かめた日：{fmt(g.checked)}</p>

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
      <section className="mt-6">
        <Link href="/learn/teiki" className="flex min-h-[48px] items-center justify-between rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[14px] font-black text-[#15172B] no-underline">
          <span>苦手な単元を、テストの日から逆算して進める</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>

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
