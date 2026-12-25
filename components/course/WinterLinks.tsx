import Link from "next/link";
import { shukudaiHref, tokiHref } from "@/lib/course/toki";
import { tokiOfUnit } from "@/lib/course/tokiGrades";
import { MatsuLinks } from "./MatsuLinks";
import { UntilWinter } from "./UntilWinter";

// まとめ・一問一答・プリント集の下に出す、冬休みのあいだ（1月7日まで）の入口（2026-12-25）。
// その学年・教科の「宿題セット」と「14日の時間割（冬期講習）」へ。印刷のときは出さない。学年は、教科のさいしょの単元から決める。
export function WinterLinks({ unit }: { unit?: string }) {
  const t = unit ? tokiOfUnit(unit) : null;
  if (!t) return null;
  const a = "flex items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-[#15172B] px-3.5 py-2 font-black leading-snug text-[#15172B] no-underline";
  return (
    <>
    <UntilWinter>
      <aside aria-label="冬休みに" className="mt-8 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 print:hidden">
        <p className="m-0 text-[12.5px] font-black text-[#1533B8]">冬休みに</p>
        <div className="mt-2 grid gap-2">
          <Link href={tokiHref(t.key)} className={`${a} min-h-[52px] bg-[#FFE45C] text-[14.5px]`}>
            <span>{t.label}の冬期講習（0円・申込なし・14日の時間割）</span>
            <span aria-hidden="true">→</span>
          </Link>
          {t.shukudai && (
            <Link href={`${shukudaiHref(t.key)}?c=${t.shukudai}`} className={`${a} min-h-[48px] bg-white text-[14px]`}>
              <span>先生・おうちの方へ：{t.label}の宿題セット（表紙・プリント・答えを1回で印刷）</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </aside>
    </UntilWinter>
    <MatsuLinks grade={t.key} label={t.label} />
    </>
  );
}
