import { dowOf, jstHm, mdwLabel } from "@/lib/station/bin";
import { JISHU } from "@/lib/station/brand";
import type { Passport } from "@/lib/station/passport";
import { jishuNow } from "@/lib/station/preview";
import { passportHm } from "@/components/station/PassportView";

// 学校に出す学習の記録（A4 たて・印刷用）。在籍校の校長先生が、学習活動の状況を把握するための資料として読む想定（2026-11-29 代表の指示）。
// 並べ方は、文部科学省「不登校児童生徒への支援の在り方について（通知）」（令和元年10月25日・元文科初第698号）の別記2が
// 校長に求めている「学習活動の状況の把握」に合わせた：①期間のまとめ ②教科ごとの学習の内容と確認テスト ③日ごとの記録 ④教材と記録のしくみ ⑤家庭と学校が書く欄。
// 対面での指導や学校との連絡は、このサービスの外で行うものなので、手で書く欄にしてある（こちらで埋めない）。
// 書くのは記録された事実と数字だけ。評価の言葉は入れない。氏名・学校名は保存しないので手書き。本人が書いた文（今日やること）は載せない。
// 「出席認定」「出席になる」とは書かない（出席の扱いは在籍校の校長の判断）。
// 2026-12-28：新しい名前（アオハル自習室。lib/station/preview.ts の jishuNow()）では、「4 教材と、記録のしくみ」の中の呼び名だけを変える
//   （表の見出し「見守りつきの学習」「自習室」は、どちらの名前でも同じ。2026-12-29：見出しを「オンライン自習室」から「自習室」に直した。下の説明の言葉とそろえるため。数字の意味も変わらない）。

const th =
  "border border-[#15172B] bg-[#F3F0E6] px-2 py-1.5 text-left text-[12px] font-black print:py-1 print:text-[10.5px]";
const td =
  "border border-[#15172B] px-2 py-1.5 align-top text-[12.5px] leading-relaxed print:py-1 print:text-[11px]";
const line = "inline-block min-w-[11em] border-b border-[#15172B]";
const h2 = "m-0 mt-6 text-[15px] font-black";
/** 表の日付は1行に収める（例：1/9(土)） */
const shortDate = (date: string) =>
  `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}(${"日月火水木金土"[dowOf(date)]})`;
const rate = (ok: number, n: number) =>
  n ? `${Math.round((ok / n) * 100)}%` : "—";

export function RecordSheet({ p, issued }: { p: Passport; issued: string }) {
  const t = p.total;
  const jishu = jishuNow();
  const days = [...p.days].reverse();
  const year =
    p.from.slice(0, 4) === p.to.slice(0, 4)
      ? `${p.from.slice(0, 4)}年`
      : `${p.from.slice(0, 4)}年〜${p.to.slice(0, 4)}年`;
  return (
    <article className="mx-auto max-w-[800px] bg-white p-6 text-[#15172B] sm:p-10 print:max-w-none print:p-0">
      <p className="m-0 text-[13px]">
        <span className={line}>&nbsp;</span> 学校長 様
      </p>
      <h1 className="m-0 mt-3 text-center text-[22px] font-black">
        家庭におけるオンライン学習の記録
      </h1>
      <p className="m-0 mt-1 text-center text-[13px]">
        対象の期間：{year} {mdwLabel(p.from)}〜{mdwLabel(p.to)}　／　作成日：
        {mdwLabel(issued)}
      </p>

      <div className="mt-5 grid gap-y-3 text-[13.5px] sm:grid-cols-2">
        <p className="m-0">
          児童生徒の氏名：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          学年・組：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          保護者の氏名：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          提出日：<span className={line}>&nbsp;</span>
        </p>
      </div>

      <h2 className={h2}>1　期間のまとめ</h2>
      <table className="mt-2 w-full border-collapse">
        <tbody>
          <tr>
            <th className={th}>学習した日数</th>
            <td className={td}>{t.days}日</td>
            <th className={th}>学習した単元</th>
            <td className={td}>
              {t.units}単元（{p.subjects.length}教科）
            </td>
          </tr>
          <tr>
            <th className={th}>解いた問題</th>
            <td className={td}>
              {t.solved}問（正解 {t.correct}問・正答率{" "}
              {rate(t.correct, t.solved)}）
            </td>
            <th className={th}>確認テスト（単元模試）</th>
            <td className={td}>{t.moshi}回</td>
          </tr>
          <tr>
            <th className={th}>見守りつきの学習</th>
            <td className={td}>
              {t.rides}回・{passportHm(t.rideMin)}
            </td>
            <th className={th}>自習室</th>
            <td className={td}>{passportHm(t.roomMin)}</td>
          </tr>
        </tbody>
      </table>
      <p className="m-0 mt-1 text-[11.5px] text-[#4A4D63]">
        時間を記録しているのは「見守りつきの学習」と「自習室」だけです。それ以外の時間に問題を解いた分は、問題の数だけを記録しています。
      </p>

      <h2 className={h2}>2　教科ごとの学習の内容</h2>
      {p.subjects.length ? (
        <table className="mt-2 w-full border-collapse">
          <thead>
            <tr>
              <th className={`${th} w-[7.5em]`}>教科</th>
              <th className={th}>学習した単元</th>
              <th className={`${th} w-[4em]`}>日数</th>
              <th className={`${th} w-[8.5em]`}>解いた数／正答率</th>
              <th className={`${th} w-[5em]`}>確認テスト</th>
            </tr>
          </thead>
          <tbody>
            {p.subjects.map((s) => (
              <tr key={s.subject} className="break-inside-avoid">
                <td className={td}>{s.subject}</td>
                <td className={td}>{s.units.join("、")}</td>
                <td className={td}>{s.days}日</td>
                <td className={td}>
                  {s.solved}問／{rate(s.correct, s.solved)}
                </td>
                <td className={td}>{s.moshi ? `${s.moshi}回` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="m-0 mt-2 text-[13px]">
          この期間に、問題を解いた記録はありません。
        </p>
      )}

      <h2 className={h2}>3　日ごとの記録</h2>
      {days.length ? (
        <table className="mt-2 w-full border-collapse">
          <thead>
            <tr>
              <th className={`${th} w-[4.8em]`}>日付</th>
              <th className={th}>学習した単元（解いた数／正解の数）</th>
              <th className={`${th} w-[9.5em]`}>見守りつきの学習</th>
              <th className={`${th} w-[5.5em]`}>自習室</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.date} className="break-inside-avoid">
                <td className={`${td} whitespace-nowrap`}>
                  {shortDate(d.date)}
                </td>
                <td className={td}>
                  {d.units.length
                    ? d.units.map((u) => (
                        <span key={u.id} className="block">
                          {u.subject ? `${u.subject}：` : ""}
                          {u.name}（{u.solved}問／{u.correct}問
                          {u.moshi ? `・確認テスト${u.moshi}回` : ""}）
                        </span>
                      ))
                    : "—"}
                </td>
                <td className={td}>
                  {d.rides.length
                    ? d.rides.map((r) => (
                        <span key={`${r.slot}${r.inMs}`} className="block">
                          {jstHm(r.inMs)}〜
                          {r.outMs
                            ? `${jstHm(r.outMs)}（${r.min}分）`
                            : "（終了の記録なし）"}
                        </span>
                      ))
                    : "—"}
                </td>
                <td className={td}>
                  {d.roomMin ? passportHm(d.roomMin) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="m-0 mt-2 text-[13px]">この期間の記録はありません。</p>
      )}

      <h2 className={h2}>4　教材と、記録のしくみ</h2>
      <ul className="m-0 mt-2 list-disc pl-5 text-[12.5px] leading-relaxed">
        <li>
          教材：オンライン学習サービス「アオハルラーン」（運営：株式会社ブルースプリング　https://app.bluespring.co.jp/learn
          ）。小学校から高校までの5教科を、教科書の単元ごとに、図解の授業・練習問題・確認テスト（単元模試）で学びます。
        </li>
        <li>
          「解いた数・正解の数・確認テスト」は、児童生徒が教材で問題を解いたときに、アプリが自動で記録した数です。本人や保護者が書きこんだ数ではありません。
        </li>
        {jishu ? (
          <>
            <li>
              「見守りつきの学習」は、決まった時刻に集まるオンライン自習の回（旧称：アオハル
              ラーニングトレイン）に、入室してから退室するまでの時間です。大人の見守り役が進行と声かけを行います。教科の指導は行いません。
            </li>
            <li>
              「自習室」は、オンラインの自習室（{JISHU.name}の「{JISHU.free}」。旧称：{JISHU.formerFree}）で、集中のタイマーを動かしていた時間です。大人は同席しません。
            </li>
          </>
        ) : (
          <>
        <li>
          「見守りつきの学習」は、決まった時刻に集まるオンライン自習（アオハル
          ラーニングトレイン）に、入室してから退室するまでの時間です。大人の見守り役が進行と声かけを行います。教科の指導は行いません。
        </li>
        <li>
          「自習室」は、オンライン自習室（アオハルーム）で、集中のタイマーを動かしていた時間です。
        </li>
          </>
        )}
        <li>このサービスは、訪問などの対面での指導は行っていません。</li>
      </ul>

      <h2 className={h2}>5　家庭と学校で記入する欄</h2>
      <table className="mt-2 w-full border-collapse">
        <tbody>
          <tr>
            <th className={`${th} w-[11em]`}>
              対面での指導・面談（だれが・いつ）
            </th>
            <td className={`${td} h-[4.5em]`}>&nbsp;</td>
          </tr>
          <tr>
            <th className={th}>学習の計画（この先に学ぶ教科・単元）</th>
            <td className={`${td} h-[4.5em]`}>&nbsp;</td>
          </tr>
          <tr>
            <th className={th}>家庭でのようす・学校へ伝えたいこと</th>
            <td className={`${td} h-[4.5em]`}>&nbsp;</td>
          </tr>
        </tbody>
      </table>

      <p className="m-0 mt-4 text-[12px] leading-relaxed">
        この書類は、学習の事実を記録したものです。学習の評価や、指導要録上の出欠の扱いを決めるものではありません。出欠の扱いは、文部科学省「不登校児童生徒への支援の在り方について（通知）」（令和元年10月25日・元文科初第698号）にもとづき、在籍する学校の校長先生が判断されます。
      </p>

      <div className="mt-5 grid gap-y-3 text-[13.5px] sm:grid-cols-2">
        <p className="m-0">
          保護者の確認（署名）：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          学校の受領（日付・担当）：<span className={line}>&nbsp;</span>
        </p>
      </div>
      <p className="m-0 mt-4 text-[11.5px] text-[#4A4D63]">
        記録についてのお問い合わせ：株式会社ブルースプリング　pr@bluespring.co.jp
      </p>
    </article>
  );
}
