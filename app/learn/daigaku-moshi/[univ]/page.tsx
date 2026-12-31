import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { SeriesBoard } from "@/components/exam/SeriesBoard";
import { assemble, examSpec, getMode, NOTICE_COMMON } from "@/lib/exam";
import { SERIES } from "@/lib/exam/series";
import { UNIV_LIST, univExamsOf } from "@/lib/exam/univ/area";
import { nijiByUniv } from "@/lib/niji";
import { KeepNote } from "@/components/plus/KeepNote";

// /learn/daigaku-moshi/<slug>: 大学別模試の、大学ごとのページ (科目 × 第1回〜第6回)。
// 組めるか (第1回のシード) は、その大学の科目だけをここで見る。

const SITE = "https://app.bluespring.co.jp";
const find = (slug: string) => UNIV_LIST.find((u) => u.slug === slug);

export function generateStaticParams() {
  return UNIV_LIST.map((u) => ({ univ: u.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ univ: string }> }): Promise<Metadata> {
  const u = find((await params).univ);
  if (!u) return {};
  const url = `${SITE}/learn/daigaku-moshi/${u.slug}`;
  const title = `${u.univ}型の模試（${u.kamoku.join("・")}）｜出題形式に寄せたオリジナル問題｜アオハルラーン`;
  const description = `${u.univ}（${u.pref}・${u.kind}）の一般選抜の時間・大問の構成に寄せた、オリジナルの予想問題です。${u.kamoku.join("・")}を第1回〜第6回とおまかせで解けます。大学の公式の問題ではありません。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function UnivMoshiPage({ params }: { params: Promise<{ univ: string }> }) {
  const u = find((await params).univ);
  if (!u) notFound();
  const s = SERIES.daigaku;
  const exams = univExamsOf(u.slug);
  const subjects = exams.map((e) => {
    const spec = examSpec(s.mode, { subject: e.key })!;
    return { key: e.key, name: e.kamoku, minutes: spec.minutes, total: spec.total, sections: spec.sections.map((d) => d.title), ok: assemble(spec, s.seedOf(1)).ok };
  });
  const niji = nijiByUniv().find((x) => x.univ === u.univ);
  const near = UNIV_LIST.filter((x) => x.area === u.area && x.slug !== u.slug);
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { href: s.path, label: s.name }, { label: u.univ }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        {s.name}・{u.kind}・{u.pref}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black sm:text-[32px]">{u.univ}型の模試</h1>
      <p className="mb-0 mt-2 max-w-[720px] text-[15px] leading-relaxed text-[#3A3D55]">科目と回をえらぶと、本番の時間で始まります。第1回〜第6回は同じ問題、おまかせは毎回ちがう組み合わせです。</p>
      {exams.length > 2 && (
        <nav aria-label="科目へ移動" className="mt-3 flex flex-wrap gap-1.5">
          {exams.map((e) => (
            <a key={e.key} href={`#${e.key}`} className="inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline">
              {e.kamoku}
            </a>
          ))}
        </nav>
      )}
      <SeriesBoard series="daigaku" subjects={subjects} />
      {niji && (
        <aside aria-label="過去問チャレンジ" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
          <p className="m-0 text-[15px] font-black">{u.univ}の過去問チャレンジ（{niji.exams.length}科目）</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">本物の2次試験を、大学のページの問題で時間を計って解き、設問ごとに自己採点します。</p>
          <Link href="/learn/niji" className="mt-2 inline-flex min-h-[40px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] no-underline">
            過去問チャレンジを開く →
          </Link>
        </aside>
      )}
      <section aria-labelledby="univ-basis" className="mt-6 max-w-[720px]">
        <h2 id="univ-basis" className="m-0 text-[16px] font-black">
          この型の形式と、もとにした資料
        </h2>
        <div className="mt-2 grid gap-2">
          {exams.map((e) => (
            <details key={e.key} className="rounded-[12px] border-[1.5px] border-[#E4E2D8] bg-white px-3 text-[13px] leading-relaxed">
              <summary className="min-h-[44px] cursor-pointer py-3 text-[13.5px] font-black">
                {e.kamoku}（{e.minutes}分）
              </summary>
              <p className="m-0 pb-2 text-[#3A3D55]">{e.format}</p>
              <p className="m-0 pb-3 text-[#5A5D73]">{e.basis}</p>
            </details>
          ))}
        </div>
      </section>
      <aside aria-label="ご注意" className="mt-6 max-w-[720px] rounded-[14px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-4 text-[12.5px] leading-relaxed text-[#3A3D55]">
        <p className="m-0 font-black text-[#15172B]">ご注意</p>
        <p className="m-0 mt-1">{getMode(s.mode)!.notice}</p>
        <p className="m-0 mt-1">{NOTICE_COMMON}</p>
        <p className="m-0 mt-1">登録なしでは1回分、無料登録すると何回でも解けます。<KeepNote what="結果" before="結果はこの端末の中に保存します" k="aoharu.exam.results.v1" /></p>
      </aside>
      <nav aria-label="ほかの大学" className="mt-6">
        <p className="m-0 text-[15px] font-black">{u.area}のほかの大学</p>
        <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
          {near.map((x) => (
            <li key={x.slug}>
              <Link href={`${s.path}/${x.slug}`} prefetch={false} className="inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#C9C6B8] bg-white px-3 text-[13px] font-bold text-[#15172B] no-underline">
                {x.univ}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={s.path} className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← すべての大学からえらぶ
        </Link>
      </nav>
    </LearnShell>
  );
}
