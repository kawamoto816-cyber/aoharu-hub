"use client";

import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { useToki } from "@/lib/course/tokiStore";
import { TOKI_PLAN } from "@/lib/course/toki";

// 単元ページ・プリントの下に出す「時間割にもどる」（2026-12-24）。冬期講習の時間割に、この単元が入っている人にだけ出す。
export function TokiReturn({ unit, kids }: { unit: string; kids: boolean }) {
  const plan = useToki();
  const days = plan?.days ?? [];
  const has = days.map((ids, i) => ({ d: i + 1, hit: ids.some((x) => x.slice(2) === unit) })).filter((x) => x.hit);
  if (!has.length) return null;
  const d = (has.find((x) => !plan?.stamps?.[x.d]) ?? has[has.length - 1]).d;
  return (
    <Link href={`${TOKI_PLAN}#kyou`} className="mt-4 flex min-h-[56px] items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] px-4 py-2.5 text-white no-underline print:hidden">
      <span>
        <span className="block text-[12px] font-black text-[#FFE45C]">
          <Rich text={kids ? `冬期講習《とうきこうしゅう》　${d}日目《にちめ》の コマ` : `冬期講習　${d}日目のコマ`} />
        </span>
        <b className="block text-[15px]">
          <Rich text={kids ? "おわったら、出席《しゅっせき》スタンプを おしに もどろう" : "おわったら、出席スタンプをおしにもどろう"} />
        </b>
      </span>
      <span aria-hidden="true" className="font-black">→</span>
    </Link>
  );
}
