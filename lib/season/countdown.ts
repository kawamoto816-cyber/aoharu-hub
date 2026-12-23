import { KOKO_GUIDES } from "@/lib/koko/guide";

// 「あと何日」（2026-12-19 流入づくり F6）に出す試験の日。
// 日づけは、公式の資料で確かめたものだけ：
//  ・大学入学共通テスト 2027年1月16日・17日（文部科学省の実施要項。12/16 確認）
//  ・英検 2026年度第3回 一次試験（本会場）2027年1月24日（日本英語検定協会。12/19 確認）
//  ・公立高校の学力検査：県別ガイド（lib/koko/guide.ts。各教育委員会の実施要綱を 12/16・12/20・12/24 に確認）の日程から書き写したもの。
//    大阪府の一般入学者選抜の学力検査の日は確かめていないので、入れない。

export interface CountdownItem {
  id: string;
  /** 例：東京都立高校 学力検査（第一次・分割前期） */
  label: string;
  /** YYYY-MM-DD（1日目） */
  date: string;
  /** 画面に出す日づけ（例：2027年2月21日（日）） */
  dateText: string;
  href?: string;
  hrefLabel?: string;
  group: "daigaku" | "kentei" | "koko";
}

/** 県別ガイドの id → 学力検査の日（ガイドの「日程」に書いてある日と同じ）と、その呼び名 */
const KOKO_EXAM: Record<string, { date: string; dateText: string; name: string }> = {
  miyazaki: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "一般入学者選抜の学力検査（1日目）" },
  oita: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "一般入学者選抜の学力検査" },
  fukui: { date: "2027-02-18", dateText: "2027年2月18日（木）", name: "一般選抜の学力検査（1日目）" },
  toyama: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "一般選抜の学力検査（1日目）" },
  yamagata: { date: "2027-03-07", dateText: "2027年3月7日（日）", name: "後期（一般）選抜の学力検査" },
  tokushima: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "一般選抜の学力検査" },
  saga: { date: "2027-03-02", dateText: "2027年3月2日（火）", name: "一般選抜の学力検査（1日目）" },
  kagawa: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "一般選抜の学力検査" },
  ishikawa: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "一般入学の学力検査（1日目）" },
  shimane: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "一般選抜の学力検査" },
  tottori: { date: "2027-03-04", dateText: "2027年3月4日（木）", name: "一般入学者選抜の学力検査" },
  yamanashi: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "後期募集の学力検査" },
  iwate: { date: "2027-03-04", dateText: "2027年3月4日（木）", name: "一般入学者選抜の学力検査" },
  nagasaki: { date: "2027-02-16", dateText: "2027年2月16日（火）・17日（水）", name: "一般選抜の学力検査" },
  ehime: { date: "2027-03-04", dateText: "2027年3月4日（木）・5日（金）", name: "一般入学者選抜の学力検査" },
  yamaguchi: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "第一次募集の学力検査" },
  okinawa: { date: "2027-03-03", dateText: "2027年3月3日（水）・4日（木）", name: "一般選抜の学力検査" },
  kumamoto: { date: "2027-03-04", dateText: "2027年3月4日（木）・5日（金）", name: "後期（一般）選抜の学力検査" },
  fukushima: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "前期選抜の学力検査" },
  tochigi: { date: "2027-02-24", dateText: "2027年2月24日（水）", name: "学力検査" },
  nagano: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "後期選抜の学力検査" },
  niigata: { date: "2027-02-25", dateText: "2027年2月25日（木）・26日（金）", name: "一般選抜の学力検査" },
  miyagi: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "第一次募集の学力検査" },
  ibaraki: { date: "2027-02-25", dateText: "2027年2月25日（木）", name: "学力検査" },
  kyoto: { date: "2027-02-18", dateText: "2027年2月18日（木）", name: "前期選抜の統一学力検査" },
  fukuoka: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "学力検査" },
  chiba: { date: "2027-02-16", dateText: "2027年2月16日（火）・17日（水）", name: "学力検査（本検査）" },
  gunma: { date: "2027-02-16", dateText: "2027年2月16日（火）・17日（水）", name: "検査（全日制）" },
  kanagawa: { date: "2027-02-16", dateText: "2027年2月16日（火）", name: "共通検査（学力検査）" },
  tokyo: { date: "2027-02-21", dateText: "2027年2月21日（日）", name: "学力検査（第一次・分割前期）" },
  hiroshima: { date: "2027-02-24", dateText: "2027年2月24日（水）", name: "一次選抜の学力検査" },
  nara: { date: "2027-02-24", dateText: "2027年2月24日（水）", name: "検査 第1日（学力検査など）" },
  aichi: { date: "2027-02-24", dateText: "2027年2月24日（水）", name: "一般選抜の学力検査" },
  saitama: { date: "2027-02-25", dateText: "2027年2月25日（木）", name: "学力検査" },
  hokkaido: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "学力検査" },
  shizuoka: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "学力検査" },
  gifu: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "第一次選抜の検査" },
  kagoshima: { date: "2027-03-03", dateText: "2027年3月3日（水）・4日（木）", name: "学力検査" },
  shiga: { date: "2027-03-03", dateText: "2027年3月3日（水）", name: "学力検査" },
  aomori: { date: "2027-03-04", dateText: "2027年3月4日（木）", name: "学力検査" },
  akita: { date: "2027-03-04", dateText: "2027年3月4日（木）", name: "学力検査など" },
  mie: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "後期選抜の学力検査" },
  okayama: { date: "2027-03-09", dateText: "2027年3月9日（火）", name: "一般入学者選抜の学力検査" },
  wakayama: { date: "2027-03-10", dateText: "2027年3月10日（水）", name: "一般選抜の学力検査" },
};

export const kokoExamOf = (guideId: string) => KOKO_EXAM[guideId];

export const COUNTDOWN: CountdownItem[] = [
  { id: "kyotsu", label: "大学入学共通テスト", date: "2027-01-16", dateText: "2027年1月16日（土）・17日（日）", href: "/learn/kyotsu-chokuzen", hrefLabel: "科目ごとの直前チェック", group: "daigaku" },
  { id: "eiken3", label: "英検 2026年度第3回 一次試験（本会場）", date: "2027-01-24", dateText: "2027年1月24日（日）", href: "/learn/kentei", hrefLabel: "検定の練習", group: "kentei" },
  ...KOKO_GUIDES.filter((g) => KOKO_EXAM[g.id])
    .map((g): CountdownItem => {
      const e = KOKO_EXAM[g.id];
      return { id: g.id, label: `${g.pref}の公立高校 ${e.name}`, date: e.date, dateText: e.dateText, href: `/learn/koko-guide/${g.id}`, hrefLabel: `${g.pref}の日程と配点`, group: "koko" };
    })
    .sort((a, b) => a.date.localeCompare(b.date)),
];
