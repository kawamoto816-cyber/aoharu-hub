import { PLUS } from "./config";
import { inNotice, wipeStart } from "./save";

// 「学習の記録が、その日かぎりになる」お知らせ（2026-12-31。純粋な関数だけ。帯は components/plus/PlusNotice.tsx）。
//   before … 切りかえの noticeDays 日前から、切りかえの朝4時まで（予告）
//   after  … 切りかえのあと
// 出す相手は、プラスルームでない人（登録していない人・お試しが終わった人）。プラスルームの人（お試し中もふくむ）には出さない。
// 生徒が見る帯なので、値段と申し込みのことは書かない。行き先は、とびら（/plus。値段は出ない）。

export type NoticePhase = "before" | "after" | null;

export function noticePhase(now: number, live: boolean): NoticePhase {
  if (!live) return null;
  if (inNotice(now, live)) return "before";
  return now >= wipeStart() ? "after" : null;
}

/** 例「1月23日」 */
export const wipeDayLabel = () => `${Number(PLUS.wipeFrom.slice(5, 7))}月${Number(PLUS.wipeFrom.slice(8, 10))}日`;

export interface NoticeCopy {
  lead: string;
  text: string;
  link: string;
}

/** 帯の文。signedIn＝ログインしている（お試しが終わった人） */
export function noticeCopy(phase: Exclude<NoticePhase, null>, signedIn: boolean): NoticeCopy {
  const lead = phase === "before" ? `${wipeDayLabel()}から、学習の記録は「その日かぎり」になります。` : "学習の記録は「その日かぎり」です（朝4時に消えます）。";
  if (signedIn) return { lead, text: "授業・ドリル・模試は、これまでどおり使えます。", link: "記録を残すには →" };
  return { lead, text: `登録すると、お試し（${PLUS.trialDays}日）のあいだ、記録が残ります。`, link: "くわしく →" };
}

/** 帯を出さないページ（問題を解いている画面・とびら・保護者のページ・教室版・管理画面 など） */
const OFF = /^\/(plus|admin|juku|parents|legal|sign-in|sign-up|station\/mimamori|report)(\/|$)|^\/learn\/(moshi|koko-moshi|kyotsu-moshi|daigaku-moshi|kakomon|niji|koko-nyushi|exam|kentei|oshieru|oshieru-ai)(\/|$)|\/play\/?$/;
/** 帯を出すページか（まなぶ・自習室の中だけ） */
export const noticeOn = (path: string) => /^\/(learn|station)(\/|$)/.test(path) && !OFF.test(path);

/** 閉じたあと、もう一度出すまでの日数 */
export const NOTICE_HIDE_DAYS = 7;
