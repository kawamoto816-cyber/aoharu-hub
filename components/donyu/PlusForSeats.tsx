import Link from "next/link";
import { PLUS_FOR, PLUS_SEAT_NOTE, PLUS_SEAT_TITLE, plusSeatLead } from "@/lib/donyu/gakko";
import { PLUS } from "@/lib/plus/config";

// 「どの席にも、アオハル プラスルームがつきます」の段（2027-01-01 じゅんさんの OK「既存ページにプラスルームを足す」）。
// 置く場所：/donyu と /juku の「料金」の、席の値段のすぐ下。
// 文は lib/donyu/gakko.ts（/donyu/gakko と同じ中身）。値段は lib/plus/config.ts から出す（ここに数字を書かない）。
// 点検：npx tsx scripts/check-donyu-gakko.ts
export function PlusForSeats({ className = "" }: { className?: string }) {
  return (
    <div id="plus-seki" className={`break-inside-avoid scroll-mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 sm:p-5 ${className}`}>
      <h3 className="m-0 text-[17px] font-black leading-snug">{PLUS_SEAT_TITLE}</h3>
      <p className="m-0 mt-1.5 text-[13.5px] leading-[1.8] text-[#3A3D55]">{plusSeatLead()}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {PLUS_FOR.map((p) => (
          <div key={p.who} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
            <h4 className="m-0 text-[15px] font-black">{p.who}</h4>
            <ul className="m-0 mt-1.5 grid list-disc gap-1.5 pl-5 text-[13px] leading-[1.75] text-[#3A3D55]">
              {p.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="m-0 mt-3 text-[12.5px] leading-[1.8] text-[#3A3D55]">
        {PLUS_SEAT_NOTE.before}
        <Link href={PLUS.parentPath} className="font-bold text-[#1533B8] underline underline-offset-2">
          {PLUS_SEAT_NOTE.link}
        </Link>
        {PLUS_SEAT_NOTE.after}
      </p>
    </div>
  );
}
