// 冬休みの宿題セットの案内を、塾向けの営業の文に、期間のあいだだけ足す（2026-12-24 じゅんさんOK。文面もOKずみなので、変えるときはまたOKをもらう）。
// 1月6日（日本時間）までに送る分だけ。1月7日からは、何もしなくても元の文に戻る。
// お問い合わせフォームは、列に並べたときの文が保存されているので、並べるときではなく「送る直前」（lib/sales/forms.ts の pendingForms）に足す。
//   保存してある文は変えない（列に残ったまま1月7日を過ぎても、古い案内が出ないように）。
export const WINTER_LAST_DAY = "2027-01-06";
const URL = "https://app.bluespring.co.jp/learn/toki-koshu/sho5/shukudai";

const FIRST = `■ この冬、すぐにお使いいただけるもの
単元をえらぶと、宿題の表・プリント・答えをまとめて印刷できる「冬休みの宿題セット」を公開しました（小学1年生〜高校生）。無料・お申し込みなしで、塾の生徒さんに配っていただけます。
${URL}

`;
const SECOND = `あわせて、宿題の表・プリント・答えをまとめて印刷できる「冬休みの宿題セット」（小学1年生〜高校生）を公開しました。無料・お申し込みなしで、塾の生徒さんに配っていただけます。
${URL}

`;

/** 足す場所の目印（この行のすぐ上に入れる）。目印のない文には足さない */
const ANCHOR = {
  mail: "■ 無料お試し\n",
  form: "生徒10人＋先生1人で、30日間、すべての機能を無料で",
  followup: "ご関心があれば、このメールに「試す」と",
} as const;

export const isWinter = (now = new Date()) => new Date(now.getTime() + 9 * 3600_000).toISOString().slice(0, 10) <= WINTER_LAST_DAY;

export function withWinter(body: string, kind: keyof typeof ANCHOR, now = new Date()): string {
  const at = body.indexOf(ANCHOR[kind]);
  if (at < 0 || body.includes(URL) || !isWinter(now)) return body;
  return body.slice(0, at) + (kind === "followup" ? SECOND : FIRST) + body.slice(at);
}
