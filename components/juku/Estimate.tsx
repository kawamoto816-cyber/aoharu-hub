"use client";

import Link from "next/link";
import { useState } from "react";
import { readSeats, SeatInputs, SeatLines, seatText } from "@/components/juku/SeatInputs";
import { SEAT_KEYS, SEATS, yen, type SeatCount } from "@/lib/team-pass/pricing";
import { applyFromOf, canApplyNow, estimateOf, okEstimateDate, seatsQuery } from "@/lib/team-pass/estimate";
import { dateLabel, payDayLabel, startAtOf } from "@/lib/team-pass/schedule";
import { coversKyoka, coversSogo, TEACHER_SEATS } from "@/lib/team-pass/seats";

// /juku/mitsumori：席の数と開始日から、教室版のお支払いの予定を出す。
// 計算は lib/team-pass/estimate.ts。ここで入れた塾の名前は印刷に出すだけで、どこにも送らない・保存しない。

const label = "block text-[14px] font-black";
const input =
  "mt-1.5 block min-h-[48px] w-full rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] font-bold text-[#15172B]";
const th = "whitespace-nowrap border-b-[1.5px] border-[#15172B] px-3 py-2 text-left text-[12px] font-black";
const td = "whitespace-nowrap border-b border-[#E4E2D8] px-3 py-2 text-[14px] tabular-nums";
const day = (date: string) => dateLabel(startAtOf(date) ?? 0);

export function Estimate({
  seats0,
  start0,
  today,
  maxDate,
}: {
  seats0: SeatCount;
  start0: string;
  today: string;
  maxDate: string;
}) {
  const [org, setOrg] = useState("");
  const [text, setText] = useState(() => seatText(seats0));
  const [start, setStart] = useState(start0);
  const [fee, setFee] = useState("");
  const [copied, setCopied] = useState(false);

  const seats = readSeats(text);
  const okDate = okEstimateDate(start, today);
  const est = seats !== null && okDate ? estimateOf(seats, start) : null;
  const applyNow = okDate && canApplyNow(start, today);
  const query = est ? `?${seatsQuery(est.seats)}&d=${est.startDate}` : "";
  const feeN = Math.floor(Number(fee));
  const okFee = fee !== "" && Number.isFinite(feeN) && feeN >= 0 && feeN <= 100000;
  const hasKyoka = !!est && SEAT_KEYS.some((k) => est.seats[k] > 0 && coversKyoka(k));
  const hasSogo = !!est && SEAT_KEYS.some((k) => est.seats[k] > 0 && coversSogo(k));

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/juku/mitsumori${query}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-6 print:mt-2">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <label className={`${label} sm:col-span-2`}>
          塾・教室の名前（任意）
          <input value={org} onChange={(e) => setOrg(e.target.value)} maxLength={80} autoComplete="organization" className={input} />
          <span className="mt-1 block text-[12.5px] font-normal leading-relaxed text-[#5A5D75]">印刷に入れるためだけに使います。送信も保存もされません。</span>
        </label>
        <div className="sm:col-span-2">
          <SeatInputs value={text} onChange={setText} legend="席の数（生徒さんの人数。合わせて1人から）" />
        </div>
        <label className={label}>
          開始日
          <input type="date" min={today} max={maxDate} value={start} onChange={(e) => setStart(e.target.value)} className={input} />
        </label>
      </div>

      {!est ? (
        <p className="mt-5 rounded-xl border-[1.5px] border-[#B42318] bg-white p-3 text-[14px] font-bold text-[#B42318] print:hidden">
          {seats === null ? "席の数を、合わせて1〜100人で入れてください。" : "開始日は、きょうから先の日付で選んでください。"}
        </p>
      ) : (
        <>
          <section className="mt-6 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5 shadow-[4px_4px_0_#15172B] print:mt-3 print:p-4 print:shadow-none">
            <p className="m-0 hidden text-[13px] print:block">
              {org ? `${org} 御中` : ""}
              <span className="float-right">{day(today)}</span>
            </p>
            <p className="m-0 text-[13px] font-black text-[#1533B8] print:mt-3">お見積もり（概算）</p>
            <p className="m-0 mt-1 text-[14px] font-bold">
              生徒{est.students}人・{day(est.startDate)}に開始
            </p>
            <p className="m-0 mt-2 text-[15px] font-bold">月額（税込）</p>
            <p className="m-0 text-[34px] font-black leading-tight tabular-nums">{yen(est.monthly)}</p>
            <SeatLines seats={est.seats} className="mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]" />
            <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">先生 {TEACHER_SEATS}人 ＝ 無料</p>
          </section>

          <h2 className="mb-0 mt-7 text-[18px] font-black print:mt-4">お支払いの予定</h2>
          <div className="mt-2 overflow-x-auto rounded-2xl border-[1.5px] border-[#15172B] bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>回</th>
                  <th className={th}>お支払い日</th>
                  <th className={th}>金額（税込）</th>
                </tr>
              </thead>
              <tbody>
                {est.rows.slice(0, 2).map((r) => (
                  <tr key={r.no}>
                    <td className={`${td} font-black`}>{r.no}回目</td>
                    <td className={td}>{day(r.date)}</td>
                    <td className={`${td} font-black`}>{yen(r.amount)}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} border-b-0 font-black`}>その後</td>
                  <td className={`${td} border-b-0`}>{payDayLabel(est.startDate)}</td>
                  <td className={`${td} border-b-0 font-black`}>{yen(est.monthly)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
            はじめの12回のお支払いの合計は {yen(est.year)}（税込）です。席の数を変えなかった場合の金額です。
          </p>

          <h2 className="mb-0 mt-7 text-[18px] font-black print:mt-4">ふくまれるもの</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed">
            <li>先生用ダッシュボード（生徒ごとの記録、クラス分け、課題と確認テスト、月ごとの学習レポート、保護者への報告文の下書き、表の保存）と、生徒のページ、コースのしおり。</li>
            {SEAT_KEYS.filter((k) => est.seats[k] > 0).map((k) => (
              <li key={k}>
                {SEATS[k].name}（{est.seats[k]}人）：先生のページに、{SEATS[k].sees}が出ます。{SEATS[k].uses}。
              </li>
            ))}
            <li>先生{TEACHER_SEATS}人は、無料で、両方の席と同じ中身を使えます。</li>
            <li>
              教科の教材（授業・練習・単元模試・模試・過去問）は、席の種類に関係なく、だれでも無料で使えます（一部の機能は有料です）。料金は、教材の代金ではなく、先生のしくみの分です。
            </li>
            {hasKyoka && !hasSogo && <li>教科の席だけのときは、添削・面接練習の記録は、先生のページに出ません。</li>}
            {hasSogo && !hasKyoka && <li>総合型選抜の席だけのときは、教科の記録は、先生のページに出ません。</li>}
            {hasSogo && est.seats.course === 0 && (
              <li>
                コースの名簿（回ごとの進み具合・先生のチェック）と、出願日からの逆算は、{SEATS.course.name}の生徒さんが対象です。総合型選抜の席・両方の席では、コースのしおりと、生徒用の回ごとのページをお使いいただけます。
              </li>
            )}
          </ul>

          <h2 className="mb-0 mt-7 text-[18px] font-black print:mt-4">お支払いと変更</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>お支払いは、開始日と、その後の毎月同じ日です。クレジットカードを使います。</li>
            <li>席を増やすときは、すぐに使えて、料金は次のお支払い日から変わります。減らすとき・席の種類を変えるときも、次のお支払い日からです。</li>
            <li>だれがどの席かは、先生用のページで、いつでも変えられます（契約した席の数の中で）。</li>
            <li>やめるときは、次のお支払い日の前日までに手続きします。その後の請求はありません。日割りの返金はありません。</li>
          </ul>

          <section className="mt-7 rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4 print:hidden">
            <h2 className="m-0 text-[16px] font-black">教室での料金を考えるとき（任意）</h2>
            <label className="mt-2 block text-[13.5px] font-bold">
              教室でいただく月額（生徒1人・税込）
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={100000}
                step={10}
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="例：1500"
                className={`${input} sm:max-w-[240px]`}
              />
            </label>
            {okFee && (
              <p className="m-0 mt-2 text-[14px] leading-relaxed">
                {est.students}人分で 月{yen(feeN * est.students)}。アオハルOSの料金（月{yen(est.monthly)}）を引くと、{" "}
                <b className="tabular-nums">月{yen(feeN * est.students - est.monthly)}</b> です。
              </p>
            )}
            <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D75]">教室でいただく料金は、塾・教室でお決めください。この計算は保存されません。</p>
          </section>

          <div className="mt-6 grid gap-2 print:hidden sm:grid-cols-2">
            {applyNow ? (
              <Link
                href={`/juku/moushikomi${query}`}
                className="flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#15172B] px-4 text-center text-[15px] font-black text-white no-underline"
              >
                この席の数と開始日で申し込む
              </Link>
            ) : (
              <p className="m-0 flex min-h-[52px] items-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[13.5px] font-bold leading-snug">
                この開始日のお申し込みは、{day(applyFromOf(est.startDate))}から受け付けます。
              </p>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[52px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B]"
            >
              印刷する（PDFに保存）
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="min-h-[48px] rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B]"
            >
              {copied ? "コピーしました" : "この見積もりのリンクをコピー"}
            </button>
            <Link
              href="/juku#otameshi"
              className="flex min-h-[48px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-center text-[14px] font-black text-[#15172B] no-underline"
            >
              まず30日間、無料でためす
            </Link>
          </div>
        </>
      )}

      <p className="mt-6 text-[12.5px] leading-relaxed text-[#5A5D73] print:mt-3 print:text-[11px]">
        この画面は、料金の目安をお知らせするものです。実際の金額は、お申し込みの画面でご確認ください。書面の見積書が必要なときは、pr@bluespring.co.jp までご連絡ください。
        <span className="hidden print:inline">　株式会社ブルースプリング　〒700-0826 岡山県岡山市北区磨屋町7-2　https://app.bluespring.co.jp/juku</span>
      </p>
    </div>
  );
}
