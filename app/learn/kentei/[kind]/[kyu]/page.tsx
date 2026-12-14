import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { hasSugakuKoTest } from "@/lib/kentei/test";
import { KENTEI_KINDS, KENTEI_LEVELS, KENTEI_NOTE, calcRange, findKentei, kenteiLevels } from "@/lib/kentei";
import { GRADES as KANJI_GRADES } from "@/lib/kanji";
import { STEPS as SANSU_STEPS } from "@/lib/sansu/steps";
import { STEPS as MATH_STEPS, UNITS as MATH_UNITS } from "@/lib/math/steps";

// /learn/kentei/[kind]/[kyu]: 級の範囲に合わせた練習の道すじ。協会の公式の教材ではない。過去問は載せない。

const SITE = "https://app.bluespring.co.jp";

export function generateStaticParams() {
  return KENTEI_LEVELS.map((l) => ({ kind: l.kind, kyu: l.kyu }));
}
export const dynamicParams = false;

type P = { params: Promise<{ kind: string; kyu: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { kind, kyu } = await params;
  const l = findKentei(kind, kyu);
  if (!l) return {};
  const K = KENTEI_KINDS[l.kind];
  const head = l.kind === "sugaku" ? l.name : `${K.name}${l.name}`;
  const url = `${SITE}/learn/kentei/${l.kind}/${l.kyu}`;
  const title = `${head}の範囲の練習｜${l.meyasu}｜無料｜アオハルOS`;
  const description = `${head}の範囲（${l.meyasu}）に合わせて、無料の教材を並べました。${l.scope}協会の公式の教材ではありません。登録なしで使えます。`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

const card = "block rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[#15172B] no-underline shadow-[0_3px_0_#15172B]";

export default async function KenteiLevelPage({ params }: P) {
  const { kind, kyu } = await params;
  const l = findKentei(kind, kyu);
  if (!l) notFound();
  const K = KENTEI_KINDS[l.kind];
  const head = l.kind === "sugaku" ? l.name : `${K.name}${l.name}`;
  const siblings = kenteiLevels(l.kind);
  const kanjiGrades = l.kanjiUpTo ? KANJI_GRADES.filter((x) => x.g <= l.kanjiUpTo!) : [];
  const sansu = l.sansuUpTo ? SANSU_STEPS.filter((s) => s.grade <= l.sansuUpTo!) : [];
  const mathUnits = l.mathGrades ? MATH_UNITS.filter((u) => l.mathGrades!.includes(u.grade)) : [];
  return (
    <LearnShell crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kentei", label: "検定の級に合わせた練習" }, { label: `${head}の範囲` }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">AOHARU LEARN　{K.name}</p>
      <h1 className="m-0 mt-1 text-[26px] font-black sm:text-[32px]">{head}の範囲の練習</h1>
      <p className="m-0 mt-2 text-[15px] font-bold">目安：{l.meyasu}</p>
      <p className="mb-0 mt-1 max-w-[720px] text-[15px] leading-relaxed text-[#3A3D55]">{l.scope}</p>

      {((l.kind !== "sugaku" && !l.noTest) || calcRange(l) || hasSugakuKoTest(l)) && (
        <a href={`/learn/kentei/${l.kind}/${l.kyu}/test`} className="mt-4 flex min-h-[56px] max-w-[520px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2.5 text-[16px] font-black text-[#15172B] no-underline shadow-[3px_3px_0_#15172B]">
          <span>
            {l.kind === "sugaku" ? (hasSugakuKoTest(l) ? "この級の目安に合わせた練習テスト（図形・データ・証明）" : "この級の目安に合わせた計算の練習テスト") : "この級の範囲の練習テスト"}
            <span className="block text-[12.5px] font-bold text-[#3A3D55]">{l.kind === "sugaku" && !hasSugakuKoTest(l) ? "計算20問・まとめて採点" : "4択20問・すぐに採点"}。解くたびに問題が変わります</span>
          </span>
          <span aria-hidden="true">→</span>
        </a>
      )}

      {kanjiGrades.length > 0 && (
        <section className="mt-6">
          <h2 className="m-0 text-[19px] font-black">漢字を学年ごとに練習する</h2>
          <p className="m-0 mt-1 text-[13.5px] text-[#3A3D55]">カードで読みと言葉を見てから、4択で確かめます。覚えた字は、忘れかけたころにまた出てきます。</p>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {kanjiGrades.map((x) => (
              <li key={x.g} className={`rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 ${x.g === l.kanjiUpTo && !l.noTest ? "sm:col-span-2 lg:col-span-3" : ""}`}>
                <p className="m-0 text-[16px] font-black">
                  {x.g}年生の漢字<span className="ml-1.5 text-[13px] font-bold text-[#3A3D55]">{x.list.length}字</span>
                </p>
                {x.g === l.kanjiUpTo && !l.noTest ? (
                  <p className="m-0 mt-1 text-[11.5px] font-black text-[#1533B8]">この級で新しく範囲に入る字</p>
                ) : null}
                <p className="m-0 mt-1 break-all font-serif text-[15px] leading-relaxed text-[#3A3D55]">
                  {x.g === l.kanjiUpTo && !l.noTest ? x.list.map((e) => e.k).join("") : `${x.list.slice(0, 12).map((e) => e.k).join("")}…`}
                </p>
                <p className="m-0 mt-2 flex gap-3 text-[14px] font-black">
                  <a href={`/learn/kanji/play?g=${x.g}`} className="text-[#1533B8]">練習する</a>
                  <Link href={`/learn/kanji/${x.g}`} className="text-[#1533B8]">一覧を見る</Link>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sansu.length > 0 && (
        <section className="mt-6">
          <h2 className="m-0 text-[19px] font-black">計算を段ごとに練習する（小学校の算数）</h2>
          <p className="m-0 mt-1 text-[13.5px] text-[#3A3D55]">10問ずつ、その場で採点します。{l.sansuUpTo}年生までの {sansu.length} 段です。</p>
          <ol className="m-0 mt-3 grid list-none gap-1.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {sansu.map((s) => (
              <li key={s.no}>
                <Link href={`/learn/sansu/${s.no}`} className="block rounded-[10px] border border-[#15172B] bg-white px-3 py-2 text-[13.5px] text-[#15172B] no-underline">
                  <span className="mr-1.5 text-[11px] font-black text-[#1533B8]">{s.grade}年</span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {mathUnits.length > 0 && (
        <section className="mt-6">
          <h2 className="m-0 text-[19px] font-black">計算を段ごとに練習する（中学校の数学）</h2>
          <p className="m-0 mt-1 text-[13.5px] text-[#3A3D55]">問題は毎回新しく作られ、その場で採点します。</p>
          {mathUnits.map((u) => (
            <div key={u.key} className="mt-3">
              <p className="m-0 text-[14px] font-black">
                <span className="mr-1.5 text-[11px] text-[#1533B8]">{u.grade}</span>
                {u.title}
              </p>
              <ol className="m-0 mt-1.5 grid list-none gap-1.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {MATH_STEPS.filter((s) => s.no >= u.from && s.no <= u.to).map((s) => (
                  <li key={s.no}>
                    <Link href={`/learn/math/${s.no}`} className="block rounded-[10px] border border-[#15172B] bg-white px-3 py-2 text-[13.5px] text-[#15172B] no-underline">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
      )}

      {l.links.length > 0 && (
        <section className="mt-6">
          <h2 className="m-0 text-[19px] font-black">{l.kind === "eigo" ? "この順に進める" : "あわせて練習する"}</h2>
          <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {l.links.map((x, i) => (
              <li key={x.href}>
                <Link href={x.href} className={card}>
                  <span className="block text-[16px] font-black">
                    {l.kind === "eigo" && <span className="mr-1.5 text-[#1533B8]">{i + 1}</span>}
                    {x.label}
                  </span>
                  {x.note && <span className="mt-0.5 block text-[13px] text-[#3A3D55]">{x.note}</span>}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {l.gap && <p className="m-0 mt-5 max-w-[720px] rounded-[12px] border border-dashed border-[#15172B] bg-[#FFFBE6] p-3 text-[13.5px] leading-relaxed">まだ教材がない範囲：{l.gap}</p>}

      <section className="mt-8">
        <h2 className="m-0 text-[16px] font-black">ほかの級</h2>
        <p className="m-0 mt-2 flex flex-wrap gap-2 text-[14px] font-bold">
          {siblings.map((s) =>
            s.kyu === l.kyu ? (
              <span key={s.kyu} className="rounded-full bg-[#15172B] px-3 py-1 text-white">{s.name}</span>
            ) : (
              <Link key={s.kyu} href={`/learn/kentei/${s.kind}/${s.kyu}`} className="rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1 text-[#15172B] no-underline">{s.name}</Link>
            ),
          )}
        </p>
      </section>

      <section className="mt-8 max-w-[720px] text-[12px] leading-relaxed text-[#6B6E85]">
        <p className="m-0">{KENTEI_NOTE(l.kind)}</p>
        <p className="m-0 mt-1">
          出典：
          {K.src.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#1533B8]">{s.label}</a>
          ))}
        </p>
      </section>
    </LearnShell>
  );
}
