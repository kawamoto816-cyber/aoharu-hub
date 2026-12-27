// アオハルラーンのお問い合わせ (/learn/contact)。
// 2026-11-30 じゅんさんの方針「こちらから営業しなくても、問い合わせが続く状態をつくる」の打ち手7。
//   目的を選ぶ・メール・どこで知ったか の3つだけ。ひとことは任意。
//   受けた問い合わせは app_settings の "learn_inquiries" に新しい順で残し (最大300件)、運営にメールで知らせる。
//   送った人には、目的に合った案内を自動返信で送る。
// 生徒本人からは受けない (未成年の個人情報を集めない)。生徒向けの目的は置かない。

export const PURPOSES = [
  { key: "parent", label: "保護者として" },
  { key: "school", label: "学校の先生として" },
  { key: "juku", label: "塾・教室・フリースクールとして" },
  { key: "media", label: "取材・掲載について" },
  { key: "other", label: "そのほか" },
] as const;

export const SOURCES = [
  { key: "search", label: "検索（Google など）" },
  { key: "x", label: "X" },
  { key: "instagram", label: "Instagram" },
  { key: "tiktok", label: "TikTok" },
  { key: "school", label: "学校・先生から" },
  { key: "friend", label: "家族・知り合いから" },
  { key: "flyer", label: "チラシ・ポスター" },
  { key: "other", label: "そのほか" },
] as const;

export type PurposeKey = (typeof PURPOSES)[number]["key"];
export type SourceKey = (typeof SOURCES)[number]["key"];

export const NOTE_MAX = 400;

export interface Inquiry {
  id: string;
  at: string;
  purpose: PurposeKey;
  source: SourceKey;
  email: string;
  note: string;
  from: string; // どのページから来たか (例: /learn/lecture/chu2-rika-denryu)
}

export function purposeLabel(k: string): string {
  return PURPOSES.find((p) => p.key === k)?.label ?? k;
}

export function sourceLabel(k: string): string {
  return SOURCES.find((s) => s.key === k)?.label ?? k;
}

const BASE = "https://app.bluespring.co.jp";

// 自動返信の本文。料金や効果を約束する言い方はしない。学校向けは「対面での指導は行っていない」「出席の扱いは校長先生の判断」を守る。
export function autoReply(purpose: PurposeKey): {
  subject: string;
  text: string;
} {
  const head =
    "お問い合わせありがとうございます。アオハルラーン（株式会社ブルースプリング）です。\n内容を確かめて、担当から改めてご連絡します。お待ちのあいだに、目的に合った案内をお送りします。\n\n";
  const foot = `\n\n■ アオハルラーン\n${BASE}/learn\n小・中・高の単元を、登録なしで無料で始められます（作文のAI添削など一部の機能は有料）。\n\nこのメールは送信専用です。ご返信の際は pr@bluespring.co.jp へお送りください。\n株式会社ブルースプリング`;
  const body: Record<PurposeKey, string> = {
    parent: `■ 保護者の方へ\nおうちでの使い方：${BASE}/parents\n学校の教科の地図（全単元）：${BASE}/learn/school\nお子さまが使うときは、登録なしでそのまま始められます。`,
    school: `■ 学校の先生へ\n学校の教科の地図（全単元）：${BASE}/learn/school\n先生向けの無料のひな形（授業ガイド・保護者へのお知らせ・学校に出す記録）：${BASE}/learn/sensei\n先生用のページで生徒の進み具合を見る・課題を出すしくみ（教室版。有料・30日の無料お試しあり）のご案内：${BASE}/donyu\nアオハルラーンは自宅などで使う学習の場で、対面での指導は行っていません。学校での出席の扱いは、校長先生のご判断になります。`,
    juku: `■ 塾・教室・フリースクールの方へ\n教室向けの入口：${BASE}/juku\n導入のご案内（できること・料金・導入の流れ・無料お試しの申し込み）：${BASE}/donyu\n学校の教科の地図（全単元）：${BASE}/learn/school`,
    media: `■ 取材・掲載について\n窓口：pr@bluespring.co.jp\nアオハルラーンは「学んだら、教えよう。」を軸に、図解・授業・ツッコミ学習法・AIの生徒に教えるオシエルで学ぶ教科書です（ツッコミ学習法は一部の単元）。`,
    other: `学校の教科の地図（全単元）：${BASE}/learn/school`,
  };
  return {
    subject: "【アオハルラーン】お問い合わせを受けつけました",
    text: head + body[purpose] + foot,
  };
}
