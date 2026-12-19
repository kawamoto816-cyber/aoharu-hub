import Link from "next/link";
import { Rich } from "@/components/lecture/Rich";
import { getLecture } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { matomeTestHref, type MatomeSet } from "@/lib/matome/sets";
import { YOGO_MIN, yogoHref, yogoOf } from "@/lib/yogo";

// いくつかのセット（学年・科目）の単元を、要点3行とまちがえやすい所1つで続けて並べる（2026-12-19 第4便）。
// 共通テストの直前チェックで使う。中身は単元データだけ。印刷のときは枠を消して詰める。
export function CombinedList({ sets }: { sets: MatomeSet[] }) {
  let no = 0;
  return (
    <>
      {sets.map((x) => (
        <section key={x.id} id={x.id} className="mt-7 scroll-mt-4 print:mt-4">
          <h2 className="m-0 text-[19px] font-black print:text-[14px]">{x.name}</h2>
          <ol className="m-0 mt-2.5 grid list-none gap-2.5 p-0 print:gap-0">
            {x.units.map((u) => {
              const lec = getLecture(u.id);
              if (!lec) return null;
              const points = pointsOf(u.id);
              const miss = lec.mistakes[0];
              no++;
              return (
                <li key={u.id} className="break-inside-avoid rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5 print:rounded-none print:border-0 print:border-b print:border-[#bbb] print:px-0 print:py-1.5">
                  <h3 className="m-0 text-[16px] font-black leading-snug print:text-[12.5px]">
                    <span className="mr-1.5 text-[#1533B8] print:text-[#15172B]">{no}.</span>
                    <Link href={`/learn/lecture/${u.id}`} className="text-[#15172B] underline decoration-[#C9C6B4] underline-offset-4 print:no-underline">
                      {u.name}
                    </Link>
                  </h3>
                  {points && (
                    <ol className="m-0 mt-1.5 grid list-decimal gap-0.5 pl-5 text-[14px] leading-relaxed print:text-[11.5px] print:leading-snug">
                      {points.map((p) => (
                        <li key={p}>
                          <Rich text={p} />
                        </li>
                      ))}
                    </ol>
                  )}
                  {miss && (
                    <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-[#3A3D55] print:text-[10.5px] print:leading-snug">
                      <span className="mr-1 font-black text-[#D9341F] print:text-[#15172B]">✕</span>
                      <Rich text={miss.wrong} />
                      <span className="mx-1.5 font-black text-[#1533B8] print:text-[#15172B]">→ ○</span>
                      <Rich text={miss.right} />
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="m-0 mt-2 flex flex-wrap gap-x-4 text-[13px] font-bold print:hidden">
            <Link href={matomeTestHref(x.id)} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
              {x.name} 一問一答テスト
            </Link>
            <Link href={`/learn/worksheet/set/${x.id}`} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
              {x.name}のプリント
            </Link>
            {yogoOf(x).length >= YOGO_MIN && (
              <Link href={yogoHref(x.id)} className="inline-flex min-h-[40px] items-center text-[#1533B8] underline underline-offset-2">
                {x.name}の用語集
              </Link>
            )}
          </p>
        </section>
      ))}
    </>
  );
}
