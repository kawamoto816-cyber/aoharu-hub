import { jstHm, mdwLabel } from "@/lib/station/bin";
import { JISHU } from "@/lib/station/brand";
import type { PassDay, Passport } from "@/lib/station/passport";
import { jishuNow } from "@/lib/station/preview";

// アオハルパスポートの中身（数字のまとめと、日ごとの記録）。本人の画面と、職員室の共有リンクの両方で使う。
// showText=false のとき、本人が書いた文（今日やること）は出さない（共有リンクでは数字だけを見せる）。
// 新しい名前（アオハル オンライン自習室。lib/station/preview.ts の jishuNow()）では、「アオハルーム」を「自由席」と書き、列車の言葉（乗車・下車・便）を使わない。
//   人が進行する回（旧称：ラーニングトレイン）は、いまは募集していないので、記録のある人にだけ出す。

const card =
  "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const hm = (min: number) =>
  min >= 60
    ? `${Math.floor(min / 60)}時間${min % 60 ? `${min % 60}分` : ""}`
    : `${min}分`;

export function PassportTotals({ p }: { p: Passport }) {
  const t = p.total;
  const jishu = jishuNow();
  const head: [string, string, string][] = [
    ["学んだ日", `${t.days}日`, `${mdwLabel(p.from)}〜${mdwLabel(p.to)}`],
    [
      "解いた問題",
      `${t.solved}問`,
      t.solved ? `うち正解 ${t.correct}問・${t.units}単元` : "まだありません",
    ],
  ];
  const items: [string, string, string][] = jishu
    ? [
        ...head,
        [JISHU.free, hm(t.roomMin), "集中した時間"],
        ...(t.rides
          ? ([["人が進行する回", `${t.rides}回`, `合わせて ${hm(t.rideMin)}（旧称：ラーニングトレイン）`]] as [string, string, string][])
          : []),
      ]
    : [
        ...head,
        [
          "ラーニングトレイン",
          `${t.rides}便`,
          t.rides ? `合わせて ${hm(t.rideMin)}` : "乗車の記録はありません",
        ],
        ["アオハルーム", hm(t.roomMin), "集中した時間"],
      ];
  // 列の数は、ならべる数に合わせる（クラス名は、1つの文字のまま書く。組み立てると CSS が作られない）
  const cols = items.length === 3 ? "m-0 grid list-none gap-2.5 p-0 sm:grid-cols-3" : "m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-4";
  return (
    <ul className={cols}>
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

function Day({ d, showText, jishu }: { d: PassDay; showText: boolean; jishu: boolean }) {
  return (
    <li className={card}>
      <h3 className="m-0 text-[16px] font-black">{mdwLabel(d.date)}</h3>
      {d.rides.map((r) => (
        <p
          key={`${r.slot}${r.inMs}`}
          className="m-0 mt-2 rounded-[10px] bg-[#FFF6C4] px-3 py-2 text-[13.5px] leading-relaxed"
        >
          {jishu ? (
            <>
              <b>人が進行する回（{r.slot === "morning" ? "朝" : "夜"}）</b>　入室 {jstHm(r.inMs)}
              {r.outMs
                ? ` ／ 退室 ${jstHm(r.outMs)}（${r.min}分${r.full ? "・最後まで参加" : ""}）`
                : " ／ 退室の記録なし"}
            </>
          ) : (
            <>
              <b>ラーニングトレイン {r.name}</b>　乗車 {jstHm(r.inMs)}
              {r.outMs
                ? ` ／ 下車 ${jstHm(r.outMs)}（${r.min}分${r.full ? "・完走" : ""}）`
                : " ／ 下車の記録なし"}
            </>
          )}
          {showText && r.plan ? (
            <span className="block text-[#3A3D55]">宣言：{r.plan}</span>
          ) : null}
        </p>
      ))}
      {d.roomMin > 0 ? (
        <p className="m-0 mt-2 rounded-[10px] bg-[#EEF1FF] px-3 py-2 text-[13.5px]">
          <b>{jishu ? JISHU.free : "アオハルーム"}</b>　集中 {hm(d.roomMin)}（{d.roomCycles}回）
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
  const jishu = jishuNow();
  if (!p.days.length) {
    return (
      <p className={`${card} m-0 text-[14px] leading-relaxed text-[#3A3D55]`}>
        {jishu
          ? `この期間の記録は、まだありません。アオハルラーンで問題を解いたり、${JISHU.free}で集中したりすると、ここに残ります。`
          : "この期間の記録は、まだありません。アオハルラーンで問題を解いたり、アオハルームで集中したりすると、ここに残ります。"}
      </p>
    );
  }
  return (
    <ol className="m-0 grid list-none gap-3 p-0">
      {p.days.map((d) => (
        <Day key={d.date} d={d} showText={showText} jishu={jishu} />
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
