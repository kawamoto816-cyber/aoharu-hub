import { jstHm, mdwLabel } from "@/lib/station/bin";
import type { Passport } from "@/lib/station/passport";
import { passportHm } from "@/components/station/PassportView";

// 学校に出す学習の記録（A4 たて・印刷用の1枚）。書くのは記録された事実と数字だけで、評価の言葉は入れない。
// 氏名・学校名は保存しないので、印刷したあとに手で書く欄にしてある。本人が書いた文（今日やること）は載せない。

const th =
  "border border-[#15172B] bg-[#F3F0E6] px-2 py-1.5 text-left text-[12px] font-black";
const td =
  "border border-[#15172B] px-2 py-1.5 align-top text-[12.5px] leading-relaxed";
const line = "inline-block min-w-[11em] border-b border-[#15172B]";

export function RecordSheet({ p, issued }: { p: Passport; issued: string }) {
  const t = p.total;
  const days = [...p.days].reverse();
  return (
    <article className="mx-auto max-w-[800px] bg-white p-6 text-[#15172B] sm:p-10 print:max-w-none print:p-0">
      <h1 className="m-0 text-center text-[22px] font-black">
        家庭・オンラインでの学習の記録
      </h1>
      <p className="m-0 mt-1 text-center text-[13px]">
        期間：{mdwLabel(p.from)}〜{mdwLabel(p.to)}（{p.from.slice(0, 4)}年
        {p.from.slice(0, 4) !== p.to.slice(0, 4)
          ? `〜${p.to.slice(0, 4)}年`
          : ""}
        ）　作成日：{mdwLabel(issued)}
      </p>

      <div className="mt-5 grid gap-y-3 text-[13.5px] sm:grid-cols-2">
        <p className="m-0">
          児童生徒の氏名：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          学校名・学年・組：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          保護者の氏名：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          提出日：<span className={line}>&nbsp;</span>
        </p>
      </div>

      <h2 className="m-0 mt-6 text-[15px] font-black">1　期間のまとめ</h2>
      <table className="mt-2 w-full border-collapse">
        <tbody>
          <tr>
            <th className={th}>学習した日数</th>
            <td className={td}>{t.days}日</td>
            <th className={th}>解いた問題</th>
            <td className={td}>
              {t.solved}問（正解 {t.correct}問）・{t.units}単元・単元模試{" "}
              {t.moshi}回
            </td>
          </tr>
          <tr>
            <th className={th}>見守りつきの学習</th>
            <td className={td}>
              {t.rides}回・{passportHm(t.rideMin)}
            </td>
            <th className={th}>オンライン自習室</th>
            <td className={td}>{passportHm(t.roomMin)}</td>
          </tr>
        </tbody>
      </table>

      <h2 className="m-0 mt-6 text-[15px] font-black">2　日ごとの記録</h2>
      {days.length ? (
        <table className="mt-2 w-full border-collapse">
          <thead>
            <tr>
              <th className={`${th} w-[5.5em]`}>日付</th>
              <th className={th}>学習した単元（解いた数／正解の数）</th>
              <th className={`${th} w-[9.5em]`}>見守りつきの学習</th>
              <th className={`${th} w-[5.5em]`}>自習室</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.date} className="break-inside-avoid">
                <td className={td}>{mdwLabel(d.date)}</td>
                <td className={td}>
                  {d.units.length
                    ? d.units.map((u) => (
                        <span key={u.id} className="block">
                          {u.subject ? `${u.subject}：` : ""}
                          {u.name}（{u.solved}問／{u.correct}問
                          {u.moshi ? `・模試${u.moshi}回` : ""}）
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

      <h2 className="m-0 mt-6 text-[15px] font-black">3　この記録について</h2>
      <ul className="m-0 mt-2 list-disc pl-5 text-[12.5px] leading-relaxed">
        <li>
          教材：オンライン学習サービス「アオハルラーン」（小学校〜高校の5教科。運営：株式会社ブルースプリング　https://app.bluespring.co.jp/learn
          ）
        </li>
        <li>
          「解いた数・正解の数」は、児童生徒が教材で問題を解いたときに、アプリが自動で記録した数です。
        </li>
        <li>
          「見守りつきの学習」は、決まった時刻に集まるオンライン自習（アオハル
          ラーニングトレイン。大人の見守り役が進行し、教科の指導は行いません）に、入室してから退室するまでの時間です。
        </li>
        <li>
          「自習室」は、オンライン自習室（アオハルーム）で、集中のタイマーを動かしていた時間です。
        </li>
        <li>
          この書類は、学習の事実を記録したものです。学習の評価や、出席の扱いを決めるものではありません。出席の扱いは、在籍する学校の校長先生が判断されます。
        </li>
      </ul>

      <div className="mt-6 grid gap-y-3 text-[13.5px] sm:grid-cols-2">
        <p className="m-0">
          保護者の確認（署名）：<span className={line}>&nbsp;</span>
        </p>
        <p className="m-0">
          学校の受領（日付・担当）：<span className={line}>&nbsp;</span>
        </p>
      </div>
      <p className="m-0 mt-4 text-[11.5px] text-[#4A4D63]">
        お問い合わせ：株式会社ブルースプリング　pr@bluespring.co.jp
      </p>
    </article>
  );
}
