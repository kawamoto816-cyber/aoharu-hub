import type { Metadata } from "next";
import { LearnShell } from "@/components/learn/LearnShell";
import { HaruPlanner, type HaruGrade } from "@/components/course/HaruPlanner";
import { bookOf } from "@/lib/lecture/book";
import { KYOKA, type KyokaKey, type Level } from "@/lib/learn/kyoka";
import { needsOf } from "@/lib/sakanobori";
import type { HaruUnit } from "@/lib/course/haru";

// /learn/haru：春のさかのぼりコース（2026-12-16 戦略キュー S34）。新しい学年の前に、前の学年の算数・数学と英語を14日で。
// 単元＝新しい学年の単元の「前に必要な単元」（lib/sakanobori の needsOf）のうち、前の学年のもの（教科書の順）。
// 新しいページなので、本番で目で確かめるまで検索には出さない（noindex・robots・サイトマップに入れない）。

export const metadata: Metadata = {
  title: "春のさかのぼりコース（確認用）｜アオハルラーン",
  robots: { index: false, follow: false },
};

type Side = { level: Level; ch: (title: string) => boolean };
const SPEC: { key: string; label: string; parts: { kyoka: KyokaKey; from: Side; to: Side }[] }[] = [
  { key: "e6", label: "小6になる", parts: [{ kyoka: "sugaku", from: { level: "sho", ch: (t) => t === "小5" }, to: { level: "sho", ch: (t) => t === "小6" } }] },
  {
    key: "j1",
    label: "中1になる",
    parts: [
      { kyoka: "sugaku", from: { level: "sho", ch: (t) => t === "小6" }, to: { level: "chu", ch: (t) => t === "中1" } },
      { kyoka: "eigo", from: { level: "sho", ch: (t) => t.includes("小5・6") }, to: { level: "chu", ch: (t) => t === "中1" } },
    ],
  },
  ...(["中1", "中2"] as const).map((g, i) => ({
    key: `j${i + 2}`,
    label: `中${i + 2}になる`,
    parts: (["sugaku", "eigo"] as KyokaKey[]).map((kyoka) => ({ kyoka, from: { level: "chu" as Level, ch: (t: string) => t === g }, to: { level: "chu" as Level, ch: (t: string) => t === `中${i + 2}` } })),
  })),
  {
    key: "h1",
    label: "高1になる",
    parts: [
      { kyoka: "sugaku", from: { level: "chu", ch: (t) => t === "中3" }, to: { level: "ko", ch: (t) => t === "数学Ⅰ" || t === "数学A" } },
      { kyoka: "eigo", from: { level: "chu", ch: (t) => t === "中3" }, to: { level: "ko", ch: () => true } },
    ],
  },
];

const unitsOf = (kyoka: KyokaKey, s: Side) => bookOf(kyoka, s.level)?.chapters.filter((c) => s.ch(c.title)).flatMap((c) => c.units) ?? [];

const GRADES: HaruGrade[] = SPEC.map((g) => ({
  key: g.key,
  label: g.label,
  units: g.parts.flatMap(({ kyoka, from, to }) => {
    const need = new Set(unitsOf(kyoka, to).flatMap((u) => needsOf(u.id).map((n) => n.unit)));
    const name = KYOKA.find((k) => k.key === kyoka)?.name ?? kyoka;
    return unitsOf(kyoka, from)
      .filter((u) => need.has(u.id))
      .map((u): HaruUnit => ({ id: u.id, name: u.name, kyoka: name }));
  }),
})).filter((g) => g.units.length > 0);

export default function HaruPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "春のさかのぼりコース" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">コース</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">春のさかのぼりコース</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">
        新しい学年の単元を学ぶ前に、その前に必要な前の学年の単元を、14日でたしかめます。毎日1〜2単元を「ためす → わかる → 教える」で進めて、7日目と14日目は単元模試でまとめて解きます。
      </p>
      <HaruPlanner grades={GRADES} />
    </LearnShell>
  );
}
