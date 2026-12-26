import Link from "next/link";
import { Rich } from "../Rich";
import { matomeHref, matomeSetOf, matomeTestHref } from "@/lib/matome/sets";
import { KOKO_PUBLIC, SEASON_PUBLIC } from "@/lib/season/flags";
import { gakunenHref, gakunenOfSet } from "@/lib/gakunen";
import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";
import { TESTMAKER_HOME, testMakerUnitHref } from "@/lib/testmaker";

// 単元ページの下の「紙で解く・まとめて見る」（2026-12-19 流入づくり 第2便 G1）。
// 検索の入口になっている単元ページから、プリント・学年や科目のまとめ・一問一答へ行けるようにする。無料の教材へのリンクだけ（有料の案内は入れない）。
export function SeasonLinks({ unit, kids }: { unit: string; kids: boolean }) {
  if (!SEASON_PUBLIC) return null;
  const set = matomeSetOf(unit);
  const name = set ? (set.nameRuby ?? set.name) : "";
  const grade = set ? gakunenOfSet(set.id) : undefined;
  // 範囲テストメーカー（小1〜中3と高校の単元）。1つの学年・教科の単元なら、この単元をえらんだ状態で開く
  const maker = testMakerUnitHref(unit);
  const makerLabel =
    maker === TESTMAKER_HOME
      ? kids
        ? "範囲《はんい》テストメーカー（テストの 範囲《はんい》の 単元《たんげん》を えらんで 印刷《いんさつ》）"
        : "範囲テストメーカー（テスト範囲の単元をえらんで印刷）"
      : kids
        ? "この 単元《たんげん》から かくにんテストを 作《つく》る（ほかの 単元《たんげん》も 足《た》せる）"
        : "この単元から確認テストを作る（ほかの単元も足せる）";
  const items = [
    { href: `/learn/worksheet/${unit}`, label: kids ? "この 単元《たんげん》の プリント（穴《あな》うめ・答《こた》えつき）" : "この単元のプリント（穴うめ・答えつき）", key: "ws" },
    ...(set
      ? [
          { href: matomeHref(set.id), label: kids ? `${name}の まとめ（全《ぜん》${set.units.length}単元《たんげん》の 要点《ようてん》）` : `${name}のまとめ（全${set.units.length}単元の要点）`, key: "mt" },
          { href: matomeTestHref(set.id), label: kids ? `${name} 一問一答《いちもんいっとう》テスト` : `${name} 一問一答テスト`, key: "ts" },
          // 2026-12-26：用語集は検索にほとんど出ていなかったので、表示の多い単元ページからつなぐ
          ...(yogoOf(set).length >= YOGO_MIN ? [{ href: yogoHref(set.id), label: kids ? `${name}の 用語集《ようごしゅう》` : `${name}の用語集`, key: "yg" }] : []),
        ]
      : []),
    ...(maker ? [{ href: maker, label: makerLabel, key: "tm" }] : []),
    ...(grade ? [{ href: gakunenHref(grade.key), label: kids ? `${grade.label}の 総復習《そうふくしゅう》（全教科《ぜんきょうか》の まとめ・まとめテスト）` : `${grade.label}の総復習（5教科のまとめ・まとめテスト）`, key: "gk" }] : []),
    // 中学の単元だけ：県別の日程と配点（2026-12-26）
    ...(KOKO_PUBLIC && unit.startsWith("j-") ? [{ href: "/learn/koko-guide", label: "公立高校入試の日程と配点（都道府県別）", key: "kk" }] : []),
  ];
  return (
    <section aria-labelledby="season-links" className="mt-8 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden">
      <h2 id="season-links" className="m-0 text-[15px] font-black">
        <Rich text={kids ? "紙《かみ》で 解《と》く・まとめて 見《み》る" : "紙で解く・まとめて見る"} />
      </h2>
      <ul className="m-0 mt-2 grid list-none gap-2 p-0">
        {items.map((x) => (
          <li key={x.key}>
            <Link href={x.href} className="flex min-h-[48px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 py-2 text-[14px] font-black leading-snug text-[#15172B] no-underline">
              <span>
                <Rich text={x.label} />
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
