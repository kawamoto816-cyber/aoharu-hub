import { seasonOgImages } from "@/lib/season/og";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getLecture } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { JIGAKU_GRADES, getJigakuGrade, jigakuCount, jigakuHref } from "@/lib/jigaku";
import { matomeHref } from "@/lib/matome/sets";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";

// /learn/jigaku/<学年>：自学ノートのネタ（2026-12-19 流入づくり 第2便 G4）。小1〜小6。
// ネタ＝その学年の単元。単元の名前・ひとことの題・なぞ（mystery があれば）・ノートに書く要点の例（要点3行）を出す。新しい事実は足さない。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return JIGAKU_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const g = getJigakuGrade((await params).grade);
  if (!g) return {};
  const n = jigakuCount(g);
  const url = `${SITE}${jigakuHref(g.key)}`;
  const title = g.kids ? `小${g.n}の自学ノートのネタ ${n}こ｜教科ごとのテーマと、まとめ方の例（無料）｜アオハルラーン` : `中${g.n}の自主学習ノートのネタ ${n}こ｜教科ごとのテーマと、まとめ方の例（無料）｜アオハルラーン`;
  const description = `${g.kids ? `小学${g.n}年生の自学ノート（自主学習ノート）` : `中学${g.n}年生の自主学習ノート（自学ノート）`}のネタを、${[...new Set(g.sets.map((s) => s.subject))].join("・")}の単元から${n}こ集めました。テーマ・調べる問い・ノートに書く要点の例つき。図解のページとプリントへ進めます。登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("jigaku", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = getJigakuGrade((await params).grade);
  if (!g) notFound();
  const n = jigakuCount(g);
  const k = g.kids;
  const url = `${SITE}${jigakuHref(g.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "自学ノートのネタ", item: `${SITE}/learn/jigaku` },
      { "@type": "ListItem", position: 3, name: `${g.label}の自学ノートのネタ`, item: url },
    ],
  };
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/jigaku", label: "自学ノートのネタ" }, { label: g.label }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="jigaku_view" id={g.key} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        <Rich text={k ? "自学《じがく》ノート" : "自主学習ノート"} />
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={k ? `小${g.n}の 自学《じがく》ノートの ネタ ${n}こ` : `中${g.n}の自主学習ノートのネタ ${n}こ`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-[2] text-[#3A3D55]">
        <Rich text={k ? `小${g.n}で 習《なら》う 単元《たんげん》から、自学《じがく》ノートの テーマに なる ものを 教科《きょうか》ごとに ならべました。気《き》に なる ものを 1つ えらんで、図《ず》の ページを 読《よ》んでから まとめましょう。` : `中${g.n}で習う単元から、自主学習ノートのテーマになるものを教科ごとにならべました。気になるものを1つえらんで、図解のページを読んでからまとめましょう。社会は、地理・歴史・公民の全部の単元を出しています。`} />
      </p>

      <section className="mt-5 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4">
        <h2 className="m-0 text-[15px] font-black text-[#1533B8]">
          <Rich text={k ? "1ページの まとめ方《かた》" : "1ページのまとめ方"} />
        </h2>
        <ol className="m-0 mt-1.5 grid list-decimal gap-1 pl-5 text-[14px] leading-[2]">
          <li><Rich text={k ? "日《ひ》づけと テーマ（単元《たんげん》の 名前《なまえ》）を 書《か》く" : "日づけとテーマ（単元の名前）を書く"} /></li>
          <li><Rich text={k ? "大事《だいじ》な ことを、自分《じぶん》の ことばで 3つ 書《か》く" : "要点を、自分のことばで3つ書く"} /></li>
          <li><Rich text={k ? "まちがえやすい 所《ところ》を 1つ 書《か》く" : "まちがえやすい所を1つ書く"} /></li>
          <li><Rich text={k ? "たしかめの 問《と》いと 答《こた》えを 書《か》いて、わかった ことを ひとことで" : "確認の問いと答えを書いて、わかったことをひとことで"} /></li>
        </ol>
      </section>

      <nav aria-label="教科" className="mt-4 flex flex-wrap gap-x-3 text-[13.5px] font-bold">
        {g.sets.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
            {g.kids ? s.subject : s.name.replace(/^中学/, "")}（{s.units.length}）
          </a>
        ))}
      </nav>

      {g.sets.map((s) => (
        <section key={s.id} id={s.id} className="mt-7 scroll-mt-4">
          <h2 className="m-0 text-[19px] font-black">
            <Rich text={s.nameRuby ?? s.name} />
          </h2>
          <ol className="m-0 mt-2.5 grid list-none gap-2.5 p-0">
            {s.units.map((u, i) => {
              const lec = getLecture(u.id);
              if (!lec) return null;
              const points = pointsOf(u.id);
              return (
                <li key={u.id} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
                  <h3 className="m-0 text-[16px] font-black leading-snug">
                    <span className="mr-1.5 text-[#1533B8]">{i + 1}.</span>
                    <Rich text={lec.nameRuby ?? u.name} />
                  </h3>
                  <p className="m-0 mt-1 text-[13.5px] font-bold leading-[2] text-[#3A3D55]">
                    <Rich text={lec.title} />
                  </p>
                  {lec.mystery && (
                    <p className="m-0 mt-1.5 rounded-[10px] bg-[#E6EAFB] px-3 py-1.5 text-[13.5px] leading-[2]">
                      <span className="mr-1 text-[11.5px] font-black text-[#1533B8]"><Rich text={k ? "調《しら》べる 問《と》い" : "調べる問い"} /></span>
                      <Rich text={lec.mystery} />
                    </p>
                  )}
                  {points && (
                    <div className="mt-1.5">
                      <p className="m-0 text-[11.5px] font-black text-[#3A3D55]"><Rich text={k ? "ノートに 書《か》く 要点《ようてん》の 例《れい》" : "ノートに書く要点の例"} /></p>
                      <ol className="m-0 mt-0.5 grid list-decimal gap-0.5 pl-5 text-[14px] leading-[2]">
                        {points.map((p) => (
                          <li key={p}><Rich text={p} /></li>
                        ))}
                      </ol>
                    </div>
                  )}
                  <p className="m-0 mt-1.5 flex flex-wrap gap-x-5">
                    <Link href={`/learn/lecture/${u.id}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                      <Rich text={k ? "図《ず》で 読《よ》む" : "図解で読む"} />
                      <span aria-hidden="true">　→</span>
                    </Link>
                    <Link href={`/learn/worksheet/${u.id}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
                      プリント
                      <span aria-hidden="true">　→</span>
                    </Link>
                  </p>
                </li>
              );
            })}
          </ol>
          <Link href={matomeHref(s.id)} className="mt-2 inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">
            {s.name}のまとめ（全{s.units.length}単元の要点）
          </Link>
        </section>
      ))}

      <Link href={`/learn/gakunen/${g.key}`} className="mt-8 flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
        <span>
          <Rich text={k ? `${g.label}の 総復習《そうふくしゅう》（まとめ・まとめテスト・プリント）` : `${g.label}の総復習（まとめ・まとめテスト・プリント）`} />
        </span>
        <span aria-hidden="true">→</span>
      </Link>

      <nav aria-label="ほかの学年" className="mt-4 flex flex-wrap gap-2">
        {JIGAKU_GRADES.filter((x) => x.key !== g.key).map((x) => (
          <Link key={x.key} href={jigakuHref(x.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
            {x.label}のネタ
          </Link>
        ))}
      </nav>
    </LearnShell>
  );
}
