import type { GuideArticle } from "@/lib/guide/types";

// LINE公式アカウントから保護者へ送る「週のお知らせ」（2026-12-17 戦略キュー S23、じゅんさんの回答 B）。
// 子どもの学習の記録は使わない。友だち全員に同じ文を送る（broadcast）ので、こちらは LINE の ID も何も保存しない。
// 中身はサイトにある事実だけ：今週の保護者向けの記事・成果カードの受け取り方・（1/15まで）無料の共通テスト模試。
// 成績や合格の約束、No.1・最短などの言い方、有料の案内は入れない（有料の案内は /parents のページの中だけ）。

const BASE = "https://app.bluespring.co.jp";
// 共通テストの日付は KyotsuBridge と同じ（令和9年度大学入学共通テスト実施要項で確認）
const KYOTSU_DAY = "2027-01-16";
const KYOTSU_SHOW_UNTIL = "2027-01-15";

// 保護者・先生向けとして出している記事の区分（app/guide/[slug] の表示と同じ）
const PARENT_TOPICS: GuideArticle["topic"][] = ["katei"];

const dayNum = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86_400_000;

/** 日本時間の YYYY-MM-DD */
export function jstDate(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 3_600_000).toISOString().slice(0, 10);
}

/** 今週のお知らせにのせる記事：保護者向けの記事を新しい順に最大3本 */
export function pickWeeklyArticles(articles: GuideArticle[], today: string, limit = 3): GuideArticle[] {
  return articles
    .filter((a) => PARENT_TOPICS.includes(a.topic) && a.publishedAt <= today)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0))
    .slice(0, limit);
}

/** LINE に送る本文（テキスト1通）。送る前に /admin/line-weekly で見られる */
export function buildWeeklyText(articles: GuideArticle[], today: string): string {
  const [, m, d] = today.split("-").map(Number);
  const lines: string[] = [`【アオハル 週のお知らせ】${m}/${d}`, ""];

  const picks = pickWeeklyArticles(articles, today);
  if (picks.length > 0) {
    lines.push("■ 保護者の方へ：新しい記事");
    for (const a of picks) lines.push(`・${a.title.split("｜")[0]}`, `  ${BASE}/guide/${a.slug}`);
    lines.push("");
  }

  lines.push(
    "■ お子さんの「成果カード」",
    "アオハルラーンで単元を進めると、名前の入らない成果カードを、お子さんが LINE で送れます。届いたら、きょう進めた単元が見られます。",
    "",
  );

  if (today <= KYOTSU_SHOW_UNTIL) {
    const left = dayNum(KYOTSU_DAY) - dayNum(today);
    lines.push(
      `■ 共通テストまで あと${left}日`,
      "本試験は 2027年1月16日（土）・17日（日）。時間を計って解く無料の模試があります。",
      `  ${BASE}/learn/kyotsu-moshi`,
      "",
    );
  }

  lines.push("■ 保護者の方へのご案内", `  ${BASE}/parents`);
  return lines.join("\n");
}
