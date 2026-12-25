import Link from "next/link";
import { MATSU_KEYS, matsuHref, matsuPrintHref } from "@/lib/course/matsu";
import { AfterWinter } from "./UntilWinter";

// 1月8日〜2月28日に、まとめ・一問一答・プリントの下に出す、学年末テスト対策への入口（2026-12-25）。公開スイッチがオンのときだけ。
// 中3は高校入試の総まとめへ。高校は学年で範囲がちがうので、範囲テストメーカーへ。点数や成績の約束はしない。
export function MatsuLinks({ grade, label }: { grade: string; label: string }) {
  const a = "flex items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 py-2 font-black leading-snug text-[#15172B] no-underline";
  const has = (MATSU_KEYS as readonly string[]).includes(grade);
  const links = has
    ? [
        { href: matsuHref(grade), name: `${label}の${grade.startsWith("chu") ? "学年末テスト対策" : "学年のまとめ"}（0円・申込なし・時間割つき）` },
        { href: matsuPrintHref(grade), name: `先生・おうちの方へ：${label}の対策プリント（表紙と答えを1回で印刷）` },
      ]
    : grade === "chu3"
      ? [{ href: "/learn/nyushi-matome", name: "高校入試の総まとめ（5教科・中学3年間の要点）" }]
      : [{ href: "/learn/test-maker", name: "範囲テストメーカー（テスト範囲の単元で、確認テストを印刷）" }];
  return (
    <AfterWinter>
      <aside aria-label="3学期に" className="mt-8 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden">
        <p className="m-0 text-[12.5px] font-black text-[#1533B8]">3学期に</p>
        <div className="mt-2 grid gap-2">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className={`${a} ${i === 0 ? "min-h-[52px] bg-[#FFE45C] text-[14.5px]" : "min-h-[48px] bg-white text-[14px]"}`}>
              <span>{l.name}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </aside>
    </AfterWinter>
  );
}
