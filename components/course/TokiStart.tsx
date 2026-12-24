"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Rich } from "@/components/lecture/Rich";
import { nextDay, saveToki, stampCount, useToki } from "@/lib/course/tokiStore";
import { daysUntil, examLen, TOKI_DAYS, TOKI_PLAN, unitsPerDay, type TokiCourse } from "@/lib/course/toki";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";

const noop = () => () => {};
const addDay = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

// コースを1回おすだけで、きょうから14日の時間割を始める（2026-12-24）。えらんだ内容はこの端末だけに保存する。
// exam＝学年末テスト対策だけ：テストの日を入れると、その前の日に終わる日数の時間割にする（入れなくても14日で始められる）。printHref はテストまで2日以内のときの案内先
export function TokiStart({ courses, gradeKey, kids, exam, printHref }: { courses: TokiCourse[]; gradeKey: string; kids: boolean; exam?: boolean; printHref?: string }) {
  const router = useRouter();
  const plan = useToki();
  const [ask, setAsk] = useState<TokiCourse | null>(null);
  const today = useSyncExternalStore(noop, () => todayJst(), () => "");
  const [date, setDate] = useState("");
  const left = exam && today && date ? daysUntil(today, date) : null;
  const len = left === null ? null : examLen(left);
  const short = left !== null && len === null;
  const start = (c: TokiCourse) => {
    const n = len ?? c.len ?? TOKI_DAYS;
    trackEvent("toki_start", { grade: gradeKey, course: c.key, len: n, kind: c.kind ?? "toki", ...(exam ? { exam: left === null ? "none" : "set" } : {}) });
    // 日数を変えたときは、手順の並び（days）は時間割の画面が作る
    saveToki({ grade: c.grade, sets: c.sets, from: c.from, upto: c.upto, start: todayJst(), ...(n === (c.len ?? TOKI_DAYS) ? { days: c.days } : {}), ...(n < TOKI_DAYS ? { len: n } : {}), ...(c.kind ? { kind: c.kind } : {}), ...(left !== null ? { exam: date } : {}) });
    router.push(`${TOKI_PLAN}#kyou`);
  };
  const busy = plan !== null && stampCount(plan) > 0 && nextDay(plan) !== null;
  return (
    <div className="mt-3 grid gap-2.5">
      {exam && (
        <div className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
          <label htmlFor="matsu-exam" className="block text-[14.5px] font-black">
            <Rich text={kids ? "テストは いつ？（わからなければ、入《い》れなくて だいじょうぶ）" : "テストはいつ？（決まっていなければ、入れなくて大丈夫です）"} />
          </label>
          <input id="matsu-exam" type="date" min={today ? addDay(today, 1) : undefined} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 block min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[16px]" />
          <p role="status" className="m-0 mt-2 text-[13.5px] font-bold leading-relaxed text-[#3A3D55]">
            {left === null ? (
              <Rich text={kids ? "いまは、きょうから 14日《か》の 時間割《じかんわり》に なります。" : "いまは、きょうから14日の時間割になります。"} />
            ) : left < 1 ? (
              <Rich text={kids ? "あしたより あとの 日《ひ》を えらんでください。" : "あしたより後の日をえらんでください。"} />
            ) : short ? (
              <>
                <Rich text={kids ? `テストまで あと${left}日《にち》。時間割《じかんわり》には せず、プリントで たしかめましょう。` : `テストまであと${left}日。時間割にはせず、プリントで確かめるのがおすすめです。`} />
                {printHref && (
                  <Link href={printHref} className="mt-1.5 flex min-h-[44px] items-center text-[#1533B8] underline underline-offset-4">
                    <Rich text={kids ? "プリントセットを 開《ひら》く →" : "対策プリントセットを開く →"} />
                  </Link>
                )}
              </>
            ) : (
              <Rich
                text={
                  left > TOKI_DAYS
                    ? kids
                      ? `テストまで あと${left}日《にち》。14日《か》の 時間割《じかんわり》に なります。のこりは、まちがえた 単元《たんげん》の やり直《なお》しに。`
                      : `テストまであと${left}日。14日の時間割になります。残りの日は、まちがえた単元のやり直しに使えます。`
                    : kids
                      ? `テストまで あと${left}日《にち》。前《まえ》の 日《ひ》に おわる、${len}日《にち》の 時間割《じかんわり》に なります。`
                      : `テストまであと${left}日。前の日に終わる、${len}日の時間割になります。`
                }
              />
            )}
          </p>
        </div>
      )}
      {!short && courses.map((c) => {
        const most = len ? unitsPerDay(c.units, len) : null;
        const per = most === null ? c.perDay : most <= 1 ? "1" : `1〜${most}`;
        return (
        <button
          key={c.key}
          type="button"
          onClick={() => (busy ? setAsk(c) : start(c))}
          className="flex min-h-[64px] w-full items-center justify-between gap-3 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 py-2.5 text-left text-[#15172B] shadow-[3px_3px_0_#15172B] active:translate-y-0.5 active:shadow-none"
        >
          <span>
            <b className="block text-[17px] font-black leading-snug">{c.name}</b>
            <span className="text-[12.5px] font-bold text-[#3A3D55]">
              <Rich text={kids ? `1日《にち》 ${per}コマ・ぜんぶで ${c.units}単元《たんげん》` : `1日${per}コマ・ぜんぶで${c.units}単元`} />
            </span>
            {most !== null && most >= 4 && <span className="mt-0.5 block text-[12px] font-bold text-[#B42318]"><Rich text={kids ? "1日《にち》の コマが 多《おお》めです" : "1日のコマが多めです。範囲のせまいコースのほうが続けやすいです"} /></span>}
          </span>
          <span className="shrink-0 text-[14px] font-black">
            <Rich text={kids ? "始《はじ》める →" : "始める →"} />
          </span>
        </button>
        );
      })}
      {ask && plan && (
        <div role="alert" className="rounded-[14px] border-[1.5px] border-[#B42318] bg-white p-3.5">
          <p className="m-0 text-[14px] font-bold leading-relaxed">
            いまの時間割（スタンプ{stampCount(plan)}こ）があります。「{ask.name}」を新しく始めると、いまのスタンプは消えます。
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" onClick={() => router.push(`${TOKI_PLAN}#kyou`)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black">
              いまのつづきをする
            </button>
            <button type="button" onClick={() => start(ask)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black">
              新しく始める
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
