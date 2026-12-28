import { TrackedLink } from "@/components/TrackedLink";
import { TOC_LIVE } from "@/lib/toc/flags";
import { gradeOfKey } from "@/lib/toc/scenes";

// 「印刷する方へ」（2026-12-28 じゅんさん OK の提案）。印刷のボタンのすぐ下に置く、おとなの方あての小さな入口。
// プリント・宿題セット・一問一答・まとめを印刷するのは、保護者の方や先生が多い（印刷の数は多いのに、保護者・先生のページへの道がなかった）。
// 値段は書かない（生徒も開くページなので）。紙には出さない。押した数は adult_door_click で数える。
//   保護者の方 … /parents が新しい形になるまでは、学び方と届く記録のページ（/learn/hogosha）へ
//   塾・学校の先生 … 導入のご案内（/donyu）
export function ForPrinters({ place, gradeKey, className = "" }: { /** どのページに置いたか（計測用） */ place: string; /** 単元id・学年の key・まとめの level のどれか */ gradeKey?: string; className?: string }) {
  const grade = gradeKey ? gradeOfKey(gradeKey) : undefined;
  const parents = TOC_LIVE.parents ? `/parents${grade ? `?g=${grade}` : ""}` : "/learn/hogosha";
  const row = "flex min-h-[56px] items-center justify-between gap-2 rounded-[12px] px-3.5 py-2 text-[#15172B] no-underline";
  return (
    <aside aria-labelledby={`insatsu-${place}`} className={`rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-3.5 print:hidden ${className}`}>
      <h2 id={`insatsu-${place}`} className="m-0 text-[14.5px] font-black">
        印刷する方へ
      </h2>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <TrackedLink href={parents} event="adult_door_click" params={{ place, to: "parents", ...(grade ? { grade } : {}) }} className={`${row} bg-[#FFF6DA]`}>
          <span>
            <b className="block text-[14.5px] font-black">保護者の方</b>
            <span className="block text-[12.5px] leading-snug text-[#3A3D55]">お子さんの学び方と、届く記録・料金</span>
          </span>
          <span aria-hidden="true">→</span>
        </TrackedLink>
        <TrackedLink href="/donyu" event="adult_door_click" params={{ place, to: "donyu", ...(grade ? { grade } : {}) }} className={`${row} bg-[#EEF1FF]`}>
          <span>
            <b className="block text-[14.5px] font-black">塾・学校の先生</b>
            <span className="block text-[12.5px] leading-snug text-[#3A3D55]">クラスで配る・進み具合を見る（導入のご案内）</span>
          </span>
          <span aria-hidden="true">→</span>
        </TrackedLink>
      </div>
    </aside>
  );
}
