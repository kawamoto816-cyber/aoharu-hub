"use client";

import { cleanSeats, MAX_STUDENTS, SEAT_KEYS, SEATS, type SeatCount, type SeatKey, yen } from "@/lib/team-pass/pricing";

// 教室版の席の数を入れる欄（席は4種類。申し込み・お見積もり・契約のページで同じものを使う）。

export type SeatText = Record<SeatKey, string>;

export const seatText = (c: SeatCount): SeatText => ({
  kyoka: String(c.kyoka),
  sogo: String(c.sogo),
  both: String(c.both),
  course: String(c.course),
});

/** 入れた文字から席の数を読む（空の欄は0人）。おかしいとき・合計が0人のときは null */
export const readSeats = (t: SeatText): SeatCount | null =>
  cleanSeats({ kyoka: t.kyoka.trim() || 0, sogo: t.sogo.trim() || 0, both: t.both.trim() || 0, course: t.course.trim() || 0 });

export function SeatInputs({
  value,
  onChange,
  legend = "席の数（生徒さんの人数）",
}: {
  value: SeatText;
  onChange: (v: SeatText) => void;
  legend?: string;
}) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="p-0 text-[14px] font-black">{legend}</legend>
      <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
        {SEAT_KEYS.map((k) => (
          <label key={k} className="block rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
            <span className="block text-[14.5px] font-black">{SEATS[k].name}</span>
            <span className="block text-[12.5px] font-bold text-[#1533B8]">1人 月{yen(SEATS[k].price)}（税込）</span>
            <span className="mt-1.5 flex items-center gap-1.5">
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={MAX_STUDENTS}
                value={value[k]}
                onChange={(e) => onChange({ ...value, [k]: e.target.value })}
                aria-label={`${SEATS[k].name}の人数`}
                className="block min-h-[46px] w-full min-w-0 rounded-lg border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] font-bold text-[#15172B]"
              />
              <span className="shrink-0 text-[14px] font-bold">人</span>
            </span>
            <span className="mt-1 block text-[12px] font-normal leading-relaxed text-[#5A5D75]">{SEATS[k].who}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** 席ごとの内訳（例：教科の席 6人 × 480円 ＝ 2,880円）。0人の席は出さない */
export function SeatLines({ seats, className = "" }: { seats: SeatCount; className?: string }) {
  return (
    <ul className={`m-0 list-none p-0 tabular-nums ${className}`}>
      {SEAT_KEYS.filter((k) => seats[k] > 0).map((k) => (
        <li key={k}>
          {SEATS[k].name} {seats[k]}人 × {yen(SEATS[k].price)} ＝ {(seats[k] * SEATS[k].price).toLocaleString("ja-JP")}円
        </li>
      ))}
    </ul>
  );
}
