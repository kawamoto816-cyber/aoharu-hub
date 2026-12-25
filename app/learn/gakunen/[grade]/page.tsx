import { AfterWinter, BeforeSangakki, SangakkiSwap } from "@/components/course/UntilWinter";
import { MATSU_KEYS, matsuHref } from "@/lib/course/matsu";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { Rich } from "@/components/lecture/Rich";
import { SeasonLand } from "@/components/season/SeasonLand";
import { SendRow } from "@/components/season/SendRow";
import { GAKUNEN_GRADES, GAKUNEN_HOME, gakunenHref, gakunenName, gakunenScope, gakunenTestCount, gakunenTestHref, gakunenUnits, getGakunen } from "@/lib/gakunen";
import { jigakuHref } from "@/lib/jigaku";
import { testMakerHref } from "@/lib/testmaker";
import { getLecture } from "@/lib/lecture";
import { matomeHref, matomeTestHref, type MatomeSet } from "@/lib/matome/sets";
import { seasonOgImages } from "@/lib/season/og";
import { SEASON_PUBLIC, seasonRobots } from "@/lib/season/flags";
import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";

// /learn/gakunen/<学年>：その学年の総復習（2026-12-20 第5便 K1）。小1〜小6・中1〜中3。
// 学年のセット（教科）ごとに、まとめ・一問一答テスト・プリント・用語集への入口と、単元の一覧を出す。新しい事実は足さない。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return GAKUNEN_GRADES.map((g) => ({ grade: g.key }));
}
export const dynamicParams = false;

const checkCount = (set: MatomeSet) => set.units.reduce((a, u) => a + (getLecture(u.id)?.check.length ?? 0), 0);

export async function generateMetadata({ params }: { params: Promise<{ grade: string }> }): Promise<Metadata> {
  const g = getGakunen((await params).grade);
  if (!g) return {};
  const url = `${SITE}${gakunenHref(g.key)}`;
  const subjects = [...new Set(g.sets.map((s) => s.subject))].join("・");
  const title = `${gakunenName(g)}の総復習｜${gakunenScope(g)}のまとめ・まとめテスト・プリント（無料・印刷できる）｜アオハルラーン`;
  const description = `${gakunenName(g)}（${g.label}）の総復習に。${subjects}の全${gakunenUnits(g)}単元を、要点のまとめ・一問一答テスト・穴うめプリントでふり返れます。冬休み・学年末の復習や、テスト前の確認に。答えつき・登録なし・無料。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: seasonOgImages("gakunen", title) }, robots: seasonRobots(SEASON_PUBLIC) };
}

export default async function Page({ params }: { params: Promise<{ grade: string }> }) {
  const g = getGakunen((await params).grade);
  if (!g) notFound();
  const k = g.kids;
  const n = gakunenUnits(g);
  const tests = gakunenTestCount(g);
  const url = `${SITE}${gakunenHref(g.key)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "まなぶ", item: `${SITE}/learn` },
      { "@type": "ListItem", position: 2, name: "学年ごとの総復習", item: `${SITE}${GAKUNEN_HOME}` },
      { "@type": "ListItem", position: 3, name: `${gakunenName(g)}の総復習`, item: url },
    ],
  };
  const btn = "flex min-h-[48px] items-center justify-between gap-1.5 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 py-1.5 text-[13.5px] font-black leading-snug text-[#15172B] no-underline";
  const more = [
    { href: testMakerHref(g.key), label: k ? "範囲《はんい》テストメーカー（テストの 範囲《はんい》の 単元《たんげん》を えらんで 印刷《いんさつ》）" : "範囲テストメーカー（テスト範囲の単元をえらんで印刷）" },
    { href: jigakuHref(g.key), label: k ? `${g.label}の 自学《じがく》ノートの ネタ` : `${g.label}の自主学習ノートのネタ` },
    ...((MATSU_KEYS as readonly string[]).includes(g.key)
      ? [{ href: matsuHref(g.key), label: k ? `${g.label}の 学年《がくねん》の まとめ（0円《えん》・時間割《じかんわり》つき）` : `${g.label}の${g.key.startsWith("chu") ? "学年末テスト対策" : "学年のまとめ"}（0円・時間割つき）` }]
      : []),
    { href: `/learn/toki-koshu/${g.key}`, label: k ? `${g.label}の 冬期講習《とうきこうしゅう》（0円《えん》・14日《か》の 時間割《じかんわり》）` : `${g.label}の冬期講習（0円・14日の時間割）` },
    { href: "/learn/fuyu", label: k ? "冬休《ふゆやす》みの 学習計画《がくしゅうけいかく》メーカー（14日《か》の 計画表《けいかくひょう》）" : "冬休みの学習計画メーカー（14日の計画表）" },
    ...(g.key === "chu3"
      ? [
          { href: "/learn/nyushi-matome", label: "高校入試の総まとめ（中学3年間・5教科）" },
          { href: "/learn/koko-guide", label: "公立高校入試の県別ガイド（日程・教科・調査書）" },
          { href: "/learn/ato-nannichi", label: "入試まであと何日" },
        ]
      : []),
    ...(g.key === "sho6" || g.key === "chu3" ? [{ href: "/learn/himekuri", label: k ? "卒業《そつぎょう》までの 日《ひ》めくりカウントダウン（印刷《いんさつ》できる）" : "卒業・入試までの日めくりカウントダウン（印刷できる）" }] : []),
    ...(g.key === "sho6" ? [{ href: gakunenHref("chu1"), label: "中学《ちゅうがく》1年生《ねんせい》の 単元《たんげん》を 先《さき》に 見《み》る" }] : []),
  ];
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: GAKUNEN_HOME, label: "学年ごとの総復習" }, { label: g.label }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SeasonLand event="gakunen_view" id={g.key} />
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        <Rich text={k ? "学年《がくねん》の 総復習《そうふくしゅう》" : "学年の総復習"} />
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">
        <Rich text={k ? `${gakunenName(g).replace("小学", "小学《しょうがく》").replace("年生", "年生《ねんせい》")}の 総復習《そうふくしゅう》` : `${gakunenName(g)}の総復習（5教科）`} />
      </h1>
      <p className="m-0 mt-2 text-[15px] leading-[2] text-[#3A3D55]">
        <Rich
          text={
            k
              ? `${g.label}の 単元《たんげん》 ${n}こを、教科《きょうか》ごとに ならべました。まとめを 読《よ》む → テストで たしかめる → プリントに 書《か》く、の 順《じゅん》で ふり返《かえ》れます。どれも 無料《むりょう》で、印刷《いんさつ》も できます。`
              : `${g.label}の単元${n}こを、教科ごとに並べました。まとめを読む → テストで確かめる → プリントに書く、の順でふり返れます。どれも無料で、印刷もできます。`
          }
        />
      </p>

      <Link href={gakunenTestHref(g.key)} className="mt-4 flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2 text-[#15172B] no-underline">
        <span>
          <b className="block text-[16px]">
            <Rich text={k ? `${g.label}の まとめテスト（全《ぜん》${tests}問《もん》）` : `${g.label}の5教科まとめテスト（全${tests}問）`} />
          </b>
          <span className="text-[12.5px] text-[#3A3D55]">
            <Rich text={k ? "教科《きょうか》ごとに 5問《もん》ずつ。答《こた》えつき・印刷《いんさつ》できる" : "教科ごとに5問ずつ。答えつき・印刷できる"} />
          </span>
        </span>
        <span aria-hidden="true" className="font-black">→</span>
      </Link>

      <nav aria-label="教科" className="mt-4 flex flex-wrap gap-x-3 text-[13.5px] font-bold">
        {g.sets.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
            {k ? s.subject : s.name.replace(/^中学/, "")}（{s.units.length}）
          </a>
        ))}
      </nav>
      {!k && (
        <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">社会は、地理・歴史・公民の分野ごとです（習う学年は学校によってちがいます）。</p>
      )}

      {g.sets.map((s) => {
        const yogo = yogoOf(s).length;
        return (
          <section key={s.id} id={s.id} className="mt-7 scroll-mt-4">
            <h2 className="m-0 text-[19px] font-black">
              <Rich text={`${s.nameRuby ?? s.name}（${s.units.length}${k ? "単元《たんげん》" : "単元"}）`} />
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <Link href={matomeHref(s.id)} className={btn}>
                <span><Rich text={k ? "まとめ（要点《ようてん》）" : "まとめ（要点）"} /></span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href={matomeTestHref(s.id)} className={btn}>
                <span><Rich text={k ? `一問一答《いちもんいっとう》 ${checkCount(s)}問《もん》` : `一問一答 ${checkCount(s)}問`} /></span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href={`/learn/worksheet/set/${s.id}`} className={btn}>
                <span><Rich text={k ? `プリント ${s.units.length}まい` : `プリント ${s.units.length}枚`} /></span>
                <span aria-hidden="true">→</span>
              </Link>
              {yogo >= YOGO_MIN && (
                <Link href={yogoHref(s.id)} className={btn}>
                  <span><Rich text={k ? `用語集《ようごしゅう》 ${yogo}語《ご》` : `用語集 ${yogo}語`} /></span>
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
            <ol className="m-0 mt-2.5 grid list-none gap-0 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-0">
              {s.units.map((u, i) => {
                const lec = getLecture(u.id);
                return (
                  <li key={u.id} className={`flex items-center justify-between gap-2 px-3.5 ${i > 0 ? "border-t border-[#E4E2D8]" : ""}`}>
                    <Link href={`/learn/lecture/${u.id}`} className="inline-flex min-h-[44px] flex-1 items-center py-1.5 text-[14.5px] font-bold leading-snug text-[#15172B] no-underline">
                      <span className="mr-1.5 font-black text-[#1533B8]">{i + 1}.</span>
                      <span><Rich text={lec?.nameRuby ?? u.name} /></span>
                    </Link>
                    <Link href={`/learn/worksheet/${u.id}`} className="inline-flex min-h-[44px] shrink-0 items-center text-[12.5px] font-bold text-[#1533B8] underline underline-offset-2">
                      プリント
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}

      <section className="mt-8">
        <h2 className="m-0 text-[16px] font-black">
          <Rich text={k ? "あわせて 使《つか》える ページ" : "あわせて使えるページ"} />
        </h2>
        <ul className="m-0 mt-2 grid list-none gap-2 p-0">
          {more.map((x) => {
            const li = (
            <li key={x.href}>
              <Link href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
                <span>{x.href === "/learn/fuyu" ? <SangakkiSwap before={<Rich text={x.label} />} after={<Rich text={k ? "14日《か》の 学習計画《がくしゅうけいかく》メーカー（計画表《けいかくひょう》を 印刷《いんさつ》）" : "14日の学習計画メーカー（計画表を印刷）"} />} /> : <Rich text={x.label} />}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
            );
            return x.href.startsWith("/learn/gakunenmatsu") ? <AfterWinter key={x.href}>{li}</AfterWinter> : x.href.startsWith("/learn/toki-koshu") ? <BeforeSangakki key={x.href}>{li}</BeforeSangakki> : li;
          })}
        </ul>
      </section>

      <div className="mt-6">
        <SendRow path={gakunenHref(g.key)} text={`${gakunenName(g)}の総復習（まとめ・まとめテスト・プリント）`} place="gakunen" kids={k} />
      </div>

      <nav aria-label="ほかの学年" className="mt-6 flex flex-wrap gap-2">
        {GAKUNEN_GRADES.filter((x) => x.key !== g.key).map((x) => (
          <Link key={x.key} href={gakunenHref(x.key)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[14px] font-black text-[#15172B] no-underline">
            {x.label}
          </Link>
        ))}
      </nav>
    </LearnShell>
  );
}
