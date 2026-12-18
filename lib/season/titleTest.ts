import { TITLE_TEST } from "./flags";

// 題名のテスト（2026-12-19 流入づくり F4）。検索結果に出る題名と説明文を、半分の単元だけ B 案にして、
// 2週間後に Search Console の「ページごとのクリック率」を A の単元と B の単元でくらべる。
// どちらになるかは単元 id だけで決まる（乱数なし。いつ・どこで計算しても同じ）。TITLE_TEST が false のあいだは全部 A。

/** 単元 id → "A"（いままで）か "B"（新しい案） */
export function titleVariant(unit: string): "A" | "B" {
  let h = 2166136261;
  for (let i = 0; i < unit.length; i++) {
    h ^= unit.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 2 === 1 ? "B" : "A";
}

/** いま、この単元の題名を B 案で出すかどうか */
export const titleIsB = (unit: string) => TITLE_TEST && titleVariant(unit) === "B";
