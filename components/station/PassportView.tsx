import { jstHm, mdwLabel } from "@/lib/station/bin";
import type { PassDay, Passport } from "@/lib/station/passport";

// アオハルパスポートの中身（数字のまとめと、日ごとの記録）。本人の画面と、職員室の共有リンクの両方で使う。
// showText=false のとき、本人が書いた文（今日やること）は出さない（共有リンクでは数字だけを見せる）。

const card =
  "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const hm = (min: number) =>
  min >= 60
    ? `${Math.floor(min / 60)}時間${min % 60 ? `${min % 60}分` : ""}`
    : `${min}分`;

export function PassportTotals({ p }: { p: Passport }) {
  const t = p.total;
  const items: [string, string, string][] = [
    ["学んだ日", `${t.days}日`, `${mdwLabel(p.from)}〜${mdwLabel(p.to)}`],
    [
      "解いた問題",
      `${t.solved}問`,
      t.solved ? `うち正解 ${t.correct}問・${t.units}単元` : "まだありません",
    ],
    [
      "ラーニングトレイン",
      `${t.rides}便`,
      t.rides ? `合わせて ${hm(t.rideMin)}` : "乗車の記録はありません",
    ],
    ["アオハルーム", hm(t.roomMin), "集中した時間"],
  ];
  return (
    <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([k, v, note]) => (
        <li key={k} className={card}>
          <span className="block text-[12.5px] font-black text-[#1533B8]">
            {k}
          </span>
          <span className="block text-[24px] font-black leading-tight">
            {v}
          </span>
          <span className="block text-[12.5px] text-[#4A4D63]">{note}</span>
        </li>
      ))}
    </ul>
  );
}

function Day({ d, showText }: { d: PassDay; showText: boolean }) {
  return (
    <li className={card}>
      <h3 className="m-0 text-[16px] font-black">{mdwLabel(d.date)}</h3>
      {d.rides.map((r) => (
        <p
          key={`${r.slot}${r.inMs}`}
          className="m-0 mt-2 rounded-[10px] bg-[#FFF6C4] px-3 py-2 text-[13.5px] leading-relaxed"
        >
          <b>ラーニングトレイン {r.name}</b>　乗車 {jstHm(r.inMs)}
          {r.outMs
            ? ` ／ 下車 ${jstHm(r.outMs)}（${r.min}分${r.full ? "・完走" : ""}）`
            : " ／ 下車の記録なし"}
          {showText && r.plan ? (
            <span className="block text-[#3A3D55]">宣言：{r.plan}</span>
          ) : null}
        </p>
      ))}
      {d.roomMin > 0 ? (
        <p className="m-0 mt-2 rounded-[10px] bg-[#EEF1FF] px-3 py-2 text-[13.5px]">
          <b>アオハルーム</b>　集中 {hm(d.roomMin)}（{d.roomCycles}回）
        </p>
      ) : null}
      {d.units.length ? (
        <ul className="m-0 mt-2 list-none p-0 text-[13.5px] leading-relaxed">
          {d.units.map((u) => (
            <li
              key={u.id}
              className="flex flex-wrap justify-between gap-x-3 border-t border-[#E3DFD2] py-1.5 first:border-t-0"
            >
              <span className="min-w-0">
                <b>{u.name}</b>
                {u.subject ? (
                  <span className="ml-1.5 text-[12px] text-[#4A4D63]">
                    {u.subject}
                  </span>
                ) : null}
              </span>
              <span className="whitespace-nowrap text-[#3A3D55]">
                {u.solved}問中 {u.correct}問正解
                {u.moshi ? `・単元模試${u.moshi}回` : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function PassportDays({
  p,
  showText,
}: {
  p: Passport;
  showText: boolean;
}) {
  if (!p.days.length) {
    return (
      <p className={`${card} m-0 text-[14px] leading-relaxed text-[#3A3D55]`}>
        この期間の記録は、まだありません。アオハルラーンで問題を解いたり、アオハルームで集中したりすると、ここに残ります。
      </p>
    );
  }
  return (
    <ol className="m-0 grid list-none gap-3 p-0">
      {p.days.map((d) => (
        <Day key={d.date} d={d} showText={showText} />
      ))}
    </ol>
  );
}

/** 教科ごとのまとめ（解いた数の多い順） */
export function PassportSubjects({ p }: { p: Passport }) {
  if (!p.subjects.length) return null;
  return (
    <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
      {p.subjects.map((s) => (
        <li key={s.subject} className={card}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="m-0 text-[16px] font-black">{s.subject}</h3>
            <span className="whitespace-nowrap text-[13px] text-[#3A3D55]">
              {s.days}日・{s.solved}問中 {s.correct}問正解
              {s.moshi ? `・単元模試${s.moshi}回` : ""}
            </span>
          </div>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
            {s.units.join("、")}
          </p>
        </li>
      ))}
    </ul>
  );
}

export { hm as passportHm };
