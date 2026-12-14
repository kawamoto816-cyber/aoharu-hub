import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnShell } from "@/components/learn/LearnShell";
import { KenteiTest } from "@/components/kentei/KenteiTest";
import { KENTEI_KINDS, KENTEI_LEVELS, KENTEI_NOTE, calcRange, findKentei, kenteiLevels } from "@/lib/kentei";
import { KenteiCalcTestLoader } from "@/components/kentei/KenteiCalcTestLoader";
import { buildTest, hasSugakuKoTest } from "@/lib/kentei/test";

// /learn/kentei/[kind]/[kyu]/test?seed=: 級ごとの練習テスト（4択20問）。問題はこのサイトの教材から毎回組み立てる。過去問ではない。

export function generateStaticParams() {
  return KENTEI_LEVELS.filter((l) => (l.kind !== "sugaku" && !l.noTest) || calcRange(l) || hasSugakuKoTest(l)).map((l) => ({ kind: l.kind, kyu: l.kyu }));
}

type P = { params: Promise<{ kind: string; kyu: string }>; searchParams: Promise<{ seed?: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { kind, kyu } = await params;
  const l = findKentei(kind, kyu);
  if (!l) return {};
  const K = KENTEI_KINDS[l.kind];
  const head = l.kind === "sugaku" ? l.name : `${K.name}${l.name}`;
  return {
    title: `${head}の範囲の${l.kind === "sugaku" && !hasSugakuKoTest(l) ? "計算の" : ""}練習テスト（無料・20問）｜アオハルOS`,
    description: `${head}の範囲（${l.meyasu}）に合わせた4択の練習テストです。解くたびに問題が変わります。協会の公式の問題ではありません。`,
    robots: { index: false, follow: true },
  };
}

export default async function KenteiTestPage({ params, searchParams }: P) {
  const { kind, kyu } = await params;
  const { seed: s } = await searchParams;
  const l = findKentei(kind, kyu);
  if (!l) notFound();
  if (l.kind === "sugaku" && !hasSugakuKoTest(l)) {
    const range = calcRange(l);
    if (!range) notFound();
    const levelHref = `/learn/kentei/${l.kind}/${l.kyu}`;
    return (
      <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kentei", label: "検定の級に合わせた練習" }, { href: levelHref, label: `${l.name}の範囲` }, { label: "計算の練習テスト" }]}>
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">AOHARU LEARN　数学検定・算数検定</p>
        <h1 className="m-0 mt-1 text-[22px] font-black leading-snug">{l.name}の目安に合わせた計算の練習テスト</h1>
        <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
          {l.meyasu}の計算の段から20問。ぜんぶ入れてから、まとめて採点します。解くたびに問題が変わります。図形・統計・文章題などは、このテストには入っていません。紙と鉛筆を用意してください。
        </p>
        <KenteiCalcTestLoader range={range} levelHref={levelHref} />
        <p className="m-0 mt-6 max-w-[720px] text-[12px] leading-relaxed text-[#3A3D55]">{KENTEI_NOTE(l.kind)}</p>
      </LearnShell>
    );
  }
  if (l.noTest) notFound();
  const seed = Number.isFinite(Number(s)) && Number(s) > 0 ? Math.floor(Number(s)) : Math.floor(Math.random() * 1e9) + 1;
  const t = buildTest(l, seed);
  if (!t || t.qs.length === 0) notFound();
  const K = KENTEI_KINDS[l.kind];
  const head = l.kind === "sugaku" ? l.name : `${K.name}${l.name}`;
  const kids = l.kind === "kanji" && (l.kanjiUpTo ?? 9) <= 3;
  const sib = kenteiLevels(l.kind);
  const prev = sib[sib.findIndex((x) => x.kyu === l.kyu) - 1];
  const levelHref = `/learn/kentei/${l.kind}/${l.kyu}`;
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { href: "/learn/kentei", label: "検定の級に合わせた練習" }, { href: levelHref, label: `${head}の範囲` }, { label: "練習テスト" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">AOHARU LEARN　{K.name}</p>
      <h1 className="m-0 mt-1 text-[22px] font-black leading-snug">{t.title}</h1>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
        4択で{t.qs.length}問。1問ずつ答えると、すぐに答えと説明が出ます。問題はこのサイトの教材から組み立てたもので、解くたびに変わります。
      </p>
      <KenteiTest
        key={seed}
        qs={t.qs}
        kids={kids}
        again={`${levelHref}/test?seed=${(seed % 999999937) + 7919}`}
        levelHref={levelHref}
        prevHref={prev ? `${`/learn/kentei/${prev.kind}/${prev.kyu}`}/test` : undefined}
        prevLabel={prev ? `ひとつ前の${prev.name}の練習テストへ` : undefined}
        track={{ kind: l.kind, kyu: l.kyu }}
      />
      <p className="m-0 mt-6 max-w-[720px] text-[12px] leading-relaxed text-[#3A3D55]">{KENTEI_NOTE(l.kind)}</p>
    </LearnShell>
  );
}
