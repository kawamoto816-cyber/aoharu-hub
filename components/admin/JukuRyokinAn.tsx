import { APP_KEYS, FREE_TIER_POLICY, getFreeMonthlyQuota } from "@bluespring/aoharu-entitlements";
import { JukuRyokinCalc } from "@/components/admin/JukuRyokinCalc";
import { NAZE_LIMITS } from "@/lib/naze/limits";
import { OSHIERU_LIMITS } from "@/lib/oshieru/limits";
import { EARLY_NAME, EARLY_PER_STUDENT, MONTHLY_PER_STUDENT, MONTHLY_PER_STUDENT_OVER10, yen } from "@/lib/team-pass/pricing";
import { AN_CASES, anRow, KYOKA_CHOICES, KYOKA_EARLY_OFF, KYOKA_OVER10_OFF, KYOKA_PER_STUDENT_AN, SEAT_AN } from "@/lib/team-pass/pricing-an";

// /admin/juku-ryokin の中身：塾向けの料金を「総合型選抜」と「教科」に分ける案と試算（2026-12-26）。
// 社内で決めるための資料。本番の料金・利用権は変えていない（lib/team-pass/pricing-an.ts の頭の説明）。
// 表の回数は、コードの決まり（plans.ts・lib/naze/limits.ts・lib/oshieru/limits.ts）から読んで出す。手で書き写さない。

const h2 = "mt-10 text-lg font-bold";
const p = "mt-2 text-sm leading-relaxed text-slate-700";
const th = "border-b border-slate-300 bg-slate-50 px-3 py-2 text-left text-xs font-bold";
const td = "border-b border-slate-200 px-3 py-2 align-top text-sm";

export function JukuRyokinAn() {
  const free = getFreeMonthlyQuota();
  const tensaku = FREE_TIER_POLICY[APP_KEYS.TENSAKUN]?.monthlyQuota ?? free;
  const mensatsu = FREE_TIER_POLICY[APP_KEYS.MENSATSU]?.monthlyQuota ?? free;
  const shiboriyu = FREE_TIER_POLICY[APP_KEYS.SHIBORIYU]?.monthlyQuota ?? free;
  const per = (x: { n: number; per: "day" | "month" }) => `${x.per === "day" ? "1日" : "月"}${x.n}回`;
  // [機能, 無料登録, 教科プラン（案）, 総合型選抜プラン（いまの塾向け）]
  const rows: { area: string; items: [string, string, string, string][] }[] = [
    {
      area: "教科学習",
      items: [
        ["5教科の単元（図解の授業・音声で進む授業・練習・単元模試・さかのぼり）", "使える（登録なしでも）", "使える", "使える"],
        ["入試モード・共通テストモード（模試・過去問）", "使える", "使える", "使える（時間配分の分析つき）"],
        ["なぜなぜ先生・ツッコミAI・声で説明", `それぞれ 1日${NAZE_LIMITS.free}回`, `それぞれ 1日${NAZE_LIMITS.pro}回`, `それぞれ 1日${NAZE_LIMITS.max}回`],
        ["オシエル（AIの生徒に教える）", per(OSHIERU_LIMITS.free), per(OSHIERU_LIMITS.pro), per(OSHIERU_LIMITS.max)],
        ["先生用のページ（単元ごとの記録・模試の得点・保護者への報告文の下書き）", "なし", "あり", "あり"],
      ],
    },
    {
      area: "総合型選抜",
      items: [
        ["カード（自分を知る・志望校を知る・志望理由書・小論文・面接）と、コースのしおり", "使える", "使える", "使える"],
        ["テンサクン（志望理由書・小論文の添削）", `月${tensaku}本`, `月${tensaku}本（無料登録と同じ）`, "回数の制限なし"],
        ["メンサツ（面接練習）", `月${mensatsu}回`, `月${mensatsu}回（無料登録と同じ）`, "回数の制限なし"],
        ["しぼりゆ（志望理由書の材料・構成・初稿）", `構成案まで・月${shiboriyu}回`, `構成案まで・月${shiboriyu}回（無料登録と同じ）`, "初稿・審査レビューまで"],
        [
          "自己分析・進路のAI（16カラー診断・ジココーテー・ジコアピ・キャリデザ・edufit・キャンパスコープ・コーポレートスコープ）",
          `それぞれ 月${free}回`,
          `それぞれ 月${free}回（無料登録と同じ）`,
          "回数の制限なし",
        ],
        ["先生用のページ（添削・面接練習・AIを使った日と回数）", "なし", "あり（無料の回数の分）", "あり"],
      ],
    },
  ];
  const plans: { name: string; body: string; good: string; bad: string; pick?: boolean }[] = [
    {
      name: "A案：2つのプラン（おすすめ）",
      body: `「${SEAT_AN.full.name}」1人 月${MONTHLY_PER_STUDENT}円（11人目から${MONTHLY_PER_STUDENT_OVER10}円。いまと同じ）と、「${SEAT_AN.kyoka.name}」1人 月${KYOKA_PER_STUDENT_AN}円（11人目から${KYOKA_PER_STUDENT_AN - KYOKA_OVER10_OFF}円）。`,
      good: "いまの塾は何も変わらない。小中学生の分を申し込みやすくなる。塾のメニュー（総合型選抜コース・教科のコース）と、そのまま合う。",
      bad: "先生が、生徒ごとにプランをえらぶ手間が1つ増える。教科プランの値段は、まだ確かめていない。",
      pick: true,
    },
    {
      name: "B案：3つに分ける（総合型選抜だけ・教科だけ・両方）",
      body: "総合型選抜だけの席を作り、教科を使うときは足してもらう形。",
      good: "見た目は、いちばん細かく選べる。",
      bad: "教科の中身は、いまも全員に無料で開いている。総合型選抜の生徒から教科を外しても、こちらの費用は減らない。「両方」が、いまの980円より高く見える。",
    },
    {
      name: "C案：教科は先生用のページまで無料にして、総合型選抜だけ有料",
      body: `教科だけの生徒は0円（先生用のページつき）。総合型選抜の生徒だけ、1人 月${MONTHLY_PER_STUDENT}円。`,
      good: "塾が全員を入れやすく、使う塾の数を増やしやすい。「教科の勉強はすべて無料」（2026-11-22 の決定）と、言い方がそろう。",
      bad: "売上は総合型選抜の人数だけになる。あとから教科を有料にするのは難しい。",
    },
  ];
  return (
    <>
      <h1 className="mt-2 text-2xl font-bold">塾向けの料金を「総合型選抜」と「教科」に分ける案</h1>
      <p className={p}>
        社内で決めるための試算です。<b>本番の料金と、使える範囲は変えていません。</b>いまは、1人 月{MONTHLY_PER_STUDENT}円（11人目から{MONTHLY_PER_STUDENT_OVER10}
        円）で、全部の機能が使えます。
      </p>

      <h2 className={h2}>1. 結論</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        <li>
          分けたほうがよい、と考えます。ただし「総合型選抜だけ」を安く切り出すのではなく、<b>いまの {MONTHLY_PER_STUDENT}円を「{SEAT_AN.full.name}」として残し、「{SEAT_AN.kyoka.name}」を足す</b>
          形です。
        </li>
        <li>
          教科の中身は、いまも全員に無料で開いています。塾が教科でお金を払う理由は、先生用のページ（記録・保護者への報告文）と、教科のAIの回数です。それだけに {MONTHLY_PER_STUDENT}
          円は高く、総合型選抜の生徒の分しか申し込まれにくい、と見ています。
        </li>
        <li>
          {SEAT_AN.kyoka.name}の値段は、1人 月{KYOKA_PER_STUDENT_AN}円を案にしています。お試し中の塾に「教科だけなら、いくらなら全員に入れますか」と聞いてから決めるのがよいです。
        </li>
      </ul>

      <h2 className={h2}>2. 使える範囲（いま → 分けたとき）</h2>
      <p className={p}>
        「無料登録」と「{SEAT_AN.full.short}」の列は、いまの決まりです。まん中の「{SEAT_AN.kyoka.short}（案）」が、新しく作る分です。教科のAIの回数は、Pro と同じにする案です。
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-300 bg-white">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr>
              <th className={th}>機能</th>
              <th className={th}>無料登録</th>
              <th className={`${th} bg-indigo-50`}>{SEAT_AN.kyoka.short}（案）</th>
              <th className={th}>{SEAT_AN.full.short}（いまの塾向け）</th>
            </tr>
          </thead>
          <tbody>
            {rows.flatMap((g) => [
              <tr key={g.area}>
                <td colSpan={4} className="border-b border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-bold">
                  {g.area}の領域
                </td>
              </tr>,
              ...g.items.map((r) => (
                <tr key={r[0]}>
                  <td className={`${td} font-bold`}>{r[0]}</td>
                  <td className={td}>{r[1]}</td>
                  <td className={`${td} bg-indigo-50/50`}>{r[2]}</td>
                  <td className={td}>{r[3]}</td>
                </tr>
              )),
            ])}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        キャリキャラは、登録なしで使えます。ユニゼブ ユース版（起業の棚）は、{SEAT_AN.full.short}で Lv1〜15、ほかは Lv1〜3 です。
      </p>

      <h2 className={h2}>3. 料金の案</h2>
      <ul className="mt-3 grid list-none gap-3 p-0">
        {plans.map((x) => (
          <li key={x.name} className={`rounded-xl border p-4 ${x.pick ? "border-2 border-indigo-600 bg-indigo-50" : "border-slate-300 bg-white"}`}>
            <p className="text-base font-bold">{x.name}</p>
            <p className="mt-1 text-sm leading-relaxed">{x.body}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <b>よい点：</b>
              {x.good}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              <b>気をつける点：</b>
              {x.bad}
            </p>
          </li>
        ))}
      </ul>
      <p className={p}>
        {EARLY_NAME}（最初の3回が 1人 月{EARLY_PER_STUDENT}円）は、{SEAT_AN.kyoka.short}にも同じ考え方で付けられます（最初の3回が 1人 月{KYOKA_PER_STUDENT_AN - KYOKA_EARLY_OFF}円）。
      </p>

      <h2 className={h2}>4. 試算</h2>
      <p className={p}>人数を入れると、月額を比べられます。教科プランの値段は、{KYOKA_CHOICES.join("円・")}円から選べます。</p>
      <JukuRyokinCalc />
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-300 bg-white">
        <table className="w-full min-w-[640px] border-collapse tabular-nums">
          <thead>
            <tr>
              <th className={th}>例（教科プラン {KYOKA_PER_STUDENT_AN}円のとき）</th>
              <th className={th}>いまの料金で、総合型選抜の生徒だけ</th>
              <th className={`${th} bg-indigo-50`}>分けた料金（案）</th>
              <th className={th}>いまの料金で、全員</th>
            </tr>
          </thead>
          <tbody>
            {AN_CASES.map((c) => {
              const r = anRow(c.full, c.kyoka);
              return (
                <tr key={c.name}>
                  <td className={td}>
                    <b>{c.name}</b>
                    <span className="block text-xs text-slate-500">{c.note}</span>
                  </td>
                  <td className={td}>{yen(r.onlyFull)}</td>
                  <td className={`${td} bg-indigo-50/50 font-bold`}>{yen(r.split)}</td>
                  <td className={td}>{yen(r.allNow)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        月額・税込。人数は、打ち合わせで聞いた数と、よくある大きさから置いた目安です。分けた料金は、左（総合型選抜の生徒だけ）と右（全員）のあいだに入ります。教科の分が、いまは申し込まれにくい左に近いなら、分けたほうが売上は増えます。
      </p>

      <h2 className={h2}>5. 決めていただきたいこと</h2>
      <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        <li>分けるか（A案でよいか）。</li>
        <li>
          {SEAT_AN.kyoka.short}の値段（{KYOKA_CHOICES.join("円・")}円）。お試し中の塾に聞いてから、でもかまいません。
        </li>
        <li>{SEAT_AN.kyoka.short}で、教科のAIの回数を増やすか（Pro と同じにするか、無料登録のままにするか）。増やすと、AIの費用が増えます。</li>
        <li>いつからにするか。4月の本契約に間に合わせるなら、2月中に決めていただくと、作る・確かめる時間がとれます。</li>
      </ol>

      <h2 className={h2}>6. 作るときに変える所（まだ作っていません）</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
        <li>招待コードは1つのまま。先生が、先生用のページで、生徒ごとにプランをえらぶ（契約した人数まで）。</li>
        <li>
          {SEAT_AN.kyoka.short}の生徒には、全機能の利用権（Max）を付けない。ほかの10本のアプリは、無料登録と同じ回数のままになる（各アプリは直さなくてよい）。
        </li>
        <li>ハブの中の教科のAI（オシエル・なぜなぜ先生・ツッコミAI・声で説明）の回数だけ、{SEAT_AN.kyoka.short}の生徒を Pro と同じにする。</li>
        <li>月払いの契約（Stripe）に、{SEAT_AN.kyoka.short}の品目を足す。申し込み・人数の変更・お見積もりの画面に、人数の欄を1つ足す。</li>
        <li>料金の表（/juku）、特定商取引法の表記、AI向けの案内文、チラシとスライドのPDFを直す。</li>
      </ul>
    </>
  );
}
