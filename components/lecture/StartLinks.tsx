import Link from "next/link";
import { MoshiLink } from "@/components/moshi/MoshiLink";
import { daimonOfUnit } from "@/lib/moshi";
import { getUnitMoshi } from "@/lib/moshi/unit";
import { sakanoboriHref } from "@/components/sakanobori/RootFinderLink";
import { hasLecture, lectureHref, lectureUnitInfo } from "@/lib/lecture";
import { needsOf } from "@/lib/sakanobori";
import { Rich } from "./Rich";

// 図解レクチャーの上のほう（目次の下）に置く導線。検索から授業ページに来た人が、すぐ次へ進めるように。
//   ・この単元の模試（MoshiLink。模試がない単元では出ない）
//   ・まちがえたら前の学年へ（さかのぼり）。前提の単元データがある単元だけ。前に習う単元を3つまで並べる
// どちらも出せない単元では何も出さない。

export function StartLinks({ unit, kids }: { unit: string; kids: boolean }) {
  const needs = needsOf(unit).filter((n) => lectureUnitInfo(n.unit)).slice(0, 3);
  const hasMoshi = !!getUnitMoshi(unit) || daimonOfUnit(unit).length > 0;
  if (needs.length === 0 && !hasMoshi) return null;
  return (
    <section aria-labelledby="lec-start" className="mt-3 grid gap-2">
      <h2 id="lec-start" className="sr-only">
        {kids ? "もし・まえの がくねんへ" : "模試・前の学年へ"}
      </h2>
      {hasMoshi && <MoshiLink unit={unit} />}
      {needs.length > 0 && (
        <div className="rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-4 py-3 shadow-[3px_3px_0_#15172B]">
          <p className="m-0 text-[13px] font-black text-[#1533B8]">
            <Rich text={kids ? "まちがえたら前《まえ》の学年《がくねん》へ" : "まちがえたら前の学年へ"} />
          </p>
          <p className="m-0 mt-1 text-[13px] font-bold leading-relaxed text-[#3A3D55]">
            <Rich text={kids ? "この単元《たんげん》の前《まえ》に習《なら》う単元《たんげん》：" : "この単元の前に習う単元："} />
          </p>
          <ul className="m-0 mt-1 grid list-none gap-1 p-0 text-[14px] font-bold">
            {needs.map((n) => {
              const info = lectureUnitInfo(n.unit)!;
              const label = (
                <>
                  <span className="text-[12px] text-[#3A3D55]">{info.group}　</span>
                  <Rich text={info.name} />
                </>
              );
              return (
                <li key={n.unit}>
                  {hasLecture(n.unit) ? (
                    <Link href={lectureHref(n.unit)} className="text-[#1533B8]">
                      {label}
                    </Link>
                  ) : (
                    label
                  )}
                </li>
              );
            })}
          </ul>
          <Link
            href={sakanoboriHref({ u: unit })}
            className="mt-2 flex min-h-[48px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-3 text-[15px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]"
          >
            <Rich text={kids ? "つまずきの根《ね》っこを探《さが》す →" : "つまずきの根っこを探す（3問ずつ確認）→"} />
          </Link>
        </div>
      )}
    </section>
  );
}
