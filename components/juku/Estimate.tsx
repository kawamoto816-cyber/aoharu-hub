"use client";

import Link from "next/link";
import { useState } from "react";
import {
  EARLY_NAME,
  EARLY_PAYMENTS,
  EARLY_PER_STUDENT,
  EARLY_UNTIL,
  MIN_STUDENTS,
  MONTHLY_PER_STUDENT,
  MONTHLY_PER_STUDENT_OVER10,
  yen,
} from "@/lib/team-pass/pricing";
import { applyFromOf, canApplyNow, cleanStudents, estimateOf, okEstimateDate } from "@/lib/team-pass/estimate";
import { dateLabel, MAX_STUDENTS, payDayLabel, startAtOf } from "@/lib/team-pass/schedule";

// /juku/mitsumori：人数と開始日から、塾向けプランのお支払いの予定を出す。
// 計算は lib/team-pass/estimate.ts。ここで入れた塾の名前は印刷に出すだけで、どこにも送らない・保存しない。

const label = "block text-[14px] font-black";
const input =
  "mt-1.5 block min-h-[48px] w-full rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[16px] font-bold text-[#15172B]";
const th = "whitespace-nowrap border-b-[1.5px] border-[#15172B] px-3 py-2 text-left text-[12px] font-black";
const td = "whitespace-nowrap border-b border-[#E4E2D8] px-3 py-2 text-[14px] tabular-nums";
const day = (date: string) => dateLabel(startAtOf(date) ?? 0);

export function Estimate({
  students0,
  start0,
  today,
  maxDate,
}: {
  students0: number;
  start0: string;
  today: string;
  maxDate: string;
}) {
  const [org, setOrg] = useState("");
  const [students, setStudents] = useState(String(students0));
  const [start, setStart] = useState(start0);
  const [fee, setFee] = useState("");
  const [copied, setCopied] = useState(false);

  const n = cleanStudents(students);
  const okDate = okEstimateDate(start, today);
  const est = n !== null && okDate ? estimateOf(n, start) : null;
  const applyNow = okDate && canApplyNow(start, today);
  const query = est ? `?n=${est.students}&d=${est.startDate}` : "";
  const feeN = Math.floor(Number(fee));
  const okFee = fee !== "" && Number.isFinite(feeN) && feeN >= 0 && feeN <= 100000;
  const perStudent = est ? Math.round(est.regular / est.students) : 0;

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
        <label className={label}>
          生徒さんの人数（{MIN_STUDENTS}〜{MAX_STUDENTS}人）
          <input
            type="number"
            inputMode="numeric"
            min={MIN_STUDENTS}
            max={MAX_STUDENTS}
            value={students}
            onChange={(e) => setStudents(e.target.value)}
            className={input}
          />
        </label>
        <label className={label}>
          開始日
          <input type="date" min={today} max={maxDate} value={start} onChange={(e) => setStart(e.target.value)} className={input} />
        </label>
      </div>

      {!est ? (
        <p className="mt-5 rounded-xl border-[1.5px] border-[#B42318] bg-white p-3 text-[14px] font-bold text-[#B42318] print:hidden">
          {n === null ? `人数は${MIN_STUDENTS}〜${MAX_STUDENTS}人で入れてください。` : "開始日は、きょうから先の日付で選んでください。"}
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
            <p className="m-0 text-[34px] font-black leading-tight tabular-nums">{yen(est.regular)}</p>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
              生徒1人 月{MONTHLY_PER_STUDENT}円
              {est.students > 10 ? `（11人目からは1人 月${MONTHLY_PER_STUDENT_OVER10}円）` : ""}・先生は無料です。
              {est.students > 10 ? `1人あたり、およそ月${perStudent}円になります。` : ""}
            </p>
            {est.early && (
              <p className="m-0 mt-3 rounded-xl bg-[#1533B8] p-3 text-[14px] font-bold leading-relaxed text-white print:border-[1.5px] print:border-[#15172B] print:bg-white print:p-2.5 print:text-[#15172B]">
                <span className="mr-2 inline-block rounded-full bg-[#FFE45C] px-2.5 py-0.5 text-[12px] font-black text-[#15172B] print:border print:border-[#15172B] print:bg-white">
                  {EARLY_NAME}
                </span>
                {EARLY_UNTIL}までの開始なので、最初の{EARLY_PAYMENTS}回のお支払いは 月{yen(est.first)}（1人 月{EARLY_PER_STUDENT}円）です。
              </p>
            )}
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
                {est.rows.slice(0, est.early ? EARLY_PAYMENTS + 1 : 1).map((r) => (
                  <tr key={r.no}>
                    <td className={`${td} font-black`}>{r.no}回目</td>
                    <td className={td}>{day(r.date)}</td>
                    <td className={`${td} font-black`}>
                      {yen(r.amount)}
                      {r.early && <span className="ml-2 text-[12px] font-bold text-[#1533B8]">{EARLY_NAME}</span>}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className={`${td} border-b-0 font-black`}>その後</td>
                  <td className={`${td} border-b-0`}>{payDayLabel(est.startDate)}</td>
                  <td className={`${td} border-b-0 font-black`}>{yen(est.regular)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#3A3D55]">
            はじめの12回のお支払いの合計は {yen(est.year)}（税込）です。人数を変えなかった場合の金額です。
          </p>

          <h2 className="mb-0 mt-7 text-[18px] font-black print:mt-4">ふくまれるもの</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed">
            <li>生徒{est.students}人と先生1人が、招待コードを入れて、アオハルOSの全機能を使えます。</li>
            <li>5教科の単元（授業・練習・単元模試）、模試と過去問、志望理由書・小論文の添削、面接練習。</li>
            <li>先生用ダッシュボード（生徒ごとの記録、保護者への報告文の下書き）と、コースのしおり。</li>
          </ul>

          <h2 className="mb-0 mt-7 text-[18px] font-black print:mt-4">お支払いと変更</h2>
          <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>お支払いは、開始日と、その後の毎月同じ日です。クレジットカードを使います。</li>
            <li>生徒さんを増やすときは、すぐに使えて、料金は次のお支払い日から変わります。減らすときも、次のお支払い日からです。</li>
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
                アオハルOSの料金（1人 月{perStudent}円）を引くと、生徒1人あたり{" "}
                <b className="tabular-nums">月{yen(feeN - perStudent)}</b>、{est.students}人で{" "}
                <b className="tabular-nums">月{yen(feeN * est.students - est.regular)}</b> です。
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
                この人数と開始日で申し込む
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
