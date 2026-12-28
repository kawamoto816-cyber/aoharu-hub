// 表紙（/）の主役を、季節で切りかえる（2026-12-28 じゅんさん OK の提案）。日付で自動に切りかわる。
//   1月〜3月なかば … 入試の直前（共通テスト → 国公立2次・私大 → 高校入試）
//   そのほか       … いまの表紙（総合型選抜・学校推薦型選抜）
// 提案では、3月〜4月は「春休みと、新しい学年」、12月は「冬休み」。この2つの表紙はまだ作っていないので、その時期は、いまの表紙が出る。
// 作ったら、ここに季節を足す。切りかえのスイッチは lib/toc/flags.ts の homeSeason。

export type HomeSeason = "nyushi" | "sogo";

/** 入試の直前の表紙を出す期間（日本時間・月日）。3月15日までに、公立高校入試と国公立の後期日程がほぼ終わる */
export const NYUSHI_FROM = "01-01";
export const NYUSHI_UNTIL = "03-15";

export function homeSeason(now: number = Date.now()): HomeSeason {
  const mmdd = new Date(now + 9 * 3_600_000).toISOString().slice(5, 10);
  return mmdd >= NYUSHI_FROM && mmdd <= NYUSHI_UNTIL ? "nyushi" : "sogo";
}
