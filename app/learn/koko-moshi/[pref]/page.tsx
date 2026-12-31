import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeriesBoard } from "@/components/exam/SeriesBoard";
import { assemble, examSpec, NOTICE_COMMON } from "@/lib/exam";
import { getKokoPref, KOKO_PREFS, KOKO_SUBJECTS } from "@/lib/exam/koko";
import { SERIES } from "@/lib/exam/series";
import { KOKO } from "@/lib/koko";
import { KOKO_GUIDES } from "@/lib/koko/guide";
import { prefOf, prefTile } from "@/lib/learn/japan-tiles";
import { KOKO_PUBLIC } from "@/lib/season/flags";
import { TOC_LIVE } from "@/lib/toc/flags";
import { KeepNote } from "@/components/plus/KeepNote";

// /learn/koko-moshi/<県>: 公立高校入試模試の、県別の型 (5教科 × 第1回〜第6回)。時間・満点・大問の並びを県の入試に寄せる。
// 県の構成のデータは lib/exam/koko。問題はオリジナル (実在の入試問題ではない)。

const SITE = "https://app.bluespring.co.jp";
type P = { params: Promise<{ pref: string }> };

export function generateStaticParams() {
  return KOKO_PREFS.map((p) => ({ pref: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getKokoPref((await params).pref);
  if (!p) return {};
  const url = `${SITE}/learn/koko-moshi/${p.slug}`;
  const title = `${p.pref}の公立高校入試の型の模試（5教科）｜時間と満点を合わせたオリジナル問題｜アオハルラーン`;
  const description = `${p.pref}の公立高校入試の時間・満点（各${p.total}点）に合わせ${p.kosei === "official" ? "、大問の並びを寄せ" : ""}た、オリジナルの予想問題です。国語・数学・英語・理科・社会を第1回〜第6回とおまかせで解けます。教育委員会の公式の問題ではありません。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url }, ...(TOC_LIVE.kokoPrefMoshi ? {} : { robots: { index: false } }) };
}

export default async function KokoPrefMoshiPage({ params }: P) {
  const p = getKokoPref((await params).pref);
  if (!p) notFound();
  const s = SERIES.koko;
  const subjects = KOKO_SUBJECTS.map(([k, name]) => {
    const key = `${p.slug}-${k}`;
    const spec = examSpec(s.mode, { subject: key })!;
    return { key, name, minutes: spec.minutes, total: spec.total, sections: spec.sections.map((d) => d.title), ok: assemble(spec, s.seedOf(1)).ok };
  });
  const kakomon = KOKO.filter((e) => prefOf(e.univ) === p.pref).length;
  const guide = KOKO_PUBLIC ? KOKO_GUIDES.find((g) => g.pref === p.pref) : undefined;
  const region = prefTile(p.pref)?.region;
  const near = KOKO_PREFS.filter((x) => x.slug !== p.slug && prefTile(x.pref)?.region === region);
  const link = "mt-2 inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline";
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { href: s.path, label: s.name }, { label: p.pref }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        {s.name}・{s.target}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black sm:text-[32px]">{p.pref}の公立高校入試の型の模試</h1>
      <p className="mb-0 mt-2 max-w-[720px] text-[15px] leading-relaxed text-[#3A3D55]">教科と回をえらぶと、{p.pref}の入試と同じ時間で始まります。第1回〜第6回は同じ問題なので、友だちや先生と点数をくらべられます。おまかせは毎回ちがう組み合わせです。</p>
      {p.note && <p className="mb-0 mt-3 max-w-[720px] rounded-[12px] bg-[#FFFBE6] px-3.5 py-2.5 text-[13.5px] font-bold leading-relaxed">{p.note}</p>}
      <SeriesBoard series="koko" subjects={subjects} sumLabel="5教科" />
      {(kakomon > 0 || guide) && (
        <aside aria-label="あわせて使う" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[15px] font-black">{p.pref}の入試の準備に、あわせて使う</p>
          <div className="flex flex-wrap gap-x-2">
            {kakomon > 0 && (
              <Link href="/learn/koko-nyushi" className={link}>
                過去問チャレンジ（{kakomon}本）→
              </Link>
            )}
            {guide && (
              <Link href={`/learn/koko-guide/${guide.id}`} className={link}>
                日程・配点のガイド →
              </Link>
            )}
          </div>
        </aside>
      )}
      <section aria-labelledby="koko-basis" className="mt-6 max-w-[720px]">
        <h2 id="koko-basis" className="m-0 text-[16px] font-black">
          この型の形式と、もとにした資料
        </h2>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#3A3D55]">時間と満点：{p.source}。</p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">大問の並び：{p.koseiNote}</p>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">出題される分野や配点は、年度によって変わります。英語の聞き取りは、端末の読み上げで流れます。</p>
      </section>
      <aside aria-label="ご注意" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-[12.5px] leading-relaxed text-[#3A3D55]">
        <p className="m-0 font-black text-[#15172B]">ご注意</p>
        <p className="m-0 mt-1">{NOTICE_COMMON}</p>
        <p className="m-0 mt-1">登録なしでは1回分、無料登録すると何回でも解けます。<KeepNote what="結果" before="結果はこの端末の中に保存します" k="aoharu.exam.results.v1" /></p>
      </aside>
      <nav aria-label="ほかの都道府県" className="mt-6">
        {near.length > 0 && (
          <>
            <p className="m-0 text-[15px] font-black">{region}のほかの県</p>
            <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
              {near.map((x) => (
                <li key={x.slug}>
                  <Link href={`${s.path}/${x.slug}`} prefetch={false} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#C9C6B8] bg-white px-3.5 text-[13.5px] font-bold text-[#15172B] no-underline">
                    {x.pref}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <Link href="/learn/koko-nyushi" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← 日本地図からえらぶ
        </Link>
      </nav>
    </LearnShell>
  );
}
