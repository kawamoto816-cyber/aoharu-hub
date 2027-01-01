import type { UnivExam } from "./types";
import { CHUKEN_U } from "./chuken-shi";
import { U_AOYAMA_SUGAKU_BUN } from "./aoyama-sugaku-bun";
import { U_HOSEI_SUGAKU_BUN } from "./hosei-sugaku-bun";
import { U_MEIJI_SUGAKU_BUN } from "./meiji-sugaku-bun";
import { U_RIKKYO_SUGAKU_BUN } from "./rikkyo-sugaku-bun";
import { U_KANKAN_SUGAKU_BUN } from "./kankan-sugaku-bun";
import { TASU_SHO } from "./sugaku-tasu-2027";

// 産近甲龍・日東駒専・成成明学などの 数学（文系）の型 (2026-12-29)。関関同立・MARCH の型のために書き下ろした、答えの数を書く大問を組み合わせる。
// 試験時間を確かめた資料は chuken-shi.ts に書いた。どの大学も大問の数・分野・配点・解答方式は目安。

const ALL = [...U_KANKAN_SUGAKU_BUN, U_MEIJI_SUGAKU_BUN, U_AOYAMA_SUGAKU_BUN, U_RIKKYO_SUGAKU_BUN, U_HOSEI_SUGAKU_BUN];
/** 問いの数が n で、答えの数を書く問いだけの題。同じ題は1つだけ */
const pick = (n: number, tags: RegExp, title: RegExp) => {
  const seen = new Set<string>();
  return ALL.flatMap((e) => e.pool).filter((p) => {
    const t = (p.section.title ?? "").replace(/^第\d+問　/, "");
    return tags.test(p.tag) && title.test(t) && p.section.questions.length === n && p.section.questions.every((q) => q.type === "C" && q.answer.kind === "num") && !seen.has(t) && !!seen.add(t);
  });
};
const DAI = [
  { t: "小問集合", n: 5, p: 40, xs: pick(5, /./, /小問集合/) },
  { t: "二次関数・図形・確率", n: 4, p: 30, xs: pick(4, /./, /二次関数|図形|確率|四角形|円と直線|三角形の面積比|反復試行|席の決め方/) },
  { t: "微分積分・数列・指数対数", n: 4, p: 30, xs: pick(4, /./, /微分|3次関数|数列|指数/) },
];

export const CHUKEN_SUGAKU: UnivExam[] = CHUKEN_U.filter((u) => !u.noMath).map((u, ui) => {
  const key = `${u.slug}-sugaku-bun`;
  // 数学Ⅰ・Ⅱ・A だけの大学では、数列・ベクトルの題をのぞく
  const dai = u.noB ? DAI.map((d) => ({ ...d, t: d.t.replace("・数列", ""), xs: d.xs.filter((p) => !p.section.questions.some((q) => /-(b|c)-/.test(q.unit ?? "")) && !/数列|ベクトル/.test(JSON.stringify(p.section))) })) : DAI;
  const time = u.checked && /^\d+分/.test(u.checked) ? u.checked : null;
  return {
    key, univ: u.univ, kamoku: "数学（文系）", tier: u.tier ?? "産近甲龍・日東駒専など", order: u.order,
    basis: `${u.how}の${u.mathOnly ? "" : "選択科目 "}数学（数学Ⅲをふくまない範囲）の傾向を参考（${time ? `${time}。` : "試験時間は目安。"}大問の数・分野・配点・解答方式は目安。本番の形式は、大学の入試要項と過去問で確かめてください）`,
    format: `大問3題・${u.min ?? 60}分${time ? "" : "（目安）"}・100点（目安）。${dai.map((d) => d.t).join("、")}。自動で採点できるように、答えの数を書く形にそろえた（本番には、マーク式や、途中の過程を書く問題がある大学・学部もある）。`,
    minutes: u.min ?? 60,
    groups: u.noB ? ["数学Ⅰ", "数学A", "数学Ⅱ"] : ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学C"],
    sections: dai.map((d, i) => ({ title: `第${i + 1}問　${d.t}`, lead: "次の空欄にあてはまる数を答えよ。", count: [d.n, d.n] as [number, number], mix: [0.3, 0.4, 0.3] as [number, number, number], points: d.p, prefer: "material" as const, poolTag: `${key}:${i + 1}` })),
    pool: dai.flatMap((d, i) => {
      const at = (ui * 2) % d.xs.length;
      // 2027-01-02：あとから足した小問集合（TASU_SHO）は、これまでの並び（at からの8つ）を変えないように、そのあとに足す
      return [...[...d.xs.slice(at), ...d.xs.slice(0, at)].slice(0, 8), ...(i === 0 ? TASU_SHO : [])].map((p) => ({ ...p, tag: `${key}:${i + 1}`, section: { ...p.section, id: `${key}-${p.section.id}` } }));
    }),
  };
});
